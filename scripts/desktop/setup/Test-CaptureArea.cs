// Run the delivered selection form against synthetic pixels only.
using System;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Windows.Forms;
class CaptureCheck {
 const BindingFlags Flags=BindingFlags.Instance|BindingFlags.NonPublic|BindingFlags.Public;
 static void Need(bool value){ if(!value)throw new Exception("Capture verification failed"); }
 [STAThread] static int Main(string[] args) {
   var type=Assembly.LoadFrom(args[0]).GetType("Codeex.CaptureArea",true);
   var f=BindingFlags.Static|BindingFlags.NonPublic;
   using(var pixels=new Bitmap(530,200)){
    using(var g=Graphics.FromImage(pixels)){g.Clear(Color.AliceBlue);g.FillRectangle(Brushes.Crimson,53,34,201,112);}
    foreach(int mode in new[]{0,1,2,3}){
     using(var form=(Form)Activator.CreateInstance(type,Flags,null,new object[]{pixels,new Rectangle(-530,-200,530,200)},null)){
      Action<string,object> send=(name,ev)=>type.GetMethod(name,Flags).Invoke(form,new[]{ev});
      if(mode==0)send("OnKeyDown",new KeyEventArgs(Keys.Escape));
      if(mode==1)send("OnMouseDown",new MouseEventArgs(MouseButtons.Right,1,4,7,0));
      if(mode>=2){
        send("OnMouseDown",new MouseEventArgs(MouseButtons.Left,1,254,146,0));
        send("OnMouseMove",new MouseEventArgs(MouseButtons.Left,1,53,34,0));
        send("OnMouseUp",new MouseEventArgs(MouseButtons.Left,1,mode==2?53:254,mode==2?34:146,0));
      }
      Need(form.DialogResult==(mode==2?DialogResult.OK:DialogResult.Cancel));
      if(mode==2){
        var box=(Rectangle)type.GetField("selection",Flags).GetValue(form);
        var encoded=type.GetMethod("Encode",f).Invoke(null,new object[]{pixels,box});
        var data=(string)encoded.GetType().GetProperty("dataUrl").GetValue(encoded,null);
        Need(data.StartsWith("data:image/png;base64,"));
        var thumb=(string)encoded.GetType().GetProperty("thumb").GetValue(encoded,null);
        using(var thumbBytes=new MemoryStream(Convert.FromBase64String(thumb.Split(',')[1])))
        using(var preview=new Bitmap(thumbBytes)){Need(preview.Width==80&&preview.Height==64);}
        using(var stream=new MemoryStream(Convert.FromBase64String(data.Split(',')[1])))
        using(var result=new Bitmap(stream)){
          Need(result.Width==201 && result.Height==112 && result.GetPixel(0,0).ToArgb()==Color.Crimson.ToArgb() && result.GetPixel(200,111).ToArgb()==Color.Crimson.ToArgb());
        }
      }
     }
    }
    var area=(Rectangle)type.GetMethod("Area",f).Invoke(null,new object[]{new Point(585,190),new Point(-40,90),pixels.Size});
    Need(area==new Rectangle(0,90,530,100));
   }
   Console.WriteLine("Capture passed: Esc, right-click, empty selection, reverse drag, negative screen origin, bounds, exact PNG pixels.");
   return 0;
 }
}
