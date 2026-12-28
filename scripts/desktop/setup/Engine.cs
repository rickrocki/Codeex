using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;

namespace Codeex {
  internal class SetupError : Exception {
    internal SetupError(string message) : base(message) {}
  }
  internal class InstallRecord {
    public string service {get;set;}
    public string sha256 {get;set;}
    public string package {get;set;}
    public bool steering {get;set;}
    public string previousBridge {get;set;}
    public string previousBridgeHash {get;set;}
    public bool auto {get;set;}
  }
  internal class Engine {
    const string CliKey="CODEX_CLI_PATH";
    const string Tool=@"scripts\desktop\setup\integrate.cjs ";
    const string Format="Pilot-Windows-v2.1";
    // Keep the existing data directory, installation receipt and mutex. Never
    // choose an executable just because another file exists beside the receipt.
    static bool Legacy(InstallRecord r) { return r.package==null || r.package.StartsWith("Codeex-Windows-v",StringComparison.Ordinal); }
    static string ProgramName(InstallRecord r) { return Legacy(r)?"Codeex.exe":"Pilot.exe"; }
    static string LegacyLink(string path) { return Path.Combine(Path.GetDirectoryName(path),"Codeex.lnk"); }
    readonly string home, startup, menu, receipt, original;
    readonly Action<string> progress;
    readonly Func<string> getCli;
    readonly Action<string> setCli;
    readonly bool test;
    readonly JavaScriptSerializer json=new JavaScriptSerializer();
    readonly Dictionary<string,string> files;
    internal Engine(Action<string> report, string sandbox=null) {
      progress=report;
      test=sandbox!=null;
      var local=test?sandbox:Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
      home=Path.Combine(local,"Codeex");
      // A packaged Codex parent can redirect LocalAppData. The tray puts its
      // verified installer under its own private data folder, never in a repo.
      var source=new DirectoryInfo(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location));
      if (!test && source.Name=="windows-updates" && source.Parent!=null &&
          source.Parent.Name=="data" && source.Parent.Parent!=null && source.Parent.Parent.Name=="Codeex" &&
          Environment.GetCommandLineArgs().Skip(1).FirstOrDefault()=="--apply-update") {
        Plain(source.FullName);
        Plain(source.Parent.FullName);
        home=source.Parent.Parent.FullName;
      }
      startup=Path.Combine(test?Path.Combine(sandbox,"Startup"):Environment.GetFolderPath(Environment.SpecialFolder.Startup),"Pilot.lnk");
      menu=Path.Combine(test?Path.Combine(sandbox,"Menu"):Environment.GetFolderPath(Environment.SpecialFolder.Programs),"Pilot.lnk");
      // A source install made under packaged Codex may live in its redirected
      // LocalAppData. Only adopt it when the existing shortcut points there.
      if (!test && !File.Exists(Path.Combine(home,"installed.json"))) {
        var redirected=Path.Combine(local,@"Packages\OpenAI.Codex_2p2nqsd0c76g0\LocalCache\Local\Codeex");
        var previous=Path.Combine(redirected,"installed.json");
        if (File.Exists(previous)) {
          Plain(redirected);
          Plain(previous);
          var old=json.Deserialize<InstallRecord>(File.ReadAllText(previous));
          if (old!=null && Regex.IsMatch(old.service??"",@"\Aservice-\d{8}-\d{6}-\d{3}\z") &&
              OwnLink(Legacy(old)?LegacyLink(menu):menu,SafePath(redirected,old.service+"/"+ProgramName(old)),"")) home=redirected;
        }
      }
      receipt=Path.Combine(home,"installed.json");
      if (test) {
        getCli=()=>Environment.GetEnvironmentVariable(CliKey,EnvironmentVariableTarget.Process);
        setCli=value=>Environment.SetEnvironmentVariable(CliKey,value,EnvironmentVariableTarget.Process);
      } else {
        getCli=()=>Environment.GetEnvironmentVariable(CliKey,EnvironmentVariableTarget.User);
        setCli=value=>Environment.SetEnvironmentVariable(CliKey,value,EnvironmentVariableTarget.User);
      }
      original=DesktopCli();
      using(var stream=Resource("payload.json")) using(var reader=new StreamReader(stream))
        files=json.Deserialize<Dictionary<string,string>>(reader.ReadToEnd());
    }
    static Stream Resource(string name) {
      return Assembly.GetExecutingAssembly().GetManifestResourceStream(name);
    }
    static string DesktopCli() {
      var desktop=Installation.DesktopCli();
      if(desktop!=null) return desktop;
      var vendor=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
        @"npm\node_modules\@openai\codex\node_modules\@openai\codex-win32-x64\vendor\x86_64-pc-windows-msvc");
      return new[]{"bin","codex"}.Select(folder=>Path.Combine(vendor,folder,"codex.exe")).FirstOrDefault(File.Exists);
    }
    static void Check(bool condition,string message) { if (!condition) throw new SetupError(message); }
    static string Digest(string file) {
      using(var h=SHA256.Create()) using(var f=File.OpenRead(file))
        return BitConverter.ToString(h.ComputeHash(f)).Replace("-","").ToLowerInvariant();
    }
    static void Plain(string file) {
      if (Directory.Exists(file)||File.Exists(file))
        Check((File.GetAttributes(file)&FileAttributes.ReparsePoint)==0,"安装路径含重定向。为保护原有文件，已停止操作。");
    }
    static void PrivateFolder(string dir) {
      Plain(dir);
      if (!Directory.Exists(dir)) {
        var acl=new DirectorySecurity();
        acl.SetAccessRuleProtection(true,false);
        foreach (var user in new[]{WindowsIdentity.GetCurrent().User,new SecurityIdentifier(WellKnownSidType.LocalSystemSid,null)})
          acl.AddAccessRule(new FileSystemAccessRule(user,FileSystemRights.FullControl,
            InheritanceFlags.ContainerInherit|InheritanceFlags.ObjectInherit,PropagationFlags.None,AccessControlType.Allow));
        Directory.CreateDirectory(dir,acl);
      }
      Check(Directory.GetAccessControl(dir).AreAccessRulesProtected,"数据目录的权限需要先由本机用户确认，已保留原有文件。");
    }
    static string SafePath(string dir,string rel) {
      Check(!Path.IsPathRooted(rel) && !rel.Contains(":") && !rel.Contains("\\") &&
        !rel.Split('/').Any(s=>s==""||s=="."||s==".."),"安装包目录不正确。");
      var file=Path.GetFullPath(Path.Combine(dir,rel));
      Check(file.StartsWith(Path.GetFullPath(dir)+@"\",StringComparison.OrdinalIgnoreCase),"安装包路径不正确。");
      for(string p=file;p!=dir;p=Path.GetDirectoryName(p)) Plain(p);
      return file;
    }
    internal void Extract(string dir) {
      Check(!Directory.Exists(dir) && !File.Exists(dir),"目标目录已经存在，请重试。");
      PrivateFolder(dir);
      using(var source=Resource("payload.zip"))
      using(var zip=new ZipArchive(source,ZipArchiveMode.Read)) {
        Check(zip.Entries.Count==files.Count,"配套文件数量不完整，请重新下载。");
        foreach (var entry in zip.Entries) {
          var path=SafePath(dir,entry.FullName);
          Directory.CreateDirectory(Path.GetDirectoryName(path));
          using(var input=entry.Open()) using(var output=new FileStream(path,FileMode.CreateNew))
            input.CopyTo(output);
          Check(files[entry.FullName]==Digest(path),"安装包校验未通过，请重新下载。");
        }
      }
    }
    void RemoveFiles(string dir) {
      if(!Directory.Exists(dir)) return;
      Plain(dir);
      var parents=new HashSet<string>();
      foreach(var pair in files) {
        var file=SafePath(dir,pair.Key);
        if(File.Exists(file) && Digest(file)==pair.Value) File.Delete(file);
        for(var p=Path.GetDirectoryName(file);p!=dir;p=Path.GetDirectoryName(p)) parents.Add(p);
      }
      foreach(var p in parents.OrderByDescending(f=>f.Length).Concat(new[]{dir}))
        if(Directory.Exists(p) && !Directory.EnumerateFileSystemEntries(p).Any()) Directory.Delete(p);
    }
    static string Run(string exe,string args,string dir,string root) {
      var cmd=new ProcessStartInfo(exe,args) {
        WorkingDirectory=dir,UseShellExecute=false,CreateNoWindow=true,
        RedirectStandardError=true,RedirectStandardOutput=true,StandardOutputEncoding=Encoding.UTF8
      };
      cmd.EnvironmentVariables.Remove("NODE_PATH");
      cmd.EnvironmentVariables.Remove("NODE_OPTIONS");
      cmd.EnvironmentVariables["CODEEX_HOME"]=root;
      using(var p=Process.Start(cmd)) {
        p.BeginErrorReadLine();
        var output=p.StandardOutput.ReadToEndAsync();
        // Never terminate a package operation mid-write.
        p.WaitForExit();
        var result=output.Result.Trim();
        switch(p.ExitCode) {
          case 0: return result;
          case 20: throw new SetupError("先安装并打开一次 Windows 版 Codex，登录后重试。");
          case 21: throw new SetupError("Codex 未确认插件安装状态。请更新 Codex 并确认允许本地插件。");
          case 22: throw new SetupError("检测到另一个 Pilot 插件市场，已保留原设置。");
          case 31: throw new SetupError("需要已启用手机插件 0.5.209 的 DeepSeek Harness 桌面版。其他版本保持原样。");
          case 32: throw new SetupError("DeepSeek 插件或配置与预期不一致。请先核对版本和本机修改。");
          case 33: throw new SetupError("已存在本地版 DeepSeek 插件，无需重复安装。");
          case 34: throw new SetupError("DeepSeek 恢复未完成。请保留 .dsh 下 backups 里的 codeex-mobile 备份。");
          case 35: throw new SetupError("未找到本安装程序生成的 DeepSeek 备份。");
          default: throw new SetupError("组件检查未完成。请核对安装目录和磁盘权限，再重新运行安装程序。");
        }
      }
    }
    static string Node(string dir) { return Path.Combine(dir,@"runtime\node.exe"); }
    void Plugin(string dir,string action) {
      Check(original!=null,"请先打开并登录 Windows 版 Codex，等它完成首次启动后再试。");
      Check(Run(Node(dir),Tool+action+" \""+original+"\"",dir,home)=="ok","本机 Codex 插件操作未完成。");
    }
    void MakeLink(string link,string exe,string args) {
      Directory.CreateDirectory(Path.GetDirectoryName(link));
      Check(!File.Exists(link),"发现同名快捷方式，已保留原文件。");
      dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
      dynamic shortcut=shell.CreateShortcut(link);
      shortcut.TargetPath=Installation.PhysicalFile(exe);
      shortcut.WorkingDirectory=Path.GetDirectoryName(exe);
      shortcut.Arguments=args;
      shortcut.IconLocation=exe+",0";
      shortcut.Save();
      Check(OwnLink(link,exe,args),"请检查当前账户能否创建快捷方式。");
    }
    static bool OwnLink(string link,string exe,string args) {
      if(!File.Exists(link)) return false;
      dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
      dynamic existing=shell.CreateShortcut(link);
      return Installation.SameFile(existing.TargetPath,exe) && existing.Arguments==args;
    }
    internal bool Installed {get{return File.Exists(receipt);}}
    bool SupportsUpdate(InstallRecord record) {
      var dir=SafePath(home,record.service);
      var info=FileVersionInfo.GetVersionInfo(SafePath(dir,ProgramName(record)));
      Version current;
      var target=Assembly.GetExecutingAssembly().GetName().Version;
      if(info.ProductName!=(Legacy(record)?"Codeex":"Pilot") || !Version.TryParse(info.FileVersion,out current) ||
          current>target || (current==target && !Legacy(record))) return false;
      if(record.package==null) {
        // Local source installations have no packaged CLI or plugin in this
        // directory. Leave their separately installed bridge and plugin intact.
        return current>=new Version(1,6,0,0) && File.Exists(SafePath(dir,"desktop/host.mjs")) &&
          File.Exists(SafePath(dir,"node.path")) && !File.Exists(SafePath(dir,"Codeex.Bridge.exe"));
      }
      var tag=Regex.Match(record.package,@"\A(?:Codeex|Pilot)-Windows-v([0-9]+\.[0-9]+)\z");
      return tag.Success && new Version(tag.Groups[1].Value+".0.0")==current;
    }
    internal bool CanUpdate {
      get {try{return Installed && SupportsUpdate(Record());}catch{return false;}}
    }
    internal bool CanRemove {
      get {try{return Installed && Record().package==Format;}catch{return false;}}
    }
    internal bool HasOverride {
      get {return !String.IsNullOrEmpty(getCli()) || (!test && !String.IsNullOrEmpty(Environment.GetEnvironmentVariable(CliKey,EnvironmentVariableTarget.Machine)));}
    }
    internal bool HasDesktop {get{return original!=null;}}
    InstallRecord Record() {
      Plain(home);Plain(receipt);
      var record=json.Deserialize<InstallRecord>(File.ReadAllText(receipt));
      Check(Regex.IsMatch(record.service??"",@"\Aservice-\d{8}-\d{6}-\d{3}\z"),"本机已有其他版本，已保留原安装。");
      var dir=Path.Combine(home,record.service);
      Plain(dir);
      var exe=SafePath(dir,ProgramName(record));
      Check(File.Exists(exe) && String.Equals(record.sha256,Digest(exe),StringComparison.OrdinalIgnoreCase),"本机程序校验失败，已保留现有文件。");
      return record;
    }
    internal void Start(bool background) {
      var record=Record();
      var dir=Path.Combine(home,record.service);
      using(var process=Process.Start(new ProcessStartInfo(SafePath(dir,ProgramName(record)),background?"--background":"--pair"){
        UseShellExecute=false,WorkingDirectory=dir
      })) {}
    }
    internal void Install(bool steering,bool auto) {
      Check(HasDesktop,"请先安装并登录 Windows 版 Codex。首次使用需要正常打开一次。");
      Check(!Installed && !File.Exists(menu) && (!auto || !File.Exists(startup)),"已有 Pilot 或同名快捷方式，已保留原安装。");
      Check(!steering || !HasOverride,"当前账户已有 CODEX_CLI_PATH。取消勾选实时追加后可以继续。");
      Plain(home);
      Directory.CreateDirectory(home);
      var record=new InstallRecord{service="service-"+DateTime.Now.ToString("yyyyMMdd-HHmmss-fff"),package=Format,steering=steering,auto=auto};
      var dir=Path.Combine(home,record.service);
      var exe=Path.Combine(dir,"Pilot.exe");
      var bridge=Path.Combine(dir,"Pilot.Bridge.exe");
      var undo=new Stack<Action>();
      Check(!Directory.Exists(dir),"请稍后重试。");
      try {
        progress("正在展开并校验 Windows 组件…");
        undo.Push(()=>RemoveFiles(dir));
        Extract(dir);
        var node=Node(dir);
        record.sha256=Digest(exe);
        var originalVersion=Run(original,"--version",dir,home);
        Check(Regex.IsMatch(originalVersion,@"\Acodex-cli [\w.-]+\z"),"无法验证本机 Codex，请先更新并打开一次。");
        foreach(var pair in new Dictionary<string,string>{{"node.path",node},{"original-cli.txt",original}}) {
          string p=Path.Combine(dir,pair.Key);
          File.WriteAllText(p,pair.Value,new UTF8Encoding(false));
          undo.Push(()=>File.Delete(p));
        }
        if(steering) Check(Run(bridge,"--version",dir,home)==originalVersion,"无法连接原版 Codex。请取消实时追加后重试。");
        progress("正在设置本机连接，保留已有配对…");
        PrivateFolder(Path.Combine(home,"data"));
        var init=Run(node,"desktop/host.mjs init",dir,home);
        Check(init=="initialized"||init=="preserved","未能初始化独立配对。请保留原数据。");
        progress("正在向 Codex 注册本地插件并确认已启用…");
        Plugin(dir,"add");
        undo.Push(()=>Plugin(dir,"remove"));
        MakeLink(menu,exe,"");
        undo.Push(()=>File.Delete(menu));
        if(auto) {MakeLink(startup,exe,"--background");undo.Push(()=>File.Delete(startup));}
        if(steering) {
          Check(!HasOverride,"安装期间 Codex 设置发生变化，请重试。");
          setCli(bridge);
          undo.Push(()=>{if(getCli()==bridge)setCli(null);});
          Check(getCli()==bridge,"实时追加设置未生效。");
        }
        using(var stream=new StreamWriter(new FileStream(receipt,FileMode.CreateNew),new UTF8Encoding(false)))
          stream.Write(json.Serialize(record));
      } catch {
        bool error=false;
        while(undo.Count>0) try{undo.Pop()();} catch{error=true;}
        if(error) throw new SetupError("安装未完成，部分设置未能自动还原。请检查 Codex 本地插件和开始菜单。");
        throw;
      }
    }
    static void RequireStopped(string dir) {
      foreach(var name in new[]{"Pilot","Pilot.Bridge","Codeex","Codeex.Bridge","node"}) foreach(var p in Process.GetProcessesByName(name)) using(p) {
        try {
          if(!p.HasExited && p.MainModule.FileName.StartsWith(dir+@"\",StringComparison.OrdinalIgnoreCase))
            throw new SetupError("请先结束任务，从托盘退出 Pilot 服务，并完全退出 Codex 后重试。");
        } catch(InvalidOperationException) {} catch(System.ComponentModel.Win32Exception) {}
      }
    }
    // Only a manual, confirmed update may migrate the legacy external bridge.
    static bool LegacyBridge(string path) {
      return !String.IsNullOrEmpty(path) && Path.IsPathRooted(path) && !path.StartsWith(@"\\") &&
        String.Equals(Path.GetFileName(path),"AIHubCodex.exe",StringComparison.OrdinalIgnoreCase) &&
        File.Exists(path) && FileVersionInfo.GetVersionInfo(path).ProductName=="Codeex Local Session Bridge";
    }
    internal bool CanLink {
      get {return Installed && !Record().steering && (!HasOverride || LegacyBridge(getCli()));}
    }
    internal bool CanRepair {
      get {
        if(!Installed) return false;
        try {
          var r=Record();
          if(r.package!=Format) return false;
          var dir=SafePath(home,r.service);
          return CanLink || new[]{"modules.bin","Pilot.Bridge.exe","Pilot.exe"}.Any(name =>
            files.ContainsKey(name) && Digest(SafePath(dir,name))!=files[name]);
        } catch {return false;}
      }
    }
    internal void Update() { ReplaceService(false,false); }
    internal void ManualUpdate(bool link) { ReplaceService(true,link); }
    void ReplaceService(bool manual, bool link) {
      var r=Record();
      Check((SupportsUpdate(r) || (manual && CanRepair)) && HasDesktop,"请先安装 Windows 版 Codex，并确认安装包版本。");
      var before=getCli();
      if(link) {
        Check(CanLink && getCli()==before,"当前转发设置已变化，请重新打开安装程序。");
        r.steering=true;
        if(!String.IsNullOrEmpty(before)) {
          r.previousBridge=before;
          r.previousBridgeHash=Digest(before);
        }
      }
      string dir=SafePath(home,r.service);
      bool migrate=Legacy(r);
      bool refresh=migrate && r.package!=null;
      string oldExe=SafePath(dir,ProgramName(r));
      bool oldMenu=migrate && OwnLink(LegacyLink(menu),oldExe,"");
      bool oldAuto=migrate && OwnLink(LegacyLink(startup),oldExe,"--background");
      if(migrate) {
        r.auto=oldAuto;
        Check(!File.Exists(menu) && (!oldAuto || !File.Exists(startup)),"已有同名 Pilot 快捷方式，已保留原安装。");
      }
      bool switchBridge=link || (migrate && r.steering);
      if(switchBridge && !link)
        Check(String.Equals(before,SafePath(dir,"Codeex.Bridge.exe"),StringComparison.OrdinalIgnoreCase),
          "当前 Codex 转发器已更改，已保留原设置。");
      RequireStopped(dir);
      string id=Guid.NewGuid().ToString("N");
      string stage=SafePath(home,"stage-"+id), old=SafePath(home,"backup-"+id);
      string next=SafePath(home,"receipt-"+id+".tmp");
      progress("正在校验新版程序，保留原有设备和配对…");
      try {
        Extract(stage);
        var cliVersion=Run(original,"--version",stage,home);
        Check(Regex.IsMatch(cliVersion,@"\Acodex-cli [\w.-]+\z"),"未找到可用的 Codex。");
        File.WriteAllText(SafePath(stage,"node.path"),Node(dir),new UTF8Encoding(false));
        File.WriteAllText(SafePath(stage,"original-cli.txt"),original,new UTF8Encoding(false));
        if(r.steering)
          Check(Run(SafePath(stage,"Pilot.Bridge.exe"),"--version",stage,home)==cliVersion,"无法验证新版 Codex 转发器。");
        r.sha256=Digest(SafePath(stage,"Pilot.exe"));
        r.package=Format;
        using(var stream=new StreamWriter(new FileStream(next,FileMode.CreateNew),new UTF8Encoding(false)))
          stream.Write(json.Serialize(r));
        RequireStopped(dir);
        Check(Record().service==r.service,"检测到安装状态变化，请重新打开安装程序。");
        Directory.Move(dir,old);
        try {
          Directory.Move(stage,dir);
          string bridge=Path.Combine(dir,"Pilot.Bridge.exe");
          string exe=Path.Combine(dir,"Pilot.exe");
          var undo=new Stack<Action>();
          try {
            if(migrate) {
              MakeLink(menu,exe,"");
              undo.Push(()=>File.Delete(menu));
              if(oldAuto) {
                MakeLink(startup,exe,"--background");
                undo.Push(()=>File.Delete(startup));
              }
              // Move only shortcuts verified against the old receipt. Their
              // backups stay with the previous version until manual cleanup.
              foreach(var path in new[]{oldMenu?LegacyLink(menu):null,oldAuto?LegacyLink(startup):null}) {
                if(path==null) continue;
                var saved=SafePath(old,path==LegacyLink(menu)?"old-menu.lnk":"old-startup.lnk");
                File.Move(path,saved);
                undo.Push(()=>File.Move(saved,path));
              }
            }
            if(switchBridge) {
              Check(getCli()==before,"当前转发设置已变化。");
              setCli(bridge);
              Check(getCli()==bridge,"桌面转发设置未生效。");
            }
            if(refresh) Plugin(dir,"refresh");
            File.Replace(next,receipt,null);
          } catch {
            try {
              if(switchBridge && getCli()==bridge) setCli(before);
            } finally {
              while(undo.Count>0) try {undo.Pop()();} catch(IOException) {}
              Directory.Move(dir,stage);
            }
            throw;
          }
        } catch { Directory.Move(old,dir); throw; }
      } finally {
        if(File.Exists(next)) File.Delete(next);
        if(Directory.Exists(stage)) {
          foreach(var file in new[]{"node.path","original-cli.txt"}) File.Delete(SafePath(stage,file));
          RemoveFiles(stage);
        }
      }
    }
    internal int ApplyFromTray(int pid) {
      string path=Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
      if(!String.Equals(path,Path.Combine(home,@"data\windows-updates"),StringComparison.OrdinalIgnoreCase)) return 2;
      var record=Record();
      var tray=Path.Combine(home,record.service,ProgramName(record));
      try {
        using(var parent=Process.GetProcessById(pid)) {
          if(!parent.HasExited && !Installation.SameFile(parent.MainModule.FileName,tray)) return 2;
          if(!parent.WaitForExit(30000)) return 2;
        }
      } catch(ArgumentException) {} catch(InvalidOperationException) {}
      string failed=Path.Combine(path,"failed");
      try {
        if(!CanUpdate) throw new SetupError("版本不匹配");
        Update();
        if(File.Exists(failed)) File.Delete(failed);
        return 0;
      } catch {
        File.WriteAllText(failed,"");
        return 1;
      } finally { Start(true); }
    }
    internal void Remove() {
      var r=Record();
      Check(r.package==Format,"仅可移除本安装程序安装的版本。");
      var dir=Path.Combine(home,r.service);
      var bridge=Path.Combine(dir,"Pilot.Bridge.exe");
      var exe=Path.Combine(dir,"Pilot.exe");
      foreach(var pair in files) {
        var file=SafePath(dir,pair.Key);
        Check(File.Exists(file) && Digest(file)==pair.Value,"已安装的文件有变化，请使用安装该版本的原程序操作。");
      }
      RequireStopped(dir);
      progress("正在移除本地插件并还原启动设置…");
      Plugin(dir,"remove");
      if(r.steering && getCli()==bridge) {
        bool restore=LegacyBridge(r.previousBridge) && Digest(r.previousBridge)==r.previousBridgeHash;
        setCli(restore?r.previousBridge:null);
      }
      if(OwnLink(menu,exe,"")) File.Delete(menu);
      if(r.auto && OwnLink(startup,exe,"--background")) File.Delete(startup);
      foreach(var f in new[]{"node.path","original-cli.txt"}) File.Delete(SafePath(dir,f));
      File.Delete(receipt);
      RemoveFiles(dir);
    }
    internal void DeepSeek(bool restore) {
      var dir=Path.Combine(Path.GetTempPath(),"Codeex-DSH-"+Guid.NewGuid().ToString("N"));
      progress(restore?"正在核对备份和现有文件…":"正在核对 DeepSeek 手机插件版本和本机修改…");
      try {
        Extract(dir);
        Check(Run(Node(dir),Tool+(restore?"restore":"install"),dir,dir)=="ok","DeepSeek 插件未确认完成。");
      } finally {RemoveFiles(dir);}
    }
  }
}
