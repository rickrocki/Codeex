// Build with IslandPipe.cs and /define:ISLAND_PIPE_TEST in a disposable
// directory. Run once as topbar.exe and once with a different executable name.
#if !ISLAND_PIPE_TEST
#error Only use the isolated test pipe
#endif
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;

namespace Codeex {
  static class TestIslandPipe {
    static void Check(bool pass, string description) {
      if (!pass) throw new Exception(description);
    }

    static void Exercise(bool accepted, string name) {
      const string id = "pilot-123";
      const string label = "桌面 · \"Codex\"\n测试";
      using (var server = new NamedPipeServerStream(IslandPipe.TestName, PipeDirection.InOut, 1,
          PipeTransmissionMode.Byte, PipeOptions.Asynchronous)) {
        var incoming = Task.Run(() => {
          server.WaitForConnection();
          using (var buffer = new MemoryStream()) {
            server.CopyTo(buffer);
            return buffer.ToArray();
          }
        });
        bool success = name == null ? IslandPipe.Present() : IslandPipe.Send(name, id, label);
        Check(success == accepted, "server identity");
        Check(incoming.Wait(2000), "server completion");
        var raw = incoming.Result;
        if (name == null || !accepted) {
          Check(raw.Length == 0, "unexpected payload");
          return;
        }
        string line = new UTF8Encoding(false,true).GetString(raw);
        Check(line[0]=='{' && line.IndexOf('\n')==line.Length-1 && line.EndsWith("}\n"), "single line UTF-8");
        var fields = new JavaScriptSerializer().Deserialize<Dictionary<string,string>>(line);
        Check(fields.Count == 3 && fields["hook_event_name"] == name &&
          fields["session_id"] == id && fields["cwd"] == label, "wire data");
      }
    }

    static void Main() {
      bool expected = string.Equals(Path.GetFileName(typeof(TestIslandPipe).Assembly.Location),
        "topbar.exe", StringComparison.OrdinalIgnoreCase);
      Exercise(expected,null);
      foreach (string name in new[]{"UserPromptSubmit","Stop","SessionEnd"}) Exercise(expected,name);
      using (var server = new NamedPipeServerStream(IslandPipe.TestName, PipeDirection.InOut, 1,
          PipeTransmissionMode.Byte, PipeOptions.Asynchronous)) {
        var probe = server.BeginWaitForConnection(null,null);
        foreach (string blocked in new[]{"PermissionRequest","PreToolUse","PostToolUse","stop",null})
          Check(!IslandPipe.Send(blocked,"session","label"), "event rejected");
        Check(!IslandPipe.Send("Stop","","label") && !IslandPipe.Send("Stop","s",new string('x',257)), "bounded input");
        Check(!probe.AsyncWaitHandle.WaitOne(50), "invalid events must not even open the pipe");
      }
      var timer = Stopwatch.StartNew();
      Check(!IslandPipe.Present() && !IslandPipe.Send("Stop","session","test"), "missing server");
      Check(timer.ElapsedMilliseconds<1000, "bounded timeout");
      Console.WriteLine("Isolated pipe passed. Server accepted={0}, offline duration={1} ms",expected,timer.ElapsedMilliseconds);
    }
  }
}
