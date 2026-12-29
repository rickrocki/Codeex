.class public La93;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lorg/chromium/support_lib_boundary/WebMessageListenerBoundaryInterface;
.implements Lpr1;
.implements Lty1;
.implements Lu9;
.implements Llh;
.implements Lgp0;
.implements Ljc2;
.implements Ljavax/inject/Provider;
.implements Lit0;
.implements Ltz0;
.implements Landroidx/activity/result/ActivityResultCallback;
.implements Ldn;
.implements Leh1;
.implements Lcz1;


# static fields
.field public static final Y:Ljava/lang/Object;

.field public static Z:La93;

.field public static a0:I


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, La93;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(B)V
    .locals 1

    .line 1
    iput-byte p1, p0, La93;->W:B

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
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    .line 14
    .line 15
    return-void

    .line 16
    :sswitch_0
    new-instance p1, Ljb0;

    .line 17
    .line 18
    const/16 v0, 0x15

    .line 19
    .line 20
    invoke-direct {p1, v0}, Ljb0;-><init>(B)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    .line 27
    .line 28
    return-void

    .line 29
    :sswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 30
    .line 31
    .line 32
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 33
    .line 34
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    .line 38
    .line 39
    return-void

    .line 40
    :sswitch_2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 44
    .line 45
    const/16 v0, 0x10

    .line 46
    .line 47
    invoke-direct {p1, v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>(I)V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    .line 51
    .line 52
    return-void

    .line 53
    :sswitch_data_0
    .sparse-switch
        0xc -> :sswitch_2
        0x19 -> :sswitch_1
        0x1b -> :sswitch_0
    .end sparse-switch
.end method

.method public synthetic constructor <init>(BZ)V
    .locals 0

    .line 58
    iput-byte p1, p0, La93;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lf82;)V
    .locals 1

    const/16 v0, 0x13

    iput-byte v0, p0, La93;->W:B

    .line 56
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 57
    const-class v0, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    invoke-virtual {p1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    move-result-object p1

    check-cast p1, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Liw1;)V
    .locals 2

    const/16 v0, 0x8

    iput-byte v0, p0, La93;->W:B

    .line 54
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 55
    new-instance v0, Leo2;

    const/16 v1, 0x8

    invoke-direct {v0, p1, v1}, Leo2;-><init>(Ljava/lang/Object;B)V

    iput-object v0, p0, La93;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 53
    iput-byte p2, p0, La93;->W:B

    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lorg/asyncstorage/legacy_storage/StorageDb;)V
    .locals 1

    const/16 v0, 0x1c

    iput-byte v0, p0, La93;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 60
    invoke-virtual {p1}, Lorg/asyncstorage/legacy_storage/StorageDb;->l()Lkp2;

    move-result-object p1

    iput-object p1, p0, La93;->X:Ljava/lang/Object;

    return-void
.end method

