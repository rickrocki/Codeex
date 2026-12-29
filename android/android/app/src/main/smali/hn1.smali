.class public final Lhn1;
.super Lvo2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic b0:Lxf1;

.field public final synthetic c0:Li62;

.field public final synthetic d0:Lld1;

.field public final synthetic e0:Landroid/os/CancellationSignal;

.field public final synthetic f0:Lin1;


# direct methods
.method public constructor <init>(Lin1;Ly50;Lxf1;Li62;Lxf1;Li62;Lld1;Landroid/os/CancellationSignal;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lhn1;->f0:Lin1;

    .line 2
    .line 3
    iput-object p5, p0, Lhn1;->b0:Lxf1;

    .line 4
    .line 5
    iput-object p6, p0, Lhn1;->c0:Li62;

    .line 6
    .line 7
    iput-object p7, p0, Lhn1;->d0:Lld1;

    .line 8
    .line 9
    iput-object p8, p0, Lhn1;->e0:Landroid/os/CancellationSignal;

    .line 10
    .line 11
    const-string p1, "LocalThumbnailBitmapSdk29Producer"

    .line 12
    .line 13
    invoke-direct {p0, p2, p3, p4, p1}, Lvo2;-><init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Lx10;

    .line 2
    .line 3
    invoke-static {p1}, Lx10;->j(Lx10;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c(Ljava/lang/Object;)Ljava/util/Map;
    .locals 0

    .line 1
    check-cast p1, Lx10;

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
    invoke-static {p0}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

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
    .locals 9

    .line 1
    new-instance v0, Landroid/util/Size;

    .line 2
    .line 3
    iget-object v1, p0, Lhn1;->d0:Lld1;

    .line 4
    .line 5
    invoke-virtual {v1}, Lld1;->getPreferredWidth()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    invoke-virtual {v1}, Lld1;->getPreferredHeight()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    invoke-direct {v0, v2, v3}, Landroid/util/Size;-><init>(II)V

    .line 14
    .line 15
    .line 16
    iget-object v2, p0, Lhn1;->f0:Lin1;

    .line 17
    .line 18
    iget-object v3, v2, Lin1;->c:Ljava/lang/Boolean;

    .line 19
    .line 20
    iget-object v4, v2, Lin1;->b:Landroid/content/ContentResolver;

    .line 21
    .line 22
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    const-string v5, "video/"

    .line 27
    .line 28
    const/4 v6, 0x0

    .line 29
    iget-object v7, p0, Lhn1;->e0:Landroid/os/CancellationSignal;

    .line 30
    .line 31
    const/4 v8, 0x0

    .line 32
    if-eqz v3, :cond_3

    .line 33
    .line 34
    iget-object v2, v2, Lin1;->d:Ljava/lang/Boolean;

    .line 35
    .line 36
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    if-eqz v2, :cond_0

    .line 41
    .line 42
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-virtual {v2}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    const-string v3, "content"

    .line 51
    .line 52
    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    if-nez v2, :cond_0

    .line 57
    .line 58
    move-object v2, v8

    .line 59
    goto :goto_0

    .line 60
    :cond_0
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    invoke-static {v4, v2, v0, v7}, Lmj;->e(Landroid/content/ContentResolver;Landroid/net/Uri;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    :goto_0
    if-nez v2, :cond_7

    .line 69
    .line 70
    :try_start_0
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 71
    .line 72
    .line 73
    move-result-object v1

    .line 74
    invoke-static {v4, v1}, Li23;->a(Landroid/content/ContentResolver;Landroid/net/Uri;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    goto :goto_1

    .line 79
    :catch_0
    move-object v1, v8

    .line 80
    :goto_1
    if-eqz v1, :cond_7

    .line 81
    .line 82
    invoke-static {v1}, Liq1;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v2

    .line 86
    if-eqz v2, :cond_1

    .line 87
    .line 88
    invoke-static {v2, v5, v6}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 89
    .line 90
    .line 91
    move-result v6

    .line 92
    :cond_1
    if-eqz v6, :cond_2

    .line 93
    .line 94
    new-instance v2, Ljava/io/File;

    .line 95
    .line 96
    invoke-direct {v2, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    invoke-static {v2, v0, v7}, Lmj;->f(Ljava/io/File;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    :goto_2
    move-object v2, v0

    .line 104
    goto :goto_5

    .line 105
    :cond_2
    new-instance v2, Ljava/io/File;

    .line 106
    .line 107
    invoke-direct {v2, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    invoke-static {v2, v0, v7}, Lmj;->w(Ljava/io/File;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    goto :goto_2

    .line 115
    :cond_3
    :try_start_1
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 116
    .line 117
    .line 118
    move-result-object v2

    .line 119
    invoke-static {v4, v2}, Li23;->a(Landroid/content/ContentResolver;Landroid/net/Uri;)Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object v2
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 123
    goto :goto_3

    .line 124
    :catch_1
    move-object v2, v8

    .line 125
    :goto_3
    if-eqz v2, :cond_6

    .line 126
    .line 127
    invoke-static {v2}, Liq1;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v3

    .line 131
    if-eqz v3, :cond_4

    .line 132
    .line 133
    invoke-static {v3, v5, v6}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 134
    .line 135
    .line 136
    move-result v6

    .line 137
    :cond_4
    if-eqz v6, :cond_5

    .line 138
    .line 139
    new-instance v3, Ljava/io/File;

    .line 140
    .line 141
    invoke-direct {v3, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    invoke-static {v3, v0, v7}, Lmj;->f(Ljava/io/File;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    goto :goto_4

    .line 149
    :cond_5
    new-instance v3, Ljava/io/File;

    .line 150
    .line 151
    invoke-direct {v3, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    invoke-static {v3, v0, v7}, Lmj;->w(Ljava/io/File;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 155
    .line 156
    .line 157
    move-result-object v2

    .line 158
    goto :goto_4

    .line 159
    :cond_6
    move-object v2, v8

    .line 160
    :goto_4
    if-nez v2, :cond_7

    .line 161
    .line 162
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    invoke-static {v4, v1, v0, v7}, Lmj;->e(Landroid/content/ContentResolver;Landroid/net/Uri;Landroid/util/Size;Landroid/os/CancellationSignal;)Landroid/graphics/Bitmap;

    .line 167
    .line 168
    .line 169
    move-result-object v2

    .line 170
    :cond_7
    :goto_5
    if-eqz v2, :cond_9

    .line 171
    .line 172
    sget-object v0, La24;->d0:La24;

    .line 173
    .line 174
    if-nez v0, :cond_8

    .line 175
    .line 176
    new-instance v0, La24;

    .line 177
    .line 178
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 179
    .line 180
    .line 181
    sput-object v0, La24;->d0:La24;

    .line 182
    .line 183
    :cond_8
    sget-object v1, Lce1;->d:Lce1;

    .line 184
    .line 185
    sget v3, Llb0;->e0:I

    .line 186
    .line 187
    new-instance v3, Llb0;

    .line 188
    .line 189
    invoke-direct {v3, v2, v0, v1}, Llb0;-><init>(Landroid/graphics/Bitmap;La24;Lce1;)V

    .line 190
    .line 191
    .line 192
    iget-object p0, p0, Lhn1;->c0:Li62;

    .line 193
    .line 194
    check-cast p0, Lth;

    .line 195
    .line 196
    const-string v0, "thumbnail"

    .line 197
    .line 198
    const-string v1, "image_format"

    .line 199
    .line 200
    invoke-virtual {p0, v0, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    iget-object p0, p0, Lth;->f:Ljava/util/HashMap;

    .line 204
    .line 205
    invoke-virtual {v3, p0}, Lch;->d(Ljava/util/Map;)V

    .line 206
    .line 207
    .line 208
    invoke-static {v3}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 209
    .line 210
    .line 211
    move-result-object v8

    .line 212
    :cond_9
    return-object v8
.end method

.method public final e()V
    .locals 0

    .line 1
    invoke-super {p0}, Lvo2;->e()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lhn1;->e0:Landroid/os/CancellationSignal;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/os/CancellationSignal;->cancel()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final f(Ljava/lang/Exception;)V
    .locals 2

    .line 1
    invoke-super {p0, p1}, Lvo2;->f(Ljava/lang/Exception;)V

    .line 2
    .line 3
    .line 4
    const-string p1, "LocalThumbnailBitmapSdk29Producer"

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iget-object v1, p0, Lhn1;->b0:Lxf1;

    .line 8
    .line 9
    iget-object p0, p0, Lhn1;->c0:Li62;

    .line 10
    .line 11
    invoke-virtual {v1, p0, p1, v0}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    const-string p1, "thumbnail_bitmap"

    .line 15
    .line 16
    check-cast p0, Lth;

    .line 17
    .line 18
    const-string v0, "local"

    .line 19
    .line 20
    invoke-virtual {p0, v0, p1}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final g(Ljava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p1, Lx10;

    .line 2
    .line 3
    invoke-super {p0, p1}, Lvo2;->g(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const/4 p1, 0x0

    .line 11
    :goto_0
    iget-object v0, p0, Lhn1;->b0:Lxf1;

    .line 12
    .line 13
    iget-object p0, p0, Lhn1;->c0:Li62;

    .line 14
    .line 15
    const-string v1, "LocalThumbnailBitmapSdk29Producer"

    .line 16
    .line 17
    invoke-virtual {v0, p0, v1, p1}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 18
    .line 19
    .line 20
    const-string p1, "thumbnail_bitmap"

    .line 21
    .line 22
    check-cast p0, Lth;

    .line 23
    .line 24
    const-string v0, "local"

    .line 25
    .line 26
    invoke-virtual {p0, v0, p1}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method
