.class public final Lcom/dsh/mobile/QRCodeModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/QRCodeModule$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/dsh/mobile/QRCodeModule$Companion;

.field public static final MAX_SIDE:I = 0x800
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private final executor:Ljava/util/concurrent/ExecutorService;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final scanner$delegate:Lkotlin/Lazy;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/QRCodeModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/QRCodeModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/QRCodeModule;->Companion:Lcom/dsh/mobile/QRCodeModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/QRCodeModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance p1, Lji1;

    .line 10
    .line 11
    const/4 v0, 0x6

    .line 12
    invoke-direct {p1, v0}, Lji1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    new-instance v0, Lxt2;

    .line 16
    .line 17
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    iput-object v0, p0, Lcom/dsh/mobile/QRCodeModule;->scanner$delegate:Lkotlin/Lazy;

    .line 21
    .line 22
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    iput-object p1, p0, Lcom/dsh/mobile/QRCodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 27
    .line 28
    return-void
.end method

.method public static synthetic a(Lkotlin/jvm/functions/Function1;Ljava/lang/Exception;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QRCodeModule;->scanOne$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/lang/Exception;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final applyExifOrientation(Landroid/graphics/Bitmap;I)Landroid/graphics/Bitmap;
    .locals 8

    .line 1
    new-instance v5, Landroid/graphics/Matrix;

    .line 2
    .line 3
    invoke-direct {v5}, Landroid/graphics/Matrix;-><init>()V

    .line 4
    .line 5
    .line 6
    const/high16 p0, 0x42b40000    # 90.0f

    .line 7
    .line 8
    const/high16 v0, 0x43870000    # 270.0f

    .line 9
    .line 10
    const/4 v7, 0x0

    .line 11
    const/high16 v1, 0x3f800000    # 1.0f

    .line 12
    .line 13
    const/high16 v2, -0x40800000    # -1.0f

    .line 14
    .line 15
    packed-switch p2, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    return-object v7

    .line 19
    :pswitch_0
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :pswitch_1
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 24
    .line 25
    .line 26
    invoke-virtual {v5, v2, v1}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :pswitch_2
    invoke-virtual {v5, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :pswitch_3
    invoke-virtual {v5, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 35
    .line 36
    .line 37
    invoke-virtual {v5, v2, v1}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :pswitch_4
    invoke-virtual {v5, v1, v2}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :pswitch_5
    const/high16 p0, 0x43340000    # 180.0f

    .line 46
    .line 47
    invoke-virtual {v5, p0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :pswitch_6
    invoke-virtual {v5, v2, v1}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 52
    .line 53
    .line 54
    :goto_0
    :try_start_0
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    const/4 v6, 0x1

    .line 63
    const/4 v1, 0x0

    .line 64
    const/4 v2, 0x0

    .line 65
    move-object v0, p1

    .line 66
    invoke-static/range {v0 .. v6}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 67
    .line 68
    .line 69
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 70
    return-object p0

    .line 71
    :catch_0
    return-object v7

    .line 72
    nop

    .line 73
    :pswitch_data_0
    .packed-switch 0x2
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static synthetic b(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/QRCodeModule;->scanOne$lambda$0(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/facebook/react/bridge/Promise;Lnc2;[ILcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/QRCodeModule;->decodeWithRetries$nextRound$lambda$0(Lcom/facebook/react/bridge/Promise;Lnc2;[ILcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic d()Lcom/google/mlkit/vision/barcode/BarcodeScanner;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/QRCodeModule;->scanner_delegate$lambda$0()Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private static final decodeQrImage$lambda$0([BLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;)V
    .locals 7

    .line 1
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    iput-boolean v1, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 8
    .line 9
    array-length v1, p0

    .line 10
    const/4 v2, 0x0

    .line 11
    invoke-static {p0, v2, v1, v0}, Landroid/graphics/BitmapFactory;->decodeByteArray([BIILandroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 12
    .line 13
    .line 14
    iget v1, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 15
    .line 16
    const-string v3, "\u8fd9\u5f20\u56fe\u8bfb\u4e0d\u51fa\u6765\uff0c\u6362\u4e00\u5f20\u518d\u8bd5"

    .line 17
    .line 18
    const-string v4, "qr_bad_image"

    .line 19
    .line 20
    if-lez v1, :cond_2

    .line 21
    .line 22
    iget v0, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 23
    .line 24
    if-lez v0, :cond_2

    .line 25
    .line 26
    sget-object v5, Lcom/dsh/mobile/QRCodeModule;->Companion:Lcom/dsh/mobile/QRCodeModule$Companion;

    .line 27
    .line 28
    const/16 v6, 0x800

    .line 29
    .line 30
    invoke-virtual {v5, v1, v0, v6}, Lcom/dsh/mobile/QRCodeModule$Companion;->sampleSizeFor(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    new-instance v1, Landroid/graphics/BitmapFactory$Options;

    .line 35
    .line 36
    invoke-direct {v1}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 37
    .line 38
    .line 39
    iput v0, v1, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 40
    .line 41
    :try_start_0
    array-length v0, p0

    .line 42
    invoke-static {p0, v2, v0, v1}, Landroid/graphics/BitmapFactory;->decodeByteArray([BIILandroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 43
    .line 44
    .line 45
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 46
    goto :goto_0

    .line 47
    :catch_0
    const/4 v0, 0x0

    .line 48
    :goto_0
    if-nez v0, :cond_0

    .line 49
    .line 50
    invoke-interface {p1, v4, v3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_0
    invoke-direct {p2, p0}, Lcom/dsh/mobile/QRCodeModule;->readExifOrientation([B)I

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    invoke-direct {p2, v0, p0}, Lcom/dsh/mobile/QRCodeModule;->applyExifOrientation(Landroid/graphics/Bitmap;I)Landroid/graphics/Bitmap;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    if-eqz p0, :cond_1

    .line 63
    .line 64
    move-object v0, p0

    .line 65
    :cond_1
    invoke-direct {p2, v0, p1}, Lcom/dsh/mobile/QRCodeModule;->decodeWithRetries(Landroid/graphics/Bitmap;Lcom/facebook/react/bridge/Promise;)V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_2
    invoke-interface {p1, v4, v3}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    return-void
.end method

.method private final decodeWithRetries(Landroid/graphics/Bitmap;Lcom/facebook/react/bridge/Promise;)V
    .locals 3

    .line 1
    const/4 v0, 0x2

    .line 2
    const/4 v1, 0x3

    .line 3
    const/4 v2, 0x1

    .line 4
    filled-new-array {v2, v0, v1}, [I

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    new-instance v1, Lnc2;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-static {v1, v0, p2, p0, p1}, Lcom/dsh/mobile/QRCodeModule;->decodeWithRetries$nextRound(Lnc2;[ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private static final decodeWithRetries$nextRound(Lnc2;[ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;)V
    .locals 8

    .line 1
    iget v0, p0, Lnc2;->W:I

    .line 2
    .line 3
    array-length v1, p1

    .line 4
    if-lt v0, v1, :cond_0

    .line 5
    .line 6
    const-string p0, ""

    .line 7
    .line 8
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    aget v1, p1, v0

    .line 13
    .line 14
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    iput v0, p0, Lnc2;->W:I

    .line 17
    .line 18
    new-instance v2, Lp72;

    .line 19
    .line 20
    move-object v3, p0

    .line 21
    move-object v4, p1

    .line 22
    move-object v5, p2

    .line 23
    move-object v6, p3

    .line 24
    move-object v7, p4

    .line 25
    invoke-direct/range {v2 .. v7}, Lp72;-><init>(Lnc2;[ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;)V

    .line 26
    .line 27
    .line 28
    invoke-direct {v6, v7, v1, v2}, Lcom/dsh/mobile/QRCodeModule;->scanTiles(Landroid/graphics/Bitmap;ILkotlin/jvm/functions/Function1;)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method private static final decodeWithRetries$nextRound$lambda$0(Lcom/facebook/react/bridge/Promise;Lnc2;[ILcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;Ljava/lang/String;)Ln13;
    .locals 1

    .line 1
    if-eqz p5, :cond_0

    .line 2
    .line 3
    invoke-interface {p5}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-interface {p0, p5}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    invoke-static {p1, p2, p0, p3, p4}, Lcom/dsh/mobile/QRCodeModule;->decodeWithRetries$nextRound(Lnc2;[ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;)V

    .line 14
    .line 15
    .line 16
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 17
    .line 18
    return-object p0
.end method

.method public static synthetic e(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/QRCodeModule;->scanTiles$step$lambda$0(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f([BLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/QRCodeModule;->decodeQrImage$lambda$0([BLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getScanner()Lcom/google/mlkit/vision/barcode/BarcodeScanner;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/QRCodeModule;->scanner$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 11
    .line 12
    return-object p0
.end method

.method private final readExifOrientation([B)I
    .locals 2

    .line 1
    const/4 p0, 0x1

    .line 2
    :try_start_0
    new-instance v0, Landroid/media/ExifInterface;

    .line 3
    .line 4
    new-instance v1, Ljava/io/ByteArrayInputStream;

    .line 5
    .line 6
    invoke-direct {v1, p1}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    .line 7
    .line 8
    .line 9
    invoke-direct {v0, v1}, Landroid/media/ExifInterface;-><init>(Ljava/io/InputStream;)V

    .line 10
    .line 11
    .line 12
    const-string p1, "Orientation"

    .line 13
    .line 14
    invoke-virtual {v0, p1, p0}, Landroid/media/ExifInterface;->getAttributeInt(Ljava/lang/String;I)I

    .line 15
    .line 16
    .line 17
    move-result p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    :catch_0
    return p0
.end method

.method private final scanOne(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/graphics/Bitmap;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {p1, v0}, Lcom/google/mlkit/vision/common/InputImage;->fromBitmap(Landroid/graphics/Bitmap;I)Lcom/google/mlkit/vision/common/InputImage;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/QRCodeModule;->getScanner()Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-interface {p0, p1}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->process(Lcom/google/mlkit/vision/common/InputImage;)Ljv2;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    new-instance p1, Lq72;

    .line 18
    .line 19
    invoke-direct {p1, p2}, Lq72;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 20
    .line 21
    .line 22
    check-cast p0, Lf24;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object v0, Lpv2;->a:Llg1;

    .line 28
    .line 29
    invoke-virtual {p0, v0, p1}, Lf24;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 30
    .line 31
    .line 32
    new-instance p1, Lq72;

    .line 33
    .line 34
    invoke-direct {p1, p2}, Lq72;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, v0, p1}, Lf24;->b(Ljava/util/concurrent/Executor;Lfz1;)Lf24;

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private static final scanOne$lambda$0(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ljava/lang/Iterable;

    .line 5
    .line 6
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getRawValue()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    const/4 v1, 0x0

    .line 42
    :cond_2
    if-ge v1, p1, :cond_3

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    add-int/lit8 v1, v1, 0x1

    .line 49
    .line 50
    move-object v3, v2

    .line 51
    check-cast v3, Ljava/lang/String;

    .line 52
    .line 53
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    if-lez v3, :cond_2

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_3
    const/4 v2, 0x0

    .line 61
    :goto_1
    invoke-interface {p0, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method private static final scanOne$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/lang/Exception;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p1, 0x0

    .line 5
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final scanTiles(Landroid/graphics/Bitmap;ILkotlin/jvm/functions/Function1;)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/graphics/Bitmap;",
            "I",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move-object/from16 v3, p3

    .line 8
    .line 9
    const/4 v4, 0x1

    .line 10
    if-gt v2, v4, :cond_0

    .line 11
    .line 12
    invoke-direct {v0, v1, v3}, Lcom/dsh/mobile/QRCodeModule;->scanOne(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 17
    .line 18
    .line 19
    move-result v4

    .line 20
    div-int/2addr v4, v2

    .line 21
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    div-int/2addr v5, v2

    .line 26
    int-to-double v6, v4

    .line 27
    const-wide v8, 0x3fb999999999999aL    # 0.1

    .line 28
    .line 29
    .line 30
    .line 31
    .line 32
    mul-double/2addr v6, v8

    .line 33
    double-to-int v6, v6

    .line 34
    int-to-double v10, v5

    .line 35
    mul-double/2addr v10, v8

    .line 36
    double-to-int v7, v10

    .line 37
    new-instance v8, Ljava/util/ArrayList;

    .line 38
    .line 39
    mul-int v9, v2, v2

    .line 40
    .line 41
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 42
    .line 43
    .line 44
    const/4 v10, 0x0

    .line 45
    :goto_0
    if-ge v10, v2, :cond_7

    .line 46
    .line 47
    const/4 v11, 0x0

    .line 48
    :cond_1
    :goto_1
    if-ge v11, v2, :cond_6

    .line 49
    .line 50
    mul-int v12, v11, v4

    .line 51
    .line 52
    sub-int/2addr v12, v6

    .line 53
    if-gez v12, :cond_2

    .line 54
    .line 55
    const/4 v12, 0x0

    .line 56
    :cond_2
    mul-int v13, v10, v5

    .line 57
    .line 58
    sub-int/2addr v13, v7

    .line 59
    if-gez v13, :cond_3

    .line 60
    .line 61
    const/4 v13, 0x0

    .line 62
    :cond_3
    add-int/lit8 v11, v11, 0x1

    .line 63
    .line 64
    mul-int v14, v11, v4

    .line 65
    .line 66
    add-int/2addr v14, v6

    .line 67
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 68
    .line 69
    .line 70
    move-result v15

    .line 71
    if-le v14, v15, :cond_4

    .line 72
    .line 73
    move v14, v15

    .line 74
    :cond_4
    add-int/lit8 v15, v10, 0x1

    .line 75
    .line 76
    mul-int/2addr v15, v5

    .line 77
    add-int/2addr v15, v7

    .line 78
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 79
    .line 80
    .line 81
    move-result v9

    .line 82
    if-le v15, v9, :cond_5

    .line 83
    .line 84
    move v15, v9

    .line 85
    :cond_5
    sub-int/2addr v14, v12

    .line 86
    const/16 v9, 0x10

    .line 87
    .line 88
    if-lt v14, v9, :cond_1

    .line 89
    .line 90
    sub-int/2addr v15, v13

    .line 91
    if-lt v15, v9, :cond_1

    .line 92
    .line 93
    invoke-static {v1, v12, v13, v14, v15}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIII)Landroid/graphics/Bitmap;

    .line 94
    .line 95
    .line 96
    move-result-object v9

    .line 97
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_6
    add-int/lit8 v10, v10, 0x1

    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_7
    new-instance v1, Lnc2;

    .line 105
    .line 106
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 107
    .line 108
    .line 109
    invoke-static {v1, v8, v3, v0}, Lcom/dsh/mobile/QRCodeModule;->scanTiles$step(Lnc2;Ljava/util/ArrayList;Lkotlin/jvm/functions/Function1;Lcom/dsh/mobile/QRCodeModule;)V

    .line 110
    .line 111
    .line 112
    return-void
.end method

.method private static final scanTiles$step(Lnc2;Ljava/util/ArrayList;Lkotlin/jvm/functions/Function1;Lcom/dsh/mobile/QRCodeModule;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lnc2;",
            "Ljava/util/ArrayList<",
            "Landroid/graphics/Bitmap;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/dsh/mobile/QRCodeModule;",
            ")V"
        }
    .end annotation

    .line 1
    iget v0, p0, Lnc2;->W:I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-lt v0, v1, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    invoke-interface {p2, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget v0, p0, Lnc2;->W:I

    .line 15
    .line 16
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    move-object v2, v0

    .line 24
    check-cast v2, Landroid/graphics/Bitmap;

    .line 25
    .line 26
    iget v0, p0, Lnc2;->W:I

    .line 27
    .line 28
    add-int/lit8 v0, v0, 0x1

    .line 29
    .line 30
    iput v0, p0, Lnc2;->W:I

    .line 31
    .line 32
    new-instance v1, Lp72;

    .line 33
    .line 34
    move-object v4, p0

    .line 35
    move-object v5, p1

    .line 36
    move-object v3, p2

    .line 37
    move-object v6, p3

    .line 38
    invoke-direct/range {v1 .. v6}, Lp72;-><init>(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;)V

    .line 39
    .line 40
    .line 41
    invoke-direct {v6, v2, v1}, Lcom/dsh/mobile/QRCodeModule;->scanOne(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;)V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method private static final scanTiles$step$lambda$0(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->recycle()V

    .line 2
    .line 3
    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    invoke-interface {p5}, Ljava/lang/CharSequence;->length()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-interface {p1, p5}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    invoke-static {p2, p3, p1, p4}, Lcom/dsh/mobile/QRCodeModule;->scanTiles$step(Lnc2;Ljava/util/ArrayList;Lkotlin/jvm/functions/Function1;Lcom/dsh/mobile/QRCodeModule;)V

    .line 17
    .line 18
    .line 19
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 20
    .line 21
    return-object p0
.end method

.method private static final scanner_delegate$lambda$0()Lcom/google/mlkit/vision/barcode/BarcodeScanner;
    .locals 3

    .line 1
    new-instance v0, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    new-array v1, v1, [I

    .line 8
    .line 9
    const/16 v2, 0x100

    .line 10
    .line 11
    invoke-virtual {v0, v2, v1}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->setBarcodeFormats(I[I)Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->build()Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-static {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScanning;->getClient(Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions;)Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    return-object v0
.end method


# virtual methods
.method public final decodeQrImage(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    const-string v0, "\u8fd9\u5f20\u56fe\u8bfb\u4e0d\u51fa\u6765\uff0c\u6362\u4e00\u5f20\u518d\u8bd5"

    .line 2
    .line 3
    const-string v1, "qr_bad_data"

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    :try_start_0
    invoke-static {p1, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 13
    .line 14
    .line 15
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    array-length v2, p1

    .line 20
    if-nez v2, :cond_0

    .line 21
    .line 22
    invoke-interface {p2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/QRCodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 27
    .line 28
    new-instance v1, Li72;

    .line 29
    .line 30
    const/4 v2, 0x1

    .line 31
    invoke-direct {v1, p1, p2, p0, v2}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 32
    .line 33
    .line 34
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :catch_0
    move-exception p0

    .line 39
    invoke-interface {p2, v1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHQRCode"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/QRCodeModule;->getScanner()Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->close()V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/QRCodeModule;->executor:Ljava/util/concurrent/ExecutorService;

    .line 9
    .line 10
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 11
    .line 12
    .line 13
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 14
    .line 15
    .line 16
    return-void
.end method
