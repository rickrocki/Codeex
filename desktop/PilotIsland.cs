using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Text;
using System.Web.Script.Serialization;

namespace Codeex {
  // Local status only. No tool input, prompt, title, path or permission decisions.
  internal sealed class IslandActivity {
    public string id {get;set;}
    public string status {get;set;}
    public bool waiting {get;set;}
    public bool running {get;set;}
    public long started {get;set;}
    public long endedAt {get;set;}
  }
  internal sealed class IslandPage {
    public bool ok {get;set;}
    public IslandActivity[] tasks {get;set;}
    public IslandActivity[] ended {get;set;}
  }
  internal sealed class IslandModel {
    static readonly HashSet<string> Phases=new HashSet<string>{
      "正在工作","正在运行命令","正在读取文件","正在修改文件","正在思考","正在搜索文件",
      "正在搜索网页","正在运行测试","正在构建项目","正在生成图片","正在重连"
    };
    static readonly IslandActivity[] Empty=new IslandActivity[0];
    readonly IslandActivity[][] latest={Empty,Empty};
    readonly long[] lastGood={0,0};
    internal string Label {get;private set;}
    internal string Done {get;private set;}
    static string Engine(int i){return i==0?"Codex":"DeepSeek";}

    internal void Update(IslandPage a,IslandPage b,long now) {
      Done="";
      int total=0,waiting=0,leader=0;
      IslandActivity best=null;
      for(int i=0;i<2;i++) {
        var page=i==0?a:b;
        if(page!=null && page.ok && page.tasks!=null) {
          // Disappearance (including transport failure) is not evidence of success.
          if(page.ended!=null && page.ended.Any(e=>e!=null && e.status=="completed" &&
             e.endedAt>0 && latest[i].Any(t=>t.id==e.id && t.started<=e.endedAt)))
            Done=Engine(i);
          latest[i]=page.tasks.Where(t=>t!=null && (t.waiting||t.running) && !String.IsNullOrEmpty(t.id)).ToArray();
          lastGood[i]=now;
        } else if(now-lastGood[i]>9000) latest[i]=Empty;
        foreach(var task in latest[i]) {
          total++;
          if(task.waiting)waiting++;
          if(best==null || (task.waiting && !best.waiting) ||
            (task.waiting==best.waiting && task.started>best.started)) { best=task;leader=i; }
        }
      }
      string state=best==null?"":best.waiting?"等待确认":Phases.Contains(best.status)?best.status:"正在工作";
      Label=best==null?"":"Pilot · "+Engine(leader)+" · "+state+(total>1?
        (waiting>0?"  "+waiting+"/"+total:"  ×"+total):"");
    }
  }

  internal sealed class PilotIsland {
    readonly string marker=Path.Combine(Control.Home,"data","winrust-island.enabled");
    readonly object gate=new object();
    readonly string session="pilot-"+Guid.NewGuid().ToString("N");
    readonly System.Diagnostics.Stopwatch clock=System.Diagnostics.Stopwatch.StartNew();
    IslandModel model=new IslandModel();
    volatile bool enabled,stopped;
    long next,heartbeat,retryHarness;
    int busy,generation;
    string sent="";
    internal PilotIsland(){ enabled=File.Exists(marker); }

    static IslandPage Read(string engine,int pid){
      try {
        var bytes=Control.Request("/codeex/island?engine="+engine,null,pid);
        return new JavaScriptSerializer().Deserialize<IslandPage>(Encoding.UTF8.GetString(bytes));
      } catch { return null; }
    }
    // Called by the existing tray tick. No new timer, no probe while disabled.
    internal void Pulse(int pid) {
      if(!enabled || stopped || Control.Trial || pid<=0 || clock.ElapsedMilliseconds<Interlocked.Read(ref next)
        || Interlocked.CompareExchange(ref busy,1,0)!=0) return;
      int epoch=Volatile.Read(ref generation);
      Task.Run(async ()=>{
        try {
          Interlocked.Exchange(ref next,clock.ElapsedMilliseconds+3600);
          if(!IslandPipe.Present()) { lock(gate)sent=""; return; }
          bool harness=clock.ElapsedMilliseconds>=Interlocked.Read(ref retryHarness);
          var other=harness?Task.Run(()=>Read("deepseek",pid)):Task.FromResult<IslandPage>(null);
          var codex=Read("codex",pid);
          var deep=await other.ConfigureAwait(false);
          lock(gate) {
            if(stopped || !enabled || generation!=epoch || Control.Trial) return;
            long now=clock.ElapsedMilliseconds;
            if(harness)Interlocked.Exchange(ref retryHarness,deep!=null&&deep.ok?0:now+12000);
            model.Update(codex,deep,now);
            var label=model.Label;
            if(label.Length!=0) {
              if((label!=sent || now>=heartbeat) && IslandPipe.Send("UserPromptSubmit",session,label)){
                sent=label;
                heartbeat=now+30000;
              }
              Interlocked.Exchange(ref next,now+1350);
            } else if(sent.Length!=0) {
              if(IslandPipe.Send(model.Done.Length!=0?"Stop":"SessionEnd",session,"Pilot · "+model.Done))sent="";
            }
          }
        } catch { /* An optional display cannot interrupt the tray or a turn. */ }
        finally { Interlocked.Exchange(ref busy,0); }
      });
    }
    void Clear() {
      Interlocked.Increment(ref generation);
      if(sent.Length!=0) IslandPipe.Send("SessionEnd",session,"Pilot");
      sent="";
      model=new IslandModel();
      Interlocked.Exchange(ref retryHarness,0);
      Interlocked.Exchange(ref next,0);
    }
    internal void Close(){lock(gate){stopped=true;Clear();}}
    internal object Request(Dictionary<string,object> request) {
      lock(gate) {
        object value;
        if(!stopped && !Control.Trial && request.TryGetValue("enabled",out value) && value is bool){
          bool on=(bool)value;
          if(on!=enabled) {
            if(on) {
              Directory.CreateDirectory(Path.GetDirectoryName(marker));
              using(var stream=File.Open(marker,FileMode.OpenOrCreate,FileAccess.Write,FileShare.Read)){}
            } else File.Delete(marker);
            enabled=on;
            Clear();
          }
        }
        bool present=!stopped && !Control.Trial && IslandPipe.Present();
        if(present && enabled && sent.Length==0 && request.TryGetValue("test",out value) && value is bool && (bool)value)
          present=IslandPipe.Send("Stop",session+"-test","Pilot · 连接测试");
        return new {enabled,connected=present,label=present?sent:""};
      }
    }
  }
}
