# Build in an empty directory. No live Codeex, Codex or DSH data is read.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Work,[Parameter(Mandatory)][string]$Inputs)
$ErrorActionPreference='Stop'
$work=[IO.Path]::GetFullPath($Work)
$inputs=[IO.Path]::GetFullPath($Inputs)
$root=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../../..'))
$fx=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
$csc=Join-Path $fx 'csc.exe'
$wpf=Join-Path $fx 'WPF'
$package=Join-Path $work 'payload'
$setup=Join-Path $work 'Pilot-Windows-v3.14-x64.exe'
if(Test-Path -LiteralPath $work){throw 'Use an empty new working directory.'}
$sig=Get-AuthenticodeSignature -FilePath (Get-Command node.exe).Source
if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notmatch 'CN=OpenJS Foundation,') {throw 'Use official Node.js for Windows.'}
[void][IO.Directory]::CreateDirectory($work)
Push-Location (Join-Path $root 'desktop-ui')
try {
  & node.exe node_modules/vite/bin/vite.js build
  if ($LASTEXITCODE) {throw 'Desktop UI build failed.'}
  $css=Get-ChildItem -LiteralPath 'dist/assets' -Filter '*.css' | ForEach-Object { [IO.File]::ReadAllText($_.FullName) }
  if (($css -join '') -notmatch 'pilot-msg-bubble' -or ($css -join '') -match '(?:^|})\.bubble\{[^}]*width:28px') {throw 'Stale desktop UI output.'}
} finally { Pop-Location }
$thumbnail=Join-Path $work 'Pilot.Thumbnail.exe'
& $csc '/nologo' '/optimize+' '/platform:x64' '/target:exe' "/out:$thumbnail" "/r:$wpf\WindowsBase.dll" "/r:$wpf\PresentationCore.dll" "/r:System.Xaml.dll" "$root\desktop\Thumbnail.cs"
if($LASTEXITCODE){throw 'Thumbnail build failed.'}
& node.exe "$PSScriptRoot\pack.cjs" $package "$inputs\tools" "$inputs\Node-LICENSE.txt" $thumbnail
if($LASTEXITCODE){throw 'Runtime build failed.'}
Copy-Item -LiteralPath "$inputs\webview\lib\net462\Microsoft.Web.WebView2.Core.dll","$inputs\webview\lib\net462\Microsoft.Web.WebView2.Wpf.dll","$inputs\webview\runtimes\win-x64\native\WebView2Loader.dll" -Destination $package
Copy-Item -LiteralPath "$inputs\webview\LICENSE.txt" -Destination "$package\licenses\WebView2.txt"
Copy-Item -LiteralPath "$inputs\webview\NOTICE.txt" -Destination "$package\licenses\WebView2-notice.txt"
Copy-Item -LiteralPath "$root\desktop-ui\dist" -Destination "$package\workbench" -Recurse
$exe=Join-Path $package 'Pilot.exe'
& "$root\scripts\desktop\Build-Codeex.ps1" -Output $exe | Out-Null
$common=@('/nologo','/optimize+','/platform:x64','/codepage:65001','/r:System.Web.Extensions.dll','/r:Microsoft.CSharp.dll')
& $csc @common '/target:exe' "/out:$package\Pilot.Bridge.exe" "$root\scripts\desktop\AIHubCodex.cs" "$root\scripts\desktop\SharedAppServer.cs" "$root\desktop\Installation.cs"
if ($LASTEXITCODE){throw 'Bridge build failed.'}
$layout=@("$root\desktop\ReleaseLayout.cs","$root\desktop\Installation.cs")
[void][IO.Directory]::CreateDirectory("$package\entry")
& $csc @common '/target:winexe' "/out:$package\entry\Pilot.Start.exe" @layout "$root\desktop\Entry.cs"
if ($LASTEXITCODE){throw 'Launcher build failed.'}
& $csc @common '/target:exe' '/define:BRIDGE_ENTRY' "/out:$package\entry\Pilot.Bridge.exe" @layout "$root\desktop\Entry.cs"
if ($LASTEXITCODE){throw 'Desktop entry build failed.'}
& $csc @common '/target:winexe' '/define:UPDATE_AGENT' "/out:$package\Pilot.Updater.exe" @layout "$root\desktop\UpdateAgent.cs" "$root\desktop\WindowsUpdate.cs"
if ($LASTEXITCODE){throw 'Update agent build failed.'}
$helper=Join-Path $package 'codex-plugin\plugins\codeex\skills\codeex\Pilot.Plugin.exe'
& $csc @common '/target:exe' "/out:$helper" "/r:$wpf\UIAutomationClient.dll" "/r:$wpf\UIAutomationTypes.dll" "/r:$wpf\WindowsBase.dll" "$PSScriptRoot\Plugin.cs" "$root\desktop\Installation.cs"
if ($LASTEXITCODE){throw 'Plugin build failed.'}
& python.exe -B "$PSScriptRoot\archive.py" $work
if ($LASTEXITCODE){throw 'Payload audit failed.'}
Add-Type -AssemblyName System.Drawing
$icon=[Drawing.Icon]::ExtractAssociatedIcon($exe)
$stream=[IO.File]::Open("$work\setup.ico",'CreateNew')
try{$icon.Save($stream)}finally{$stream.Dispose();$icon.Dispose()}
$gui=@('/r:System.IO.Compression.dll','/r:System.Xaml.dll',"/r:$wpf\WindowsBase.dll","/r:$wpf\PresentationCore.dll","/r:$wpf\PresentationFramework.dll",
  "/resource:$work\payload.zip,payload.zip","/resource:$work\payload.json,payload.json","/resource:$root\icon.png,icon.png","/resource:$PSScriptRoot\Setup.xaml,Setup.xaml",
  "$root\desktop\Installation.cs","$root\desktop\ReleaseLayout.cs","$PSScriptRoot\Engine.cs","$PSScriptRoot\Setup.cs")
& $csc @common '/target:winexe' "/out:$setup" "/win32icon:$work\setup.ico" @gui
if($LASTEXITCODE){throw 'Setup build failed.'}
# Old clients require the original filename and version resource. Both
# launchers install the exact same Pilot payload and use the same UI.
$compat=Join-Path $work 'Codeex-Windows-v3.14-x64.exe'
& $csc @common '/target:winexe' '/define:LEGACY_UPDATE' "/out:$compat" "/win32icon:$work\setup.ico" @gui
if($LASTEXITCODE){throw 'Compatibility setup build failed.'}
Get-FileHash -LiteralPath $setup,$compat -Algorithm SHA256 | Select-Object -ExpandProperty Hash
