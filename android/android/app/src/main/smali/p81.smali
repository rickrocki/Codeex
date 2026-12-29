.class public final Lp81;
.super Lcom/margelo/nitro/camera/HybridPhotoSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lcd1;

.field public final X:Z

.field public final Y:Ln60;

.field public Z:Lng0;


# direct methods
.method public constructor <init>(Lcd1;Z)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridPhotoSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lp81;->W:Lcd1;

    .line 8
    .line 9
    iput-boolean p2, p0, Lp81;->X:Z

    .line 10
    .line 11
    sget-object p1, Lhg0;->a:Lec0;

    .line 12
    .line 13
    sget-object p1, Lac0;->Y:Lac0;

    .line 14
    .line 15
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Lp81;->Y:Ln60;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final dispose()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lp81;->W:Lcd1;

    .line 5
    .line 6
    invoke-interface {v0}, Lqd1;->close()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lp81;->Z:Lng0;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lng0;->b:Lsy0;

    .line 14
    .line 15
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final getCalibrationData()Lcom/margelo/nitro/camera/HybridCameraCalibrationDataSpec;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final getContainerFormat()Lcom/margelo/nitro/camera/PhotoContainerFormat;
    .locals 1

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    const/16 v0, 0x20

    .line 11
    .line 12
    if-eq p0, v0, :cond_1

    .line 13
    .line 14
    const/16 v0, 0x100

    .line 15
    .line 16
    if-eq p0, v0, :cond_0

    .line 17
    .line 18
    const/16 v0, 0x1005

    .line 19
    .line 20
    if-eq p0, v0, :cond_0

    .line 21
    .line 22
    const v0, 0x69656963

    .line 23
    .line 24
    .line 25
    if-eq p0, v0, :cond_0

    .line 26
    .line 27
    packed-switch p0, :pswitch_data_0

    .line 28
    .line 29
    .line 30
    sget-object p0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->UNKNOWN:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 31
    .line 32
    return-object p0

    .line 33
    :cond_0
    sget-object p0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->JPEG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_1
    :pswitch_0
    sget-object p0, Lcom/margelo/nitro/camera/PhotoContainerFormat;->DNG:Lcom/margelo/nitro/camera/PhotoContainerFormat;

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_data_0
    .packed-switch 0x24
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final getDepth()Lcom/margelo/nitro/camera/HybridDepthSpec;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final getFileData()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 2

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x100

    .line 8
    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Lcd1;->m()[Lbd1;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {p0}, Lbb;->B([Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    check-cast p0, Lbd1;

    .line 26
    .line 27
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 28
    .line 29
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-static {p0}, Lyv3;->b(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {p0}, Loa;->b(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :cond_0
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    const-string v0, "Cannot get File Data for Photos with Image Format \""

    .line 53
    .line 54
    const-string v1, "\" until https://issuetracker.google.com/u/3/issues/482079661 is implemented!"

    .line 55
    .line 56
    invoke-static {v0, p0, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    const/4 p0, 0x0

    .line 64
    return-object p0
.end method

.method public final getFileDataAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo81;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lo81;-><init>(Lp81;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final getHasPixelBuffer()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-static {p0}, Leq1;->a(Lcd1;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->a()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-double v0, p0

    .line 8
    return-wide v0
.end method

.method public final getMemorySize()J
    .locals 2

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->b()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-interface {p0}, Lcd1;->a()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    mul-int/2addr p0, v0

    .line 12
    int-to-long v0, p0

    .line 13
    const/4 p0, 0x2

    .line 14
    shl-long/2addr v0, p0

    .line 15
    return-wide v0
.end method

.method public final getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-static {p0}, Lnu1;->a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getPixelBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 1

    .line 1
    iget-object v0, p0, Lp81;->Z:Lng0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, v0, Lng0;->a:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    iget-object v0, p0, Lp81;->W:Lcd1;

    .line 9
    .line 10
    invoke-static {v0}, Leq1;->b(Lcd1;)Lng0;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lp81;->Z:Lng0;

    .line 15
    .line 16
    iget-object p0, v0, Lng0;->a:Lcom/margelo/nitro/core/ArrayBuffer;

    .line 17
    .line 18
    return-object p0
.end method

.method public final getTimestamp()D
    .locals 4

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lnc1;->h()J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    long-to-double v0, v0

    .line 12
    const-wide v2, 0x41cdcd6500000000L    # 1.0E9

    .line 13
    .line 14
    .line 15
    .line 16
    .line 17
    div-double/2addr v0, v2

    .line 18
    return-wide v0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->b()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-double v0, p0

    .line 8
    return-wide v0
.end method

.method public final isMirrored()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lp81;->X:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isRawPhoto()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    const/16 v0, 0x20

    .line 11
    .line 12
    if-eq p0, v0, :cond_0

    .line 13
    .line 14
    packed-switch p0, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return p0

    .line 19
    :cond_0
    :pswitch_0
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :pswitch_data_0
    .packed-switch 0x24
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final l(Ljava/io/File;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-interface {v0}, Lcd1;->getFormat()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/16 v2, 0x100

    .line 8
    .line 9
    if-ne v1, v2, :cond_1

    .line 10
    .line 11
    invoke-interface {v0}, Lcd1;->m()[Lbd1;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {v0}, Lbb;->B([Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    check-cast v0, Lbd1;

    .line 26
    .line 27
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-static {v0}, Lyv3;->b(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    new-array v1, v1, [B

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 45
    .line 46
    .line 47
    new-instance v0, Ljava/io/FileOutputStream;

    .line 48
    .line 49
    invoke-direct {v0, p1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 50
    .line 51
    .line 52
    :try_start_0
    invoke-virtual {v0, v1}, Ljava/io/FileOutputStream;->write([B)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 56
    .line 57
    .line 58
    sget-object v0, Llo0;->b:Lra0;

    .line 59
    .line 60
    invoke-virtual {p1}, Ljava/io/File;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    new-instance v0, Llo0;

    .line 65
    .line 66
    new-instance v1, Lxo0;

    .line 67
    .line 68
    invoke-direct {v1, p1}, Lxo0;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-direct {v0, v1}, Llo0;-><init>(Lxo0;)V

    .line 72
    .line 73
    .line 74
    iget-boolean p0, p0, Lp81;->X:Z

    .line 75
    .line 76
    if-eqz p0, :cond_0

    .line 77
    .line 78
    invoke-virtual {v0}, Llo0;->a()V

    .line 79
    .line 80
    .line 81
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 82
    .line 83
    .line 84
    move-result-wide p0

    .line 85
    sget-object v2, Llo0;->d:Lra0;

    .line 86
    .line 87
    invoke-virtual {v2}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    check-cast v3, Ljava/text/SimpleDateFormat;

    .line 92
    .line 93
    new-instance v4, Ljava/util/Date;

    .line 94
    .line 95
    invoke-direct {v4, p0, p1}, Ljava/util/Date;-><init>(J)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v3, v4}, Ljava/text/DateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    const-string v4, "DateTimeOriginal"

    .line 103
    .line 104
    invoke-virtual {v1, v4, v3}, Lxo0;->G(Ljava/lang/String;Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    const-string v4, "DateTimeDigitized"

    .line 108
    .line 109
    invoke-virtual {v1, v4, v3}, Lxo0;->G(Ljava/lang/String;Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    :try_start_1
    invoke-virtual {v2}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v2

    .line 116
    check-cast v2, Ljava/text/SimpleDateFormat;

    .line 117
    .line 118
    invoke-virtual {v2, v3}, Ljava/text/DateFormat;->parse(Ljava/lang/String;)Ljava/util/Date;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    invoke-virtual {v2}, Ljava/util/Date;->getTime()J

    .line 123
    .line 124
    .line 125
    move-result-wide v2

    .line 126
    sub-long/2addr p0, v2

    .line 127
    invoke-static {p0, p1}, Ljava/lang/Long;->toString(J)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    const-string p1, "SubSecTimeOriginal"

    .line 132
    .line 133
    invoke-virtual {v1, p1, p0}, Lxo0;->G(Ljava/lang/String;Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    const-string p1, "SubSecTimeDigitized"

    .line 137
    .line 138
    invoke-virtual {v1, p1, p0}, Lxo0;->G(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/text/ParseException; {:try_start_1 .. :try_end_1} :catch_0

    .line 139
    .line 140
    .line 141
    :catch_0
    invoke-virtual {v0}, Llo0;->d()V

    .line 142
    .line 143
    .line 144
    return-void

    .line 145
    :catchall_0
    move-exception p0

    .line 146
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 147
    :catchall_1
    move-exception p1

    .line 148
    invoke-static {v0, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 149
    .line 150
    .line 151
    throw p1

    .line 152
    :cond_1
    invoke-interface {v0}, Lcd1;->getFormat()I

    .line 153
    .line 154
    .line 155
    move-result p0

    .line 156
    const-string p1, "Photos with ImageFormat \""

    .line 157
    .line 158
    const-string v0, "\" cannot be saved to a File until https://issuetracker.google.com/u/3/issues/482079661 is implemented!"

    .line 159
    .line 160
    invoke-static {p1, p0, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    return-void
.end method

.method public final saveToFileAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lap;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    const/16 v3, 0x8

    .line 10
    .line 11
    invoke-direct {v1, p1, p0, v2, v3}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    iget-object p0, p0, Lp81;->Y:Ln60;

    .line 18
    .line 19
    invoke-static {p0, v1}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method public final saveToTemporaryFileAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo81;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    invoke-direct {v1, p0, v2, v3}, Lo81;-><init>(Lp81;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lp81;->Y:Ln60;

    .line 14
    .line 15
    invoke-static {p0, v1}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method public final toImage()Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 8

    .line 1
    iget-object v0, p0, Lp81;->W:Lcd1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {v0}, Lzz1;->c(Lcd1;)Landroid/graphics/Bitmap;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    new-instance v6, Landroid/graphics/Matrix;

    .line 11
    .line 12
    invoke-direct {v6}, Landroid/graphics/Matrix;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-static {v0}, Lnu1;->a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    sget-object v3, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 20
    .line 21
    if-eq v2, v3, :cond_4

    .line 22
    .line 23
    invoke-static {v0}, Lnu1;->a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    sget-object v2, Lrt;->a:[I

    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    aget v2, v2, v4

    .line 37
    .line 38
    const/4 v4, 0x1

    .line 39
    if-eq v2, v4, :cond_3

    .line 40
    .line 41
    const/4 v3, 0x2

    .line 42
    if-eq v2, v3, :cond_2

    .line 43
    .line 44
    const/4 v3, 0x3

    .line 45
    if-eq v2, v3, :cond_1

    .line 46
    .line 47
    const/4 v3, 0x4

    .line 48
    if-ne v2, v3, :cond_0

    .line 49
    .line 50
    sget-object v3, Lcom/margelo/nitro/camera/CameraOrientation;->LEFT:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_0
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    throw p0

    .line 58
    :cond_1
    sget-object v3, Lcom/margelo/nitro/camera/CameraOrientation;->RIGHT:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_2
    sget-object v3, Lcom/margelo/nitro/camera/CameraOrientation;->DOWN:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 62
    .line 63
    :cond_3
    :goto_0
    invoke-static {v3}, Lox3;->b(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    int-to-float v0, v0

    .line 68
    invoke-virtual {v6, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 69
    .line 70
    .line 71
    :cond_4
    iget-boolean p0, p0, Lp81;->X:Z

    .line 72
    .line 73
    if-eqz p0, :cond_5

    .line 74
    .line 75
    const/high16 p0, -0x40800000    # -1.0f

    .line 76
    .line 77
    const/high16 v0, 0x3f800000    # 1.0f

    .line 78
    .line 79
    invoke-virtual {v6, p0, v0}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 80
    .line 81
    .line 82
    :cond_5
    invoke-virtual {v6}, Landroid/graphics/Matrix;->isIdentity()Z

    .line 83
    .line 84
    .line 85
    move-result p0

    .line 86
    if-eqz p0, :cond_6

    .line 87
    .line 88
    new-instance p0, Lcom/margelo/nitro/image/HybridImage;

    .line 89
    .line 90
    invoke-direct {p0, v1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 91
    .line 92
    .line 93
    return-object p0

    .line 94
    :cond_6
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 95
    .line 96
    .line 97
    move-result v4

    .line 98
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 99
    .line 100
    .line 101
    move-result v5

    .line 102
    const/4 v7, 0x0

    .line 103
    const/4 v2, 0x0

    .line 104
    const/4 v3, 0x0

    .line 105
    invoke-static/range {v1 .. v7}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->recycle()V

    .line 113
    .line 114
    .line 115
    new-instance v0, Lcom/margelo/nitro/image/HybridImage;

    .line 116
    .line 117
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 118
    .line 119
    .line 120
    return-object v0
.end method

.method public final toImageAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo81;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Lo81;-><init>(Lp81;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method
