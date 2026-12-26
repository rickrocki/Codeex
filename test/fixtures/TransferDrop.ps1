# The parent test supplies a copy of the compiled tray in a disposable home.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName PresentationFramework,PresentationCore,WindowsBase
$assembly=[Reflection.Assembly]::LoadFile($env:TRAY)
$type=$assembly.GetType('Codeex.App',$true)
$mode=[Reflection.BindingFlags]'Instance,NonPublic,Public'
$app=$type.GetConstructors($mode)[0].Invoke(@())
$window=$type.GetField('window',$mode).GetValue($app)
[Threading.SynchronizationContext]::SetSynchronizationContext([Windows.Threading.DispatcherSynchronizationContext]::new($window.Dispatcher))
$control=$assembly.GetType('Codeex.Control',$true)
$get=$control.GetMethod('Get',[Reflection.BindingFlags]'NonPublic,Static').MakeGenericMethod($assembly.GetType('Codeex.Snapshot',$true))
$panel=$get.Invoke($null,@('/codeex/panel',$null))
$type.GetMethod('Render',$mode).Invoke($app,@($panel))
$type.GetMethod('Select',$mode).Invoke($app,@('Transfer'))
if(!$window.AllowDrop){throw 'Page disabled'}
$phone=$window.FindName('TransferDevice')
$ctor=[Windows.DragEventArgs].GetConstructors($mode)[0]
function Invoke-CodeexDropEvent([Windows.RoutedEvent]$Event,[Windows.DataObject]$Data) {
  $e=$ctor.Invoke(@($Data,[Windows.DragDropKeyStates]::None,[Windows.DragDropEffects]::Copy,$window,[Windows.Point]::new(3,4)))
  $e.RoutedEvent=$Event
  $window.FindName('TransferPage').RaiseEvent($e)
  return $e.Effects
}
function Wait-CodeexDrop {
  $until=[datetime]::UtcNow.AddSeconds(20)
  while ($null -ne $type.GetField('transfer',$mode).GetValue($app)) {
    if([datetime]::UtcNow -gt $until){throw 'Task timeout'}
    $window.Dispatcher.Invoke([Windows.Threading.DispatcherPriority]::Background,[Action]{})
    Start-Sleep -Milliseconds 10
  }
}
$data=[Windows.DataObject]::new()
$paths=[string[]]@("$pwd\sample.pdf","$pwd\second.docx")
[IO.File]::WriteAllBytes($paths[0],[byte[]]@(0,1,255))
[IO.File]::WriteAllBytes($paths[1],[byte[]]::new(262145))
$data.SetData([Windows.DataFormats]::FileDrop,$paths,$false)
$over=[Windows.DragDrop]::PreviewDragOverEvent
$drop=[Windows.DragDrop]::PreviewDropEvent
$phone.SelectedIndex=-1
if ((Invoke-CodeexDropEvent $over $data) -ne 'None'){throw 'Missing target accepted'}
$phone.SelectedValue=$env:PHONE
if ((Invoke-CodeexDropEvent $over $data) -ne 'Copy'){throw 'No copy target'}
if ($window.FindName('DropOverlay').Visibility -ne 'Visible'){throw 'Missing hover feedback'}
$phone.SelectedIndex=-1
if ((Invoke-CodeexDropEvent $drop $data) -ne 'None'){throw 'Changed target accepted'}
$phone.SelectedValue=$env:PHONE
$folder=[Windows.DataObject]::new()
$folder.SetData([Windows.DataFormats]::FileDrop,[string[]]@($paths[0],$pwd.Path),$false)
[void](Invoke-CodeexDropEvent $over $folder)
[void](Invoke-CodeexDropEvent $drop $folder)
Wait-CodeexDrop
if((Invoke-CodeexDropEvent $over $data) -ne 'Copy' -or (Invoke-CodeexDropEvent $drop $data) -ne 'Copy'){throw 'Drop rejected'}
if($window.FindName('DropOverlay').Visibility -ne 'Collapsed'){throw 'Stuck preview'}
Wait-CodeexDrop
if(!(Test-Path -LiteralPath $paths[0]) -or !(Test-Path -LiteralPath $paths[1])){throw 'Original moved'}
$type.GetMethod('Select',$mode).Invoke($app,@('Home'))
if($window.AllowDrop){throw 'Drop outside transfer page'}
$window.Close()