.method public static q()La93;
    .locals 4

    .line 1
    sget-object v0, La93;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, La93;->Z:La93;

    .line 5
    .line 6
    const/4 v2, 0x1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object v3, v1, La93;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v3, La93;

    .line 12
    .line 13
    sput-object v3, La93;->Z:La93;

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    iput-object v3, v1, La93;->X:Ljava/lang/Object;

    .line 17
    .line 18
    sget v3, La93;->a0:I

    .line 19
    .line 20
    sub-int/2addr v3, v2

    .line 21
    sput v3, La93;->a0:I

    .line 22
    .line 23
    monitor-exit v0

    .line 24
    return-object v1

    .line 25
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    new-instance v0, La93;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    invoke-direct {v0, v2, v1}, La93;-><init>(BZ)V

    .line 30
    .line 31
    .line 32
    return-object v0

    .line 33
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    throw v1

    .line 35
    :catchall_0
    move-exception v1

    .line 36
    goto :goto_0
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-byte v0, p0, La93;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :pswitch_0
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Lcd1;

    .line 9
    .line 10
    invoke-interface {p0}, Lqd1;->close()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_1
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Lcn;

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_2
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Lbm0;

    .line 25
    .line 26
    const/4 v0, 0x0

    .line 27
    const-string v1, "Unable to acquire InputBuffer."

    .line 28
    .line 29
    invoke-virtual {p0, v1, v0, p1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :pswitch_data_0
    .packed-switch 0xe
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final a(Lwq1;Z)V
    .locals 2

    .line 1
    instance-of v0, p1, Lcr2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lcr2;

    .line 7
    .line 8
    iget-object v0, v0, Lcr2;->z:Lwq1;

    .line 9
    .line 10
    invoke-virtual {v0}, Lwq1;->k()Lwq1;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    const/4 v1, 0x0

    .line 15
    invoke-virtual {v0, v1}, Lwq1;->c(Z)V

    .line 16
    .line 17
    .line 18
    :cond_0
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Lh2;

    .line 21
    .line 22
    iget-object p0, p0, Lh2;->a0:Lpr1;

    .line 23
    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    invoke-interface {p0, p1, p2}, Lpr1;->a(Lwq1;Z)V

    .line 27
    .line 28
    .line 29
    :cond_1
    return-void
.end method

.method public final b()Lcu1;
    .locals 0

    const/4 p0, 0x0

    throw p0
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 3

    .line 1
    check-cast p1, Lf3;

    .line 2
    .line 3
    iget-object v0, p0, La93;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Landroidx/fragment/app/x;

    .line 6
    .line 7
    iget-object v1, v0, Landroidx/fragment/app/x;->F:Ljava/util/ArrayDeque;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->pollFirst()Ljava/lang/Object;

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
    const-string v0, "No IntentSenders were started for "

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
    const-string p1, "Intent Sender result delivered for unknown Fragment "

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
    .locals 3

    .line 1
    iget-byte v0, p0, La93;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :pswitch_0
    check-cast p1, Ljava/lang/Void;

    .line 7
    .line 8
    return-void

    .line 9
    :pswitch_1
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lcn;

    .line 12
    .line 13
    :try_start_0
    invoke-virtual {p0, p1}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :catchall_0
    move-exception p1

    .line 18
    invoke-virtual {p0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 19
    .line 20
    .line 21
    :goto_0
    return-void

    .line 22
    :pswitch_2
    check-cast p1, Lsl0;

    .line 23
    .line 24
    iget-object v0, p0, La93;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Lbm0;

    .line 27
    .line 28
    iget-object v1, v0, Lbm0;->q:Ltl0;

    .line 29
    .line 30
    invoke-virtual {v1}, Ltl0;->Q()J

    .line 31
    .line 32
    .line 33
    move-result-wide v1

    .line 34
    invoke-virtual {p1, v1, v2}, Lsl0;->b(J)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Lsl0;->d()V

    .line 38
    .line 39
    .line 40
    const/4 v1, 0x1

    .line 41
    iput-boolean v1, p1, Lsl0;->h:Z

    .line 42
    .line 43
    invoke-virtual {p1}, Lsl0;->c()Z

    .line 44
    .line 45
    .line 46
    iget-object p1, p1, Lsl0;->d:Lfn;

    .line 47
    .line 48
    invoke-static {p1}, Lxf2;->f(Lom1;)Lom1;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    new-instance v1, Leo2;

    .line 53
    .line 54
    const/16 v2, 0xd

    .line 55
    .line 56
    invoke-direct {v1, p0, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 57
    .line 58
    .line 59
    iget-object p0, v0, Lbm0;->h:Lzj2;

    .line 60
    .line 61
    invoke-static {p1, v1, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :pswitch_data_0
    .packed-switch 0xe
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final e(Ldl0;I)V
    .locals 12

    .line 1
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lzd2;

    .line 4
    .line 5
    iget-object v1, p0, Lqd0;->b:Ly50;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz p1, :cond_3

    .line 9
    .line 10
    iget-object v0, p0, Lzd2;->d:Lpt1;

    .line 11
    .line 12
    invoke-virtual {p1}, Ldl0;->z()V

    .line 13
    .line 14
    .line 15
    iget-object v3, p1, Ldl0;->X:Ljc1;

    .line 16
    .line 17
    iget-boolean v4, p0, Lzd2;->c:Z

    .line 18
    .line 19
    invoke-virtual {v0, v3, v4}, Lpt1;->createImageTranscoder(Ljc1;Z)Lnd1;

    .line 20
    .line 21
    .line 22
    move-result-object v5

    .line 23
    iget-object v3, p0, Lzd2;->e:Li62;

    .line 24
    .line 25
    move-object v0, v3

    .line 26
    check-cast v0, Lth;

    .line 27
    .line 28
    iget-object v4, v0, Lth;->c:Lxf1;

    .line 29
    .line 30
    const-string v11, "ResizeAndRotateProducer"

    .line 31
    .line 32
    invoke-virtual {v4, v3, v11}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    iget-object v0, v0, Lth;->a:Lld1;

    .line 36
    .line 37
    iget-object v4, p0, Lzd2;->h:Lae2;

    .line 38
    .line 39
    iget-object v4, v4, Lae2;->b:Ltl0;

    .line 40
    .line 41
    new-instance v7, Lqq1;

    .line 42
    .line 43
    iget-object v4, v4, Ltl0;->X:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast v4, Lnq1;

    .line 46
    .line 47
    iget-object v6, v4, Lnq1;->f0:[I

    .line 48
    .line 49
    const/4 v8, 0x0

    .line 50
    aget v6, v6, v8

    .line 51
    .line 52
    invoke-direct {v7, v4, v6}, Lqq1;-><init>(Lnq1;I)V

    .line 53
    .line 54
    .line 55
    const/4 v4, 0x1

    .line 56
    :try_start_0
    invoke-virtual {v0}, Lld1;->getRotationOptions()Leg2;

    .line 57
    .line 58
    .line 59
    move-result-object v8

    .line 60
    invoke-virtual {v0}, Lld1;->getResizeOptions()Lce2;

    .line 61
    .line 62
    .line 63
    move-result-object v9

    .line 64
    invoke-virtual {p1}, Ldl0;->z()V

    .line 65
    .line 66
    .line 67
    iget-object v10, p1, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 68
    .line 69
    move-object v6, p1

    .line 70
    invoke-interface/range {v5 .. v10}, Lnd1;->b(Ldl0;Lqq1;Leg2;Lce2;Landroid/graphics/ColorSpace;)Lg90;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    iget-byte v8, p1, Lg90;->X:B

    .line 75
    .line 76
    const/4 v9, 0x2

    .line 77
    if-eq v8, v9, :cond_1

    .line 78
    .line 79
    invoke-virtual {v0}, Lld1;->getResizeOptions()Lce2;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-interface {v5}, Lnd1;->a()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v5

    .line 87
    invoke-virtual {p0, v6, v0, p1, v5}, Lzd2;->j(Ldl0;Lce2;Lg90;Ljava/lang/String;)Lbe1;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-virtual {v7}, Lqq1;->e()Lpq1;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 96
    .line 97
    .line 98
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 99
    :try_start_1
    new-instance v5, Ldl0;

    .line 100
    .line 101
    invoke-direct {v5, p0}, Ldl0;-><init>(Lx10;)V

    .line 102
    .line 103
    .line 104
    iget-object p1, p1, Lg90;->Y:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p1, Ljc1;

    .line 107
    .line 108
    iput-object p1, v5, Ldl0;->X:Ljc1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 109
    .line 110
    :try_start_2
    invoke-virtual {v5}, Ldl0;->s()V

    .line 111
    .line 112
    .line 113
    move-object p1, v3

    .line 114
    check-cast p1, Lth;

    .line 115
    .line 116
    iget-object p1, p1, Lth;->c:Lxf1;

    .line 117
    .line 118
    invoke-virtual {p1, v3, v11, v2}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 119
    .line 120
    .line 121
    if-eq v8, v4, :cond_0

    .line 122
    .line 123
    or-int/lit8 p2, p2, 0x10

    .line 124
    .line 125
    :cond_0
    move-object p1, v1

    .line 126
    check-cast p1, Ldh;

    .line 127
    .line 128
    invoke-virtual {p1, p2, v5}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 129
    .line 130
    .line 131
    :try_start_3
    invoke-virtual {v5}, Ldl0;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 132
    .line 133
    .line 134
    :try_start_4
    invoke-virtual {p0}, Lx10;->close()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 135
    .line 136
    .line 137
    goto :goto_0

    .line 138
    :catchall_0
    move-exception v0

    .line 139
    move-object p1, v0

    .line 140
    :try_start_5
    invoke-virtual {v5}, Ldl0;->close()V

    .line 141
    .line 142
    .line 143
    throw p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 144
    :catchall_1
    move-exception v0

    .line 145
    move-object p1, v0

    .line 146
    :try_start_6
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 147
    .line 148
    .line 149
    throw p1

    .line 150
    :cond_1
    new-instance p0, Ljava/lang/RuntimeException;

    .line 151
    .line 152
    const-string p1, "Error while transcoding the image"

    .line 153
    .line 154
    invoke-direct {p0, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    throw p0
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 158
    :catch_0
    move-exception v0

    .line 159
    move-object p0, v0

    .line 160
    :try_start_7
    move-object p1, v3

    .line 161
    check-cast p1, Lth;

    .line 162
    .line 163
    iget-object p1, p1, Lth;->c:Lxf1;

    .line 164
    .line 165
    invoke-virtual {p1, v3, v11, p0, v2}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 166
    .line 167
    .line 168
    and-int/2addr p2, v4

    .line 169
    if-ne p2, v4, :cond_2

    .line 170
    .line 171
    check-cast v1, Ldh;

    .line 172
    .line 173
    invoke-virtual {v1, p0}, Ldh;->c(Ljava/lang/Throwable;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 174
    .line 175
    .line 176
    :cond_2
    :goto_0
    invoke-virtual {v7}, Lqq1;->close()V

    .line 177
    .line 178
    .line 179
    return-void

    .line 180
    :catchall_2
    move-exception v0

    .line 181
    move-object p0, v0

    .line 182
    invoke-virtual {v7}, Lqq1;->close()V

    .line 183
    .line 184
    .line 185
    throw p0

    .line 186
    :cond_3
    check-cast v1, Ldh;

    .line 187
    .line 188
    invoke-virtual {v1, p2, v2}, Ldh;->e(ILjava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    return-void
.end method

.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-byte v0, p0, La93;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    sget-object v2, Lq70;->W:Lq70;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    instance-of v0, p2, Ln22;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    move-object v0, p2

    .line 15
    check-cast v0, Ln22;

    .line 16
    .line 17
    iget v3, v0, Ln22;->X:I

    .line 18
    .line 19
    const/high16 v4, -0x80000000

    .line 20
    .line 21
    and-int v5, v3, v4

    .line 22
    .line 23
    if-eqz v5, :cond_0

    .line 24
    .line 25
    sub-int/2addr v3, v4

    .line 26
    iput v3, v0, Ln22;->X:I

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    new-instance v0, Ln22;

    .line 30
    .line 31
    invoke-direct {v0, p0, p2}, Ln22;-><init>(La93;Lq60;)V

    .line 32
    .line 33
    .line 34
    :goto_0
    iget-object p2, v0, Ln22;->W:Ljava/lang/Object;

    .line 35
    .line 36
    iget v3, v0, Ln22;->X:I

    .line 37
    .line 38
    const/4 v4, 0x1

    .line 39
    if-eqz v3, :cond_2

    .line 40
    .line 41
    if-ne v3, v4, :cond_1

    .line 42
    .line 43
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const/4 v1, 0x0

    .line 53
    goto :goto_1

    .line 54
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast p0, Lcb2;

    .line 60
    .line 61
    new-instance p2, Lz90;

    .line 62
    .line 63
    invoke-direct {p2, p1, v4}, Lz90;-><init>(Ljt0;B)V

    .line 64
    .line 65
    .line 66
    iput v4, v0, Ln22;->X:I

    .line 67
    .line 68
    invoke-virtual {p0, p2, v0}, Lcb2;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-object v1, v2

    .line 72
    :goto_1
    return-object v1

    .line 73
    :pswitch_0
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast p0, Ltl0;

    .line 76
    .line 77
    new-instance v0, Lz90;

    .line 78
    .line 79
    const/4 v3, 0x0

    .line 80
    invoke-direct {v0, p1, v3}, Lz90;-><init>(Ljt0;B)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {p0, v0, p2}, Ltl0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    if-ne p0, v2, :cond_3

    .line 88
    .line 89
    move-object v1, p0

    .line 90
    :cond_3
    return-object v1

    .line 91
    :pswitch_data_0
    .packed-switch 0xb
        :pswitch_0
    .end packed-switch
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 9

    .line 1
    instance-of p1, p1, Lln2;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-nez p1, :cond_0

    .line 5
    .line 6
    return v0

    .line 7
    :cond_0
    const-string p1, "Checking /data/app missing libraries."

    .line 8
    .line 9
    const-string v1, "SoLoader"

    .line 10
    .line 11
    invoke-static {v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    new-instance p1, Ljava/io/File;

    .line 15
    .line 16
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Landroid/content/Context;

    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    iget-object p0, p0, Landroid/content/pm/ApplicationInfo;->nativeLibraryDir:Ljava/lang/String;

    .line 25
    .line 26
    invoke-direct {p1, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    if-nez p0, :cond_1

    .line 34
    .line 35
    new-instance p0, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string p2, "Native library directory "

    .line 38
    .line 39
    invoke-direct {p0, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string p1, " does not exist, exiting /data/app recovery."

    .line 46
    .line 47
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-static {v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 55
    .line 56
    .line 57
    return v0

    .line 58
    :cond_1
    new-instance p0, Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 61
    .line 62
    .line 63
    array-length v2, p2

    .line 64
    move v3, v0

    .line 65
    :goto_0
    if-ge v3, v2, :cond_6

    .line 66
    .line 67
    aget-object v4, p2, v3

    .line 68
    .line 69
    instance-of v5, v4, Lqg;

    .line 70
    .line 71
    if-nez v5, :cond_2

    .line 72
    .line 73
    add-int/lit8 v3, v3, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_2
    check-cast v4, Lqg;

    .line 77
    .line 78
    :try_start_0
    invoke-virtual {v4}, Lqg;->f()[Lv13;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    array-length v3, v2

    .line 83
    move v5, v0

    .line 84
    :goto_1
    if-ge v5, v3, :cond_4

    .line 85
    .line 86
    aget-object v6, v2, v5

    .line 87
    .line 88
    new-instance v7, Ljava/io/File;

    .line 89
    .line 90
    iget-object v8, v6, Lv13;->W:Ljava/lang/String;

    .line 91
    .line 92
    invoke-direct {v7, p1, v8}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v7}, Ljava/io/File;->exists()Z

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    if-nez v7, :cond_3

    .line 100
    .line 101
    iget-object v6, v6, Lv13;->W:Ljava/lang/String;

    .line 102
    .line 103
    invoke-virtual {p0, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    :cond_3
    add-int/lit8 v5, v5, 0x1

    .line 107
    .line 108
    goto :goto_1

    .line 109
    :cond_4
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 110
    .line 111
    .line 112
    move-result v2

    .line 113
    if-eqz v2, :cond_5

    .line 114
    .line 115
    new-instance p0, Ljava/lang/StringBuilder;

    .line 116
    .line 117
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 118
    .line 119
    .line 120
    const-string p2, "No libraries missing from "

    .line 121
    .line 122
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-static {v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 133
    .line 134
    .line 135
    return v0

    .line 136
    :cond_5
    new-instance v2, Ljava/lang/StringBuilder;

    .line 137
    .line 138
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 139
    .line 140
    .line 141
    const-string v3, "Missing libraries from "

    .line 142
    .line 143
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 147
    .line 148
    .line 149
    const-string p1, ": "

    .line 150
    .line 151
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    const-string p0, ", will run prepare on tbe backup so source"

    .line 162
    .line 163
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 164
    .line 165
    .line 166
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object p0

    .line 170
    invoke-static {v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 171
    .line 172
    .line 173
    invoke-virtual {v4, v0}, Lqg;->d(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 174
    .line 175
    .line 176
    goto :goto_2

    .line 177
    :catch_0
    move-exception p0

    .line 178
    const-string p1, "Encountered an exception while recovering from /data/app failure "

    .line 179
    .line 180
    invoke-static {v1, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 181
    .line 182
    .line 183
    return v0

    .line 184
    :cond_6
    :goto_2
    array-length p0, p2

    .line 185
    :goto_3
    const/4 p1, 0x1

    .line 186
    if-ge v0, p0, :cond_8

    .line 187
    .line 188
    aget-object v2, p2, v0

    .line 189
    .line 190
    instance-of v3, v2, Lkf0;

    .line 191
    .line 192
    if-eqz v3, :cond_7

    .line 193
    .line 194
    instance-of v3, v2, Lqg;

    .line 195
    .line 196
    if-nez v3, :cond_7

    .line 197
    .line 198
    check-cast v2, Lkf0;

    .line 199
    .line 200
    iget v3, v2, Lkf0;->b:I

    .line 201
    .line 202
    or-int/2addr v3, p1

    .line 203
    iput v3, v2, Lkf0;->b:I

    .line 204
    .line 205
    :cond_7
    add-int/lit8 v0, v0, 0x1

    .line 206
    .line 207
    goto :goto_3

    .line 208
    :cond_8
    const-string p0, "Successfully recovered from /data/app disk failure."

    .line 209
    .line 210
    invoke-static {v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 211
    .line 212
    .line 213
    return p1
.end method

.method public final get()Ljava/lang/Object;
    .locals 4

    .line 1
    iget-byte v0, p0, La93;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, La93;

    .line 12
    .line 13
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Landroid/content/Context;

    .line 16
    .line 17
    new-instance v0, Liw1;

    .line 18
    .line 19
    const/16 v1, 0x17

    .line 20
    .line 21
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 22
    .line 23
    .line 24
    new-instance v1, La24;

    .line 25
    .line 26
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    new-instance v2, Lag3;

    .line 30
    .line 31
    const/4 v3, 0x6

    .line 32
    invoke-direct {v2, p0, v0, v1, v3}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 33
    .line 34
    .line 35
    return-object v2

    .line 36
    nop

    .line 37
    :pswitch_data_0
    .packed-switch 0xa
        :pswitch_0
    .end packed-switch
.end method

.method public final getSupportedFeatures()[Ljava/lang/String;
    .locals 1

    .line 1
    const-string p0, "WEB_MESSAGE_LISTENER"

    .line 2
    .line 3
    const-string v0, "WEB_MESSAGE_ARRAY_BUFFER"

    .line 4
    .line 5
    filled-new-array {p0, v0}, [Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public i(I)V
    .locals 0

    .line 1
    return-void
.end method

.method public final j(Li50;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Li50;->b()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lcom/google/android/gms/common/internal/a;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    const/4 p1, 0x0

    .line 12
    iget-object v0, p0, Lcom/google/android/gms/common/internal/a;->w:Ljava/util/Set;

    .line 13
    .line 14
    invoke-virtual {p0, p1, v0}, Lcom/google/android/gms/common/internal/a;->m(Lx91;Ljava/util/Set;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object p0, p0, Lcom/google/android/gms/common/internal/a;->o:Lby2;

    .line 19
    .line 20
    if-eqz p0, :cond_1

    .line 21
    .line 22
    iget-object p0, p0, Lby2;->W:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast p0, Ld11;

    .line 25
    .line 26
    invoke-interface {p0, p1}, Ld11;->a(Li50;)V

    .line 27
    .line 28
    .line 29
    :cond_1
    return-void
.end method

.method public final l(Landroid/view/View;Lhb3;)Lhb3;
    .locals 16

    .line 1
    move-object/from16 v1, p2

    .line 2
    .line 3
    iget-object v2, v1, Lhb3;->a:Ldb3;

    .line 4
    .line 5
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget v3, v0, Lhf1;->b:I

    .line 10
    .line 11
    move-object/from16 v0, p0

    .line 12
    .line 13
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 14
    .line 15
    move-object v4, v0

    .line 16
    check-cast v4, Lj8;

    .line 17
    .line 18
    iget-object v5, v4, Lj8;->g0:Landroid/content/Context;

    .line 19
    .line 20
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    iget v6, v0, Lhf1;->b:I

    .line 25
    .line 26
    iget-object v0, v4, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 27
    .line 28
    const/16 v7, 0x1d

    .line 29
    .line 30
    const/16 v8, 0x8

    .line 31
    .line 32
    if-eqz v0, :cond_f

    .line 33
    .line 34
    invoke-virtual {v0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    instance-of v0, v0, Landroid/view/ViewGroup$MarginLayoutParams;

    .line 39
    .line 40
    if-eqz v0, :cond_f

    .line 41
    .line 42
    iget-object v0, v4, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 43
    .line 44
    invoke-virtual {v0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    move-object v10, v0

    .line 49
    check-cast v10, Landroid/view/ViewGroup$MarginLayoutParams;

    .line 50
    .line 51
    iget-object v0, v4, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 52
    .line 53
    invoke-virtual {v0}, Landroid/view/View;->isShown()Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    const/4 v11, 0x1

    .line 58
    if-eqz v0, :cond_d

    .line 59
    .line 60
    iget-object v0, v4, Lj8;->Y0:Landroid/graphics/Rect;

    .line 61
    .line 62
    if-nez v0, :cond_0

    .line 63
    .line 64
    new-instance v0, Landroid/graphics/Rect;

    .line 65
    .line 66
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 67
    .line 68
    .line 69
    iput-object v0, v4, Lj8;->Y0:Landroid/graphics/Rect;

    .line 70
    .line 71
    new-instance v0, Landroid/graphics/Rect;

    .line 72
    .line 73
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 74
    .line 75
    .line 76
    iput-object v0, v4, Lj8;->Z0:Landroid/graphics/Rect;

    .line 77
    .line 78
    :cond_0
    iget-object v12, v4, Lj8;->Y0:Landroid/graphics/Rect;

    .line 79
    .line 80
    iget-object v0, v4, Lj8;->Z0:Landroid/graphics/Rect;

    .line 81
    .line 82
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 83
    .line 84
    .line 85
    move-result-object v13

    .line 86
    iget v13, v13, Lhf1;->a:I

    .line 87
    .line 88
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 89
    .line 90
    .line 91
    move-result-object v14

    .line 92
    iget v14, v14, Lhf1;->b:I

    .line 93
    .line 94
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 95
    .line 96
    .line 97
    move-result-object v15

    .line 98
    iget v15, v15, Lhf1;->c:I

    .line 99
    .line 100
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 101
    .line 102
    .line 103
    move-result-object v9

    .line 104
    iget v9, v9, Lhf1;->d:I

    .line 105
    .line 106
    invoke-virtual {v12, v13, v14, v15, v9}, Landroid/graphics/Rect;->set(IIII)V

    .line 107
    .line 108
    .line 109
    iget-object v9, v4, Lj8;->w0:Landroid/view/ViewGroup;

    .line 110
    .line 111
    sget v13, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 112
    .line 113
    if-lt v13, v7, :cond_1

    .line 114
    .line 115
    sget-boolean v13, Ly73;->a:Z

    .line 116
    .line 117
    invoke-static {v9, v12, v0}, Lw73;->a(Landroid/view/View;Landroid/graphics/Rect;Landroid/graphics/Rect;)V

    .line 118
    .line 119
    .line 120
    goto :goto_1

    .line 121
    :cond_1
    sget-boolean v13, Ly73;->a:Z

    .line 122
    .line 123
    const-string v14, "ViewUtils"

    .line 124
    .line 125
    if-nez v13, :cond_2

    .line 126
    .line 127
    sput-boolean v11, Ly73;->a:Z

    .line 128
    .line 129
    :try_start_0
    const-class v13, Landroid/view/View;

    .line 130
    .line 131
    const-string v15, "computeFitSystemWindows"

    .line 132
    .line 133
    const-class v7, Landroid/graphics/Rect;

    .line 134
    .line 135
    filled-new-array {v7, v7}, [Ljava/lang/Class;

    .line 136
    .line 137
    .line 138
    move-result-object v7

    .line 139
    invoke-virtual {v13, v15, v7}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 140
    .line 141
    .line 142
    move-result-object v7

    .line 143
    sput-object v7, Ly73;->b:Ljava/lang/reflect/Method;

    .line 144
    .line 145
    invoke-virtual {v7}, Ljava/lang/reflect/AccessibleObject;->isAccessible()Z

    .line 146
    .line 147
    .line 148
    move-result v7

    .line 149
    if-nez v7, :cond_2

    .line 150
    .line 151
    sget-object v7, Ly73;->b:Ljava/lang/reflect/Method;

    .line 152
    .line 153
    invoke-virtual {v7, v11}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V
    :try_end_0
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_0

    .line 154
    .line 155
    .line 156
    goto :goto_0

    .line 157
    :catch_0
    const-string v7, "Could not find method computeFitSystemWindows. Oh well."

    .line 158
    .line 159
    invoke-static {v14, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 160
    .line 161
    .line 162
    :cond_2
    :goto_0
    sget-object v7, Ly73;->b:Ljava/lang/reflect/Method;

    .line 163
    .line 164
    if-eqz v7, :cond_3

    .line 165
    .line 166
    :try_start_1
    filled-new-array {v12, v0}, [Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object v0

    .line 170
    invoke-virtual {v7, v9, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 171
    .line 172
    .line 173
    goto :goto_1

    .line 174
    :catch_1
    move-exception v0

    .line 175
    const-string v7, "Could not invoke computeFitSystemWindows"

    .line 176
    .line 177
    invoke-static {v14, v7, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 178
    .line 179
    .line 180
    :cond_3
    :goto_1
    iget v0, v12, Landroid/graphics/Rect;->top:I

    .line 181
    .line 182
    iget v7, v12, Landroid/graphics/Rect;->left:I

    .line 183
    .line 184
    iget v9, v12, Landroid/graphics/Rect;->right:I

    .line 185
    .line 186
    iget-object v12, v4, Lj8;->w0:Landroid/view/ViewGroup;

    .line 187
    .line 188
    sget-object v13, Lu63;->a:Ljava/util/WeakHashMap;

    .line 189
    .line 190
    invoke-static {v12}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 191
    .line 192
    .line 193
    move-result-object v12

    .line 194
    if-nez v12, :cond_4

    .line 195
    .line 196
    const/4 v12, 0x0

    .line 197
    const/4 v13, 0x0

    .line 198
    goto :goto_2

    .line 199
    :cond_4
    iget-object v12, v12, Lhb3;->a:Ldb3;

    .line 200
    .line 201
    invoke-virtual {v12}, Ldb3;->l()Lhf1;

    .line 202
    .line 203
    .line 204
    move-result-object v13

    .line 205
    iget v13, v13, Lhf1;->a:I

    .line 206
    .line 207
    invoke-virtual {v12}, Ldb3;->l()Lhf1;

    .line 208
    .line 209
    .line 210
    move-result-object v12

    .line 211
    iget v12, v12, Lhf1;->c:I

    .line 212
    .line 213
    :goto_2
    iget v14, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 214
    .line 215
    if-ne v14, v0, :cond_5

    .line 216
    .line 217
    iget v14, v10, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 218
    .line 219
    if-ne v14, v7, :cond_5

    .line 220
    .line 221
    iget v14, v10, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 222
    .line 223
    if-ne v14, v9, :cond_5

    .line 224
    .line 225
    const/4 v7, 0x0

    .line 226
    goto :goto_3

    .line 227
    :cond_5
    iput v0, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 228
    .line 229
    iput v7, v10, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 230
    .line 231
    iput v9, v10, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 232
    .line 233
    move v7, v11

    .line 234
    :goto_3
    if-lez v0, :cond_6

    .line 235
    .line 236
    iget-object v0, v4, Lj8;->y0:Landroid/view/View;

    .line 237
    .line 238
    if-nez v0, :cond_6

    .line 239
    .line 240
    new-instance v0, Landroid/view/View;

    .line 241
    .line 242
    invoke-direct {v0, v5}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 243
    .line 244
    .line 245
    iput-object v0, v4, Lj8;->y0:Landroid/view/View;

    .line 246
    .line 247
    invoke-virtual {v0, v8}, Landroid/view/View;->setVisibility(I)V

    .line 248
    .line 249
    .line 250
    new-instance v0, Landroid/widget/FrameLayout$LayoutParams;

    .line 251
    .line 252
    iget v9, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 253
    .line 254
    const/16 v14, 0x33

    .line 255
    .line 256
    const/4 v15, -0x1

    .line 257
    invoke-direct {v0, v15, v9, v14}, Landroid/widget/FrameLayout$LayoutParams;-><init>(III)V

    .line 258
    .line 259
    .line 260
    iput v13, v0, Landroid/widget/FrameLayout$LayoutParams;->leftMargin:I

    .line 261
    .line 262
    iput v12, v0, Landroid/widget/FrameLayout$LayoutParams;->rightMargin:I

    .line 263
    .line 264
    iget-object v9, v4, Lj8;->w0:Landroid/view/ViewGroup;

    .line 265
    .line 266
    iget-object v12, v4, Lj8;->y0:Landroid/view/View;

    .line 267
    .line 268
    invoke-virtual {v9, v12, v15, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    .line 269
    .line 270
    .line 271
    goto :goto_4

    .line 272
    :cond_6
    iget-object v0, v4, Lj8;->y0:Landroid/view/View;

    .line 273
    .line 274
    if-eqz v0, :cond_8

    .line 275
    .line 276
    invoke-virtual {v0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 277
    .line 278
    .line 279
    move-result-object v0

    .line 280
    check-cast v0, Landroid/view/ViewGroup$MarginLayoutParams;

    .line 281
    .line 282
    iget v9, v0, Landroid/view/ViewGroup$MarginLayoutParams;->height:I

    .line 283
    .line 284
    iget v14, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 285
    .line 286
    if-ne v9, v14, :cond_7

    .line 287
    .line 288
    iget v9, v0, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 289
    .line 290
    if-ne v9, v13, :cond_7

    .line 291
    .line 292
    iget v9, v0, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 293
    .line 294
    if-eq v9, v12, :cond_8

    .line 295
    .line 296
    :cond_7
    iput v14, v0, Landroid/view/ViewGroup$MarginLayoutParams;->height:I

    .line 297
    .line 298
    iput v13, v0, Landroid/view/ViewGroup$MarginLayoutParams;->leftMargin:I

    .line 299
    .line 300
    iput v12, v0, Landroid/view/ViewGroup$MarginLayoutParams;->rightMargin:I

    .line 301
    .line 302
    iget-object v9, v4, Lj8;->y0:Landroid/view/View;

    .line 303
    .line 304
    invoke-virtual {v9, v0}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 305
    .line 306
    .line 307
    :cond_8
    :goto_4
    iget-object v0, v4, Lj8;->y0:Landroid/view/View;

    .line 308
    .line 309
    if-nez v0, :cond_9

    .line 310
    .line 311
    const/4 v11, 0x0

    .line 312
    :cond_9
    if-eqz v11, :cond_b

    .line 313
    .line 314
    invoke-virtual {v0}, Landroid/view/View;->getVisibility()I

    .line 315
    .line 316
    .line 317
    move-result v0

    .line 318
    if-eqz v0, :cond_b

    .line 319
    .line 320
    iget-object v0, v4, Lj8;->y0:Landroid/view/View;

    .line 321
    .line 322
    invoke-virtual {v0}, Landroid/view/View;->getWindowSystemUiVisibility()I

    .line 323
    .line 324
    .line 325
    move-result v9

    .line 326
    and-int/lit16 v9, v9, 0x2000

    .line 327
    .line 328
    if-eqz v9, :cond_a

    .line 329
    .line 330
    const v9, 0x7f060006

    .line 331
    .line 332
    .line 333
    invoke-virtual {v5, v9}, Landroid/content/Context;->getColor(I)I

    .line 334
    .line 335
    .line 336
    move-result v5

    .line 337
    goto :goto_5

    .line 338
    :cond_a
    const v9, 0x7f060005

    .line 339
    .line 340
    .line 341
    invoke-virtual {v5, v9}, Landroid/content/Context;->getColor(I)I

    .line 342
    .line 343
    .line 344
    move-result v5

    .line 345
    :goto_5
    invoke-virtual {v0, v5}, Landroid/view/View;->setBackgroundColor(I)V

    .line 346
    .line 347
    .line 348
    :cond_b
    iget-boolean v0, v4, Lj8;->D0:Z

    .line 349
    .line 350
    if-nez v0, :cond_c

    .line 351
    .line 352
    if-eqz v11, :cond_c

    .line 353
    .line 354
    const/4 v6, 0x0

    .line 355
    :cond_c
    move v0, v11

    .line 356
    const/4 v5, 0x0

    .line 357
    move v11, v7

    .line 358
    goto :goto_6

    .line 359
    :cond_d
    iget v0, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 360
    .line 361
    const/4 v5, 0x0

    .line 362
    if-eqz v0, :cond_e

    .line 363
    .line 364
    iput v5, v10, Landroid/view/ViewGroup$MarginLayoutParams;->topMargin:I

    .line 365
    .line 366
    move v0, v5

    .line 367
    goto :goto_6

    .line 368
    :cond_e
    move v0, v5

    .line 369
    move v11, v0

    .line 370
    :goto_6
    if-eqz v11, :cond_10

    .line 371
    .line 372
    iget-object v7, v4, Lj8;->r0:Landroidx/appcompat/widget/ActionBarContextView;

    .line 373
    .line 374
    invoke-virtual {v7, v10}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 375
    .line 376
    .line 377
    goto :goto_7

    .line 378
    :cond_f
    const/4 v5, 0x0

    .line 379
    move v0, v5

    .line 380
    :cond_10
    :goto_7
    iget-object v4, v4, Lj8;->y0:Landroid/view/View;

    .line 381
    .line 382
    if-eqz v4, :cond_12

    .line 383
    .line 384
    if-eqz v0, :cond_11

    .line 385
    .line 386
    move v8, v5

    .line 387
    :cond_11
    invoke-virtual {v4, v8}, Landroid/view/View;->setVisibility(I)V

    .line 388
    .line 389
    .line 390
    :cond_12
    if-eq v3, v6, :cond_19

    .line 391
    .line 392
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 393
    .line 394
    .line 395
    move-result-object v0

    .line 396
    iget v0, v0, Lhf1;->a:I

    .line 397
    .line 398
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 399
    .line 400
    .line 401
    move-result-object v3

    .line 402
    iget v3, v3, Lhf1;->c:I

    .line 403
    .line 404
    invoke-virtual {v2}, Ldb3;->l()Lhf1;

    .line 405
    .line 406
    .line 407
    move-result-object v2

    .line 408
    iget v2, v2, Lhf1;->d:I

    .line 409
    .line 410
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 411
    .line 412
    const/16 v5, 0x24

    .line 413
    .line 414
    if-lt v4, v5, :cond_13

    .line 415
    .line 416
    new-instance v4, Lta3;

    .line 417
    .line 418
    invoke-direct {v4, v1}, Lta3;-><init>(Lhb3;)V

    .line 419
    .line 420
    .line 421
    goto :goto_8

    .line 422
    :cond_13
    const/16 v5, 0x23

    .line 423
    .line 424
    if-lt v4, v5, :cond_14

    .line 425
    .line 426
    new-instance v4, Lsa3;

    .line 427
    .line 428
    invoke-direct {v4, v1}, Lsa3;-><init>(Lhb3;)V

    .line 429
    .line 430
    .line 431
    goto :goto_8

    .line 432
    :cond_14
    const/16 v5, 0x22

    .line 433
    .line 434
    if-lt v4, v5, :cond_15

    .line 435
    .line 436
    new-instance v4, Lra3;

    .line 437
    .line 438
    invoke-direct {v4, v1}, Lra3;-><init>(Lhb3;)V

    .line 439
    .line 440
    .line 441
    goto :goto_8

    .line 442
    :cond_15
    const/16 v5, 0x1f

    .line 443
    .line 444
    if-lt v4, v5, :cond_16

    .line 445
    .line 446
    new-instance v4, Lqa3;

    .line 447
    .line 448
    invoke-direct {v4, v1}, Lqa3;-><init>(Lhb3;)V

    .line 449
    .line 450
    .line 451
    goto :goto_8

    .line 452
    :cond_16
    const/16 v5, 0x1e

    .line 453
    .line 454
    if-lt v4, v5, :cond_17

    .line 455
    .line 456
    new-instance v4, Lpa3;

    .line 457
    .line 458
    invoke-direct {v4, v1}, Lpa3;-><init>(Lhb3;)V

    .line 459
    .line 460
    .line 461
    goto :goto_8

    .line 462
    :cond_17
    const/16 v5, 0x1d

    .line 463
    .line 464
    if-lt v4, v5, :cond_18

    .line 465
    .line 466
    new-instance v4, Loa3;

    .line 467
    .line 468
    invoke-direct {v4, v1}, Loa3;-><init>(Lhb3;)V

    .line 469
    .line 470
    .line 471
    goto :goto_8

    .line 472
    :cond_18
    new-instance v4, Lma3;

    .line 473
    .line 474
    invoke-direct {v4, v1}, Lma3;-><init>(Lhb3;)V

    .line 475
    .line 476
    .line 477
    :goto_8
    invoke-static {v0, v6, v3, v2}, Lhf1;->b(IIII)Lhf1;

    .line 478
    .line 479
    .line 480
    move-result-object v0

    .line 481
    invoke-virtual {v4, v0}, Lua3;->h(Lhf1;)V

    .line 482
    .line 483
    .line 484
    invoke-virtual {v4}, Lua3;->b()Lhb3;

    .line 485
    .line 486
    .line 487
    move-result-object v0

    .line 488
    :goto_9
    move-object/from16 v1, p1

    .line 489
    .line 490
    goto :goto_a

    .line 491
    :cond_19
    move-object v0, v1

    .line 492
    goto :goto_9

    .line 493
    :goto_a
    invoke-static {v1, v0}, Lu63;->j(Landroid/view/View;Lhb3;)Lhb3;

    .line 494
    .line 495
    .line 496
    move-result-object v0

    .line 497
    return-object v0
.end method

.method public m(I)V
    .locals 0

    .line 1
    return-void
.end method

.method public n(IF)V
    .locals 0

    .line 1
    return-void
.end method

.method public final o(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p2, Ltp2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Ltp2;

    .line 7
    .line 8
    iget v1, v0, Ltp2;->Z:I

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
    iput v1, v0, Ltp2;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Ltp2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Ltp2;-><init>(La93;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Ltp2;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Ltp2;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    iget-object p1, v0, Ltp2;->W:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-object v2

    .line 47
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Lkp2;

    .line 53
    .line 54
    iput-object p1, v0, Ltp2;->W:Ljava/util/ArrayList;

    .line 55
    .line 56
    iput v3, v0, Ltp2;->Z:I

    .line 57
    .line 58
    invoke-virtual {p0, p1, v0}, Lkp2;->a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p2

    .line 62
    sget-object p0, Lq70;->W:Lq70;

    .line 63
    .line 64
    if-ne p2, p0, :cond_3

    .line 65
    .line 66
    return-object p0

    .line 67
    :cond_3
    :goto_1
    check-cast p2, Ljava/util/List;

    .line 68
    .line 69
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    const/4 v0, 0x0

    .line 74
    :cond_4
    :goto_2
    if-ge v0, p0, :cond_7

    .line 75
    .line 76
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    add-int/lit8 v0, v0, 0x1

    .line 81
    .line 82
    check-cast v1, Ljava/lang/String;

    .line 83
    .line 84
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    :cond_5
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    if-eqz v4, :cond_6

    .line 93
    .line 94
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v4

    .line 98
    move-object v5, v4

    .line 99
    check-cast v5, Lin0;

    .line 100
    .line 101
    iget-object v5, v5, Lin0;->a:Ljava/lang/String;

    .line 102
    .line 103
    invoke-static {v5, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v5

    .line 107
    if-eqz v5, :cond_5

    .line 108
    .line 109
    goto :goto_3

    .line 110
    :cond_6
    move-object v4, v2

    .line 111
    :goto_3
    if-nez v4, :cond_4

    .line 112
    .line 113
    new-instance v3, Lin0;

    .line 114
    .line 115
    invoke-direct {v3, v1, v2}, Lin0;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    invoke-static {v3, p2}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 119
    .line 120
    .line 121
    move-result-object p2

    .line 122
    goto :goto_2

    .line 123
    :cond_7
    return-object p2
.end method

.method public final onComplete(Ljv2;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, La93;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Lzw;

    .line 7
    .line 8
    invoke-virtual {v0}, Lzw;->s()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    instance-of v0, v0, Lqw1;

    .line 13
    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-virtual {p1}, Ljv2;->h()Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Lzw;

    .line 26
    .line 27
    invoke-virtual {p1}, Ljv2;->e()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_1
    move-object v0, p1

    .line 36
    check-cast v0, Lf24;

    .line 37
    .line 38
    iget-boolean v0, v0, Lf24;->d:Z

    .line 39
    .line 40
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast p0, Lzw;

    .line 43
    .line 44
    if-eqz v0, :cond_2

    .line 45
    .line 46
    const/4 p1, 0x0

    .line 47
    invoke-virtual {p0, p1}, Lzw;->n(Ljava/lang/Throwable;)Z

    .line 48
    .line 49
    .line 50
    return-void

    .line 51
    :cond_2
    invoke-virtual {p1}, Ljv2;->d()Ljava/lang/Exception;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    if-nez p1, :cond_3

    .line 56
    .line 57
    new-instance p1, Ljava/lang/RuntimeException;

    .line 58
    .line 59
    const-string v0, "Task failed without exception"

    .line 60
    .line 61
    invoke-direct {p1, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    :cond_3
    new-instance v0, Lye2;

    .line 65
    .line 66
    invoke-direct {v0, p1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p0, v0}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    return-void
.end method

.method public final onPostMessage(Landroid/webkit/WebView;Ljava/lang/reflect/InvocationHandler;Landroid/net/Uri;ZLjava/lang/reflect/InvocationHandler;)V
    .locals 8

    .line 1
    const-class v0, Lorg/chromium/support_lib_boundary/WebMessageBoundaryInterface;

    .line 2
    .line 3
    invoke-static {v0, p2}, Lek;->b(Ljava/lang/Class;Ljava/lang/reflect/InvocationHandler;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    check-cast p2, Lorg/chromium/support_lib_boundary/WebMessageBoundaryInterface;

    .line 8
    .line 9
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessageBoundaryInterface;->getPorts()[Ljava/lang/reflect/InvocationHandler;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    array-length v1, v0

    .line 14
    new-array v1, v1, [Ll13;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    :goto_0
    array-length v3, v0

    .line 18
    if-ge v2, v3, :cond_0

    .line 19
    .line 20
    new-instance v3, Ll13;

    .line 21
    .line 22
    aget-object v4, v0, v2

    .line 23
    .line 24
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    const-class v5, Lorg/chromium/support_lib_boundary/WebMessagePortBoundaryInterface;

    .line 28
    .line 29
    invoke-static {v5, v4}, Lek;->b(Ljava/lang/Class;Ljava/lang/reflect/InvocationHandler;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    check-cast v4, Lorg/chromium/support_lib_boundary/WebMessagePortBoundaryInterface;

    .line 34
    .line 35
    iput-object v4, v3, Ll13;->W:Ljava/lang/Object;

    .line 36
    .line 37
    aput-object v3, v1, v2

    .line 38
    .line 39
    add-int/lit8 v2, v2, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_0
    sget-object v0, Lm93;->a:Le7;

    .line 43
    .line 44
    invoke-virtual {v0}, Lf7;->b()Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    const/4 v1, 0x1

    .line 49
    if-eqz v0, :cond_3

    .line 50
    .line 51
    const-class v0, Lorg/chromium/support_lib_boundary/WebMessagePayloadBoundaryInterface;

    .line 52
    .line 53
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessageBoundaryInterface;->getMessagePayload()Ljava/lang/reflect/InvocationHandler;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    invoke-static {v0, p2}, Lek;->b(Ljava/lang/Class;Ljava/lang/reflect/InvocationHandler;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p2

    .line 61
    check-cast p2, Lorg/chromium/support_lib_boundary/WebMessagePayloadBoundaryInterface;

    .line 62
    .line 63
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessagePayloadBoundaryInterface;->getType()I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-eqz v0, :cond_2

    .line 68
    .line 69
    if-eq v0, v1, :cond_1

    .line 70
    .line 71
    const/4 p2, 0x0

    .line 72
    move-object v4, p2

    .line 73
    goto :goto_2

    .line 74
    :cond_1
    new-instance v0, Lz83;

    .line 75
    .line 76
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessagePayloadBoundaryInterface;->getAsArrayBuffer()[B

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-direct {v0, p2}, Lz83;-><init>([B)V

    .line 81
    .line 82
    .line 83
    :goto_1
    move-object v4, v0

    .line 84
    goto :goto_2

    .line 85
    :cond_2
    new-instance v0, Lz83;

    .line 86
    .line 87
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessagePayloadBoundaryInterface;->getAsString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    invoke-direct {v0, p2}, Lz83;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_3
    new-instance v0, Lz83;

    .line 96
    .line 97
    invoke-interface {p2}, Lorg/chromium/support_lib_boundary/WebMessageBoundaryInterface;->getData()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    invoke-direct {v0, p2}, Lz83;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :goto_2
    if-eqz v4, :cond_4

    .line 106
    .line 107
    const-class p2, Lorg/chromium/support_lib_boundary/JsReplyProxyBoundaryInterface;

    .line 108
    .line 109
    invoke-static {p2, p5}, Lek;->b(Ljava/lang/Class;Ljava/lang/reflect/InvocationHandler;)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p2

    .line 113
    check-cast p2, Lorg/chromium/support_lib_boundary/JsReplyProxyBoundaryInterface;

    .line 114
    .line 115
    new-instance p5, Lpl;

    .line 116
    .line 117
    invoke-direct {p5, p2, v1}, Lpl;-><init>(Ljava/lang/Object;B)V

    .line 118
    .line 119
    .line 120
    invoke-interface {p2, p5}, Lorg/chromium/support_lib_boundary/IsomorphicObjectBoundaryInterface;->getOrCreatePeer(Ljava/util/concurrent/Callable;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object p2

    .line 124
    move-object v7, p2

    .line 125
    check-cast v7, Lug1;

    .line 126
    .line 127
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 128
    .line 129
    move-object v2, p0

    .line 130
    check-cast v2, Li93;

    .line 131
    .line 132
    move-object v3, p1

    .line 133
    move-object v5, p3

    .line 134
    move v6, p4

    .line 135
    invoke-interface/range {v2 .. v7}, Li93;->onPostMessage(Landroid/webkit/WebView;Lz83;Landroid/net/Uri;ZLtg1;)V

    .line 136
    .line 137
    .line 138
    :cond_4
    return-void
.end method

.method public final p(Lwq1;)Z
    .locals 1

    .line 1
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lh2;

    .line 4
    .line 5
    iget-object v0, p0, Lh2;->Y:Lwq1;

    .line 6
    .line 7
    if-eq p1, v0, :cond_0

    .line 8
    .line 9
    move-object v0, p1

    .line 10
    check-cast v0, Lcr2;

    .line 11
    .line 12
    iget-object v0, v0, Lcr2;->A:Ldr1;

    .line 13
    .line 14
    iget-object p0, p0, Lh2;->a0:Lpr1;

    .line 15
    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    invoke-interface {p0, p1}, Lpr1;->p(Lwq1;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return p0
.end method

.method public final r()V
    .locals 3

    .line 1
    sget-object v0, La93;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget v1, La93;->a0:I

    .line 5
    .line 6
    const/4 v2, 0x5

    .line 7
    if-ge v1, v2, :cond_1

    .line 8
    .line 9
    add-int/lit8 v1, v1, 0x1

    .line 10
    .line 11
    sput v1, La93;->a0:I

    .line 12
    .line 13
    sget-object v1, La93;->Z:La93;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    iput-object v1, p0, La93;->X:Ljava/lang/Object;

    .line 18
    .line 19
    :cond_0
    sput-object p0, La93;->Z:La93;

    .line 20
    .line 21
    :cond_1
    monitor-exit v0

    .line 22
    return-void

    .line 23
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    throw p0

    .line 25
    :catchall_0
    move-exception p0

    .line 26
    goto :goto_0
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, La93;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lbm1;

    .line 4
    .line 5
    iget-object v1, v0, Lbm1;->b0:Lcn;

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 v1, 0x0

    .line 12
    :goto_0
    const-string v2, "The result can only set once!"

    .line 13
    .line 14
    invoke-static {v2, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 15
    .line 16
    .line 17
    iput-object p1, v0, Lbm1;->b0:Lcn;

    .line 18
    .line 19
    new-instance p1, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const-string v0, "ListFuture["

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
    const-string p0, "]"

    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method
