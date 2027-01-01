// The tray exports only user-picked bytes. File paths never cross the
// authenticated local control channel or travel to the paired device.
using System;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Controls;
using Microsoft.Win32;

namespace Codeex {
  public class TransferItem {
    public string id, name, deviceId, direction, sha256;
    public long size, createdAt, expiresAt, savedAt;
  }

  internal class TransferError : Exception {
    public TransferError(string message) : base(message) {}
  }

  internal static class TransferFiles {
    public class Failure { public string message {get;set;} }
    public class Response : Reply {
      public string id {get;set;}
      public string data {get;set;}
      public int chunkSize {get;set;}
      public long offset {get;set;}
      public TransferItem item {get;set;}
      public TransferItem[] items {get;set;}
      public Failure error {get;set;}
    }
    const long Limit = 128L * 1024 * 1024;
    const int Block = 256 * 1024;
    internal static Response Call(object payload) {
      var reply = Control.Get<Response>("/codeex/transfer", payload);
      if (reply == null) throw new InvalidDataException();
      if (!reply.ok) throw new TransferError(reply.error != null && !String.IsNullOrEmpty(reply.error.message)
        ? reply.error.message : "文件操作失败，请刷新后重试。");
      return reply;
    }
    static string Digest(SHA256 hash) {
      hash.TransformFinalBlock(new byte[0], 0, 0);
      return BitConverter.ToString(hash.Hash).Replace("-", "").ToLowerInvariant();
    }

    internal static void Send(string file, string deviceId, CancellationToken token, IProgress<int> progress) {
      using (var src = new FileStream(file,FileMode.Open,FileAccess.Read,FileShare.Read,Block,FileOptions.SequentialScan))
      using (var hash = SHA256.Create()) {
        var size = src.Length;
        if (size > Limit) throw new TransferError("单个文件不能超过 128 MB。");
        token.ThrowIfCancellationRequested();
        var start = Call(new {op="begin", name=Path.GetFileName(file), size, deviceId});
        string id = start.id;
        if (String.IsNullOrEmpty(id)) throw new InvalidDataException();
        bool finishing = false;
        try {
          if (start.chunkSize <= 0 || start.chunkSize > Block) throw new InvalidDataException();
          byte[] bytes = new byte[start.chunkSize];
          long offset = 0;
          while (offset < size) {
            token.ThrowIfCancellationRequested();
            int count = (int)Math.Min(size-offset,bytes.Length);
            for (int done = 0; done < count;) {
              int read = src.Read(bytes,done,count-done);
              if (read == 0) throw new EndOfStreamException();
              done += read;
            }
            hash.TransformBlock(bytes,0,count,null,0);
            var ack = Call(new {op="write",id,offset,data=Convert.ToBase64String(bytes,0,count)});
            offset += count;
            if (ack.offset != offset) throw new InvalidDataException();
            progress.Report((int)(99*offset/size));
          }
          token.ThrowIfCancellationRequested();
          string sha256 = Digest(hash);
          finishing = true;
          var item = Call(new {op="finish",id,sha256}).item;
          if (item == null || item.id != id || item.deviceId != deviceId || item.size != size || item.sha256 != sha256)
            throw new TransferError("文件校验失败，请重新发送。");
        } catch (Exception failure) {
          // Losing the finish acknowledgement does not imply the file was
          // rejected. Don't withdraw an already published transfer.
          if (finishing && !(failure is TransferError)) throw;
          try { Call(new {op="remove",id}); } catch { /* The host expires incomplete uploads. */ }
          throw;
        }
      }
    }

