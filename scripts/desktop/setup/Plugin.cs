// The packaged Codex skill exposes only status and an explicit pairing request.
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;
using System.Windows.Automation;
using Codeex;

[assembly: System.Reflection.AssemblyProduct("Pilot")]
[assembly: System.Reflection.AssemblyTitle("Pilot 手机连接")]
[assembly: System.Reflection.AssemblyVersion("2.10.0.0")]
class CodeexPlugin {
  static readonly JavaScriptSerializer Json = new JavaScriptSerializer();
  static dynamic Read(string file) {
    return Json.DeserializeObject(File.ReadAllText(file));
  }
  static dynamic Query(string home, string route) {
    dynamic ep = Read(Path.Combine(home, @"data\host.json"));
    int port = ep["port"];
    string key = ep["key"];
    if (port < 1 || port > 65535 || !Regex.IsMatch(key, @"\A[a-f0-9]{64}\z")) throw new InvalidDataException();
    var req = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + port + "/codeex/" + route);
    req.AllowAutoRedirect = false;
    req.Proxy = null;
    req.Timeout = req.ReadWriteTimeout = 14000;
    req.Headers["X-Codeex-Control"] = key;
    using (var response = req.GetResponse())
    using (var reader = new StreamReader(response.GetResponseStream())) {
      dynamic result = Json.DeserializeObject(reader.ReadToEnd());
      if (result["engine"] != "codex" || (route=="status" && result["pid"] != ep["pid"])) throw new InvalidDataException();
      return result;
    }
  }
  static bool Pair(string exe) {
    using (var app = Process.Start(new ProcessStartInfo(exe,"--pair") {
      UseShellExecute=false, WorkingDirectory=Path.GetDirectoryName(exe)
    })) {
      var deadline = DateTime.UtcNow.AddSeconds(20);
      var show = new PropertyCondition(AutomationElement.AutomationIdProperty,"ShowQR");
      do {
        Thread.Sleep(250);
        foreach (var p in Process.GetProcessesByName("Pilot")) using (p) {
          try {
            if (p.MainWindowHandle==IntPtr.Zero || !Installation.SameFile(p.MainModule.FileName,exe)) continue;
            var w = AutomationElement.FromHandle(p.MainWindowHandle);
            var button = w.FindFirst(TreeScope.Descendants,show);
            if (button!=null && !button.Current.IsOffscreen && button.Current.IsEnabled) return true;
          } catch {}
        }
      } while(DateTime.UtcNow < deadline);
      return false;
    }
  }
  static string Hash(string file) {
    using (var h=SHA256.Create()) using (var f=File.OpenRead(file))
      return BitConverter.ToString(h.ComputeHash(f)).Replace("-","");
  }
  public static int Main(string[] args) {
    if (args.Length!=1 || (args[0]!="Status" && args[0]!="Pair")) return 2;
    var report = new Dictionary<string,object> {
      {"Installed", false},{"Online",false},{"PairingWindow",false}
    };
    try {
      var local = Environment.GetEnvironmentVariable("LOCALAPPDATA") ??
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
      if (!Path.IsPathRooted(local)) throw new InvalidDataException();
      var home = Path.Combine(local,"Codeex");
      var file = Path.Combine(home,"installed.json");
      if (!File.Exists(file)) {
        var menu = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs),"Pilot.lnk");
        if (!File.Exists(menu)) throw new FileNotFoundException();
        dynamic shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        string p = shell.CreateShortcut(menu).TargetPath;
        home = Directory.GetParent(Path.GetDirectoryName(p)).FullName;
        if (!Regex.IsMatch(home,@"\A"+Regex.Escape(local)+@"\\Packages\\OpenAI\.Codex_[a-z0-9]+\\LocalCache\\Local\\Codeex\z",RegexOptions.IgnoreCase))
          throw new InvalidDataException();
        file = Path.Combine(home,"installed.json");
      }
      dynamic info=Read(file);
      string directory=info["service"];
      if (!Regex.IsMatch(directory,@"\Aservice-\d{8}-\d{6}-\d{3}\z")) throw new InvalidDataException();
      var exe=Path.Combine(home,directory,"Pilot.exe");
      if (!String.Equals(Hash(exe),(string)info["sha256"],StringComparison.OrdinalIgnoreCase))
        throw new InvalidDataException();
      report["Installed"]=true;
      if(args[0]=="Pair") report["PairingWindow"]=Pair(exe);
      dynamic panel=Query(home,"panel"), status=Query(home,"status");
      report["Paired"]=panel["devices"].Length;
      report["LanListening"]=panel["lan"]=="listening";
      report["PairingAllowed"]=panel["pairing"]==true;
      report["RelayConnected"]=panel["relay"]=="connected";
      report["CodexReady"]=status["ready"]==true;
      report["Steering"]=status["desktop"]["connected"]==true;
      report["Online"]=true;
    } catch {
      report["Error"]=(bool)report["Installed"]?"ServiceUnavailable":"InstallNotVerified";
    }
    Console.WriteLine(Json.Serialize(report));
    return 0;
  }
}
