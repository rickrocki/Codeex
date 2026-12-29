.class public final Leo2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpr1;
.implements Lw10;
.implements Ld72;
.implements Ltz0;
.implements Landroidx/activity/result/ActivityResultCallback;
.implements Lmb;
.implements Lz60;
.implements Lr42;
.implements Lit0;
.implements Lzx2;


# static fields
.field public static final Y:Leo2;

.field public static final Z:Leo2;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Leo2;

    .line 2
    .line 3
    const-string v1, "VERTICAL"

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v0, v1, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Leo2;->Y:Leo2;

    .line 10
    .line 11
    new-instance v0, Leo2;

    .line 12
    .line 13
    const-string v1, "HORIZONTAL"

    .line 14
    .line 15
    invoke-direct {v0, v1, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Leo2;->Z:Leo2;

    .line 19
    .line 20
    return-void
.end method

.method public constructor <init>(B)V
    .locals 1

    .line 1
    iput-byte p1, p0, Leo2;->W:B

    .line 2
    .line 3
    sparse-switch p1, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance p1, Lju1;

    .line 10
    .line 11
    invoke-direct {p1}, Lju1;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    .line 15
    .line 16
    return-void

    .line 17
    :sswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    .line 26
    .line 27
    return-void

    .line 28
    :sswitch_1
    const-class p1, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    .line 29
    .line 30
    invoke-static {}, Lxe0;->a()Lf82;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {v0, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    check-cast p1, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    .line 39
    .line 40
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    .line 44
    .line 45
    return-void

    .line 46
    nop

    .line 47
    :sswitch_data_0
    .sparse-switch
        0x14 -> :sswitch_1
        0x17 -> :sswitch_0
    .end sparse-switch
.end method

.method public synthetic constructor <init>(BZ)V
    .locals 0

    .line 53
    iput-byte p1, p0, Leo2;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Landroid/net/Uri;Landroid/content/ClipDescription;Landroid/net/Uri;)V
    .locals 2

    const/16 v0, 0x11

    iput-byte v0, p0, Leo2;->W:B

    .line 58
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 59
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x19

    if-lt v0, v1, :cond_0

    .line 60
    new-instance v0, Lze1;

    invoke-direct {v0, p1, p2, p3}, Lze1;-><init>(Landroid/net/Uri;Landroid/content/ClipDescription;Landroid/net/Uri;)V

    iput-object v0, p0, Leo2;->X:Ljava/lang/Object;

    goto :goto_0

    .line 61
    :cond_0
    new-instance v0, Lag3;

    const/16 v1, 0xf

    invoke-direct {v0, p1, p2, p3, v1}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    iput-object v0, p0, Leo2;->X:Ljava/lang/Object;

    :goto_0
    return-void
.end method

.method public constructor <init>(Landroid/widget/EditText;)V
    .locals 1

    const/16 v0, 0xc

    iput-byte v0, p0, Leo2;->W:B

    .line 56
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 57
    new-instance v0, Lmj3;

    invoke-direct {v0, p1}, Lmj3;-><init>(Landroid/widget/EditText;)V

    iput-object v0, p0, Leo2;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lf82;)V
    .locals 1

    const/16 v0, 0x10

    iput-byte v0, p0, Leo2;->W:B

    .line 54
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 55
    new-instance v0, La93;

    invoke-direct {v0, p1}, La93;-><init>(Lf82;)V

    iput-object v0, p0, Leo2;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lg43;)V
    .locals 9

    const/16 v0, 0x1c

    iput-byte v0, p0, Leo2;->W:B

    .line 62
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 63
    new-instance v1, Ljava/util/concurrent/ThreadPoolExecutor;

    .line 64
    new-instance v7, Ljava/util/concurrent/SynchronousQueue;

    invoke-direct {v7}, Ljava/util/concurrent/SynchronousQueue;-><init>()V

    const/4 v2, 0x0

    const v3, 0x7fffffff

    const-wide/16 v4, 0x3c

    .line 65
    sget-object v6, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    move-object v8, p1

    invoke-direct/range {v1 .. v8}, Ljava/util/concurrent/ThreadPoolExecutor;-><init>(IIJLjava/util/concurrent/TimeUnit;Ljava/util/concurrent/BlockingQueue;Ljava/util/concurrent/ThreadFactory;)V

    iput-object v1, p0, Leo2;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Liw1;)V
    .locals 2

    const/16 p1, 0xb

    iput-byte p1, p0, Leo2;->W:B

    .line 49
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 50
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 51
    new-instance v0, Lhb0;

    const/4 v1, 0x2

    invoke-direct {v0, p1, v1}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 52
    iput-object v0, p0, Leo2;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 47
    iput-byte p2, p0, Leo2;->W:B

    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Ljava/net/CookieHandler;)V
    .locals 1

    const/16 v0, 0x12

    iput-byte v0, p0, Leo2;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    return-void
.end method

.method private final o(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    return-void
.end method

.method public static r(Lse;)Lbf;
    .locals 13

    .line 1
    iget-object v0, p0, Lse;->a:Lbf;

    .line 2
    .line 3
    iget-object v1, v0, Lbf;->a:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lcd1;

    .line 6
    .line 7
    iget-object v2, v0, Lbf;->e:Landroid/graphics/Rect;

    .line 8
    .line 9
    :try_start_0
    iget p0, p0, Lse;->b:I

    .line 10
    .line 11
    iget v3, v0, Lbf;->f:I

    .line 12
    .line 13
    invoke-static {v1, v2, p0, v3}, Lzz1;->e(Lcd1;Landroid/graphics/Rect;II)[B

    .line 14
    .line 15
    .line 16
    move-result-object v5
    :try_end_0
    .catch Lpd1; {:try_start_0 .. :try_end_0} :catch_1

    .line 17
    const/4 p0, 0x0

    .line 18
    :try_start_1
    new-instance v1, Ljava/io/ByteArrayInputStream;

    .line 19
    .line 20
    invoke-direct {v1, v5}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    .line 21
    .line 22
    .line 23
    new-instance v6, Llo0;

    .line 24
    .line 25
    new-instance v3, Lxo0;

    .line 26
    .line 27
    invoke-direct {v3, v1}, Lxo0;-><init>(Ljava/io/InputStream;)V

    .line 28
    .line 29
    .line 30
    invoke-direct {v6, v3}, Llo0;-><init>(Lxo0;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 31
    .line 32
    .line 33
    new-instance v8, Landroid/util/Size;

    .line 34
    .line 35
    invoke-virtual {v2}, Landroid/graphics/Rect;->width()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-virtual {v2}, Landroid/graphics/Rect;->height()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    invoke-direct {v8, v1, v3}, Landroid/util/Size;-><init>(II)V

    .line 44
    .line 45
    .line 46
    new-instance v9, Landroid/graphics/Rect;

    .line 47
    .line 48
    invoke-virtual {v2}, Landroid/graphics/Rect;->width()I

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    invoke-virtual {v2}, Landroid/graphics/Rect;->height()I

    .line 53
    .line 54
    .line 55
    move-result v3

    .line 56
    invoke-direct {v9, p0, p0, v1, v3}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 57
    .line 58
    .line 59
    iget v10, v0, Lbf;->f:I

    .line 60
    .line 61
    iget-object p0, v0, Lbf;->g:Landroid/graphics/Matrix;

    .line 62
    .line 63
    sget-object v1, Lwy2;->a:Landroid/graphics/RectF;

    .line 64
    .line 65
    new-instance v11, Landroid/graphics/Matrix;

    .line 66
    .line 67
    invoke-direct {v11, p0}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 68
    .line 69
    .line 70
    iget p0, v2, Landroid/graphics/Rect;->left:I

    .line 71
    .line 72
    neg-int p0, p0

    .line 73
    int-to-float p0, p0

    .line 74
    iget v1, v2, Landroid/graphics/Rect;->top:I

    .line 75
    .line 76
    neg-int v1, v1

    .line 77
    int-to-float v1, v1

    .line 78
    invoke-virtual {v11, p0, v1}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 79
    .line 80
    .line 81
    iget-object v12, v0, Lbf;->h:Lyq;

    .line 82
    .line 83
    new-instance v4, Lbf;

    .line 84
    .line 85
    const/16 v7, 0x100

    .line 86
    .line 87
    invoke-direct/range {v4 .. v12}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 88
    .line 89
    .line 90
    return-object v4

    .line 91
    :catch_0
    move-exception v0

    .line 92
    new-instance v1, Lcc1;

    .line 93
    .line 94
    const-string v2, "Failed to extract Exif from YUV-generated JPEG"

    .line 95
    .line 96
    invoke-direct {v1, v2, p0, v0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 97
    .line 98
    .line 99
    throw v1

    .line 100
    :catch_1
    move-exception v0

    .line 101
    move-object p0, v0

    .line 102
    new-instance v0, Lcc1;

    .line 103
    .line 104
    const/4 v1, 0x1

    .line 105
    const-string v2, "Failed to encode the image to JPEG."

    .line 106
    .line 107
    invoke-direct {v0, v2, v1, p0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 108
    .line 109
    .line 110
    throw v0
.end method

.method public static u(Leo2;Ld72;)V
    .locals 1

    .line 1
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ld72;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iput-object p1, p0, Leo2;->X:Ljava/lang/Object;

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 11
    .line 12
    invoke-direct {p0}, Ljava/lang/IllegalStateException;-><init>()V

    .line 13
    .line 14
    .line 15
    throw p0
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    iget-byte v0, p0, Leo2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    sparse-switch v0, :sswitch_data_0

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :sswitch_0
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Ldc2;

    .line 12
    .line 13
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 14
    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    move v1, v2

    .line 18
    :cond_0
    const-string v0, "In-progress recording shouldn\'t be null"

    .line 19
    .line 20
    invoke-static {v0, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-nez v0, :cond_2

    .line 28
    .line 29
    new-instance v0, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string v1, "Encodings end with error: "

    .line 32
    .line 33
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-string v1, "Recorder"

    .line 44
    .line 45
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    iget-object v0, p0, Ldc2;->G:Lcc;

    .line 49
    .line 50
    if-nez v0, :cond_1

    .line 51
    .line 52
    const/16 v0, 0x8

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_1
    const/4 v0, 0x6

    .line 56
    :goto_0
    invoke-virtual {p0, v0, p1}, Ldc2;->l(ILjava/lang/Throwable;)V

    .line 57
    .line 58
    .line 59
    :cond_2
    return-void

    .line 60
    :sswitch_1
    instance-of v0, p1, Landroid/media/MediaCodec$CodecException;

    .line 61
    .line 62
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast p0, La93;

    .line 65
    .line 66
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast p0, Lbm0;

    .line 69
    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    check-cast p1, Landroid/media/MediaCodec$CodecException;

    .line 73
    .line 74
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    invoke-virtual {p0, v0, v2, p1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_3
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    invoke-virtual {p0, v0, v1, p1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 87
    .line 88
    .line 89
    :goto_1
    return-void

    .line 90
    nop

    .line 91
    :sswitch_data_0
    .sparse-switch
        0xd -> :sswitch_1
        0x16 -> :sswitch_0
    .end sparse-switch
.end method

.method public final a(Lwq1;Z)V
    .locals 8

    .line 1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lj8;

    .line 4
    .line 5
    invoke-virtual {p1}, Lwq1;->k()Lwq1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const/4 v1, 0x0

    .line 10
    const/4 v2, 0x1

    .line 11
    if-eq v0, p1, :cond_0

    .line 12
    .line 13
    move v3, v2

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move v3, v1

    .line 16
    :goto_0
    if-eqz v3, :cond_1

    .line 17
    .line 18
    move-object p1, v0

    .line 19
    :cond_1
    iget-object v4, p0, Lj8;->H0:[Li8;

    .line 20
    .line 21
    if-eqz v4, :cond_2

    .line 22
    .line 23
    array-length v5, v4

    .line 24
    goto :goto_1

    .line 25
    :cond_2
    move v5, v1

    .line 26
    :goto_1
    if-ge v1, v5, :cond_4

    .line 27
    .line 28
    aget-object v6, v4, v1

    .line 29
    .line 30
    if-eqz v6, :cond_3

    .line 31
    .line 32
    iget-object v7, v6, Li8;->h:Lwq1;

    .line 33
    .line 34
    if-eq v7, p1, :cond_5

    .line 35
    .line 36
    :cond_3
    add-int/lit8 v1, v1, 0x1

    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_4
    const/4 v6, 0x0

    .line 40
    :cond_5
    if-eqz v6, :cond_7

    .line 41
    .line 42
    if-eqz v3, :cond_6

    .line 43
    .line 44
    iget p1, v6, Li8;->a:I

    .line 45
    .line 46
    invoke-virtual {p0, p1, v6, v0}, Lj8;->r(ILi8;Lwq1;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p0, v6, v2}, Lj8;->t(Li8;Z)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_6
    invoke-virtual {p0, v6, p2}, Lj8;->t(Li8;Z)V

    .line 54
    .line 55
    .line 56
    :cond_7
    return-void
.end method

.method public final apply(Ljava/lang/Object;)Lom1;
    .locals 0

    .line 1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lnz0;

    .line 4
    .line 5
    invoke-interface {p0, p1}, Lnz0;->apply(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0}, Lxf2;->e(Ljava/lang/Object;)Lud1;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final b(Lct2;)V
    .locals 6

    .line 1
    invoke-static {}, Lny3;->b()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lh52;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-static {v0}, Luj3;->d(Landroid/content/Context;)Ljava/util/concurrent/Executor;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    new-instance v1, Lpl0;

    .line 20
    .line 21
    const/16 v2, 0x1c

    .line 22
    .line 23
    invoke-direct {v1, p0, p1, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    const-string v0, "PreviewView"

    .line 31
    .line 32
    const-string v1, "Surface requested by Preview."

    .line 33
    .line 34
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p1, Lct2;->e:Lgt;

    .line 38
    .line 39
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v1, Lh52;

    .line 42
    .line 43
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    iput-object v2, v1, Lh52;->h0:Ldt;

    .line 48
    .line 49
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast v1, Lh52;

    .line 52
    .line 53
    iget-object v1, v1, Lh52;->g0:Lj52;

    .line 54
    .line 55
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-interface {v2}, Ldt;->H()Landroid/graphics/Rect;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    new-instance v3, Landroid/util/Rational;

    .line 67
    .line 68
    invoke-virtual {v2}, Landroid/graphics/Rect;->width()I

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    invoke-virtual {v2}, Landroid/graphics/Rect;->height()I

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    invoke-direct {v3, v4, v5}, Landroid/util/Rational;-><init>(II)V

    .line 77
    .line 78
    .line 79
    iput-object v3, v1, Los1;->a:Landroid/util/Rational;

    .line 80
    .line 81
    monitor-enter v1

    .line 82
    :try_start_0
    iput-object v2, v1, Lj52;->c:Landroid/graphics/Rect;

    .line 83
    .line 84
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 86
    .line 87
    check-cast v1, Lh52;

    .line 88
    .line 89
    invoke-virtual {v1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    invoke-static {v1}, Luj3;->d(Landroid/content/Context;)Ljava/util/concurrent/Executor;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    new-instance v2, Lu80;

    .line 98
    .line 99
    invoke-direct {v2, p0, v0, p1}, Lu80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1, v1, v2}, Lct2;->b(Ljava/util/concurrent/Executor;Lbt2;)V

    .line 103
    .line 104
    .line 105
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 106
    .line 107
    check-cast v1, Lh52;

    .line 108
    .line 109
    iget-object v2, v1, Lh52;->a0:Li52;

    .line 110
    .line 111
    iget-object v1, v1, Lh52;->W:Le52;

    .line 112
    .line 113
    instance-of v2, v2, Lgt2;

    .line 114
    .line 115
    if-eqz v2, :cond_1

    .line 116
    .line 117
    invoke-static {p1, v1}, Lh52;->b(Lct2;Le52;)Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-eqz v1, :cond_3

    .line 122
    .line 123
    :cond_1
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v1, Lh52;

    .line 126
    .line 127
    iget-object v2, v1, Lh52;->W:Le52;

    .line 128
    .line 129
    invoke-static {p1, v2}, Lh52;->b(Lct2;Le52;)Z

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    iget-object v3, p0, Leo2;->X:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast v3, Lh52;

    .line 136
    .line 137
    iget-object v4, v3, Lh52;->c0:Ld52;

    .line 138
    .line 139
    if-eqz v2, :cond_2

    .line 140
    .line 141
    new-instance v2, Lqw2;

    .line 142
    .line 143
    invoke-direct {v2, v3, v4}, Li52;-><init>(Landroid/widget/FrameLayout;Ld52;)V

    .line 144
    .line 145
    .line 146
    const/4 v3, 0x0

    .line 147
    iput-boolean v3, v2, Lqw2;->i:Z

    .line 148
    .line 149
    new-instance v3, Ljava/util/concurrent/atomic/AtomicReference;

    .line 150
    .line 151
    invoke-direct {v3}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 152
    .line 153
    .line 154
    iput-object v3, v2, Lqw2;->k:Ljava/util/concurrent/atomic/AtomicReference;

    .line 155
    .line 156
    goto :goto_0

    .line 157
    :cond_2
    new-instance v2, Lgt2;

    .line 158
    .line 159
    invoke-direct {v2, v3, v4}, Lgt2;-><init>(Landroid/widget/FrameLayout;Ld52;)V

    .line 160
    .line 161
    .line 162
    :goto_0
    iput-object v2, v1, Lh52;->a0:Li52;

    .line 163
    .line 164
    :cond_3
    new-instance v1, Lc52;

    .line 165
    .line 166
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 167
    .line 168
    .line 169
    move-result-object v2

    .line 170
    iget-object v3, p0, Leo2;->X:Ljava/lang/Object;

    .line 171
    .line 172
    check-cast v3, Lh52;

    .line 173
    .line 174
    iget-object v4, v3, Lh52;->e0:Lbu1;

    .line 175
    .line 176
    iget-object v3, v3, Lh52;->a0:Li52;

    .line 177
    .line 178
    invoke-direct {v1, v2, v4, v3}, Lc52;-><init>(Ldt;Lbu1;Li52;)V

    .line 179
    .line 180
    .line 181
    iget-object v2, p0, Leo2;->X:Ljava/lang/Object;

    .line 182
    .line 183
    check-cast v2, Lh52;

    .line 184
    .line 185
    iget-object v2, v2, Lh52;->f0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 186
    .line 187
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    invoke-interface {v0}, Lgt;->h()Lix1;

    .line 191
    .line 192
    .line 193
    move-result-object v2

    .line 194
    iget-object v3, p0, Leo2;->X:Ljava/lang/Object;

    .line 195
    .line 196
    check-cast v3, Lh52;

    .line 197
    .line 198
    invoke-virtual {v3}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 199
    .line 200
    .line 201
    move-result-object v3

    .line 202
    invoke-static {v3}, Luj3;->d(Landroid/content/Context;)Ljava/util/concurrent/Executor;

    .line 203
    .line 204
    .line 205
    move-result-object v3

    .line 206
    invoke-interface {v2, v3, v1}, Lix1;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 207
    .line 208
    .line 209
    iget-object v2, p0, Leo2;->X:Ljava/lang/Object;

    .line 210
    .line 211
    check-cast v2, Lh52;

    .line 212
    .line 213
    iget-object v2, v2, Lh52;->a0:Li52;

    .line 214
    .line 215
    new-instance v3, Lu80;

    .line 216
    .line 217
    invoke-direct {v3, p0, v1, v0}, Lu80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v2, p1, v3}, Li52;->e(Lct2;Lu80;)V

    .line 221
    .line 222
    .line 223
    iget-object p1, p0, Leo2;->X:Ljava/lang/Object;

    .line 224
    .line 225
    check-cast p1, Lh52;

    .line 226
    .line 227
    iget-object v0, p1, Lh52;->b0:Lqi2;

    .line 228
    .line 229
    invoke-virtual {p1, v0}, Landroid/view/ViewGroup;->indexOfChild(Landroid/view/View;)I

    .line 230
    .line 231
    .line 232
    move-result p1

    .line 233
    const/4 v0, -0x1

    .line 234
    if-ne p1, v0, :cond_4

    .line 235
    .line 236
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 237
    .line 238
    check-cast p0, Lh52;

    .line 239
    .line 240
    iget-object p1, p0, Lh52;->b0:Lqi2;

    .line 241
    .line 242
    invoke-virtual {p0, p1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 243
    .line 244
    .line 245
    :cond_4
    return-void

    .line 246
    :goto_1
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 247
    throw p0

    .line 248
    :catchall_0
    move-exception p0

    .line 249
    goto :goto_1
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 3

    .line 1
    check-cast p1, Lf3;

    .line 2
    .line 3
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Landroidx/fragment/app/x;

    .line 6
    .line 7
    iget-object v1, v0, Landroidx/fragment/app/x;->F:Ljava/util/ArrayDeque;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->pollLast()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    check-cast v1, Lnw0;

    .line 14
    .line 15
    const-string v2, "FragmentManager"

    .line 16
    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    new-instance p1, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const-string v0, "No Activities were started for result for "

    .line 22
    .line 23
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_0
    iget-object p0, v1, Lnw0;->W:Ljava/lang/String;

    .line 38
    .line 39
    iget v1, v1, Lnw0;->X:I

    .line 40
    .line 41
    iget-object v0, v0, Landroidx/fragment/app/x;->c:Landroidx/fragment/app/b0;

    .line 42
    .line 43
    invoke-virtual {v0, p0}, Landroidx/fragment/app/b0;->c(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    if-nez v0, :cond_1

    .line 48
    .line 49
    const-string p1, "Activity result delivered for unknown Fragment "

    .line 50
    .line 51
    invoke-static {p1, p0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-void

    .line 55
    :cond_1
    iget p0, p1, Lf3;->W:I

    .line 56
    .line 57
    iget-object p1, p1, Lf3;->X:Landroid/content/Intent;

    .line 58
    .line 59
    invoke-virtual {v0, v1, p0, p1}, Landroidx/fragment/app/Fragment;->onActivityResult(IILandroid/content/Intent;)V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Leo2;->W:B

    .line 2
    .line 3
    sparse-switch v0, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Ljava/lang/Void;

    .line 7
    .line 8
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lps2;

    .line 11
    .line 12
    invoke-virtual {p0}, Lps2;->run()V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :sswitch_0
    check-cast p1, Ljava/util/List;

    .line 17
    .line 18
    const-string p1, "Recorder"

    .line 19
    .line 20
    const-string v0, "Encodings end successfully."

    .line 21
    .line 22
    invoke-static {p1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast p0, Ldc2;

    .line 28
    .line 29
    iget-byte p1, p0, Ldc2;->X:B

    .line 30
    .line 31
    iget-object v0, p0, Ldc2;->Y:Ljava/lang/Exception;

    .line 32
    .line 33
    invoke-virtual {p0, p1, v0}, Ldc2;->l(ILjava/lang/Throwable;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :sswitch_1
    check-cast p1, Ljava/lang/Void;

    .line 38
    .line 39
    return-void

    .line 40
    nop

    .line 41
    :sswitch_data_0
    .sparse-switch
        0xd -> :sswitch_1
        0x16 -> :sswitch_0
    .end sparse-switch
.end method

.method public final e(Loo1;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {p0, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    new-instance v2, Ljava/util/TreeMap;

    .line 25
    .line 26
    invoke-direct {v2}, Ljava/util/TreeMap;-><init>()V

    .line 27
    .line 28
    .line 29
    invoke-interface {p0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    :cond_0
    check-cast v2, Ljava/util/TreeMap;

    .line 33
    .line 34
    invoke-interface {v2, v0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    if-eqz p0, :cond_1

    .line 39
    .line 40
    new-instance p0, Ljava/lang/StringBuilder;

    .line 41
    .line 42
    const-string v1, "Overriding migration "

    .line 43
    .line 44
    invoke-direct {p0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v2, v0}, Ljava/util/TreeMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string v1, " with "

    .line 55
    .line 56
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    const-string v1, "ROOM"

    .line 67
    .line 68
    invoke-static {v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 69
    .line 70
    .line 71
    :cond_1
    invoke-interface {v2, v0, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    return-void
.end method

.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Lv;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lv;

    .line 7
    .line 8
    iget v1, v0, Lv;->Z:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lv;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lv;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lv;-><init>(Leo2;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lv;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lv;->Z:I

    .line 28
    .line 29
    sget-object v2, Ln13;->a:Ln13;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    if-eqz v1, :cond_2

    .line 33
    .line 34
    if-ne v1, v3, :cond_1

    .line 35
    .line 36
    iget-object p0, v0, Lv;->W:Lch2;

    .line 37
    .line 38
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 39
    .line 40
    .line 41
    goto :goto_1

    .line 42
    :catchall_0
    move-exception p1

    .line 43
    goto :goto_3

    .line 44
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 45
    .line 46
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    const/4 p0, 0x0

    .line 50
    return-object p0

    .line 51
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    new-instance p2, Lch2;

    .line 55
    .line 56
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-direct {p2, p1, v1}, Lch2;-><init>(Ljt0;Lg70;)V

    .line 61
    .line 62
    .line 63
    :try_start_1
    iput-object p2, v0, Lv;->W:Lch2;

    .line 64
    .line 65
    iput v3, v0, Lv;->Z:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 66
    .line 67
    :try_start_2
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p0, Lkotlin/jvm/functions/Function2;

    .line 70
    .line 71
    invoke-interface {p0, p2, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 75
    sget-object p1, Lq70;->W:Lq70;

    .line 76
    .line 77
    if-eq p0, p1, :cond_3

    .line 78
    .line 79
    move-object p0, v2

    .line 80
    :cond_3
    if-ne p0, p1, :cond_4

    .line 81
    .line 82
    return-object p1

    .line 83
    :cond_4
    move-object p0, p2

    .line 84
    :goto_1
    invoke-virtual {p0}, Ls60;->releaseIntercepted()V

    .line 85
    .line 86
    .line 87
    return-object v2

    .line 88
    :catchall_1
    move-exception p0

    .line 89
    move-object p1, p0

    .line 90
    :goto_2
    move-object p0, p2

    .line 91
    goto :goto_3

    .line 92
    :catchall_2
    move-exception p1

    .line 93
    goto :goto_2

    .line 94
    :goto_3
    invoke-virtual {p0}, Ls60;->releaseIntercepted()V

    .line 95
    .line 96
    .line 97
    throw p1
.end method

.method public final g(Lag3;)Loz;
    .locals 18

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    const-string v1, "TransportRuntime.CctTransportBackend"

    .line 4
    .line 5
    move-object/from16 v2, p0

    .line 6
    .line 7
    iget-object v2, v2, Leo2;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v2, Lpz;

    .line 10
    .line 11
    iget-object v3, v0, Lag3;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v3, Ljava/net/URL;

    .line 14
    .line 15
    const-string v4, "CctTransportBackend"

    .line 16
    .line 17
    const-string v5, "Making request to: %s"

    .line 18
    .line 19
    invoke-static {v4, v5, v3}, Laj3;->a(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v3}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    check-cast v3, Ljava/net/HttpURLConnection;

    .line 27
    .line 28
    const/16 v4, 0x7530

    .line 29
    .line 30
    invoke-virtual {v3, v4}, Ljava/net/URLConnection;->setConnectTimeout(I)V

    .line 31
    .line 32
    .line 33
    const v4, 0x9c40

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3, v4}, Ljava/net/URLConnection;->setReadTimeout(I)V

    .line 37
    .line 38
    .line 39
    const/4 v4, 0x1

    .line 40
    invoke-virtual {v3, v4}, Ljava/net/URLConnection;->setDoOutput(Z)V

    .line 41
    .line 42
    .line 43
    const/4 v4, 0x0

    .line 44
    invoke-virtual {v3, v4}, Ljava/net/HttpURLConnection;->setInstanceFollowRedirects(Z)V

    .line 45
    .line 46
    .line 47
    const-string v4, "POST"

    .line 48
    .line 49
    invoke-virtual {v3, v4}, Ljava/net/HttpURLConnection;->setRequestMethod(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const-string v4, "User-Agent"

    .line 53
    .line 54
    const-string v5, "datatransport/2.3.3 android/"

    .line 55
    .line 56
    invoke-virtual {v3, v4, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    const-string v4, "Content-Encoding"

    .line 60
    .line 61
    const-string v5, "gzip"

    .line 62
    .line 63
    invoke-virtual {v3, v4, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    const-string v6, "application/json"

    .line 67
    .line 68
    const-string v7, "Content-Type"

    .line 69
    .line 70
    invoke-virtual {v3, v7, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    const-string v6, "Accept-Encoding"

    .line 74
    .line 75
    invoke-virtual {v3, v6, v5}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    iget-object v6, v0, Lag3;->Z:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast v6, Ljava/lang/String;

    .line 81
    .line 82
    if-eqz v6, :cond_0

    .line 83
    .line 84
    const-string v8, "X-Goog-Api-Key"

    .line 85
    .line 86
    invoke-virtual {v3, v8, v6}, Ljava/net/URLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    :cond_0
    const-wide/16 v8, 0x0

    .line 90
    .line 91
    :try_start_0
    invoke-virtual {v3}, Ljava/net/URLConnection;->getOutputStream()Ljava/io/OutputStream;

    .line 92
    .line 93
    .line 94
    move-result-object v10
    :try_end_0
    .catch Ljava/net/ConnectException; {:try_start_0 .. :try_end_0} :catch_3
    .catch Ljava/net/UnknownHostException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Llm0; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 95
    :try_start_1
    new-instance v11, Ljava/util/zip/GZIPOutputStream;

    .line 96
    .line 97
    invoke-direct {v11, v10}, Ljava/util/zip/GZIPOutputStream;-><init>(Ljava/io/OutputStream;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_6

    .line 98
    .line 99
    .line 100
    :try_start_2
    iget-object v2, v2, Lpz;->a:Lcg2;

    .line 101
    .line 102
    iget-object v0, v0, Lag3;->Y:Ljava/lang/Object;

    .line 103
    .line 104
    check-cast v0, Lwd;

    .line 105
    .line 106
    new-instance v13, Ljava/io/BufferedWriter;

    .line 107
    .line 108
    new-instance v12, Ljava/io/OutputStreamWriter;

    .line 109
    .line 110
    invoke-direct {v12, v11}, Ljava/io/OutputStreamWriter;-><init>(Ljava/io/OutputStream;)V

    .line 111
    .line 112
    .line 113
    invoke-direct {v13, v12}, Ljava/io/BufferedWriter;-><init>(Ljava/io/Writer;)V

    .line 114
    .line 115
    .line 116
    new-instance v12, Lhj1;

    .line 117
    .line 118
    iget-object v2, v2, Lcg2;->X:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v2, Lbi1;

    .line 121
    .line 122
    iget-object v14, v2, Lbi1;->W:Ljava/util/HashMap;

    .line 123
    .line 124
    iget-object v15, v2, Lbi1;->X:Ljava/util/HashMap;

    .line 125
    .line 126
    iget-object v6, v2, Lbi1;->Y:Lyh1;

    .line 127
    .line 128
    iget-boolean v2, v2, Lbi1;->Z:Z

    .line 129
    .line 130
    move/from16 v17, v2

    .line 131
    .line 132
    move-object/from16 v16, v6

    .line 133
    .line 134
    invoke-direct/range {v12 .. v17}, Lhj1;-><init>(Ljava/io/Writer;Ljava/util/HashMap;Ljava/util/HashMap;Ldx1;Z)V

    .line 135
    .line 136
    .line 137
    invoke-virtual {v12, v0}, Lhj1;->a(Ljava/lang/Object;)Lhj1;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v12}, Lhj1;->c()V

    .line 141
    .line 142
    .line 143
    iget-object v0, v12, Lhj1;->b:Landroid/util/JsonWriter;

    .line 144
    .line 145
    invoke-virtual {v0}, Landroid/util/JsonWriter;->flush()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_4

    .line 146
    .line 147
    .line 148
    :try_start_3
    invoke-virtual {v11}, Ljava/io/OutputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_6

    .line 149
    .line 150
    .line 151
    if-eqz v10, :cond_1

    .line 152
    .line 153
    :try_start_4
    invoke-virtual {v10}, Ljava/io/OutputStream;->close()V
    :try_end_4
    .catch Ljava/net/ConnectException; {:try_start_4 .. :try_end_4} :catch_3
    .catch Ljava/net/UnknownHostException; {:try_start_4 .. :try_end_4} :catch_2
    .catch Llm0; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 154
    .line 155
    .line 156
    :cond_1
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->getResponseCode()I

    .line 157
    .line 158
    .line 159
    move-result v0

    .line 160
    new-instance v2, Ljava/lang/StringBuilder;

    .line 161
    .line 162
    const-string v6, "Status Code: "

    .line 163
    .line 164
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v2

    .line 174
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 175
    .line 176
    .line 177
    new-instance v2, Ljava/lang/StringBuilder;

    .line 178
    .line 179
    const-string v6, "Content-Type: "

    .line 180
    .line 181
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    invoke-virtual {v3, v7}, Ljava/net/URLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v6

    .line 188
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v2

    .line 195
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 196
    .line 197
    .line 198
    new-instance v2, Ljava/lang/StringBuilder;

    .line 199
    .line 200
    const-string v6, "Content-Encoding: "

    .line 201
    .line 202
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v3, v4}, Ljava/net/URLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object v6

    .line 209
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object v2

    .line 216
    invoke-static {v1, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 217
    .line 218
    .line 219
    const/16 v1, 0x12e

    .line 220
    .line 221
    if-eq v0, v1, :cond_8

    .line 222
    .line 223
    const/16 v1, 0x12d

    .line 224
    .line 225
    if-eq v0, v1, :cond_8

    .line 226
    .line 227
    const/16 v1, 0x133

    .line 228
    .line 229
    if-eq v0, v1, :cond_8

    .line 230
    .line 231
    const/16 v1, 0xc8

    .line 232
    .line 233
    if-eq v0, v1, :cond_2

    .line 234
    .line 235
    new-instance v1, Loz;

    .line 236
    .line 237
    const/4 v2, 0x0

    .line 238
    invoke-direct {v1, v0, v2, v8, v9}, Loz;-><init>(ILjava/net/URL;J)V

    .line 239
    .line 240
    .line 241
    return-object v1

    .line 242
    :cond_2
    invoke-virtual {v3}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 243
    .line 244
    .line 245
    move-result-object v1

    .line 246
    :try_start_5
    invoke-virtual {v3, v4}, Ljava/net/URLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object v2

    .line 250
    invoke-virtual {v5, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 251
    .line 252
    .line 253
    move-result v2

    .line 254
    if-eqz v2, :cond_3

    .line 255
    .line 256
    new-instance v2, Ljava/util/zip/GZIPInputStream;

    .line 257
    .line 258
    invoke-direct {v2, v1}, Ljava/util/zip/GZIPInputStream;-><init>(Ljava/io/InputStream;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 259
    .line 260
    .line 261
    goto :goto_0

    .line 262
    :cond_3
    move-object v2, v1

    .line 263
    :goto_0
    :try_start_6
    new-instance v3, Ljava/io/BufferedReader;

    .line 264
    .line 265
    new-instance v4, Ljava/io/InputStreamReader;

    .line 266
    .line 267
    invoke-direct {v4, v2}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;)V

    .line 268
    .line 269
    .line 270
    invoke-direct {v3, v4}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;)V

    .line 271
    .line 272
    .line 273
    invoke-static {v3}, Lxe;->a(Ljava/io/BufferedReader;)Lxe;

    .line 274
    .line 275
    .line 276
    move-result-object v3

    .line 277
    iget-wide v3, v3, Lxe;->a:J

    .line 278
    .line 279
    new-instance v5, Loz;

    .line 280
    .line 281
    const/4 v6, 0x0

    .line 282
    invoke-direct {v5, v0, v6, v3, v4}, Loz;-><init>(ILjava/net/URL;J)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 283
    .line 284
    .line 285
    if-eqz v2, :cond_4

    .line 286
    .line 287
    :try_start_7
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 288
    .line 289
    .line 290
    :cond_4
    if-eqz v1, :cond_5

    .line 291
    .line 292
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V

    .line 293
    .line 294
    .line 295
    :cond_5
    return-object v5

    .line 296
    :catchall_0
    move-exception v0

    .line 297
    if-eqz v2, :cond_6

    .line 298
    .line 299
    :try_start_8
    invoke-virtual {v2}, Ljava/io/InputStream;->close()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 300
    .line 301
    .line 302
    :catchall_1
    :cond_6
    :try_start_9
    throw v0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 303
    :catchall_2
    move-exception v0

    .line 304
    if-eqz v1, :cond_7

    .line 305
    .line 306
    :try_start_a
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 307
    .line 308
    .line 309
    :catchall_3
    :cond_7
    throw v0

    .line 310
    :cond_8
    const-string v1, "Location"

    .line 311
    .line 312
    invoke-virtual {v3, v1}, Ljava/net/URLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v1

    .line 316
    new-instance v2, Loz;

    .line 317
    .line 318
    new-instance v3, Ljava/net/URL;

    .line 319
    .line 320
    invoke-direct {v3, v1}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 321
    .line 322
    .line 323
    invoke-direct {v2, v0, v3, v8, v9}, Loz;-><init>(ILjava/net/URL;J)V

    .line 324
    .line 325
    .line 326
    return-object v2

    .line 327
    :catchall_4
    move-exception v0

    .line 328
    :try_start_b
    invoke-virtual {v11}, Ljava/io/OutputStream;->close()V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 329
    .line 330
    .line 331
    :catchall_5
    :try_start_c
    throw v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_6

    .line 332
    :catchall_6
    move-exception v0

    .line 333
    if-eqz v10, :cond_9

    .line 334
    .line 335
    :try_start_d
    invoke-virtual {v10}, Ljava/io/OutputStream;->close()V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_7

    .line 336
    .line 337
    .line 338
    :catchall_7
    :cond_9
    :try_start_e
    throw v0
    :try_end_e
    .catch Ljava/net/ConnectException; {:try_start_e .. :try_end_e} :catch_3
    .catch Ljava/net/UnknownHostException; {:try_start_e .. :try_end_e} :catch_2
    .catch Llm0; {:try_start_e .. :try_end_e} :catch_1
    .catch Ljava/io/IOException; {:try_start_e .. :try_end_e} :catch_0

    .line 339
    :catch_0
    move-exception v0

    .line 340
    goto :goto_1

    .line 341
    :catch_1
    move-exception v0

    .line 342
    :goto_1
    const-string v2, "Couldn\'t encode request, returning with 400"

    .line 343
    .line 344
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 345
    .line 346
    .line 347
    new-instance v0, Loz;

    .line 348
    .line 349
    const/16 v1, 0x190

    .line 350
    .line 351
    const/4 v2, 0x0

    .line 352
    invoke-direct {v0, v1, v2, v8, v9}, Loz;-><init>(ILjava/net/URL;J)V

    .line 353
    .line 354
    .line 355
    goto :goto_4

    .line 356
    :catch_2
    move-exception v0

    .line 357
    :goto_2
    const/4 v2, 0x0

    .line 358
    goto :goto_3

    .line 359
    :catch_3
    move-exception v0

    .line 360
    goto :goto_2

    .line 361
    :goto_3
    const-string v3, "Couldn\'t open connection, returning with 500"

    .line 362
    .line 363
    invoke-static {v1, v3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 364
    .line 365
    .line 366
    new-instance v0, Loz;

    .line 367
    .line 368
    const/16 v1, 0x1f4

    .line 369
    .line 370
    invoke-direct {v0, v1, v2, v8, v9}, Loz;-><init>(ILjava/net/URL;J)V

    .line 371
    .line 372
    .line 373
    :goto_4
    return-object v0
.end method

.method public final get()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ld72;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 13
    .line 14
    invoke-direct {p0}, Ljava/lang/IllegalStateException;-><init>()V

    .line 15
    .line 16
    .line 17
    throw p0
.end method

.method public final h(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    check-cast p1, Lse;

    .line 2
    .line 3
    iget-object v0, p1, Lse;->a:Lbf;

    .line 4
    .line 5
    const-string v1, "Unexpected format: "

    .line 6
    .line 7
    :try_start_0
    iget v2, v0, Lbf;->c:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    iget-object v3, v0, Lbf;->a:Ljava/lang/Object;

    .line 10
    .line 11
    const/16 v4, 0x23

    .line 12
    .line 13
    if-eq v2, v4, :cond_1

    .line 14
    .line 15
    const/16 v4, 0x100

    .line 16
    .line 17
    if-eq v2, v4, :cond_0

    .line 18
    .line 19
    const/16 v4, 0x1005

    .line 20
    .line 21
    if-eq v2, v4, :cond_0

    .line 22
    .line 23
    :try_start_1
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 24
    .line 25
    new-instance p1, Ljava/lang/StringBuilder;

    .line 26
    .line 27
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    throw p0

    .line 41
    :cond_0
    invoke-virtual {p0, p1, v2}, Leo2;->q(Lse;I)Lbf;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    goto :goto_0

    .line 46
    :cond_1
    invoke-static {p1}, Leo2;->r(Lse;)Lbf;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 50
    :goto_0
    check-cast v3, Lcd1;

    .line 51
    .line 52
    invoke-interface {v3}, Lqd1;->close()V

    .line 53
    .line 54
    .line 55
    return-object p0

    .line 56
    :catchall_0
    move-exception p0

    .line 57
    iget-object p1, v0, Lbf;->a:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast p1, Lcd1;

    .line 60
    .line 61
    invoke-interface {p1}, Lqd1;->close()V

    .line 62
    .line 63
    .line 64
    throw p0
.end method

.method public final i()V
    .locals 0

    .line 1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Liw1;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final j()V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    new-instance v0, Ljava/util/ArrayList;

    .line 3
    .line 4
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v1, Ljava/util/HashMap;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 13
    .line 14
    .line 15
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v1, Ljava/util/HashMap;

    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 20
    .line 21
    .line 22
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    const/4 p0, 0x0

    .line 24
    :goto_0
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-ge p0, v1, :cond_1

    .line 29
    .line 30
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    check-cast v1, Ldl0;

    .line 35
    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    invoke-virtual {v1}, Ldl0;->close()V

    .line 39
    .line 40
    .line 41
    :cond_0
    add-int/lit8 p0, p0, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    return-void

    .line 45
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 46
    throw v0

    .line 47
    :catchall_0
    move-exception v0

    .line 48
    goto :goto_1
.end method

.method public final l(Lol2;Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Liw1;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Lol2;->a()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const-string v0, "<value is null>"

    .line 24
    .line 25
    :goto_0
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    if-nez p2, :cond_1

    .line 42
    .line 43
    const-string p2, ""

    .line 44
    .line 45
    goto :goto_1

    .line 46
    :cond_1
    invoke-static {p2}, Landroid/util/Log;->getStackTraceString(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    :goto_1
    filled-new-array {p0, p1, v0, p2}, [Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    const-string p1, "Fresco"

    .line 55
    .line 56
    const-string p2, "Finalized without closing: %x %x (type = %s).\nStack:\n%s"

    .line 57
    .line 58
    invoke-static {p1, p2, p0}, Lgq0;->y(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final loadForRequest(Ly41;)Ljava/util/List;
    .locals 25

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    sget-object v2, Lvk0;->W:Lvk0;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const/4 v3, 0x0

    .line 9
    move-object/from16 v0, p0

    .line 10
    .line 11
    :try_start_0
    iget-object v0, v0, Leo2;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Ljava/net/CookieHandler;

    .line 14
    .line 15
    invoke-virtual {v1}, Ly41;->g()Ljava/net/URI;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    sget-object v5, Lwk0;->W:Lwk0;

    .line 20
    .line 21
    invoke-virtual {v0, v4, v5}, Ljava/net/CookieHandler;->get(Ljava/net/URI;Ljava/util/Map;)Ljava/util/Map;

    .line 22
    .line 23
    .line 24
    move-result-object v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    move-object v4, v3

    .line 37
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 38
    .line 39
    .line 40
    move-result v5

    .line 41
    if-eqz v5, :cond_a

    .line 42
    .line 43
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v5

    .line 47
    check-cast v5, Ljava/util/Map$Entry;

    .line 48
    .line 49
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v6

    .line 53
    check-cast v6, Ljava/lang/String;

    .line 54
    .line 55
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v5

    .line 59
    check-cast v5, Ljava/util/List;

    .line 60
    .line 61
    const-string v7, "Cookie"

    .line 62
    .line 63
    invoke-virtual {v7, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 64
    .line 65
    .line 66
    move-result v7

    .line 67
    if-nez v7, :cond_1

    .line 68
    .line 69
    const-string v7, "Cookie2"

    .line 70
    .line 71
    invoke-virtual {v7, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    if-eqz v6, :cond_0

    .line 76
    .line 77
    :cond_1
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 81
    .line 82
    .line 83
    move-result v6

    .line 84
    if-nez v6, :cond_0

    .line 85
    .line 86
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 87
    .line 88
    .line 89
    move-result-object v5

    .line 90
    :goto_0
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 91
    .line 92
    .line 93
    move-result v6

    .line 94
    if-eqz v6, :cond_0

    .line 95
    .line 96
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v6

    .line 100
    check-cast v6, Ljava/lang/String;

    .line 101
    .line 102
    if-nez v4, :cond_2

    .line 103
    .line 104
    new-instance v4, Ljava/util/ArrayList;

    .line 105
    .line 106
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 107
    .line 108
    .line 109
    :cond_2
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    new-instance v7, Ljava/util/ArrayList;

    .line 113
    .line 114
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 118
    .line 119
    .line 120
    move-result v8

    .line 121
    const/4 v9, 0x0

    .line 122
    move v10, v9

    .line 123
    :goto_1
    if-ge v10, v8, :cond_9

    .line 124
    .line 125
    const-string v11, ";,"

    .line 126
    .line 127
    invoke-static {v10, v8, v6, v11}, Lh43;->e(IILjava/lang/String;Ljava/lang/String;)I

    .line 128
    .line 129
    .line 130
    move-result v11

    .line 131
    const/16 v12, 0x3d

    .line 132
    .line 133
    invoke-static {v6, v12, v10, v11}, Lh43;->f(Ljava/lang/String;CII)I

    .line 134
    .line 135
    .line 136
    move-result v12

    .line 137
    invoke-static {v10, v12, v6}, Lh43;->m(IILjava/lang/String;)I

    .line 138
    .line 139
    .line 140
    move-result v10

    .line 141
    invoke-static {v10, v12, v6}, Lh43;->n(IILjava/lang/String;)I

    .line 142
    .line 143
    .line 144
    move-result v13

    .line 145
    invoke-virtual {v6, v10, v13}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v15

    .line 149
    const-string v10, "$"

    .line 150
    .line 151
    invoke-static {v15, v10, v9}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 152
    .line 153
    .line 154
    move-result v10

    .line 155
    if-eqz v10, :cond_3

    .line 156
    .line 157
    :goto_2
    add-int/lit8 v10, v11, 0x1

    .line 158
    .line 159
    goto :goto_1

    .line 160
    :cond_3
    if-ge v12, v11, :cond_4

    .line 161
    .line 162
    add-int/lit8 v12, v12, 0x1

    .line 163
    .line 164
    invoke-static {v12, v11, v6}, Lh43;->m(IILjava/lang/String;)I

    .line 165
    .line 166
    .line 167
    move-result v10

    .line 168
    invoke-static {v10, v11, v6}, Lh43;->n(IILjava/lang/String;)I

    .line 169
    .line 170
    .line 171
    move-result v12

    .line 172
    invoke-virtual {v6, v10, v12}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v10

    .line 176
    goto :goto_3

    .line 177
    :cond_4
    const-string v10, ""

    .line 178
    .line 179
    :goto_3
    const-string v12, "\""

    .line 180
    .line 181
    invoke-static {v10, v12, v9}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 182
    .line 183
    .line 184
    move-result v13

    .line 185
    if-eqz v13, :cond_5

    .line 186
    .line 187
    invoke-static {v10, v12, v9}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 188
    .line 189
    .line 190
    move-result v12

    .line 191
    if-eqz v12, :cond_5

    .line 192
    .line 193
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 194
    .line 195
    .line 196
    move-result v12

    .line 197
    const/4 v13, 0x1

    .line 198
    sub-int/2addr v12, v13

    .line 199
    invoke-virtual {v10, v13, v12}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v10

    .line 203
    :cond_5
    invoke-static {v15}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 204
    .line 205
    .line 206
    move-result-object v12

    .line 207
    invoke-virtual {v12}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v12

    .line 211
    invoke-static {v12, v15}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 212
    .line 213
    .line 214
    move-result v12

    .line 215
    if-eqz v12, :cond_8

    .line 216
    .line 217
    invoke-static {v10}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 218
    .line 219
    .line 220
    move-result-object v12

    .line 221
    invoke-virtual {v12}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object v12

    .line 225
    invoke-static {v12, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 226
    .line 227
    .line 228
    move-result v12

    .line 229
    if-eqz v12, :cond_7

    .line 230
    .line 231
    iget-object v12, v1, Ly41;->e:Ljava/lang/String;

    .line 232
    .line 233
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    invoke-static {v12}, Llr;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v19

    .line 240
    if-eqz v19, :cond_6

    .line 241
    .line 242
    new-instance v14, Ly60;

    .line 243
    .line 244
    const/16 v22, 0x0

    .line 245
    .line 246
    const/16 v23, 0x0

    .line 247
    .line 248
    const-wide v17, 0xe677d21fdbffL

    .line 249
    .line 250
    .line 251
    .line 252
    .line 253
    const-string v20, "/"

    .line 254
    .line 255
    const/16 v21, 0x0

    .line 256
    .line 257
    const/16 v24, 0x0

    .line 258
    .line 259
    move-object/from16 v16, v10

    .line 260
    .line 261
    invoke-direct/range {v14 .. v24}, Ly60;-><init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;ZZZZ)V

    .line 262
    .line 263
    .line 264
    invoke-virtual {v7, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 265
    .line 266
    .line 267
    goto :goto_2

    .line 268
    :cond_6
    const-string v0, "unexpected domain: "

    .line 269
    .line 270
    invoke-virtual {v0, v12}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object v0

    .line 274
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 275
    .line 276
    .line 277
    return-object v3

    .line 278
    :cond_7
    const-string v0, "value is not trimmed"

    .line 279
    .line 280
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 281
    .line 282
    .line 283
    return-object v3

    .line 284
    :cond_8
    const-string v0, "name is not trimmed"

    .line 285
    .line 286
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    return-object v3

    .line 290
    :cond_9
    invoke-interface {v4, v7}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 291
    .line 292
    .line 293
    goto/16 :goto_0

    .line 294
    .line 295
    :cond_a
    if-eqz v4, :cond_b

    .line 296
    .line 297
    invoke-static {v4}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 298
    .line 299
    .line 300
    move-result-object v0

    .line 301
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 302
    .line 303
    .line 304
    return-object v0

    .line 305
    :cond_b
    return-object v2

    .line 306
    :catch_0
    move-exception v0

    .line 307
    sget-object v4, Lx22;->a:Lx22;

    .line 308
    .line 309
    sget-object v4, Lx22;->a:Lx22;

    .line 310
    .line 311
    new-instance v5, Ljava/lang/StringBuilder;

    .line 312
    .line 313
    const-string v6, "Loading cookies failed for "

    .line 314
    .line 315
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    const-string v6, "/..."

    .line 319
    .line 320
    :try_start_1
    new-instance v7, Lx41;

    .line 321
    .line 322
    invoke-direct {v7}, Lx41;-><init>()V

    .line 323
    .line 324
    .line 325
    invoke-virtual {v7, v1, v6}, Lx41;->d(Ly41;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 326
    .line 327
    .line 328
    goto :goto_4

    .line 329
    :catch_1
    move-object v7, v3

    .line 330
    :goto_4
    if-eqz v7, :cond_c

    .line 331
    .line 332
    invoke-virtual {v7}, Lx41;->a()Ly41;

    .line 333
    .line 334
    .line 335
    move-result-object v3

    .line 336
    :cond_c
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 340
    .line 341
    .line 342
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 343
    .line 344
    .line 345
    move-result-object v1

    .line 346
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 347
    .line 348
    .line 349
    const/4 v3, 0x5

    .line 350
    invoke-static {v1, v3, v0}, Lx22;->i(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 351
    .line 352
    .line 353
    return-object v2
.end method

.method public final declared-synchronized m(Ltm2;)Ldl0;
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Ldl0;

    .line 11
    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 15
    :try_start_1
    invoke-static {v0}, Ldl0;->x(Ldl0;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    iget-object v1, p0, Leo2;->X:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v1, Ljava/util/HashMap;

    .line 24
    .line 25
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    const-class v1, Leo2;

    .line 29
    .line 30
    const-string v2, "Found closed reference %d for key %s (%d)"

    .line 31
    .line 32
    invoke-static {v0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    iget-object v4, p1, Ltm2;->a:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    filled-new-array {v3, v4, p1}, [Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-static {v1, v2, p1}, Lgq0;->u(Ljava/lang/Class;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 58
    monitor-exit p0

    .line 59
    const/4 p0, 0x0

    .line 60
    return-object p0

    .line 61
    :cond_0
    :try_start_2
    invoke-static {v0}, Ldl0;->d(Ldl0;)Ldl0;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    monitor-exit v0

    .line 66
    move-object v0, p1

    .line 67
    goto :goto_1

    .line 68
    :goto_0
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 69
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 70
    :catchall_0
    move-exception p1

    .line 71
    goto :goto_0

    .line 72
    :cond_1
    :goto_1
    monitor-exit p0

    .line 73
    return-object v0

    .line 74
    :goto_2
    :try_start_4
    monitor-exit p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 75
    throw p1

    .line 76
    :catchall_1
    move-exception p1

    .line 77
    goto :goto_2
.end method

.method public final declared-synchronized n()V
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    const-class v0, Leo2;

    .line 3
    .line 4
    const-string v1, "Count = %d"

    .line 5
    .line 6
    iget-object v2, p0, Leo2;->X:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v2, Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-virtual {v2}, Ljava/util/HashMap;->size()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-static {v1, v2, v0}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    .line 20
    .line 21
    monitor-exit p0

    .line 22
    return-void

    .line 23
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 24
    throw v0

    .line 25
    :catchall_0
    move-exception v0

    .line 26
    goto :goto_0
.end method

.method public final p(Lwq1;)Z
    .locals 1

    .line 1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lj8;

    .line 4
    .line 5
    invoke-virtual {p1}, Lwq1;->k()Lwq1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-ne p1, v0, :cond_0

    .line 10
    .line 11
    iget-boolean v0, p0, Lj8;->B0:Z

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    iget-object v0, p0, Lj8;->h0:Landroid/view/Window;

    .line 16
    .line 17
    invoke-virtual {v0}, Landroid/view/Window;->getCallback()Landroid/view/Window$Callback;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    iget-boolean p0, p0, Lj8;->M0:Z

    .line 24
    .line 25
    if-nez p0, :cond_0

    .line 26
    .line 27
    const/16 p0, 0x6c

    .line 28
    .line 29
    invoke-interface {v0, p0, p1}, Landroid/view/Window$Callback;->onMenuOpened(ILandroid/view/Menu;)Z

    .line 30
    .line 31
    .line 32
    :cond_0
    const/4 p0, 0x1

    .line 33
    return p0
.end method

.method public final q(Lse;I)Lbf;
    .locals 10

    .line 1
    iget-object p1, p1, Lse;->a:Lbf;

    .line 2
    .line 3
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, La93;

    .line 6
    .line 7
    iget-object v0, p1, Lbf;->a:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lcd1;

    .line 10
    .line 11
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    invoke-interface {v0}, Lcd1;->m()[Lbd1;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    aget-object p0, p0, v1

    .line 23
    .line 24
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/nio/Buffer;->remaining()I

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    new-array v0, v0, [B

    .line 36
    .line 37
    invoke-virtual {p0, v0}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 38
    .line 39
    .line 40
    :goto_0
    move-object v2, v0

    .line 41
    goto :goto_4

    .line 42
    :cond_0
    invoke-interface {v0}, Lcd1;->m()[Lbd1;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    aget-object p0, p0, v1

    .line 47
    .line 48
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 53
    .line 54
    .line 55
    invoke-virtual {p0}, Ljava/nio/Buffer;->remaining()I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    new-array v2, v0, [B

    .line 60
    .line 61
    invoke-virtual {p0, v2}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 62
    .line 63
    .line 64
    const/4 v3, 0x2

    .line 65
    move v4, v3

    .line 66
    :goto_1
    add-int/lit8 v5, v4, 0x4

    .line 67
    .line 68
    const/4 v6, -0x1

    .line 69
    if-gt v5, v0, :cond_2

    .line 70
    .line 71
    aget-byte v5, v2, v4

    .line 72
    .line 73
    if-ne v5, v6, :cond_2

    .line 74
    .line 75
    if-ne v5, v6, :cond_1

    .line 76
    .line 77
    add-int/lit8 v5, v4, 0x1

    .line 78
    .line 79
    aget-byte v5, v2, v5

    .line 80
    .line 81
    const/16 v6, -0x26

    .line 82
    .line 83
    if-eq v5, v6, :cond_4

    .line 84
    .line 85
    :cond_1
    add-int/lit8 v5, v4, 0x2

    .line 86
    .line 87
    aget-byte v5, v2, v5

    .line 88
    .line 89
    and-int/lit16 v5, v5, 0xff

    .line 90
    .line 91
    shl-int/lit8 v5, v5, 0x8

    .line 92
    .line 93
    add-int/lit8 v6, v4, 0x3

    .line 94
    .line 95
    aget-byte v6, v2, v6

    .line 96
    .line 97
    and-int/lit16 v6, v6, 0xff

    .line 98
    .line 99
    or-int/2addr v5, v6

    .line 100
    add-int/2addr v5, v3

    .line 101
    add-int/2addr v4, v5

    .line 102
    goto :goto_1

    .line 103
    :cond_2
    :goto_2
    add-int/lit8 v1, v3, 0x1

    .line 104
    .line 105
    if-le v1, v0, :cond_3

    .line 106
    .line 107
    move v1, v6

    .line 108
    goto :goto_3

    .line 109
    :cond_3
    aget-byte v4, v2, v3

    .line 110
    .line 111
    if-ne v4, v6, :cond_6

    .line 112
    .line 113
    aget-byte v4, v2, v1

    .line 114
    .line 115
    const/16 v5, -0x28

    .line 116
    .line 117
    if-ne v4, v5, :cond_6

    .line 118
    .line 119
    move v1, v3

    .line 120
    :goto_3
    if-eq v1, v6, :cond_5

    .line 121
    .line 122
    :cond_4
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 123
    .line 124
    .line 125
    move-result p0

    .line 126
    invoke-static {v2, v1, p0}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    goto :goto_0

    .line 131
    :cond_5
    :goto_4
    iget-object v3, p1, Lbf;->b:Llo0;

    .line 132
    .line 133
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    iget-object v5, p1, Lbf;->d:Landroid/util/Size;

    .line 137
    .line 138
    iget-object v6, p1, Lbf;->e:Landroid/graphics/Rect;

    .line 139
    .line 140
    iget v7, p1, Lbf;->f:I

    .line 141
    .line 142
    iget-object v8, p1, Lbf;->g:Landroid/graphics/Matrix;

    .line 143
    .line 144
    iget-object v9, p1, Lbf;->h:Lyq;

    .line 145
    .line 146
    new-instance v1, Lbf;

    .line 147
    .line 148
    move v4, p2

    .line 149
    invoke-direct/range {v1 .. v9}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 150
    .line 151
    .line 152
    return-object v1

    .line 153
    :cond_6
    move v4, p2

    .line 154
    move v3, v1

    .line 155
    move p2, v4

    .line 156
    goto :goto_2
.end method

.method public final s(Ltm2;)V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    check-cast p1, Ldl0;

    .line 11
    .line 12
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 13
    if-nez p1, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    :try_start_1
    invoke-virtual {p1}, Ldl0;->w()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1}, Ldl0;->close()V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :catchall_0
    move-exception p0

    .line 24
    invoke-virtual {p1}, Ldl0;->close()V

    .line 25
    .line 26
    .line 27
    throw p0

    .line 28
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 29
    throw p1

    .line 30
    :catchall_1
    move-exception p1

    .line 31
    goto :goto_0
.end method

.method public final saveFromResponse(Ly41;Ljava/util/List;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Ly60;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    const/4 v2, 0x1

    .line 32
    invoke-virtual {v1, v2}, Ly60;->a(Z)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    const-string p2, "Set-Cookie"

    .line 41
    .line 42
    invoke-static {p2, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    :try_start_0
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p0, Ljava/net/CookieHandler;

    .line 52
    .line 53
    invoke-virtual {p1}, Ly41;->g()Ljava/net/URI;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-virtual {p0, v0, p2}, Ljava/net/CookieHandler;->put(Ljava/net/URI;Ljava/util/Map;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :catch_0
    move-exception p0

    .line 62
    sget-object p2, Lx22;->a:Lx22;

    .line 63
    .line 64
    sget-object p2, Lx22;->a:Lx22;

    .line 65
    .line 66
    new-instance v0, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    const-string v1, "Saving cookies failed for "

    .line 69
    .line 70
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    const-string v1, "/..."

    .line 74
    .line 75
    const/4 v2, 0x0

    .line 76
    :try_start_1
    new-instance v3, Lx41;

    .line 77
    .line 78
    invoke-direct {v3}, Lx41;-><init>()V

    .line 79
    .line 80
    .line 81
    invoke-virtual {v3, p1, v1}, Lx41;->d(Ly41;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 82
    .line 83
    .line 84
    goto :goto_1

    .line 85
    :catch_1
    move-object v3, v2

    .line 86
    :goto_1
    if-eqz v3, :cond_1

    .line 87
    .line 88
    invoke-virtual {v3}, Lx41;->a()Ly41;

    .line 89
    .line 90
    .line 91
    move-result-object v2

    .line 92
    :cond_1
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    const/4 p2, 0x5

    .line 106
    invoke-static {p1, p2, p0}, Lx22;->i(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 107
    .line 108
    .line 109
    return-void
.end method

.method public final declared-synchronized t(Ltm2;Ldl0;)V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-static {p2}, Ldl0;->x(Ldl0;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    iget-object v0, p0, Leo2;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Ljava/util/HashMap;

    .line 14
    .line 15
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    check-cast v0, Ldl0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 20
    .line 21
    if-nez v0, :cond_0

    .line 22
    .line 23
    monitor-exit p0

    .line 24
    return-void

    .line 25
    :cond_0
    :try_start_1
    iget-object v1, v0, Ldl0;->W:Lx10;

    .line 26
    .line 27
    invoke-static {v1}, Lx10;->h(Lx10;)Lx10;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    iget-object p2, p2, Ldl0;->W:Lx10;

    .line 32
    .line 33
    invoke-static {p2}, Lx10;->h(Lx10;)Lx10;

    .line 34
    .line 35
    .line 36
    move-result-object p2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 37
    if-eqz v1, :cond_1

    .line 38
    .line 39
    if-eqz p2, :cond_1

    .line 40
    .line 41
    :try_start_2
    invoke-virtual {v1}, Lx10;->o()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-virtual {p2}, Lx10;->o()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    if-ne v2, v3, :cond_1

    .line 50
    .line 51
    iget-object v2, p0, Leo2;->X:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v2, Ljava/util/HashMap;

    .line 54
    .line 55
    invoke-virtual {v2, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 56
    .line 57
    .line 58
    :try_start_3
    invoke-virtual {p2}, Lx10;->close()V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v1}, Lx10;->close()V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0}, Ldl0;->close()V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0}, Leo2;->n()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 68
    .line 69
    .line 70
    monitor-exit p0

    .line 71
    return-void

    .line 72
    :catchall_0
    move-exception p1

    .line 73
    :try_start_4
    invoke-virtual {p2}, Lx10;->close()V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v1}, Lx10;->close()V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0}, Ldl0;->close()V

    .line 80
    .line 81
    .line 82
    throw p1

    .line 83
    :cond_1
    invoke-static {p2}, Lx10;->j(Lx10;)V

    .line 84
    .line 85
    .line 86
    invoke-static {v1}, Lx10;->j(Lx10;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0}, Ldl0;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 90
    .line 91
    .line 92
    monitor-exit p0

    .line 93
    return-void

    .line 94
    :cond_2
    :try_start_5
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 95
    .line 96
    invoke-direct {p1}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 97
    .line 98
    .line 99
    throw p1

    .line 100
    :goto_0
    monitor-exit p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 101
    throw p1

    .line 102
    :catchall_1
    move-exception p1

    .line 103
    goto :goto_0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Leo2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Ljava/util/LinkedHashSet;

    .line 14
    .line 15
    new-instance v0, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v1, "ResolvedFeatureGroup(features="

    .line 18
    .line 19
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string p0, ")"

    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :pswitch_1
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Ljava/lang/String;

    .line 38
    .line 39
    return-object p0

    .line 40
    nop

    .line 41
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
