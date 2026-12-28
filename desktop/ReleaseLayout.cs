using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;

namespace Codeex {
  // The service selector is committed once, after the candidate passes its
  // local health check. Keep the old fields readable by the installed plugin.
  internal sealed class InstallRecord {
    public string service {get;set;}
    public string sha256 {get;set;}
    public string package {get;set;}
    public bool steering {get;set;}
    public string previousBridge {get;set;}
    public string previousBridgeHash {get;set;}
    public bool auto {get;set;}
    public string bridgeHash {get;set;}
    public string agentHash {get;set;}
    public string coreHash {get;set;}
    public string inventory {get;set;}
    public string market {get;set;}
    public int protocol {get;set;}
  }

  internal static class Layout {
    internal const int Protocol = 1;
    internal static readonly string SetupLock=@"Local\Codeex.Setup."+WindowsIdentity.GetCurrent().User.Value;
    internal const string Core = "core-v1";
    internal const string ServicePattern = @"\Aservice-\d{8}-\d{6}-\d{3}\z";
    internal static string Signal(int pid) {
      return @"Local\Pilot.Switch." + WindowsIdentity.GetCurrent().User.Value + "." + pid;
    }
    internal static string Plain(string path) {
      if ((File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0) throw new InvalidDataException();
      return path;
    }
    internal static string Hash(Stream stream) {
      using(var sha = SHA256.Create()) return BitConverter.ToString(sha.ComputeHash(stream)).Replace("-","").ToLowerInvariant();
    }
    internal static string Hash(string file) {
      using(var f = File.OpenRead(Plain(file))) return Hash(f);
    }
    internal static string DirectoryOf(string home, string name) {
      if (!Regex.IsMatch(name ?? "",ServicePattern)) throw new InvalidDataException();
      return Plain(Path.Combine(Plain(home),name));
    }
    internal static InstallRecord Read(string home, string name = "installed.json") {
      var file = Plain(Path.Combine(Plain(home),name));
      var record = new JavaScriptSerializer().Deserialize<InstallRecord>(File.ReadAllText(file));
      DirectoryOf(home,record.service);
      return record;
    }
    internal static string Verified(string home,InstallRecord r,string file) {
      var path = Path.Combine(DirectoryOf(home,r.service),file);
      string expected = file=="Pilot.Bridge.exe" ? r.bridgeHash :
        file=="Pilot.Updater.exe" ? r.agentHash : r.sha256;
      if (String.IsNullOrEmpty(expected) || Hash(path)!=expected) throw new InvalidDataException();
      return path;
    }
    internal static bool Current(string home,string dir) {
      try { return String.Equals(Path.Combine(home,Read(home).service),dir,StringComparison.OrdinalIgnoreCase); }
      catch { return false; }
    }
    internal static Process Launch(string exe,string args) {
      return Process.Start(new ProcessStartInfo(exe,args) {
        WorkingDirectory=Path.GetDirectoryName(exe),CreateNoWindow=true,UseShellExecute=false
      });
    }
    internal static bool Owns(Process child,string exe) {
      try { return !child.HasExited && Installation.SameFile(child.MainModule.FileName,exe); }
      catch { return false; }
    }

    // Only retire packages that we indexed ourselves. Older installations
    // without a manifest and modified files are deliberately left in place.
    internal static void Collect(string home) {
      var active=Read(home);
      string previous=File.Exists(Path.Combine(home,"previous.json")) ? Read(home,"previous.json").service : null;
      foreach (string marker in Directory.GetFiles(home,"retired-service-*.json")) {
        try {
          var record=Read(home,Path.GetFileName(marker));
          if (record.service==active.service || record.service==previous ||
              Path.GetFileName(marker)!="retired-"+record.service+".json") continue;
          if (Retire(home,record)) File.Delete(marker);
        } catch (IOException) {} catch (UnauthorizedAccessException) {}
      }
    }
    internal static bool Retire(string home, InstallRecord r) {
      if (String.IsNullOrEmpty(r.inventory)) return false;
      var dir=DirectoryOf(home,r.service);
      var manifest=Plain(Path.Combine(dir,"inventory.json"));
      var parents=new HashSet<string>();
      var files=new List<string>();
      // The stable desktop entry holds this file open as long as that version
      // is mapped. A mobile process and its worker can also outlive the tray.
      using(var lease=File.Open(manifest,FileMode.Open,FileAccess.Read,FileShare.None)) {
        if (Hash(lease)!=r.inventory) return false;
        lease.Position=0;
        using(var reader=new StreamReader(lease,System.Text.Encoding.UTF8,true,4096,true)) {
          var table=new JavaScriptSerializer().Deserialize<Dictionary<string,string>>(reader.ReadToEnd());
          foreach(var item in table) {
            if (Path.IsPathRooted(item.Key) || item.Key.Contains(":") || item.Key.Contains("\\") ||
                item.Key.Split('/').Any(x=>x=="" || x=="." || x=="..")) return false;
            var file=Path.GetFullPath(Path.Combine(dir,item.Key));
            if (!file.StartsWith(dir+@"\",StringComparison.OrdinalIgnoreCase)) return false;
            for(string p=Path.GetDirectoryName(file);p!=dir;p=Path.GetDirectoryName(p))
              if (Directory.Exists(p)) parents.Add(Plain(p));
            if (!File.Exists(file)) continue;
            using(var f=File.Open(Plain(file),FileMode.Open,FileAccess.Read,FileShare.None))
              if(Hash(f)!=item.Value) return false;
            files.Add(file);
          }
        }
        foreach(var file in files) File.Delete(file);
      }
      File.Delete(manifest);
      foreach(var p in parents.OrderByDescending(f=>f.Length).Concat(new[]{dir}))
        if(Directory.Exists(p) && !Directory.EnumerateFileSystemEntries(p).Any()) Directory.Delete(p);
      return true;
    }
  }

  internal sealed class Health {
    public bool ready {get;set;}
    public bool idle {get;set;}
    public bool trial {get;set;}
    public bool shared {get;set;}
    public int protocol {get;set;}
    public int pid {get;set;}
    sealed class LocalEndpoint {
      public int port {get;set;} public int pid {get;set;} public string key {get;set;}
    }
    internal static Health Probe(string home,string dir) {
      var json=new JavaScriptSerializer();
      var file=Layout.Plain(Path.Combine(Layout.Plain(Path.Combine(home,"data")),"host.json"));
      var ep=json.Deserialize<LocalEndpoint>(File.ReadAllText(file));
      if (ep.port<1 || ep.port>65535 || !Regex.IsMatch(ep.key??"",@"\A[a-f0-9]{64}\z"))
        throw new InvalidDataException();
      using (var child=Process.GetProcessById(ep.pid)) {
        if (!Layout.Owns(child,Path.Combine(dir,@"runtime\node.exe"))) throw new InvalidDataException();
        var req=(HttpWebRequest)WebRequest.Create("http://127.0.0.1:"+ep.port+"/codeex/update-status");
        req.Proxy=null; req.AllowAutoRedirect=false; req.KeepAlive=false;
        req.Timeout=req.ReadWriteTimeout=7000;
        req.Headers["X-Codeex-Control"]=ep.key;
        using(var response=req.GetResponse()) using(var reader=new StreamReader(response.GetResponseStream())) {
          var state=json.Deserialize<Health>(reader.ReadToEnd());
          if (state.pid!=ep.pid || child.HasExited) throw new InvalidDataException();
          return state;
        }
      }
    }
  }
}
