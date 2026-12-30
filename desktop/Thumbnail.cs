using System;
using System.IO;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Imaging;

// A single bounded decode in a separate process. Input and output are pipes,
// with no filesystem arguments or access to a phone-supplied path.
internal static class Thumbnail {
  // Favour full detail. The budget targets a smaller payload than the
  // source, with a hard cap so it still fits the encrypted JSON response.
  const int Limit = 1024*1024;
  const int LongEdge = 4096;
  static byte[] Encode(BitmapSource src, int quality) {
    BitmapEncoder encoder;
    if (quality==0) encoder=new PngBitmapEncoder();
    else encoder=new JpegBitmapEncoder {QualityLevel=quality};
    encoder.Frames.Add(BitmapFrame.Create(src));
    using (var output=new MemoryStream()) {
      encoder.Save(output);
      return output.ToArray();
    }
  }
  static byte[] Compress(BitmapSource src,long length,bool png) {
    int target=(int)Math.Min(Limit,Math.Max(16384,length*9/10));
    byte[] best=null;
    // Preserve transparency and small text losslessly when PNG already fits.
    if (png && (long)src.PixelWidth*src.PixelHeight<=5000000) {
      best=Encode(src,0);
      if (best.Length<=target) return best;
    }
    for(int pass=0;pass<5;pass++) {
      byte[] jpeg=Encode(src,90);
      if (best==null || jpeg.Length<best.Length) best=jpeg;
      if (best.Length<=target) return best;
      if (jpeg.Length<=target*2) {
        foreach(int quality in new[]{85,80}) {
          jpeg=Encode(src,quality);
          if (jpeg.Length<best.Length) best=jpeg;
          if (best.Length<=target) return best;
        }
      }
      if (best.Length<=Limit && (pass>0 || Math.Max(src.PixelWidth,src.PixelHeight)<=480)) return best;
      double scale=Math.Max(0.25,Math.Min(0.9,Math.Sqrt((double)target/jpeg.Length)*0.92));
      if (best.Length<=Limit) scale=Math.Max(0.8,scale);
      src=new TransformedBitmap(src,new ScaleTransform(scale,scale));
    }
    if (best.Length>Limit) throw new InvalidDataException();
    return best;
  }
  [STAThread]
  static int Main() {
    try {
      using (var input = Console.OpenStandardInput())
      using (var stream = new MemoryStream()) {
        var buffer = new byte[65536];
        int n;
        while ((n=input.Read(buffer,0,buffer.Length))>0) {
          if (stream.Length+n>32*1024*1024) return 2;
          stream.Write(buffer,0,n);
        }
        stream.Position=0;
        var frame=BitmapDecoder.Create(stream,BitmapCreateOptions.DelayCreation |
          BitmapCreateOptions.IgnoreColorProfile,BitmapCacheOption.None).Frames[0];
        int w=frame.PixelWidth,h=frame.PixelHeight;
        if (w<1 || h<1 || w>30000 || h>30000 || (long)w*h>100000000) return 3;
        int orientation=1;
        try {
          var meta=frame.Metadata as BitmapMetadata;
          if (meta!=null) orientation=Convert.ToInt32(meta.GetQuery("/app1/ifd/{ushort=274}"));
        } catch { }
        stream.Position=0;
        var bitmap=new BitmapImage();
        bitmap.BeginInit();
        bitmap.CacheOption=BitmapCacheOption.OnLoad;
        bitmap.CreateOptions=BitmapCreateOptions.IgnoreColorProfile;
        bitmap.StreamSource=stream;
        if (Math.Max(w,h)>LongEdge) {
          if (w>=h) bitmap.DecodePixelWidth=LongEdge;
          else bitmap.DecodePixelHeight=LongEdge;
        }
        bitmap.EndInit();
        BitmapSource src=bitmap;
        if (orientation>=2 && orientation<=8) {
          var transform=new TransformGroup();
          if (orientation==2 || orientation==4 || orientation==5 || orientation==7)
            transform.Children.Add(new ScaleTransform(-1,1));
          int angle=orientation==3 || orientation==4 ? 180 :
            orientation==5 || orientation==8 ? 270 : orientation==6 || orientation==7 ? 90 : 0;
          transform.Children.Add(new RotateTransform(angle));
          src=new TransformedBitmap(src,transform);
        }
        var encoded=Compress(src,stream.Length,frame.Decoder is PngBitmapDecoder);
        Console.OpenStandardOutput().Write(encoded,0,encoded.Length);
      }
      return 0;
    } catch { return 1; }
  }
}