    internal static bool Receive(TransferItem item, string target, CancellationToken token, IProgress<int> progress) {
      if (item.direction != "toDesktop" || item.size < 0 || item.size > Limit ||
          !Regex.IsMatch(item.sha256 ?? "", @"\A[a-f0-9]{64}\z")) throw new InvalidDataException();
      if (File.Exists(target) || Directory.Exists(target)) throw new TransferError("同名文件已存在，请换个文件名保存。");
      string temp = Path.Combine(Path.GetDirectoryName(target),".codeex-" + Guid.NewGuid().ToString("N") + ".part");
      bool created = false;
      try {
        using (var dst = new FileStream(temp,FileMode.CreateNew,FileAccess.Write,FileShare.None,Block,FileOptions.SequentialScan))
        using (var hash = SHA256.Create()) {
          created = true;
          long offset = 0;
          while (offset < item.size) {
            token.ThrowIfCancellationRequested();
            var part = Call(new {op="read",item.id,offset});
            byte[] bytes = Convert.FromBase64String(part.data);
            if (bytes.Length == 0 || bytes.Length > Block || offset + bytes.Length > item.size ||
                part.offset != offset + bytes.Length) throw new InvalidDataException();
            hash.TransformBlock(bytes,0,bytes.Length,null,0);
            dst.Write(bytes,0,bytes.Length);
            offset = part.offset;
            progress.Report((int)(99*offset/item.size));
          }
          if (Digest(hash) != item.sha256) throw new TransferError("文件校验失败，未保存。请让手机重新发送。");
          dst.Flush(true);
        }
        token.ThrowIfCancellationRequested();
        // Same-directory atomic rename. Even if the destination appeared
        // during the transfer, File.Move never replaces an existing file.
        File.Move(temp,target);
        created = false;
      } finally {
        if (created) File.Delete(temp);
      }
      try { Call(new {op="saved",item.id}); return true; }
      catch { return false; } // Never discard a verified file after a lost receipt.
    }
  }

  internal sealed partial class App {
    CancellationTokenSource transfer;
    bool choosingTransfer;
    int transferProgress;
    string transferMessage="";
    TransferItem[] transferItems=new TransferItem[0];
    int transferRead;
    readonly System.Collections.Generic.HashSet<string> dragFiles=new System.Collections.Generic.HashSet<string>();
    [System.Runtime.InteropServices.DllImport("user32.dll")]
    static extern short GetAsyncKeyState(int key);
    static string SafeName(string value) {
      string name=Regex.Replace(value ?? "",@"[\p{Cc}\p{Cf}]","").Trim();
      if(name.Length==0 || name.Length>200 || name.IndexOfAny(Path.GetInvalidFileNameChars())>=0 ||
         name.EndsWith(".") || Regex.IsMatch(name,@"\A(CON|PRN|AUX|NUL|CONIN\$|CONOUT\$|COM[0-9¹²³]|LPT[0-9¹²³])\s*(\.|$)",RegexOptions.IgnoreCase))
        return "收到的文件";
      return name;
    }
    object TransferStatus() {
      return new {busy=transfer!=null || choosingTransfer,progress=transferProgress,message=transferMessage,
        items=transferItems.Select(i=>new{i.id,name=SafeName(i.name),i.deviceId,i.direction,i.size,i.createdAt,i.expiresAt,i.savedAt}).ToArray()};
    }
    async Task LoadTransfers() {
      int read=++transferRead;
      var items=await Task.Run(()=>TransferFiles.Call(new {op="list"}).items);
      if(read==transferRead) transferItems=items??new TransferItem[0];
    }
    async Task<object> TransferRequest(System.Collections.Generic.Dictionary<string,object> p,string[] dropped) {
      string action=TextOf(p,"action");
      if(action=="" || action=="list") {
        if(transfer==null && !choosingTransfer)await LoadTransfers();
        return TransferStatus();
      }
      if(action=="cancel") {
        if(transfer!=null){transferMessage="正在取消…";transfer.Cancel();}
        return TransferStatus();
      }
      if(transfer!=null || choosingTransfer || busy || closingService || !WorkspaceActive)
        throw new PanelError("请等待当前操作结束。");
      choosingTransfer=true;
      try {
        if(action=="send" || action=="drop") {
          string deviceId=TextOf(p,"deviceId");
          var panel=await Task.Run(()=>ReadPanel());
          var phone=panel.devices.FirstOrDefault(d=>d.id==deviceId && d.tier=="full");
          if(phone==null)throw new PanelError("请选择具有完整权限的手机。");
          if(!WorkspaceActive)throw new OperationCanceledException();
          if(action=="send") {
            var picker=new OpenFileDialog{Title="发送到 "+phone.name,Filter="所有文件|*.*",
              Multiselect=true,CheckFileExists=true,DereferenceLinks=false};
            if(picker.ShowDialog(window)==true)dropped=picker.FileNames;
          }
          if(dropped!=null) {
            if(dropped.Length<1 || dropped.Length>64)throw new PanelError("一次请选择 1 至 64 个文件。");
            BeginTransfer("正在检查文件…",(token,progress)=>SendBatch(deviceId,dropped,token,progress));
          }
        } else {
          await LoadTransfers();
          string id=TextOf(p,"id");
          var item=transferItems.FirstOrDefault(i=>i.id==id);
          if(item==null)throw new PanelError("文件已过期或已被移除。");
          if(!WorkspaceActive || closingService)throw new OperationCanceledException();
          string name=SafeName(item.name);
          if(action=="remove"){
            Confirm("从两端互传列表移除「"+name+"」？已保存的副本和原文件会保留。");
            await Task.Run(()=>TransferFiles.Call(new{op="remove",id}));
            transferMessage="已从互传列表移除。";
            transferProgress=0;
            await LoadTransfers();
          } else if(item.direction=="toDesktop" && action=="save") {
            var save=new SaveFileDialog{Title="保存手机发来的文件",FileName=name,AddExtension=false,
              Filter="所有文件|*.*",OverwritePrompt=false,DereferenceLinks=false};
            save.FileOk+=(s,e)=>{
              if(File.Exists(save.FileName)||Directory.Exists(save.FileName)){
                e.Cancel=true;
                MessageBox.Show(window,"同名文件已存在，请换个文件名保存。","Pilot");
              }
            };
            if(save.ShowDialog(window)==true){
              string target=save.FileName;
              BeginTransfer("正在保存 "+name,(token,progress)=>
                TransferFiles.Receive(item,target,token,progress) ? "文件已保存。" : "文件已保存，手机端回执暂未确认。");
            }
          } else if(item.direction=="toDesktop" && action=="drag") {
            await DragOut(item,name);
          } else throw new PanelError("请选择手机发来的文件。");
        }
      } finally {choosingTransfer=false;}
      return TransferStatus();
    }

