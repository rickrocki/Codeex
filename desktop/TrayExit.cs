using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Reflection;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Markup;
using Forms = System.Windows.Forms;

namespace Codeex {
  internal sealed partial class App {
    enum ExitChoice { Cancel, Wait, Force }
    public class ExitStatus {
      public bool? idle {get;set;}
      public int active {get;set;}
      public bool transferring {get;set;}
      public bool pending {get;set;}
    }

    bool waitingExit, probingExit, closingService, reopenExit;
    int exitGeneration;
    DateTime nextExitProbe;
    Window exitPrompt;
    Forms.MenuItem quitMenu, cancelWaitMenu;
    bool ExitPending { get { return waitingExit || probingExit || closingService || exitPrompt!=null; } }

    Window CreateExitPrompt(ExitStatus state, bool confirm) {
      Window prompt;
      using (var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("ExitPrompt.xaml"))
        prompt=(Window)XamlReader.Load(stream);
      prompt.Icon=window.Icon;
      ((Image)prompt.FindName("Mark")).Source=window.Icon;
      var title=(TextBlock)prompt.FindName("Headline");
      var detail=(TextBlock)prompt.FindName("Detail");
      var force=(Button)prompt.FindName("ForceExit");
      var wait=(Button)prompt.FindName("WaitExit");
      var cancel=(Button)prompt.FindName("CancelExit");
      if(confirm) {
        title.Text="确定强制退出 Pilot？";
        detail.Text="正在运行的任务和文件传输可能中断，未发送的草稿可能丢失。手机会暂时断开，重新打开 Pilot 后可恢复连接。";
        wait.Visibility=Visibility.Collapsed;
        force.Content="确认强制退出";
        force.Background=System.Windows.Media.Brushes.Firebrick;
        force.Foreground=System.Windows.Media.Brushes.White;
      } else {
        if(state==null || !state.idle.HasValue) title.Text="暂时无法确认任务状态";
        else if(state.transferring) title.Text="Pilot 正在传输文件";
        else if(state.active>0) title.Text="还有 "+state.active+" 个任务正在运行";
        else if(state.pending) title.Text="还有待处理的请求";
        else title.Text="Pilot 正在处理操作";
        detail.Text=(state!=null && state.pending ? "请先处理待答或排队请求。" : "")+
          "选择等待后，Pilot 会继续在托盘运行，空闲时自动退出。你可以右键托盘图标取消等待。";
      }
      prompt.Tag=ExitChoice.Cancel;
      cancel.Click+=(s,e)=>prompt.Close();
      wait.Click+=(s,e)=>{ prompt.Tag=ExitChoice.Wait;prompt.Close(); };
      force.Click+=(s,e)=>{ prompt.Tag=ExitChoice.Force;prompt.Close(); };
      prompt.ContentRendered+=(s,e)=>cancel.Focus();
      return prompt;
    }

    ExitChoice AskExit(ExitStatus status) {
      try {
        for(int step=0;step<2;step++) {
          exitPrompt=CreateExitPrompt(status,step==1);
          exitPrompt.ShowDialog();
          var result=(ExitChoice)exitPrompt.Tag;
          if(result!=ExitChoice.Force || step==1) return result;
        }
        return ExitChoice.Cancel;
      } finally { exitPrompt=null; }
    }

