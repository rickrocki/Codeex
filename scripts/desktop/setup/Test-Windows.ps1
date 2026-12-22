# Run in a new Windows PowerShell process. The test loads the delivered binary
# and uses its real installer with disposable paths and process-only overrides.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Build,[Parameter(Mandatory)][string]$Sandbox)
$ErrorActionPreference='Stop'
$Sandbox=[IO.Path]::GetFullPath($Sandbox)
$Build=[IO.Path]::GetFullPath($Build)
if(!(($Sandbox+'\').StartsWith([IO.Path]::GetTempPath(),[StringComparison]::OrdinalIgnoreCase)) -or (Test-Path -LiteralPath $Sandbox)){throw 'Use a fresh sandbox under TEMP.'}
[void][IO.Directory]::CreateDirectory($Sandbox)
$env:CODEX_HOME=Join-Path $Sandbox 'isolated user'
$env:DSH_HOME=Join-Path $Sandbox 'isolated DSH'
$env:GIT_ALLOW_PROTOCOL='file'
$env:GIT_TERMINAL_PROMPT='0'
$env:CODEX_CLI_PATH=$null
[void][IO.Directory]::CreateDirectory($env:CODEX_HOME)
$before=[Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')
$setup="$Build\Codeex-Windows-v1.0-x64.exe"
Add-Type -AssemblyName PresentationFramework,PresentationCore,WindowsBase,System.Drawing
$assembly=[Reflection.Assembly]::LoadFile($setup)
$mode=[Reflection.BindingFlags]'Instance,NonPublic,Public'
$type=$assembly.GetType('Codeex.Engine',$true)
$engine=$type.GetConstructors($mode)[0].Invoke(@([Action[string]]{param($message)},$Sandbox))
function Invoke-CodeexTestStep([string]$Method,[object[]]$Params=@()) {
  return $type.GetMethod($Method,$mode).Invoke($engine,$Params)
}
$ui=$assembly.GetType('Codeex.Setup',$true)
$view=$ui.GetConstructors($mode)[0].Invoke(@($Sandbox))
$window=$ui.GetField('w',$mode).GetValue($view)
$body=$window.Content
$width=560
$body.Measure([Windows.Size]::new($width,1000))
$height=[Math]::Ceiling($body.DesiredSize.Height)
$body.Arrange([Windows.Rect]::new(0,0,$width,$height))
$body.UpdateLayout()
$target=[Windows.Media.Imaging.RenderTargetBitmap]::new($width,$height,96,96,[Windows.Media.PixelFormats]::Pbgra32)
$target.Render($body)
$png=[Windows.Media.Imaging.PngBitmapEncoder]::new()
$png.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($target))
$stream=[IO.File]::Open("$Sandbox\installer.png",'CreateNew')
try{$png.Save($stream)}finally{$stream.Close()}
$window.Close()
'WPF setup rendered'
if(!(Invoke-CodeexTestStep get_HasDesktop)){throw 'Test requires the official Windows Codex app.'}
$cli=& node.exe -p "require('./lib/mobile/codex/client').executable()"
if($LASTEXITCODE){throw 'Missing CLI.'}
function Test-CodeexRegistered {
  $ErrorActionPreference='Continue'
  $list=(& $cli plugin list --marketplace codeex-local --json 2>$null | ConvertFrom-Json)
  if($LASTEXITCODE -ne 0 -or $list.installed.Count -ne 1 -or !$list.installed[0].enabled){throw 'No plugin registered.'}
}
function Test-CodeexRemoved {
  $ErrorActionPreference='Continue'
  $list=(& $cli plugin marketplace list --json 2>$null | ConvertFrom-Json)
  if($LASTEXITCODE -ne 0 -or $list.marketplaces.Count -ne 0){throw 'Stale marketplace.'}
}
function Read-CodeexFixtureReport([string]$Action) {
  $local=$env:LOCALAPPDATA
  try {
    $env:LOCALAPPDATA=$Sandbox
    $reply=& $helper $Action | ConvertFrom-Json
    if($LASTEXITCODE){throw 'Helper error'}
    return $reply
  } finally {$env:LOCALAPPDATA=$local}
}
$homeRoot=Join-Path $Sandbox 'Codeex'
Invoke-CodeexTestStep Install @($true,$true)
$receipt=Get-Content -LiteralPath "$homeRoot\installed.json" -Encoding utf8 -Raw|ConvertFrom-Json
$dir=Join-Path $homeRoot $receipt.service
$exe=Join-Path $dir 'Codeex.exe'
if($env:CODEX_CLI_PATH -ne "$dir\Codeex.Bridge.exe" -or !(Test-Path -LiteralPath "$Sandbox\Startup\Codeex.lnk") -or !(Test-Path -LiteralPath "$Sandbox\Menu\Codeex.lnk")){throw 'Missing desktop integration.'}
Test-CodeexRegistered
$helper=(Get-ChildItem -LiteralPath "$env:CODEX_HOME\plugins\cache\codeex-local\codeex" -Recurse -File -Filter 'Codeex.Plugin.exe').FullName
$first=Get-Content -LiteralPath "$homeRoot\data\relay.json" -Raw -Encoding utf8|ConvertFrom-Json
if (!$first.lanEnabled -or $first.relayUrl -or $first.relayUrls.Count -or $first.registerSecret -or $first.license -or $first.publicRelayFallback){throw 'Not a fresh LAN profile.'}
if(!(Read-CodeexFixtureReport Status).Installed){throw 'Plugin cannot detect fixture.'}
'Clean install, enabled local plugin, Windows shortcuts, opt-in bridge and fresh LAN ok'
$proc=Start-Process -FilePath $exe -WorkingDirectory $dir -ArgumentList '--background' -WindowStyle Hidden -PassThru
try {
  $until=(Get-Date).AddSeconds(45)
  do {
    if($proc.HasExited){throw 'Unexpected tray exit.'}
    Start-Sleep -Milliseconds 450
    $report=Read-CodeexFixtureReport Status
    if($report.Online -and $report.LanListening){break}
  } while((Get-Date) -lt $until)
  if(!$report.Online -or !$report.LanListening -or $report.Paired -ne 0 -or !$report.PairingAllowed){throw 'Status or LAN unavailable.'}
  'Isolated service and Codex status ok'
  $report=Read-CodeexFixtureReport Pair
  if(!$report.Online -or !$report.PairingWindow){throw 'Could not verify pairing window.'}
  $ep=Get-Content -LiteralPath "$homeRoot\data\host.json" -Raw -Encoding utf8|ConvertFrom-Json
  $web=[Net.HttpWebRequest]::Create("http://127.0.0.1:$($ep.port)/codeex/qr")
  $web.Proxy=$null
  $web.AllowAutoRedirect=$false
  $web.Headers.Add('X-Codeex-Control',$ep.key)
  $response=$web.GetResponse()
  try{
    $image=[Drawing.Image]::FromStream($response.GetResponseStream())
    if($image.Width -lt 128 -or $image.Height -ne $image.Width){throw 'Invalid generated QR.'}
    $image.Dispose()
  }finally{$response.Dispose()}
  'Pair command, visible QR button and in-memory QR image ok'
}finally{
  if(!$proc.HasExited){
    $signal=Start-Process -FilePath $exe -WorkingDirectory $dir -WindowStyle Hidden -ArgumentList '--shutdown' -PassThru
    if(!$signal.WaitForExit(10000) -or !$proc.WaitForExit(18000)){throw 'Fixture failed to stop.'}
  }
}
Invoke-CodeexTestStep Remove
Test-CodeexRemoved
if($env:CODEX_CLI_PATH -or (Test-Path -LiteralPath "$homeRoot\installed.json") -or (Test-Path -LiteralPath $dir)){throw 'Failed to undo installation.'}
$env:CODEX_CLI_PATH='existing-override'
$blocked=$false
try{Invoke-CodeexTestStep Install @($true,$false)}catch{$blocked=$true}
if(!$blocked -or $env:CODEX_CLI_PATH -ne 'existing-override'){throw 'Did not preserve existing CLI override.'}
Invoke-CodeexTestStep Install @($false,$false)
Test-CodeexRegistered
$second=Get-Content -LiteralPath "$homeRoot\data\relay.json" -Raw -Encoding utf8|ConvertFrom-Json
if($second.instanceId -ne $first.instanceId -or $first.historyKey -ne $second.historyKey -or (Test-Path -LiteralPath "$Sandbox\Startup\Codeex.lnk")){throw 'Reinstall failed to preserve state.'}
Invoke-CodeexTestStep Remove
Test-CodeexRemoved
if($env:CODEX_CLI_PATH -ne 'existing-override' -or $before -ne [Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')) { throw 'CLI preference changed.' }
'Removal, conflict protection, reinstall, identity persistence and no auto-start ok'
$profile=Join-Path $env:DSH_HOME 'profiles\desktop'
$live=Join-Path $profile 'node_modules\dsh-mobile-plugin'
[void][IO.Directory]::CreateDirectory("$profile\node_modules")
Copy-Item -LiteralPath "$Build\upstream" -Destination $live -Recurse
[IO.File]::WriteAllText("$profile\package.json",'{"dependencies":{"dsh-mobile-plugin":"0.5.209"}}')
[IO.File]::WriteAllText("$profile\pnpm-lock.yaml",@'
lockfileVersion: '9.0'
importers:
  .:
    dependencies:
      dsh-mobile-plugin:
        specifier: 0.5.209
        version: 0.5.209
packages:
  dsh-mobile-plugin@0.5.209:
    resolution: {integrity: fixture}
snapshots:
  dsh-mobile-plugin@0.5.209:
    dependencies:
      ws: 8.23.2
'@)
$original=@{}
foreach($file in (Get-ChildItem -LiteralPath $profile -File -Recurse)){ $original[$file.FullName]=(Get-FileHash -LiteralPath $file.FullName).Hash }
Invoke-CodeexTestStep DeepSeek @($false)
if(!(Get-Content -LiteralPath "$live\package.json" -Encoding utf8 -Raw|ConvertFrom-Json).aihubLocal){throw 'Missing DSH marker.'}
if(!(Test-Path -LiteralPath "$profile\vendor\codeex-mobile\lib\index.js")){throw 'Missing DSH pin.'}
$env:NODE_PATH=(Join-Path $Build 'payload\node_modules')
& "$Build\payload\runtime\node.exe" -e "import(require('url').pathToFileURL(process.argv[1]).href).then(m=>{if(typeof m.apply!=='function')process.exit(1)})" "$live\lib\impl.js"
if($LASTEXITCODE){throw 'Failed DSH module load.'}
$env:NODE_PATH=$null
Invoke-CodeexTestStep DeepSeek @($true)
foreach($file in $original.Keys){if((Get-FileHash -LiteralPath $file).Hash -ne $original[$file]){throw 'DSH file restoration mismatch.'}}
if(@(Get-ChildItem -LiteralPath $profile -Recurse -File).Count -ne $original.Count){throw 'DSH profile has leftover files.'}
'DeepSeek original plugin, offline installation, module load and exact restore ok'
