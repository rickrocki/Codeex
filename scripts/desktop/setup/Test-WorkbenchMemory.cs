// Isolated WebView2 memory scenario. No connection to Pilot or a user profile.
using System;
using System.IO;
using System.Diagnostics;
using System.Threading.Tasks;
using System.Windows;
using Microsoft.Web.WebView2.Wpf;
using Microsoft.Web.WebView2.Core;
class MemoryTest {
 static CoreWebView2 core;
 static async Task Script(string js){await core.ExecuteScriptAsync(js);}
 static async Task Until(string query){
   for(int i=0;i<150;i++){
     if((await core.ExecuteScriptAsync("Boolean("+query+")"))=="true")return;
     await Task.Delay(80);
   }
   throw new Exception("Timeout: "+query+" / "+await core.ExecuteScriptAsync("document.body.innerText.slice(-125)"));
 }
 static async Task Measure(string stage){
   await Task.Delay(900);
   long total=0,renderer=0,working=0;
   foreach(var info in core.Environment.GetProcessInfos()){
     try{
       using(var p=Process.GetProcessById(info.ProcessId)){
         total+=p.PrivateMemorySize64;
         working+=p.WorkingSet64;
         if(info.Kind==CoreWebView2ProcessKind.Renderer)renderer+=p.PrivateMemorySize64;
       }
     }catch(ArgumentException){}
   }
   Console.WriteLine(stage+","+total/1048576+","+renderer/1048576+","+working/1048576+","+
     await core.ExecuteScriptAsync("document.querySelectorAll('*').length"));
 }
 [STAThread] static int Main(string[] args){
   var home=Path.GetFullPath(args[0]);
   if(!home.StartsWith(Path.GetTempPath(),StringComparison.OrdinalIgnoreCase)||Directory.Exists(home))return 3;
   var app=new Application();
   int code=1;
   app.Startup+=async(s,e)=>{
    var web=new WebView2();
    var win=new Window{Content=web,Title="Isolated UI",Width=1360,Height=850,ShowActivated=false,ShowInTaskbar=false,Left=-17000,Top=-17000};
    try{
     win.Show();
     var env=await CoreWebView2Environment.CreateAsync(null,home);
     await web.EnsureCoreWebView2Async(env);core=web.CoreWebView2;
     core.SetVirtualHostNameToFolderMapping("pilot-test.invalid",Path.GetFullPath(args[1]),CoreWebView2HostResourceAccessKind.Deny);
     // Build the test PNGs outside WebView2 so browser canvas allocation does not pollute the samples.
     var pictures=new string[8];
     using(var bitmap=new System.Drawing.Bitmap(2560,1440))
     using(var g=System.Drawing.Graphics.FromImage(bitmap)){
       for(int k=0;k<8;k++){
         g.Clear(System.Drawing.Color.AliceBlue);
         for(int i=0;i<85;i++)g.DrawString("screen "+k+" line "+i+"   "+new string('-',160),System.Drawing.SystemFonts.MessageBoxFont,System.Drawing.Brushes.Navy,12,i*16);
         using(var buf=new MemoryStream()){
           bitmap.Save(buf,System.Drawing.Imaging.ImageFormat.Png);
           pictures[k]="'data:image/png;base64,"+Convert.ToBase64String(buf.ToArray())+"'";
         }
       }
     }
     string thumb;
     using(var tiny=new System.Drawing.Bitmap(80,64))
     using(var buffer=new MemoryStream()){
       using(var g=System.Drawing.Graphics.FromImage(tiny))g.Clear(System.Drawing.Color.AliceBlue);
       tiny.Save(buffer,System.Drawing.Imaging.ImageFormat.Png);
       thumb=Convert.ToBase64String(buffer.ToArray());
     }
     await core.AddScriptToExecuteOnDocumentCreatedAsync("window.thumb='data:image/png;base64,"+thumb+"';window.samples=["+String.Join(",",pictures)+"];"+File.ReadAllText(args[2]));
     core.Navigate("https://pilot-test.invalid/index.html"+(args.Length>3?"?preview":""));
     await Until("document.querySelectorAll('.recent-item').length===12");
     Console.WriteLine("stage,webview_private_MiB,renderer_private_MiB,working_MiB,dom");
     await Measure("board");
     await Script("openCard(0)");
     await Until("document.querySelectorAll('article').length>=30");
     await Measure("single");
     for(int i=1;i<8;i++)await Script("openCard("+i+")");
     await Until("document.querySelectorAll('.pane').length===8&&Array.from(document.querySelectorAll('.pane')).every(n=>n.querySelectorAll('article').length>=12)");
     await Measure("eight");
     await Script("for(let i=0;i<16;i++)document.querySelectorAll('.sessiontab')[i%8].querySelector('button').click()");
     await Measure("switch16");
     for(int i=0;i<8;i++){
       await Script("document.querySelectorAll('.pane')["+i+"].querySelector('[aria-label=截图]').click()");
       await Until("document.querySelectorAll('.pilot-chat-chip').length==="+(i+1));
     }
     await Measure("eightScreenshots");
     await Script("document.querySelectorAll('.pilot-chat-chip button').forEach(b=>b.click())");
     await Until("!document.querySelector('.pilot-chat-chip')");
     await Measure("removed");
     for(int i=0;i<3;i++){
       await Script("document.querySelectorAll('.sessiontab .close').forEach(b=>b.click())");
       await Until("!document.querySelector('.pane')");
       await Measure("close"+i);
       for(int j=0;j<8;j++)await Script("openCard("+j+")");
       await Until("document.querySelectorAll('.pane').length===8&&Array.from(document.querySelectorAll('.pane')).every(n=>n.querySelectorAll('article').length>=12)");
       await Measure("reopen"+i);
     }
     await Script("document.querySelector('.foot button').click()");
     await Until("document.querySelector('.hub')");
     await Measure("settings");
     await Script("document.querySelector('.hub-head button:last-child').click()");
     if(args.Length>3){
       await Until("document.querySelector('.pilot-photo-view img')");
       for(int j=0;j<5;j++){
         await Script("document.querySelector('.pilot-photo-view img').click()");
         await Until("document.querySelector('dialog[open] img')?.naturalWidth");
         if(j==0)await Measure("image");
         await Script("document.querySelector('dialog[open] button[aria-label=关闭大图]')?.click()||document.querySelector('dialog[open]')?.close()");
         await Until("!document.querySelector('dialog[open]')");
       }
       await Measure("imageClosed5");
     }
     await Task.Delay(3200);await Measure("rest");
     code=0;
    }catch(Exception ex){Console.WriteLine(ex.Message);}
    finally{web.Dispose();app.Shutdown();}
   };app.Run();return code;
 }
}