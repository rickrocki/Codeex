# Run under Windows PowerShell 5.1. The installed account and all real
# pairings stay outside this test. No published installer is required.
param([Parameter(Mandatory)][string]$Build,[switch]$Rollback,[switch]$Automatic)
$ErrorActionPreference='Stop'
if($Rollback -and $Automatic){throw 'Select one scenario per run.'}
$Build=[IO.Path]::GetFullPath($Build)
$Sandbox=[IO.Path]::GetFullPath((Join-Path ([IO.Path]::GetTempPath()) ('pilot-check-'+[guid]::NewGuid().ToString('N').Substring(0,12))))
if(!(($Sandbox+'\').StartsWith([IO.Path]::GetTempPath(),[StringComparison]::OrdinalIgnoreCase)) -or (Test-Path -LiteralPath $Sandbox)){throw 'Use a fresh sandbox under TEMP.'}
[void][IO.Directory]::CreateDirectory($Sandbox)
$env:CODEX_HOME=Join-Path $Sandbox 'isolated'
$env:DSH_HOME=Join-Path $Sandbox 'dsh'
$env:CODEX_CLI_PATH=$null
$env:GIT_ALLOW_PROTOCOL='file'
$env:GIT_TERMINAL_PROMPT='0'
[void][IO.Directory]::CreateDirectory($env:CODEX_HOME)
$before=[Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')
$homeRoot=Join-Path $Sandbox 'Codeex'
$updates=Join-Path $homeRoot 'data\windows-updates'
$setup=Join-Path $Build 'Pilot-Windows-v3.11-x64.exe'
Add-Type -AssemblyName PresentationFramework,PresentationCore,WindowsBase,System.Drawing
$assembly=[Reflection.Assembly]::LoadFile($setup)
$mode=[Reflection.BindingFlags]'Instance,NonPublic,Public'
$type=$assembly.GetType('Codeex.Engine',$true)
$engine=$type.GetConstructors($mode)[0].Invoke(@([Action[string]]{param($message)},$Sandbox))
function Invoke-PilotFixture([string]$Method,[object[]]$Params=@()) {
  return $type.GetMethod($Method,$mode).Invoke($engine,$Params)
}
function Read-PilotRecord {
  return Get-Content -LiteralPath "$homeRoot\installed.json" -Raw -Encoding UTF8 | ConvertFrom-Json
}
function Read-PilotTestIdentity {
  # The LAN port can be reassigned on launch when the test machine is busy.
  $saved=Get-Content -LiteralPath "$homeRoot\data\relay.json" -Raw -Encoding UTF8 | ConvertFrom-Json
  if(!$saved.instanceId -or !$saved.historyKey -or !$saved.lanSecret -or !$saved.pairingTicket) { throw 'Missing test identity' }
  return ($saved | Select-Object instanceId,historyKey,lanSecret,pairingTicket,relayUrls,pairingPolicy | ConvertTo-Json -Compress)
}
function Wait-PilotReady([string]$Dir) {
  $last=Get-Date
  $health=$assembly.GetType('Codeex.Health',$true).GetMethod('Probe',[Reflection.BindingFlags]'Static,NonPublic')
  do {
    try {
      $h=$health.Invoke($null,@($homeRoot.ToString(),$Dir.ToString()))
      if($h.ready -and !$h.trial -and $h.idle -and $h.protocol -eq 1){return $h}
    }catch{$reason=$_.Exception.GetBaseException().Message}
    Start-Sleep -Milliseconds 300
  }while((Get-Date) -lt $last.AddSeconds(32))
  throw "The isolated tray did not become ready. $reason"
}
function Stop-PilotFixture([string]$Dir) {
  if(!$Dir -or !([IO.Path]::GetFullPath($Dir)).StartsWith($homeRoot+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Invalid fixture path'}
  $exe=Join-Path $Dir 'Pilot.exe'
  if(Test-Path -LiteralPath $exe){
    $signal=Start-Process -WindowStyle Hidden -FilePath $exe -ArgumentList '--shutdown' -WorkingDirectory $Dir -PassThru
    [void]$signal.WaitForExit(10000)
  }
}

function Write-PilotJson($File,$Data) {
  [IO.File]::WriteAllText($File,($Data|ConvertTo-Json -Depth 5 -Compress),[Text.UTF8Encoding]::new($false))
}
function Wait-PilotMarker($Name,$Process) {
  $until=(Get-Date).AddSeconds(35)
  $path=Join-Path $Sandbox $Name
  while(!(Test-Path -LiteralPath $path)){
    if($Process.HasExited -or (Get-Date) -gt $until) {
      Get-Content "$Sandbox\driver.err" -Tail 6
      throw "Missing test marker $Name"
    }
    Start-Sleep -Milliseconds 150
  }
}
# Produce a lower-version copy of this very tray so that all normal upgrade
# and ownership checks are exercised, without installing any archived release.
function New-PilotTestTray([string]$Dir) {
  $desktop=(Resolve-Path "$PSScriptRoot\..\..\..\desktop").Path
  $fx=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
  $wpf=Join-Path $fx WPF
  $traySource=(Get-Content "$desktop\Codeex.cs" -Raw -Encoding UTF8).Replace('AssemblyVersion("3.11.0.0")','AssemblyVersion("2.7.0.0")')
  [IO.File]::WriteAllText("$Sandbox\Tray.cs",$traySource,[Text.UTF8Encoding]::new($false))
  $sources=@('/nologo','/optimize+','/target:winexe','/codepage:65001',"/out:$Dir\Pilot.exe","/win32icon:$Build\setup.ico",
    "/resource:$desktop\..\icon.png,icon.png","/resource:$desktop\ExitPrompt.xaml,ExitPrompt.xaml",
    '/r:System.Web.Extensions.dll','/r:System.Windows.Forms.dll','/r:System.Drawing.dll','/r:System.Xaml.dll',
    "/r:$wpf\WindowsBase.dll","/r:$wpf\PresentationCore.dll","/r:$wpf\PresentationFramework.dll",
    "/r:$Dir\Microsoft.Web.WebView2.Core.dll","/r:$Dir\Microsoft.Web.WebView2.Wpf.dll","$desktop\PilotDesktop.cs","$desktop\TrayExit.cs","$desktop\PilotIsland.cs","$desktop\IslandPipe.cs","$desktop\CaptureArea.cs",
    "$desktop\Installation.cs","$desktop\ReleaseLayout.cs","$Sandbox\Tray.cs","$desktop\Transfer.cs","$desktop\WindowsUpdate.cs")
  & "$fx\csc.exe" @sources
  if($LASTEXITCODE){throw 'Could not compile test tray'}
  $table=Get-Content "$Dir\inventory.json" -Raw -Encoding UTF8 | ConvertFrom-Json
  $record=Read-PilotRecord
  $record.sha256=(Get-FileHash -LiteralPath "$Dir\Pilot.exe").Hash.ToLowerInvariant()
  $table.'Pilot.exe'=$record.sha256
  if($Automatic) {
    # Replace only the old agent's HTTP transport with local files. The normal
    # release selection, size/hash/version checks and --apply-live run unchanged.
    $agent=(Get-Content "$desktop\UpdateAgent.cs" -Raw -Encoding UTF8).Replace('AssemblyVersion("3.11.0.0")','AssemblyVersion("2.7.0.0")')
    $network=Get-Content "$desktop\WindowsUpdate.cs" -Raw -Encoding UTF8
    $fetch='FetchWithFallback(target, direct => FetchOnce(url,target,limit,asset,direct,progress));'
    if(!$network.Contains($fetch)){throw 'Cannot isolate network transport'}
    $network=$network.Replace($fetch,'using(var data=File.OpenRead(Path.Combine(Control.Home,asset?(url.EndsWith(".json")?"manifest.json":"fixture.exe"):"fixture.json"))) CopyDownload(data,target,limit,progress);')
    [IO.File]::WriteAllText("$Sandbox\Agent.cs",$agent)
    [IO.File]::WriteAllText("$Sandbox\Network.cs",$network)
    $common=@('/nologo','/optimize+','/platform:x64','/target:winexe','/codepage:65001','/r:System.Web.Extensions.dll','/r:Microsoft.CSharp.dll')
    $layout=@("$desktop\Installation.cs","$desktop\ReleaseLayout.cs")
    & "$fx\csc.exe" @common /define:UPDATE_AGENT "/out:$Dir\Pilot.Updater.exe" @layout "$Sandbox\Agent.cs" "$Sandbox\Network.cs"
    if($LASTEXITCODE){throw 'Cannot compile offline agent'}
    $table.'Pilot.Updater.exe'=(Get-FileHash "$Dir\Pilot.Updater.exe").Hash.ToLowerInvariant()
    $record.agentHash=$table.'Pilot.Updater.exe'
    # The installer MUST construct the sandbox engine, with process-only
    # preference changes and isolated shortcuts. This variant never ships.
    $ui=Get-Content "$PSScriptRoot\Setup.cs" -Raw -Encoding UTF8
    if(!$ui.Contains('new Engine(message=>{}).ApplyFromTray')){throw 'Cannot isolate the installer'}
    $ui=$ui.Replace('new Engine(message=>{}).ApplyFromTray',('new Engine(message=>{},@"'+$Sandbox+'").ApplyFromTray'))
    [IO.File]::WriteAllText("$Sandbox\Setup.cs",$ui)
    $gui=@('/r:System.IO.Compression.dll','/r:System.Xaml.dll',"/r:$wpf\WindowsBase.dll","/r:$wpf\PresentationCore.dll","/r:$wpf\PresentationFramework.dll",
      "/resource:$Build\payload.zip,payload.zip","/resource:$Build\payload.json,payload.json")
    & "$fx\csc.exe" @common "/out:$homeRoot\fixture.exe" @gui @layout "$PSScriptRoot\Engine.cs" "$Sandbox\Setup.cs"
    if($LASTEXITCODE){throw 'Cannot compile sandbox installer'}
    $manifest=@{schema=1;tag='windows-v3.11';name='Pilot-Windows-v3.11-x64.exe';size=(Get-Item "$homeRoot\fixture.exe").Length;
      sha256=(Get-FileHash "$homeRoot\fixture.exe").Hash.ToLowerInvariant()}
    [IO.File]::WriteAllText("$homeRoot\manifest.json",($manifest|ConvertTo-Json -Compress))
    $release=@{tag_name=$manifest.tag;prerelease=$false;assets=@(@{name=$manifest.name},@{name='pilot-windows.json'})}
    [IO.File]::WriteAllText("$homeRoot\fixture.json",('['+($release|ConvertTo-Json -Depth 5 -Compress)+']'))
  }
  Write-PilotJson "$Dir\inventory.json" $table
  $record.inventory=(Get-FileHash "$Dir\inventory.json").Hash.ToLowerInvariant()
  $record.package='Pilot-Windows-v2.7'
  Write-PilotJson "$homeRoot\installed.json" $record
}

Invoke-PilotFixture Install @($true,$true)
'Fresh install, stable CLI entry and local plugin registration OK'
[void][IO.Directory]::CreateDirectory($updates)
if(!$Automatic){ [IO.File]::WriteAllText("$updates\disabled",'') }
$record=Read-PilotRecord
$firstDir=Join-Path $homeRoot $record.service
$bridge=$env:CODEX_CLI_PATH
if($bridge -ne "$homeRoot\core-v1\Pilot.Bridge.exe" -or $record.protocol -ne 1){throw 'Wrong bootstrap'}
New-PilotTestTray $firstDir
$identity=Read-PilotTestIdentity
$setupCopy=Join-Path $updates 'fixture-manual.exe'
Copy-Item -LiteralPath $setup -Destination $setupCopy
$updateAssembly=[Reflection.Assembly]::LoadFile($setupCopy)
$updateType=$updateAssembly.GetType('Codeex.Engine',$true)
$onStage=[Action[string]]{
  param($message)
  if($Rollback -and $tray -and $tray.HasExited) {
    # Only the uncommitted disposable service is made unstartable.
    $trial=@(Get-ChildItem -LiteralPath $homeRoot -Directory -Filter 'service-*' | Where-Object {$_.Name -ne $record.service})
    if($trial.Count -ne 1 -or $trial[0].LinkType -or $trial[0].Parent.FullName -ne $homeRoot){throw 'Unexpected trial path'}
    $nodePath=Join-Path $trial[0].FullName 'node.path'
    Remove-Item -LiteralPath $nodePath
    [IO.File]::WriteAllText("$Sandbox\fault-injected",'')
  }
}
$updateEngine=$updateType.GetConstructors($mode)[0].Invoke(@($onStage,$Sandbox))
if (!$updateType.GetMethod('get_CanUpdate',$mode).Invoke($updateEngine,@())) {throw 'Candidate did not qualify'}
$driver=Start-Process -WindowStyle Hidden -FilePath "$Build\payload\runtime\node.exe" -WorkingDirectory $Sandbox -ArgumentList ('"'+$PSScriptRoot+'\test-update-desktop.cjs"'),('"'+$Sandbox+'"') -PassThru -RedirectStandardError "$Sandbox\driver.err" -RedirectStandardOutput "$Sandbox\driver.out"
try {
  Wait-PilotMarker 'desktop-ready' $driver
  $tray=Start-Process -WindowStyle Hidden -FilePath "$firstDir\Pilot.exe" -WorkingDirectory $firstDir -ArgumentList '--background' -PassThru
  $health=Wait-PilotReady $firstDir
  if(!$health.shared){throw 'No connection to running desktop'}
  Start-Sleep -Seconds 1
  if(!(Get-Process -Name Pilot.Updater -ErrorAction SilentlyContinue | Where-Object {$_.Path -eq "$firstDir\Pilot.Updater.exe"})){throw 'Updater missing'}
  'Running desktop and independent update agent OK'
  if($Automatic){
    $until=(Get-Date).AddSeconds(100)
    while((Read-PilotRecord).service -eq $record.service -and (Get-Date) -lt $until){
      if(Test-Path "$updates\failed"){throw 'Automatic switch was rejected'}
      Start-Sleep -Milliseconds 250
    }
    [IO.File]::WriteAllText("$updates\disabled",'')
    if(!(Test-Path "$updates\Pilot-Windows-v3.11-x64.exe")){throw 'No automatic download'}
    'Scheduled detection, download, verification and silent handoff without a click OK'
    $result=0
  }else{
    $apply=$updateType.GetMethod('ApplyFromTray',$mode)
    $deferred=$apply.Invoke($updateEngine,@([int]$tray.Id,$true,$false))
    if ($deferred -ne 3 -or $tray.HasExited -or (Read-PilotRecord).service -ne $record.service) {throw "Disabled auto-update was not deferred ($deferred)"}
    'Disabled automatic switch deferred without stopping old tray'
    $result=$apply.Invoke($updateEngine,@([int]$tray.Id,$true,$true))
  }
  $current=Read-PilotRecord
  $activeDir=Join-Path $homeRoot $current.service
  if($Rollback){
    if($result -ne 1 -or $current.service -ne $record.service -or !(Test-Path "$updates\failed") -or
        !(Test-Path "$Sandbox\fault-injected")){throw "Rollback failed ($result)"}
    'Failed candidate left the previous receipt active'
  }else{
    if($result -ne 0 -or $current.service -eq $record.service -or !$tray.HasExited){throw "Switch failed ($result)"}
    $previous=Get-Content "$homeRoot\previous.json" -Encoding UTF8 -Raw|ConvertFrom-Json
    if($previous.service -ne $record.service -or !(Test-Path "$firstDir\Pilot.exe")){throw 'No previous version'}
    'Candidate committed and old version retained'
  }
  if($bridge -ne $env:CODEX_CLI_PATH){throw 'CLI entry changed'}
  if((Read-PilotTestIdentity) -ne $identity){throw 'Pairing identity changed'}
  if(!(Wait-PilotReady $activeDir).shared){throw 'The desktop link was not restored'}
  [IO.File]::WriteAllText("$Sandbox\verify",'')
  Wait-PilotMarker 'verified' $driver
  'Same desktop process, active turn, and one follow-up verified'
} finally {
  [IO.File]::WriteAllText("$Sandbox\stop",'')
  [void]$driver.WaitForExit(15000)
  Stop-PilotFixture (Join-Path $homeRoot (Read-PilotRecord).service)
}
if(!$Rollback){ Invoke-PilotFixture Remove }
if($before -ne [Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')){throw 'User preference changed'}
'Isolated Windows handoff passed'
