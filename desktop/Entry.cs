// Fixed entry points for Explorer and CODEX_CLI_PATH. These are installed
// once per protocol, never overwritten while a Codex process may use them.
using System;
using System.IO;
using System.Reflection;
using Codeex;
#if BRIDGE_ENTRY
[assembly: AssemblyProduct("Pilot Local Session Bridge")]
#else
[assembly: AssemblyProduct("Pilot")]
#endif
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Entry {
  [STAThread]
  public static int Main(string[] args) {
    try {
      var core=Path.GetDirectoryName(Installation.PhysicalFile(Assembly.GetExecutingAssembly().Location));
      if (Path.GetFileName(core)!=Layout.Core) return 2;
      var home=Directory.GetParent(core).FullName;
      var record=Layout.Read(home);
      if (record.protocol!=Layout.Protocol) return 2;
#if BRIDGE_ENTRY
      if (!record.steering) return 2;
      string dir=Layout.DirectoryOf(home,record.service);
      // Keep the old implementation and its stdio handles until Codex closes
      // them itself. No detached copy, extra app-server or second writer.
      using (var lease=File.OpenRead(Layout.Plain(Path.Combine(dir,"inventory.json")))) {
        if (Layout.Hash(lease)!=record.inventory) return 2;
        var path=Layout.Verified(home,record,"Pilot.Bridge.exe");
        using (var file=File.OpenRead(path)) {
          if (Layout.Hash(file)!=record.bridgeHash) return 2;
          return (int)Assembly.LoadFile(path).EntryPoint.Invoke(null,new object[]{args});
        }
      }
#else
      var agent=Layout.Verified(home,record,"Pilot.Updater.exe");
      using(Layout.Launch(agent,args.Length==1 && args[0]=="--background" ? "--login" : "--open")) {}
      return 0;
#endif
    } catch { return 1; }
  }
}