    string SendBatch(string id,string[] files,CancellationToken token,IProgress<int> progress) {
      long total=0;
      var stamps=new string[files.Length];
      for(int n=0;n<files.Length;n++) {
        token.ThrowIfCancellationRequested();
        try { stamps[n]=Stamp(files[n]); }
        catch {throw new TransferError("请拖入本机普通文件。文件夹请先压缩，不能使用网络路径或链接。");}
        long size=new FileInfo(files[n]).Length;
        if(size>128L*1024*1024)throw new TransferError("单个文件不能超过 128 MB。");
        total+=size;
      }
      if(total>512L*1024*1024)throw new TransferError("文件总大小超过 512 MB，请分批发送。");
      int sent=0;
      try {
        foreach(string file in files){
          token.ThrowIfCancellationRequested();
          if(stamps[sent]!=Stamp(file))throw new TransferError("文件已更改，请重新选择。");
          string number=files.Length==1?"":(sent+1)+"/"+files.Length+"  ";
          window.Dispatcher.Invoke(()=>{transferMessage=number+"正在发送 "+Path.GetFileName(file);});
          progress.Report(0);
          TransferFiles.Send(file,id,token,progress);
          sent++;
        }
      } catch(Exception ex) {
        if(sent==0)throw;
        string reason=ex is OperationCanceledException?"已取消剩余传输。":
          ex is TransferError ? ex.Message : "请在收发记录中确认其余文件。";
        throw new TransferError("已发送 "+sent+"/"+files.Length+" 个文件。"+reason);
      }
      return "已发送 "+sent+" 个文件。请在手机「文件互传」里保存。";
    }
    async void BeginTransfer(string title,Func<CancellationToken,IProgress<int>,string> run) {
      var current=transfer=new CancellationTokenSource();
      transferProgress=0;
      transferMessage=title;
      int reported=-1;
      var progress=new Progress<int>(value=>{
        if(current==transfer && !current.IsCancellationRequested && value!=reported)
          transferProgress=reported=value;
      });
      try {
        transferMessage=await Task.Run(()=>run(current.Token,progress));
        transferProgress=100;
      } catch(OperationCanceledException){transferMessage="已取消传输。";}
        catch(TransferError error){transferMessage=error.Message;}
        catch{transferMessage="传输未确认，请检查文件和收发记录。";}
      finally {
        transfer=null;
        current.Dispose();
      }
      try {if(!quitting)await LoadTransfers();} catch{}
    }

