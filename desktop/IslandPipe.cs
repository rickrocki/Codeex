using System;
using System.IO;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using System.Web.Script.Serialization;
using Microsoft.Win32.SafeHandles;

namespace Codeex {
  // WinRust Topbar v0.9.1. This is a one-way status channel. There is no
  // request for permission, reply reader, command or tool payload.
  internal static class IslandPipe {
    [DllImport("kernel32.dll")]
    static extern uint GetCurrentProcessId();
    [DllImport("kernel32.dll")]
    static extern bool ProcessIdToSessionId(uint pid, out uint session);
    [DllImport("kernel32.dll")]
    static extern bool GetNamedPipeServerProcessId(SafePipeHandle pipe, out uint pid);
    [DllImport("kernel32.dll")]
    static extern IntPtr OpenProcess(uint access, bool inherit, uint pid);
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode)]
    static extern bool QueryFullProcessImageName(IntPtr process, uint flags, StringBuilder name, ref uint size);
    [DllImport("kernel32.dll")]
    static extern bool CloseHandle(IntPtr handle);

    static bool IsTopbar(SafePipeHandle pipe, uint session) {
      uint pid, ownerSession;
      if (!GetNamedPipeServerProcessId(pipe, out pid)) return false;
      const uint QueryLimitedInformation = 0x1000;
      var process = OpenProcess(QueryLimitedInformation, false, pid);
      if (process == IntPtr.Zero) return false;
      try {
        if (!ProcessIdToSessionId(pid, out ownerSession) || ownerSession != session) return false;
        var path = new StringBuilder(1024);
        uint size = (uint)path.Capacity;
        return QueryFullProcessImageName(process, 0, path, ref size) &&
          string.Equals(Path.GetFileName(path.ToString()), "topbar.exe", StringComparison.OrdinalIgnoreCase);
      } finally { CloseHandle(process); }
    }

#if ISLAND_PIPE_TEST
    // Compile the test client with a private endpoint even if a real bar is running.
    internal static readonly string TestName = "pilot-island-test-" + Guid.NewGuid().ToString("N");
#endif
    static bool Exchange(byte[] line) {
      try {
        uint session;
        if (!ProcessIdToSessionId(GetCurrentProcessId(), out session)) return false;
#if ISLAND_PIPE_TEST
        string name = TestName;
#else
        string name = "winrust-topbar-agent-" + session.ToString(System.Globalization.CultureInfo.InvariantCulture);
#endif
        using (var pipe = new NamedPipeClientStream(".", name, PipeDirection.InOut,
            PipeOptions.Asynchronous, TokenImpersonationLevel.Identification)) {
          pipe.Connect(line == null ? 12 : 80);
          if (!IsTopbar(pipe.SafePipeHandle, session)) return false;
          return line == null || pipe.WriteAsync(line, 0, line.Length).Wait(100);
        }
      } catch (Exception) {
        // A stopped, busy or inaccessible bar must never interrupt a turn.
        return false;
      }
    }

    internal static bool Present() { return Exchange(null); }

    internal static bool Send(string eventName, string session, string label) {
      if (eventName != "UserPromptSubmit" && eventName != "Stop" && eventName != "SessionEnd") return false;
      if (string.IsNullOrWhiteSpace(session) || session.Length > 256 || label == null || label.Length > 256) return false;
      try {
        var json = new JavaScriptSerializer().Serialize(new {
          hook_event_name = eventName, session_id = session, cwd = label
        });
        return Exchange(new UTF8Encoding(false, true).GetBytes(json + "\n"));
      } catch (ArgumentException) { return false; }
    }
  }
}
