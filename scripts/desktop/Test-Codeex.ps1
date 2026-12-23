# Read-only. Never emit relay URLs, credentials, paths or thread contents.
[CmdletBinding()]
param([Alias('Port')][ValidateRange(0,65535)][int]$DshPort=0)
$ErrorActionPreference='Stop'
if (!('Codeex.Installation' -as [type])) { Add-Type -Path (Join-Path $PSScriptRoot '../../desktop/Installation.cs') }
$root=Join-Path $env:LOCALAPPDATA 'Codeex'
$dsh=if ($env:DSH_HOME) {$env:DSH_HOME} else {Join-Path $HOME '.dsh'}
$launcher=& (Join-Path $PSScriptRoot 'Install-AIHubCodex.ps1') -Action Status
$report=[ordered]@{
  DesktopLauncherEnabled=[bool]$launcher.Enabled
  DesktopLauncherVerified=[bool]$launcher.Verified
  DesktopConnected=$false
  DesktopShared=$false
  WindowsStartMenu=$false
  WindowsLoginStartup=$false
  SupervisorRunning=$false
  CodexHostVerified=$false
  CodexReady=$false
  CodexSessions=$null
  CodexProjects=$null
  CodexDevices=$null
  CodexRelayOnline=$false
  CodexLAN=$false
  CodexUpdatesOff=$false
  CodexBackupMatches=$false
  DshConfigured=$false
  DshOnline=$null
  DshRelayOnline=$null
  DshDevices=$null
  DshOnly=$null
  DshUpdatesOff=$null
  DshBackupMatches=$null
  SeparateIdentities=$null
  SameInitialRoutes=$null
}
function Test-CodeexBackup([string]$Service,$State) {
  Add-Type -AssemblyName System.Security
  $item=Get-ChildItem -LiteralPath "$root\private" -File -Filter "relay-$Service-*.dpapi" |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (!$item) { return $false }
  $plain=$null
  try {
    $plain=[Security.Cryptography.ProtectedData]::Unprotect(
      [IO.File]::ReadAllBytes($item.FullName),$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)
    $backup=[Text.Encoding]::UTF8.GetString($plain) | ConvertFrom-Json
    if ($backup.format -ne 'Codeex.relay.2' -or $backup.engine -ne $Service) {return $false}
    foreach ($key in 'relayUrl','relayUrls','registerSecret','license') {
      if (($backup.routes.$key -join ' ') -cne ($State.$key -join ' ')) {return $false}
    }
    return $true
  } catch {return $false}
  finally { if ($plain) {[Array]::Clear($plain,0,$plain.Length)} }
}
try {
  $receipt=[IO.File]::ReadAllText("$root\installed.json")|ConvertFrom-Json
  if ($receipt.service -notmatch '^service-\d{8}-\d{6}-\d{3}$') {throw 'Version'}
  $exe=Join-Path $root "$($receipt.service)\Codeex.exe"
  $report.CodexHostVerified=(Get-FileHash -LiteralPath $exe).Hash -eq $receipt.sha256
  $report.SupervisorRunning=@(Get-Process -Name Codeex -ErrorAction SilentlyContinue | Where-Object {
    $_.Path -and [Codeex.Installation]::SameFile($_.Path,$exe)
  }).Count -eq 1
  $shell=New-Object -ComObject WScript.Shell
  foreach ($folder in 'Programs','Startup') {
    $link=Join-Path ([Environment]::GetFolderPath($folder)) 'Codeex.lnk'
    if (!(Test-Path -LiteralPath $link)) {continue}
    $shortcut=$shell.CreateShortcut($link)
    if ($folder -eq 'Startup') {
      $report.WindowsLoginStartup=[Codeex.Installation]::SameFile($shortcut.TargetPath,$exe) -and $shortcut.Arguments -eq '--background'
    } else { $report.WindowsStartMenu=[Codeex.Installation]::SameFile($shortcut.TargetPath,$exe) -and !$shortcut.Arguments }
  }
} catch {Write-Warning 'Check the current user desktop installation.'}
try {
  $c=[IO.File]::ReadAllText("$root\data\relay.json")|ConvertFrom-Json
  $report.CodexBackupMatches=Test-CodeexBackup 'codex' $c
  $control=[IO.File]::ReadAllText("$root\data\host.json")|ConvertFrom-Json
  if ($control.key -cnotmatch '^[a-f0-9]{64}$' -or [int]$control.port -lt 1 -or [int]$control.port -gt 65535) {throw 'Endpoint'}
  $headers=@{'X-Codeex-Control'=$control.key}
  $base="http://127.0.0.1:$([int]$control.port)"
  $status=Invoke-RestMethod -Uri "$base/codeex/status" -Headers $headers -TimeoutSec 15 -MaximumRedirection 0
  $panel=Invoke-RestMethod -Uri "$base/codeex/panel" -Headers $headers -TimeoutSec 8 -MaximumRedirection 0
  $plugin=(Invoke-RestMethod -Uri "$base/api/relay/update/status" -Headers $headers -TimeoutSec 15 -MaximumRedirection 0).data
  $report.CodexReady=$status.ready -eq $true -and $status.engine -eq 'codex' -and $status.pid -eq $control.pid
  $report.CodexSessions=$status.sessions
  $report.CodexProjects=$status.projects
  $report.DesktopConnected=$status.desktop.connected
  $report.DesktopShared=$status.desktop.shared -eq $true
  $report.DesktopResumeIdle=$status.desktop.resumeIdle -eq $true
  $report.CodexDevices=@($panel.devices).Count
  $report.CodexRelayOnline=$panel.relay -eq 'connected'
  $report.CodexLAN=$panel.lan -eq 'listening'
  $report.CodexUpdatesOff=$plugin.codeexEngine -eq 'codex' -and $plugin.autoUpdate -eq $false
} catch { Write-Warning 'Check the standalone Codeex tray service.' }
if (Test-Path -LiteralPath "$dsh\relay.json") {
  try {
    $d=[IO.File]::ReadAllText("$dsh\relay.json")|ConvertFrom-Json
    $report.DshConfigured=[bool]$d.instanceId
    $report.DshBackupMatches=Test-CodeexBackup 'dsh' $d
    if ($c) {
      $report.SeparateIdentities=$true
      foreach($key in 'instanceId','historyKey','pairingTicket','lanSecret') {
        if (!$c.$key -or $c.$key -ceq $d.$key) { $report.SeparateIdentities=$false }
      }
      $report.SameInitialRoutes=($c.relayUrls -join ' ') -ceq ($d.relayUrls -join ' ')
    }
    if (!$DshPort -and (Test-Path -LiteralPath "$root\data\dsh-port")) {
      $DshPort=[int][IO.File]::ReadAllText("$root\data\dsh-port")
    }
    if ($DshPort) {
      $report.DshOnline=$false
      $api="http://127.0.0.1:$DshPort/api/relay"
      $check=Invoke-RestMethod -Uri "$api/status" -MaximumRedirection 0 -TimeoutSec 6
      if (!$d.instanceId -or $check.instanceId -cne $d.instanceId) { throw 'Instance mismatch' }
      $version=(Invoke-RestMethod -Uri "$api/update/status" -MaximumRedirection 0 -TimeoutSec 8).data
      $report.DshOnline=$true
      $report.DshOnly=$version.codeexEngine -eq 'dsh' -and !$version.localCodex
      $report.DshUpdatesOff=$version.autoUpdate -eq $false
      $report.DshRelayOnline=$check.tunnel.state -eq 'connected'
      $report.DshDevices=$check.devices.count
    }
  } catch {Write-Warning 'DSH is optional. If it is running, verify -DshPort.'}
}
[pscustomobject]$report
