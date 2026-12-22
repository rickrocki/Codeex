# Set up a private, versioned Codex-only desktop service. DSH is never started.
[CmdletBinding()]
param(
  [ValidateSet('Stage','Install','DisableAutoStart','Start','Stop','Restore')][string]$Action='Install',
  [string]$Directory,
  [string]$InitialRelayFile,
  [switch]$Offline,
  [switch]$NoLaunch
)
$ErrorActionPreference='Stop'
$src=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
if (!('Codeex.Installation' -as [type])) { Add-Type -Path (Join-Path $src 'desktop/Installation.cs') }
$root=[IO.Path]::GetFullPath((Join-Path $env:LOCALAPPDATA 'Codeex'))
$node=(Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
$utf8=[Text.UTF8Encoding]::new($false)
$stamp=Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$record=Join-Path $root 'installed.json'
$menu=Join-Path ([Environment]::GetFolderPath('Programs')) 'Codeex.lnk'
$auto=Join-Path ([Environment]::GetFolderPath('Startup')) 'Codeex.lnk'
$shell=New-Object -ComObject WScript.Shell
function Get-CodeexVersion([string]$Name) {
  if ($Name -notmatch '^service-\d{8}-\d{6}-\d{3}$') { throw 'Invalid version folder.' }
  $path=Join-Path $root $Name
  if ((Test-Path -LiteralPath $path) -and ((Get-Item -LiteralPath $path).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
    throw 'Unexpected service link.'
  }
  return $path
}
function Build-CodeexVersion([string]$Path) {
  if (Test-Path -LiteralPath $Path) { throw 'The staging directory must be new.' }
  if ([int](& $node -p "process.versions.node.split('.')[0]") -lt 22) { throw 'Use Node.js 22 or newer.' }
  [void][IO.Directory]::CreateDirectory($Path)
  foreach($item in 'lib','config','extensions','extension-registry','locale','dsh-mobile-credentials','package.json','pnpm-lock.yaml','icon.png') {
    Copy-Item -LiteralPath (Join-Path $src $item) -Destination $Path -Recurse
  }
  [void][IO.Directory]::CreateDirectory((Join-Path $Path 'desktop'))
  foreach ($item in 'host.mjs','panel.mjs') {
    Copy-Item -LiteralPath (Join-Path $src "desktop/$item") -Destination (Join-Path $Path "desktop/$item")
  }
  $params=@('--dir',$Path,'install','--frozen-lockfile','--no-optional','--ignore-scripts','--reporter=silent')
  if ($Offline) { $params+='--offline' }
  & pnpm @params
  if ($LASTEXITCODE) { throw 'pnpm install failed. Verify the locked dependencies and local store.' }
  [IO.File]::WriteAllText((Join-Path $Path 'node.path'),$node,$utf8)
  $hash=& (Join-Path $PSScriptRoot 'Build-Codeex.ps1') -Output (Join-Path $Path 'Codeex.exe')
  if ($hash -notmatch '^[A-Fa-f0-9]{64}$') { throw 'Missing desktop executable.' }
  & $node --check (Join-Path $Path 'desktop/host.mjs')
  if ($LASTEXITCODE) { throw 'Invalid standalone host.' }
  return $hash
}
function Set-CodeexLink([string]$File,[string]$Exe,[string]$Options) {
  $Exe=[Codeex.Installation]::PhysicalFile($Exe)
  $link=$shell.CreateShortcut($File)
  $link.TargetPath=$Exe
  $link.WorkingDirectory=[IO.Path]::GetDirectoryName($Exe)
  $link.Arguments=$Options
  $link.IconLocation="$Exe,0"
  $link.Description='Codeex - Codex'
  $link.Save()
  $actual=$shell.CreateShortcut($File)
  if (![Codeex.Installation]::SameFile($actual.TargetPath,$Exe) -or $actual.Arguments -ne $Options) { throw 'Failed to verify Codeex shortcut.' }
}
function Get-CodeexSupervisor([string]$Exe) {
  Get-Process -Name Codeex -ErrorAction SilentlyContinue | Where-Object {
    $_.Path -and [Codeex.Installation]::SameFile($_.Path,$Exe)
  }
}
function Start-CodeexVersion([string]$Exe,[string]$Options) {
  # Legacy supervisors used the unnormalized path for their named events.
  $running=@(Get-CodeexSupervisor $Exe)
  if ($Options -eq '--shutdown' -and $running.Count -eq 1) { $Exe=$running[0].Path }
  $p=Start-Process -WindowStyle Hidden -FilePath $Exe -WorkingDirectory ([IO.Path]::GetDirectoryName($Exe)) -ArgumentList $Options -PassThru
  if ($Options -eq '--shutdown') {
    if (!$p.WaitForExit(6000) -or $p.ExitCode) { throw 'Could not signal Codeex.' }
    foreach ($process in $running) {
      if (!$process.WaitForExit(12000)) { throw 'Codeex is still busy. Wait until mobile work has finished.' }
    }
    return
  }
  $deadline=(Get-Date).AddSeconds(45)
  do {
    Start-Sleep -Milliseconds 500
    try {
      $endpoint=[IO.File]::ReadAllText((Join-Path $root 'data/host.json'))|ConvertFrom-Json
      if ($endpoint.key -notmatch '^[0-9a-f]{64}$' -or [int]$endpoint.port -lt 1 -or [int]$endpoint.port -gt 65535) { continue }
      $url="http://127.0.0.1:$([int]$endpoint.port)/codeex/panel"
      $panel=Invoke-RestMethod -Uri $url -MaximumRedirection 0 -Headers @{'X-Codeex-Control'=$endpoint.key} -TimeoutSec 4
      if ($panel.engine -eq 'codex' -and @(Get-CodeexSupervisor $Exe).Count -eq 1) { return }
    } catch {}
  } while ((Get-Date) -lt $deadline)
  throw 'The Codex service is not responding. Check the local installation.'
}
if ($Action -eq 'Stage') {
  if (!$Directory) { throw 'Specify a new staging directory.' }
  $hash=Build-CodeexVersion ([IO.Path]::GetFullPath($Directory))
  [pscustomobject]@{Staged=$true;Sha256=$hash}
  return
}
if ($Directory) { throw 'Directory is a staging option only.' }
$old=$null
if (Test-Path -LiteralPath $record) {
  $old=Get-Content -LiteralPath $record -Raw -Encoding UTF8|ConvertFrom-Json
  $current=Join-Path (Get-CodeexVersion $old.service) 'Codeex.exe'
  if ((Get-FileHash -LiteralPath $current).Hash -ne $old.sha256) { throw 'The installed executable has changed.' }
} elseif ($Action -ne 'Install') { throw 'No previous Codeex installation.' }
foreach($file in $menu,$auto) {
  if (Test-Path -LiteralPath $file) {
    if (!$old -or ![Codeex.Installation]::SameFile($shell.CreateShortcut($file).TargetPath,$current)) { throw 'An unrelated shortcut already exists.' }
  }
}
if ($Action -eq 'Start') { Start-CodeexVersion $current '--background'; return }
if ($Action -eq 'Stop') { Start-CodeexVersion $current '--shutdown'; return }
if ($Action -eq 'DisableAutoStart') {
  if (Test-Path -LiteralPath $auto) { Remove-Item -LiteralPath $auto }
  return
}
if (($old -and (Get-CodeexSupervisor $current)) -or
    (Get-Process -Name Codeex -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$root\service-*\Codeex.exe" })) {
  throw 'Exit Codeex from the tray after all mobile tasks have ended, then retry.'
}
if ((Test-Path -LiteralPath $root) -and ((Get-Item -LiteralPath $root).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
  throw 'Unexpected home link.'
}
[void][IO.Directory]::CreateDirectory($root)
$data=Join-Path $root 'data'
if (!(Test-Path -LiteralPath $data)) {
  $acl=[Security.AccessControl.DirectorySecurity]::new()
  $acl.SetAccessRuleProtection($true,$false)
  foreach ($sid in @([Security.Principal.WindowsIdentity]::GetCurrent().User, [Security.Principal.SecurityIdentifier]::new('S-1-5-18'))) {
    $acl.AddAccessRule([Security.AccessControl.FileSystemAccessRule]::new($sid,'FullControl','ContainerInherit,ObjectInherit','None','Allow'))
  }
  [void][IO.Directory]::CreateDirectory($data)
  Set-Acl -LiteralPath $data -AclObject $acl
}
if (((Get-Item -LiteralPath $data).Attributes -band [IO.FileAttributes]::ReparsePoint) -or !(Get-Acl -LiteralPath $data).AreAccessRulesProtected) {
  throw 'Use a private, local Codeex data directory.'
}
if ($Action -eq 'Restore') {
  $service=$old.previous
  $version=Get-CodeexVersion $service
  $hash=$old.previousSha256
  if (!$hash -or (Get-FileHash -LiteralPath "$version\Codeex.exe").Hash -ne $hash) { throw 'No verified previous version.' }
} else {
  $service="service-$stamp"
  $version=Get-CodeexVersion $service
  $hash=Build-CodeexVersion $version
}
$exe=Join-Path $version 'Codeex.exe'
$previousHome=$env:CODEEX_HOME
try {
  $env:CODEEX_HOME=$root
  $init=@((Join-Path $version 'desktop/host.mjs'),'init')
  if ($InitialRelayFile) { $init+= (Resolve-Path -LiteralPath $InitialRelayFile).Path }
  $result=& $node @init
  if ($LASTEXITCODE -or $result -notin 'initialized','preserved') { throw 'Unable to initialize the independent identity.' }
} finally { $env:CODEEX_HOME=$previousHome }
if ($old) {
  $backup=Join-Path $root "backups\install-$stamp"
  [void][IO.Directory]::CreateDirectory($backup)
  Copy-Item -LiteralPath $record -Destination $backup
}
$next=@{service=$service;sha256=$hash;previous=$old.service;previousSha256=$old.sha256}
[IO.File]::WriteAllText("$record.$stamp",($next|ConvertTo-Json),$utf8)
if ($old) { [IO.File]::Replace("$record.$stamp",$record,"$backup\previous.json") } else { [IO.File]::Move("$record.$stamp",$record) }
Set-CodeexLink $menu $exe ''
Set-CodeexLink $auto $exe '--background'
if (!$NoLaunch) { Start-CodeexVersion $exe '--background' }
[pscustomobject]@{Service=$service;Started=(!$NoLaunch);LoginStartup=$true;Identity=$result;SHA256=$hash}
