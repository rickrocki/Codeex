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
[assembly: AssemblyVersion("2.6.0.0")]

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
        var steer=Ui<CheckBox>("Steer").IsChecked==true;
        var auto=Ui<CheckBox>("Auto").IsChecked==true;
        if(engine.CanUpdate || engine.CanRepair) {
          bool link=engine.CanLink;
          string note=link?"将把当前用户的 CODEX_CLI_PATH 切换到随包转发器，供手机和电脑共用会话。旧转发器会保留。":"";
          if(!Confirm("手动迁移前，请退出旧版托盘服务。Codex 可以保持运行。已配对设备和中继配置将保留。"+note+"继续吗？")) return;
          Work(()=>engine.ManualUpdate(link),"Windows 配套已更新并启动。下次正常启动 Codex 时会使用新桥接。");
        } else if(engine.Installed) {
          Work(()=>engine.Start(false),"请在配对窗口中点「显示二维码」，用自己的手机扫码。");
        } else {
          Work(()=>{engine.Install(steer,auto);engine.Start(false);},
            "安装完成。请在配对窗口中点「显示二维码」。当前任务结束后，完全退出并重新打开 Codex。");
        }
      };
      Ui<Button>("Remove").Click+=(s,e)=>{
        if(!Confirm("请先从托盘退出 Pilot，在任务结束后完全退出 Codex。移除插件和服务会保留配对及中继设置。继续吗？"))return;
        Work(engine.Remove,"已移除本安装程序添加的 Codex 配套。重新打开 Codex 后生效。");
      };
      Ui<Button>("Deep").Click+=(s,e)=>Deep(false);
      Ui<Button>("Restore").Click+=(s,e)=>Deep(true);
    }
    bool Confirm(string text) {
      return MessageBox.Show(w,text,"Pilot",MessageBoxButton.OKCancel,MessageBoxImage.Information,
        MessageBoxResult.Cancel)==MessageBoxResult.OK;
    }
    void Deep(bool restore) {
      if(!Confirm(restore?"请先退出 DeepSeek Harness。还原手机插件和原来的更新设置吗？":
        "请确认已退出 DeepSeek Harness。将备份并切换本机手机插件，关闭该插件的上游自动更新。继续吗？")) return;
      Work(()=>engine.DeepSeek(restore),restore?"已还原插件。请重开 DeepSeek Harness。":
        "已安装 DeepSeek 配套。重开 DeepSeek Harness，在手机面板中单独扫码。");
    }
    void Refresh() {
      bool installed=engine.Installed;
      Ui<Button>("Primary").Content=(engine.CanUpdate || engine.CanRepair)?"更新 Codex 配套":installed?"打开扫码配对":"安装 Codex 配套";
      Ui<Button>("Remove").Visibility=engine.CanRemove?Visibility.Visible:Visibility.Collapsed;
      Ui<StackPanel>("Options").Visibility=installed?Visibility.Collapsed:Visibility.Visible;
      Ui<TextBlock>("CodexHint").Text=(engine.CanUpdate || engine.CanRepair)?"更新至 Pilot v2.6。手动安装前请退出旧版托盘服务，Codex 可以保持运行。":
        installed?"检测到本机已安装 Pilot。原有设备和连接设置将保留。":
        engine.HasDesktop?"安装本地插件和连接服务。手机和电脑在同一网络时可以直接扫码。":
        "请先安装并登录 Windows 版 Codex，再重新打开本安装程序。";
      var steer=Ui<CheckBox>("Steer");
      steer.IsEnabled=!engine.HasOverride;
      if(!steer.IsEnabled)steer.IsChecked=false;
      Ui<TextBlock>("SteerHint").Text=steer.IsEnabled?"设置当前用户的 CODEX_CLI_PATH，由转发器调用原版 Codex。":
        "检测到现有 CODEX_CLI_PATH，保留原设置并跳过实时追加。";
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
