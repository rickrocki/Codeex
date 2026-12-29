.class public abstract Lg8;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz22;


# instance fields
.field public a:Ljava/lang/Object;

.field public b:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 46
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x1

    .line 47
    invoke-static {v0}, Lfv3;->b(I)Lwb;

    move-result-object v0

    iput-object v0, p0, Lg8;->a:Ljava/lang/Object;

    .line 48
    new-instance v0, Lp30;

    invoke-direct {v0}, Lp30;-><init>()V

    .line 49
    iput-object v0, p0, Lg8;->b:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 39
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    iput-object p1, p0, Lg8;->a:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Landroid/media/MediaCodecInfo;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lg8;->a:Ljava/lang/Object;

    .line 11
    .line 12
    :try_start_0
    invoke-virtual {p1, p2}, Landroid/media/MediaCodecInfo;->getCapabilitiesForType(Ljava/lang/String;)Landroid/media/MediaCodecInfo$CodecCapabilities;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lg8;->b:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    .line 21
    return-void

    .line 22
    :catch_0
    move-exception p1

    .line 23
    new-instance p2, Ldg1;

    .line 24
    .line 25
    iget-object p0, p0, Lg8;->a:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast p0, Ljava/lang/String;

    .line 28
    .line 29
    const-string v0, "Unable to get CodecCapabilities for mime: "

    .line 30
    .line 31
    invoke-static {v0, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-direct {p2, p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    throw p2
.end method

.method public constructor <init>(Lgj;Lfw1;Lcd0;)V
    .locals 0

    .line 41
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 42
    iput-object p1, p0, Lg8;->a:Ljava/lang/Object;

    .line 43
    iput-object p3, p0, Lg8;->b:Ljava/lang/Object;

    .line 44
    instance-of p0, p1, Lsi0;

    if-eqz p0, :cond_0

    .line 45
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    :cond_0
    return-void
.end method

.method public constructor <init>(Lj8;)V
    .locals 0

    .line 50
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lg8;->b:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final e(Ldl0;Landroid/graphics/Bitmap$Config;)Lx10;
    .locals 5

    .line 1
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 2
    .line 3
    if-eq p2, v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 v0, 0x0

    .line 8
    :goto_0
    :try_start_0
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    iget-object v2, p0, Lg8;->b:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v2, Lcd0;

    .line 18
    .line 19
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    iget v4, p1, Ldl0;->c0:I

    .line 24
    .line 25
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v2, v4, v3, p2}, Lcd0;->b(ILjava/io/InputStream;Landroid/graphics/Bitmap$Config;)Landroid/graphics/BitmapFactory$Options;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    const/4 v3, 0x0

    .line 33
    invoke-virtual {v2, v1, p2, v3}, Lcd0;->f(Ljava/io/InputStream;Landroid/graphics/BitmapFactory$Options;Landroid/graphics/ColorSpace;)Landroid/graphics/Bitmap;

    .line 34
    .line 35
    .line 36
    move-result-object p2

    .line 37
    sget-object v1, Lx10;->b0:Liw1;

    .line 38
    .line 39
    if-nez p2, :cond_1

    .line 40
    .line 41
    return-object v3

    .line 42
    :cond_1
    iget-object v2, p0, Lg8;->a:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v2, Lgj;

    .line 45
    .line 46
    invoke-static {p2, v2, v1}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 50
    return-object p0

    .line 51
    :catch_0
    move-exception p2

    .line 52
    if-eqz v0, :cond_2

    .line 53
    .line 54
    sget-object p2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 55
    .line 56
    invoke-virtual {p0, p1, p2}, Lg8;->e(Ldl0;Landroid/graphics/Bitmap$Config;)Lx10;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0

    .line 61
    :cond_2
    throw p2
.end method

.method public final o(Ldl0;Landroid/graphics/Bitmap$Config;ILandroid/graphics/ColorSpace;)Lx10;
    .locals 7

    .line 1
    iget-object v0, p1, Ldl0;->W:Lx10;

    .line 2
    .line 3
    iget-object v1, p1, Ldl0;->X:Ljc1;

    .line 4
    .line 5
    sget-object v2, Lzb0;->a:Ljc1;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const/4 v4, 0x1

    .line 9
    if-eq v1, v2, :cond_0

    .line 10
    .line 11
    sget-object v2, Lzb0;->l:Ljc1;

    .line 12
    .line 13
    if-ne v1, v2, :cond_1

    .line 14
    .line 15
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Lx10;->o()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Lpq1;

    .line 23
    .line 24
    const/4 v1, 0x2

    .line 25
    if-lt p3, v1, :cond_2

    .line 26
    .line 27
    add-int/lit8 v1, p3, -0x2

    .line 28
    .line 29
    invoke-virtual {v0, v1}, Lpq1;->e(I)B

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    const/4 v2, -0x1

    .line 34
    if-ne v1, v2, :cond_2

    .line 35
    .line 36
    add-int/lit8 v1, p3, -0x1

    .line 37
    .line 38
    invoke-virtual {v0, v1}, Lpq1;->e(I)B

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    const/16 v1, -0x27

    .line 43
    .line 44
    if-ne v0, v1, :cond_2

    .line 45
    .line 46
    :cond_1
    move v0, v4

    .line 47
    goto :goto_0

    .line 48
    :cond_2
    move v0, v3

    .line 49
    :goto_0
    sget-object v1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 50
    .line 51
    if-eq p2, v1, :cond_3

    .line 52
    .line 53
    move v3, v4

    .line 54
    :cond_3
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    :try_start_0
    iget-object v2, p0, Lg8;->b:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast v2, Lcd0;

    .line 64
    .line 65
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    iget v5, p1, Ldl0;->c0:I

    .line 70
    .line 71
    invoke-virtual {p1}, Ldl0;->p()I

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v2, v5, v4, p2}, Lcd0;->b(ILjava/io/InputStream;Landroid/graphics/Bitmap$Config;)Landroid/graphics/BitmapFactory$Options;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    if-le v6, p3, :cond_4

    .line 83
    .line 84
    new-instance v4, Lnl1;

    .line 85
    .line 86
    invoke-direct {v4, v1, p3}, Lnl1;-><init>(Ljava/io/InputStream;I)V

    .line 87
    .line 88
    .line 89
    move-object v1, v4

    .line 90
    :cond_4
    if-nez v0, :cond_5

    .line 91
    .line 92
    new-instance v0, Lou2;

    .line 93
    .line 94
    sget-object v4, Lcd0;->c0:[B

    .line 95
    .line 96
    invoke-direct {v0, v1, v4}, Lou2;-><init>(Ljava/io/InputStream;[B)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_2

    .line 97
    .line 98
    .line 99
    move-object v1, v0

    .line 100
    :cond_5
    :try_start_1
    invoke-virtual {v2, v1, p2, p4}, Lcd0;->f(Ljava/io/InputStream;Landroid/graphics/BitmapFactory$Options;Landroid/graphics/ColorSpace;)Landroid/graphics/Bitmap;

    .line 101
    .line 102
    .line 103
    move-result-object p2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 104
    :try_start_2
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catch Ljava/lang/RuntimeException; {:try_start_2 .. :try_end_2} :catch_2

    .line 105
    .line 106
    .line 107
    goto :goto_1

    .line 108
    :catch_0
    move-exception v0

    .line 109
    :try_start_3
    invoke-virtual {v0}, Ljava/lang/Throwable;->printStackTrace()V

    .line 110
    .line 111
    .line 112
    :goto_1
    sget-object v0, Lx10;->b0:Liw1;

    .line 113
    .line 114
    if-nez p2, :cond_6

    .line 115
    .line 116
    const/4 p0, 0x0

    .line 117
    goto :goto_2

    .line 118
    :cond_6
    iget-object v1, p0, Lg8;->a:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v1, Lgj;

    .line 121
    .line 122
    invoke-static {p2, v1, v0}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    .line 123
    .line 124
    .line 125
    move-result-object p0
    :try_end_3
    .catch Ljava/lang/RuntimeException; {:try_start_3 .. :try_end_3} :catch_2

    .line 126
    :goto_2
    return-object p0

    .line 127
    :catchall_0
    move-exception p2

    .line 128
    :try_start_4
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_4 .. :try_end_4} :catch_2

    .line 129
    .line 130
    .line 131
    goto :goto_3

    .line 132
    :catch_1
    move-exception v0

    .line 133
    :try_start_5
    invoke-virtual {v0}, Ljava/lang/Throwable;->printStackTrace()V

    .line 134
    .line 135
    .line 136
    :goto_3
    throw p2
    :try_end_5
    .catch Ljava/lang/RuntimeException; {:try_start_5 .. :try_end_5} :catch_2

    .line 137
    :catch_2
    move-exception p2

    .line 138
    if-eqz v3, :cond_7

    .line 139
    .line 140
    sget-object p2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 141
    .line 142
    invoke-virtual {p0, p1, p2, p3, p4}, Lg8;->o(Ldl0;Landroid/graphics/Bitmap$Config;ILandroid/graphics/ColorSpace;)Lx10;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    return-object p0

    .line 147
    :cond_7
    throw p2
.end method

.method public final p()V
    .locals 2

    .line 1
    iget-object v0, p0, Lg8;->a:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lf8;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    :try_start_0
    iget-object v1, p0, Lg8;->b:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v1, Lj8;

    .line 10
    .line 11
    iget-object v1, v1, Lj8;->g0:Landroid/content/Context;

    .line 12
    .line 13
    invoke-virtual {v1, v0}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    :catch_0
    const/4 v0, 0x0

    .line 17
    iput-object v0, p0, Lg8;->a:Ljava/lang/Object;

    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public abstract q()Landroid/content/IntentFilter;
.end method

.method public abstract r()I
.end method

.method public final s(Landroid/view/MenuItem;)Landroid/view/MenuItem;
    .locals 2

    .line 1
    instance-of v0, p1, Lqr2;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    check-cast p1, Lqr2;

    .line 6
    .line 7
    iget-object v0, p0, Lg8;->b:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lsm2;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    new-instance v0, Lsm2;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-direct {v0, v1}, Lsm2;-><init>(I)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lg8;->b:Ljava/lang/Object;

    .line 20
    .line 21
    :cond_0
    invoke-virtual {v0, p1}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, Landroid/view/MenuItem;

    .line 26
    .line 27
    if-nez v0, :cond_1

    .line 28
    .line 29
    new-instance v0, Lhr1;

    .line 30
    .line 31
    iget-object v1, p0, Lg8;->a:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v1, Landroid/content/Context;

    .line 34
    .line 35
    invoke-direct {v0, v1, p1}, Lhr1;-><init>(Landroid/content/Context;Lqr2;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lg8;->b:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast p0, Lsm2;

    .line 41
    .line 42
    invoke-virtual {p0, p1, v0}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    :cond_1
    return-object v0

    .line 46
    :cond_2
    return-object p1
.end method

.method public final t()I
    .locals 1

    .line 1
    iget-object v0, p0, Lg8;->a:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwb;

    .line 4
    .line 5
    iget v0, v0, Lwb;->a:I

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-object p0, p0, Lg8;->b:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lp30;

    .line 12
    .line 13
    invoke-virtual {p0}, Loh1;->R()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_0
    invoke-virtual {p0}, Loh1;->isCancelled()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_2

    .line 26
    .line 27
    :cond_1
    const/4 p0, 0x2

    .line 28
    return p0

    .line 29
    :cond_2
    invoke-virtual {p0}, Loh1;->A()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    check-cast p0, Ls02;

    .line 34
    .line 35
    iget-object p0, p0, Ls02;->a:Ljava/lang/Object;

    .line 36
    .line 37
    instance-of v0, p0, Lt02;

    .line 38
    .line 39
    if-nez v0, :cond_3

    .line 40
    .line 41
    const/4 p0, 0x1

    .line 42
    return p0

    .line 43
    :cond_3
    check-cast p0, Lt02;

    .line 44
    .line 45
    iget-byte p0, p0, Lt02;->a:B

    .line 46
    .line 47
    return p0
.end method

.method public abstract u()V
.end method

.method public final v()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lg8;->p()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lg8;->q()Landroid/content/IntentFilter;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Landroid/content/IntentFilter;->countActions()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object v1, p0, Lg8;->a:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v1, Lf8;

    .line 18
    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    new-instance v1, Lf8;

    .line 22
    .line 23
    invoke-direct {v1, p0}, Lf8;-><init>(Lg8;)V

    .line 24
    .line 25
    .line 26
    iput-object v1, p0, Lg8;->a:Ljava/lang/Object;

    .line 27
    .line 28
    :cond_1
    iget-object p0, p0, Lg8;->b:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p0, Lj8;

    .line 31
    .line 32
    iget-object p0, p0, Lj8;->g0:Landroid/content/Context;

    .line 33
    .line 34
    invoke-virtual {p0, v1, v0}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 35
    .line 36
    .line 37
    return-void
.end method
