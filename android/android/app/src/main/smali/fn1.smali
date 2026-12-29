.class public final Lfn1;
.super Lvo2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic b0:B

.field public final synthetic c0:Lxf1;

.field public final synthetic d0:Li62;

.field public final synthetic e0:Ljava/lang/Object;

.field public final synthetic f0:Lh62;


# direct methods
.method public constructor <init>(Lgn1;Ly50;Lxf1;Li62;Ljava/lang/String;Lld1;Lxf1;Li62;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lfn1;->b0:B

    .line 18
    iput-object p1, p0, Lfn1;->f0:Lh62;

    iput-object p6, p0, Lfn1;->e0:Ljava/lang/Object;

    iput-object p7, p0, Lfn1;->c0:Lxf1;

    iput-object p8, p0, Lfn1;->d0:Li62;

    invoke-direct {p0, p2, p3, p4, p5}, Lvo2;-><init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V

    return-void
.end method

.method public constructor <init>(Lnk;Ly50;Lxf1;Li62;Lxf1;Li62;Lld1;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lfn1;->b0:B

    .line 19
    iput-object p1, p0, Lfn1;->f0:Lh62;

    iput-object p5, p0, Lfn1;->c0:Lxf1;

    iput-object p6, p0, Lfn1;->d0:Li62;

    iput-object p7, p0, Lfn1;->e0:Ljava/lang/Object;

    const-string p1, "VideoThumbnailProducer"

    invoke-direct {p0, p2, p3, p4, p1}, Lvo2;-><init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V

    return-void
.end method

.method public constructor <init>(Ly50;Lxf1;Li62;Lnk;)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lfn1;->b0:B

    .line 3
    .line 4
    iput-object p1, p0, Lfn1;->e0:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lfn1;->c0:Lxf1;

    .line 7
    .line 8
    iput-object p3, p0, Lfn1;->d0:Li62;

    .line 9
    .line 10
    iput-object p4, p0, Lfn1;->f0:Lh62;

    .line 11
    .line 12
    const-string p4, "BackgroundThreadHandoffProducer"

    .line 13
    .line 14
    invoke-direct {p0, p1, p2, p3, p4}, Lvo2;-><init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method private final h(Ljava/lang/Object;)V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Lfn1;->b0:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :pswitch_0
    check-cast p1, Lx10;

    .line 8
    .line 9
    invoke-static {p1}, Lx10;->j(Lx10;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :pswitch_1
    check-cast p1, Ldl0;

    .line 14
    .line 15
    invoke-static {p1}, Ldl0;->e(Ldl0;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final c(Ljava/lang/Object;)Ljava/util/Map;
    .locals 1

    .line 1
    iget-byte v0, p0, Lfn1;->b0:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0, p1}, Lvo2;->c(Ljava/lang/Object;)Ljava/util/Map;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    check-cast p1, Lx10;

    .line 12
    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    :goto_0
    invoke-static {p0}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    const-string p1, "createdThumbnail"

    .line 23
    .line 24
    invoke-static {p1, p0}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final d()Ljava/lang/Object;
    .locals 7

    .line 1
    iget-byte v0, p0, Lfn1;->b0:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    iget-object v2, p0, Lfn1;->e0:Ljava/lang/Object;

    .line 5
    .line 6
    iget-object v3, p0, Lfn1;->f0:Lh62;

    .line 7
    .line 8
    iget-object v4, p0, Lfn1;->d0:Li62;

    .line 9
    .line 10
    const/4 v5, 0x0

    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    return-object v5

    .line 15
    :pswitch_0
    check-cast v3, Lnk;

    .line 16
    .line 17
    iget-object p0, v3, Lnk;->c:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p0, Landroid/content/ContentResolver;

    .line 20
    .line 21
    check-cast v2, Lld1;

    .line 22
    .line 23
    :try_start_0
    invoke-virtual {v2}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {p0, v0}, Li23;->a(Landroid/content/ContentResolver;Landroid/net/Uri;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 31
    goto :goto_0

    .line 32
    :catch_0
    move-object v0, v5

    .line 33
    :goto_0
    if-eqz v0, :cond_1

    .line 34
    .line 35
    invoke-virtual {v2}, Lld1;->isFirstFrameThumbnailEnabled()Ljava/lang/Boolean;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    if-nez v3, :cond_1

    .line 44
    .line 45
    invoke-virtual {v2}, Lld1;->getPreferredWidth()I

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    const/16 v6, 0x60

    .line 50
    .line 51
    if-gt v3, v6, :cond_0

    .line 52
    .line 53
    invoke-virtual {v2}, Lld1;->getPreferredHeight()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    if-gt v3, v6, :cond_0

    .line 58
    .line 59
    const/4 v1, 0x3

    .line 60
    :cond_0
    invoke-static {v0, v1}, Landroid/media/ThumbnailUtils;->createVideoThumbnail(Ljava/lang/String;I)Landroid/graphics/Bitmap;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    goto :goto_1

    .line 65
    :cond_1
    move-object v0, v5

    .line 66
    :goto_1
    if-nez v0, :cond_5

    .line 67
    .line 68
    invoke-virtual {v2}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-virtual {v2}, Lld1;->isFirstFrameThumbnailEnabled()Ljava/lang/Boolean;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    :try_start_1
    const-string v2, "r"

    .line 77
    .line 78
    invoke-virtual {p0, v0, v2}, Landroid/content/ContentResolver;->openFileDescriptor(Landroid/net/Uri;Ljava/lang/String;)Landroid/os/ParcelFileDescriptor;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    new-instance v0, Landroid/media/MediaMetadataRetriever;

    .line 86
    .line 87
    invoke-direct {v0}, Landroid/media/MediaMetadataRetriever;-><init>()V
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_3
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 88
    .line 89
    .line 90
    :try_start_2
    invoke-virtual {p0}, Landroid/os/ParcelFileDescriptor;->getFileDescriptor()Ljava/io/FileDescriptor;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-virtual {v0, p0}, Landroid/media/MediaMetadataRetriever;->setDataSource(Ljava/io/FileDescriptor;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 98
    .line 99
    .line 100
    move-result p0

    .line 101
    if-eqz p0, :cond_2

    .line 102
    .line 103
    const-wide/16 v1, 0x0

    .line 104
    .line 105
    goto :goto_2

    .line 106
    :cond_2
    const-wide/16 v1, -0x1

    .line 107
    .line 108
    :goto_2
    invoke-virtual {v0, v1, v2}, Landroid/media/MediaMetadataRetriever;->getFrameAtTime(J)Landroid/graphics/Bitmap;

    .line 109
    .line 110
    .line 111
    move-result-object p0
    :try_end_2
    .catch Ljava/io/FileNotFoundException; {:try_start_2 .. :try_end_2} :catch_4
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 112
    :try_start_3
    invoke-virtual {v0}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_1

    .line 113
    .line 114
    .line 115
    :catch_1
    move-object v0, p0

    .line 116
    goto :goto_4

    .line 117
    :catchall_0
    move-exception p0

    .line 118
    move-object v5, v0

    .line 119
    goto :goto_3

    .line 120
    :catchall_1
    move-exception p0

    .line 121
    :goto_3
    if-eqz v5, :cond_3

    .line 122
    .line 123
    :try_start_4
    invoke-virtual {v5}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_2

    .line 124
    .line 125
    .line 126
    :catch_2
    :cond_3
    throw p0

    .line 127
    :catch_3
    move-object v0, v5

    .line 128
    :catch_4
    if-eqz v0, :cond_4

    .line 129
    .line 130
    :try_start_5
    invoke-virtual {v0}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_5

    .line 131
    .line 132
    .line 133
    :catch_5
    :cond_4
    move-object v0, v5

    .line 134
    :cond_5
    :goto_4
    if-eqz v0, :cond_7

    .line 135
    .line 136
    sget-object p0, La24;->d0:La24;

    .line 137
    .line 138
    if-nez p0, :cond_6

    .line 139
    .line 140
    new-instance p0, La24;

    .line 141
    .line 142
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 143
    .line 144
    .line 145
    sput-object p0, La24;->d0:La24;

    .line 146
    .line 147
    :cond_6
    sget-object v1, Lce1;->d:Lce1;

    .line 148
    .line 149
    sget v2, Llb0;->e0:I

    .line 150
    .line 151
    new-instance v2, Llb0;

    .line 152
    .line 153
    invoke-direct {v2, v0, p0, v1}, Llb0;-><init>(Landroid/graphics/Bitmap;La24;Lce1;)V

    .line 154
    .line 155
    .line 156
    check-cast v4, Lth;

    .line 157
    .line 158
    const-string p0, "thumbnail"

    .line 159
    .line 160
    const-string v0, "image_format"

    .line 161
    .line 162
    invoke-virtual {v4, p0, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    iget-object p0, v4, Lth;->f:Ljava/util/HashMap;

    .line 166
    .line 167
    invoke-virtual {v2, p0}, Lch;->d(Ljava/util/Map;)V

    .line 168
    .line 169
    .line 170
    invoke-static {v2}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 171
    .line 172
    .line 173
    move-result-object v5

    .line 174
    :cond_7
    return-object v5

    .line 175
    :pswitch_1
    check-cast v3, Lgn1;

    .line 176
    .line 177
    check-cast v2, Lld1;

    .line 178
    .line 179
    invoke-virtual {v3, v2}, Lgn1;->d(Lld1;)Ldl0;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    const-string v2, "fetch"

    .line 184
    .line 185
    const-string v6, "local"

    .line 186
    .line 187
    iget-object p0, p0, Lfn1;->c0:Lxf1;

    .line 188
    .line 189
    if-nez v0, :cond_8

    .line 190
    .line 191
    invoke-virtual {v3}, Lgn1;->e()Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    const/4 v1, 0x0

    .line 196
    invoke-virtual {p0, v4, v0, v1}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 197
    .line 198
    .line 199
    check-cast v4, Lth;

    .line 200
    .line 201
    invoke-virtual {v4, v6, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    goto :goto_5

    .line 205
    :cond_8
    invoke-virtual {v0}, Ldl0;->s()V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v3}, Lgn1;->e()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v3

    .line 212
    invoke-virtual {p0, v4, v3, v1}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 213
    .line 214
    .line 215
    check-cast v4, Lth;

    .line 216
    .line 217
    invoke-virtual {v4, v6, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v0}, Ldl0;->z()V

    .line 221
    .line 222
    .line 223
    iget-object p0, v0, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 224
    .line 225
    const-string v1, "image_color_space"

    .line 226
    .line 227
    invoke-virtual {v4, p0, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 228
    .line 229
    .line 230
    move-object v5, v0

    .line 231
    :goto_5
    return-object v5

    .line 232
    nop

    .line 233
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final f(Ljava/lang/Exception;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lfn1;->b0:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0, p1}, Lvo2;->f(Ljava/lang/Exception;)V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    invoke-super {p0, p1}, Lvo2;->f(Ljava/lang/Exception;)V

    .line 11
    .line 12
    .line 13
    const-string p1, "VideoThumbnailProducer"

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    iget-object v1, p0, Lfn1;->c0:Lxf1;

    .line 17
    .line 18
    iget-object p0, p0, Lfn1;->d0:Li62;

    .line 19
    .line 20
    invoke-virtual {v1, p0, p1, v0}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 21
    .line 22
    .line 23
    const-string p1, "video"

    .line 24
    .line 25
    check-cast p0, Lth;

    .line 26
    .line 27
    const-string v0, "local"

    .line 28
    .line 29
    invoke-virtual {p0, v0, p1}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final g(Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-byte v0, p0, Lfn1;->b0:B

    .line 2
    .line 3
    iget-object v1, p0, Lfn1;->d0:Li62;

    .line 4
    .line 5
    iget-object v2, p0, Lfn1;->c0:Lxf1;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-super {p0, p1}, Lvo2;->g(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    const-string p1, "BackgroundThreadHandoffProducer"

    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    invoke-virtual {v2, v1, p1, v0}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 18
    .line 19
    .line 20
    iget-object p1, p0, Lfn1;->f0:Lh62;

    .line 21
    .line 22
    check-cast p1, Lnk;

    .line 23
    .line 24
    iget-object p1, p1, Lnk;->b:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p1, Lh62;

    .line 27
    .line 28
    iget-object p0, p0, Lfn1;->e0:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p0, Ly50;

    .line 31
    .line 32
    invoke-interface {p1, p0, v1}, Lh62;->a(Ly50;Li62;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_1
    check-cast p1, Lx10;

    .line 37
    .line 38
    invoke-super {p0, p1}, Lvo2;->g(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    if-eqz p1, :cond_0

    .line 42
    .line 43
    const/4 p0, 0x1

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    const/4 p0, 0x0

    .line 46
    :goto_0
    const-string p1, "VideoThumbnailProducer"

    .line 47
    .line 48
    invoke-virtual {v2, v1, p1, p0}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 49
    .line 50
    .line 51
    const-string p0, "video"

    .line 52
    .line 53
    check-cast v1, Lth;

    .line 54
    .line 55
    const-string p1, "local"

    .line 56
    .line 57
    invoke-virtual {v1, p1, p0}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
