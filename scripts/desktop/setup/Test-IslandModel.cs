// Compile together with desktop/PilotIsland.cs; use isolated in-memory peers only.
using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
namespace Codeex {
  static class Control {
    internal static string Home=Path.Combine(Path.GetTempPath(),"pilot-island-unit-"+Guid.NewGuid().ToString("N"));
    internal static bool Trial=false;
    internal static byte[] Request(string path,object payload,int pid) {
      return Encoding.UTF8.GetBytes(path.EndsWith("codex") ? "{\"ok\":true,\"tasks\":[{\"running\":true,\"id\":\"private\",\"status\":\"private\"}]}" : "{\"ok\":true,\"tasks\":[]}");
    }
  }
  static class IslandPipe {
    internal static volatile string Last="";
    internal static bool Present() {return true;}
    internal static bool Send(string op,string s,string l) {Last=op+" "+l;return true;}
  }
  class CheckModel {
    static void Check(bool ok) { if(!ok)throw new Exception("Island regression"); }
    static IslandPage Page(params IslandActivity[] tasks) { return new IslandPage{ok=true,tasks=tasks}; }
    static void Main() {
      var state=new IslandModel();
      var active=new IslandActivity{id="secret",running=true,status="untrusted",started=500};
      var pending=new IslandActivity{id="deep",waiting=true,started=10};
      state.Update(Page(active),Page(),1000);
      Check(state.Label=="Pilot · Codex · 正在工作");
      state.Update(Page(active),Page(pending),1100);
      Check(state.Label=="Pilot · DeepSeek · 等待确认  1/2");
      state.Update(null,null,1200);Check(state.Done=="" && state.Label.Contains("等待确认"));
      state.Update(null,null,12000);Check(state.Done=="" && state.Label=="");
      state.Update(Page(active),Page(),13000);
      var end=Page();end.ended=new[]{new IslandActivity{id="secret",status="completed",endedAt=13100}};
      state.Update(end,Page(),13200);Check(state.Done=="Codex" && state.Label=="");
      state.Update(end,Page(),13300);Check(state.Done=="");
      try {
        var display=new PilotIsland();
        display.Pulse(1);Check(IslandPipe.Last=="");
        display.Request(new Dictionary<string,object>{{"enabled",true}});
        display.Pulse(1);
        Check(System.Threading.SpinWait.SpinUntil(()=>IslandPipe.Last=="UserPromptSubmit Pilot · Codex · 正在工作",2500));
        display.Request(new Dictionary<string,object>{{"enabled",false}});
        Check(IslandPipe.Last=="SessionEnd Pilot");
        display.Close();
      } finally {
        string f=Path.Combine(Control.Home,"data","winrust-island.enabled");
        if(File.Exists(f))File.Delete(f);
        if(Directory.Exists(Path.GetDirectoryName(f)))Directory.Delete(Path.GetDirectoryName(f));
        if(Directory.Exists(Control.Home))Directory.Delete(Control.Home);
      }
      Console.WriteLine("Priority, privacy, disconnect, completion, JSON, opt-in and idle reset passed.");
    }
  }
}
