// Windows current-user supervisor and local management panel. .NET Framework 4.8.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Reflection;
using System.Security.Principal;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Markup;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
using Forms = System.Windows.Forms;

[assembly: AssemblyTitle("Pilot")]
[assembly: AssemblyProduct("Pilot")]
[assembly: AssemblyVersion("3.14.0.0")]

namespace Codeex {
  public class Endpoint { public int port {get;set;} public int pid {get;set;} public string key {get;set;} }
  public class Status {
    public bool ready {get;set;} public int projects {get;set;} public int sessions {get;set;}
    public Desktop desktop {get;set;}
  }
  public class Desktop { public bool connected {get;set;} public int running {get;set;} }
  public class Device {
    public string name {get;set;} public string id {get;set;} public string tier {get;set;}
    public bool? connected {get;set;} public long lastSeenAt {get;set;} public long lastInteractionAt {get;set;}
  }
  public class Snapshot {
    public string name {get;set;} public string relay {get;set;} public string[] relayUrls {get;set;}
    public string lan {get;set;} public Device[] devices {get;set;} public int? connected {get;set;}
    public bool lanEnabled {get;set;} public bool pairing {get;set;}
    public bool enabled {get;set;} public string version {get;set;} public bool autoUpdate {get;set;}
    public bool hasLicense {get;set;} public bool hasSecret {get;set;}
  }
  public class Reply { public bool ok {get;set;} }

