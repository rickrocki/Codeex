// Shared by the tray process, installer and diagnostics. Windows may redirect
// LocalAppData for a packaged parent while Explorer stores the final path.
using System;
using System.ComponentModel;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using Microsoft.Win32.SafeHandles;

namespace Codeex {
  public static class Installation {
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
