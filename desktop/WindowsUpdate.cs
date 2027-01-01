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
#if !UPDATE_AGENT
using System.Windows;
using System.Windows.Controls;
#endif

namespace Codeex {
  // Only this repository can supply executables. Never follow a URL from
  // a release body, a paired phone, a relay, or the Android update manifest.
  internal sealed class WindowsUpdate {
    const string Repo = "sinsimito/codeex-updates";
    public class Asset {
      public string name {get;set;}
    }
    public class Manifest {
      public int schema {get;set;}
      public string tag {get;set;}
      public string name {get;set;}
      public string sha256 {get;set;}
      public long size {get;set;}
    }
    public class Release {
      public string tag_name {get;set;}
      public bool draft {get;set;}
      public bool? prerelease {get;set;}
      public Asset[] assets {get;set;}
    }
    internal static readonly Version Current = Assembly.GetExecutingAssembly().GetName().Version;
    internal static readonly string Folder = Path.Combine(Control.Home,@"data\windows-updates");
    internal static readonly string Disabled = Path.Combine(Folder,"disabled");
    internal static readonly string Failed = Path.Combine(Folder,"failed");
    internal Version Version;
    internal string Name, Checksum, Tag;
    internal long Length;
    const string Feed = "pilot-windows.json";
    string AssetUrl(string item) {
      return "https://gitee.com/"+Repo+"/releases/download/"+Tag+"/"+item;
    }
    internal void ReadManifest(string json) {
      var data = new JavaScriptSerializer().Deserialize<Manifest>(json);
      if (data==null || data.schema!=1 || data.tag!=Tag || data.name!=Name ||
          data.size<=0 || data.size>100L*1024*1024 ||
          !Regex.IsMatch(data.sha256 ?? "",@"\A[0-9a-f]{64}\z")) throw new InvalidDataException();
      Checksum=data.sha256;
      Length=data.size;
    }
    internal string Filename { get { return Path.Combine(Folder,Name); } }
    internal static WindowsUpdate SelectRelease(Release[] releases) {
      WindowsUpdate best = null;
      foreach (var r in releases) {
        if (r == null || r.draft || r.prerelease!=false || r.assets == null) continue;
        var match = Regex.Match(r.tag_name ?? "",@"\Awindows-v([1-9][0-9]{0,3}\.(?:0|[1-9][0-9]{0,3}))\z");
        if (!match.Success) continue;
        string number = match.Groups[1].Value;
        var version = new Version(number + ".0.0");
        if (best != null && best.Version >= version) continue;
        string name = "Pilot-Windows-v" + number + "-x64.exe";
        if (!r.assets.Any(a => a != null && a.name == name) ||
            !r.assets.Any(a => a != null && a.name == Feed)) continue;
        best = new WindowsUpdate { Name=name, Tag=r.tag_name, Version=version };
      }
      return best;
    }
    internal sealed class NetworkError : IOException {
      internal readonly DateTime? RetryAt;
      internal readonly bool MayRetryDirect;
      internal NetworkError(string message, bool retry, DateTime? retryAt=null) : base(message) {
        RetryAt=retryAt;
        MayRetryDirect=retry;
      }
    }

    internal static NetworkError Describe(WebExceptionStatus status, int code, WebHeaderCollection headers) {
      bool limited=code==429 || (code==403 && (headers["X-RateLimit-Remaining"]=="0" || headers["Retry-After"]!=null));
      if (limited) {
        DateTime? next=null;
        long reset;
        int seconds;
        if (Int32.TryParse(headers["Retry-After"],out seconds) && seconds>0 && seconds<=86400)
          next=DateTime.UtcNow.AddSeconds(seconds);
        else if (Int64.TryParse(headers["X-RateLimit-Reset"],out reset) && reset>0 && reset<=253402300799L)
          next=DateTimeOffset.FromUnixTimeSeconds(reset).UtcDateTime;
        var when=next.HasValue && next.Value>DateTime.UtcNow
          ? "，请在 "+next.Value.ToLocalTime().ToString("HH:mm:ss")+" 后重试。" : "，请稍后重试。";
        return new NetworkError("Gitee 当前出口的请求次数已达上限"+when,true,next);
      }
      if (code>0)
        return new NetworkError("Gitee 请求失败（HTTP "+code+"）。",code==407 || code==408 || code>=500);
      switch (status) {
        case WebExceptionStatus.Timeout:
          return new NetworkError("连接 Gitee 超时。",true);
        case WebExceptionStatus.NameResolutionFailure:
        case WebExceptionStatus.ProxyNameResolutionFailure:
          return new NetworkError("无法解析 Gitee 或代理的地址。",true);
        case WebExceptionStatus.TrustFailure:
        case WebExceptionStatus.SecureChannelFailure:
          return new NetworkError("无法验证 Gitee 的安全连接。",false);
        default:
          return new NetworkError("无法连接 Gitee，请检查网络或代理。",true);
      }
    }

