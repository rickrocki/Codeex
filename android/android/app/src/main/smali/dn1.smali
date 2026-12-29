.class public final Ldn1;
.super Lvo2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic b0:Lld1;

.field public final synthetic c0:Len1;


# direct methods
.method public constructor <init>(Len1;Ly50;Lxf1;Li62;Lld1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ldn1;->c0:Len1;

    .line 2
    .line 3
    iput-object p5, p0, Ldn1;->b0:Lld1;

    .line 4
    .line 5
    const-string p1, "LocalExifThumbnailProducer"

    .line 6
    .line 7
    invoke-direct {p0, p2, p3, p4, p1}, Lvo2;-><init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Object;)Ljava/util/Map;
    .locals 0

    .line 1
    check-cast p1, Ldl0;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    :goto_0
    invoke-static {p0}, Ljava/lang/Boolean;->toString(Z)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const-string p1, "createdThumbnail"

    .line 13
    .line 14
    invoke-static {p1, p0}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public final d()Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Ldn1;->b0:Lld1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object p0, p0, Ldn1;->c0:Len1;

    .line 8
    .line 9
    iget-object v1, p0, Len1;->c:Landroid/content/ContentResolver;

    .line 10
    .line 11
    invoke-static {v1, v0}, Li23;->a(Landroid/content/ContentResolver;Landroid/net/Uri;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    const/4 v3, 0x0

    .line 16
    if-eqz v2, :cond_2

    .line 17
    .line 18
    :try_start_0
    new-instance v4, Ljava/io/File;

    .line 19
    .line 20
    invoke-direct {v4, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    if-eqz v5, :cond_0

    .line 28
    .line 29
    invoke-virtual {v4}, Ljava/io/File;->canRead()Z

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    if-eqz v4, :cond_0

    .line 34
    .line 35
    new-instance v0, Landroid/media/ExifInterface;

    .line 36
    .line 37
    invoke-direct {v0, v2}, Landroid/media/ExifInterface;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_0
    invoke-static {v0}, Li23;->b(Landroid/net/Uri;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    const-string v4, "content"

    .line 46
    .line 47
    invoke-virtual {v4, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v2
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/StackOverflowError; {:try_start_0 .. :try_end_0} :catch_1

    .line 51
    if-eqz v2, :cond_1

    .line 52
    .line 53
    :try_start_1
    const-string v2, "r"

    .line 54
    .line 55
    invoke-virtual {v1, v0, v2}, Landroid/content/ContentResolver;->openAssetFileDescriptor(Landroid/net/Uri;Ljava/lang/String;)Landroid/content/res/AssetFileDescriptor;

    .line 56
    .line 57
    .line 58
    move-result-object v0
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_0
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_2
    .catch Ljava/lang/StackOverflowError; {:try_start_1 .. :try_end_1} :catch_1

    .line 59
    goto :goto_0

    .line 60
    :catch_0
    :cond_1
    move-object v0, v3

    .line 61
    :goto_0
    if-eqz v0, :cond_2

    .line 62
    .line 63
    :try_start_2
    invoke-virtual {v0}, Landroid/content/res/AssetFileDescriptor;->getFileDescriptor()Ljava/io/FileDescriptor;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    new-instance v2, Landroid/media/ExifInterface;

    .line 68
    .line 69
    invoke-direct {v2, v1}, Landroid/media/ExifInterface;-><init>(Ljava/io/FileDescriptor;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v0}, Landroid/content/res/AssetFileDescriptor;->close()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/StackOverflowError; {:try_start_2 .. :try_end_2} :catch_1

    .line 73
    .line 74
    .line 75
    move-object v0, v2

    .line 76
    goto :goto_1

    .line 77
    :catch_1
    const-class v0, Len1;

    .line 78
    .line 79
    const-string v1, "StackOverflowError in ExifInterface constructor"

    .line 80
    .line 81
    invoke-static {v0, v1}, Lgq0;->e(Ljava/lang/Class;Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    :catch_2
    :cond_2
    move-object v0, v3

    .line 85
    :goto_1
    if-eqz v0, :cond_4

    .line 86
    .line 87
    invoke-virtual {v0}, Landroid/media/ExifInterface;->hasThumbnail()Z

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    if-eqz v1, :cond_4

    .line 92
    .line 93
    invoke-virtual {v0}, Landroid/media/ExifInterface;->getThumbnail()[B

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    iget-object p0, p0, Len1;->b:Ltl0;

    .line 101
    .line 102
    new-instance v2, Lqq1;

    .line 103
    .line 104
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p0, Lnq1;

    .line 107
    .line 108
    array-length v4, v1

    .line 109
    invoke-direct {v2, p0, v4}, Lqq1;-><init>(Lnq1;I)V

    .line 110
    .line 111
    .line 112
    :try_start_3
    array-length p0, v1

    .line 113
    const/4 v4, 0x0

    .line 114
    invoke-virtual {v2, v1, v4, p0}, Lqq1;->write([BII)V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v2}, Lqq1;->e()Lpq1;

    .line 118
    .line 119
    .line 120
    move-result-object p0
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 121
    invoke-virtual {v2}, Lqq1;->close()V

    .line 122
    .line 123
    .line 124
    new-instance v1, Lo32;

    .line 125
    .line 126
    invoke-direct {v1, p0}, Lo32;-><init>(Lpq1;)V

    .line 127
    .line 128
    .line 129
    invoke-static {v1}, Lcom/facebook/imageutils/BitmapUtil;->decodeDimensions(Ljava/io/InputStream;)Landroid/util/Pair;

    .line 130
    .line 131
    .line 132
    move-result-object v1

    .line 133
    const-string v2, "Orientation"

    .line 134
    .line 135
    invoke-virtual {v0, v2}, Landroid/media/ExifInterface;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v0

    .line 139
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 140
    .line 141
    .line 142
    invoke-static {v0}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 143
    .line 144
    .line 145
    move-result v0

    .line 146
    invoke-static {v0}, Lcom/facebook/imageutils/JfifUtil;->getAutoRotateAngleFromOrientation(I)I

    .line 147
    .line 148
    .line 149
    move-result v0

    .line 150
    if-eqz v1, :cond_3

    .line 151
    .line 152
    iget-object v2, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 153
    .line 154
    check-cast v2, Ljava/lang/Integer;

    .line 155
    .line 156
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 157
    .line 158
    .line 159
    move-result v2

    .line 160
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 161
    .line 162
    check-cast v1, Ljava/lang/Integer;

    .line 163
    .line 164
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 165
    .line 166
    .line 167
    move-result v1

    .line 168
    goto :goto_2

    .line 169
    :cond_3
    const/4 v2, -0x1

    .line 170
    move v1, v2

    .line 171
    :goto_2
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 172
    .line 173
    .line 174
    move-result-object p0

    .line 175
    :try_start_4
    new-instance v3, Ldl0;

    .line 176
    .line 177
    invoke-direct {v3, p0}, Ldl0;-><init>(Lx10;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 178
    .line 179
    .line 180
    invoke-virtual {p0}, Lx10;->close()V

    .line 181
    .line 182
    .line 183
    sget-object p0, Lzb0;->a:Ljc1;

    .line 184
    .line 185
    iput-object p0, v3, Ldl0;->X:Ljc1;

    .line 186
    .line 187
    iput v0, v3, Ldl0;->Y:I

    .line 188
    .line 189
    iput v2, v3, Ldl0;->a0:I

    .line 190
    .line 191
    iput v1, v3, Ldl0;->b0:I

    .line 192
    .line 193
    goto :goto_3

    .line 194
    :catchall_0
    move-exception v0

    .line 195
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 196
    .line 197
    .line 198
    throw v0

    .line 199
    :catch_3
    move-exception p0

    .line 200
    :try_start_5
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 201
    .line 202
    .line 203
    throw v3
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 204
    :catchall_1
    move-exception p0

    .line 205
    invoke-virtual {v2}, Lqq1;->close()V

    .line 206
    .line 207
    .line 208
    throw p0

    .line 209
    :cond_4
    :goto_3
    return-object v3
.end method
