# Run in a new Windows PowerShell process. The test loads the delivered binary
# and uses its real installer with disposable paths and process-only overrides.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Build,[Parameter(Mandatory)][string]$Sandbox,[string[]]$PreviousSetup=@(),[switch]$UpgradeOnly,[switch]$DesktopSmoke)
$ErrorActionPreference='Stop'
if (![Environment]::Is64BitProcess) { throw 'Run this test with 64-bit Windows PowerShell.' }
if ($UpgradeOnly -and !$PreviousSetup.Count){throw 'Specify the verified previous installer for the upgrade test.'}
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
$setup="$Build\Pilot-Windows-v3.15-x64.exe"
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
# Verify the delivered updater without consuming any Gitee quota.
Add-Type -ReferencedAssemblies System.Web.Extensions,System -TypeDefinition @"
using System;
using System.IO;
using System.Net;
using System.Reflection;
public static class CheckCodeexRoutes {
    sealed class ProgressRecorder : IProgress<int> {
        public int last = -1;
        public void Report(int n) {
            if (n<=last || n>100) throw new Exception("Invalid progress");
            last = n;
        }
    }
    public static void Verify(string path) {
        Type updater = Assembly.LoadFile(path).GetType("Codeex.WindowsUpdate", true);
        BindingFlags flags = BindingFlags.NonPublic | BindingFlags.Static;
        MethodInfo describe = updater.GetMethod("Describe", flags);
        MethodInfo fetch = updater.GetMethod("FetchWithFallback", flags);
        MethodInfo copy = updater.GetMethod("CopyDownload", flags);
        var select = updater.GetMethod("SelectRelease", flags);
        var serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
        Func<string,string> row = tag => "{'tag_name':'windows-v"+tag+"','prerelease':false,'assets':["+
            "{'name':'Pilot-Windows-v"+tag+"-x64.exe'},{'name':'pilot-windows.json'}]}";
        string json = "["+row("3.9")+","+row("3.10")+","+row("4.0").Replace("false","true")+","+
            row("5.0").Replace("pilot-windows.json","codeex-update.json")+","+row("6.0").Replace("windows-v","v")+"]";
        var list = serializer.Deserialize(json,select.GetParameters()[0].ParameterType);
        var chosen = select.Invoke(null,new object[]{list});
        var instance = BindingFlags.NonPublic | BindingFlags.Instance;
        if (chosen==null || (string)updater.GetField("Tag",instance).GetValue(chosen)!="windows-v3.10")
            throw new Exception("Unexpected Windows release");
        var read = updater.GetMethod("ReadManifest",instance);
        string manifest = "{'schema':1,'name':'Pilot-Windows-v3.10-x64.exe','tag':'windows-v3.10',"+
            "'size':10,'sha256':'"+new string('a',64)+"'}";
        read.Invoke(chosen,new object[]{manifest});
        foreach (var bad in new[]{manifest.Replace("windows-v3.10","windows-v4.0"),manifest.Replace("Pilot","Other"),
            manifest.Replace(":10",":0"),manifest.Replace("aaaa","z")}) {
            try { read.Invoke(chosen,new object[]{bad}); throw new Exception("Accepted mismatched manifest"); }
            catch (TargetInvocationException ex) { if (!(ex.InnerException is InvalidDataException)) throw; }
        }
        var record = new ProgressRecorder();
        using (var input = new MemoryStream(new byte[131072]))
        using (var destination = new MemoryStream()) {
            copy.Invoke(null,new object[]{input,destination,input.Length,record});
            if (record.last!=100 || destination.Length!=input.Length) throw new Exception("Incomplete download");
            input.Position=0;
            try { copy.Invoke(null,new object[]{input,destination,input.Length,null}); throw new Exception("Limit ignored"); }
            catch (TargetInvocationException ex) { if (!(ex.InnerException is InvalidDataException)) throw; }
        }
        var headers = new WebHeaderCollection();
        headers["X-RateLimit-Remaining"] = "0";
        headers["X-RateLimit-Reset"] = DateTimeOffset.UtcNow.AddMinutes(15).ToUnixTimeSeconds().ToString();
        Func<WebExceptionStatus,int,Exception> error = (status,code) =>
            (Exception)describe.Invoke(null,new object[]{status,code,headers});
        var limited = error(WebExceptionStatus.ProtocolError,403);
        var fields = BindingFlags.NonPublic | BindingFlags.Instance;
        Func<Exception,bool> canRetry = ex => (bool)ex.GetType().GetField("MayRetryDirect",fields).GetValue(ex);
        if (!canRetry(limited) || limited.GetType().GetField("RetryAt",fields).GetValue(limited)==null)
            throw new Exception("Missing rate reset");
        headers.Clear();
        if (canRetry(error(WebExceptionStatus.ProtocolError,403)) ||
            canRetry(error(WebExceptionStatus.TrustFailure,0)) ||
            !canRetry(error(WebExceptionStatus.Timeout,0)) ||
            !canRetry(error(WebExceptionStatus.ProtocolError,429))) throw new Exception("Wrong retry policy");
        using (var target = new MemoryStream()) {
            int calls = 0;
            Action<bool> route = direct => {
                calls++;
                if (!direct) {
                    target.WriteByte(1);
                    throw limited;
                }
                if (target.Position!=0 || target.Length!=0) throw new Exception("Stale proxy bytes");
                target.WriteByte(2);
            };
            fetch.Invoke(null, new object[]{target,route});
            if (calls!=2 || target.Length!=1 || target.ToArray()[0]!=2) throw new Exception("Invalid fallback");
            calls = 0;
            Action<bool> fail = direct => { calls++; throw limited; };
            try { fetch.Invoke(null,new object[]{target,fail}); throw new Exception("Expected quota failure"); }
            catch (TargetInvocationException ex) {
                if (calls!=2 || ex.InnerException!=limited) throw;
            }
        }
    }
}
"@
[CheckCodeexRoutes]::Verify((Join-Path $Build 'payload\Pilot.exe'))
'Windows updater rate limit, direct fallback and error checks passed'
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
# Optional real upgrades from earlier public Windows installers. No
# fixture may touch a user preference or run an unverified executable.
$legacyHashes=@{
  'Pilot-Windows-v3.14-x64.exe'='36682fc3abc568c1729dd3be3c13fddfdd4b511a1ee66ff8c15135bed8aa7097'
  'Pilot-Windows-v2.11-x64.exe'='2cbf6ab29961b4de6ba42cd4ea932eefcba98874be03df89f2a6cd84f316ec32'
  'Pilot-Windows-v3.10-x64.exe'='740b223c6989677ac1c8f85fc3b0ea9fccd8f3ac15bb28c81bc898f18046b311'
  'Pilot-Windows-v3.9-x64.exe'='ddb9f1fa88a1a3ec17a9d1e626cb45716653c35ac9c33f2ac90af4e3b4794cf1'
  'Pilot-Windows-v3.8-x64.exe'='f477d24c113e3be667dbf68e2b08e1285483ef5bd0147eac857bd37914a88334'
  'Pilot-Windows-v3.7-x64.exe'='40a75c8271ec838f7b583a3ede058f4f0efba3899001d9381760a9df2576bc99'
  'Pilot-Windows-v3.6-x64.exe'='e991d5ae35198b611eaf6bf318799df9a1f12c3a127afece086961eb9b079bb8'
  'Pilot-Windows-v3.5-x64.exe'='14aabc432be573b51646aae9aaed4428e89d175ab014bd50276dac912cf334f7'
  'Pilot-Windows-v3.4-x64.exe'='db7332998d61403fea86fc7b049efc0f83424592145317e462e9d5f5f4f6ea14'
  'Pilot-Windows-v3.3-x64.exe'='5669f9798bb8a7a80088f91582ba1354f44caf57a701e23749d557fe1d0b79ae'
  'Pilot-Windows-v3.2-x64.exe'='436f781c3e875132aca085d07564912be11598aa7e11a38e763e5115823698b9'
  'Pilot-Windows-v3.1-x64.exe'='3ce9c9a0fcd1b08be89bf748ac629d5eaef463ccef93e9c7a67bdd7f34a6be23'
  'Pilot-Windows-v3.0-x64.exe'='d85dc5b8de966291242ea31c7c288bfa5e34597c1ea26e52a957afb459f0bb90'
  'Pilot-Windows-v2.7-x64.exe'='6f0a095c4d0def6b6345a6bfba54e405849b140cc7657e9d25709c72cd1e5874'
  'Pilot-Windows-v2.0-x64.exe'='c4e2c52ec7480d2727a4b900b20eb5693725fa7001bd8849c1d38883a1fff838'
  'Codeex-Windows-v1.11-x64.exe'='691ed4e1d2042bc6c96bedff695072241ae857fc4e7dc999a052a23967d23c94'
  'Codeex-Windows-v2.0-x64.exe'='e32e15e2991140644ebb3d976069c6fc82c68ef37f4073a6b7e2a9d855cf3179'
  'Codeex-Windows-v1.7-x64.exe'='29cd77d30409ffd7c8a7d2eac0e53c33dc4cfe70e4442f28dc7e8b203bee65e8'
  'Codeex-Windows-v1.6-x64.exe'='69736e54b2d14444bb7b3db784ead1cbc49d91bf1f99d8f7ffde53cf470fc54b'
  'Codeex-Windows-v1.0-x64.exe'='f57bc297fb7f08b02f12befffb93e839d2b9a3408e6e59ccc8d4fafb42b57dc0'
  'Codeex-Windows-v1.3-x64.exe'='1a0973c40831515afc82ba4d07f1b415322d2b120f3353f6a4ad8ba430297779'
  'Codeex-Windows-v1.5-x64.exe'='0651b11ebacc51f838df706c3baafe5822b1886048a130d449bc886cca32b1e3'
  'Codeex-Windows-v1.4-x64.exe'='0b59b59ea4026a1df3b557c06f3cdeb604ad7d6a2bd47d860d0773ae135a8c9f'
}
foreach ($previous in $PreviousSetup) {
  $name=[IO.Path]::GetFileName($previous)
  if (!$legacyHashes.ContainsKey($name) -or (Get-FileHash -LiteralPath $previous).Hash -ne $legacyHashes[$name]) {
    throw 'Unverified previous installer.'
  }
  $old=[Reflection.Assembly]::LoadFile([IO.Path]::GetFullPath($previous))
  $oldType=$old.GetType('Codeex.Engine',$true)
  $oldEngine=$oldType.GetConstructors($mode)[0].Invoke(@([Action[string]]{param($message)},$Sandbox))
  $oldType.GetMethod('Install',$mode).Invoke($oldEngine,@($true,$true))
  $knownProfile=$name -in @('Pilot-Windows-v3.14-x64.exe','Pilot-Windows-v2.7-x64.exe','Pilot-Windows-v3.0-x64.exe','Pilot-Windows-v3.1-x64.exe','Pilot-Windows-v3.2-x64.exe','Pilot-Windows-v3.3-x64.exe','Pilot-Windows-v3.4-x64.exe','Pilot-Windows-v3.5-x64.exe','Pilot-Windows-v3.6-x64.exe','Pilot-Windows-v3.7-x64.exe','Pilot-Windows-v3.8-x64.exe','Pilot-Windows-v3.9-x64.exe','Pilot-Windows-v3.10-x64.exe','Pilot-Windows-v2.11-x64.exe')
  if ($knownProfile) { $sourceTag=$name.Split('-')[2].Replace('.','') }
  if ($knownProfile) {
    $seedRecord=Get-Content -LiteralPath "$homeRoot\installed.json" -Raw -Encoding UTF8|ConvertFrom-Json
    if ($seedRecord.package -ne $name.Replace('-x64.exe','')){throw 'Previous service version mismatch.'}
    $pairTest=Join-Path $PSScriptRoot 'test-pairing-continuity.cjs'
    & "$homeRoot\$($seedRecord.service)\runtime\node.exe" $pairTest seed $Sandbox
    if ($LASTEXITCODE){throw "Could not seed synthetic pairing for $name."}
    $deviceHash=(Get-FileHash -LiteralPath "$homeRoot\data\relay-device-credentials.json").Hash
    $stableBridge=(Get-FileHash -LiteralPath $env:CODEX_CLI_PATH).Hash
    $upgradeUi=$ui.GetConstructors($mode)[0].Invoke(@($Sandbox))
    $upgradeWindow=$ui.GetField('w',$mode).GetValue($upgradeUi)
    if (!$upgradeWindow.FindName('Primary').IsEnabled){throw "Upgrade button disabled for $name."}
    $upgradeBody=$upgradeWindow.Content
    $upgradeBody.Measure([Windows.Size]::new($width,1000))
    $upgradeHeight=[Math]::Ceiling($upgradeBody.DesiredSize.Height)
    $upgradeBody.Arrange([Windows.Rect]::new(0,0,$width,$upgradeHeight))
    $upgradeBody.UpdateLayout()
    $upgradeTarget=[Windows.Media.Imaging.RenderTargetBitmap]::new($width,$upgradeHeight,96,96,[Windows.Media.PixelFormats]::Pbgra32)
    $upgradeTarget.Render($upgradeBody)
    $upgradePng=[Windows.Media.Imaging.PngBitmapEncoder]::new()
    $upgradePng.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($upgradeTarget))
    $upgradeStream=[IO.File]::Open("$Sandbox\upgrade-from-$sourceTag.png",'CreateNew')
    try{$upgradePng.Save($upgradeStream)}finally{$upgradeStream.Close()}
    $upgradeWindow.Close()
  }
  $identity=(Get-FileHash -LiteralPath "$homeRoot\data\relay.json").Hash
  $override=$env:CODEX_CLI_PATH
  $record=Get-Content -LiteralPath "$homeRoot\installed.json" -Raw -Encoding UTF8|ConvertFrom-Json
  $previousBrand=$name.Split('-')[0]
  $oldProgram=Join-Path $homeRoot "$($record.service)\$previousBrand.exe"
  $oldHash=(Get-FileHash -LiteralPath $oldProgram).Hash
  if (!(Invoke-CodeexTestStep get_CanUpdate)) {throw 'Upgrade not offered.'}
  if($knownProfile){Invoke-CodeexTestStep ManualUpdate @($false)}else{Invoke-CodeexTestStep Update}
  $after=Get-Content -LiteralPath "$homeRoot\installed.json" -Raw -Encoding UTF8|ConvertFrom-Json
  $current=Join-Path $homeRoot $after.service
  try {
  if($knownProfile) {
    if($deviceHash -ne (Get-FileHash -LiteralPath "$homeRoot\data\relay-device-credentials.json").Hash){throw 'Credential store changed.'}
    & "$homeRoot\$($after.service)\runtime\node.exe" $pairTest verify $Sandbox
    if ($LASTEXITCODE){throw "Device or relay continuity check failed for $name."}
    if($DesktopSmoke){
      $fx=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
      $wpf=Join-Path $fx 'WPF'
      $check=Join-Path $Sandbox 'Test-DesktopUI.exe'
      Copy-Item -LiteralPath "$current\Microsoft.Web.WebView2.Core.dll","$current\Microsoft.Web.WebView2.Wpf.dll","$current\WebView2Loader.dll" -Destination $Sandbox
      & "$fx\csc.exe" '/nologo' '/target:exe' '/platform:x64' '/codepage:65001' "/out:$check" '/r:System.Web.Extensions.dll' '/r:System.Xaml.dll' "/r:$wpf\WindowsBase.dll" "/r:$wpf\PresentationCore.dll" "/r:$wpf\PresentationFramework.dll" "/r:$Sandbox\Microsoft.Web.WebView2.Core.dll" "/r:$Sandbox\Microsoft.Web.WebView2.Wpf.dll" "$PSScriptRoot\Test-DesktopUI.cs"
      if($LASTEXITCODE){throw 'Native smoke compilation failed.'}
      & $check $current $Sandbox
      if($LASTEXITCODE){throw 'Packaged UI check failed.'}
    }
  } else {
    $stableBridge=(Get-FileHash -LiteralPath "$Build\payload\entry\Pilot.Bridge.exe").Hash
  }
  if ($after.package -ne 'Pilot-Windows-v3.15' -or $after.service -eq $record.service -or
      !$after.steering -or $env:CODEX_CLI_PATH -ne "$homeRoot\core-v1\Pilot.Bridge.exe" -or
      !(Test-Path -LiteralPath $override) -or (Test-Path -LiteralPath "$Sandbox\Menu\Codeex.lnk") -or
      (Test-Path -LiteralPath "$Sandbox\Startup\Codeex.lnk") -or !(Test-Path -LiteralPath "$Sandbox\Menu\Pilot.lnk") -or
      !(Test-Path -LiteralPath "$Sandbox\Startup\Pilot.lnk") -or
      $identity -ne (Get-FileHash -LiteralPath "$homeRoot\data\relay.json").Hash -or
      (Get-FileHash -LiteralPath "$homeRoot\$($after.service)\Pilot.exe").Hash -ne $after.sha256 -or
      (Get-FileHash -LiteralPath $env:CODEX_CLI_PATH).Hash -ne $stableBridge -or
      (Invoke-CodeexTestStep get_CanUpdate) -or !(Invoke-CodeexTestStep get_CanRemove)) {
    throw 'Upgrade receipt, identity, launcher or service mismatch.'
  }
  $saved=Get-Content -LiteralPath "$homeRoot\previous.json" -Raw -Encoding utf8 | ConvertFrom-Json
  if ($saved.service -ne $record.service -or (Get-FileHash -LiteralPath $oldProgram).Hash -ne $oldHash) {
    throw 'Could not verify the previous version backup.'
  }
  } finally {
    if($after.package -eq 'Pilot-Windows-v3.15' -and $after.service -match '^service-\d{8}-\d{6}-\d{3}$'){
      Start-Process -WindowStyle Hidden -Wait -FilePath "$current\Pilot.exe" -WorkingDirectory $current -ArgumentList '--shutdown'
    }
  }
  Test-CodeexRegistered
  Invoke-CodeexTestStep Remove
  Test-CodeexRemoved
  if ($env:CODEX_CLI_PATH -or $before -ne [Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')) {
    throw 'Upgrade changed user preferences.'
  }
  if ($knownProfile) {
    # The next test expects an empty profile. Preserve the synthetic profile
    # with the other isolated upgrade evidence until sandbox cleanup.
    $verifiedData=[IO.Path]::GetFullPath("$homeRoot\data")
    $verifiedArchive=[IO.Path]::GetFullPath("$Sandbox\verified-$sourceTag-data")
    if ($verifiedData -ne "$Sandbox\Codeex\data" -or $verifiedArchive -ne "$Sandbox\verified-$sourceTag-data"){ throw 'Unexpected fixture directory.' }
    # WebView2 can still be releasing profile handles after the smoke process exits.
    for ($attempt=0; ; $attempt++) {
      try { [IO.Directory]::Move($verifiedData,$verifiedArchive); break }
      catch [IO.IOException] {
        if ($attempt -ge 24 -or [IO.Directory]::Exists($verifiedArchive)) {throw}
        Start-Sleep -Milliseconds 300
      }
    }
  }
  Write-Output "$name upgrade, identity, backup and removal ok"
}
if ($UpgradeOnly) {return}
Invoke-CodeexTestStep Install @($true,$true)
$receipt=Get-Content -LiteralPath "$homeRoot\installed.json" -Encoding utf8 -Raw|ConvertFrom-Json
$dir=Join-Path $homeRoot $receipt.service
$exe=Join-Path $dir 'Pilot.exe'
if($env:CODEX_CLI_PATH -ne "$homeRoot\core-v1\Pilot.Bridge.exe" -or !(Test-Path -LiteralPath "$Sandbox\Startup\Pilot.lnk") -or !(Test-Path -LiteralPath "$Sandbox\Menu\Pilot.lnk")){throw 'Missing desktop integration.'}
Test-CodeexRegistered
$helper=(Get-ChildItem -LiteralPath "$env:CODEX_HOME\plugins\cache\codeex-local\codeex" -Recurse -File -Filter 'Pilot.Plugin.exe').FullName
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
# The tray acknowledges shutdown before the fixture's worker and bridge
# finish exiting. Wait only for this sandbox and still fail on a stuck process.
$deadline=(Get-Date).AddSeconds(12)
do {
  $children=@(Get-Process -Name 'node','Pilot.Bridge' -ErrorAction SilentlyContinue | Where-Object {
    $_.Path -in @("$dir\runtime\node.exe","$dir\Pilot.Bridge.exe")
  })
  if (!$children.Count) {break}
  Start-Sleep -Milliseconds 150
} while ((Get-Date) -lt $deadline)
if ($children.Count) {throw 'Fixture worker failed to stop.'}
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
if($second.instanceId -ne $first.instanceId -or $first.historyKey -ne $second.historyKey -or (Test-Path -LiteralPath "$Sandbox\Startup\Pilot.lnk")){throw 'Reinstall failed to preserve state.'}
Invoke-CodeexTestStep Remove
Test-CodeexRemoved
if($env:CODEX_CLI_PATH -ne 'existing-override' -or $before -ne [Environment]::GetEnvironmentVariable('CODEX_CLI_PATH','User')) { throw 'CLI preference changed.' }
'Removal, conflict protection, reinstall, identity persistence and no auto-start ok'
$profile=Join-Path $env:DSH_HOME 'profiles\desktop'
$live=Join-Path $profile 'node_modules\pilot-harness'
[void][IO.Directory]::CreateDirectory($profile)
foreach ($providerMode in @('clean','legacy')) {
  $dependencies=if($providerMode -eq 'clean'){'{}'}else{'{"dsh-mobile-plugin":"0.5.209"}'}
  $bundles=if($providerMode -eq 'clean'){'["base"]'}else{'["base","dsh-mobile-plugin"]'}
  [IO.File]::WriteAllText("$profile\package.json",'{"dependencies":'+$dependencies+',"dsh":{"profile":{"bundles":'+$bundles+'}}}')
  [IO.File]::WriteAllText("$profile\pnpm-lock.yaml","lockfileVersion: '9.0'`nimporters:`n  .: {}`n")
  $original=@{}
  foreach($file in (Get-ChildItem -LiteralPath $profile -File -Recurse)){ $original[$file.FullName]=(Get-FileHash -LiteralPath $file.FullName).Hash }
  Invoke-CodeexTestStep DeepSeek @($false)
  $active=(Get-Content "$profile\package.json" -Raw|ConvertFrom-Json).dsh.profile.bundles
  if($active -contains 'dsh-mobile-plugin' -or $active -notcontains 'pilot-harness'){throw 'Wrong active provider.'}
  if(!(Test-Path -LiteralPath "$profile\vendor\pilot-harness\control.cjs")){throw 'Missing Pilot local control module.'}
  & "$Build\payload\runtime\node.exe" -e "import(require('url').pathToFileURL(process.argv[1]).href).then(m=>{if(typeof m.apply!=='function'||m.name!=='pilot-harness')process.exit(1)})" "$live\entry.mjs"
  if($LASTEXITCODE){throw 'Failed Pilot Harness adapter load.'}
  Invoke-CodeexTestStep DeepSeek @($true)
  foreach($file in $original.Keys){if((Get-FileHash -LiteralPath $file).Hash -ne $original[$file]){throw 'DSH file restoration mismatch.'}}
  if(@(Get-ChildItem -LiteralPath $profile -Recurse -File).Count -ne $original.Count){throw 'DSH profile has leftover files.'}
}
'Pilot Harness standalone installation, legacy handoff, module load and exact restore ok'