    // Use Windows' configured route first. A shared proxy may exhaust its
    // anonymous API quota while this machine's own connection is still usable.
    internal static void FetchWithFallback(Stream target, Action<bool> fetch) {
      try { fetch(false); }
      catch (NetworkError first) {
        if (!first.MayRetryDirect) throw;
        target.SetLength(0);
        target.Position=0;
        try { fetch(true); }
        catch (NetworkError last) {
          if (last.RetryAt.HasValue) throw;
          throw new NetworkError("代理和直连均未成功。"+last.Message,false,first.RetryAt);
        }
      }
    }

    static void Fetch(string url, Stream target, long limit, bool asset, IProgress<int> progress=null) {
      FetchWithFallback(target, direct => FetchOnce(url,target,limit,asset,direct,progress));
    }

    internal static void CopyDownload(Stream stream, Stream target, long limit, IProgress<int> progress) {
      var bytes=new byte[65536];
      int n, last=-1;
      while ((n=stream.Read(bytes,0,bytes.Length))>0) {
        if (target.Length+n>limit) throw new InvalidDataException();
        target.Write(bytes,0,n);
        if (progress==null) continue;
        int percent=(int)(100*target.Length/limit);
        if (percent!=last) progress.Report(percent);
        last=percent;
      }
    }

    static void FetchOnce(string url, Stream target, long limit, bool asset, bool direct, IProgress<int> progress) {
      var uri = new Uri(url);
      for (int hop=0;hop<4;hop++) {
        if (uri.Scheme != "https" || !uri.IsDefaultPort || uri.UserInfo.Length != 0 ||
            !(uri.Host=="gitee.com" || (hop>0 && asset && uri.Host=="foruda.gitee.com")))
          throw new InvalidDataException();
        var req = (HttpWebRequest)WebRequest.Create(uri);
        if (direct) req.Proxy=null; // Request-local only, including permitted asset redirects.
        req.AllowAutoRedirect=false;
        if (asset && hop==0) req.Accept="application/octet-stream";
        req.UserAgent="Pilot-Windows/" + Current.ToString(2);
        req.Timeout=20000;
        req.ReadWriteTimeout=30000;
        req.UseDefaultCredentials=false;
        req.CachePolicy=new System.Net.Cache.RequestCachePolicy(System.Net.Cache.RequestCacheLevel.NoCacheNoStore);
        try {
          using(var res=(HttpWebResponse)req.GetResponse()) {
            if ((int)res.StatusCode>=300 && (int)res.StatusCode<400 && asset) {
              uri=new Uri(uri,res.Headers["Location"]); continue;
            }
            if (res.StatusCode!=HttpStatusCode.OK || res.ContentLength>limit) throw new InvalidDataException();
            using (var stream=res.GetResponseStream()) CopyDownload(stream,target,limit,progress);
            return;
          }
        } catch(WebException ex) {
          NetworkError error;
          using (var response=ex.Response as HttpWebResponse) {
            error=Describe(ex.Status,response==null ? 0 : (int)response.StatusCode,
              response==null ? null : response.Headers);
          }
          if (!direct && error.MayRetryDirect && req.Proxy!=null && !req.Proxy.IsBypassed(uri))
            throw error;
          throw new NetworkError(error.Message,false,error.RetryAt);
        }
      }
      throw new InvalidDataException();
    }
    internal static WindowsUpdate Latest() {
      ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
      using (var buffer = new MemoryStream()) {
        for (int page=1;page<=5;page++) {
          buffer.SetLength(0);
          Fetch("https://gitee.com/api/v5/repos/"+Repo+"/releases?per_page=100&page="+page,buffer,2097152,false);
          var releases=new JavaScriptSerializer().Deserialize<Release[]>(Encoding.UTF8.GetString(buffer.ToArray()));
          if (releases==null) throw new InvalidDataException();
          var chosen=SelectRelease(releases);
          if (chosen!=null) {
            buffer.SetLength(0);
            Fetch(chosen.AssetUrl(Feed),buffer,32768,true);
            chosen.ReadManifest(Encoding.UTF8.GetString(buffer.ToArray()));
            return chosen;
          }
          if (releases.Length<100) break;
        }
        throw new InvalidDataException();
      }
    }
    internal void Verify(string path) {
      if ((File.GetAttributes(path)&FileAttributes.ReparsePoint)!=0) throw new InvalidDataException();
      using(var f=File.OpenRead(path)) using(var hash=SHA256.Create()) {
        if (f.Length!=Length || BitConverter.ToString(hash.ComputeHash(f)).Replace("-","").ToLowerInvariant()!=Checksum)
          throw new InvalidDataException();
        var info=FileVersionInfo.GetVersionInfo(path);
        string brand=Name.StartsWith("Pilot-",StringComparison.Ordinal) ? "Pilot" : "Codeex";
        if (info.ProductName!=brand || info.FileDescription!=brand+" 安装程序" ||
            info.FileVersion!=Version.ToString()) throw new InvalidDataException();
      }
    }
    internal static void Prepare() {
      Directory.CreateDirectory(Folder);
      if ((File.GetAttributes(Folder)&FileAttributes.ReparsePoint)!=0) throw new InvalidDataException();
    }
    internal void Download(IProgress<int> progress) {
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
          Fetch(AssetUrl(Name),target,Length,true,progress);
          target.Flush(true);
        }
        Verify(part);
        File.Move(part,Filename);
      } finally { if (File.Exists(part)) File.Delete(part); }
    }
    internal Process Apply(int trayPid,bool manual) {
      if (Version<=Current) throw new InvalidDataException();
      using(var file=File.OpenRead(Filename)) {
        Verify(Filename);
        return Layout.Launch(Filename,(manual?"--manual-live ":"--apply-live ")+trayPid);
      }
    }
  }