    void SetExitWait(bool wait) {
      waitingExit=wait;
      exitGeneration++;
      nextExitProbe=DateTime.UtcNow.AddSeconds(2);
      if(tray==null) return;
      tray.Text=wait ? "Pilot · 等待任务完成后退出" : "Pilot Desktop";
      cancelWaitMenu.Visible=wait;
      quitMenu.Text=wait ? "退出选项…" : "退出 Pilot 服务";
      if(wait) {
        tray.ShowBalloonTip(3000,"Pilot 将在空闲时退出","任务和文件传输会继续。右键托盘可取消等待。",Forms.ToolTipIcon.Info);
      }
    }
    void CancelExitWait() {
      if(waitingExit && !closingService) SetExitWait(false);
    }
    void ReopenQuit() { window.Dispatcher.BeginInvoke(new Action(Quit)); }
    void Quit() {
      if(exitPrompt!=null) { exitPrompt.Activate();return; }
      if(quitting || closingService) return;
      if(installing) { tray.ShowBalloonTip(3000,"Pilot 正在更新","请等待更新完成。",Forms.ToolTipIcon.Info);return; }
      // Invalidate a pending read before reopening the choices.
      if(waitingExit) { CancelExitWait(); if(probingExit) reopenExit=true; }
      if(!probingExit) TryExit(true);
    }
    void CheckExitWait() {
      if(waitingExit && !ExitProbeBlocked() && DateTime.UtcNow>=nextExitProbe)
        TryExit(false);
    }
    bool ExitProbeBlocked() {
      return quitting || probingExit || closingService || exitPrompt!=null || installing;
    }
    static ExitStatus ReadExitStatus(int pid) {
      try {
        var bytes=Control.Request("/codeex/exit-status",null,pid);
        return new JavaScriptSerializer().Deserialize<ExitStatus>(System.Text.Encoding.UTF8.GetString(bytes));
      } catch { return null; }
    }
    async void TryExit(bool interactive) {
      if(ExitProbeBlocked()) return;
      int request=exitGeneration;
      probingExit=true;
      try {
        var process=child;
        ExitStatus status=null;
        if(transfer!=null || busy || choosingTransfer || capturing) status=new ExitStatus { idle=false,transferring=transfer!=null };
        else if(process==null || process.HasExited) { CompleteExit();return; }
        else {
          int pid=process.Id;
          // Installer shutdown and trial expiry never create user prompts.
          if(interactive || waitingExit) status=await Task.Run(()=>ReadExitStatus(pid));
          else status=new ExitStatus { idle=true };
          if(request!=exitGeneration || quitting || installing || child!=process) return;
          if(transfer!=null || busy || desktopPending!=0) status=new ExitStatus { idle=false,transferring=transfer!=null };
          if(status!=null && status.idle==true) {
            // The host must recheck immediately before stopping. Activity may
            // have arrived after the read, including new work from the phone.
            closingService=true;
            try {
              await Task.Run(()=>Control.Request("/codeex/stop",new {tray=true},pid));
              CompleteExit();return;
            } catch(WebException ex) {
              using(var response=ex.Response as HttpWebResponse)
                status=response!=null && response.StatusCode==HttpStatusCode.Conflict ? new ExitStatus {idle=false} : null;
            } catch { status=null; }
            finally { closingService=false; }
          }
        }
        if(!interactive || quitting) return;
        var choice=AskExit(status);
        if(choice==ExitChoice.Wait) SetExitWait(true);
        else if(choice==ExitChoice.Force) await ForceExit();
      } catch {
        if(!quitting && tray!=null) tray.ShowBalloonTip(4000,"Pilot 暂未退出","请稍后在托盘中重试。",Forms.ToolTipIcon.Warning);
      } finally {
        probingExit=false;
        nextExitProbe=DateTime.UtcNow.AddSeconds(2);
        if(reopenExit && !quitting) { reopenExit=false;ReopenQuit(); }
      }
    }
    async Task ForceExit() {
      // Only the process started by this supervisor owns this stdin pipe.
      // No remote force-stop API and no termination by executable name.
      closingService=true;
      try {
        if(transfer!=null) {
          transfer.Cancel();
          for(int i=0;i<30 && transfer!=null;i++) await Task.Delay(100);
        }
        var owned=child;
        if(owned!=null && !owned.HasExited) {
          await Task.Run(()=>{
            try { owned.StandardInput.Close(); } catch(IOException) {}
            if(!owned.WaitForExit(7500) && !owned.HasExited) {
              owned.Kill();
              if(!owned.WaitForExit(3000)) throw new TimeoutException();
            }
          });
        }
        CompleteExit();
      } finally {closingService=false;}
    }
    void CompleteExit() {
      quitting=true;
      timer.Stop();
      if(tray!=null) tray.Visible=false;
      app.Shutdown();
    }
  }
}
