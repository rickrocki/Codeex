.class public Lmj3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lll0;
.implements Lbd3;
.implements Ll2;
.implements Ltz0;
.implements Lxg2;
.implements Ljc2;
.implements Lsr0;
.implements Lkk0;


# static fields
.field public static Z:Lmj3;

.field public static final a0:[I

.field public static final b0:Lmj3;

.field public static final c0:Lwp0;

.field public static final d0:Lyh1;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 4

    .line 1
    const v0, 0x101013b

    .line 2
    .line 3
    .line 4
    const v1, 0x101013c

    .line 5
    .line 6
    .line 7
    filled-new-array {v0, v1}, [I

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lmj3;->a0:[I

    .line 12
    .line 13
    const/high16 v0, 0x3f800000    # 1.0f

    .line 14
    .line 15
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const/4 v1, 0x0

    .line 20
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    new-instance v2, Lj12;

    .line 25
    .line 26
    invoke-direct {v2, v1, v1}, Lj12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    new-instance v1, Lj12;

    .line 30
    .line 31
    invoke-direct {v1, v0, v0}, Lj12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    new-instance v0, Lmj3;

    .line 35
    .line 36
    const/4 v3, 0x2

    .line 37
    invoke-direct {v0, v2, v1, v3}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 38
    .line 39
    .line 40
    sput-object v0, Lmj3;->b0:Lmj3;

    .line 41
    .line 42
    new-instance v0, Lwp0;

    .line 43
    .line 44
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 45
    .line 46
    .line 47
    sput-object v0, Lmj3;->c0:Lwp0;

    .line 48
    .line 49
    new-instance v0, Lyh1;

    .line 50
    .line 51
    invoke-direct {v0, v3}, Lyh1;-><init>(B)V

    .line 52
    .line 53
    .line 54
    sput-object v0, Lmj3;->d0:Lyh1;

    .line 55
    .line 56
    return-void
.end method

.method public constructor <init>(B)V
    .locals 1

    .line 1
    iput-byte p1, p0, Lmj3;->W:B

    .line 2
    .line 3
    sget-object v0, Lvk0;->W:Lvk0;

    .line 4
    .line 5
    sparse-switch p1, :sswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    const/4 p1, 0x0

    .line 12
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    return-void

    .line 17
    :sswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :sswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    .line 23
    .line 24
    new-instance p1, Lmt;

    .line 25
    .line 26
    invoke-direct {p1}, Landroid/hardware/camera2/CameraDevice$StateCallback;-><init>()V

    .line 27
    .line 28
    .line 29
    invoke-static {v0}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    iput-object v0, p1, Lmt;->a:Lyb;

    .line 34
    .line 35
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 36
    .line 37
    new-instance p1, Lmj3;

    .line 38
    .line 39
    const/16 v0, 0xf

    .line 40
    .line 41
    invoke-direct {p1, v0}, Lmj3;-><init>(B)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    return-void

    .line 47
    :sswitch_2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 48
    .line 49
    .line 50
    new-instance p1, Lxc2;

    .line 51
    .line 52
    invoke-direct {p1}, Landroid/hardware/camera2/CameraCaptureSession;-><init>()V

    .line 53
    .line 54
    .line 55
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 56
    .line 57
    invoke-static {v0}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 62
    .line 63
    return-void

    .line 64
    :sswitch_3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 65
    .line 66
    .line 67
    new-instance p1, Ljava/util/HashMap;

    .line 68
    .line 69
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 70
    .line 71
    .line 72
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 73
    .line 74
    new-instance p1, Ljava/util/HashMap;

    .line 75
    .line 76
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 77
    .line 78
    .line 79
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 80
    .line 81
    return-void

    .line 82
    nop

    .line 83
    :sswitch_data_0
    .sparse-switch
        0x4 -> :sswitch_3
        0xf -> :sswitch_2
        0x10 -> :sswitch_1
        0x12 -> :sswitch_0
    .end sparse-switch
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 3

    const/4 v0, 0x0

    iput-byte v0, p0, Lmj3;->W:B

    .line 85
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    new-instance v0, Lsi3;

    const/4 v1, 0x0

    const/4 v2, 0x1

    .line 86
    invoke-direct {v0, v1, v2}, Lsi3;-><init>(Landroid/os/Handler;B)V

    .line 87
    iput-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 88
    invoke-virtual {p1}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    move-result-object p0

    sget-object p1, Lui3;->a:Landroid/net/Uri;

    invoke-virtual {p0, p1, v2, v0}, Landroid/content/ContentResolver;->registerContentObserver(Landroid/net/Uri;ZLandroid/database/ContentObserver;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/res/Resources;Liw1;Ljb0;)V
    .locals 0

    const/16 p2, 0x18

    iput-byte p2, p0, Lmj3;->W:B

    .line 100
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 101
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 102
    iput-object p3, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Landroid/widget/AbsSeekBar;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lmj3;->W:B

    .line 106
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 107
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Landroid/widget/EditText;)V
    .locals 4

    const/16 v0, 0x1c

    iput-byte v0, p0, Lmj3;->W:B

    .line 118
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 119
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 120
    new-instance v0, Lpk0;

    invoke-direct {v0, p1}, Lpk0;-><init>(Landroid/widget/EditText;)V

    iput-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 121
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->addTextChangedListener(Landroid/text/TextWatcher;)V

    .line 122
    sget-object p0, Lek0;->b:Lek0;

    if-nez p0, :cond_1

    .line 123
    sget-object p0, Lek0;->a:Ljava/lang/Object;

    monitor-enter p0

    .line 124
    :try_start_0
    sget-object v0, Lek0;->b:Lek0;

    if-nez v0, :cond_0

    .line 125
    new-instance v0, Lek0;

    .line 126
    invoke-direct {v0}, Landroid/text/Editable$Factory;-><init>()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 127
    :try_start_1
    const-string v1, "android.text.DynamicLayout$ChangeWatcher"

    .line 128
    const-class v2, Lek0;

    invoke-virtual {v2}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    move-result-object v2

    const/4 v3, 0x0

    invoke-static {v1, v3, v2}, Ljava/lang/Class;->forName(Ljava/lang/String;ZLjava/lang/ClassLoader;)Ljava/lang/Class;

    move-result-object v1

    sput-object v1, Lek0;->c:Ljava/lang/Class;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 129
    :catchall_0
    :try_start_2
    sput-object v0, Lek0;->b:Lek0;

    .line 130
    :cond_0
    monitor-exit p0

    goto :goto_1

    :goto_0
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    throw p1

    :catchall_1
    move-exception p1

    goto :goto_0

    .line 131
    :cond_1
    :goto_1
    sget-object p0, Lek0;->b:Lek0;

    .line 132
    invoke-virtual {p1, p0}, Landroid/widget/TextView;->setEditableFactory(Landroid/text/Editable$Factory;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 83
    iput-byte p3, p0, Lmj3;->W:B

    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    iput-object p2, p0, Lmj3;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 84
    iput-byte p3, p0, Lmj3;->W:B

    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lmj3;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Lnd3;Lgw1;)V
    .locals 0

    const/4 p3, 0x6

    iput-byte p3, p0, Lmj3;->W:B

    .line 89
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 90
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lmj3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/List;)V
    .locals 3

    const/16 v0, 0x8

    iput-byte v0, p0, Lmj3;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 96
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    move-result v0

    if-eqz v0, :cond_0

    sget-object v0, Lvk0;->W:Lvk0;

    goto :goto_0

    :cond_0
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    move-result-object v0

    :goto_0
    iput-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 97
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    move-result v0

    const/4 v1, 0x0

    if-eqz v0, :cond_1

    new-array p1, v1, [Ljava/nio/ByteBuffer;

    goto :goto_2

    .line 98
    :cond_1
    invoke-interface {p1}, Ljava/util/List;->size()I

    move-result p1

    new-array v0, p1, [Ljava/nio/ByteBuffer;

    :goto_1
    if-ge v1, p1, :cond_2

    sget-object v2, Lic;->a:Ljava/nio/ByteBuffer;

    aput-object v2, v0, v1

    add-int/lit8 v1, v1, 0x1

    goto :goto_1

    :cond_2
    move-object p1, v0

    .line 99
    :goto_2
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljavax/inject/Provider;Lbx2;)V
    .locals 1

    const/16 v0, 0xd

    iput-byte v0, p0, Lmj3;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 115
    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    iput-object p2, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lmm;)V
    .locals 1

    const/16 v0, 0x16

    iput-byte v0, p0, Lmj3;->W:B

    .line 116
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 117
    new-instance p1, Ljava/util/ArrayList;

    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lot;)V
    .locals 1

    const/16 v0, 0x19

    iput-byte v0, p0, Lmj3;->W:B

    .line 91
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 92
    const-class p1, Landroidx/camera/camera2/compat/quirk/DngCreatorSizeMismatchQuirk;

    .line 93
    invoke-static {}, Lxe0;->a()Lf82;

    move-result-object v0

    invoke-virtual {v0, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    move-result-object p1

    .line 94
    check-cast p1, Landroidx/camera/camera2/compat/quirk/DngCreatorSizeMismatchQuirk;

    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lru;)V
    .locals 1

    const/4 v0, 0x3

    iput-byte v0, p0, Lmj3;->W:B

    .line 111
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 112
    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    iput-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 113
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ltf2;Ljb0;)V
    .locals 1

    const/16 v0, 0xa

    iput-byte v0, p0, Lmj3;->W:B

    .line 108
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 109
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lmj3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lzy1;)V
    .locals 1

    const/16 p1, 0x15

    iput-byte p1, p0, Lmj3;->W:B

    .line 103
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 104
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    const/4 v0, 0x0

    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    iput-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 105
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    iput-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public static p(I)Lip0;
    .locals 3

    .line 1
    if-eqz p0, :cond_5

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eq p0, v0, :cond_4

    .line 5
    .line 6
    const/4 v0, 0x2

    .line 7
    if-eq p0, v0, :cond_3

    .line 8
    .line 9
    const/4 v0, 0x3

    .line 10
    if-eq p0, v0, :cond_2

    .line 11
    .line 12
    const/4 v0, 0x4

    .line 13
    if-eq p0, v0, :cond_1

    .line 14
    .line 15
    const/4 v0, 0x5

    .line 16
    if-ne p0, v0, :cond_0

    .line 17
    .line 18
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_AUTO"

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const-string p0, "Invalid extension mode!"

    .line 22
    .line 23
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0

    .line 28
    :cond_1
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_FACE_RETOUCH"

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_2
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_NIGHT"

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_3
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_HDR"

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_4
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_BOKEH"

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_5
    const-string v0, ":camera:camera-extensions-EXTENSION_MODE_NONE"

    .line 41
    .line 42
    :goto_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 43
    .line 44
    const/16 v2, 0x21

    .line 45
    .line 46
    if-lt v1, v2, :cond_6

    .line 47
    .line 48
    new-instance v1, Lwp;

    .line 49
    .line 50
    invoke-direct {v1, p0}, Lwp;-><init>(I)V

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_6
    sget-object v1, Lmj3;->c0:Lwp0;

    .line 55
    .line 56
    :goto_1
    new-instance v2, Lip0;

    .line 57
    .line 58
    invoke-direct {v2, v0, v1, p0}, Lip0;-><init>(Ljava/lang/String;Ls43;I)V

    .line 59
    .line 60
    .line 61
    return-object v2
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lmj3;->W:B

    .line 2
    .line 3
    sparse-switch v0, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Lts2;

    .line 9
    .line 10
    iget-byte p0, p0, Lts2;->f:B

    .line 11
    .line 12
    const/4 v0, 0x2

    .line 13
    const-string v1, "DualSurfaceProcessorNode"

    .line 14
    .line 15
    if-ne p0, v0, :cond_0

    .line 16
    .line 17
    instance-of v0, p1, Ljava/util/concurrent/CancellationException;

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    const-string p0, "Downstream VideoCapture failed to provide Surface."

    .line 22
    .line 23
    invoke-static {v1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    invoke-static {p0}, Lq20;->d(I)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const-string v0, "Downstream node failed to provide Surface. Target: "

    .line 32
    .line 33
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-static {v1, p0, p1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 38
    .line 39
    .line 40
    :goto_0
    return-void

    .line 41
    :sswitch_0
    invoke-static {}, Lny3;->a()V

    .line 42
    .line 43
    .line 44
    iget-object p1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast p1, Lf62;

    .line 47
    .line 48
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast p0, Ll8;

    .line 51
    .line 52
    iget-object v0, p0, Ll8;->W:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v0, Lf62;

    .line 55
    .line 56
    if-ne p1, v0, :cond_2

    .line 57
    .line 58
    new-instance p1, Ljava/lang/StringBuilder;

    .line 59
    .line 60
    const-string v0, "request aborted, id="

    .line 61
    .line 62
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    iget-object v0, p0, Ll8;->W:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast v0, Lf62;

    .line 68
    .line 69
    iget v0, v0, Lf62;->a:I

    .line 70
    .line 71
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    const-string v0, "CaptureNode"

    .line 79
    .line 80
    invoke-static {v0, p1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    iget-object p1, p0, Ll8;->b0:Ljava/lang/Object;

    .line 84
    .line 85
    check-cast p1, Ltl0;

    .line 86
    .line 87
    const/4 v0, 0x0

    .line 88
    if-eqz p1, :cond_1

    .line 89
    .line 90
    iput-object v0, p1, Ltl0;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    :cond_1
    iput-object v0, p0, Ll8;->W:Ljava/lang/Object;

    .line 93
    .line 94
    :cond_2
    return-void

    .line 95
    :sswitch_1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v0, Lqc;

    .line 98
    .line 99
    iget-object v1, v0, Lqc;->k:Lwl0;

    .line 100
    .line 101
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast p0, Lwl0;

    .line 104
    .line 105
    if-ne v1, p0, :cond_3

    .line 106
    .line 107
    const-string p0, "AudioSource"

    .line 108
    .line 109
    const-string v1, "Unable to get input buffer, the BufferProvider could be transitioning to INACTIVE state."

    .line 110
    .line 111
    invoke-static {p0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    instance-of p0, p1, Ljava/lang/IllegalStateException;

    .line 115
    .line 116
    if-nez p0, :cond_3

    .line 117
    .line 118
    invoke-virtual {v0, p1}, Lqc;->c(Ljava/lang/Throwable;)V

    .line 119
    .line 120
    .line 121
    :cond_3
    return-void

    .line 122
    nop

    .line 123
    :sswitch_data_0
    .sparse-switch
        0x9 -> :sswitch_1
        0x13 -> :sswitch_0
    .end sparse-switch
.end method

.method public final B(Ljava/nio/ByteBuffer;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, [Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    array-length v1, v0

    .line 6
    add-int/lit8 v1, v1, -0x1

    .line 7
    .line 8
    if-ltz v1, :cond_4

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    :goto_0
    aget-object v3, v0, v2

    .line 12
    .line 13
    invoke-virtual {v3}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    if-eq v2, v1, :cond_4

    .line 20
    .line 21
    add-int/lit8 v2, v2, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ljava/util/List;

    .line 27
    .line 28
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    if-nez p0, :cond_3

    .line 33
    .line 34
    if-gtz v2, :cond_1

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    sget-object p1, Lic;->a:Ljava/nio/ByteBuffer;

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_1
    add-int/lit8 v2, v2, -0x1

    .line 46
    .line 47
    aget-object p1, v0, v2

    .line 48
    .line 49
    :cond_2
    :goto_1
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 50
    .line 51
    .line 52
    const/4 p0, 0x0

    .line 53
    throw p0

    .line 54
    :cond_3
    invoke-static {}, Lkk;->a()V

    .line 55
    .line 56
    .line 57
    :cond_4
    return-void
.end method

.method public final C(Landroid/graphics/drawable/Drawable;Z)Landroid/graphics/drawable/Drawable;
    .locals 7

    .line 1
    instance-of v0, p1, Landroid/graphics/drawable/LayerDrawable;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-eqz v0, :cond_3

    .line 5
    .line 6
    check-cast p1, Landroid/graphics/drawable/LayerDrawable;

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/graphics/drawable/LayerDrawable;->getNumberOfLayers()I

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    new-array v0, p2, [Landroid/graphics/drawable/Drawable;

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    move v3, v2

    .line 16
    :goto_0
    if-ge v3, p2, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1, v3}, Landroid/graphics/drawable/LayerDrawable;->getId(I)I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    invoke-virtual {p1, v3}, Landroid/graphics/drawable/LayerDrawable;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    const v6, 0x102000d

    .line 27
    .line 28
    .line 29
    if-eq v4, v6, :cond_0

    .line 30
    .line 31
    const v6, 0x102000f

    .line 32
    .line 33
    .line 34
    if-eq v4, v6, :cond_0

    .line 35
    .line 36
    move v4, v2

    .line 37
    goto :goto_1

    .line 38
    :cond_0
    move v4, v1

    .line 39
    :goto_1
    invoke-virtual {p0, v5, v4}, Lmj3;->C(Landroid/graphics/drawable/Drawable;Z)Landroid/graphics/drawable/Drawable;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    aput-object v4, v0, v3

    .line 44
    .line 45
    add-int/lit8 v3, v3, 0x1

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    new-instance p0, Landroid/graphics/drawable/LayerDrawable;

    .line 49
    .line 50
    invoke-direct {p0, v0}, Landroid/graphics/drawable/LayerDrawable;-><init>([Landroid/graphics/drawable/Drawable;)V

    .line 51
    .line 52
    .line 53
    :goto_2
    if-ge v2, p2, :cond_2

    .line 54
    .line 55
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getId(I)I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setId(II)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerGravity(I)I

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerGravity(II)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerWidth(I)I

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerWidth(II)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerHeight(I)I

    .line 77
    .line 78
    .line 79
    move-result v0

    .line 80
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerHeight(II)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetLeft(I)I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetLeft(II)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetRight(I)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetRight(II)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetTop(I)I

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetTop(II)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetBottom(I)I

    .line 105
    .line 106
    .line 107
    move-result v0

    .line 108
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetBottom(II)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetStart(I)I

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetStart(II)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {p1, v2}, Landroid/graphics/drawable/LayerDrawable;->getLayerInsetEnd(I)I

    .line 119
    .line 120
    .line 121
    move-result v0

    .line 122
    invoke-virtual {p0, v2, v0}, Landroid/graphics/drawable/LayerDrawable;->setLayerInsetEnd(II)V

    .line 123
    .line 124
    .line 125
    add-int/lit8 v2, v2, 0x1

    .line 126
    .line 127
    goto :goto_2

    .line 128
    :cond_2
    return-object p0

    .line 129
    :cond_3
    instance-of v0, p1, Landroid/graphics/drawable/BitmapDrawable;

    .line 130
    .line 131
    if-eqz v0, :cond_6

    .line 132
    .line 133
    check-cast p1, Landroid/graphics/drawable/BitmapDrawable;

    .line 134
    .line 135
    invoke-virtual {p1}, Landroid/graphics/drawable/BitmapDrawable;->getBitmap()Landroid/graphics/Bitmap;

    .line 136
    .line 137
    .line 138
    move-result-object v0

    .line 139
    iget-object v2, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 140
    .line 141
    check-cast v2, Landroid/graphics/Bitmap;

    .line 142
    .line 143
    if-nez v2, :cond_4

    .line 144
    .line 145
    iput-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 146
    .line 147
    :cond_4
    new-instance p0, Landroid/graphics/drawable/ShapeDrawable;

    .line 148
    .line 149
    const/16 v2, 0x8

    .line 150
    .line 151
    new-array v2, v2, [F

    .line 152
    .line 153
    fill-array-data v2, :array_0

    .line 154
    .line 155
    .line 156
    new-instance v3, Landroid/graphics/drawable/shapes/RoundRectShape;

    .line 157
    .line 158
    const/4 v4, 0x0

    .line 159
    invoke-direct {v3, v2, v4, v4}, Landroid/graphics/drawable/shapes/RoundRectShape;-><init>([FLandroid/graphics/RectF;[F)V

    .line 160
    .line 161
    .line 162
    invoke-direct {p0, v3}, Landroid/graphics/drawable/ShapeDrawable;-><init>(Landroid/graphics/drawable/shapes/Shape;)V

    .line 163
    .line 164
    .line 165
    new-instance v2, Landroid/graphics/BitmapShader;

    .line 166
    .line 167
    sget-object v3, Landroid/graphics/Shader$TileMode;->REPEAT:Landroid/graphics/Shader$TileMode;

    .line 168
    .line 169
    sget-object v4, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 170
    .line 171
    invoke-direct {v2, v0, v3, v4}, Landroid/graphics/BitmapShader;-><init>(Landroid/graphics/Bitmap;Landroid/graphics/Shader$TileMode;Landroid/graphics/Shader$TileMode;)V

    .line 172
    .line 173
    .line 174
    invoke-virtual {p0}, Landroid/graphics/drawable/ShapeDrawable;->getPaint()Landroid/graphics/Paint;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 179
    .line 180
    .line 181
    invoke-virtual {p0}, Landroid/graphics/drawable/ShapeDrawable;->getPaint()Landroid/graphics/Paint;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    invoke-virtual {p1}, Landroid/graphics/drawable/BitmapDrawable;->getPaint()Landroid/graphics/Paint;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    invoke-virtual {p1}, Landroid/graphics/Paint;->getColorFilter()Landroid/graphics/ColorFilter;

    .line 190
    .line 191
    .line 192
    move-result-object p1

    .line 193
    invoke-virtual {v0, p1}, Landroid/graphics/Paint;->setColorFilter(Landroid/graphics/ColorFilter;)Landroid/graphics/ColorFilter;

    .line 194
    .line 195
    .line 196
    if-eqz p2, :cond_5

    .line 197
    .line 198
    new-instance p1, Landroid/graphics/drawable/ClipDrawable;

    .line 199
    .line 200
    const/4 p2, 0x3

    .line 201
    invoke-direct {p1, p0, p2, v1}, Landroid/graphics/drawable/ClipDrawable;-><init>(Landroid/graphics/drawable/Drawable;II)V

    .line 202
    .line 203
    .line 204
    return-object p1

    .line 205
    :cond_5
    return-object p0

    .line 206
    :cond_6
    return-object p1

    .line 207
    :array_0
    .array-data 4
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
        0x40a00000    # 5.0f
    .end array-data
.end method

.method public final D()V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 14
    .line 15
    .line 16
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    if-ltz v0, :cond_0

    .line 18
    .line 19
    monitor-exit p0

    .line 20
    return-void

    .line 21
    :cond_0
    :try_start_1
    const-string v0, "Unbalanced call to unblock() detected."

    .line 22
    .line 23
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 24
    .line 25
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 29
    :catchall_0
    move-exception v0

    .line 30
    monitor-exit p0

    .line 31
    throw v0
.end method

.method public final E(Ljava/lang/String;)Ljava/lang/String;
    .locals 9

    .line 1
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/content/Context;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_8

    .line 7
    .line 8
    sget-boolean v2, Lwi3;->b:Z

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    if-nez v2, :cond_7

    .line 12
    .line 13
    const-class v2, Lwi3;

    .line 14
    .line 15
    monitor-enter v2

    .line 16
    :try_start_0
    sget-boolean v4, Lwi3;->b:Z

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    monitor-exit v2

    .line 21
    goto :goto_3

    .line 22
    :cond_0
    const/4 v4, 0x1

    .line 23
    move v5, v4

    .line 24
    :goto_0
    const/4 v6, 0x2

    .line 25
    if-gt v5, v6, :cond_4

    .line 26
    .line 27
    sget-object v6, Lwi3;->a:Landroid/os/UserManager;

    .line 28
    .line 29
    if-nez v6, :cond_1

    .line 30
    .line 31
    const-class v6, Landroid/os/UserManager;

    .line 32
    .line 33
    invoke-virtual {v0, v6}, Landroid/content/Context;->getSystemService(Ljava/lang/Class;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v6

    .line 37
    check-cast v6, Landroid/os/UserManager;

    .line 38
    .line 39
    sput-object v6, Lwi3;->a:Landroid/os/UserManager;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 40
    .line 41
    :cond_1
    if-nez v6, :cond_2

    .line 42
    .line 43
    move v0, v4

    .line 44
    goto :goto_2

    .line 45
    :cond_2
    :try_start_1
    invoke-virtual {v6}, Landroid/os/UserManager;->isUserUnlocked()Z

    .line 46
    .line 47
    .line 48
    move-result v7

    .line 49
    if-nez v7, :cond_3

    .line 50
    .line 51
    invoke-static {}, Landroid/os/Process;->myUserHandle()Landroid/os/UserHandle;

    .line 52
    .line 53
    .line 54
    move-result-object v7

    .line 55
    invoke-virtual {v6, v7}, Landroid/os/UserManager;->isUserRunning(Landroid/os/UserHandle;)Z

    .line 56
    .line 57
    .line 58
    move-result v0
    :try_end_1
    .catch Ljava/lang/NullPointerException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 59
    if-nez v0, :cond_4

    .line 60
    .line 61
    :cond_3
    move v0, v4

    .line 62
    goto :goto_1

    .line 63
    :catch_0
    move-exception v6

    .line 64
    :try_start_2
    const-string v7, "DirectBootUtils"

    .line 65
    .line 66
    const-string v8, "Failed to check if user is unlocked."

    .line 67
    .line 68
    invoke-static {v7, v8, v6}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 69
    .line 70
    .line 71
    sput-object v1, Lwi3;->a:Landroid/os/UserManager;

    .line 72
    .line 73
    add-int/lit8 v5, v5, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_4
    move v0, v3

    .line 77
    :goto_1
    if-eqz v0, :cond_5

    .line 78
    .line 79
    sput-object v1, Lwi3;->a:Landroid/os/UserManager;

    .line 80
    .line 81
    :cond_5
    :goto_2
    if-eqz v0, :cond_6

    .line 82
    .line 83
    sput-boolean v4, Lwi3;->b:Z

    .line 84
    .line 85
    :cond_6
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 86
    if-eqz v0, :cond_8

    .line 87
    .line 88
    :cond_7
    :goto_3
    :try_start_3
    new-instance v0, Ltk2;

    .line 89
    .line 90
    const/16 v2, 0xf

    .line 91
    .line 92
    invoke-direct {v0, p0, p1, v2, v3}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    :try_end_3
    .catch Ljava/lang/IllegalStateException; {:try_start_3 .. :try_end_3} :catch_4
    .catch Ljava/lang/SecurityException; {:try_start_3 .. :try_end_3} :catch_3
    .catch Ljava/lang/NullPointerException; {:try_start_3 .. :try_end_3} :catch_2

    .line 93
    .line 94
    .line 95
    :try_start_4
    invoke-virtual {v0}, Ltk2;->g()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p0
    :try_end_4
    .catch Ljava/lang/SecurityException; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/lang/IllegalStateException; {:try_start_4 .. :try_end_4} :catch_4
    .catch Ljava/lang/NullPointerException; {:try_start_4 .. :try_end_4} :catch_2

    .line 99
    goto :goto_4

    .line 100
    :catch_1
    :try_start_5
    invoke-static {}, Landroid/os/Binder;->clearCallingIdentity()J

    .line 101
    .line 102
    .line 103
    move-result-wide v2
    :try_end_5
    .catch Ljava/lang/IllegalStateException; {:try_start_5 .. :try_end_5} :catch_4
    .catch Ljava/lang/SecurityException; {:try_start_5 .. :try_end_5} :catch_3
    .catch Ljava/lang/NullPointerException; {:try_start_5 .. :try_end_5} :catch_2

    .line 104
    :try_start_6
    invoke-virtual {v0}, Ltk2;->g()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 108
    :try_start_7
    invoke-static {v2, v3}, Landroid/os/Binder;->restoreCallingIdentity(J)V

    .line 109
    .line 110
    .line 111
    :goto_4
    check-cast p0, Ljava/lang/String;

    .line 112
    .line 113
    return-object p0

    .line 114
    :catchall_0
    move-exception p0

    .line 115
    invoke-static {v2, v3}, Landroid/os/Binder;->restoreCallingIdentity(J)V

    .line 116
    .line 117
    .line 118
    throw p0
    :try_end_7
    .catch Ljava/lang/IllegalStateException; {:try_start_7 .. :try_end_7} :catch_4
    .catch Ljava/lang/SecurityException; {:try_start_7 .. :try_end_7} :catch_3
    .catch Ljava/lang/NullPointerException; {:try_start_7 .. :try_end_7} :catch_2

    .line 119
    :catch_2
    move-exception p0

    .line 120
    goto :goto_5

    .line 121
    :catch_3
    move-exception p0

    .line 122
    goto :goto_5

    .line 123
    :catch_4
    move-exception p0

    .line 124
    :goto_5
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object p1

    .line 128
    const-string v0, "Unable to read GServices for: "

    .line 129
    .line 130
    const-string v2, "GservicesLoader"

    .line 131
    .line 132
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    invoke-static {v2, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 137
    .line 138
    .line 139
    return-object v1

    .line 140
    :goto_6
    :try_start_8
    monitor-exit v2
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 141
    throw p0

    .line 142
    :catchall_1
    move-exception p0

    .line 143
    goto :goto_6

    .line 144
    :cond_8
    return-object v1
.end method

.method public final a(Ljava/lang/String;)Lrr2;
    .locals 7

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ltf2;

    .line 4
    .line 5
    const-string v1, ":memory:"

    .line 6
    .line 7
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-nez v2, :cond_0

    .line 12
    .line 13
    iget-object v2, v0, Ltf2;->c:Lpa0;

    .line 14
    .line 15
    iget-object v2, v2, Lpa0;->a:Landroid/content/Context;

    .line 16
    .line 17
    invoke-virtual {v2, p1}, Landroid/content/Context;->getDatabasePath(Ljava/lang/String;)Ljava/io/File;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    :cond_0
    new-instance v2, Lho0;

    .line 29
    .line 30
    iget-boolean v3, v0, Ltf2;->a:Z

    .line 31
    .line 32
    const/4 v4, 0x1

    .line 33
    const/4 v5, 0x0

    .line 34
    if-nez v3, :cond_1

    .line 35
    .line 36
    iget-boolean v3, v0, Ltf2;->b:Z

    .line 37
    .line 38
    if-nez v3, :cond_1

    .line 39
    .line 40
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-nez v1, :cond_1

    .line 45
    .line 46
    move v1, v4

    .line 47
    goto :goto_0

    .line 48
    :cond_1
    move v1, v5

    .line 49
    :goto_0
    invoke-direct {v2, p1, v1}, Lho0;-><init>(Ljava/lang/String;Z)V

    .line 50
    .line 51
    .line 52
    iget-object v1, v2, Lho0;->a:Ljava/util/concurrent/locks/ReentrantLock;

    .line 53
    .line 54
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V

    .line 55
    .line 56
    .line 57
    iget-object v2, v2, Lho0;->b:Ltl0;

    .line 58
    .line 59
    if-eqz v2, :cond_2

    .line 60
    .line 61
    :try_start_0
    invoke-virtual {v2}, Ltl0;->L()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 62
    .line 63
    .line 64
    goto :goto_1

    .line 65
    :catchall_0
    move-exception p0

    .line 66
    move v4, v5

    .line 67
    goto :goto_6

    .line 68
    :cond_2
    :goto_1
    const/4 v3, 0x0

    .line 69
    :try_start_1
    iget-boolean v6, v0, Ltf2;->b:Z

    .line 70
    .line 71
    if-nez v6, :cond_6

    .line 72
    .line 73
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast p0, Ljb0;

    .line 76
    .line 77
    invoke-interface {p0, p1}, Lxg2;->a(Ljava/lang/String;)Lrr2;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    iget-boolean v6, v0, Ltf2;->a:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 82
    .line 83
    if-nez v6, :cond_3

    .line 84
    .line 85
    :try_start_2
    iput-boolean v4, v0, Ltf2;->b:Z

    .line 86
    .line 87
    invoke-virtual {v0, p0}, Ltf2;->b(Lrr2;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 88
    .line 89
    .line 90
    :try_start_3
    iput-boolean v5, v0, Ltf2;->b:Z

    .line 91
    .line 92
    goto :goto_3

    .line 93
    :catchall_1
    move-exception p0

    .line 94
    iput-boolean v5, v0, Ltf2;->b:Z

    .line 95
    .line 96
    throw p0

    .line 97
    :cond_3
    invoke-static {p0}, Ltf2;->a(Lrr2;)V

    .line 98
    .line 99
    .line 100
    iget-object v5, v0, Ltf2;->c:Lpa0;

    .line 101
    .line 102
    iget-object v5, v5, Lpa0;->f:Lvf2;

    .line 103
    .line 104
    sget-object v6, Lvf2;->Y:Lvf2;

    .line 105
    .line 106
    if-ne v5, v6, :cond_4

    .line 107
    .line 108
    const-string v5, "PRAGMA synchronous = NORMAL"

    .line 109
    .line 110
    invoke-static {p0, v5}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    goto :goto_2

    .line 114
    :cond_4
    const-string v5, "PRAGMA synchronous = FULL"

    .line 115
    .line 116
    invoke-static {p0, v5}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    :goto_2
    iget-object v0, v0, Ltf2;->d:Lag2;

    .line 120
    .line 121
    invoke-virtual {v0, p0}, Lag2;->d(Lrr2;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 122
    .line 123
    .line 124
    :goto_3
    if-eqz v2, :cond_5

    .line 125
    .line 126
    :try_start_4
    iget-object v0, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 127
    .line 128
    check-cast v0, Ljava/nio/channels/FileChannel;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_5

    .line 129
    .line 130
    if-eqz v0, :cond_5

    .line 131
    .line 132
    :try_start_5
    invoke-virtual {v0}, Ljava/nio/channels/spi/AbstractInterruptibleChannel;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 133
    .line 134
    .line 135
    :try_start_6
    iput-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 136
    .line 137
    goto :goto_4

    .line 138
    :catchall_2
    move-exception p0

    .line 139
    iput-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 140
    .line 141
    throw p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_5

    .line 142
    :cond_5
    :goto_4
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 143
    .line 144
    .line 145
    return-object p0

    .line 146
    :cond_6
    :try_start_7
    const-string p0, "Recursive database initialization detected. Did you try to use the database instance during initialization? Maybe in one of the callbacks?"

    .line 147
    .line 148
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 149
    .line 150
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 154
    :catchall_3
    move-exception p0

    .line 155
    if-eqz v2, :cond_7

    .line 156
    .line 157
    :try_start_8
    iget-object v0, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 158
    .line 159
    check-cast v0, Ljava/nio/channels/FileChannel;
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_5

    .line 160
    .line 161
    if-eqz v0, :cond_7

    .line 162
    .line 163
    :try_start_9
    invoke-virtual {v0}, Ljava/nio/channels/spi/AbstractInterruptibleChannel;->close()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_4

    .line 164
    .line 165
    .line 166
    :try_start_a
    iput-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    goto :goto_5

    .line 169
    :catchall_4
    move-exception p0

    .line 170
    iput-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 171
    .line 172
    throw p0

    .line 173
    :cond_7
    :goto_5
    throw p0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_5

    .line 174
    :catchall_5
    move-exception p0

    .line 175
    :goto_6
    if-eqz v4, :cond_8

    .line 176
    .line 177
    :try_start_b
    throw p0

    .line 178
    :cond_8
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 179
    .line 180
    new-instance v2, Ljava/lang/StringBuilder;

    .line 181
    .line 182
    const-string v3, "Unable to open database \'"

    .line 183
    .line 184
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 188
    .line 189
    .line 190
    const-string p1, "\'. Was a proper path / name used in Room\'s database builder?"

    .line 191
    .line 192
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object p1

    .line 199
    invoke-direct {v0, p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 200
    .line 201
    .line 202
    throw v0
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_6

    .line 203
    :catchall_6
    move-exception p0

    .line 204
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 205
    .line 206
    .line 207
    throw p0
.end method

.method public final b(Lm2;Landroid/view/MenuItem;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ll2;

    .line 4
    .line 5
    invoke-interface {p0, p1, p2}, Ll2;->b(Lm2;Landroid/view/MenuItem;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final c()F
    .locals 0

    .line 1
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/util/Range;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast p0, Ljava/lang/Number;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Number;->floatValue()F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 10

    .line 1
    iget-byte v0, p0, Lmj3;->W:B

    .line 2
    .line 3
    sparse-switch v0, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Lxs2;

    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lcd0;

    .line 14
    .line 15
    iget-object p0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast p0, Lqi0;

    .line 18
    .line 19
    iget-object v0, p0, Lqi0;->f:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p1}, Lxs2;->close()V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    new-instance v0, Lv5;

    .line 32
    .line 33
    const/16 v1, 0x1b

    .line 34
    .line 35
    invoke-direct {v0, p0, p1, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    new-instance v1, Lm6;

    .line 39
    .line 40
    const/16 v2, 0x10

    .line 41
    .line 42
    invoke-direct {v1, p1, v2}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0, v0, v1}, Lqi0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 46
    .line 47
    .line 48
    :goto_0
    return-void

    .line 49
    :sswitch_0
    check-cast p1, Ljava/lang/Void;

    .line 50
    .line 51
    return-void

    .line 52
    :sswitch_1
    check-cast p1, Lsl0;

    .line 53
    .line 54
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast v0, Lqc;

    .line 57
    .line 58
    iget-object v1, v0, Lqc;->e:Lqm2;

    .line 59
    .line 60
    iget-object v2, v0, Lqc;->d:Lcl;

    .line 61
    .line 62
    iget-boolean v3, v0, Lqc;->h:Z

    .line 63
    .line 64
    if-eqz v3, :cond_8

    .line 65
    .line 66
    iget-object v3, v0, Lqc;->k:Lwl0;

    .line 67
    .line 68
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast p0, Lwl0;

    .line 71
    .line 72
    if-ne v3, p0, :cond_8

    .line 73
    .line 74
    iget-boolean p0, v0, Lqc;->n:Z

    .line 75
    .line 76
    const-string v3, "AudioSource"

    .line 77
    .line 78
    if-eqz p0, :cond_2

    .line 79
    .line 80
    iget-wide v4, v0, Lqc;->o:J

    .line 81
    .line 82
    const-wide/16 v6, 0x0

    .line 83
    .line 84
    cmp-long p0, v4, v6

    .line 85
    .line 86
    const/4 v4, 0x0

    .line 87
    if-lez p0, :cond_1

    .line 88
    .line 89
    const/4 p0, 0x1

    .line 90
    goto :goto_1

    .line 91
    :cond_1
    move p0, v4

    .line 92
    :goto_1
    const/4 v5, 0x0

    .line 93
    invoke-static {v5, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 94
    .line 95
    .line 96
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 97
    .line 98
    .line 99
    move-result-wide v6

    .line 100
    iget-wide v8, v0, Lqc;->o:J

    .line 101
    .line 102
    sub-long/2addr v6, v8

    .line 103
    iget-wide v8, v0, Lqc;->f:J

    .line 104
    .line 105
    cmp-long p0, v6, v8

    .line 106
    .line 107
    if-ltz p0, :cond_2

    .line 108
    .line 109
    iget-boolean p0, v0, Lqc;->n:Z

    .line 110
    .line 111
    invoke-static {v5, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 112
    .line 113
    .line 114
    :try_start_0
    invoke-virtual {v2}, Lcl;->c()V

    .line 115
    .line 116
    .line 117
    const-string p0, "Retry start AudioStream succeed"

    .line 118
    .line 119
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {v1}, Lqm2;->b()V

    .line 123
    .line 124
    .line 125
    iput-boolean v4, v0, Lqc;->n:Z
    :try_end_0
    .catch Ltc; {:try_start_0 .. :try_end_0} :catch_0

    .line 126
    .line 127
    goto :goto_2

    .line 128
    :catch_0
    move-exception p0

    .line 129
    const-string v4, "Retry start AudioStream failed"

    .line 130
    .line 131
    invoke-static {v3, v4, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 132
    .line 133
    .line 134
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 135
    .line 136
    .line 137
    move-result-wide v4

    .line 138
    iput-wide v4, v0, Lqc;->o:J

    .line 139
    .line 140
    :cond_2
    :goto_2
    iget-object p0, v0, Lqc;->u:Lmj3;

    .line 141
    .line 142
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 143
    .line 144
    check-cast p0, Ljava/util/List;

    .line 145
    .line 146
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 147
    .line 148
    .line 149
    move-result p0

    .line 150
    if-eqz p0, :cond_7

    .line 151
    .line 152
    iget-boolean p0, v0, Lqc;->n:Z

    .line 153
    .line 154
    if-nez p0, :cond_3

    .line 155
    .line 156
    move-object v1, v2

    .line 157
    :cond_3
    invoke-virtual {p1}, Lsl0;->d()V

    .line 158
    .line 159
    .line 160
    iget-object p0, p1, Lsl0;->c:Ljava/nio/ByteBuffer;

    .line 161
    .line 162
    invoke-interface {v1, p0}, Luc;->read(Ljava/nio/ByteBuffer;)Lud;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    iget v2, v1, Lud;->a:I

    .line 167
    .line 168
    iget-wide v4, v1, Lud;->b:J

    .line 169
    .line 170
    if-lez v2, :cond_6

    .line 171
    .line 172
    invoke-virtual {p0}, Ljava/nio/Buffer;->position()I

    .line 173
    .line 174
    .line 175
    move-result v1

    .line 176
    add-int/2addr v1, v2

    .line 177
    invoke-virtual {p0, v1}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 178
    .line 179
    .line 180
    iget-boolean v1, v0, Lqc;->q:Z

    .line 181
    .line 182
    if-eqz v1, :cond_4

    .line 183
    .line 184
    invoke-virtual {v0, v2, p0}, Lqc;->e(ILjava/nio/ByteBuffer;)V

    .line 185
    .line 186
    .line 187
    :cond_4
    iget-object v1, v0, Lqc;->i:Lzj2;

    .line 188
    .line 189
    if-eqz v1, :cond_5

    .line 190
    .line 191
    iget-wide v1, v0, Lqc;->s:J

    .line 192
    .line 193
    sub-long v1, v4, v1

    .line 194
    .line 195
    const-wide/32 v6, 0xbebc200

    .line 196
    .line 197
    .line 198
    cmp-long v1, v1, v6

    .line 199
    .line 200
    if-ltz v1, :cond_5

    .line 201
    .line 202
    iput-wide v4, v0, Lqc;->s:J

    .line 203
    .line 204
    invoke-virtual {v0, p0}, Lqc;->f(Ljava/nio/ByteBuffer;)V

    .line 205
    .line 206
    .line 207
    :cond_5
    const-wide/16 v1, 0x3e8

    .line 208
    .line 209
    div-long/2addr v4, v1

    .line 210
    invoke-virtual {p1, v4, v5}, Lsl0;->b(J)V

    .line 211
    .line 212
    .line 213
    invoke-virtual {p1}, Lsl0;->c()Z

    .line 214
    .line 215
    .line 216
    goto :goto_3

    .line 217
    :cond_6
    const-string p0, "Unable to read data from AudioStream."

    .line 218
    .line 219
    invoke-static {v3, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    invoke-virtual {p1}, Lsl0;->a()Z

    .line 223
    .line 224
    .line 225
    :goto_3
    invoke-virtual {v0}, Lqc;->j()V

    .line 226
    .line 227
    .line 228
    goto :goto_4

    .line 229
    :cond_7
    :try_start_1
    invoke-virtual {v0, p1}, Lqc;->g(Lsl0;)V

    .line 230
    .line 231
    .line 232
    invoke-virtual {v0}, Lqc;->j()V
    :try_end_1
    .catch Lrc; {:try_start_1 .. :try_end_1} :catch_1

    .line 233
    .line 234
    .line 235
    goto :goto_4

    .line 236
    :catch_1
    move-exception p0

    .line 237
    const-string v1, "Audio processing failed"

    .line 238
    .line 239
    invoke-static {v3, v1, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v0}, Lqc;->b()V

    .line 243
    .line 244
    .line 245
    invoke-virtual {p1}, Lsl0;->a()Z

    .line 246
    .line 247
    .line 248
    invoke-virtual {v0, p0}, Lqc;->c(Ljava/lang/Throwable;)V

    .line 249
    .line 250
    .line 251
    goto :goto_4

    .line 252
    :cond_8
    invoke-virtual {p1}, Lsl0;->a()Z

    .line 253
    .line 254
    .line 255
    :goto_4
    return-void

    .line 256
    nop

    .line 257
    :sswitch_data_0
    .sparse-switch
        0x9 -> :sswitch_1
        0x13 -> :sswitch_0
    .end sparse-switch
.end method

.method public final e(Lm2;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ll2;

    .line 4
    .line 5
    invoke-interface {v0, p1}, Ll2;->e(Lm2;)V

    .line 6
    .line 7
    .line 8
    iget-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Lj8;

    .line 11
    .line 12
    iget-object v0, p1, Lj8;->s0:Landroid/widget/PopupWindow;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    iget-object v0, p1, Lj8;->h0:Landroid/view/Window;

    .line 17
    .line 18
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iget-object v1, p1, Lj8;->t0:Lx7;

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 25
    .line 26
    .line 27
    :cond_0
    iget-object v0, p1, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 28
    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    iget-object v0, p1, Lj8;->u0:Li73;

    .line 32
    .line 33
    if-eqz v0, :cond_1

    .line 34
    .line 35
    invoke-virtual {v0}, Li73;->b()V

    .line 36
    .line 37
    .line 38
    :cond_1
    iget-object v0, p1, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 39
    .line 40
    invoke-static {v0}, Lu63;->b(Landroid/view/View;)Li73;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    const/4 v1, 0x0

    .line 45
    invoke-virtual {v0, v1}, Li73;->a(F)V

    .line 46
    .line 47
    .line 48
    iput-object v0, p1, Lj8;->u0:Li73;

    .line 49
    .line 50
    new-instance v1, Ly7;

    .line 51
    .line 52
    const/4 v2, 0x2

    .line 53
    invoke-direct {v1, p0, v2}, Ly7;-><init>(Ljava/lang/Object;B)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, v1}, Li73;->d(Ll73;)V

    .line 57
    .line 58
    .line 59
    :cond_2
    iget-object p0, p1, Lj8;->j0:Lo7;

    .line 60
    .line 61
    iget-object v0, p1, Lj8;->q0:Lm2;

    .line 62
    .line 63
    invoke-interface {p0, v0}, Lo7;->onSupportActionModeFinished(Lm2;)V

    .line 64
    .line 65
    .line 66
    const/4 p0, 0x0

    .line 67
    iput-object p0, p1, Lj8;->q0:Lm2;

    .line 68
    .line 69
    iget-object p0, p1, Lj8;->w0:Landroid/view/ViewGroup;

    .line 70
    .line 71
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 72
    .line 73
    invoke-virtual {p0}, Landroid/view/View;->requestApplyInsets()V

    .line 74
    .line 75
    .line 76
    invoke-virtual {p1}, Lj8;->K()V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method public final f(Lm2;Lwq1;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ll2;

    .line 4
    .line 5
    invoke-interface {p0, p1, p2}, Ll2;->f(Lm2;Lwq1;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 2

    .line 1
    iget-object p2, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p2, Landroid/content/Context;

    .line 4
    .line 5
    invoke-virtual {p2}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 6
    .line 7
    .line 8
    move-result-object p2

    .line 9
    iget-object p2, p2, Landroid/content/pm/ApplicationInfo;->sourceDir:Ljava/lang/String;

    .line 10
    .line 11
    new-instance v0, Ljava/io/File;

    .line 12
    .line 13
    invoke-direct {v0, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    const-string p0, "soloader.recovery.CheckBaseApkExists"

    .line 23
    .line 24
    const-string p1, "Base apk exists: "

    .line 25
    .line 26
    invoke-static {p1, p2, p0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    return p0

    .line 31
    :cond_0
    const-string v0, "Base apk does not exist: "

    .line 32
    .line 33
    const-string v1, ". "

    .line 34
    .line 35
    invoke-static {v0, p2, v1}, Lc70;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    move-result-object p2

    .line 39
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p0, Lk4;

    .line 42
    .line 43
    invoke-virtual {p0, p2}, Lk4;->k(Ljava/lang/StringBuilder;)V

    .line 44
    .line 45
    .line 46
    new-instance p0, Ldw1;

    .line 47
    .line 48
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p2

    .line 52
    invoke-direct {p0, p2, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    throw p0
.end method

.method public final getResult()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ly13;

    .line 4
    .line 5
    return-object p0
.end method

.method public final h(Ljava/io/File;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lmm;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lmm;->e(Ljava/io/File;)Lmj3;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v1, v0, Lmj3;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v1, Ljava/lang/String;

    .line 14
    .line 15
    const-string v2, ".cnt"

    .line 16
    .line 17
    if-ne v1, v2, :cond_0

    .line 18
    .line 19
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Ljava/util/ArrayList;

    .line 22
    .line 23
    new-instance v1, Lpb0;

    .line 24
    .line 25
    iget-object v0, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v0, Ljava/lang/String;

    .line 28
    .line 29
    invoke-direct {v1, p1, v0}, Lpb0;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    :cond_0
    return-void
.end method

.method public final i(Lm2;Lwq1;)Z
    .locals 2

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lj8;

    .line 4
    .line 5
    iget-object v0, v0, Lj8;->w0:Landroid/view/ViewGroup;

    .line 6
    .line 7
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/view/View;->requestApplyInsets()V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Ll2;

    .line 15
    .line 16
    invoke-interface {p0, p1, p2}, Ll2;->i(Lm2;Lwq1;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0
.end method

.method public final j(Ljava/io/File;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final k()F
    .locals 0

    .line 1
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/util/Range;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast p0, Ljava/lang/Number;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Number;->floatValue()F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method

.method public final l(Ljava/io/File;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final m(Ljava/lang/CharSequence;IILk03;)Z
    .locals 3

    .line 1
    iget v0, p4, Lk03;->c:I

    .line 2
    .line 3
    and-int/lit8 v0, v0, 0x4

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    if-lez v0, :cond_0

    .line 7
    .line 8
    return v1

    .line 9
    :cond_0
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Ly13;

    .line 12
    .line 13
    if-nez v0, :cond_2

    .line 14
    .line 15
    new-instance v0, Ly13;

    .line 16
    .line 17
    instance-of v2, p1, Landroid/text/Spannable;

    .line 18
    .line 19
    if-eqz v2, :cond_1

    .line 20
    .line 21
    check-cast p1, Landroid/text/Spannable;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    new-instance v2, Landroid/text/SpannableString;

    .line 25
    .line 26
    invoke-direct {v2, p1}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 27
    .line 28
    .line 29
    move-object p1, v2

    .line 30
    :goto_0
    invoke-direct {v0, p1}, Ly13;-><init>(Landroid/text/Spannable;)V

    .line 31
    .line 32
    .line 33
    iput-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 34
    .line 35
    :cond_2
    iget-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p1, Lew1;

    .line 38
    .line 39
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    new-instance p1, Ll03;

    .line 43
    .line 44
    invoke-direct {p1, p4}, Ll03;-><init>(Lk03;)V

    .line 45
    .line 46
    .line 47
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast p0, Ly13;

    .line 50
    .line 51
    const/16 p4, 0x21

    .line 52
    .line 53
    invoke-virtual {p0, p1, p2, p3, p4}, Ly13;->setSpan(Ljava/lang/Object;III)V

    .line 54
    .line 55
    .line 56
    return v1
.end method

.method public final n()Z
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    monitor-exit p0

    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    :try_start_1
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicInteger;->incrementAndGet()I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    .line 22
    monitor-exit p0

    .line 23
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :catchall_0
    move-exception v0

    .line 26
    monitor-exit p0

    .line 27
    throw v0
.end method

.method public final o(Lu10;)Landroid/graphics/drawable/Drawable;
    .locals 3

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Llb0;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_3

    .line 8
    .line 9
    check-cast p1, Llb0;

    .line 10
    .line 11
    iget-object v0, p1, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 12
    .line 13
    if-eqz v0, :cond_5

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->isRecycled()Z

    .line 16
    .line 17
    .line 18
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    if-nez v2, :cond_5

    .line 20
    .line 21
    :try_start_1
    new-instance v2, Landroid/graphics/drawable/BitmapDrawable;

    .line 22
    .line 23
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Landroid/content/res/Resources;

    .line 26
    .line 27
    invoke-direct {v2, p0, v0}, Landroid/graphics/drawable/BitmapDrawable;-><init>(Landroid/content/res/Resources;Landroid/graphics/Bitmap;)V

    .line 28
    .line 29
    .line 30
    iget p0, p1, Llb0;->c0:I

    .line 31
    .line 32
    if-eqz p0, :cond_0

    .line 33
    .line 34
    iget p0, p1, Llb0;->c0:I

    .line 35
    .line 36
    const/4 v0, -0x1

    .line 37
    if-ne p0, v0, :cond_1

    .line 38
    .line 39
    :cond_0
    iget p0, p1, Llb0;->d0:I

    .line 40
    .line 41
    const/4 v0, 0x1

    .line 42
    if-eq p0, v0, :cond_2

    .line 43
    .line 44
    iget p0, p1, Llb0;->d0:I

    .line 45
    .line 46
    if-eqz p0, :cond_2

    .line 47
    .line 48
    :cond_1
    new-instance p0, Lk02;

    .line 49
    .line 50
    iget v0, p1, Llb0;->c0:I

    .line 51
    .line 52
    iget p1, p1, Llb0;->d0:I

    .line 53
    .line 54
    invoke-direct {p0, v2, v0, p1}, Lk02;-><init>(Landroid/graphics/drawable/BitmapDrawable;II)V
    :try_end_1
    .catch Ljava/lang/IllegalStateException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 55
    .line 56
    .line 57
    invoke-static {}, Lqy0;->c()V

    .line 58
    .line 59
    .line 60
    return-object p0

    .line 61
    :cond_2
    invoke-static {}, Lqy0;->c()V

    .line 62
    .line 63
    .line 64
    return-object v2

    .line 65
    :cond_3
    :try_start_2
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast p0, Ljb0;

    .line 68
    .line 69
    if-eqz p0, :cond_5

    .line 70
    .line 71
    instance-of v0, p1, Lmb0;

    .line 72
    .line 73
    if-eqz v0, :cond_5

    .line 74
    .line 75
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    instance-of p0, p1, Lmb0;

    .line 79
    .line 80
    if-eqz p0, :cond_4

    .line 81
    .line 82
    check-cast p1, Lmb0;

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_4
    move-object p1, v1

    .line 86
    :goto_0
    if-eqz p1, :cond_5

    .line 87
    .line 88
    iget-object p0, p1, Lmb0;->Z:Landroid/graphics/drawable/Drawable;

    .line 89
    .line 90
    if-eqz p0, :cond_5

    .line 91
    .line 92
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getConstantState()Landroid/graphics/drawable/Drawable$ConstantState;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    if-eqz p0, :cond_5

    .line 97
    .line 98
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable$ConstantState;->newDrawable()Landroid/graphics/drawable/Drawable;

    .line 99
    .line 100
    .line 101
    move-result-object v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 102
    :catch_0
    :cond_5
    invoke-static {}, Lqy0;->c()V

    .line 103
    .line 104
    .line 105
    return-object v1

    .line 106
    :catchall_0
    move-exception p0

    .line 107
    invoke-static {}, Lqy0;->c()V

    .line 108
    .line 109
    .line 110
    throw p0
.end method

.method public final q()Landroid/graphics/Rect;
    .locals 1

    .line 1
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_ACTIVE_ARRAY_SIZE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast p0, Lio;

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    check-cast p0, Landroid/graphics/Rect;

    .line 22
    .line 23
    return-object p0
.end method

.method public final r()Ljava/nio/ByteBuffer;
    .locals 4

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, [Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    iget-object v1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/util/List;

    .line 8
    .line 9
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    sget-object p0, Lic;->a:Ljava/nio/ByteBuffer;

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    array-length v1, v0

    .line 19
    add-int/lit8 v1, v1, -0x1

    .line 20
    .line 21
    aget-object v2, v0, v1

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    if-eqz v3, :cond_1

    .line 28
    .line 29
    return-object v2

    .line 30
    :cond_1
    sget-object v2, Lic;->a:Ljava/nio/ByteBuffer;

    .line 31
    .line 32
    invoke-virtual {p0, v2}, Lmj3;->B(Ljava/nio/ByteBuffer;)V

    .line 33
    .line 34
    .line 35
    aget-object p0, v0, v1

    .line 36
    .line 37
    return-object p0
.end method

.method public final bridge synthetic registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;
    .locals 1

    .line 1
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-virtual {v0, p1, p2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    iget-object p2, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p2, Ljava/util/HashMap;

    .line 11
    .line 12
    invoke-virtual {p2, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    return-object p0
.end method

.method public s(Landroid/util/AttributeSet;I)V
    .locals 8

    .line 1
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/widget/AbsSeekBar;

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    sget-object v2, Lmj3;->a0:[I

    .line 10
    .line 11
    invoke-static {v1, p1, v2, p2}, Lhi2;->j(Landroid/content/Context;Landroid/util/AttributeSet;[II)Lhi2;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const/4 p2, 0x0

    .line 16
    invoke-virtual {p1, p2}, Lhi2;->g(I)Landroid/graphics/drawable/Drawable;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    const/4 v2, 0x1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    instance-of v3, v1, Landroid/graphics/drawable/AnimationDrawable;

    .line 24
    .line 25
    if-eqz v3, :cond_1

    .line 26
    .line 27
    check-cast v1, Landroid/graphics/drawable/AnimationDrawable;

    .line 28
    .line 29
    invoke-virtual {v1}, Landroid/graphics/drawable/AnimationDrawable;->getNumberOfFrames()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    new-instance v4, Landroid/graphics/drawable/AnimationDrawable;

    .line 34
    .line 35
    invoke-direct {v4}, Landroid/graphics/drawable/AnimationDrawable;-><init>()V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v1}, Landroid/graphics/drawable/AnimationDrawable;->isOneShot()Z

    .line 39
    .line 40
    .line 41
    move-result v5

    .line 42
    invoke-virtual {v4, v5}, Landroid/graphics/drawable/AnimationDrawable;->setOneShot(Z)V

    .line 43
    .line 44
    .line 45
    move v5, p2

    .line 46
    :goto_0
    const/16 v6, 0x2710

    .line 47
    .line 48
    if-ge v5, v3, :cond_0

    .line 49
    .line 50
    invoke-virtual {v1, v5}, Landroid/graphics/drawable/AnimationDrawable;->getFrame(I)Landroid/graphics/drawable/Drawable;

    .line 51
    .line 52
    .line 53
    move-result-object v7

    .line 54
    invoke-virtual {p0, v7, v2}, Lmj3;->C(Landroid/graphics/drawable/Drawable;Z)Landroid/graphics/drawable/Drawable;

    .line 55
    .line 56
    .line 57
    move-result-object v7

    .line 58
    invoke-virtual {v7, v6}, Landroid/graphics/drawable/Drawable;->setLevel(I)Z

    .line 59
    .line 60
    .line 61
    invoke-virtual {v1, v5}, Landroid/graphics/drawable/AnimationDrawable;->getDuration(I)I

    .line 62
    .line 63
    .line 64
    move-result v6

    .line 65
    invoke-virtual {v4, v7, v6}, Landroid/graphics/drawable/AnimationDrawable;->addFrame(Landroid/graphics/drawable/Drawable;I)V

    .line 66
    .line 67
    .line 68
    add-int/lit8 v5, v5, 0x1

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_0
    invoke-virtual {v4, v6}, Landroid/graphics/drawable/Drawable;->setLevel(I)Z

    .line 72
    .line 73
    .line 74
    move-object v1, v4

    .line 75
    :cond_1
    invoke-virtual {v0, v1}, Landroid/widget/ProgressBar;->setIndeterminateDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 76
    .line 77
    .line 78
    :cond_2
    invoke-virtual {p1, v2}, Lhi2;->g(I)Landroid/graphics/drawable/Drawable;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    if-eqz v1, :cond_3

    .line 83
    .line 84
    invoke-virtual {p0, v1, p2}, Lmj3;->C(Landroid/graphics/drawable/Drawable;Z)Landroid/graphics/drawable/Drawable;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-virtual {v0, p0}, Landroid/widget/ProgressBar;->setProgressDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 89
    .line 90
    .line 91
    :cond_3
    invoke-virtual {p1}, Lhi2;->l()V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method public final t(Lv23;)Lad0;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lx0;->k()Landroid/hardware/camera2/CaptureRequest$Key;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    filled-new-array {p0}, [Landroid/hardware/camera2/CaptureRequest$Key;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-static {p0}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 17
    .line 18
    const/16 v1, 0x22

    .line 19
    .line 20
    if-lt v0, v1, :cond_0

    .line 21
    .line 22
    invoke-static {}, Lg6;->e()Landroid/hardware/camera2/CaptureRequest$Key;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    :cond_0
    invoke-interface {p1, p0}, Lv23;->h(Ljava/util/List;)Lad0;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget-byte v0, p0, Lmj3;->W:B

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
    iget-object v0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Ljava/lang/String;

    .line 14
    .line 15
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast p0, Ljava/lang/String;

    .line 18
    .line 19
    const-string v1, "("

    .line 20
    .line 21
    const-string v2, ")"

    .line 22
    .line 23
    invoke-static {v0, v1, p0, v2}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x17
        :pswitch_0
    .end packed-switch
.end method

.method public final u(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p1, Lyb;

    .line 7
    .line 8
    iget-object p1, p1, Lyb;->a:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Ljava/util/List;

    .line 11
    .line 12
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 27
    .line 28
    iget-object v1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v1, Lxc2;

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;->onClosed(Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-void
.end method

.method public final v(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p1, Lyb;

    .line 7
    .line 8
    iget-object p1, p1, Lyb;->a:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Ljava/util/List;

    .line 11
    .line 12
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 27
    .line 28
    iget-object v1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v1, Lxc2;

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;->onConfigureFailed(Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-void
.end method

.method public final w(FLv23;)Lad0;
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lmj3;->k()F

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p0}, Lmj3;->c()F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    cmpg-float v1, p1, v1

    .line 13
    .line 14
    if-gtz v1, :cond_1

    .line 15
    .line 16
    cmpg-float v0, v0, p1

    .line 17
    .line 18
    if-gtz v0, :cond_1

    .line 19
    .line 20
    invoke-static {}, Lx0;->k()Landroid/hardware/camera2/CaptureRequest$Key;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    new-instance v1, Li12;

    .line 29
    .line 30
    invoke-direct {v1, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    filled-new-array {v1}, [Li12;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-static {p1}, Lfp1;->f([Li12;)Ljava/util/LinkedHashMap;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 42
    .line 43
    const/16 v1, 0x22

    .line 44
    .line 45
    if-lt v0, v1, :cond_0

    .line 46
    .line 47
    sget-object v2, Lot;->i:Lnt;

    .line 48
    .line 49
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p0, Lxt;

    .line 52
    .line 53
    iget-object p0, p0, Lxt;->b:Lot;

    .line 54
    .line 55
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    if-lt v0, v1, :cond_0

    .line 62
    .line 63
    invoke-static {}, Lg6;->d()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    check-cast p0, Lio;

    .line 71
    .line 72
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    check-cast p0, [I

    .line 77
    .line 78
    if-eqz p0, :cond_0

    .line 79
    .line 80
    const/4 v0, 0x1

    .line 81
    invoke-static {p0, v0}, Lbb;->e([II)Z

    .line 82
    .line 83
    .line 84
    move-result p0

    .line 85
    if-ne p0, v0, :cond_0

    .line 86
    .line 87
    invoke-static {}, Lg6;->e()Landroid/hardware/camera2/CaptureRequest$Key;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    invoke-interface {p1, p0, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    :cond_0
    sget-object p0, Lt23;->b:La50;

    .line 99
    .line 100
    invoke-interface {p2, p1, p0}, Lv23;->j(Ljava/util/Map;La50;)Lad0;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0

    .line 105
    :cond_1
    const-string p0, "Failed requirement."

    .line 106
    .line 107
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    const/4 p0, 0x0

    .line 111
    return-object p0
.end method

.method public final x(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p1, Lyb;

    .line 7
    .line 8
    iget-object p1, p1, Lyb;->a:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p1, Ljava/util/List;

    .line 11
    .line 12
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 27
    .line 28
    iget-object v1, p0, Lmj3;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v1, Lxc2;

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;->onConfigured(Landroid/hardware/camera2/CameraCaptureSession;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-void
.end method

.method public final y(Lwu0;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Llg1;

    .line 4
    .line 5
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lnu0;

    .line 8
    .line 9
    iget v1, p1, Lwu0;->b:I

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    iget-object p1, p1, Lwu0;->a:Landroid/graphics/Typeface;

    .line 14
    .line 15
    new-instance v1, Lyz0;

    .line 16
    .line 17
    const/4 v2, 0x7

    .line 18
    invoke-direct {v1, p0, p1, v2}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, v1}, Llg1;->execute(Ljava/lang/Runnable;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    new-instance p1, Le4;

    .line 26
    .line 27
    invoke-direct {p1, p0, v1}, Le4;-><init>(Lnu0;I)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0, p1}, Llg1;->execute(Ljava/lang/Runnable;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final z(Ljava/lang/String;Landroid/hardware/camera2/CameraDevice$StateCallback;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lbx2;

    .line 4
    .line 5
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljavax/inject/Provider;

    .line 8
    .line 9
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Landroid/hardware/camera2/CameraManager;

    .line 14
    .line 15
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const-string v2, "#openCamera"

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    :try_start_0
    invoke-static {v1}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 29
    .line 30
    const/16 v2, 0x1c

    .line 31
    .line 32
    if-lt v1, v2, :cond_0

    .line 33
    .line 34
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    iget-object v0, v0, Lbx2;->g:Lxt2;

    .line 38
    .line 39
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    check-cast v0, Ljava/util/concurrent/Executor;

    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-static {p0, p1, v0, p2}, Lv0;->k(Landroid/hardware/camera2/CameraManager;Ljava/lang/String;Ljava/util/concurrent/Executor;Landroid/hardware/camera2/CameraDevice$StateCallback;)V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    invoke-virtual {v0}, Lbx2;->a()Landroid/os/Handler;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {p0, p1, p2, v0}, Landroid/hardware/camera2/CameraManager;->openCamera(Ljava/lang/String;Landroid/hardware/camera2/CameraDevice$StateCallback;Landroid/os/Handler;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    :goto_0
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :catchall_0
    move-exception p0

    .line 64
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 65
    .line 66
    .line 67
    throw p0
.end method
