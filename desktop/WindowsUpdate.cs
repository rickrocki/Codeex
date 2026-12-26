using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;

namespace Codeex {
  // Only this repository can supply executables. Never follow a URL from
  // a release body, a paired phone, a relay, or the Android update manifest.
  internal sealed class WindowsUpdate {
    const string Repo = "rickrocki/Codeex-Updates";
    public class Asset {
      public string name {get;set;}
      public string state {get;set;}
      public string digest {get;set;}
      public long size {get;set;}
      public long id {get;set;}
    }
    public class Release {
      public string tag_name {get;set;}
      public bool draft {get;set;}
      public bool prerelease {get;set;}
      public Asset[] assets {get;set;}
    }
    internal static readonly Version Current = Assembly.GetExecutingAssembly().GetName().Version;
    internal static readonly string Folder = Path.Combine(Control.Home,@"data\windows-updates");
    internal static readonly string Disabled = Path.Combine(Folder,"disabled");
    internal static readonly string Failed = Path.Combine(Folder,"failed");
    internal Version Version;
    internal string Name, Checksum, Tag;
    internal long Length, AssetId;
    internal string Filename { get { return Path.Combine(Folder,Name); } }
    internal static WindowsUpdate SelectRelease(string json) {
      var releases = new JavaScriptSerializer().Deserialize<Release[]>(json);
      WindowsUpdate best = null;
      foreach (var r in releases) {
        if (r == null || r.draft || r.prerelease || r.assets == null) continue;
        var match = Regex.Match(r.tag_name ?? "",@"\Awindows-v([1-9]\d{0,3}\.(?:0|[1-9]\d{0,3}))\z");
        if (!match.Success) continue;
        string number = match.Groups[1].Value;
        var version = new Version(number + ".0.0");
        if (best != null && best.Version >= version) continue;
        string name = "Codeex-Windows-v" + number + "-x64.exe";
        var file = r.assets.SingleOrDefault(a => a != null && a.name == name && a.state == "uploaded");
        if (file == null || file.size <= 0 || file.size > 256L*1024*1024 ||
            !Regex.IsMatch(file.digest ?? "",@"\Asha256:[0-9a-f]{64}\z")) continue;
        best = new WindowsUpdate { Name=name, Tag=r.tag_name, Version=version,
          Checksum=file.digest.Substring(7), Length=file.size, AssetId=file.id };
      }
      if (best == null) throw new InvalidDataException();
      return best;
    }
    static void Fetch(string url, Stream target, long limit, bool asset) {
      var uri = new Uri(url);
      for (int hop=0;hop<4;hop++) {
        if (uri.Scheme != "https" || !uri.IsDefaultPort || uri.UserInfo.Length != 0 ||
            !(hop==0 ? (uri.Host=="api.github.com" || (asset && uri.Host=="github.com")) :
              asset && (uri.Host=="release-assets.githubusercontent.com" || uri.Host=="objects.githubusercontent.com")))
          throw new InvalidDataException();
        var req = (HttpWebRequest)WebRequest.Create(uri);
        req.AllowAutoRedirect=false;
        if (asset && hop==0) req.Accept="application/octet-stream";
        req.UserAgent="Codeex-Windows/" + Current.ToString(2);
        req.Timeout=20000;
        req.ReadWriteTimeout=30000;
        req.UseDefaultCredentials=false;
        req.CachePolicy=new System.Net.Cache.RequestCachePolicy(System.Net.Cache.RequestCacheLevel.NoCacheNoStore);
        using(var res=(HttpWebResponse)req.GetResponse()) {
          if ((int)res.StatusCode>=300 && (int)res.StatusCode<400 && asset) {
            uri=new Uri(uri,res.Headers["Location"]); continue;
          }
          if (res.StatusCode!=HttpStatusCode.OK || res.ContentLength>limit) throw new InvalidDataException();
          using (var stream=res.GetResponseStream()) {
            var bytes=new byte[65536];
            int n;
            while ((n=stream.Read(bytes,0,bytes.Length))>0) {
              if (target.Length+n>limit) throw new InvalidDataException();
              target.Write(bytes,0,n);
            }
          }
          return;
        }
      }
      throw new InvalidDataException();
    }
    internal static WindowsUpdate Latest() {
      ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
      using (var buffer = new MemoryStream()) {
        Fetch("https://api.github.com/repos/"+Repo+"/releases?per_page=100",buffer,2097152,false);
        return SelectRelease(Encoding.UTF8.GetString(buffer.ToArray()));
      }
    }
    internal void Verify(string path) {
      if ((File.GetAttributes(path)&FileAttributes.ReparsePoint)!=0) throw new InvalidDataException();
      using(var f=File.OpenRead(path)) using(var hash=SHA256.Create()) {
        if (f.Length!=Length || BitConverter.ToString(hash.ComputeHash(f)).Replace("-","").ToLowerInvariant()!=Checksum)
          throw new InvalidDataException();
        var info=FileVersionInfo.GetVersionInfo(path);
        if (info.ProductName!="Codeex" || info.FileDescription!="Codeex 安装程序" ||
            info.FileVersion!=Version.ToString()) throw new InvalidDataException();
      }
    }
    internal static void Prepare() {
      Directory.CreateDirectory(Folder);
      if ((File.GetAttributes(Folder)&FileAttributes.ReparsePoint)!=0) throw new InvalidDataException();
    }
    internal void Download() {
      if (Version<=Current) throw new InvalidDataException();
      Prepare();
      if (File.Exists(Filename)) {
        try { Verify(Filename); return; }
        catch(InvalidDataException) {
          if ((File.GetAttributes(Filename)&FileAttributes.ReparsePoint)!=0) throw;
          File.Move(Filename,Filename+"."+Guid.NewGuid().ToString("N")+".invalid");
        }
      }
      string part=Path.Combine(Folder,Guid.NewGuid().ToString("N")+".part");
      try {
        using (var target=new FileStream(part,FileMode.CreateNew,FileAccess.Write,FileShare.None)) {
          try {
            Fetch("https://api.github.com/repos/"+Repo+"/releases/assets/"+AssetId,target,Length,true);
          } catch(WebException) {
            target.SetLength(0);
            Fetch("https://github.com/"+Repo+"/releases/download/"+Tag+"/"+Name,target,Length,true);
          }
          target.Flush(true);
        }
        Verify(part);
        File.Move(part,Filename);
      } finally { if (File.Exists(part)) File.Delete(part); }
    }
    internal static bool DesktopOpen() {
      foreach (var name in new[]{"ChatGPT","Codex"}) foreach (var p in Process.GetProcessesByName(name)) using(p) {
        try { if (!p.HasExited && (name=="ChatGPT" || p.MainWindowHandle!=IntPtr.Zero)) return true; }
        catch(InvalidOperationException) {}
      }
      return false;
    }
  }

