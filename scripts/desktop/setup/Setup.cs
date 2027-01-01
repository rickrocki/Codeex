using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Security.Principal;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Markup;
using System.Windows.Media;
using System.Windows.Media.Imaging;

// Windows v1.x checks both strings before launching its updater.
#if LEGACY_UPDATE
[assembly: AssemblyTitle("Codeex 安装程序")]
[assembly: AssemblyProduct("Codeex")]
#else
[assembly: AssemblyTitle("Pilot 安装程序")]
[assembly: AssemblyProduct("Pilot")]
#endif
[assembly: AssemblyVersion("3.12.0.0")]

namespace Codeex {
  internal sealed class Setup {
    readonly Window w;
    readonly Engine engine;
    bool working;
    T Ui<T>(string name) where T:class { return (T)w.FindName(name); }
    void Message(string text,bool error=false) {
      var note=Ui<TextBlock>("Note");
      note.Text=text;
      note.Foreground=new SolidColorBrush(error?Color.FromRgb(166,49,50):Color.FromRgb(48,71,125));
    }
    internal Setup(string sandbox=null) {
      var asm=Assembly.GetExecutingAssembly();
      using(var s=asm.GetManifestResourceStream("Setup.xaml")) w=(Window)XamlReader.Load(s);
      w.MaxHeight=SystemParameters.WorkArea.Height-10;
      var icon=new BitmapImage();
      using(var s=asm.GetManifestResourceStream("icon.png")) {
        icon.BeginInit();icon.CacheOption=BitmapCacheOption.OnLoad;
        icon.StreamSource=s;icon.EndInit();
      }
      w.Icon=Ui<Image>("Logo").Source=icon;
      engine=new Engine(text=>w.Dispatcher.Invoke(()=>Message(text)),sandbox);
      Refresh();
      w.Closing+=(s,e)=>e.Cancel=working;
      Ui<Button>("Primary").Click+=(s,e)=>{
        if(engine.CanUpdate || engine.CanRepair) {
          if(!Confirm("请先等手机任务和文件传输结束，再从托盘退出旧版 Pilot。Codex 可保持运行。确认保留配对和中继并更新？"))return;
          Work(()=>{engine.ManualUpdate(false);engine.Start(false);},"已更新并请求打开工作台。原有手机配对和中继已保留。");
        } else if(engine.CanRemove) Work(()=>engine.Start(false),"已请求打开工作台。");
        else Refresh();
      };
      Ui<Button>("Deep").Click+=(s,e)=>Harness(false);
      Ui<Button>("Restore").Click+=(s,e)=>Harness(true);
    }
    void Harness(bool restore) {
      if(working)return;
      var text=restore
        ? "请先退出 DeepSeek Harness。确认恢复首次接入前的桌面配置？原有手机配对和中继会保留。"
        : "请先退出 DeepSeek Harness。确认安装或更新本机控制模块？接入后已配对的 Pilot 设备可按现有权限使用 DeepSeek。原 Harness 手机入口将停用。";
      if(!Confirm(text))return;
      Work(()=>engine.DeepSeek(restore),restore
        ? "已还原接入前的配置。请重开 DeepSeek Harness。"
        : "接入模块已安装。请重开 DeepSeek Harness，再在 Pilot Desktop 中选择 DeepSeek。");
    }
    bool Confirm(string text) {
      return MessageBox.Show(w,text,"Pilot",MessageBoxButton.OKCancel,MessageBoxImage.Information,
        MessageBoxResult.Cancel)==MessageBoxResult.OK;
    }
    void Refresh() {
      bool update=engine.CanUpdate || engine.CanRepair;
      bool ready=!update && engine.CanRemove;
      Ui<Button>("Primary").Content=update?"更新 Pilot Desktop":ready?"打开 Pilot Desktop":"未找到可升级的安装";
      Ui<Button>("Primary").IsEnabled=update || ready;
      Ui<TextBlock>("CodexHint").Text=update?"检测到现有 Pilot。请先从系统托盘退出旧版 Pilot，Codex 可保持运行。":
        ready?"本机已安装本地试用版。可从开始菜单或托盘再次打开。":
        "请使用安装原版 Pilot 的 Windows 账户。未识别到兼容安装，本次不会新建连接或改动原有数据。";
    }
    async void Work(Action action,string done) {
      if(working)return;
      working=true;
      Ui<StackPanel>("Actions").IsEnabled=false;
      var progress=Ui<ProgressBar>("Busy");
      progress.Visibility=Visibility.Visible;
      progress.IsIndeterminate=true;
      Message("正在检查本机环境…");
      try {
        await Task.Run(action);
        Message(done);
      } catch(SetupError ex){Message(ex.Message,true);}
        catch(UnauthorizedAccessException){Message("当前账户没有目录写入权限。请使用安装 Codex 的 Windows 账户。",true);}
        catch(Exception){Message("操作未完成。请核对磁盘空间、安装目录和安全软件提示。",true);}
      finally {
        working=false;
        progress.IsIndeterminate=false;
        progress.Visibility=Visibility.Collapsed;
        Ui<StackPanel>("Actions").IsEnabled=true;
        Refresh();
      }
    }
    [STAThread]
    public static int Main(string[] args) {
      int pid;
      bool update=args.Length==2 && (args[0]=="--apply-update" || args[0]=="--apply-live" || args[0]=="--manual-live");
      bool first;
      using(var mutex=new Mutex(true,Layout.SetupLock,out first)) {
        if(update) {
          if(!first) return 3;
          if(!int.TryParse(args[1],out pid) || pid<=0) return 2;
          try { return new Engine(message=>{}).ApplyFromTray(pid,args[0]!="--apply-update",args[0]=="--manual-live"); }
          catch { return 2; }
        }
        if(!first){MessageBox.Show("安装窗口已打开。请切换到现有窗口。","Pilot");return 0;}
        try {
          var app=new Application();
          app.Run(new Setup().w);
          return 0;
        } catch {
          MessageBox.Show("无法打开安装程序。请确认使用 64 位 Windows 和 .NET Framework 4.8，并检查文件是否完整。","Pilot");
          return 1;
        }
      }
    }
  }
}
