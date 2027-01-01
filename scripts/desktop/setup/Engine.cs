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
  internal class Engine {
    const string CliKey="CODEX_CLI_PATH";
    const string Tool=@"scripts\desktop\setup\integrate.cjs ";
    const string Format="Pilot-Windows-v3.12";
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
          new[]{"--apply-update","--apply-live","--manual-live"}.Contains(Environment.GetCommandLineArgs().Skip(1).FirstOrDefault())) {
        Plain(source.FullName);
        Plain(source.Parent.FullName);
        home=source.Parent.Parent.FullName;
      }
      startup=Path.Combine(test?Path.Combine(sandbox,"Startup"):Environment.GetFolderPath(Environment.SpecialFolder.Startup),"Pilot.lnk");
      menu=Path.Combine(test?Path.Combine(sandbox,"Menu"):Environment.GetFolderPath(Environment.SpecialFolder.Programs),"Pilot.lnk");
      // Explorer and a packaged Codex parent can see different LocalAppData
      // roots. Prefer the install selected by the existing Pilot shortcut.
      if (String.Equals(home,Path.Combine(local,"Codeex"),StringComparison.OrdinalIgnoreCase)) {
        var redirected=Path.Combine(local,@"Packages\OpenAI.Codex_2p2nqsd0c76g0\LocalCache\Local\Codeex");
        if (File.Exists(Path.Combine(redirected,"installed.json")) &&
            IsShortcutHome(redirected) && !IsShortcutHome(home)) home=redirected;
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
    bool IsShortcutHome(string root) {
      try {
        var existing=Layout.Read(root);
        string entry=existing.protocol>0 ? Layout.Core+"/Pilot.Start.exe" : existing.service+"/"+ProgramName(existing);
        string target=SafePath(root,entry);
        return OwnLink(Legacy(existing)?LegacyLink(menu):menu,target,"") ||
               OwnLink(Legacy(existing)?LegacyLink(startup):startup,target,"--background");
      } catch {return false;}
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
          case 31: throw new SetupError("请先安装并打开一次 DeepSeek Harness 桌面版，然后退出再试。");
          case 32: throw new SetupError("DeepSeek 插件或配置与预期不一致。请先核对版本和本机修改。");
          case 33: throw new SetupError("已安装 Pilot 的 DeepSeek 配套。");
          case 34: throw new SetupError("DeepSeek 恢复未完成。请保留 .dsh 下 backups 里的 pilot-harness 备份。");
          case 35: throw new SetupError("未找到本安装程序生成的 DeepSeek 备份。");
          default: throw new SetupError("组件检查未完成。请核对安装目录和磁盘权限，再重新运行安装程序。");
        }
      }
    }
    static string Node(string dir) { return Path.Combine(dir,@"runtime\node.exe"); }
    void Plugin(string dir,string action,string market) {
      if (market==null) return;
      Check(market==Layout.Core || Regex.IsMatch(market,Layout.ServicePattern),"插件登记路径不正确。");
      Plain(SafePath(home,market+"/codex-plugin"));
      Check(original!=null,"请先打开并登录 Windows 版 Codex，等它完成首次启动后再试。");
      Check(Run(Node(dir),Tool+action+" \""+original+"\" "+market,dir,home)=="ok","本机 Codex 插件操作未完成。");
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
      using(var process=Process.Start(new ProcessStartInfo(SafePath(dir,ProgramName(record)),background?"--background":""){
        UseShellExecute=false,WorkingDirectory=dir
      })) {}
    }
    string Boot(string name) { return SafePath(home,Layout.Core+"/"+name); }
    string NewService() {
      var name="service-"+DateTime.Now.ToString("yyyyMMdd-HHmmss-fff");
      Check(!Directory.Exists(SafePath(home,name)),"安装目录冲突，请稍后重试。");
      return name;
    }
    void PrepareService(InstallRecord r) {
      var dir=SafePath(home,r.service);
      Extract(dir);
      try {
        var cliVersion=Run(original,"--version",dir,home);
        Check(Regex.IsMatch(cliVersion,@"\Acodex-cli [\w.-]+\z"),"无法验证本机 Codex。");
        var table=new Dictionary<string,string>(files);
        foreach(var pair in new Dictionary<string,string>{{"node.path",Node(dir)},{"original-cli.txt",original}}) {
          var file=SafePath(dir,pair.Key);
          File.WriteAllText(file,pair.Value,new UTF8Encoding(false));
          table.Add(pair.Key,Digest(file));
        }
        if(r.steering)
          Check(Run(SafePath(dir,"Pilot.Bridge.exe"),"--version",dir,home)==cliVersion,"无法验证新版 Codex 转发器。");
        r.package=Format;
        r.protocol=Layout.Protocol;
        r.sha256=files["Pilot.exe"];
        r.bridgeHash=files["Pilot.Bridge.exe"];
        r.agentHash=files["Pilot.Updater.exe"];
        var inventory=SafePath(dir,"inventory.json");
        File.WriteAllText(inventory,json.Serialize(table),new UTF8Encoding(false));
        r.inventory=Digest(inventory);
      } catch {
        foreach(var name in new[]{"node.path","original-cli.txt","inventory.json"}) File.Delete(SafePath(dir,name));
        RemoveFiles(dir);
        throw;
      }
    }
    // Install protocol entry points once. They are deliberately not part of
    // the service swap. The plugin registration also needs a durable path.
    void PrepareCore(InstallRecord r,Stack<Action> undo) {
      var dir=SafePath(home,r.service);
      var core=SafePath(home,Layout.Core);
      if(Directory.Exists(core)) {
        Check(!String.IsNullOrEmpty(r.coreHash) && Digest(Boot("core.json"))==r.coreHash,"启动入口已变化，请保留原安装。");
        var table=json.Deserialize<Dictionary<string,string>>(File.ReadAllText(Boot("core.json")));
        foreach(var pair in table) Check(Digest(Boot(pair.Key))==pair.Value,"启动入口校验未通过。");
        return;
      }
      Check(String.IsNullOrEmpty(r.coreHash),"找不到原来的启动入口。");
      PrivateFolder(core);
      undo.Push(()=>{
        foreach(var p in files.Keys.Where(x=>x.StartsWith("codex-plugin/")).Select(x=>Path.GetDirectoryName(Boot(x)))) {
          for(var d=p;d!=home;d=Path.GetDirectoryName(d))
            if(Directory.Exists(d) && !Directory.EnumerateFileSystemEntries(d).Any()) Directory.Delete(d);
        }
      });
      var index=new Dictionary<string,string>();
      foreach(var pair in files.Where(p=>p.Key.StartsWith("entry/")||p.Key.StartsWith("codex-plugin/"))) {
        var rel=pair.Key.StartsWith("entry/")?pair.Key.Substring(6):pair.Key;
        var target=Boot(rel);
        Directory.CreateDirectory(Path.GetDirectoryName(target));
        File.Copy(SafePath(dir,pair.Key),target);
        undo.Push(()=>File.Delete(target));
        Check(Digest(target)==pair.Value,"启动入口校验失败。");
        index.Add(rel,pair.Value);
      }
      foreach(var name in new[]{"Pilot.Start.exe","Pilot.Bridge.exe"}) Check(index.ContainsKey(name),"缺少启动入口。");
      var file=Boot("core.json");
      File.WriteAllText(file,json.Serialize(index),new UTF8Encoding(false));
      undo.Push(()=>File.Delete(file));
      r.coreHash=Digest(file);
    }
    void RemoveCore(InstallRecord r) {
      var index=Boot("core.json");
      if (!File.Exists(index) || Digest(index)!=r.coreHash) return;
      var table=json.Deserialize<Dictionary<string,string>>(File.ReadAllText(index));
      var parents=new HashSet<string>();
      foreach(var pair in table) {
        var target=Boot(pair.Key);
        if(File.Exists(target) && Digest(target)==pair.Value) File.Delete(target);
        for(var p=Path.GetDirectoryName(target);p!=home;p=Path.GetDirectoryName(p)) parents.Add(p);
      }
      File.Delete(index);
      foreach(var p in parents.OrderByDescending(x=>x.Length))
        if(Directory.Exists(p) && !Directory.EnumerateFileSystemEntries(p).Any()) Directory.Delete(p);
    }
    internal void Install(bool steering,bool auto) {
      Check(test,"本地试用包仅更新已有安装，请在原 Windows 账户运行。");
      Check(HasDesktop,"请先安装并登录 Windows 版 Codex。首次使用需要正常打开一次。");
      Check(!Installed && !File.Exists(menu) && (!auto || !File.Exists(startup)),"已有 Pilot 或同名快捷方式，已保留原安装。");
      Check(!steering || !HasOverride,"当前账户已有 CODEX_CLI_PATH。取消勾选实时追加后可以继续。");
      Plain(home);
      Directory.CreateDirectory(home);
      var record=new InstallRecord{service=NewService(),steering=steering,auto=auto,market=Layout.Core};
      var dir=Path.Combine(home,record.service);
      var undo=new Stack<Action>();
      try {
        progress("正在展开并校验 Windows 组件…");
        PrepareService(record);
        undo.Push(()=>Layout.Retire(home,record));
        PrepareCore(record,undo);
        var exe=Boot("Pilot.Start.exe");
        var bridge=Boot("Pilot.Bridge.exe");
        progress("正在设置本机连接，保留已有配对…");
        PrivateFolder(Path.Combine(home,"data"));
        var init=Run(Node(dir),"desktop/host.mjs init",dir,home);
        Check(init=="initialized"||init=="preserved","未能初始化独立配对。请保留原数据。");
        progress("正在向 Codex 注册本地插件并确认已启用…");
        Plugin(dir,"add",record.market);
        undo.Push(()=>Plugin(dir,"remove",record.market));
        MakeLink(menu,exe,"");
        undo.Push(()=>File.Delete(menu));
        if(auto) {MakeLink(startup,exe,"--background");undo.Push(()=>File.Delete(startup));}
        using(var stream=new StreamWriter(new FileStream(receipt,FileMode.CreateNew),new UTF8Encoding(false)))
          stream.Write(json.Serialize(record));
        undo.Push(()=>File.Delete(receipt));
        if(steering) {
          Check(!HasOverride,"安装期间 Codex 设置发生变化，请重试。");
          setCli(bridge);
          undo.Push(()=>{if(getCli()==bridge)setCli(null);});
          Check(getCli()==bridge && Run(bridge,"--version",dir,home)==Run(original,"--version",dir,home),
            "实时追加设置未生效。");
        }
      } catch {
        bool error=false;
        while(undo.Count>0) try{undo.Pop()();} catch{error=true;}
        if(error) throw new SetupError("安装未完成，部分设置未能自动还原。请检查 Codex 本地插件和开始菜单。");
        throw;
      }
    }
    static bool ServiceBusy(string dir,bool includeBridge) {
      foreach(var name in new[]{"Pilot","Pilot.Bridge","Pilot.Updater","Codeex","Codeex.Bridge","node"}) {
        if(!includeBridge && (name.EndsWith(".Bridge") || name=="Pilot.Updater")) continue;
        foreach(var p in Process.GetProcessesByName(name)) using(p) {
          try {
            if(!p.HasExited && p.MainModule.FileName.StartsWith(dir+@"\",StringComparison.OrdinalIgnoreCase)) return true;
          } catch(InvalidOperationException) {} catch(System.ComponentModel.Win32Exception) {}
        }
      }
      return false;
    }
    static void RequireStopped(string dir,bool includeBridge=true) {
      var limit=DateTime.UtcNow.AddSeconds(8);
      while(ServiceBusy(dir,includeBridge)) {
        if(DateTime.UtcNow>limit) throw new SetupError(includeBridge ?
          "请先退出 Pilot 和 Codex 再卸载。" : "请先退出旧版托盘服务。Codex 可以保持运行。");
        Thread.Sleep(200);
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
          return files.Keys.Where(name=>name=="modules.bin" || name=="Pilot.Bridge.exe" ||
              name=="Pilot.exe" || name.StartsWith("workbench/") || name.EndsWith(".dll"))
            .Any(name=>!File.Exists(SafePath(dir,name)) || Digest(SafePath(dir,name))!=files[name]);
        } catch {return false;}
      }
    }
    internal void Update() { ReplaceService(false,false,null); }
    internal void ManualUpdate(bool link) { ReplaceService(true,link,null); }

    // Stage the payload before yielding the old tray. The receipt and the old
    // directory remain valid throughout extraction, shutdown and the trial.
    sealed class Deferred : Exception {}
    static void YieldTray(Process parent,bool manual) {
      string name=Layout.Signal(parent.Id);
      using(var later=EventWaitHandle.OpenExisting(name+".Later"))
      using(var request=EventWaitHandle.OpenExisting(name+(manual?".Manual":".Auto"))) {
        later.Reset();
        request.Set();
        var until=DateTime.UtcNow.AddSeconds(35);
        while(!parent.WaitForExit(150)) {
          if(later.WaitOne(0)) throw new Deferred();
          if(DateTime.UtcNow>until) { request.Reset(); throw new Deferred(); }
        }
      }
    }
    void WaitForCandidate(Process candidate,string dir,bool needShared) {
      var end=DateTime.UtcNow.AddSeconds(40);
      while(!candidate.WaitForExit(200) && DateTime.UtcNow<end) {
        try {
          var state=Health.Probe(home,dir);
          if(state.ready && state.trial && state.protocol==Layout.Protocol && (!needShared || state.shared)) return;
        } catch (Exception e) {
          if(!(e is IOException || e is System.Net.WebException || e is ArgumentException ||
               e is InvalidOperationException || e is UnauthorizedAccessException)) throw;
        }
      }
      throw new SetupError("新版服务启动检查失败，已保留原版。");
    }
    void ChangeLink(string link,string old,string args,Stack<Action> undo) {
      var target=Boot("Pilot.Start.exe");
      string source=OwnLink(link,old,args)?link:LegacyLink(link);
      if(OwnLink(source,old,args)) {
        var saved=SafePath(home,"link-"+Guid.NewGuid().ToString("N")+".lnk");
        File.Move(source,saved);
        undo.Push(()=>File.Move(saved,source));
      }
      MakeLink(link,target,args);
      undo.Push(()=>File.Delete(link));
    }
    void MigratePlugin(InstallRecord old,string dir,Stack<Action> undo) {
      // An existing Codeex marketplace is rooted in the original service
      // directory. Keep that registered path and refresh only its plugin.
      var market=SafePath(home,old.service+"/codex-plugin");
      var backup=SafePath(home,old.service+"/plugin-"+Guid.NewGuid().ToString("N"));
      Check(Directory.Exists(market),"原版插件目录缺失。");
      Directory.Move(market,backup);
      undo.Push(()=>{
        if(Directory.Exists(market)) Directory.Move(market,backup+"-unused");
        Directory.Move(backup,market);
        Plugin(SafePath(home,old.service),"refresh",old.service);
      });
      foreach(var pair in files.Where(x=>x.Key.StartsWith("codex-plugin/"))) {
        var file=SafePath(home,old.service+"/"+pair.Key);
        Directory.CreateDirectory(Path.GetDirectoryName(file));
        File.Copy(SafePath(dir,pair.Key),file);
        Check(Digest(file)==pair.Value,"插件校验失败。");
      }
      Plugin(dir,"refresh",old.service);
    }
    void ReplaceService(bool manual,bool link,Process parent) {
      var old=Record();
      Check((SupportsUpdate(old) || (manual && CanRepair)) && HasDesktop,"请核对安装包版本和本机 Codex。");
      var before=getCli();
      bool migration=old.protocol==0;
      if(!migration && old.protocol!=Layout.Protocol) throw new SetupError("桌面通信版本不兼容，已保留原版。");
      var oldDir=SafePath(home,old.service);
      var oldExe=SafePath(oldDir,ProgramName(old));
      var r=json.Deserialize<InstallRecord>(json.Serialize(old));
      r.service=NewService();
      if(migration) {
        r.market=old.package==null ? null : old.service;
        r.auto=OwnLink(Legacy(old)?LegacyLink(startup):startup,oldExe,"--background");
      }
      if(link) {
        Check(CanLink && getCli()==before,"当前转发设置已变化，请重新打开安装程序。");
        r.steering=true;
        if(!String.IsNullOrEmpty(before)) {
          r.previousBridge=before;
          r.previousBridgeHash=Digest(before);
        }
      } else if(old.steering) {
        string expected=migration?SafePath(oldDir,Legacy(old)?"Codeex.Bridge.exe":"Pilot.Bridge.exe"):Boot("Pilot.Bridge.exe");
        Check(Installation.SameFile(expected,before),"当前 Codex 转发器已更改，已保留原设置。");
      }
      if(parent==null) RequireStopped(oldDir,false);
      var dir=SafePath(home,r.service);
      var next=SafePath(home,"receipt-"+Guid.NewGuid().ToString("N")+".tmp");
      var previous=SafePath(home,"previous.json");
      var undo=new Stack<Action>();
      bool prepared=false, committed=false;
      Process candidate=null;
      try {
        progress("正在准备新版，当前的 Codex 会话可以继续使用…");
        PrepareService(r);
        prepared=true;
        PrepareCore(r,undo);
        using(var stream=new StreamWriter(new FileStream(next,FileMode.CreateNew),new UTF8Encoding(false)))
          stream.Write(json.Serialize(r));
        bool needShared=false;
        if(parent!=null) {
          if(!Layout.Owns(parent,oldExe)) throw new Deferred();
          var state=Health.Probe(home,oldDir);
          if(!state.ready || !state.idle || state.trial || state.protocol!=Layout.Protocol) throw new Deferred();
          needShared=state.shared;
          YieldTray(parent,manual);
        }
        RequireStopped(oldDir,false);
        Check(Record().service==old.service && getCli()==before,"检测到安装状态变化，已停止切换。");
        // The trial must open the old profile. Never run "init" or migrate
        // credentials to a service directory during an in-place upgrade.
        var relay=SafePath(home,"data/relay.json");
        var credentials=SafePath(home,"data/relay-device-credentials.json");
        Check(File.Exists(relay),"找不到原有连接配置，已停止更新并保留原版。");
        var identityBefore=Digest(relay);
        var devicesBefore=File.Exists(credentials)?Digest(credentials):null;
        progress("正在检查新版服务和本机连接…");
        candidate=Layout.Launch(SafePath(dir,"Pilot.exe"),"--background --trial"+(r.steering?" --steering":""));
        WaitForCandidate(candidate,dir,needShared);
        Check(identityBefore==Digest(relay) && (devicesBefore==null ||
          (File.Exists(credentials) && devicesBefore==Digest(credentials))),
          "检测到连接配置或设备记录变动，未切换到新版。请确认旧版已完全退出后再试。");
        if (migration) {
          ChangeLink(menu,oldExe,"",undo);
          if(r.auto) ChangeLink(startup,oldExe,"--background",undo);
          if (Legacy(old) && old.package!=null) MigratePlugin(old,dir,undo);
        }
        if(link || (migration && r.steering)) {
          string bridge=Boot("Pilot.Bridge.exe");
          Check(getCli()==before,"当前转发设置已变化。");
          setCli(bridge);
          undo.Push(()=>{if(getCli()==bridge)setCli(before);});
          Check(getCli()==bridge,"桌面转发设置未生效。");
        }
        if(File.Exists(previous)) {
          var expired=Layout.Read(home,"previous.json");
          if(expired.inventory!=null && expired.service!=old.service) {
            var marker=SafePath(home,"retired-"+expired.service+".json");
            if(!File.Exists(marker)) File.Copy(previous,marker);
          }
        }
        Check(!candidate.HasExited && Record().service==old.service,"新版服务未能保持运行。");
        File.Replace(next,receipt,previous);
        committed=true;
      } finally {
        if(!committed) {
          if(candidate!=null && !candidate.HasExited) {
            using(var stop=Layout.Launch(SafePath(dir,"Pilot.exe"),"--shutdown")) stop.WaitForExit(5000);
            candidate.WaitForExit(12000);
          }
          while(undo.Count>0) try {undo.Pop()();} catch {}
          if(prepared) try {Layout.Retire(home,r);} catch {}
        }
        if(candidate!=null) candidate.Dispose();
        if(File.Exists(next)) File.Delete(next);
      }
    }

    internal int ApplyFromTray(int pid,bool live,bool manual) {
      string path=Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
      if(!String.Equals(path,Path.Combine(home,@"data\windows-updates"),StringComparison.OrdinalIgnoreCase)) return 2;
      var old=Record();
      var tray=Path.Combine(home,old.service,ProgramName(old));
      Process parent=null;
      try {
        try {parent=Process.GetProcessById(pid);} catch(ArgumentException) {}
        if(live && (parent==null || !Layout.Owns(parent,tray))) return 2;
        if(!live && parent!=null && !parent.HasExited &&
            (!Layout.Owns(parent,tray) || !parent.WaitForExit(30000))) return 2;
        var failed=Path.Combine(path,"failed");
        try {
          if(!CanUpdate) throw new SetupError("版本不匹配");
          ReplaceService(manual,false,live?parent:null);
          if(File.Exists(failed)) File.Delete(failed);
          return 0;
        } catch(Deferred) { return 3; }
        catch {
          File.WriteAllText(failed,Assembly.GetExecutingAssembly().GetName().Version.ToString(2));
          return 1;
        } finally {
          if((parent==null || parent.HasExited) && Layout.Current(home,Path.GetDirectoryName(tray))) Start(true);
        }
      } finally { if(parent!=null)parent.Dispose(); }
    }
    internal void Remove() {
      var r=Record();
      Check(r.package==Format,"仅可移除本安装程序安装的版本。");
      var dir=Path.Combine(home,r.service);
      var bridge=Boot("Pilot.Bridge.exe");
      var exe=Boot("Pilot.Start.exe");
      foreach(var pair in files) {
        var file=SafePath(dir,pair.Key);
        Check(File.Exists(file) && Digest(file)==pair.Value,"已安装的文件有变化，请使用安装该版本的原程序操作。");
      }
      RequireStopped(dir);
      RequireStopped(SafePath(home,Layout.Core));
      progress("正在移除本地插件并还原启动设置…");
      Plugin(dir,"remove",r.market);
      if(r.steering && getCli()==bridge) {
        bool restore=LegacyBridge(r.previousBridge) && Digest(r.previousBridge)==r.previousBridgeHash;
        setCli(restore?r.previousBridge:null);
      }
      if(OwnLink(menu,exe,"")) File.Delete(menu);
      if(r.auto && OwnLink(startup,exe,"--background")) File.Delete(startup);
      var previous=SafePath(home,"previous.json");
      if(File.Exists(previous)) {
        var older=Layout.Read(home,"previous.json");
        if(older.inventory!=null) Layout.Retire(home,older);
        File.Delete(previous);
      }
      Layout.Collect(home);
      RemoveCore(r);
      File.Delete(receipt);
      Layout.Retire(home,r);
    }
    internal void DeepSeek(bool restore) {
      var dir=Path.Combine(Path.GetTempPath(),"Codeex-DSH-"+Guid.NewGuid().ToString("N"));
      progress(restore?"正在核对备份和现有文件…":"正在核对 DeepSeek 桌面配置…");
      try {
        Extract(dir);
        Check(Run(Node(dir),Tool+(restore?"restore":"install"),dir,dir)=="ok","DeepSeek 插件未确认完成。");
      } finally {RemoveFiles(dir);}
    }
  }
}
