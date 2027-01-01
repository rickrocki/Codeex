param([Parameter(Mandatory)][string]$Build, [Parameter(Mandatory)][string]$Sandbox)
$ErrorActionPreference='Stop'
$stage=(Resolve-Path -LiteralPath (Join-Path $Build 'payload')).ProviderPath
$work=[IO.Path]::GetFullPath($Sandbox)
$tempRoot=[IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd('\')+'\'
if (!$work.StartsWith($tempRoot,[StringComparison]::OrdinalIgnoreCase) -or (Test-Path -LiteralPath $work)) {
  throw 'Specify a fresh temporary directory for tray tests.'
}
[IO.Directory]::CreateDirectory($work) | Out-Null
$fx="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319"
$wpf="$fx\WPF"
$srcFile=(Resolve-Path -LiteralPath (Join-Path $PSScriptRoot 'Test-TrayExit.cs')).ProviderPath
& "$fx\csc.exe" /nologo /target:exe /platform:x64 /codepage:65001 "/out:${work}\TrayTest.exe" '/r:System.Xaml.dll' '/r:System.Windows.Forms.dll' "/r:$wpf\WindowsBase.dll" "/r:$wpf\PresentationCore.dll" "/r:$wpf\PresentationFramework.dll" $srcFile
if($LASTEXITCODE){throw 'Test compile failed'}
foreach ($case in 'idle','wait','uncertain','force') {
  $fixture="${work}\tray-test-$case"
  if(Test-Path -LiteralPath $fixture){throw 'New fixture required'}
  [IO.Directory]::CreateDirectory("${fixture}\bin")|Out-Null
  foreach($name in 'Pilot.exe','Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.Wpf.dll','WebView2Loader.dll'){Copy-Item -LiteralPath "${stage}\$name" -Destination "${fixture}\bin"}
  Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'test-tray-host.cjs') -Destination (Join-Path $fixture 'fixture.cjs')
  & "${work}\TrayTest.exe" $fixture $case "${stage}\runtime\node.exe"
  if($LASTEXITCODE){throw "Exit test failed $case"}
}
