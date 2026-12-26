[CmdletBinding()]
param(
  [ValidateSet('Build','Install','Update','Rollback','Restore','Status')][string]$Action = 'Status',
  [string]$OutputFolder
)
$ErrorActionPreference = 'Stop'
$root = Join-Path $env:LOCALAPPDATA 'AIHub\CodexBridge'
$source = Join-Path $PSScriptRoot 'AIHubCodex.cs'
$sharedSource = Join-Path $PSScriptRoot 'SharedAppServer.cs'
$installation = Join-Path $PSScriptRoot 'Installation.cs'
if (!(Test-Path -LiteralPath $installation)) { $installation = Join-Path $PSScriptRoot '..\..\desktop\Installation.cs' }
if (!('Codeex.Installation' -as [type])) { Add-Type -Path $installation }
$key = 'CODEX_CLI_PATH'
$receipt = Join-Path $root 'installed.json'
$current = [Environment]::GetEnvironmentVariable($key, 'User')
$existing = if (Test-Path -LiteralPath $receipt) {
  Get-Content -LiteralPath $receipt -Encoding UTF8 -Raw | ConvertFrom-Json
}
function Get-AIHubDigest([string]$File) {
  return (Get-FileHash -LiteralPath $File -Algorithm SHA256).Hash
}
function Test-CodeexBridgeBuild($Build) {
  if (!$Build -or !$Build.path -or !$Build.digest) { return $false }
  $dir = Split-Path -Parent $Build.path
  if ((Split-Path -Leaf $dir) -notmatch '^build-[a-f0-9]{12}(-[a-f0-9]{8})?$' -or
      (Split-Path -Leaf $Build.path) -ne 'AIHubCodex.exe' -or !(Test-Path -LiteralPath $Build.path -PathType Leaf)) { return $false }
  $local = Join-Path (Join-Path $root (Split-Path -Leaf $dir)) 'AIHubCodex.exe'
  if (![Codeex.Installation]::SameFile($local, $Build.path)) { return $false }
  foreach ($item in $root,$dir,$Build.path) {
    if ((Get-Item -LiteralPath $item).Attributes -band [IO.FileAttributes]::ReparsePoint) { return $false }
  }
  return (Get-AIHubDigest $Build.path) -eq $Build.digest
}
function Set-CodeexBridgeVersion($Next) {
  if (!(Test-CodeexBridgeBuild $Next) -or !(Test-CodeexBridgeBuild $existing) -or
      [Environment]::GetEnvironmentVariable($key,'User') -ne $existing.path -or
      (Get-Content -LiteralPath $receipt -Encoding UTF8 -Raw | ConvertFrom-Json).path -ne $current) {
    throw 'The current CLI setting or verified build has changed. No preference was overwritten.'
  }
  $suffix=[Guid]::NewGuid().ToString('N')
  $backup=Join-Path $root "previous-$suffix.json"
  $Next.previous=[ordered]@{path=$existing.path; version=$existing.version; sourceHash=$existing.sourceHash; digest=$existing.digest}
  [IO.File]::WriteAllText("$receipt.$suffix", ($Next | ConvertTo-Json -Depth 4))
  [IO.File]::Replace("$receipt.$suffix", $receipt, $backup)
  try {
    [Environment]::SetEnvironmentVariable($key, $Next.path, 'User')
    if ([Environment]::GetEnvironmentVariable($key,'User') -ne $Next.path) { throw 'Could not apply the user preference.' }
  } catch {
    if ([Environment]::GetEnvironmentVariable($key,'User') -eq $Next.path) {
      [Environment]::SetEnvironmentVariable($key, $current, 'User')
    }
    [IO.File]::Replace($backup, $receipt, (Join-Path $root "failed-$suffix.json"))
    throw
  }
  Write-Output "Verified $($Next.version). Reopen Codex after the current task to activate this build."
}
if ($Action -eq 'Status') {
  $enabled = [bool]($existing -and $current -and $current -eq $existing.path)
  $verified = [bool]($enabled -and (Test-Path -LiteralPath $current -PathType Leaf) -and
    (Get-AIHubDigest $current) -eq $existing.digest)
  [pscustomobject]@{Enabled=$enabled; Verified=$verified; Version=$existing.version}
  return
}
if ($Action -eq 'Restore') {
  if (!$existing -or $current -ne $existing.path) { throw 'Launcher preference changed externally. Nothing changed.' }
  [Environment]::SetEnvironmentVariable($key, $null, 'User')
  if ([Environment]::GetEnvironmentVariable($key, 'User')) { throw 'Could not restore the CLI setting.' }
  $retired = Join-Path $root ('restored-' + [Guid]::NewGuid().ToString('N') + '.json')
  [IO.File]::Move($receipt, $retired)
  Write-Output 'Original user preference restored for the next Desktop launch.'
  return
}
if ($Action -eq 'Install' -and ($current -or $existing -or [Environment]::GetEnvironmentVariable($key,'Machine'))) {
  throw 'An existing CLI override or installation was detected. No preference was overwritten.'
}
if ($Action -in 'Update','Rollback') {
  if (!(Test-CodeexBridgeBuild $existing) -or $current -ne $existing.path) { throw 'Not the installed Codeex launcher.' }
  if ($Action -eq 'Rollback') {
    $prior=$existing.previous
    if (!(Test-CodeexBridgeBuild $prior)) { throw 'There is no verified previous launcher.' }
    Set-CodeexBridgeVersion ([ordered]@{path=$prior.path; version=$prior.version; sourceHash=$prior.sourceHash; digest=$prior.digest})
    return
  }
}
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$parts=(Get-AIHubDigest $source)+(Get-AIHubDigest $sharedSource)+(Get-AIHubDigest $installation)
$sha=[Security.Cryptography.SHA256]::Create()
try { $hash=[BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::ASCII.GetBytes($parts))).Replace('-','') }
finally { $sha.Dispose() }
if ($Action -eq 'Update' -and $existing.sourceHash -eq $hash) { Write-Output 'Already current.'; return }
if ($Action -eq 'Build') {
  if (!$OutputFolder -or ![IO.Path]::IsPathRooted($OutputFolder)) { throw 'An absolute build folder is required.' }
  $target = [IO.Path]::GetFullPath($OutputFolder)
} else {
  $target = Join-Path $root ('build-' + $hash.Substring(0,12))
  if (Test-Path -LiteralPath $target) { $target += '-' + [Guid]::NewGuid().ToString('N').Substring(0,8) }
}
if (Test-Path -LiteralPath $target) { throw 'Build folder already exists.' }
$sourceRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\..'))
Push-Location -LiteralPath $sourceRoot
try {
  $original = node -p "require('./lib/mobile/codex/client').executable()"
  if ($LASTEXITCODE -ne 0 -or !(Test-Path -LiteralPath $original -PathType Leaf)) { throw 'Missing original Codex CLI.' }
} finally { Pop-Location }
$version = & $original --version
if ($LASTEXITCODE -ne 0 -or $version -notmatch '^codex-cli [\w.-]+$') { throw 'Invalid original Codex version.' }
[void][IO.Directory]::CreateDirectory($target)
$exe = Join-Path $target 'AIHubCodex.exe'
& $compiler /nologo /target:exe /optimize+ /platform:anycpu /reference:System.Web.Extensions.dll "/out:$exe" $source $sharedSource $installation
if ($LASTEXITCODE -ne 0) { throw 'Launcher build failed.' }
[IO.File]::WriteAllText((Join-Path $target 'original-cli.txt'), $original)
[IO.File]::Copy($source, (Join-Path $target 'AIHubCodex.cs'))
[IO.File]::Copy($sharedSource, (Join-Path $target 'SharedAppServer.cs'))
[IO.File]::Copy([IO.Path]::GetFullPath($installation), (Join-Path $target 'Installation.cs'))
[IO.File]::Copy($PSCommandPath, (Join-Path $target 'Install-AIHubCodex.ps1'))
$actual = & $exe --version
if ($LASTEXITCODE -ne 0 -or $actual -ne $version) { throw 'CLI passthrough check failed.' }
if ($Action -eq 'Build') { Write-Output $exe; return }
$env:AIHUB_LAUNCHER_TEST = $exe
try {
  & node --test (Join-Path $sourceRoot 'test\codex-desktop.test.cjs') (Join-Path $sourceRoot 'test\codex-shared.test.cjs')
  if ($LASTEXITCODE -ne 0) { throw 'Desktop integration check failed. No preference changed.' }
} finally { [Environment]::SetEnvironmentVariable('AIHUB_LAUNCHER_TEST', $null, 'Process') }
# Explorer and a packaged Desktop may resolve LocalAppData differently.
# Pin the verified physical build so the tray can also find it at sign-in.
$exe = [Codeex.Installation]::PhysicalFile($exe)
$record = [ordered]@{previous=$null; path=$exe; version=$version; sourceHash=$hash; digest=(Get-AIHubDigest $exe)}
if ($Action -eq 'Update') { Set-CodeexBridgeVersion $record; return }
if ([Environment]::GetEnvironmentVariable($key, 'User')) { throw 'Another CLI was selected during installation.' }
[IO.File]::WriteAllText($receipt, ($record | ConvertTo-Json))
[Environment]::SetEnvironmentVariable($key, $exe, 'User')
if ([Environment]::GetEnvironmentVariable($key,'User') -ne $exe) { throw 'Could not apply the user preference.' }
Write-Output "Verified $version. The launcher will apply on the next Desktop launch."
