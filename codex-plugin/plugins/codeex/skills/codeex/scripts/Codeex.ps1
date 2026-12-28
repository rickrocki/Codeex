# Only explicit user actions. No background listener, secrets or raw API results.
[CmdletBinding()]
param([ValidateSet('Status','Pair')][string]$Action='Status')
$ErrorActionPreference='Stop'
$report=[ordered]@{Installed=$false;PairingWindow=$false;Online=$false}
function Read-CodeexPanel([string]$Path) {
  $request=[Net.HttpWebRequest]::Create("http://127.0.0.1:$([int]$control.port)/codeex/$Path")
  $request.AllowAutoRedirect=$false
  $request.Proxy=$null
  $request.Timeout=12000
  $request.ReadWriteTimeout=12000
  $request.Headers.Add('X-Codeex-Control',$control.key)
  $response=$request.GetResponse()
  try {
    $reader=[IO.StreamReader]::new($response.GetResponseStream())
    try {return ($reader.ReadToEnd()|ConvertFrom-Json)} finally {$reader.Dispose()}
  } finally {$response.Dispose()}
}
try {
  $root=Join-Path $env:LOCALAPPDATA 'Codeex'
  if (!(Test-Path -LiteralPath "$root\installed.json")) {
    $shortcut=Join-Path ([Environment]::GetFolderPath('Programs')) 'Pilot.lnk'
    if (!(Test-Path -LiteralPath $shortcut)) { $shortcut=Join-Path ([Environment]::GetFolderPath('Programs')) 'Codeex.lnk' }
    $exe=(New-Object -ComObject WScript.Shell).CreateShortcut($shortcut).TargetPath
    $root=[IO.Directory]::GetParent([IO.Path]::GetDirectoryName($exe)).FullName
    $packages=[IO.Path]::GetFullPath("$env:LOCALAPPDATA\Packages\")
    if (!$root.StartsWith($packages,[StringComparison]::OrdinalIgnoreCase) -or
        $root.Substring($packages.Length) -notmatch '^OpenAI\.Codex_[a-z0-9]+\\LocalCache\\Local\\Codeex$') {throw 'Install'}
  }
  $receipt=[IO.File]::ReadAllText("$root\installed.json")|ConvertFrom-Json
  if ($receipt.service -notmatch '^service-\d{8}-\d{6}-\d{3}$') {throw 'Version'}
  $brand=if($receipt.package -like 'Pilot-Windows-v*'){'Pilot'}else{'Codeex'}
  $exe=Join-Path $root "$($receipt.service)\$brand.exe"
  if ($receipt.sha256 -notmatch '^[a-f0-9]{64}$' -or (Get-FileHash -LiteralPath $exe).Hash -ne $receipt.sha256) {throw 'Mismatch'}
  $report.Installed=$true
  if ($Action -eq 'Pair') {
    Start-Process -FilePath $exe -ArgumentList '--pair' -WorkingDirectory ([IO.Path]::GetDirectoryName($exe))
    Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
    $u=[System.Windows.Automation.AutomationElement]
    $condition=[System.Windows.Automation.PropertyCondition]::new($u::AutomationIdProperty,'ShowQR')
    $limit=(Get-Date).AddSeconds(15)
    do {
      Start-Sleep -Milliseconds 230
      foreach ($p in (Get-Process -Name $brand -ErrorAction SilentlyContinue)) {
        if (!$p.Path -or $p.MainWindowHandle -eq 0 -or
            [IO.Path]::GetDirectoryName($p.Path).Split('\')[-1] -ne $receipt.service) {continue}
        try {
          $window=$u::FromHandle($p.MainWindowHandle)
          $button=$window.FindFirst([System.Windows.Automation.TreeScope]::Descendants,$condition)
          if ($button -and !$button.Current.IsOffscreen) {$report.PairingWindow=$true;break}
        } catch {}
      }
    } while (!$report.PairingWindow -and (Get-Date) -lt $limit)
  }
  $control=[IO.File]::ReadAllText("$root\data\host.json")|ConvertFrom-Json
  if ($control.key -cnotmatch '^[a-f0-9]{64}$' -or [int]$control.port -lt 1 -or [int]$control.port -gt 65535) {throw 'Endpoint'}
  $panel=Read-CodeexPanel 'panel'
  $status=Read-CodeexPanel 'status'
  if ($panel.engine -ne 'codex' -or $status.engine -ne 'codex' -or $status.pid -ne $control.pid) {throw 'Offline'}
  $report.Online=$true
  $report.CodexReady=($status.ready -eq $true)
  $report.Steering=($status.desktop.connected -eq $true)
  $report.Paired=@($panel.devices).Count
  $report.PairingAllowed=($panel.pairing -eq $true)
  $report.LanListening=($panel.lan -eq 'listening')
  $report.RelayConnected=($panel.relay -eq 'connected')
} catch { $report.Error=if ($report.Installed) {'ServiceUnavailable'} else {'InstallNotVerified'} }
[pscustomobject]$report|ConvertTo-Json -Compress
