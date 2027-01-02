// Standalone, non-interactive updater. Runs outside the tray and the Node
// worker. Download and preflight do not require either process to stop.
using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Threading;
using System.Web.Script.Serialization;
[assembly: AssemblyProduct("Pilot")]
[assembly: AssemblyTitle("Pilot 更新服务")]
[assembly: AssemblyVersion("3.14.0.0")]

namespace Codeex {
  internal static class Control {
    internal static readonly string Dir=Path.GetDirectoryName(Installation.PhysicalFile(Assembly.GetExecutingAssembly().Location));
    internal static readonly string Home=Directory.GetParent(Dir).FullName;
  }

  internal static class UpdateAgent {
    static string Home { get { return Control.Home; } }
    static string Dir { get { return Control.Dir; } }
    static bool Enabled { get { return !File.Exists(WindowsUpdate.Disabled); } }

    // A broken tray cannot repair itself. Recover only a previous, matching
    // protocol whose executable hashes are still the ones recorded at install.
    static void Recover() {
      if (!Layout.Current(Home,Dir)) return;
      bool first;
      using(var mutex=new Mutex(true,Layout.SetupLock,out first)) {
        if(!first || !Layout.Current(Home,Dir)) return;
        var old=Layout.Read(Home,"previous.json");
        if (old.protocol!=Layout.Protocol || old.service==Path.GetFileName(Dir)) return;
        var exe=Layout.Verified(Home,old,"Pilot.exe");
        Layout.Verified(Home,old,"Pilot.Bridge.exe");
        Layout.Verified(Home,old,"Pilot.Updater.exe");
        var previous=Path.Combine(Home,"previous.json");
        var marker=Path.Combine(Home,"retired-"+Path.GetFileName(Dir)+".json");
        WindowsUpdate.Prepare();
        File.WriteAllText(WindowsUpdate.Failed,WindowsUpdate.Current.ToString(2));
        File.Replace(previous,Path.Combine(Home,"installed.json"),marker);
        using(Layout.Launch(exe,"--background")) {}
      }
    }
    static void Collect() {
      bool first;
      using(var mutex=new Mutex(true,Layout.SetupLock,out first)) {
        if (first && Layout.Current(Home,Dir)) Layout.Collect(Home);
      }
    }
    static void Watch(Process tray,EventWaitHandle available,EventWaitHandle checkSoon) {
      var next=DateTime.UtcNow.AddSeconds(20);
      WindowsUpdate pending=null;
      bool wasEnabled=Enabled;
      while (!tray.HasExited && Layout.Current(Home,Dir)) {
        var now=DateTime.UtcNow;
        if ((!wasEnabled && Enabled) || checkSoon.WaitOne(0)) next=now;
        wasEnabled=Enabled;
        if (now>=next) {
          next=now.AddHours(6);
          try { Collect(); } catch { /* Leave a busy or modified version alone. */ }
          if (wasEnabled) try {
            var release=WindowsUpdate.Latest();
            var failed=File.Exists(WindowsUpdate.Failed) ? File.ReadAllText(WindowsUpdate.Failed) : "";
            if (release.Version>WindowsUpdate.Current && failed!=release.Version.ToString(2)) {
              release.Download(null);
              pending=release;
            } else pending=null;
          } catch(WindowsUpdate.NetworkError error) {
            next=error.RetryAt.HasValue && error.RetryAt.Value>now ? error.RetryAt.Value : now.AddHours(1);
          } catch { next=now.AddHours(1); }
        }
        if (!Enabled) pending=null;
        if (pending!=null && available.WaitOne(0) && !tray.HasExited && Layout.Current(Home,Dir)) {
          try {
            var state=Health.Probe(Home,Dir);
            if (state.idle && state.ready && !state.trial && state.protocol==Layout.Protocol && Enabled) {
              using(var apply=pending.Apply(tray.Id,false)) {
                apply.WaitForExit();
                if (apply.ExitCode!=3) pending=null;
              }
            }
          } catch { /* Recheck readiness. Never stop the desktop or force a file swap. */ }
          if (pending!=null) { tray.WaitForExit(60000); continue; }
        }
        tray.WaitForExit(5000);
      }
      if (tray.HasExited && tray.ExitCode!=0) Recover();
    }
    public static int Main(string[] args) {
      try {
        if (!Layout.Current(Home,Dir)) return 2;
        var record=Layout.Read(Home);
        if (args.Length==1 && (args[0]=="--login" || args[0]=="--open")) {
          try {
            using(var tray=Layout.Launch(Layout.Verified(Home,record,"Pilot.exe"),args[0]=="--login"?"--background":"")) {
              if (tray.WaitForExit(8000) && tray.ExitCode!=0) Recover();
            }
          } catch { Recover(); }
          return 0;
        }
        int pid;
        if(args.Length!=2 || args[0]!="--watch" || !Int32.TryParse(args[1],out pid) || pid<=0) return 2;
        using(var tray=Process.GetProcessById(pid)) {
          if(!Layout.Owns(tray,Layout.Verified(Home,record,"Pilot.exe"))) return 2;
          bool first;
          using(var guard=new Mutex(true,Layout.Signal(pid)+".Agent",out first))
          using(var available=EventWaitHandle.OpenExisting(Layout.Signal(pid)+".Idle"))
          using(var checkSoon=EventWaitHandle.OpenExisting(Layout.Signal(pid)+".Check")) {
            if (first) Watch(tray,available,checkSoon);
          }
        }
        return 0;
      } catch { return 1; }
    }
  }
}
