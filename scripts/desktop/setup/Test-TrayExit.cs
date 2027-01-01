// Run only against copies of the delivered tray in a fresh temporary fixture.
using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
class TrayTest {
  const BindingFlags Flags=BindingFlags.Instance|BindingFlags.NonPublic|BindingFlags.Public;
  static Type appType;
  static object supervisor;
  static int code=2,shown=0;
  static string root,scenario;
  static Process worker;
  static object Get(string key){return appType.GetField(key,Flags).GetValue(supervisor);}
  static void Act(string name){appType.GetMethod(name,Flags).Invoke(supervisor,null);}
  static void Need(bool yes,string why){if(!yes)throw new Exception(why);}
  static void Save(Window w,string name){
    var rootView=(FrameworkElement)w.Content;
    w.UpdateLayout();
    int width=(int)Math.Ceiling(w.ActualWidth),height=(int)Math.Ceiling(rootView.ActualHeight)+28;
    var view=new DrawingVisual();
    using(var dc=view.RenderOpen()){
      dc.DrawRectangle(w.Background,null,new Rect(0,0,width,height));
      dc.DrawRectangle(new VisualBrush(rootView),null,new Rect(14,14,rootView.ActualWidth,rootView.ActualHeight));
    }
    var bmp=new RenderTargetBitmap(width,height,96,96,PixelFormats.Pbgra32);
    bmp.Render(view);
    var encoder=new PngBitmapEncoder();encoder.Frames.Add(BitmapFrame.Create(bmp));
    using(var dest=File.Create(Path.Combine(root,name+".png")))encoder.Save(dest);
  }
  static void TestPrompt(Window w){
    if(w.FindName("WaitExit")==null)return;
    w.Left=-20000;w.Top=-20000;w.ShowInTaskbar=false;
    w.Dispatcher.BeginInvoke(DispatcherPriority.ApplicationIdle,new Action(()=>{
      try {
        shown++;
        Need(!((Window)Get("window")).IsVisible,"Unexpected connection panel");
        bool second=((Button)w.FindName("WaitExit")).Visibility==Visibility.Collapsed;
        string choice="";
        if(scenario=="wait"){
          Need(!second,"Unexpected confirmation");
          if(shown==1){Save(w,"busy");choice="CancelExit";}
          else if(shown==2){w.Close();return;}
          else choice="WaitExit";
        }else if(scenario=="uncertain"){
          Need(!second && shown<=2,"Unexpected extra prompt");
          Need(((TextBlock)w.FindName("Headline")).Text=="暂时无法确认任务状态","Unknown status was not reported");
          choice=shown==1?"CancelExit":"WaitExit";
        }else if(scenario=="force"){
          Need(second==(shown%2==0),"Incorrect force confirmation");
          if(shown==2)Save(w,"confirm");
          choice=shown==2?"CancelExit":"ForceExit";
        }else throw new Exception("Idle exit prompted");
        var target=(Button)w.FindName(choice);
        Need(target.IsVisible && target.IsEnabled,"Inactive button");
        target.RaiseEvent(new RoutedEventArgs(Button.ClickEvent));
      } catch(Exception ex) { Console.WriteLine(ex.GetBaseException().Message); code=1;w.Close();Application.Current.Shutdown(); }
    }));
  }
  static async Task Probe(){
    Act("Quit");
    for(int i=0;i<220 && (bool)Get("probingExit");i++)await Task.Delay(50);
    Need(!(bool)Get("probingExit"),"Probe did not return");
  }
  static void CheckAlive(){
    Need(!worker.HasExited && !(bool)Get("waitingExit") && !(bool)Get("quitting"),"Cancel stopped a task or left an exit armed");
  }
  static async void Run(){
    try {
      if(scenario=="wait"){
        await Probe(); CheckAlive();
        await Probe(); CheckAlive();
        await Probe(); Need((bool)Get("waitingExit"),"Wait was not armed");
        Act("CancelExitWait");CheckAlive();
        await Probe(); Need(shown==4 && (bool)Get("waitingExit"),"Rearming failed");
        await Task.Delay(2600);Act("CheckExitWait");await Task.Delay(600);
        Need(!worker.HasExited && (bool)Get("waitingExit") && !File.Exists("stop-request"),"Stopped too soon");
        File.WriteAllText("idle","yes");
        await Task.Delay(2350);Act("CheckExitWait");await Task.Delay(700);
        Need(!worker.HasExited && (bool)Get("waitingExit") && File.Exists("stop-request"),"Stop race lost");
        await Task.Delay(2350);Act("CheckExitWait");
      } else if(scenario=="uncertain"){
        await Probe();CheckAlive();
        await Probe();Need((bool)Get("waitingExit"),"Could not wait for recovery");
        File.WriteAllText("idle","yes");
        // Cancel an outstanding poll before its delayed idle response arrives.
        await Task.Delay(2300); Act("CheckExitWait");
        for(int i=0;i<60 && !File.Exists("read-start");i++)await Task.Delay(40);
        Need(File.Exists("read-start"),"Expected a delayed status request");
        Act("CancelExitWait");
        File.WriteAllText("release-read","yes");
        for(int i=0;i<120 && (bool)Get("probingExit");i++)await Task.Delay(40);
        CheckAlive(); Need(!(bool)Get("probingExit") && !File.Exists("stop-request"),"Stale probe ignored cancellation");
        Act("Quit");
      } else if(scenario=="force"){
        await Probe();CheckAlive();Need(shown==2,"No confirmation");
        Act("Quit");
      } else Act("Quit");
    }catch(Exception e){Console.WriteLine(e.GetBaseException().Message);code=1;Application.Current.Shutdown();}
  }
  [STAThread] public static int Main(string[] args){
    root=Path.GetFullPath(args[0]);scenario=args[1];
    Need(root.StartsWith(Path.GetTempPath(),StringComparison.OrdinalIgnoreCase) && Path.GetFileName(root).StartsWith("tray-test-"),"Temp fixtures only");
    Directory.SetCurrentDirectory(root);
    appType=Assembly.LoadFrom(Path.Combine(root,"bin","Pilot.exe")).GetType("Codeex.App",true);
    supervisor=Activator.CreateInstance(appType,true);
    EventManager.RegisterClassHandler(typeof(Window),FrameworkElement.LoadedEvent,new RoutedEventHandler((o,e)=>TestPrompt((Window)o)));
    var settings=new ProcessStartInfo(args[2],"fixture.cjs "+scenario) {UseShellExecute=false,CreateNoWindow=true,RedirectStandardInput=true,WorkingDirectory=root};
    using(worker=Process.Start(settings)){
      try{
        for(int n=0;n<180 && !File.Exists("data/host.json");n++)System.Threading.Thread.Sleep(50);
        Need(File.Exists("data/host.json"),"Fixture unavailable");
        appType.GetField("child",Flags).SetValue(supervisor,worker);
        var timer=new DispatcherTimer{Interval=TimeSpan.FromSeconds(36)};
        timer.Tick+=(s,e)=>{code=1;Console.WriteLine("Exit timeout");Application.Current.Shutdown();};
        Application.Current.Startup+=(s,e)=>{timer.Start();Run();};
        Application.Current.Run();
        timer.Stop();
        if(code==1)return 1;
        Need((bool)Get("quitting"),"No final shutdown");
        Need(worker.WaitForExit(5000),"Fixture did not close");
        Need(File.Exists(scenario=="force"?"stdin-end":"normal-exit"),"Incorrect exit path");
        Need(shown==(scenario=="idle"?0:scenario=="uncertain"?2:4),"Incorrect prompt count");
        Console.WriteLine(scenario+" passed, prompts="+shown);return 0;
      }finally{if(!worker.HasExited)worker.StandardInput.Close();}
    }
  }
}