  internal sealed partial class App {
    WindowsUpdate pendingUpdate;
    bool checking, installing;
    DateTime nextCheck=DateTime.UtcNow.AddSeconds(20), nextApply;
    bool AutoUpdate { get { return Ui<CheckBox>("AutoUpdate").IsChecked==true; } }
    void InitUpdates() {
      Label("UpdateVersion").Text="Windows v"+WindowsUpdate.Current.ToString(2)+"   ·   x64";
      var enabled=Ui<CheckBox>("AutoUpdate");
      enabled.IsChecked=!File.Exists(WindowsUpdate.Disabled);
      if(File.Exists(WindowsUpdate.Failed)) {
        Label("UpdateStatus").Text="上次更新未完成，已保留原版。请退出 Codex 后重新检查。";
        nextCheck=DateTime.UtcNow.AddHours(6);
      } else if (!AutoUpdate) Label("UpdateStatus").Text="自动更新已关闭，可随时手动检查。";
      enabled.Click+=(s,e)=>{
        try {
          WindowsUpdate.Prepare();
          if(AutoUpdate) File.Delete(WindowsUpdate.Disabled);
          else File.WriteAllText(WindowsUpdate.Disabled,"");
          nextCheck=DateTime.UtcNow;
          Label("UpdateStatus").Text=AutoUpdate ? "自动更新已开启。" : "自动更新已关闭。";
        } catch {
          enabled.IsChecked=!enabled.IsChecked;
          Label("UpdateStatus").Text="未能保存更新设置。";
        }
      };
      Btn("CheckUpdate").Click+=(s,e)=>CheckUpdate(true);
      Btn("InstallUpdate").Click+=(s,e)=>ApplyUpdate(true);
    }
    void UpdateTick() {
      if (!AutoUpdate || checking || installing || quitting) return;
      if (DateTime.UtcNow>=nextCheck) CheckUpdate(false);
      else if (pendingUpdate!=null && !window.IsVisible && DateTime.UtcNow>=nextApply)
        ApplyUpdate(false);
    }
    async void CheckUpdate(bool manual) {
      if (checking || installing || quitting) return;
      checking=true;
      pendingUpdate=null;
      Btn("InstallUpdate").Visibility=Visibility.Collapsed;
      Btn("CheckUpdate").IsEnabled=false;
      var status=Label("UpdateStatus");
      status.Text="正在检查 GitHub 正式版…";
      nextCheck=DateTime.UtcNow.AddHours(6);
      try {
        var release=await Task.Run(()=>WindowsUpdate.Latest());
        if (quitting || (!manual && !AutoUpdate)) return;
        string version="v"+release.Version.ToString(2);
        if(release.Version<=WindowsUpdate.Current) {
          status.Text="已是最新版本。GitHub 正式版为 "+version+"。";
          return;
        }
        status.Text="发现 "+version+"，正在下载并校验…";
        await Task.Run(()=>release.Download());
        if (quitting) return;
        pendingUpdate=release;
        nextApply=DateTime.UtcNow.AddMinutes(1);
        status.Text=version+" 已校验，请退出 Codex。"+(AutoUpdate ? "关闭这个窗口后会在空闲时自动安装。" : "");
        Btn("InstallUpdate").Visibility=Visibility.Visible;
        if (tray!=null) tray.ShowBalloonTip(8000,"Codeex 更新已就绪",status.Text,System.Windows.Forms.ToolTipIcon.Info);
      } catch (InvalidDataException) { status.Text="未找到可验证的正式安装包，已保留当前版本。"; }
        catch (WebException) { status.Text="暂时无法访问 GitHub，请稍后重试。"; nextCheck=DateTime.UtcNow.AddHours(1); }
        catch { status.Text="更新未完成，请检查网络和可用空间。"; }
      finally { checking=false; Btn("CheckUpdate").IsEnabled=true; }
    }
    async void ApplyUpdate(bool manual) {
      var update=pendingUpdate;
      if (update==null || checking || installing || quitting) return;
      var status=Label("UpdateStatus");
      nextApply=DateTime.UtcNow.AddMinutes(2);
      if (transfer!=null || busy) { status.Text="请等待当前操作完成。"; return; }
      installing=true;
      try {
        if (WindowsUpdate.DesktopOpen()) { status.Text="更新已就绪，请在任务结束后完全退出 Codex。"; return; }
        await Task.Run(()=>update.Verify(update.Filename));
        if (quitting || busy || transfer!=null || (!manual && (!AutoUpdate || window.IsVisible))) return;
        quitting=true;
        Ui<FrameworkElement>("Body").IsEnabled=false;
        try {
          await Task.Run(()=>Control.Request("/codeex/stop",new {update=true}));
        } catch {
          quitting=false;
          status.Text="有任务正在进行或服务尚未就绪，更新已推迟。";
          return;
        }
        using(var file=File.OpenRead(update.Filename)) {
          update.Verify(update.Filename);
          using(var p=Process.Start(new ProcessStartInfo(update.Filename,"--apply-update "+Process.GetCurrentProcess().Id){
            WorkingDirectory=WindowsUpdate.Folder,UseShellExecute=false
          })) {}
        }
        timer.Stop(); tray.Visible=false; app.Shutdown();
      } catch {
        quitting=false;
        pendingUpdate=null;
        Btn("InstallUpdate").Visibility=Visibility.Collapsed;
        status.Text="未能启动更新，已保留原版。请重新检查。";
      } finally {
        installing=false;
        if (!quitting) Ui<FrameworkElement>("Body").IsEnabled=!busy && latest!=null;
      }
    }
  }
}
