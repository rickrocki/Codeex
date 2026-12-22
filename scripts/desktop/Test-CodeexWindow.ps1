# Exercise the actual interactive WPF window against a disposable staged host.
# Run in Windows PowerShell. The stage must be a fresh child of TEMP, not a live install.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Stage)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
if (!('Codeex.Installation' -as [type])) { Add-Type -Path (Join-Path $PSScriptRoot '../../desktop/Installation.cs') }
$dir=[IO.Path]::GetFullPath($Stage).TrimEnd('\')
$root=[IO.Directory]::GetParent($dir).FullName
$exe=Join-Path $dir 'Codeex.exe'
if (!$root.StartsWith(([IO.Path]::GetTempPath().TrimEnd('\')+'\'),[StringComparison]::OrdinalIgnoreCase) -or
    !(Test-Path -LiteralPath $exe) -or (Test-Path -LiteralPath "$root\data") -or
    (Test-Path -LiteralPath "$root\installed.json") -or (Test-Path -LiteralPath "$root\sandbox")) {
  throw 'Use a fresh isolated Stage folder in a disposable, dedicated TEMP subdirectory.'
}
$marker=[Codeex.Installation]::PhysicalFile($exe)
$oldHome=$env:CODEEX_HOME
$oldCodex=$env:CODEX_HOME
$env:CODEEX_HOME=$root
$env:CODEX_HOME=Join-Path $root 'sandbox'
[void][IO.Directory]::CreateDirectory($env:CODEX_HOME)
$ui=[System.Windows.Automation.AutomationElement]
$find=[System.Windows.Automation.TreeScope]::Descendants
$pattern=[System.Windows.Automation.WindowPattern]::Pattern
$invoke=[System.Windows.Automation.InvokePattern]::Pattern
function Wait-CodeexCondition([scriptblock]$Check,[string]$Step,[int]$Seconds=15) {
  $end=(Get-Date).AddSeconds($Seconds)
  do {
    if ($proc -and $proc.HasExited) {throw "Tray exited during $Step."}
    try {if (& $Check) {return}} catch [System.Windows.Automation.ElementNotAvailableException] {}
    Start-Sleep -Milliseconds 120
  } while ((Get-Date) -lt $end)
  throw "Timed out during $Step."
}
function Get-CodeexWindow {
  $proc.Refresh()
  if ($proc.MainWindowHandle -ne [IntPtr]::Zero) { return $ui::FromHandle($proc.MainWindowHandle) }
}
function Get-CodeexControl([string]$Name) {
  $w=Get-CodeexWindow
  if ($w) {return $w.FindFirst($find,[System.Windows.Automation.PropertyCondition]::new($ui::AutomationIdProperty,$Name))}
}
function Assert-CodeexOne {
  $live=@(Get-Process -Name Codeex -ErrorAction SilentlyContinue |Where-Object {
    $_.Path -and [Codeex.Installation]::SameFile($_.Path,$marker)
  })
  if ($live.Count -ne 1 -or $live[0].Id -ne $proc.Id) {throw 'More than one tray process.'}
  $endpoint=[IO.File]::ReadAllText("$root\data\host.json")|ConvertFrom-Json
  if ($endpoint.pid -ne $nodeId) {throw 'Unexpected host restart.'}
}
function Invoke-CodeexAgain([string]$Path, [string]$Option='') {
  $start=@{FilePath=$Path;PassThru=$true;WorkingDirectory=$dir;WindowStyle='Hidden'}
  if ($Option) {$start.ArgumentList=$Option}
  $other=Start-Process @start
  if (!$other.WaitForExit(5000) -or $other.ExitCode) {throw 'Second launch failed.'}
}
Push-Location $dir
try {
  & node --input-type=module -e "import {initialize} from './desktop/host.mjs';initialize({name:'Codeex Test',lan:false,discovery:false,port:26922})"
  if ($LASTEXITCODE) { throw 'Init failed.' }
  foreach ($mode in 'foreground','background') {
    $proc=$null
    try {
      if ($mode -eq 'foreground') {
        $proc=Start-Process -FilePath $exe -WorkingDirectory $dir -PassThru
      } else {
        $proc=Start-Process -FilePath $exe -WorkingDirectory $dir -PassThru -WindowStyle Hidden -ArgumentList '--background'
        Wait-CodeexCondition {Test-Path -LiteralPath "$root\data\host.json"} 'background service'
        if (Get-CodeexWindow) {throw 'Unexpected window at login.'}
        Invoke-CodeexAgain $marker
      }
      Wait-CodeexCondition {(Get-CodeexControl ShowQR).Current.IsEnabled} 'foreground window and first refresh' 36
      $nodeId=([IO.File]::ReadAllText("$root\data\host.json")|ConvertFrom-Json).pid
      (Get-CodeexControl DeviceTab).GetCurrentPattern($invoke).Invoke()
      Wait-CodeexCondition {(Get-CodeexControl ShowQR).Current.IsOffscreen -or !(Get-CodeexControl ShowQR)} 'devices tab'
      (Get-CodeexControl RelayTab).GetCurrentPattern($invoke).Invoke()
      Wait-CodeexCondition {($null -ne (Get-CodeexControl Routes)) -and !(Get-CodeexControl Routes).Current.IsOffscreen} 'relay tab'
      Invoke-CodeexAgain $marker '--pair'
      Wait-CodeexCondition {(Get-CodeexControl ShowQR).Current.IsEnabled -and !(Get-CodeexControl ShowQR).Current.IsOffscreen} 'pairing tab'
      (Get-CodeexWindow).GetCurrentPattern($pattern).SetWindowVisualState([System.Windows.Automation.WindowVisualState]::Minimized)
      Wait-CodeexCondition {(Get-CodeexWindow).GetCurrentPattern($pattern).Current.WindowVisualState -eq 'Minimized'} 'minimize'
      Invoke-CodeexAgain $exe
      Wait-CodeexCondition {(Get-CodeexWindow).GetCurrentPattern($pattern).Current.WindowVisualState -eq 'Normal'} 'restore'
      (Get-CodeexWindow).GetCurrentPattern($pattern).Close()
      Wait-CodeexCondition {!(Get-CodeexWindow)} 'hide to tray'
      foreach($target in $marker,$exe,$marker,$exe) {Invoke-CodeexAgain $target}
      Wait-CodeexCondition {(Get-CodeexControl ShowQR).Current.IsEnabled} 'open repeatedly'
      Assert-CodeexOne
      [pscustomobject]@{Launch=$mode;OneTray=$true;SameHost=$true;TabSwitch=$true;Restore=$true;Reopen=$true;Alias=($marker -ne $exe)}
    } finally {
      if ($proc -and !$proc.HasExited) {
        Invoke-CodeexAgain $exe '--shutdown'
        if (!$proc.WaitForExit(12000)) {throw 'Test instance did not shut down.'}
        $proc=$null
        Wait-CodeexCondition {!(Test-Path -LiteralPath "$root\data\host.json")} 'host shutdown'
      }
    }
  }
} finally {
  Pop-Location
  $env:CODEEX_HOME=$oldHome
  $env:CODEX_HOME=$oldCodex
}