  internal static class Control {
    internal static bool Trial;
    internal static readonly string Dir = Path.GetDirectoryName(
      Installation.PhysicalFile(Assembly.GetExecutingAssembly().Location));
    internal static readonly string Home = Directory.GetParent(Dir).FullName;
    internal static byte[] Request(string path, object payload = null, int expectedPid = 0) {
      var json = new JavaScriptSerializer { MaxJsonLength = 16*1024*1024 };
      var ep = json.Deserialize<Endpoint>(File.ReadAllText(Path.Combine(Home, "data", "host.json")));
      if (expectedPid!=0 && ep.pid!=expectedPid) throw new InvalidDataException();
      if (ep.port < 1 || ep.port > 65535 || !Regex.IsMatch(ep.key, @"\A[a-f0-9]{64}\z"))
        throw new InvalidDataException();
      var request = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + ep.port + path);
      request.Proxy = null;
      request.AllowAutoRedirect = false;
      request.KeepAlive = false;
      request.Timeout = request.ReadWriteTimeout = expectedPid!=0 ? 3500 : 20000;
      request.Headers["X-Codeex-Control"] = ep.key;
      if (payload != null) {
        request.Method = "POST";
        request.ContentType = "application/json; charset=utf-8";
        // The WebView already produced JSON. Forward the validated payload
        // directly to avoid serializing large pasted images twice.
        var bytes = payload as byte[] ?? Encoding.UTF8.GetBytes(json.Serialize(payload));
        request.ContentLength = bytes.Length;
        try { using (var stream = request.GetRequestStream()) stream.Write(bytes, 0, bytes.Length); }
        finally { Array.Clear(bytes, 0, bytes.Length); }
      }
      using (var response = (HttpWebResponse)request.GetResponse()) {
        int limit=path=="/codeex/workbench"?32*1024*1024:2097152;
        if (response.StatusCode != HttpStatusCode.OK || response.ContentLength > limit)
          throw new InvalidDataException();
        using (var input = response.GetResponseStream()) {
          // Read fixed-length replies straight into their final byte array.
          if (response.ContentLength >= 0) {
            var result = new byte[(int)response.ContentLength];
            int offset=0;
            while (offset < result.Length) {
              int n = input.Read(result,offset,result.Length-offset);
              if (n==0) throw new EndOfStreamException();
              offset += n;
            }
            return result;
          }
          using (var buffer = new MemoryStream()) {
            var chunk=new byte[16384];
            int n;
            while ((n=input.Read(chunk,0,chunk.Length))>0) {
              if (buffer.Length+n>limit) throw new InvalidDataException();
              buffer.Write(chunk,0,n);
            }
            return buffer.ToArray();
          }
        }
      }
    }
    internal static T Get<T>(string path, object data = null) {
      return new JavaScriptSerializer().Deserialize<T>(Encoding.UTF8.GetString(Request(path, data)));
    }
    internal static Process Start() {
      var node = File.ReadAllText(Path.Combine(Dir, "node.path")).Trim();
      if (!Path.IsPathRooted(node) || !File.Exists(node)) throw new FileNotFoundException();
      var info = new ProcessStartInfo(node, "desktop\\host.mjs run --supervised"+(Trial?" --trial":"")) {
        WorkingDirectory = Dir, CreateNoWindow = true, UseShellExecute = false,
        RedirectStandardInput = true, RedirectStandardOutput = true, RedirectStandardError = true
      };
      info.EnvironmentVariables["CODEEX_HOME"] = Home;
      // The tray may inherit an old CLI path from Explorer. Use the bridge
      // selected for this Windows account only when it advertises sharing.
      info.EnvironmentVariables.Remove("CODEEX_SHARED_CLI");
      try {
        var selected = Environment.GetEnvironmentVariable("CODEX_CLI_PATH", EnvironmentVariableTarget.User);
        // A trial uses its own mobile transport, never the old desktop
        // implementation still held open by the running Codex process.
        var entry=Path.Combine(Home,Layout.Core,"Pilot.Bridge.exe");
        if (Installation.SameFile(selected,entry) || Installation.SameFile(Environment.GetEnvironmentVariable("CODEX_CLI_PATH"),entry) ||
            (Trial && Environment.GetCommandLineArgs().Contains("--steering")))
          selected=Path.Combine(Dir,"Pilot.Bridge.exe");
        if (!String.IsNullOrWhiteSpace(selected) && Path.IsPathRooted(selected) &&
            !selected.StartsWith(@"\\") && File.Exists(selected) &&
            ((Path.GetFileName(selected) == "Pilot.Bridge.exe" &&
              FileVersionInfo.GetVersionInfo(selected).ProductName == "Pilot Local Session Bridge") ||
             ((Path.GetFileName(selected) == "AIHubCodex.exe" || Path.GetFileName(selected) == "Codeex.Bridge.exe") &&
              FileVersionInfo.GetVersionInfo(selected).ProductName == "Codeex Local Session Bridge")))
          info.EnvironmentVariables["CODEEX_SHARED_CLI"] = Installation.PhysicalFile(selected);
      } catch (IOException) { }
      catch (UnauthorizedAccessException) { }
      catch (System.ComponentModel.Win32Exception) { }
      catch (ArgumentException) { }
      info.EnvironmentVariables.Remove("NODE_OPTIONS");
      info.EnvironmentVariables.Remove("NODE_PATH");
      var p = Process.Start(info);
      // Never forward upstream output to a log or the desktop.
      p.BeginOutputReadLine();
      p.BeginErrorReadLine();
      return p;
    }
  }

  internal sealed partial class App {
    readonly Application app = new Application { ShutdownMode = ShutdownMode.OnExplicitShutdown };
    readonly Window window;
    readonly PilotIsland island = new PilotIsland();
    readonly DispatcherTimer timer = new DispatcherTimer();
    Forms.NotifyIcon tray;
    Process child;
    bool quitting, busy;
    int failures;
    DateTime retryAt;
    EventWaitHandle activate, pairing, exit;

    App() {
      var logo = new BitmapImage();
      using (var src = Assembly.GetExecutingAssembly().GetManifestResourceStream("icon.png")) {
        logo.BeginInit(); logo.StreamSource=src; logo.CacheOption=BitmapCacheOption.OnLoad; logo.EndInit();
      }
      window=new Window {
        Title="Pilot Desktop", Icon=logo, MinWidth=830, MinHeight=560,
        Width=Math.Min(1360,SystemParameters.WorkArea.Width),Height=Math.Min(880,SystemParameters.WorkArea.Height),
        WindowStartupLocation=WindowStartupLocation.CenterScreen
      };
      window.Closing+=(s,e)=>{if(!quitting){e.Cancel=true;window.Hide();}};
      InitUpdates();
    }

    sealed class PanelError : Exception { public PanelError(string message):base(message){} }
    static string TextOf(Dictionary<string,object> p, string key) {
      object value;
      return p.TryGetValue(key,out value) && value is string ? (string)value : "";
    }
    static bool Flag(Dictionary<string,object> p, string key) {
      object value;
      return p.TryGetValue(key,out value) && value is bool && (bool)value;
    }
    static Snapshot ReadPanel() {
      var p=Control.Get<Snapshot>("/codeex/panel");
      if(p==null || p.relayUrls==null || p.devices==null) throw new InvalidDataException();
      p.version=WindowsUpdate.Current.ToString(2);
      p.autoUpdate=!File.Exists(WindowsUpdate.Disabled);
      return p;
    }
    void Confirm(string message) {
      if(!WorkspaceActive || MessageBox.Show(window,message,"Pilot",MessageBoxButton.OKCancel,
          MessageBoxImage.Question,MessageBoxResult.Cancel)!=MessageBoxResult.OK || !WorkspaceActive)
        throw new OperationCanceledException();
    }
    async Task<object> SettingsRequest(string op, Dictionary<string,object> p) {
      if(op=="panel")return await Task.Run(()=>ReadPanel());
      if(busy || quitting || !WorkspaceActive)throw new PanelError("请返回工作台并等待当前操作完成。");
      busy=true;
      try {
        var before=await Task.Run(()=>ReadPanel());
        if(!WorkspaceActive)throw new OperationCanceledException();
        if(op=="qr") {
          if(!before.pairing) throw new PanelError("请先在网络设置中允许新设备配对。");
          int visible=visibilityVersion;
          byte[] png=null;
          try {
            if(Flag(p,"rotate")) {
              Confirm("更换配对码后，原二维码立即失效。已配对设备不受影响。继续吗？");
              await Task.Run(()=>Control.Request("/api/relay/regenerate",new {}));
            }
            png=await Task.Run(()=>Control.Request("/codeex/qr"));
            if(visible!=visibilityVersion || !WorkspaceActive) throw new OperationCanceledException();
            return new {image="data:image/png;base64,"+Convert.ToBase64String(png),
              expiresAt=DateTimeOffset.UtcNow.AddMinutes(2).ToUnixTimeMilliseconds()};
          } catch(OperationCanceledException){throw;}
          catch {throw new PanelError("未能生成二维码，请检查局域网或中继连接。");}
          finally { if(png!=null) Array.Clear(png,0,png.Length); }
        }
        if(transfer!=null)throw new PanelError("请等待当前文件传输结束后再更改设置。");
        string route;
        object data;
        if(op=="config") {
          object raw;
          if(!p.TryGetValue("relayUrls",out raw) || !(raw is System.Collections.IList) ||
             !p.ContainsKey("lan") || !(p["lan"] is bool) || !p.ContainsKey("pairing") || !(p["pairing"] is bool))
            throw new PanelError("网络设置不完整。");
          var urls=((System.Collections.IList)raw).Cast<string>().Select(v=>v.Trim().TrimEnd('/'))
            .Where(v=>v.Length>0).Distinct().ToArray();
          bool lan=Flag(p,"lan"),clear=Flag(p,"clear");
          if(urls.Length==0 && !lan)throw new PanelError("请保留至少一种连接方式。");
          if(urls.Length>64)throw new PanelError("中继地址最多 64 条。");
          foreach(var s in urls) {
            Uri u;
            if(s.Length>500 || !Uri.TryCreate(s,UriKind.Absolute,out u) ||
                (u.Scheme!="http" && u.Scheme!="https") || u.UserInfo!="" ||
                u.Query!="" || u.Fragment!="" || Regex.IsMatch(s,@"[\s\\?#]"))
              throw new PanelError("请检查中继地址，不能包含账号、密码、空格或查询参数。");
          }
          string secret=TextOf(p,"registerSecret"),license=TextOf(p,"license");
          if(secret.Length>512 || license.Length>200)throw new PanelError("注册密钥或激活码过长。");
          if(!urls.SequenceEqual(before.relayUrls) || clear)
            Confirm("更改中继地址或清除凭据会移除旧密钥和激活码，手机可能需要重新配对。继续吗？");
          route="/codeex/config";
          data=new {lan,relayUrls=urls,pairing=Flag(p,"pairing"),
            registerSecret=clear?"":secret.Length==0?null:secret,
            license=clear?"":license.Length==0?null:license};
        } else {
          string deviceId=TextOf(p,"deviceId");
          var device=before.devices.FirstOrDefault(d=>d.id==deviceId);
          if(device==null)throw new PanelError("设备已变更，请刷新后重试。");
          if(op=="revoke") {
            Confirm("解除「"+device.name+"」与 Codex 的配对？该手机的 DeepSeek 配对不受影响。");
            route="/api/relay/devices/revoke";
            data=new {deviceId};
          } else if(op=="device") {
            string tier=TextOf(p,"tier");
            int i=Array.IndexOf(new[]{"readonly","approve","full"},tier);
            if(i<0)throw new PanelError("请选择有效的权限。");
            if(device.tier==tier)return before;
            Confirm("将「"+device.name+"」的权限改为「"+new[]{"只读","只读和审批","完整权限"}[i]+"」？");
            route="/api/relay/devices/permissions";
            data=new {deviceId,tier};
          } else throw new PanelError("无效设置。");
        }
        if(!WorkspaceActive || quitting || closingService)throw new OperationCanceledException();
        var reply=await Task.Run(()=>Control.Get<Reply>(route,data));
        if(reply==null || !reply.ok)throw new PanelError("操作尚未确认，请刷新后核对当前设置。");
        return await Task.Run(()=>ReadPanel());
      } finally {busy=false;}
    }
    // A launcher or tray action can select the page, never reveal a QR code.
    void OpenPairing() { NavigateWorkspace("pairing"); }
    readonly DateTime trialLimit=DateTime.UtcNow.AddSeconds(70);
    void Tick() {
      if (quitting) return;
      if (closingService) return;
      if (exit.WaitOne(0)) { TryExit(false); return; }
      if (Control.Trial) {
        if (Layout.Current(Control.Home,Control.Dir)) Control.Trial=false;
        else if (DateTime.UtcNow>trialLimit) { TryExit(false); return; }
      }
      if (!Control.Trial && pairing.WaitOne(0)) OpenPairing();
      else if (!Control.Trial && activate.WaitOne(0)) OpenWorkspace();
      if (child != null && child.HasExited) {
        child.Dispose(); child = null;
        retryAt = DateTime.UtcNow.AddSeconds(Math.Min(60, 2 << Math.Min(failures++,5)));
        SendEvent(new { @event="disconnect" });
      }
      if (child == null && DateTime.UtcNow >= retryAt) {
        try { child = Control.Start(); }
        catch { failures++; retryAt = DateTime.UtcNow.AddSeconds(12); }
      }
      if (child != null && !child.HasExited && (DateTime.Now - child.StartTime).TotalSeconds > 90) failures = 0;
      CheckExitWait();
      if (quitting || closingService) return;
      UpdateTick();
      if(child!=null && !child.HasExited) island.Pulse(child.Id);
    }
    void Run(bool background, EventWaitHandle handle, EventWaitHandle pair, EventWaitHandle stop) {
      activate = handle;
      pairing = pair;
      exit = stop;
      using (tray = new Forms.NotifyIcon()) {
        tray.Icon = System.Drawing.Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location);
        tray.Text = "Pilot Desktop";
        cancelWaitMenu=new Forms.MenuItem("取消等待退出",(s,e)=>window.Dispatcher.BeginInvoke(new Action(CancelExitWait))) { Visible=false };
        quitMenu=new Forms.MenuItem("退出 Pilot 服务",(s,e)=>window.Dispatcher.BeginInvoke(new Action(Quit)));
        tray.ContextMenu = new Forms.ContextMenu(new[] {
          new Forms.MenuItem("打开 Pilot", (s,e) => window.Dispatcher.BeginInvoke(new Action(OpenWorkspace))),
          new Forms.MenuItem("手机连接", (s,e) => window.Dispatcher.BeginInvoke(new Action(OpenPairing))),
          new Forms.MenuItem("文件互传", (s,e) => window.Dispatcher.BeginInvoke(new Action(() => { NavigateWorkspace("transfer"); }))),
          new Forms.MenuItem("检查更新", (s,e) => window.Dispatcher.BeginInvoke(new Action(() => { NavigateWorkspace("update"); CheckUpdate(true); }))),
          cancelWaitMenu, quitMenu
        });
        tray.DoubleClick += (s,e) => window.Dispatcher.BeginInvoke(new Action(OpenWorkspace));
        tray.Visible = true;
        app.Exit += (s,e) => {
          island.Close();
          tray.Visible = false;
          foreach(var file in dragFiles.ToArray()) ForgetDrag(file);
          if (browser != null) browser.Dispose();
          if (child != null) {
            try { child.StandardInput.Close(); } catch {}
            child.Dispose();
          }
        };
        timer.Interval = TimeSpan.FromMilliseconds(650);
        timer.Tick += (s,e) => Tick();
        // The dispatcher must already be pumping before Open or Tick starts
        // any asynchronous UI work. Before Run there is no WPF context to
        // resume Refresh on, including its service-not-ready error path.
        app.Startup += (s,e) => {
          timer.Start();
          Tick();
          if (!background && !window.IsVisible && !quitting) OpenWorkspace();
        };
        app.Run();
      }
    }
    [STAThread]
    public static int Main(string[] args) {
      try {
        if (args.Contains("--preview")) return 2;
        string id = @"Local\Codeex." + WindowsIdentity.GetCurrent().User.Value;
        using (var sha = SHA256.Create()) id += "." + BitConverter.ToString(
          sha.ComputeHash(Encoding.UTF8.GetBytes(Control.Home.ToUpperInvariant()))).Replace("-","").Substring(0,20);
        bool first;
        using (var mutex = new Mutex(true,id,out first))
        using (var signal = new EventWaitHandle(false,EventResetMode.AutoReset,id+".Open"))
        using (var pair = new EventWaitHandle(false,EventResetMode.AutoReset,id+".Pair"))
        using (var stop = new EventWaitHandle(false,EventResetMode.AutoReset,id+".Exit")) {
          if (args.Contains("--shutdown")) { if (!first) stop.Set(); return 0; }
          Control.Trial=args.Contains("--trial");
          bool background = args.Contains("--background");
          if (!first) { if (!background) (args.Contains("--pair") ? pair : signal).Set(); return 0; }
          if (args.Contains("--pair") && !background) pair.Set();
          try { new App().Run(background,signal,pair,stop); } finally { mutex.ReleaseMutex(); }
        }
        return 0;
      } catch (Exception ex) {
        if (args.Length == 2 && args[0] == "--preview") {
          Console.Error.WriteLine(ex.GetType().Name + " " + ex.Message);
        } else if (!args.Contains("--background")) {
          MessageBox.Show("请检查 Pilot 程序和安装目录，然后重试。","Pilot");
        }
        return 1;
      }
    }
  }
}
