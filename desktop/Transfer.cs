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

  public sealed class TransferRow {
    internal readonly TransferItem Item;
    public string Name { get; private set; }
    public string Detail { get; private set; }
    public string Badge { get; private set; }
    public string Status { get; private set; }
    public string SaveLabel { get { return Item.savedAt > 0 ? "另存为" : "保存"; } }
    public Visibility CanSave { get { return Item.direction == "toDesktop" ? Visibility.Visible : Visibility.Collapsed; } }
    public string Color { get; private set; }
    public string Background { get; private set; }
    internal static string Clean(string value) { return Regex.Replace(value ?? "",@"[\p{Cc}\p{Cf}]","").Trim(); }
    static string Bytes(long n) {
      if (n < 1024) return n + " B";
      if (n < 1048576) return (n/1024d).ToString("0.#") + " KB";
      return (n/1048576d).ToString("0.#") + " MB";
    }
    public TransferRow(TransferItem item, string phone) {
      Item = item;
      Name = Clean(item.name);
      if (String.IsNullOrWhiteSpace(Name) || Name.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0 ||
          Name.EndsWith(".") || Regex.IsMatch(Name,@"\A(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])\s*(\.|$)",RegexOptions.IgnoreCase))
        Name = "收到的文件";
      Badge = Path.GetExtension(Name).TrimStart('.').ToUpperInvariant();
      if (!Regex.IsMatch(Badge,@"\A[A-Z0-9]{1,4}\z")) Badge = "文件";
      Color = "#304AAD"; Background = "#EAF0FF";
      if (Badge == "PDF") { Color = "#AB303F"; Background = "#FFECEF"; }
      if (Badge == "APK" || Badge == "XLSX") { Color = "#146553"; Background = "#E1F6ED"; }
      bool receive = item.direction == "toDesktop";
      Status = item.savedAt > 0 ? (receive ? "已保存" : "手机已保存") : (receive ? "待保存" : "待领取");
      var time = DateTimeOffset.FromUnixTimeMilliseconds(item.createdAt).LocalDateTime;
      Detail = Bytes(item.size) + "   ·   " + time.ToString("MM-dd HH:mm") + "   ·   " + (receive ? "来自 " : "发给 ") + phone;
    }
  }

  internal sealed partial class App {
    CancellationTokenSource transfer;
    bool readingTransfers;
    int transferVersion;
    string transferSignature;
    string dropDevice;

    void InitTransfers() {
      window.PreviewDragEnter += FileDrag;
      window.PreviewDragOver += FileDrag;
      window.PreviewDragLeave += (s,e) => HideDrop();
      window.PreviewDrop += FileDrop;
      Btn("SendFile").Click += (s,e) => PickTransfer();
      Btn("CancelTransfer").Click += (s,e) => {
        if (transfer == null) return;
        Btn("CancelTransfer").IsEnabled = false;
        Label("TransferPercent").Text = "取消中";
        transfer.Cancel();
      };
      Btn("RefreshTransfers").Click += (s,e) => RefreshTransfers();
      Ui<ComboBox>("TransferDevice").SelectionChanged += (s,e) => TransferButtons();
      Ui<ItemsControl>("TransferRows").AddHandler(Button.ClickEvent,new RoutedEventHandler(TransferClick));
    }
    void TransferButtons() {
      bool idle = transfer == null;
      var devices = Ui<ComboBox>("TransferDevice");
      devices.IsEnabled = idle && devices.Items.Count > 0;
      Btn("SendFile").IsEnabled = idle && devices.SelectedItem != null;
      Btn("RefreshTransfers").IsEnabled = idle && !readingTransfers;
      Ui<ItemsControl>("TransferRows").IsEnabled = idle;
      Ui<Border>("DropHint").Visibility = idle ? Visibility.Visible : Visibility.Collapsed;
    }
    string PhoneName(Device d) {
      var name = TransferRow.Clean(d.name);
      if (name == "") name = "手机";
      // Disambiguate two phones of the same name without exposing pairing data.
      if (latest.devices.Count(x => TransferRow.Clean(x.name) == TransferRow.Clean(d.name)) > 1)
        name += " · " + d.id.Substring(Math.Max(0,d.id.Length-5));
      return name;
    }
    void TransferDevices(Device[] devices) {
      var combo = Ui<ComboBox>("TransferDevice");
      var previous = combo.SelectedValue as string;
      var allowed = devices.Where(d => d.tier == "full").Select(d => new {Id=d.id,Name=PhoneName(d)}).ToArray();
      combo.ItemsSource = allowed;
      if (previous != null) combo.SelectedValue = previous;
      else if (allowed.Length == 1) combo.SelectedIndex = 0;
      var hint = Label("TransferHint");
      hint.Text = devices.Length == 0 ? "请先在「扫码配对」连接手机。" :
        allowed.Length < devices.Length ? "仅拥有完整权限的手机可使用文件互传。可在「我的设备」调整权限。" : "";
      hint.Visibility = hint.Text == "" ? Visibility.Collapsed : Visibility.Visible;
      transferVersion++;
      transferSignature = null;
      TransferButtons();
      if (window.IsVisible && Ui<FrameworkElement>("TransferPage").IsVisible) RefreshTransfers();
    }
    void RenderTransfers(TransferItem[] items) {
      string signature = new JavaScriptSerializer().Serialize(items);
      if (signature == transferSignature) return;
      var rows = items.OrderByDescending(i => i.createdAt).Select(i => {
        var device = latest.devices.FirstOrDefault(d => d.id == i.deviceId);
        return new TransferRow(i,device == null ? "已解除配对的手机" : PhoneName(device));
      }).ToArray();
      Ui<ItemsControl>("TransferRows").ItemsSource = rows;
      var empty = Label("TransfersEmpty");
      empty.Visibility = rows.Length == 0 ? Visibility.Visible : Visibility.Collapsed;
      empty.Text = "暂无文件\n从手机「文件互传」发来的文件会显示在这里。";
      transferSignature = signature;
    }
    async void RefreshTransfers() {
      if (quitting || readingTransfers || transfer != null || latest == null || !window.IsVisible) return;
      int version = transferVersion;
      readingTransfers = true;
      TransferButtons();
      try {
        var result = await Task.Run(() => TransferFiles.Call(new {op="list"}));
        if (!quitting && version == transferVersion && latest != null) RenderTransfers(result.items);
      } catch {
        if (!quitting && version == transferVersion) {
          var empty = Label("TransfersEmpty");
          empty.Text = "暂时无法读取文件，请稍后刷新。";
          empty.Visibility = Visibility.Visible;
          transferSignature = null;
          Ui<ItemsControl>("TransferRows").ItemsSource = null;
        }
      } finally {
        readingTransfers = false;
        TransferButtons();
      }
    }
    Device Recipient() {
      string id = Ui<ComboBox>("TransferDevice").SelectedValue as string;
      if (latest == null || transfer != null || quitting || busy || id == null) return null;
      return latest.devices.FirstOrDefault(d => d.id == id && d.tier == "full");
    }
    void HideDrop() {
      dropDevice = null;
      Ui<Border>("DropOverlay").Visibility = Visibility.Collapsed;
    }
    void FileDrag(object sender, DragEventArgs e) {
      if (!window.AllowDrop) return;
      e.Handled = true;
      e.Effects = DragDropEffects.None;
      try {
        if (!e.Data.GetDataPresent(DataFormats.FileDrop, false) || (e.AllowedEffects & DragDropEffects.Copy) == 0) {
          HideDrop(); return;
        }
        var phone = Recipient();
        if (phone != null) e.Effects = DragDropEffects.Copy;
        dropDevice = phone == null ? null : phone.id;
        Label("DropMessage").Text = phone != null ? "松开发送到 " + PhoneName(phone) :
          transfer != null ? "请等待当前传输完成" : "请先选择接收手机";
        Ui<Border>("DropOverlay").Visibility = Visibility.Visible;
      } catch { HideDrop(); }
    }
    void FileDrop(object sender, DragEventArgs e) {
      if (!window.AllowDrop) return;
      e.Handled = true;
      e.Effects = DragDropEffects.None;
      var id = dropDevice;
      HideDrop();
      if (id == null || (e.AllowedEffects & DragDropEffects.Copy) == 0) return;
      try {
        var paths = e.Data.GetData(DataFormats.FileDrop, false) as string[];
        if (paths != null && SendSelection(id, paths)) e.Effects = DragDropEffects.Copy;
      } catch { Note("无法读取拖入的文件，请在资源管理器中选择文件。"); }
    }
    void PickTransfer() {
      var device = Recipient();
      if (device == null) return;
      var picker = new OpenFileDialog {Title="发送到 " + PhoneName(device),Filter="所有文件|*.*",
        Multiselect=true,CheckFileExists=true,DereferenceLinks=false};
      if (picker.ShowDialog(window) == true) SendSelection(device.id, picker.FileNames);
    }
    bool SendSelection(string id, string[] files) {
      var phone = Recipient();
      if (phone == null || phone.id != id) {
        Note("接收手机已更改，请重新选择。"); return false;
      }
      if (files.Length == 0 || files.Length > 64) { Note("每次请选择 1 至 64 个文件。"); return false; }
      RunTransfer("正在检查文件…", (token,progress) => {
        long total = 0;
        foreach (string path in files) {
          token.ThrowIfCancellationRequested();
          if (String.IsNullOrWhiteSpace(path) || !Path.IsPathRooted(path) || !File.Exists(path))
            throw new TransferError("请拖入可读取的文件。文件夹请先压缩后发送。");
          long size = new FileInfo(path).Length;
          if (size > 128L * 1024 * 1024) throw new TransferError("单个文件不能超过 128 MB。");
          total += size;
        }
        if (total > 512L * 1024 * 1024) throw new TransferError("文件总大小超过 512 MB，请分批发送。");
        int sent = 0;
        try {
          foreach (string path in files) {
            token.ThrowIfCancellationRequested();
            string number = files.Length == 1 ? "" : (sent+1) + "/" + files.Length + "  ";
            window.Dispatcher.Invoke(() => { Label("TransferFilename").Text = number + "正在发送 " + Path.GetFileName(path); });
            progress.Report(0);
            TransferFiles.Send(path,id,token,progress);
            sent++;
          }
        } catch (Exception e) {
          if (sent == 0) throw;
          string reason = e is OperationCanceledException ? "已取消剩余传输。" :
            e is TransferError ? e.Message : "请在收发记录中确认其余文件。";
          return "已发送 " + sent + "/" + files.Length + " 个文件。" + reason;
        }
        return "已发送 " + sent + " 个文件。请在手机「文件互传」里保存。";
      });
      return true;
    }
    void TransferClick(object sender, RoutedEventArgs e) {
      var action = e.OriginalSource as Button;
      var row = action == null ? null : action.DataContext as TransferRow;
      if (row == null || transfer != null) return;
      var item = row.Item;
      if ((string)action.Tag == "Remove") {
        if (MessageBox.Show(window,"从两端的文件互传列表移除「" + row.Name + "」？已保存的副本和原文件会保留。",
          "Pilot",MessageBoxButton.OKCancel,MessageBoxImage.Question) != MessageBoxResult.OK) return;
        RunTransfer(null,(token,progress) => {
          TransferFiles.Call(new {op="remove",item.id});
          return "已从文件互传列表移除。";
        });
      } else if (item.direction == "toDesktop" && (string)action.Tag == "Save") {
        var save = new SaveFileDialog {Title="保存手机发来的文件",FileName=row.Name,AddExtension=false,
          Filter="所有文件|*.*",OverwritePrompt=false,DereferenceLinks=false};
        save.FileOk += (s,args) => {
          if (File.Exists(save.FileName) || Directory.Exists(save.FileName)) {
            args.Cancel = true;
            MessageBox.Show(window,"同名文件已存在，请换个文件名保存。","Pilot",MessageBoxButton.OK,MessageBoxImage.Information);
          }
        };
        if (save.ShowDialog(window) != true) return;
        string target = save.FileName;
        RunTransfer("正在保存 " + row.Name,(token,progress) => TransferFiles.Receive(item,target,token,progress)
          ? "文件已保存。" : "文件已保存。状态同步失败，请稍后刷新。");
      }
    }
    async void RunTransfer(string title, Func<CancellationToken,IProgress<int>,string> run) {
      if (transfer != null || quitting) return;
      transferVersion++;
      var job = transfer = new CancellationTokenSource();
      var bar = Ui<ProgressBar>("TransferBar");
      bar.Value = 0;
      Label("TransferPercent").Text = "0%";
      Label("TransferFilename").Text = title ?? "";
      Btn("CancelTransfer").IsEnabled = true;
      Ui<FrameworkElement>("TransferProgress").Visibility = title == null ? Visibility.Collapsed : Visibility.Visible;
      if (title != null) Ui<ScrollViewer>("Pages").ScrollToTop();
      TransferButtons();
      var progress = new Progress<int>(n => {
        if (transfer != job || job.IsCancellationRequested) return;
        bar.Value = n;
        Label("TransferPercent").Text = n + "%";
      });
      try {
        Note(await Task.Run(() => run(job.Token,progress)));
      } catch (OperationCanceledException) { Note("已取消本次传输。"); }
      catch (TransferError e) { Note(e.Message); }
      catch (UnauthorizedAccessException) { Note("没有文件访问权限，请选择其他文件或保存位置。"); }
      catch (IOException) { Note("文件读写失败，请检查文件占用、保存位置和可用空间。"); }
      catch { Note("传输未确认，请先刷新收发记录再重试。"); }
      finally {
        job.Dispose(); transfer = null;
        Ui<FrameworkElement>("TransferProgress").Visibility = Visibility.Collapsed;
        TransferButtons();
        RefreshTransfers();
      }
    }
    void PreviewTransfers() {
      var now = DateTimeOffset.Now.ToUnixTimeMilliseconds();
      RenderTransfers(new [] {
        new TransferItem{deviceId="example",name="设计稿.pdf",size=2358900,createdAt=now,direction="toDesktop"},
        new TransferItem{deviceId="example",name="Pilot.apk",size=54463851,createdAt=now-300000,direction="toPhone"},
        new TransferItem{deviceId="example",name="项目计划.docx",size=184320,createdAt=now-3600000,direction="toDesktop",savedAt=now}
      });
    }
  }
}
