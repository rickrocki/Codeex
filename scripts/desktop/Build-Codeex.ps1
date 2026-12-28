# Build from local sources. Creates one self-contained WPF panel and tray icon.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Output,[switch]$Preview)
$ErrorActionPreference='Stop'
$source=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
$target=[IO.Path]::GetFullPath($Output)
$folder=[IO.Path]::GetDirectoryName($target)
if (Test-Path -LiteralPath $target) { throw 'Choose a new output file.' }
[void][IO.Directory]::CreateDirectory($folder)
$fx=Join-Path $env:windir 'Microsoft.NET/Framework64/v4.0.30319'
$wpf=Join-Path $fx 'WPF'
$csc=Join-Path $fx 'csc.exe'
Add-Type -AssemblyName System.Drawing
# Encode standard Windows icon sizes from the project PNG. Do not rely on
# Python or an installed image editor when deploying the desktop program.
$logo=Join-Path $source 'icon.png'
$ico=Join-Path $folder ('codeex-'+[guid]::NewGuid().ToString('N')+'.ico')
$image=[Drawing.Image]::FromFile($logo)
try {
  $sizes=@(16,20,24,32,40,48,64,128,256)
  $writer=[IO.BinaryWriter]::new([IO.File]::Open($ico,'CreateNew'))
  try {
    $writer.Write([uint16]0)
    $writer.Write([uint16]1)
    $writer.Write([uint16]$sizes.Count)
    $offset=6+16*$sizes.Count
    foreach($n in $sizes) {
      $bytes=[IO.MemoryStream]::new()
      $frame=[Drawing.Bitmap]::new($n,$n)
      $g=[Drawing.Graphics]::FromImage($frame)
      try {
        $g.InterpolationMode='HighQualityBicubic'
        $g.DrawImage($image,0,0,$n,$n)
        $frame.Save($bytes,[Drawing.Imaging.ImageFormat]::Png)
        $writer.Write([byte]($n % 256))
        $writer.Write([byte]($n % 256))
        $writer.Write([uint16]0)
        $writer.Write([uint16]1)
        $writer.Write([uint16]32)
        $writer.Write([int]$bytes.Length)
        $writer.Write([int]$offset)
        $pos=$writer.BaseStream.Position
        $writer.BaseStream.Position=$offset
        $writer.Write($bytes.ToArray())
        $offset+=$bytes.Length
        $writer.BaseStream.Position=$pos
      } finally { $g.Dispose(); $frame.Dispose(); $bytes.Dispose() }
    }
  } finally { $writer.Dispose() }
  $argsList=@('/nologo','/optimize+','/target:winexe','/platform:anycpu','/codepage:65001',
    "/out:$target","/win32icon:$ico","/resource:$logo,icon.png","/resource:$source\desktop\Window.xaml,Window.xaml",
    '/r:System.Web.Extensions.dll','/r:System.Windows.Forms.dll','/r:System.Drawing.dll','/r:System.Xaml.dll',
    "/r:$wpf\WindowsBase.dll","/r:$wpf\PresentationCore.dll","/r:$wpf\PresentationFramework.dll",
    "$source\desktop\Installation.cs","$source\desktop\ReleaseLayout.cs","$source\desktop\Codeex.cs","$source\desktop\Transfer.cs","$source\desktop\WindowsUpdate.cs")
  & $csc @argsList
  if ($LASTEXITCODE -or !(Test-Path -LiteralPath $target)) { throw 'Failed to compile the Codeex panel.' }
} finally {
  $image.Dispose()
  if (Test-Path -LiteralPath $ico) { Remove-Item -LiteralPath $ico }
}
if ($Preview) {
  $p=Start-Process -FilePath $target -WindowStyle Hidden -Wait -PassThru -WorkingDirectory $folder -ArgumentList '--preview',('.\') -RedirectStandardError "$folder\build.err"
  if ($p.ExitCode) { Get-Content -LiteralPath "$folder\build.err" -Encoding utf8 -TotalCount 3; throw 'Preview failed.' }
  foreach($name in 'Home','Transfer','Device','Relay','Update') {
    if (!(Test-Path -LiteralPath (Join-Path $folder "$name.png"))) { throw 'Missing preview.' }
  }
}
(Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash
