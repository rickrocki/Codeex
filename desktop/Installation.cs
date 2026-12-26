// Shared by the tray process, installer and diagnostics. Windows may redirect
// LocalAppData for a packaged parent while Explorer stores the final path.
using System;
using System.ComponentModel;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Win32.SafeHandles;

namespace Codeex {
  public static class Installation {
    const string CodexFamily = "OpenAI.Codex_2p2nqsd0c76g0";
    const int InsufficientBuffer = 122;

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    static extern int GetPackagesByPackageFamily(string family, ref int count, [Out] IntPtr[] names,
        ref int length, IntPtr buffer);

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, ExactSpelling = true)]
    static extern int GetPackagePathByFullName(string fullName, ref int length, StringBuilder path);

    // Ask Windows for this user's registered package. Old WindowsApps folders
    // and the Desktop extraction cache can both outlive an app update.
    static string PackagedCli() {
      int count = 0, length = 0;
      if (GetPackagesByPackageFamily(CodexFamily, ref count, null, ref length, IntPtr.Zero) != InsufficientBuffer)
        return null;
      var names = new IntPtr[count];
      var buffer = Marshal.AllocHGlobal(checked(length * sizeof(char)));
      try {
        if (GetPackagesByPackageFamily(CodexFamily, ref count, names, ref length, buffer) != 0) return null;
        string selected = null;
        Version latest = null;
        for (int i = 0; i < count; i++) {
          var name = Marshal.PtrToStringUni(names[i]);
          var fields = name.Split('_');
          Version version;
          if (fields.Length != 5 || fields[3] != "" || !Version.TryParse(fields[1], out version) ||
              (latest != null && version <= latest)) continue;
          int size = 0;
          if (GetPackagePathByFullName(name, ref size, null) != InsufficientBuffer) continue;
          var folder = new StringBuilder(size);
          if (GetPackagePathByFullName(name, ref size, folder) != 0) continue;
          var root = folder.ToString();
          if (!String.Equals(Path.GetFileName(root), name, StringComparison.OrdinalIgnoreCase) ||
              !String.Equals(Path.GetFileName(Path.GetDirectoryName(root)), "WindowsApps", StringComparison.OrdinalIgnoreCase))
            continue;
          var file = Path.Combine(root, @"app\resources\codex.exe");
          if (File.Exists(file)) { latest = version; selected = file; }
        }
        return selected;
      } finally { Marshal.FreeHGlobal(buffer); }
    }

    internal static string DesktopCli() {
      try {
        string packaged = PackagedCli();
        if (packaged != null) return packaged;
      } catch (EntryPointNotFoundException) { }
      var root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
          @"OpenAI\Codex\bin");
      if (!Directory.Exists(root)) return null;
      return Directory.GetDirectories(root)
          .Where(dir => Regex.IsMatch(Path.GetFileName(dir), @"\A[0-9a-fA-F]{12,64}\z"))
          .Select(dir => Path.Combine(dir, "codex.exe")).Where(File.Exists)
          .OrderByDescending(File.GetLastWriteTimeUtc).FirstOrDefault();
    }

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    static extern uint GetFinalPathNameByHandle(SafeFileHandle handle, StringBuilder path, uint size, uint flags);

    public static string PhysicalFile(string path) {
      using (var stream = File.Open(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) {
        var buffer = new StringBuilder(512);
        for (;;) {
          uint length = GetFinalPathNameByHandle(stream.SafeFileHandle, buffer, (uint)buffer.Capacity, 0);
          if (length == 0) throw new Win32Exception(Marshal.GetLastWin32Error());
          if (length >= buffer.Capacity) {
            buffer.EnsureCapacity(checked((int)length + 1));
            continue;
          }
          string result = buffer.ToString();
          if (result.StartsWith(@"\\?\UNC\", StringComparison.OrdinalIgnoreCase)) return @"\\" + result.Substring(8);
          return result.StartsWith(@"\\?\", StringComparison.Ordinal) ? result.Substring(4) : result;
        }
      }
    }
    public static bool SameFile(string first, string second) {
      if (!File.Exists(first) || !File.Exists(second)) return false;
      return String.Equals(PhysicalFile(first), PhysicalFile(second), StringComparison.OrdinalIgnoreCase);
    }
  }
}
