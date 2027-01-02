using System;
using System.IO;
using System.Windows;
using System.Text;
using System.Threading.Tasks;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using Microsoft.Web.WebView2.Wpf;
using Microsoft.Web.WebView2.Core;

namespace Codeex {
  internal sealed partial class App {
    bool pageReady, fullScreen;
    string pendingPage;
    WindowState priorState;
    WindowStyle priorStyle;
    ResizeMode priorResize;
    void SendEvent(object data) {
      try {
        if(!quitting && pageReady && browser!=null && browser.CoreWebView2.Source==Origin)
          browser.CoreWebView2.PostWebMessageAsJson(new JavaScriptSerializer().Serialize(data));
      } catch {}
    }
    void NavigateWorkspace(string page) {
      if(quitting || closingService)return;
      pendingPage=page;
      OpenWorkspace();
      FlushNavigation();
    }
    void FlushNavigation(){
      if(!pageReady || pendingPage==null || !WorkspaceActive)return;
      string page=pendingPage;
      pendingPage=null;
      SendEvent(new{@event="navigate",page});
    }
    object SetFullscreen(Dictionary<string,object> p) {
      bool enable=p.ContainsKey("enabled")?Flag(p,"enabled"):!fullScreen;
      if(enable==fullScreen || !WorkspaceActive)return new{enabled=fullScreen};
      if(enable){
        priorState=window.WindowState;
        priorStyle=window.WindowStyle;
        priorResize=window.ResizeMode;
        window.WindowState=WindowState.Normal;
        window.WindowStyle=WindowStyle.None;
        window.ResizeMode=ResizeMode.NoResize;
        window.WindowState=WindowState.Maximized;
      }else{
        window.WindowState=WindowState.Normal;
        window.ResizeMode=priorResize;
        window.WindowStyle=priorStyle;
        window.WindowState=priorState;
      }
      fullScreen=enable;
      return new{enabled=enable};
    }
    Window workspace;
    WebView2 browser;
    const string Origin="https://pilot-desktop.invalid/index.html";
    bool WorkspaceVisible {get {return workspace!=null && workspace.IsVisible;}}
    int visibilityVersion, desktopPending;
    bool WorkspaceActive { get {return WorkspaceVisible && workspace.WindowState!=WindowState.Minimized;} }
    async void SetWorkspaceVisibility() {
      if(quitting || browser==null) return;
      var web=browser;
      int version=++visibilityVersion;
      bool active=WorkspaceActive;
      // A minimized WPF window still reports IsVisible=true. Hide the child
      // explicitly so document.visibilityState pauses off-screen polling.
      if(!active) SendEvent(new{@event="hidden"});
      web.Visibility=active ? Visibility.Visible : Visibility.Hidden;
      var core=web.CoreWebView2;
      if(core==null) return;
      if(active) {
        try { core.Resume(); } catch {}
        try { core.MemoryUsageTargetLevel=CoreWebView2MemoryUsageTargetLevel.Normal; } catch {}
        return;
      }
      // Keep quick Alt+Tab switches warm. Do not suspend a WebView awaiting
      // a picker, an approval or a command receipt. Node and mobile stay live.
      do {
        await Task.Delay(2000);
        if(quitting || version!=visibilityVersion || web!=browser || WorkspaceActive) return;
      } while(desktopPending!=0);
      try { core.MemoryUsageTargetLevel=CoreWebView2MemoryUsageTargetLevel.Low; } catch {}
      try {
        if(await core.TrySuspendAsync() && !quitting && web==browser && WorkspaceActive) core.Resume();
      } catch { /* Older WebView2 installations still have visibilitychange. */ }
    }
    // Keep WebView2's native command handling, labels, password restrictions
    // and enabled states. The canvas and conversation handle their own menus.
    static bool EditCommand(string name) {
      switch(name) {
        case "cut":case "copy":case "paste":case "selectAll":
        case "undo":case "redo":case "pasteAndMatchStyle":return true;
        default:return false;
      }
    }
    static void EditMenu(object sender,CoreWebView2ContextMenuRequestedEventArgs e) {
      e.Handled=true;
      try {
        if(!e.ContextMenuTarget.IsEditable)return;
        var items=e.MenuItems;
        for(int i=items.Count-1;i>=0;i--)
          if(items[i].Kind!=CoreWebView2ContextMenuItemKind.Command || !EditCommand(items[i].Name))
            items.RemoveAt(i);
        e.Handled=items.Count==0;
      } catch { /* Unsupported runtimes must not expose browser commands. */ }
    }
    async void OpenWorkspace() {
      if(quitting) return;
      if(workspace!=null) {
        workspace.Show();
        if(workspace.WindowState==WindowState.Minimized) workspace.WindowState=WindowState.Normal;
        workspace.Activate();
        return;
      }
      var work = workspace = window;
      var web = browser = new WebView2();
      work.Content=web;

      work.Show();
      try {
        var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(Control.Home,"data","desktop-webview"));
        await web.EnsureCoreWebView2Async(env);
        var core=web.CoreWebView2;
        core.Settings.AreDevToolsEnabled=false;
        core.Settings.AreHostObjectsAllowed=false;
        core.Settings.AreBrowserAcceleratorKeysEnabled=false;
        core.Settings.IsStatusBarEnabled=false;
        core.Settings.AreDefaultContextMenusEnabled=false;
        try {
          core.ContextMenuRequested+=EditMenu;
          core.Settings.AreDefaultContextMenusEnabled=true;
        } catch(NotImplementedException) {}
        try { web.AllowExternalDrop=true; } catch(NotImplementedException) {}
        core.SetVirtualHostNameToFolderMapping("pilot-desktop.invalid",Path.Combine(Control.Dir,"workbench"),CoreWebView2HostResourceAccessKind.Deny);
        core.NavigationStarting+=(s,e)=>{if(e.Uri!=Origin)e.Cancel=true;else pageReady=false;};
        core.NewWindowRequested+=(s,e)=>e.Handled=true;
        core.PermissionRequested+=(s,e)=>e.State=CoreWebView2PermissionState.Deny;
        core.DownloadStarting+=(s,e)=>e.Cancel=true;
        core.WebMessageReceived+=OnDesktopMessage;
        work.IsVisibleChanged+=(s,e)=>SetWorkspaceVisibility();
        work.StateChanged+=(s,e)=>SetWorkspaceVisibility();
        core.Navigate(Origin);
        if(!WorkspaceActive)SetWorkspaceVisibility();
      } catch {
        work.Content=null;work.Hide();web.Dispose();workspace=null;
        MessageBox.Show("未能加载桌面界面，请检查 Microsoft Edge WebView2 运行时。手机服务可继续使用。","Pilot Desktop");
        browser=null;
      }
    }
    readonly Dictionary<string,string> picks=new Dictionary<string,string>(StringComparer.Ordinal);
    static string Stamp(string path) {
      if(!System.Text.RegularExpressions.Regex.IsMatch(path,@"^[A-Za-z]:\\") ||
          Path.GetFullPath(path)!=path || new DriveInfo(Path.GetPathRoot(path)).DriveType==DriveType.Network)
        throw new InvalidDataException();
      var info=new FileInfo(path);
      for(var d=info.Directory;d!=null;d=d.Parent)
        if((d.Attributes & FileAttributes.ReparsePoint)!=0)throw new InvalidDataException();
      if(!info.Exists || (info.Attributes & (FileAttributes.Directory | FileAttributes.ReparsePoint))!=0)
        throw new InvalidDataException();
      return info.Length+"-"+info.LastWriteTimeUtc.Ticks;
    }
    bool pickingFiles;
    // Cross the apartment boundary with just the native owner handle. Never
    // read WPF properties or access the WebView from the shell thread.
    sealed class PickerOwner : System.Windows.Forms.IWin32Window {
      public IntPtr Handle {get;private set;}
      internal PickerOwner(IntPtr handle){Handle=handle;}
    }
    static Task<string[]> ChooseFiles(IntPtr owner) {
      var result=new TaskCompletionSource<string[]>(TaskCreationOptions.RunContinuationsAsynchronously);
      var thread=new System.Threading.Thread(()=>{
        try {
          using(var dialog=new System.Windows.Forms.OpenFileDialog {
            Title="添加图片或文件",Multiselect=true,CheckFileExists=true,ValidateNames=true,
            AutoUpgradeEnabled=true,RestoreDirectory=true,DereferenceLinks=false,
            Filter="所有文件|*.*|图片|*.jpg;*.jpeg;*.png;*.webp;*.gif|办公文档|*.doc;*.docx;*.pdf;*.xls;*.xlsx;*.ppt;*.pptx;*.csv;*.txt"
          }) {
            bool ok=dialog.ShowDialog(new PickerOwner(owner))==System.Windows.Forms.DialogResult.OK;
            result.TrySetResult(ok ? dialog.FileNames : new string[0]);
          }
        } catch(Exception ex){result.TrySetException(ex);}
      }){IsBackground=true,Name="Pilot attachment picker"};
      thread.SetApartmentState(System.Threading.ApartmentState.STA);
      thread.Start();
      return result.Task;
    }
    async Task<string> PickDesktopFiles(string id,JavaScriptSerializer json) {
      if(pickingFiles || capturing || !WorkspaceActive || quitting || closingService)
        return json.Serialize(new{ok=false,error="请返回工作台，等待当前操作结束。"});
      IntPtr owner=new System.Windows.Interop.WindowInteropHelper(workspace).Handle;
      if(owner==IntPtr.Zero)throw new InvalidOperationException();
      pickingFiles=true;
      try {
        var names=await ChooseFiles(owner);
        if(names.Length==0 || !WorkspaceActive || quitting || closingService)
          return json.Serialize(new{ok=true,data=new object[0]});
        if(names.Length>32)return json.Serialize(new{ok=false,error="一次最多选择 32 个附件。"});
        return await Task.Run(()=>RegisterPicked(id,names,json));
      } finally {pickingFiles=false;}
    }
    string RegisterPicked(string id, string[] names, JavaScriptSerializer json) {
      var selected=new List<object>();
      var verified=new Dictionary<string,string>();
      foreach(var file in names){
          var info=new FileInfo(file);
          var stamp=Stamp(file);
          verified[id+"|"+file]=stamp;
          selected.Add(new{name=info.Name,path=file,size=info.Length,stamp});
      }
      lock(picks)foreach(var item in verified)picks[item.Key]=item.Value;
      return json.Serialize(new{ok=true,data=selected});
    }
    void CheckPickedFiles(Dictionary<string,object> payload){
      object files;
      if(!payload.TryGetValue("files",out files) || files==null)return;
      var list=files as System.Collections.IEnumerable;
      if(list==null)throw new InvalidDataException();
      foreach(var item in list) {
        var file=item as Dictionary<string,object>;
        if(file==null)throw new InvalidDataException();
        var path=(string)file["path"];
        string stamp;
        lock(picks)if(!picks.TryGetValue((string)payload["id"]+"|"+path,out stamp))throw new InvalidDataException();
        if(stamp!=(string)file["stamp"] || stamp!=Stamp(path))throw new InvalidDataException();
      }
    }
    bool capturing;
    // AdditionalObjects contain browser-issued handles for files the user
    // dropped. Never accept a web-supplied path in place of one of these.
    string[] DroppedFiles(CoreWebView2WebMessageReceivedEventArgs e,int limit) {
      try {
        if(!WorkspaceActive)throw new OperationCanceledException();
        var objects=e.AdditionalObjects;
        if(objects==null || objects.Count<1 || objects.Count>limit)
          throw new PanelError("请一次拖入 1 至 "+limit+" 个本机文件。");
        var paths=new List<string>();
        foreach(var item in objects){
          var file=item as CoreWebView2File;
          if(file==null || String.IsNullOrWhiteSpace(file.Path))throw new PanelError("只能拖入本机文件。");
          paths.Add(file.Path);
        }
        return paths.ToArray();
      } catch(PanelError){throw;}
      catch {throw new PanelError("无法读取拖入的文件，请用文件选择按钮。");}
    }
    // Only a verified assistant attachment may reach the shell. The UI can
    // request a reveal, but cannot promote an unknown extension to "open".
    static System.Diagnostics.ProcessStartInfo DocumentAction(string file, bool reveal) {
      if (String.IsNullOrEmpty(file) || !System.Text.RegularExpressions.Regex.IsMatch(file,@"^[A-Za-z]:\\") ||
          file.IndexOfAny(new[]{'"','\r','\n','\0'})>=0 || file.IndexOf(':',2)>=0 ||
          !String.Equals(Path.GetFullPath(file),file,StringComparison.OrdinalIgnoreCase))
        throw new PanelError("附件路径无效。");
      if (!File.Exists(file)) throw new PanelError("文件已移动或删除，找不到原文件。");
      for (string path=file;path!=null;path=Path.GetDirectoryName(path))
        if ((File.GetAttributes(path)&FileAttributes.ReparsePoint)!=0)
          throw new PanelError("附件路径已变化，请核对原文件。");
      if (!reveal && System.Text.RegularExpressions.Regex.IsMatch(Path.GetExtension(file),
          @"^\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|rtf|txt|md|csv)$",
          System.Text.RegularExpressions.RegexOptions.IgnoreCase | System.Text.RegularExpressions.RegexOptions.CultureInvariant))
        return new System.Diagnostics.ProcessStartInfo(file){UseShellExecute=true,Verb="open"};
      var explorer=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"explorer.exe");
      return new System.Diagnostics.ProcessStartInfo(explorer,"/select,\""+file+"\""){UseShellExecute=false};
    }

    static bool LaunchDocument(string file,bool reveal) {
      try {
        var action=DocumentAction(file,reveal);
        try {
          using(var process=System.Diagnostics.Process.Start(action)){}
          return false;
        } catch(System.ComponentModel.Win32Exception ex) {
          if(!action.UseShellExecute || (ex.NativeErrorCode!=1155 && ex.NativeErrorCode!=31))throw;
          using(var process=System.Diagnostics.Process.Start(DocumentAction(file,true))){}
          return true;
        }
      } catch(PanelError){throw;}
      catch {throw new PanelError("无法打开附件，请检查文件权限或选择「在文件夹中显示」。");}
    }

    async void OnDesktopMessage(object sender,CoreWebView2WebMessageReceivedEventArgs e) {
      if(e.Source!=Origin || quitting)return;
      var json=new JavaScriptSerializer{MaxJsonLength=16*1024*1024};
      int serial=0;
      string result;
      ++desktopPending;
      try {
        // Only access COM event arguments on the dispatcher. Deserializing
        // a multi-MiB paste on it can stall every visible conversation.
        string raw=e.WebMessageAsJson;
        var payload=raw.Length>32768
          ? await Task.Run(()=>json.Deserialize<Dictionary<string,object>>(raw))
          : json.Deserialize<Dictionary<string,object>>(raw);
        serial=(int)payload["serial"];
        var op=(string)payload["op"];
        if(closingService) result=json.Serialize(new{ok=false,error="Pilot 正在退出，未执行此操作。"});
        else if(op=="island"){
          var snapshot=await Task.Run(()=>island.Request(payload));
          result=json.Serialize(new{ok=true,data=snapshot});
        }
        else if(op=="ready"){
          pageReady=true;
          FlushNavigation();
          result=json.Serialize(new{ok=true,data=new{enabled=fullScreen}});
        } else if(op=="fullscreen"){
          result=json.Serialize(new{ok=true,data=SetFullscreen(payload)});
        } else if(op=="capture"){
          if(!WorkspaceActive || capturing || pickingFiles) throw new OperationCanceledException();
          capturing=true;
          try {
            await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Background);
            var shot=await CaptureArea.Run(workspace);
            result=await Task.Run(()=>json.Serialize(new{ok=true,data=shot}));
          } finally {capturing=false;}
        } else if(op=="pickFiles" || op=="dropFiles") {
          var files=op=="dropFiles" ? DroppedFiles(e,32) : null;
          await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Background);
          try {
            string id=(string)payload["id"];
            if(files==null) result=await PickDesktopFiles(id,json);
            else result=await Task.Run(()=>RegisterPicked(id,files,json));
          } catch { result=json.Serialize(new{ok=false,error="请选择本机上可读取的文件，避免使用网络路径、快捷方式或失效的文件。"}); }
        } else if(op=="transfer") {
          var dropped=TextOf(payload,"action")=="drop"?DroppedFiles(e,64):null;
          await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Normal);
          result=json.Serialize(new{ok=true,data=await TransferRequest(payload,dropped)});
        } else if(op=="update") {
          await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Normal);
          result=json.Serialize(new{ok=true,data=UpdateRequest(payload)});
        } else if(op=="panel" || op=="qr" || op=="config" || op=="revoke" || op=="device") {
          await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Normal);
          result=json.Serialize(new{ok=true,data=await SettingsRequest(op,payload)});
        } else if(op=="phone") {
          var snapshot=await Task.Run(()=>Control.Get<Snapshot>("/codeex/panel"));
          result=json.Serialize(new{ok=true,data=new{name=snapshot.name,devices=snapshot.devices.Length,connected=snapshot.connected,lan=snapshot.lan,relay=snapshot.relay}});
        } else {
          if(op=="permission" && (string)payload["permission"]=="danger-full-access"){
            await System.Windows.Threading.Dispatcher.Yield(System.Windows.Threading.DispatcherPriority.Normal);
            if(MessageBox.Show(workspace,"完全权限允许读写工作区外文件和执行命令。确认对当前会话启用？","Pilot",MessageBoxButton.YesNo,MessageBoxImage.Warning,MessageBoxResult.No)!=MessageBoxResult.Yes)
              throw new OperationCanceledException();
          }
          result=await Task.Run(()=>{
            if(op=="send") {
              try { CheckPickedFiles(payload); }
              catch { return json.Serialize(new{ok=false,error="附件已变动或暂时无法读取，请重新选择。"}); }
            }
            var body=Encoding.UTF8.GetBytes(raw);
            if(body.Length>15*1024*1024) return json.Serialize(new{ok=false,error="指令与附件过大，请拆分发送。"});
            return Encoding.UTF8.GetString(Control.Request("/codeex/workbench",body));
          });
          if(op=="document"){
            var response=json.Deserialize<Dictionary<string,object>>(result);
            if(Flag(response,"ok")){
              var verified=response["data"] as Dictionary<string,object>;
              if(verified==null || !TextOf(payload,"id").StartsWith("codex-",StringComparison.Ordinal) ||
                  TextOf(payload,"engine")=="deepseek" || TextOf(verified,"file")!=TextOf(payload,"file"))
                throw new PanelError("请重新打开原会话后再试。");
              if(!WorkspaceActive || quitting || closingService)throw new OperationCanceledException();
              var file=TextOf(verified,"file");
              var reveal=Flag(payload,"reveal") || !Flag(verified,"canOpen");
              bool fallback=await Task.Run(()=>LaunchDocument(file,reveal));
              result=json.Serialize(new{ok=true,data=new{fallback}});
            }
          }
        }
      } catch(PanelError err) {result=json.Serialize(new{ok=false,error=err.Message});}
      catch(TransferError err) {result=json.Serialize(new{ok=false,error=err.Message});}
      catch(InvalidDataException) {result=json.Serialize(new{ok=false,error="本机服务返回的数据无效或过大，请刷新会话。"});}
      catch(OperationCanceledException) {result="{\"ok\":false,\"error\":\"已取消更改\"}";}
      catch {result="{\"ok\":false,\"error\":\"服务连接中，请稍后再试。如已发送消息，请先核对回执。\"}";}
      finally { --desktopPending; }
      try {if(!quitting && browser.CoreWebView2.Source==Origin)
        browser.CoreWebView2.PostWebMessageAsJson("{\"serial\":"+serial+",\"result\":"+result+"}");}catch{}
    }
  }
}
