# Back up transport settings only. No QR, device identity or session data.
[CmdletBinding()]
param([ValidateSet('Both','Codex','DSH')][string]$Engine='Both')
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Security
$root=Join-Path $env:LOCALAPPDATA 'Codeex'
$vault=Join-Path $root 'private'
$homeDsh=if ($env:DSH_HOME) { $env:DSH_HOME } else { Join-Path $HOME '.dsh' }
[void][IO.Directory]::CreateDirectory($vault)
if ((Get-Item -LiteralPath $vault).Attributes -band [IO.FileAttributes]::ReparsePoint) {throw 'Check the local backup directory.'}
$stamp=Get-Date -Format 'yyyyMMdd-HHmmss-fff'
foreach ($name in 'Codex','DSH') {
  if ($Engine -ne 'Both' -and $Engine -ne $name) { continue }
  $file=if ($name -eq 'Codex') {Join-Path $root 'data/relay.json'} else {Join-Path $homeDsh 'relay.json'}
  $plain=$null
  $check=$null
  try {
    $state=[IO.File]::ReadAllText($file)|ConvertFrom-Json
    if (!$state.instanceId) {throw 'Missing local relay settings.'}
    $routes=[ordered]@{}
    foreach($key in 'relayUrl','relayUrls','ipVersionPolicy','lanEnabled','lanDiscoveryEnabled',
        'lanPort','lanPortFixed','preferredLanAddress','manualLanUrl','manualIpv4Url','manualIpv6Url',
        'manualTcpUrl','registerSecret','license','publicRelayFallback') {
      $routes[$key]=$state.$key
    }
    $payload=@{format='Codeex.relay.2';engine=$name;routes=$routes}
    $plain=[Text.Encoding]::UTF8.GetBytes(($payload | ConvertTo-Json -Depth 5 -Compress))
    $scope=[Security.Cryptography.DataProtectionScope]::CurrentUser
    $sealed=[Security.Cryptography.ProtectedData]::Protect($plain,$null,$scope)
    $output=Join-Path $vault ("relay-"+$name.ToLowerInvariant()+"-$stamp.dpapi")
    $stream=[IO.File]::Open($output,'CreateNew','Write','None')
    try { $stream.Write($sealed,0,$sealed.Length) } finally { $stream.Dispose() }
    $check=[Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($output),$null,$scope)
    if (![Linq.Enumerable]::SequenceEqual([byte[]]$check,[byte[]]$plain)) {throw 'Backup verification failed.'}
    [pscustomobject]@{Service=$name;Encrypted=$true;Verified=$true}
  } catch { throw "Could not verify the $name relay backup. Check the local profile and DPAPI." }
  finally {
    if ($plain) { [Array]::Clear($plain,0,$plain.Length) }
    if ($check) { [Array]::Clear($check,0,$check.Length) }
    $payload=$routes=$state=$null
  }
}