    // Explorer requires an actual file path. Work from an authenticated,
    // freshly listed item and make a verified copy, never expose the store.
    // Avoid hundreds of loopback round trips while the mouse is held down.
    static void PrepareDrag(TransferItem item,string destination) {
      if(!Regex.IsMatch(item.id??"", @"\A[a-f0-9]{32}\z") || item.direction!="toDesktop" ||
         item.size<0 || item.size>128L*1024*1024 || !Regex.IsMatch(item.sha256??"", @"\A[a-f0-9]{64}\z"))
        throw new InvalidDataException();
      string source=Path.Combine(Control.Home,"data","transfer-v1",item.id+".bin");
      Stamp(source);
      using(var src=new FileStream(source,FileMode.Open,FileAccess.Read,FileShare.Read))
      using(var sha=SHA256.Create())
      using(var dst=new FileStream(destination,FileMode.CreateNew,FileAccess.Write,FileShare.None)) {
        if(src.Length!=item.size)throw new InvalidDataException();
        var buffer=new byte[256*1024];
        int count;
        while((count=src.Read(buffer,0,buffer.Length))>0) {
          sha.TransformBlock(buffer,0,count,null,0);
          dst.Write(buffer,0,count);
        }
        sha.TransformFinalBlock(buffer,0,0);
        if(BitConverter.ToString(sha.Hash).Replace("-","").ToLowerInvariant()!=item.sha256)
          throw new TransferError("文件校验失败，请让手机重新发送。");
      }
      var current=TransferFiles.Call(new{op="list"}).items;
      if(!current.Any(i=>i.id==item.id && i.deviceId==item.deviceId && i.sha256==item.sha256))
        throw new TransferError("手机配对或文件状态已变更，请刷新。");
    }
    void ForgetDrag(string file) {
      if(!dragFiles.Contains(file))return;
      try {
        string parent=Path.GetDirectoryName(file);
        if((new DirectoryInfo(parent).Attributes & FileAttributes.ReparsePoint)!=0)return;
        File.Delete(file);
        Directory.Delete(parent,false);
        dragFiles.Remove(file);
      } catch {}
    }
    async Task DragOut(TransferItem item,string name) {
      if(GetAsyncKeyState(1)>=0)throw new PanelError("请按住鼠标左键，将文件拖到目标文件夹。");
      string temp=Path.Combine(Path.GetTempPath(),"Pilot-Drop-"+Guid.NewGuid().ToString("N"));
      string file=Path.Combine(temp,name);
      Directory.CreateDirectory(temp);
      if((new DirectoryInfo(temp).Attributes & FileAttributes.ReparsePoint)!=0)throw new InvalidDataException();
      dragFiles.Add(file);
      bool copied=false;
      transferMessage="正在准备拖出文件…";
      try {
        await Task.Run(()=>PrepareDrag(item,file));
        if(GetAsyncKeyState(1)>=0 || !WorkspaceActive || quitting || closingService)
          throw new PanelError("拖动已取消，请按住鼠标左键直到文件拖出。");
        var data=new DataObject(DataFormats.FileDrop,new[]{file});
        copied=(DragDrop.DoDragDrop(window,data,DragDropEffects.Copy) & DragDropEffects.Copy)!=0;
        transferMessage=copied?"文件已拖出。":"已取消拖出。";
        transferProgress=copied?100:0;
        if(copied) {
          try {
            await Task.Run(()=>TransferFiles.Call(new{op="saved",item.id}));
            await LoadTransfers();
          } catch {transferMessage="文件已拖出，手机回执暂未确认。";}
        }
      } catch {transferMessage="拖出未完成，可使用另存为。";throw;}
      finally {
        if(copied)ExpireDrag(file);
        else ForgetDrag(file);
      }
    }
    async void ExpireDrag(string file){
      // Explorer can finish an asynchronous copy just after DoDragDrop.
      await Task.Delay(60000);
      ForgetDrag(file);
    }
  }
}