#if !UPDATE_AGENT
  internal sealed partial class App {
    WindowsUpdate pendingUpdate;
    bool checking, installing;
    Process watcher;
    DateTime nextWatch;
    readonly string switchName=Layout.Signal(Process.GetCurrentProcess().Id);
    System.Threading.EventWaitHandle automaticSwitch, manualSwitch, postponed, available, checkSoon;
    string updateStatus;
    bool AutoUpdate {get{return !File.Exists(WindowsUpdate.Disabled);}}
    void InitUpdates() {
      updateStatus=File.Exists(WindowsUpdate.Failed) ? "上次更新未完成，仍在使用原版。可以手动重试。" :
        AutoUpdate ? "关闭工作台后会在空闲时检查更新。" : "自动更新已关闭，可随时手动检查。";
    }
    object UpdateRequest(System.Collections.Generic.Dictionary<string,object> p) {
      string action=TextOf(p,"action");
      if(action!="" && action!="status" && (!WorkspaceActive || quitting || closingService))
        throw new OperationCanceledException();
      switch(action) {
        case "auto":
          if(!p.ContainsKey("enabled") || !(p["enabled"] is bool))throw new PanelError("请选择自动更新状态。");
          try {
            WindowsUpdate.Prepare();
            if(Flag(p,"enabled")) File.Delete(WindowsUpdate.Disabled);
            else File.WriteAllText(WindowsUpdate.Disabled,"");
            updateStatus=AutoUpdate ? "自动更新已开启。" : "自动更新已关闭。";
          }catch{throw new PanelError("未能保存更新设置。");}
          break;
        case "check":CheckUpdate(true);break;
        case "install":
          if(pendingUpdate==null)throw new PanelError("请先检查更新。");
          Confirm("安装已验证的正式版？本地服务会短暂重启，手机将在服务就绪后自动重连。");
          ApplyUpdate(true);
          break;
        case "":case "status":break;
        default:throw new PanelError("无效的更新请求。");
      }
      return new{version=WindowsUpdate.Current.ToString(2),autoUpdate=AutoUpdate,
        checking,installing,available=pendingUpdate!=null,status=updateStatus};
    }
    void UpdateTick() {
      if (Control.Trial) return;
      if (automaticSwitch==null) {
        automaticSwitch=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,switchName+".Auto");
        manualSwitch=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,switchName+".Manual");
        postponed=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,switchName+".Later");
        available=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.ManualReset,switchName+".Idle");
        checkSoon=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,switchName+".Check");
      }
      if (!ExitPending && !busy && !checking && !installing && !WorkspaceVisible && desktopPending==0 && transfer==null && AutoUpdate) available.Set();
      else available.Reset();
      if (manualSwitch.WaitOne(0)) { YieldForUpdate(true); return; }
      if (automaticSwitch.WaitOne(0)) { YieldForUpdate(false); return; }
      if (DateTime.UtcNow<nextWatch || (watcher!=null && !watcher.HasExited)) return;
      nextWatch=DateTime.UtcNow.AddMinutes(1);
      try {
        if (!Layout.Current(Control.Home,Control.Dir)) return;
        var record=Layout.Read(Control.Home);
        if (record.protocol!=Layout.Protocol) return;
        if(watcher!=null) { watcher.Dispose(); watcher=null; }
        watcher=Layout.Launch(Layout.Verified(Control.Home,record,"Pilot.Updater.exe"),
                             "--watch "+Process.GetCurrentProcess().Id);
      } catch { updateStatus="更新服务暂不可用，稍后自动重试。"; }
    }
    async void YieldForUpdate(bool manual) {
      if (ExitPending || quitting || busy || transfer!=null || checking || (!manual && (!AutoUpdate || WorkspaceVisible || desktopPending!=0))) {
        postponed.Set(); return;
      }
      quitting=true;
      try {
        await Task.Run(()=>Control.Request("/codeex/stop",new {update=true, protocol=Layout.Protocol}));
      } catch {
        quitting=false;
        postponed.Set();
        return;
      }
      timer.Stop();
      tray.Visible=false;
      app.Shutdown();
    }
    async void CheckUpdate(bool manual) {
      if (checking || installing || quitting) return;
      checking=true;
      pendingUpdate=null;
      updateStatus="正在检查 Gitee 正式版…";
      try {
        var release=await Task.Run(()=>WindowsUpdate.Latest());
        if (quitting || (!manual && !AutoUpdate)) return;
        string version="v"+release.Version.ToString(2);
        if(release.Version<=WindowsUpdate.Current) {
          updateStatus=release.Version==WindowsUpdate.Current ? "已是最新版本。Gitee 正式版为 "+version+"。" :
            "当前版本高于 Gitee 正式版 "+version+"，无需更新。";
          return;
        }
        string size=(release.Length/1048576.0).ToString("0.0")+" MB";
        updateStatus="发现 "+version+"（"+size+"），正在准备下载…";
        var progress=new Progress<int>(percent=>{
          if (!checking || quitting || (!manual && !AutoUpdate)) return;
          updateStatus=percent>=100 ? "正在校验 "+version+" 安装包…" :
            "正在下载 "+version+" · "+percent+"%（共 "+size+"）";
        });
        await Task.Run(()=>release.Download(progress));
        if (quitting || (!manual && !AutoUpdate)) return;
        pendingUpdate=release;
        if (AutoUpdate && checkSoon!=null) checkSoon.Set();
        updateStatus=version+" 已校验。"+(AutoUpdate ? "关闭面板后将在手机空闲时自动切换。" : "可立即安装。");
      } catch (InvalidDataException) { updateStatus="未找到可验证的正式安装包，已保留当前版本。"; }
        catch (WindowsUpdate.NetworkError error) { updateStatus=error.Message; }
        catch { updateStatus="更新未完成，请检查网络和可用空间。"; }
      finally { checking=false; }
    }
    async void ApplyUpdate(bool manual) {
      var update=pendingUpdate;
      if (ExitPending || update==null || checking || installing || quitting) return;
      if (transfer!=null || busy) { updateStatus="请等待当前操作完成。"; return; }
      installing=true;
      updateStatus="正在准备新版，Codex 可以保持运行…";
      try {
        int code=await Task.Run(()=>{
          using(var p=update.Apply(Process.GetCurrentProcess().Id,manual)) {
            p.WaitForExit();
            return p.ExitCode;
          }
        });
        if(!quitting) updateStatus=code==3 ? "手机任务、待答问题或传输尚未结束，稍后可重试。" :
          "暂未切换，请稍后再试。";
      } catch { updateStatus="未能启动更新，已保留原版。请重新检查。"; }
      finally { installing=false; }
    }
  }
#endif
}
