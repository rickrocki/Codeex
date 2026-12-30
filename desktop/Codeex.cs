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
[assembly: AssemblyVersion("2.11.0.0")]

namespace Codeex {
  public class Endpoint { public int port {get;set;} public int pid {get;set;} public string key {get;set;} }
  public class Status {
    public bool ready {get;set;} public int projects {get;set;} public int sessions {get;set;}
    public Desktop desktop {get;set;}
  }
  public class Desktop { public bool connected {get;set;} public int running {get;set;} }
  public class Device { public string name {get;set;} public string id {get;set;} public string tier {get;set;} }
  public class Snapshot {
    public string name {get;set;} public string relay {get;set;} public string[] relayUrls {get;set;}
    public string lan {get;set;} public Device[] devices {get;set;}
    public bool lanEnabled {get;set;} public bool pairing {get;set;}
    public bool hasLicense {get;set;} public bool hasSecret {get;set;}
  }
  public class Reply { public bool ok {get;set;} }

  internal static class Control {
    internal static bool Trial;
    internal static readonly string Dir = Path.GetDirectoryName(
      Installation.PhysicalFile(Assembly.GetExecutingAssembly().Location));
    internal static readonly string Home = Directory.GetParent(Dir).FullName;
    internal static byte[] Request(string path, object payload = null) {
      var json = new JavaScriptSerializer();
      var ep = json.Deserialize<Endpoint>(File.ReadAllText(Path.Combine(Home, "data", "host.json")));
      if (ep.port < 1 || ep.port > 65535 || !Regex.IsMatch(ep.key, @"\A[a-f0-9]{64}\z"))
        throw new InvalidDataException();
      var request = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + ep.port + path);
      request.Proxy = null;
      request.AllowAutoRedirect = false;
      request.KeepAlive = false;
      request.Timeout = request.ReadWriteTimeout = 20000;
      request.Headers["X-Codeex-Control"] = ep.key;
      if (payload != null) {
        request.Method = "POST";
        request.ContentType = "application/json; charset=utf-8";
        var bytes = Encoding.UTF8.GetBytes(json.Serialize(payload));
        request.ContentLength = bytes.Length;
        using (var stream = request.GetRequestStream()) stream.Write(bytes, 0, bytes.Length);
        Array.Clear(bytes, 0, bytes.Length);
      }
      using (var response = (HttpWebResponse)request.GetResponse()) {
        if (response.StatusCode != HttpStatusCode.OK || response.ContentLength > 2097152)
          throw new InvalidDataException();
        using (var buffer = new MemoryStream())
        using (var input = response.GetResponseStream()) {
          input.CopyTo(buffer);
          return buffer.ToArray();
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
    readonly DispatcherTimer timer = new DispatcherTimer();
    Forms.NotifyIcon tray;
    Process child;
    bool quitting, busy, refreshing, loaded, qrLoading;
    string deviceSignature;
    int failures, ticks, generation;
    DateTime retryAt, qrUntil, noteUntil;
    Snapshot latest;
    EventWaitHandle activate, pairing, exit;
    readonly string[] tabs = {"Home","Transfer","Device","Relay","Update"};
    readonly string[] tiers = {"readonly","approve","full"};
    T Ui<T>(string key) where T : class { return (T)window.FindName(key); }
    TextBlock Label(string key) { return Ui<TextBlock>(key); }
    Button Btn(string key) { return Ui<Button>(key); }
    PasswordBox Field(string key) { return Ui<PasswordBox>(key); }
    void Note(string text) { Label("Footer").Text = text; noteUntil = DateTime.UtcNow.AddSeconds(12); }
    void Select(string choice) {
      window.AllowDrop = choice == "Transfer";
      HideDrop();
      if (choice != "Home") HideCode();
      foreach (var tab in tabs) {
        bool active = tab == choice;
        Ui<FrameworkElement>(tab + "Page").Visibility = active ? Visibility.Visible : Visibility.Collapsed;
        Btn(tab + "Tab").Style = (Style)window.FindResource(active ? (object)"Primary" : typeof(Button));
      }
      Ui<ScrollViewer>("Pages").ScrollToTop();
      if (choice == "Transfer" && window.IsVisible) RefreshTransfers();
    }
    App() {
      var asm = Assembly.GetExecutingAssembly();
      using (var xaml = asm.GetManifestResourceStream("Window.xaml")) window = (Window)XamlReader.Load(xaml);
      var logo = new BitmapImage();
      using (var src = asm.GetManifestResourceStream("icon.png")) {
        logo.BeginInit(); logo.StreamSource = src; logo.CacheOption = BitmapCacheOption.OnLoad; logo.EndInit();
      }
      window.Icon = Ui<Image>("Logo").Source = logo;
      foreach (string tab in tabs) Btn(tab + "Tab").Click += (s,e) => Select(tab);
      InitTransfers();
      InitUpdates();
      Select("Home");
      Btn("ShowQR").Click += (s,e) => {
        if (Ui<Image>("QR").Source == null) ShowCode(false); else HideCode();
      };
      Btn("RotateQR").Click += (s,e) => ShowCode(true);
      Btn("Reset").Click += (s,e) => { if (latest != null) FillConfig(latest); };
      Btn("Save").Click += (s,e) => SaveConfig();
      window.Closing += (s,e) => {
        if (quitting) return;
        e.Cancel = true; HideCode(); window.Hide(); loaded = false;
        Field("Secret").Clear(); Field("License").Clear();
      };
      window.StateChanged += (s,e) => { if (window.WindowState == WindowState.Minimized) HideCode(); };
      Ui<FrameworkElement>("Body").IsEnabled = false;
    }
    void HideCode() {
      generation++;
      Ui<Image>("QR").Source = null;
      Btn("ShowQR").Content = "显示二维码";
    }
    async void ShowCode(bool rotate) {
      if (qrLoading || latest == null || !latest.pairing) return;
      HideCode();
      qrLoading = true;
      int current = generation;
      Btn("ShowQR").IsEnabled = Btn("RotateQR").IsEnabled = false;
      byte[] png = null;
      try {
        png = await Task.Run(() => {
          if (rotate) Control.Request("/api/relay/regenerate", new {});
          return Control.Request("/codeex/qr");
        });
        if (current != generation || !window.IsVisible) return;
        using (var stream = new MemoryStream(png)) {
          var image = new BitmapImage();
          image.BeginInit(); image.CacheOption = BitmapCacheOption.OnLoad; image.StreamSource = stream; image.EndInit();
          Ui<Image>("QR").Source = image;
        }
        Btn("ShowQR").Content = "隐藏二维码";
        qrUntil = DateTime.UtcNow.AddMinutes(2);
        Note("二维码将在 2 分钟后隐藏。换码可让原二维码立即失效。");
      } catch { Note("未能生成二维码，请确认局域网或中继已连通，再重试。"); }
      finally {
        if (png != null) Array.Clear(png, 0, png.Length);
        qrLoading = false;
        Btn("ShowQR").IsEnabled = Btn("RotateQR").IsEnabled = latest != null && latest.pairing;
      }
    }
    void FillConfig(Snapshot data) {
      Ui<TextBox>("Routes").Text = String.Join(Environment.NewLine, data.relayUrls);
      Label("SecretLabel").Text = data.hasSecret ? "注册密钥（已保存）" : "注册密钥（选填）";
      Label("LicenseLabel").Text = data.hasLicense ? "激活码（已保存）" : "激活码（选填）";
      Field("Secret").Clear(); Field("License").Clear();
      Ui<CheckBox>("Clear").IsChecked = false;
      Ui<CheckBox>("Lan").IsChecked = data.lanEnabled;
      Ui<CheckBox>("Pairing").IsChecked = data.pairing;
      loaded = true;
    }
    void SaveConfig() {
      if (busy || latest == null) return;
      var urls = Ui<TextBox>("Routes").Text.Split('\n').Select(s => s.Trim().TrimEnd('/'))
        .Where(s => s.Length > 0).Distinct().ToArray();
      bool lan = Ui<CheckBox>("Lan").IsChecked == true;
      if (urls.Length == 0 && !lan) { Note("请保留至少一种连接方式。"); return; }
      foreach (var s in urls) {
        Uri u;
        if (s.Length > 500 || !Uri.TryCreate(s, UriKind.Absolute, out u) ||
            (u.Scheme != "http" && u.Scheme != "https") || u.UserInfo != "" ||
            u.Query != "" || u.Fragment != "" || Regex.IsMatch(s, @"[\s\\]")) {
          Note("请检查中继地址。地址中不能包含账号、密码、空格或查询参数。"); return;
        }
      }
      bool clear = Ui<CheckBox>("Clear").IsChecked == true;
      string secret = Field("Secret").Password, license = Field("License").Password;
      bool changed = !urls.SequenceEqual(latest.relayUrls);
      if ((changed || clear) && MessageBox.Show(window,
        "只会更改 Codex 的中继。旧密钥和激活码会被清除，已配对的手机可能需要重新扫码。继续吗？",
        "Pilot", MessageBoxButton.OKCancel, MessageBoxImage.Information) != MessageBoxResult.OK) return;
      HideCode();
      ActionRequest("/codeex/config", new {
        lan, relayUrls = urls, pairing = Ui<CheckBox>("Pairing").IsChecked == true,
        registerSecret = clear ? "" : secret.Length == 0 ? null : secret,
        license = clear ? "" : license.Length == 0 ? null : license
      }, "设置已保存，请在扫码配对页确认当前线路。", true);
    }
    async void ActionRequest(string route, object payload, string text, bool config = false) {
      if (busy) return;
      busy = true;
      Ui<FrameworkElement>("Body").IsEnabled = false;
      try {
        var reply = await Task.Run(() => Control.Get<Reply>(route,payload));
        if (config) {
          loaded = false; Field("Secret").Clear(); Field("License").Clear();
        }
        Note(reply.ok ? text : "设置尚未完全生效，请检查线路后重试。");
      } catch { Note("操作未确认，请核对当前设置和服务状态后重试。"); }
      finally {
        busy = false;
        deviceSignature = null;
        Ui<FrameworkElement>("Body").IsEnabled = latest != null;
        Refresh(true);
      }
    }
    void DeviceList(Device[] devices) {
      string signature = new JavaScriptSerializer().Serialize(devices);
      if (deviceSignature == signature) return;
      if (deviceSignature != null) { HideCode(); Note("设备列表已更新。"); }
      deviceSignature = signature;
      TransferDevices(devices);
      var rows = Ui<StackPanel>("DeviceRows").Children;
      rows.Clear();
      Btn("DeviceTab").Content = "我的设备  " + devices.Length;
      if (devices.Length == 0) rows.Add(new TextBlock {Text="尚未配对手机。请先在「扫码配对」显示二维码。"});
      foreach (var d in devices) {
        var row = new DockPanel { Margin=new Thickness(0,5,0,9) };
        var revoke = new Button { Content="解除配对", Foreground=Brushes.Firebrick, Margin=new Thickness(8,0,0,0) };
        revoke.Click += (s,e) => {
          if (MessageBox.Show(window, "解除这台手机与 Codex 的配对？该手机的 DSH 配对不受影响。",
              "Pilot", MessageBoxButton.OKCancel, MessageBoxImage.Question) == MessageBoxResult.OK)
            ActionRequest("/api/relay/devices/revoke", new {deviceId=d.id}, "已解除配对。");
        };
        DockPanel.SetDock(revoke,Dock.Right); row.Children.Add(revoke);
        var tier = new ComboBox { Width=124, VerticalContentAlignment=VerticalAlignment.Center,
          ItemsSource=new string[]{"只读","只读和审批","完整权限"}, SelectedIndex=Array.IndexOf(tiers,d.tier) };
        var update = new Button {Content="应用", Margin=new Thickness(8,0,0,0)};
        update.Click += (s,e) => {
          if (tier.SelectedIndex < 0) return;
          string permission = tiers[tier.SelectedIndex];
          if (permission == d.tier) return;
          if (MessageBox.Show(window, "将这台手机的权限更改为「" + tier.SelectedItem + "」？",
              "Pilot", MessageBoxButton.OKCancel, MessageBoxImage.Question) == MessageBoxResult.OK)
            ActionRequest("/api/relay/devices/permissions", new {deviceId=d.id,tier=permission}, "权限已更新。");
        };
        DockPanel.SetDock(update,Dock.Right); row.Children.Add(update);
        DockPanel.SetDock(tier,Dock.Right); row.Children.Add(tier);
        row.Children.Add(new TextBlock {Text=d.name, TextTrimming=TextTrimming.CharacterEllipsis,
          VerticalAlignment=VerticalAlignment.Center, Margin=new Thickness(0,0,10,0)});
        rows.Add(row);
      }
    }
    void Render(Snapshot data) {
      latest = data;
      Ui<FrameworkElement>("Body").IsEnabled = !busy;
      Label("HostName").Text = data.name;
      Label("QrHint").Text = data.pairing ? "请在自己的手机上扫码" : "新设备配对已关闭";
      Btn("ShowQR").IsEnabled = Btn("RotateQR").IsEnabled = data.pairing && !qrLoading;
      if (!data.pairing) HideCode();
      string link = data.relayUrls.Length == 0 ? "未设置" : data.relay == "connected" ? "在线" : "未连接";
      Label("Transport").Text = "局域网" + (!data.lanEnabled ? "已关闭" : data.lan == "listening" ? "可用" : "未就绪")
        + "    ·    中继" + link;
      string route = data.relayUrls.Length == 0 ? "" : new Uri(data.relayUrls[0]).GetLeftPart(UriPartial.Authority);
      Label("RelayName").Text = route + (data.relayUrls.Length > 1 ? " 等 " + data.relayUrls.Length + " 条" : "");
      Label("RelayName").ToolTip = route;
      DeviceList(data.devices);
      if (!loaded) FillConfig(data);
    }
    void RenderStatus(Status data) {
      Label("Health").Text = data.ready ? "Codex 已就绪" : "请检查 Codex";
      Label("Catalog").Text = data.ready ? data.projects + " 个项目    ·    " + data.sessions + " 条会话" : "未能读取 Codex 会话";
      Label("Desktop").Text = data.desktop != null && data.desktop.connected ?
        "可向桌面任务追加指令" : "桌面未接入，可从手机发起任务";
    }
    async void Refresh(bool full) {
      if (refreshing || busy || !window.IsVisible || quitting) return;
      refreshing = true;
      try {
        var data = await Task.Run(() => Control.Get<Snapshot>("/codeex/panel"));
        if (quitting || !window.IsVisible || busy) return;
        Render(data);
        if (full) {
          var status = await Task.Run(() => Control.Get<Status>("/codeex/status"));
          if (!quitting && window.IsVisible && !busy) RenderStatus(status);
        }
      } catch {
        if (quitting || !window.IsVisible) return;
        HideCode(); latest = null;
        Label("Health").Text = "等待本机服务";
        Ui<FrameworkElement>("Body").IsEnabled = false;
        if (failures > 1) Note("服务启动未成功。请检查 Node.js 和 Pilot 安装目录。");
      } finally { refreshing = false; }
    }
    void Open() {
      if (quitting) return;
      if (!window.IsVisible) { Select(transfer == null ? "Home" : "Transfer"); window.Show(); }
      if (window.WindowState == WindowState.Minimized) window.WindowState = WindowState.Normal;
      window.Activate(); Refresh(true);
    }
    void OpenPairing() {
      if (quitting) return;
      // Even when a QR was already shown, an external request only opens
      // the pairing tab. Revealing a QR requires a local click.
      HideCode();
      Select("Home");
      Open();
    }
    readonly DateTime trialLimit=DateTime.UtcNow.AddSeconds(70);
    void Tick() {
      if (quitting) return;
      if (exit.WaitOne(0)) { Quit(); return; }
      if (Control.Trial) {
        if (Layout.Current(Control.Home,Control.Dir)) Control.Trial=false;
        else if (DateTime.UtcNow>trialLimit) { Quit(); return; }
      }
      if (!Control.Trial && pairing.WaitOne(0)) OpenPairing();
      else if (!Control.Trial && activate.WaitOne(0)) Open();
      if (child != null && child.HasExited) {
        child.Dispose(); child = null;
        retryAt = DateTime.UtcNow.AddSeconds(Math.Min(60, 2 << Math.Min(failures++,5)));
        HideCode();
      }
      if (child == null && DateTime.UtcNow >= retryAt) {
        try { child = Control.Start(); }
        catch { failures++; retryAt = DateTime.UtcNow.AddSeconds(12); }
      }
      if (child != null && !child.HasExited && (DateTime.Now - child.StartTime).TotalSeconds > 90) failures = 0;
      UpdateTick();
      if (!window.IsVisible) return;
      if (Ui<Image>("QR").Source != null && DateTime.UtcNow >= qrUntil) HideCode();
      if (DateTime.UtcNow > noteUntil) Label("Footer").Text = "关闭窗口后，Pilot 会继续在系统托盘运行。";
      ticks++;
      if (ticks % 4 == 0) Refresh(ticks % 24 == 0 || latest == null);
      if (ticks % 4 == 0 && Ui<FrameworkElement>("TransferPage").IsVisible) RefreshTransfers();
    }
    async void Quit() {
      if (quitting || busy) return;
      if (transfer != null) {
        Open(); Select("Transfer");
        Note("请先等待文件传输完成，或取消传输后再退出。");
        return;
      }
      quitting = true;
      try {
        if (child != null && !child.HasExited) {
          await Task.Run(() => Control.Request("/codeex/stop", new {}));
        }
      } catch {
        quitting = false; Open(); Note("请等待手机任务结束和服务连接恢复后，再退出 Pilot。"); return;
      }
      timer.Stop(); tray.Visible = false; app.Shutdown();
    }
    void Run(bool background, EventWaitHandle handle, EventWaitHandle pair, EventWaitHandle stop) {
      activate = handle;
      pairing = pair;
      exit = stop;
      using (tray = new Forms.NotifyIcon()) {
        tray.Icon = System.Drawing.Icon.ExtractAssociatedIcon(Assembly.GetExecutingAssembly().Location);
        tray.Text = "Pilot · Codex 手机连接";
        tray.ContextMenu = new Forms.ContextMenu(new[] {
          new Forms.MenuItem("打开 Pilot", (s,e) => window.Dispatcher.BeginInvoke(new Action(Open))),
          new Forms.MenuItem("文件互传", (s,e) => window.Dispatcher.BeginInvoke(new Action(() => { Open(); Select("Transfer"); }))),
          new Forms.MenuItem("检查更新", (s,e) => window.Dispatcher.BeginInvoke(new Action(() => { Open(); Select("Update"); CheckUpdate(true); }))),
          new Forms.MenuItem("退出 Pilot 服务", (s,e) => window.Dispatcher.BeginInvoke(new Action(Quit)))
        });
        tray.DoubleClick += (s,e) => window.Dispatcher.BeginInvoke(new Action(Open));
        tray.Visible = true;
        app.Exit += (s,e) => {
          tray.Visible = false;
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
          if (!background && !window.IsVisible && !quitting) Open();
        };
        app.Run();
      }
    }
    // The preview path never starts a service or opens the data directory.
    void Preview(string dir) {
      var sample = new Snapshot {name="Codex · LAPTOP",lan="listening",pairing=true,lanEnabled=true,
        relay="connected",relayUrls=new[]{"https://relay.example.com"},
        devices=new[]{new Device {name="Android 测试手机",id="example",tier="full"}}};
      Render(sample);
      PreviewTransfers();
      RenderStatus(new Status {ready=true,sessions=26,projects=3,desktop=new Desktop {connected=true}});
      var root = (FrameworkElement)window.Content;
      foreach (var tab in tabs) {
        Select(tab);
        var bounds = new Size(744,572);
        root.Width = bounds.Width - root.Margin.Left - root.Margin.Right;
        root.Height = bounds.Height - root.Margin.Top - root.Margin.Bottom;
        root.Measure(bounds); root.Arrange(new Rect(bounds)); root.UpdateLayout();
        var visual = new DrawingVisual();
        using (var dc = visual.RenderOpen()) {
          dc.DrawRectangle(window.Background,null,new Rect(bounds));
          var brush = new VisualBrush(root);
          dc.DrawRectangle(brush,null,new Rect(root.Margin.Left,root.Margin.Top,root.ActualWidth,root.ActualHeight));
        }
        var target = new RenderTargetBitmap(744,572,96,96,PixelFormats.Pbgra32);
        target.Render(visual);
        var png = new PngBitmapEncoder(); png.Frames.Add(BitmapFrame.Create(target));
        using (var output = new FileStream(Path.Combine(dir,tab+".png"),FileMode.CreateNew)) png.Save(output);
      }
    }
    [STAThread]
    public static int Main(string[] args) {
      try {
        if (args.Length == 2 && args[0] == "--preview") { new App().Preview(args[1]); return 0; }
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
