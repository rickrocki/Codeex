.class public final Ldl0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public final W:Lx10;

.field public X:Ljc1;

.field public Y:I

.field public Z:I

.field public a0:I

.field public b0:I

.field public c0:I

.field public d0:I

.field public e0:Lgm;

.field public f0:Landroid/graphics/ColorSpace;

.field public g0:Ljava/lang/String;

.field public final h0:Ljava/util/HashMap;


# direct methods
.method public constructor <init>(Lx10;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Ljc1;->c:Ljc1;

    .line 5
    .line 6
    iput-object v0, p0, Ldl0;->X:Ljc1;

    .line 7
    .line 8
    const/4 v0, -0x1

    .line 9
    iput v0, p0, Ldl0;->Y:I

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    iput v1, p0, Ldl0;->Z:I

    .line 13
    .line 14
    iput v0, p0, Ldl0;->a0:I

    .line 15
    .line 16
    iput v0, p0, Ldl0;->b0:I

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    iput v1, p0, Ldl0;->c0:I

    .line 20
    .line 21
    iput v0, p0, Ldl0;->d0:I

    .line 22
    .line 23
    new-instance v0, Ljava/util/HashMap;

    .line 24
    .line 25
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object v0, p0, Ldl0;->h0:Ljava/util/HashMap;

    .line 29
    .line 30
    invoke-static {p1}, Lx10;->s(Lx10;)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    invoke-static {v0}, Lsv3;->b(Z)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Lx10;->d()Lx10;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    iput-object p1, p0, Ldl0;->W:Lx10;

    .line 42
    .line 43
    return-void
.end method

.method public static d(Ldl0;)Ldl0;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p0, :cond_2

    .line 3
    .line 4
    iget-object v1, p0, Ldl0;->W:Lx10;

    .line 5
    .line 6
    invoke-static {v1}, Lx10;->h(Lx10;)Lx10;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    :try_start_0
    new-instance v0, Ldl0;

    .line 13
    .line 14
    invoke-direct {v0, v1}, Ldl0;-><init>(Lx10;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-static {v1}, Lx10;->j(Lx10;)V

    .line 18
    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    invoke-virtual {v0, p0}, Ldl0;->h(Ldl0;)V

    .line 23
    .line 24
    .line 25
    :cond_1
    return-object v0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    invoke-virtual {v1}, Lx10;->close()V

    .line 28
    .line 29
    .line 30
    throw p0

    .line 31
    :cond_2
    return-object v0
.end method

.method public static e(Ldl0;)V
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Ldl0;->close()V

    .line 4
    .line 5
    .line 6
    :cond_0
    return-void
.end method

.method public static v(Ldl0;)Z
    .locals 1

    .line 1
    iget v0, p0, Ldl0;->Y:I

    .line 2
    .line 3
    if-ltz v0, :cond_0

    .line 4
    .line 5
    iget v0, p0, Ldl0;->a0:I

    .line 6
    .line 7
    if-ltz v0, :cond_0

    .line 8
    .line 9
    iget p0, p0, Ldl0;->b0:I

    .line 10
    .line 11
    if-ltz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public static x(Ldl0;)Z
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Ldl0;->w()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Ldl0;->W:Lx10;

    .line 2
    .line 3
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final h(Ldl0;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ldl0;->z()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Ldl0;->X:Ljc1;

    .line 5
    .line 6
    iput-object v0, p0, Ldl0;->X:Ljc1;

    .line 7
    .line 8
    invoke-virtual {p1}, Ldl0;->z()V

    .line 9
    .line 10
    .line 11
    iget v0, p1, Ldl0;->a0:I

    .line 12
    .line 13
    iput v0, p0, Ldl0;->a0:I

    .line 14
    .line 15
    invoke-virtual {p1}, Ldl0;->z()V

    .line 16
    .line 17
    .line 18
    iget v0, p1, Ldl0;->b0:I

    .line 19
    .line 20
    iput v0, p0, Ldl0;->b0:I

    .line 21
    .line 22
    invoke-virtual {p1}, Ldl0;->z()V

    .line 23
    .line 24
    .line 25
    iget v0, p1, Ldl0;->Y:I

    .line 26
    .line 27
    iput v0, p0, Ldl0;->Y:I

    .line 28
    .line 29
    invoke-virtual {p1}, Ldl0;->z()V

    .line 30
    .line 31
    .line 32
    iget v0, p1, Ldl0;->Z:I

    .line 33
    .line 34
    iput v0, p0, Ldl0;->Z:I

    .line 35
    .line 36
    iget v0, p1, Ldl0;->c0:I

    .line 37
    .line 38
    iput v0, p0, Ldl0;->c0:I

    .line 39
    .line 40
    invoke-virtual {p1}, Ldl0;->p()I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    iput v0, p0, Ldl0;->d0:I

    .line 45
    .line 46
    iget-object v0, p1, Ldl0;->e0:Lgm;

    .line 47
    .line 48
    iput-object v0, p0, Ldl0;->e0:Lgm;

    .line 49
    .line 50
    invoke-virtual {p1}, Ldl0;->z()V

    .line 51
    .line 52
    .line 53
    iget-object v0, p1, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 54
    .line 55
    iput-object v0, p0, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 56
    .line 57
    iget-object p1, p1, Ldl0;->h0:Ljava/util/HashMap;

    .line 58
    .line 59
    iget-object p0, p0, Ldl0;->h0:Ljava/util/HashMap;

    .line 60
    .line 61
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->putAll(Ljava/util/Map;)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public final j()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Ldl0;->W:Lx10;

    .line 2
    .line 3
    invoke-static {v0}, Lx10;->h(Lx10;)Lx10;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const-string p0, ""

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    invoke-virtual {p0}, Ldl0;->p()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    const/16 v1, 0xa

    .line 17
    .line 18
    invoke-static {p0, v1}, Ljava/lang/Math;->min(II)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    new-array v1, p0, [B

    .line 23
    .line 24
    :try_start_0
    invoke-virtual {v0}, Lx10;->o()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    check-cast v2, Lpq1;

    .line 29
    .line 30
    const/4 v3, 0x0

    .line 31
    invoke-virtual {v2, v3, v1, v3, p0}, Lpq1;->h(I[BII)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Lx10;->close()V

    .line 35
    .line 36
    .line 37
    new-instance v0, Ljava/lang/StringBuilder;

    .line 38
    .line 39
    shl-int/lit8 v2, p0, 0x1

    .line 40
    .line 41
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 42
    .line 43
    .line 44
    :goto_0
    if-ge v3, p0, :cond_1

    .line 45
    .line 46
    aget-byte v2, v1, v3

    .line 47
    .line 48
    invoke-static {v2}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    const-string v4, "%02X"

    .line 57
    .line 58
    invoke-static {v4, v2}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v2

    .line 62
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    add-int/lit8 v3, v3, 0x1

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_1
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0

    .line 73
    :catchall_0
    move-exception p0

    .line 74
    invoke-virtual {v0}, Lx10;->close()V

    .line 75
    .line 76
    .line 77
    throw p0
.end method

.method public final o()Ljava/io/InputStream;
    .locals 2

    .line 1
    iget-object p0, p0, Ldl0;->W:Lx10;

    .line 2
    .line 3
    invoke-static {p0}, Lx10;->h(Lx10;)Lx10;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    :try_start_0
    new-instance v0, Lo32;

    .line 10
    .line 11
    invoke-virtual {p0}, Lx10;->o()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    check-cast v1, Lpq1;

    .line 16
    .line 17
    invoke-direct {v0, v1}, Lo32;-><init>(Lpq1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Lx10;->close()V

    .line 21
    .line 22
    .line 23
    return-object v0

    .line 24
    :catchall_0
    move-exception v0

    .line 25
    invoke-virtual {p0}, Lx10;->close()V

    .line 26
    .line 27
    .line 28
    throw v0

    .line 29
    :cond_0
    const/4 p0, 0x0

    .line 30
    return-object p0
.end method

.method public final p()I
    .locals 1

    .line 1
    iget-object v0, p0, Ldl0;->W:Lx10;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Lx10;->o()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lx10;->o()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    move-object v0, p0

    .line 13
    check-cast v0, Lpq1;

    .line 14
    .line 15
    monitor-enter v0

    .line 16
    :try_start_0
    invoke-virtual {v0}, Lpq1;->d()V

    .line 17
    .line 18
    .line 19
    iget p0, v0, Lpq1;->W:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    monitor-exit v0

    .line 22
    return p0

    .line 23
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 24
    throw p0

    .line 25
    :catchall_0
    move-exception p0

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    iget p0, p0, Ldl0;->d0:I

    .line 28
    .line 29
    return p0
.end method

.method public final s()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Ldl0;->o()Ljava/io/InputStream;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lkc1;->d:Lkotlin/Lazy;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    :try_start_0
    invoke-static {v0}, Lqy0;->b(Ljava/io/InputStream;)Ljc1;

    .line 12
    .line 13
    .line 14
    move-result-object v0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2

    .line 15
    iput-object v0, p0, Ldl0;->X:Ljc1;

    .line 16
    .line 17
    sget-object v2, Lel0;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    sget-object v2, Lel0;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 23
    .line 24
    invoke-virtual {v2, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    if-nez v2, :cond_8

    .line 29
    .line 30
    sget-object v2, Lzb0;->f:Ljc1;

    .line 31
    .line 32
    if-eq v0, v2, :cond_3

    .line 33
    .line 34
    sget-object v2, Lzb0;->g:Ljc1;

    .line 35
    .line 36
    if-eq v0, v2, :cond_3

    .line 37
    .line 38
    sget-object v2, Lzb0;->h:Ljc1;

    .line 39
    .line 40
    if-eq v0, v2, :cond_3

    .line 41
    .line 42
    sget-object v2, Lzb0;->i:Ljc1;

    .line 43
    .line 44
    if-eq v0, v2, :cond_3

    .line 45
    .line 46
    sget-object v2, Lzb0;->j:Ljc1;

    .line 47
    .line 48
    if-eq v0, v2, :cond_3

    .line 49
    .line 50
    :try_start_1
    invoke-virtual {p0}, Ldl0;->o()Ljava/io/InputStream;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    invoke-static {v1}, Lcom/facebook/imageutils/BitmapUtil;->decodeDimensionsAndColorSpace(Ljava/io/InputStream;)Lcom/facebook/imageutils/ImageMetaData;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    invoke-virtual {v2}, Lcom/facebook/imageutils/ImageMetaData;->getColorSpace()Landroid/graphics/ColorSpace;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    iput-object v3, p0, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 63
    .line 64
    invoke-virtual {v2}, Lcom/facebook/imageutils/ImageMetaData;->getDimensions()Li12;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    if-eqz v3, :cond_0

    .line 69
    .line 70
    iget-object v4, v3, Li12;->W:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast v4, Ljava/lang/Integer;

    .line 73
    .line 74
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    iput v4, p0, Ldl0;->a0:I

    .line 79
    .line 80
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast v3, Ljava/lang/Integer;

    .line 83
    .line 84
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 85
    .line 86
    .line 87
    move-result v3

    .line 88
    iput v3, p0, Ldl0;->b0:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 89
    .line 90
    :cond_0
    if-eqz v1, :cond_1

    .line 91
    .line 92
    :try_start_2
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0

    .line 93
    .line 94
    .line 95
    :catch_0
    :cond_1
    invoke-virtual {v2}, Lcom/facebook/imageutils/ImageMetaData;->getDimensions()Li12;

    .line 96
    .line 97
    .line 98
    move-result-object v1

    .line 99
    goto :goto_0

    .line 100
    :catchall_0
    move-exception p0

    .line 101
    if-eqz v1, :cond_2

    .line 102
    .line 103
    :try_start_3
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_1

    .line 104
    .line 105
    .line 106
    :catch_1
    :cond_2
    throw p0

    .line 107
    :cond_3
    invoke-virtual {p0}, Ldl0;->o()Ljava/io/InputStream;

    .line 108
    .line 109
    .line 110
    move-result-object v2

    .line 111
    if-eqz v2, :cond_4

    .line 112
    .line 113
    invoke-static {v2}, Lcom/facebook/imageutils/WebpUtil;->getSize(Ljava/io/InputStream;)Li12;

    .line 114
    .line 115
    .line 116
    move-result-object v1

    .line 117
    if-eqz v1, :cond_4

    .line 118
    .line 119
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 120
    .line 121
    check-cast v2, Ljava/lang/Integer;

    .line 122
    .line 123
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 124
    .line 125
    .line 126
    move-result v2

    .line 127
    iput v2, p0, Ldl0;->a0:I

    .line 128
    .line 129
    iget-object v2, v1, Li12;->X:Ljava/lang/Object;

    .line 130
    .line 131
    check-cast v2, Ljava/lang/Integer;

    .line 132
    .line 133
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 134
    .line 135
    .line 136
    move-result v2

    .line 137
    iput v2, p0, Ldl0;->b0:I

    .line 138
    .line 139
    :cond_4
    :goto_0
    sget-object v2, Lzb0;->a:Ljc1;

    .line 140
    .line 141
    const/4 v3, -0x1

    .line 142
    if-ne v0, v2, :cond_5

    .line 143
    .line 144
    iget v2, p0, Ldl0;->Y:I

    .line 145
    .line 146
    if-ne v2, v3, :cond_5

    .line 147
    .line 148
    if-eqz v1, :cond_7

    .line 149
    .line 150
    invoke-virtual {p0}, Ldl0;->o()Ljava/io/InputStream;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    invoke-static {v0}, Lcom/facebook/imageutils/JfifUtil;->getOrientation(Ljava/io/InputStream;)I

    .line 155
    .line 156
    .line 157
    move-result v0

    .line 158
    iput v0, p0, Ldl0;->Z:I

    .line 159
    .line 160
    invoke-static {v0}, Lcom/facebook/imageutils/JfifUtil;->getAutoRotateAngleFromOrientation(I)I

    .line 161
    .line 162
    .line 163
    move-result v0

    .line 164
    iput v0, p0, Ldl0;->Y:I

    .line 165
    .line 166
    goto :goto_1

    .line 167
    :cond_5
    sget-object v1, Lzb0;->k:Ljc1;

    .line 168
    .line 169
    if-ne v0, v1, :cond_6

    .line 170
    .line 171
    iget v0, p0, Ldl0;->Y:I

    .line 172
    .line 173
    if-ne v0, v3, :cond_6

    .line 174
    .line 175
    invoke-virtual {p0}, Ldl0;->o()Ljava/io/InputStream;

    .line 176
    .line 177
    .line 178
    move-result-object v0

    .line 179
    invoke-static {v0}, Lcom/facebook/imageutils/HeifExifUtil;->getOrientation(Ljava/io/InputStream;)I

    .line 180
    .line 181
    .line 182
    move-result v0

    .line 183
    iput v0, p0, Ldl0;->Z:I

    .line 184
    .line 185
    invoke-static {v0}, Lcom/facebook/imageutils/JfifUtil;->getAutoRotateAngleFromOrientation(I)I

    .line 186
    .line 187
    .line 188
    move-result v0

    .line 189
    iput v0, p0, Ldl0;->Y:I

    .line 190
    .line 191
    goto :goto_1

    .line 192
    :cond_6
    iget v0, p0, Ldl0;->Y:I

    .line 193
    .line 194
    if-ne v0, v3, :cond_7

    .line 195
    .line 196
    const/4 v0, 0x0

    .line 197
    iput v0, p0, Ldl0;->Y:I

    .line 198
    .line 199
    :cond_7
    :goto_1
    return-void

    .line 200
    :cond_8
    invoke-static {}, Lkk;->a()V

    .line 201
    .line 202
    .line 203
    return-void

    .line 204
    :catch_2
    move-exception p0

    .line 205
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 206
    .line 207
    .line 208
    throw v1
.end method

.method public final declared-synchronized w()Z
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Ldl0;->W:Lx10;

    .line 3
    .line 4
    invoke-static {v0}, Lx10;->s(Lx10;)Z

    .line 5
    .line 6
    .line 7
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    monitor-exit p0

    .line 9
    return v0

    .line 10
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 11
    throw v0

    .line 12
    :catchall_0
    move-exception v0

    .line 13
    goto :goto_0
.end method

.method public final z()V
    .locals 1

    .line 1
    iget v0, p0, Ldl0;->a0:I

    .line 2
    .line 3
    if-ltz v0, :cond_0

    .line 4
    .line 5
    iget v0, p0, Ldl0;->b0:I

    .line 6
    .line 7
    if-ltz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-virtual {p0}, Ldl0;->s()V

    .line 11
    .line 12
    .line 13
    return-void
.end method
