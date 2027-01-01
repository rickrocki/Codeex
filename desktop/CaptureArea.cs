using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Window=System.Windows.Window;

namespace Codeex {
  // Temporary physical-pixel surface, independent of WPF's system DPI. Only the
  // selected rectangle is encoded. No clipboard writes or screenshot files.
  internal sealed class CaptureArea : Form {
    [DllImport("user32.dll")] static extern IntPtr SetThreadDpiAwarenessContext(IntPtr value);
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int index);
    [DllImport("dwmapi.dll")] static extern int DwmFlush();
    [DllImport("user32.dll")] static extern IntPtr GetDC(IntPtr window);
    [DllImport("user32.dll")] static extern int ReleaseDC(IntPtr window,IntPtr dc);
    [DllImport("gdi32.dll",SetLastError=true)] static extern bool BitBlt(IntPtr dst,int x,int y,
      int width,int height,IntPtr src,int left,int top,uint operation);
    static bool capturing;
    readonly Bitmap frame;
    readonly Rectangle desktop;
    Point origin, cursor;
    bool drawing;
    Rectangle selection;
    internal static async Task<object> Run(Window owner) {
      if(capturing || owner==null || !owner.IsVisible || owner.WindowState==System.Windows.WindowState.Minimized) return null;
      capturing=true;
      try {
        // Freeze the composed desktop before showing the selector. Never hide,
        // reactivate, disable or otherwise change the Pilot window.
        var result=new TaskCompletionSource<object>(TaskCreationOptions.RunContinuationsAsynchronously);
        var thread=new Thread(()=>{
          try { result.SetResult(SelectRegion()); }
          catch(Exception ex){result.TrySetException(ex);}
        }){ IsBackground=true, Name="Pilot area selection" };
        thread.SetApartmentState(ApartmentState.STA);
        thread.Start();
        return await result.Task;
      } finally {
        capturing=false;
      }
    }
    static object SelectRegion() {
      try{SetThreadDpiAwarenessContext(new IntPtr(-4));}catch(EntryPointNotFoundException){}
      try{DwmFlush();}catch(ExternalException){}
      var bounds=new Rectangle(GetSystemMetrics(76),GetSystemMetrics(77),GetSystemMetrics(78),GetSystemMetrics(79));
      if(bounds.Width<=0 || bounds.Height<=0 || (long)bounds.Width*bounds.Height>105000000)
        throw new InvalidOperationException("屏幕尺寸超出截图范围。");
      using(var image=new Bitmap(bounds.Width,bounds.Height,PixelFormat.Format32bppRgb)){
        // CAPTUREBLT includes layered windows. CopyFromScreen in Framework
        // rejects the combined raster-operation flags used by BitBlt.
        var screen=GetDC(IntPtr.Zero);
        if(screen==IntPtr.Zero)throw new InvalidOperationException("无法读取显示器画面。");
        try {
          using(var graphics=Graphics.FromImage(image)){
            var target=graphics.GetHdc();
            try {
              const uint SRCCOPY=0x00cc0020, CAPTUREBLT=0x40000000;
              if(!BitBlt(target,0,0,bounds.Width,bounds.Height,screen,bounds.Left,bounds.Top,SRCCOPY|CAPTUREBLT))
                throw new System.ComponentModel.Win32Exception(Marshal.GetLastWin32Error());
            } finally {graphics.ReleaseHdc(target);}
          }
        } finally {ReleaseDC(IntPtr.Zero,screen);}
        using(var form=new CaptureArea(image,bounds)) {
          if(form.ShowDialog()!=DialogResult.OK)return null;
          return Encode(image,form.selection);
        }
      }
    }
    internal static Rectangle Area(Point a,Point b,Size size) {
      return Rectangle.Intersect(new Rectangle(Point.Empty,size),Rectangle.FromLTRB(
        Math.Min(a.X,b.X),Math.Min(a.Y,b.Y),Math.Max(a.X,b.X),Math.Max(a.Y,b.Y)));
    }
    internal static object Encode(Bitmap frame, Rectangle box){
      using(var crop=frame.Clone(box,PixelFormat.Format24bppRgb))
      using(var buffer=new MemoryStream()){
        crop.Save(buffer,ImageFormat.Png);
        if(buffer.Length>10*1024*1024)throw new InvalidOperationException("截图超过 10 MiB，请缩小选区。");
        string thumb;
        using(var reduced=new Bitmap(80,64))
        using(var g=Graphics.FromImage(reduced))
        using(var preview=new MemoryStream()){
          g.InterpolationMode=System.Drawing.Drawing2D.InterpolationMode.HighQualityBilinear;
          float scale=Math.Min(80f/crop.Width,64f/crop.Height);
          float w=crop.Width*scale,h=crop.Height*scale;
          g.DrawImage(crop,(80-w)/2,(64-h)/2,w,h);
          reduced.Save(preview,ImageFormat.Png);
          thumb="data:image/png;base64,"+Convert.ToBase64String(preview.GetBuffer(),0,(int)preview.Length);
        }
        return new {thumb,name="截图 "+DateTime.Now.ToString("yyyyMMdd-HHmmss-fff")+".png",
          dataUrl="data:image/png;base64,"+Convert.ToBase64String(buffer.GetBuffer(),0,(int)buffer.Length)};
      }
    }
    internal CaptureArea(Bitmap bitmap,Rectangle bounds) {
      frame=bitmap;desktop=bounds;
      FormBorderStyle=FormBorderStyle.None;
      AutoScaleMode=AutoScaleMode.None;
      StartPosition=FormStartPosition.Manual;
      ShowInTaskbar=false; TopMost=true;
      Bounds=desktop; Cursor=Cursors.Cross;
      DoubleBuffered=true;KeyPreview=true;
      cursor=new Point(MousePosition.X-desktop.X,MousePosition.Y-desktop.Y);
      Shown+=(s,e)=>{Bounds=desktop;};
      Deactivate+=(s,e)=>{if(Visible&&DialogResult==DialogResult.None)DialogResult=DialogResult.Cancel;};
    }
    protected override void OnKeyDown(KeyEventArgs e) {
      if(e.KeyCode==Keys.Escape)DialogResult=DialogResult.Cancel;
      else base.OnKeyDown(e);
    }
    protected override void OnMouseDown(MouseEventArgs e) {
      if(e.Button==MouseButtons.Right){DialogResult=DialogResult.Cancel;return;}
      if(e.Button!=MouseButtons.Left)return;
      origin=cursor=e.Location;Capture=true;drawing=true;
      selection=Rectangle.Empty;Invalidate();
    }
    protected override void OnMouseMove(MouseEventArgs e) {
      cursor=e.Location;
      if(drawing)selection=Area(origin,cursor,frame.Size);
      Invalidate();
    }
    protected override void OnMouseUp(MouseEventArgs e) {
      if(e.Button!=MouseButtons.Left||!drawing)return;
      drawing=false;Capture=false;
      selection=Area(origin,e.Location,frame.Size);
      DialogResult=selection.Width>=2 && selection.Height>=2?DialogResult.OK:DialogResult.Cancel;
    }
    protected override void OnPaintBackground(PaintEventArgs e){}
    protected override void OnPaint(PaintEventArgs e){
      var g=e.Graphics;
      g.DrawImageUnscaled(frame,0,0);
      var clip=g.Save();
      if(drawing)g.ExcludeClip(selection);
      using(var dim=new SolidBrush(Color.FromArgb(104,5,16,35)))g.FillRectangle(dim,ClientRectangle);
      g.Restore(clip);
      if(drawing)using(var pen=new Pen(Color.FromArgb(75,175,255),2))g.DrawRectangle(pen,selection);
      string hint=drawing?selection.Width+" × "+selection.Height+" px   ·   松开添加":"拖动截取区域   ·   Esc 取消";
      using(var font=new Font("Microsoft YaHei UI",14,GraphicsUnit.Pixel)){
        var size=TextRenderer.MeasureText(hint,font);
        var box=new Rectangle(Math.Max(0,Math.Min(cursor.X+16,Width-size.Width-22)),
          Math.Max(0,Math.Min(cursor.Y+22,Height-size.Height-14)),size.Width+20,size.Height+12);
        using(var brush=new SolidBrush(Color.FromArgb(222,22,32,51)))g.FillRectangle(brush,box);
        TextRenderer.DrawText(g,hint,font,box,Color.White,TextFormatFlags.HorizontalCenter|TextFormatFlags.VerticalCenter);
      }
    }
  }
}
