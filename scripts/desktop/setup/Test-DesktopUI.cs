// Load the packaged WPF application in the upgrade fixture. No user profile may be selected.
using System;
using System.IO;
using System.Reflection;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Threading;
using Microsoft.Web.WebView2.Wpf;
using Microsoft.Web.WebView2.Core;
class Smoke {
  static int code=2;
  static string folder;
  static void AttachmentCheck(Type type,object app,string sandbox) {
    var flags=BindingFlags.NonPublic|BindingFlags.Instance;
    var json=new JavaScriptSerializer();
    string file=Path.Combine(sandbox,Guid.NewGuid().ToString("N")+"-附件.txt");
    File.WriteAllText(file,"fixture");
    try {
      string result=(string)type.GetMethod("RegisterPicked",flags).Invoke(app,new object[]{"first",new[]{file},json});
      var data=json.Deserialize<Dictionary<string,object>>(result);
      var payload=new Dictionary<string,object>{{"id","first"},{"files",data["data"]}};
      var check=type.GetMethod("CheckPickedFiles",flags);
      check.Invoke(app,new object[]{payload});
      foreach(string id in new[]{"other","first"}) {
        payload["id"]=id;
        if(id=="first") File.AppendAllText(file," edited");
        try {check.Invoke(app,new object[]{payload});throw new Exception("Unsafe attachment accepted");}
        catch(TargetInvocationException failure) {if(!(failure.InnerException is InvalidDataException)) throw;}
      }
      var action=type.GetMethod("DocumentAction",BindingFlags.NonPublic|BindingFlags.Static);
      foreach(string ext in new[]{".docx",".pdf",".xlsx",".cmd"}) {
        var path=Path.Combine(sandbox,"测试 文档 (1)"+ext);
        File.WriteAllText(path,"fixture");
        try {
          foreach(bool reveal in new[]{false,true}) {
            var info=(System.Diagnostics.ProcessStartInfo)action.Invoke(null,new object[]{path,reveal});
            if(!reveal && ext!=".cmd") {
              if(!info.UseShellExecute || info.FileName!=path || info.Verb!="open" || info.Arguments!="")
                throw new Exception("Wrong attachment command");
            } else if(info.UseShellExecute || Path.GetFileName(info.FileName)!="explorer.exe" ||
                      info.Arguments!="/select,\""+path+"\"") throw new Exception("Unsafe document command");
          }
        } finally { File.Delete(path); }
      }
      Console.WriteLine("Windows document actions and safe reveal passed.");
      Console.WriteLine("Native attachment session and file-change checks passed.");
    } finally { File.Delete(file); }
  }
  static async Task WaitUI(CoreWebView2 core,string expression,string step) {
    for(int i=0;i<90;i++){
      if(await core.ExecuteScriptAsync("!!("+expression+")")=="true")return;
      await Task.Delay(75);
    }
    throw new Exception("Single-window check failed: "+step);
  }
  static async Task CheckControls(CoreWebView2 core,Window win){
    foreach(var i in new[]{0,1,2}){
      await core.ExecuteScriptAsync("document.querySelectorAll('.foot button')["+i+"].click()");
      string expected=i==0?".hub .hub-nav":i==1?".hub.small .file-shelf":".hub.small .hub-group button";
      await WaitUI(core,"document.querySelector('"+expected+"')","panel "+i);
      if(i==0){
        foreach(var j in new[]{1,3,4,5,6}){
          await core.ExecuteScriptAsync("document.querySelectorAll('.hub-nav button')["+j+"].click()");
          string selector=j==1?".hub .keys":j==3?".hub textarea":j==4?".hub .file-shelf":j==5?".hub-danger":".hub button[aria-label=自动更新]";
          await WaitUI(core,"document.querySelector('"+selector+"')","section "+j);
        }
      }
      if(Application.Current.Windows.Count!=1||!win.IsVisible)throw new Exception("Extra management window");
      if(await core.ExecuteScriptAsync("!!document.querySelector('.hub-error,.hub-qr img')")!="false")throw new Exception("Unexpected panel error or pairing code");
      await core.ExecuteScriptAsync("document.querySelector('.hub-head button:last-child').click()");
      await WaitUI(core,"!document.querySelector('.hub')","closing panel");
    }
    Console.WriteLine("Desktop panels, permissions, network and update controls verified in one window.");
  }
  static async Task CheckVisibility(Window win,CoreWebView2 core) {
    win.WindowState=WindowState.Minimized;
    for(int i=0;i<25 && await core.ExecuteScriptAsync("document.hidden")!="true";i++) await Task.Delay(50);
    if(await core.ExecuteScriptAsync("document.hidden")!="true")throw new Exception("minimize");
    win.WindowState=WindowState.Normal;
    win.Close();
    for(int i=0;i<110 && !core.IsSuspended;i++) await Task.Delay(60);
    if(win.IsVisible || !core.IsSuspended || core.MemoryUsageTargetLevel!=CoreWebView2MemoryUsageTargetLevel.Low)
      throw new Exception("suspend");
    win.Show();
    for(int i=0;i<40;i++) {
      if(!core.IsSuspended && core.MemoryUsageTargetLevel==CoreWebView2MemoryUsageTargetLevel.Normal &&
        await core.ExecuteScriptAsync("Boolean(!document.hidden && document.querySelector('.board h1'))")=="true") {
        Console.WriteLine("Minimize, tray suspension, resume and retained workspace verified.");
        return;
      }
      await Task.Delay(60);
    }
    throw new Exception("resume");
  }
  [STAThread]
  public static int Main(string[] args) {
    folder=Path.GetFullPath(args[0]);
    var sandbox=Path.GetFullPath(args[1]);
    if(!sandbox.StartsWith(Path.GetTempPath(),StringComparison.OrdinalIgnoreCase) ||
       !folder.StartsWith(Path.Combine(sandbox,@"Codeex\service-"),StringComparison.OrdinalIgnoreCase) ||
       Environment.GetEnvironmentVariable("CODEX_HOME")!=Path.Combine(sandbox,"isolated user"))return 3;
    var assembly=Assembly.LoadFrom(Path.Combine(folder,"Pilot.exe"));
    var type=assembly.GetType("Codeex.App",true);
    var obj=Activator.CreateInstance(type,true);
    var app=Application.Current;
    EventManager.RegisterClassHandler(typeof(Window),FrameworkElement.LoadedEvent,new RoutedEventHandler((o,e)=>{
      var win=(Window)o;
      if(win.Title=="Pilot Desktop"){win.ShowInTaskbar=false;win.Left=-20000;win.Top=-20000;}
    }));
    app.Startup+=async (s,e)=>{
      try {
        var flags=BindingFlags.NonPublic|BindingFlags.Instance;
        AttachmentCheck(type,obj,sandbox);
        type.GetMethod("OpenWorkspace",flags).Invoke(obj,null);
        var win=(Window)type.GetField("workspace",flags).GetValue(obj);
        win.ShowInTaskbar=false;win.Left=-20000;win.Top=-20000;
        var web=(WebView2)type.GetField("browser",flags).GetValue(obj);
        for(int i=0;i<160;i++){
          await Task.Delay(170);
          var core=web.CoreWebView2;
          if(core==null || !core.Source.Contains("pilot-desktop.invalid"))continue;
          string result=await core.ExecuteScriptAsync(@"Boolean(document.querySelector('.board h1') &&
            !document.querySelector('.rail nav')?.textContent.includes('未读会话') &&
            document.querySelector('.foot')?.textContent.trim()==='' &&
            Array.from(document.querySelectorAll('.foot button'),b=>b.getAttribute('aria-label')).join('|')==='设置|文件互传|手机连接' &&
            document.querySelectorAll('.foot button svg').length===3 &&
            !document.querySelector('.topbar .lucide-smartphone') &&
            new Set(Array.from(document.querySelectorAll('.foot button'),b=>b.offsetTop)).size===1 &&
            document.querySelector('.foot button:last-child')?.title.includes('已配对 1 台') &&
            !document.querySelector('.errorbar') && !document.body.innerText.includes('正在连接本机 Codex')
            && getComputedStyle(document.querySelector('.sky>div')).animationName==='light')");
          if(result=="true"){
            using(var file=File.Create(Path.Combine(sandbox,"native-board.png")))
              await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            Console.WriteLine("Native WebView2 loaded the installed build, local catalog, glass animation, three sidebar icons and paired-device tooltip.");
            var wasm=Directory.GetFiles(Path.Combine(folder,"workbench","assets"),"search-core*.wasm");
            if(wasm.Length!=1)throw new Exception("Missing search module");
            var url="./assets/"+Uri.EscapeDataString(Path.GetFileName(wasm[0]));
            await core.ExecuteScriptAsync("fetch('"+url+"').then(r=>r.arrayBuffer()).then(b=>WebAssembly.instantiate(b)).then(m=>window.searchTest=typeof m.instance.exports.find==='function').catch(()=>window.searchTest=false);void 0");
            for(int j=0;j<60 && await core.ExecuteScriptAsync("typeof window.searchTest==='boolean'")!="true";j++)await Task.Delay(80);
            if(await core.ExecuteScriptAsync("window.searchTest")!="true")throw new Exception("Rust search module not loaded");
            Console.WriteLine("Installed Rust search module instantiated in WebView2.");
            await CheckControls(core,win);
            await CheckVisibility(win,core);
            code=0;
            break;
          }
        }
        if(code!=0) Console.WriteLine("WebView2 did not confirm startup.");
        web.Dispose();
      } catch(Exception ex) {
        var cause=ex.GetBaseException();
        Console.WriteLine(cause.GetType()==typeof(Exception)?cause.Message:cause.GetType().Name);
      }
      finally{app.Shutdown();}
    };
    app.Run();
    return code;
  }
}
