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
$setup=Join-Path $work 'Pilot-Windows-v2.6-x64.exe'
if(Test-Path -LiteralPath $work){throw 'Use an empty new working directory.'}
$sig=Get-AuthenticodeSignature -FilePath (Get-Command node.exe).Source
if ($sig.Status -ne 'Valid' -or $sig.SignerCertificate.Subject -notmatch 'CN=OpenJS Foundation,') {throw 'Use official Node.js for Windows.'}
if((Get-FileHash -LiteralPath "$inputs\dsh-baseline.tgz" -Algorithm SHA512).Hash -ne [BitConverter]::ToString([Convert]::FromBase64String('AwH80rq6PaFfvuhmx5nPFI/p8RZWUncRXP+vJDHUNcsVJ4m7BWE1OkviI3ovhresh06IKE1dX9AWt2xQdF2L1A==')).Replace('-','')){throw 'Wrong plugin baseline.'}
[void][IO.Directory]::CreateDirectory($work)
$ref=Join-Path $work 'upstream'
[void][IO.Directory]::CreateDirectory($ref)
& tar.exe -xzf "$inputs\dsh-baseline.tgz" -C $ref --strip-components 1
if($LASTEXITCODE){throw 'Cannot read reference archive.'}
& node.exe "$PSScriptRoot\pack.cjs" $package "$inputs\tools" "$inputs\Node-LICENSE.txt" $ref
if($LASTEXITCODE){throw 'Runtime build failed.'}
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
$compat=Join-Path $work 'Codeex-Windows-v2.6-x64.exe'
& $csc @common '/target:winexe' '/define:LEGACY_UPDATE' "/out:$compat" "/win32icon:$work\setup.ico" @gui
if($LASTEXITCODE){throw 'Compatibility setup build failed.'}
Get-FileHash -LiteralPath $setup,$compat -Algorithm SHA256 | Select-Object -ExpandProperty Hash
