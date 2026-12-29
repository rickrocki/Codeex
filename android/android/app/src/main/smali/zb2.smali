.class public final synthetic Lzb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lhf;

.field public final synthetic b:Lp42;

.field public final synthetic c:Lir0;


# direct methods
.method public synthetic constructor <init>(Lhf;Lp42;Lir0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lzb2;->a:Lhf;

    .line 5
    .line 6
    iput-object p2, p0, Lzb2;->b:Lp42;

    .line 7
    .line 8
    iput-object p3, p0, Lzb2;->c:Lir0;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(ILwb2;)Lcc;
    .locals 10

    .line 1
    iget-object v0, p0, Lzb2;->b:Lp42;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lop1;->W:Lop1;

    .line 7
    .line 8
    sget-object v1, Lsp1;->W:Lsp1;

    .line 9
    .line 10
    const/4 v2, 0x2

    .line 11
    const-string v3, "Recorder"

    .line 12
    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    if-eq p1, v2, :cond_0

    .line 16
    .line 17
    const-string v4, "Create MediaMuxerImpl"

    .line 18
    .line 19
    invoke-static {v3, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    new-instance v4, Lcc;

    .line 23
    .line 24
    const/4 v5, 0x6

    .line 25
    invoke-direct {v4, v5}, Lcc;-><init>(B)V

    .line 26
    .line 27
    .line 28
    iput-object v1, v4, Lcc;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    const-string v4, "Create Media3MuxerImpl"

    .line 32
    .line 33
    invoke-static {v3, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    new-instance v4, Lcc;

    .line 37
    .line 38
    const/4 v5, 0x5

    .line 39
    invoke-direct {v4, v5}, Lcc;-><init>(B)V

    .line 40
    .line 41
    .line 42
    iput-object v0, v4, Lcc;->Z:Ljava/lang/Object;

    .line 43
    .line 44
    :goto_0
    sget-object v5, Landroid/net/Uri;->EMPTY:Landroid/net/Uri;

    .line 45
    .line 46
    const/4 v5, 0x0

    .line 47
    iget-object p0, p0, Lzb2;->c:Lir0;

    .line 48
    .line 49
    if-eqz p0, :cond_b

    .line 50
    .line 51
    iget-object p0, p0, Lir0;->b:Loe;

    .line 52
    .line 53
    iget-object p0, p0, Loe;->c:Ljava/io/File;

    .line 54
    .line 55
    invoke-virtual {p0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 56
    .line 57
    .line 58
    move-result-object v6

    .line 59
    const/4 v7, 0x0

    .line 60
    if-nez v6, :cond_1

    .line 61
    .line 62
    move v6, v7

    .line 63
    goto :goto_1

    .line 64
    :cond_1
    invoke-virtual {v6}, Ljava/io/File;->exists()Z

    .line 65
    .line 66
    .line 67
    move-result v8

    .line 68
    if-eqz v8, :cond_2

    .line 69
    .line 70
    invoke-virtual {v6}, Ljava/io/File;->isDirectory()Z

    .line 71
    .line 72
    .line 73
    move-result v6

    .line 74
    goto :goto_1

    .line 75
    :cond_2
    invoke-virtual {v6}, Ljava/io/File;->mkdirs()Z

    .line 76
    .line 77
    .line 78
    move-result v6

    .line 79
    :goto_1
    if-nez v6, :cond_3

    .line 80
    .line 81
    new-instance v6, Ljava/lang/StringBuilder;

    .line 82
    .line 83
    const-string v8, "Failed to create folder for "

    .line 84
    .line 85
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v8

    .line 92
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v6

    .line 99
    invoke-static {v3, v6}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    :cond_3
    new-instance v6, Ljava/lang/StringBuilder;

    .line 103
    .line 104
    const-string v8, "Muxer.setOutput by path = "

    .line 105
    .line 106
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v6

    .line 120
    invoke-static {v3, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    iget-byte v6, v4, Lcc;->W:B

    .line 128
    .line 129
    const-string v8, "Muxer is not idle. Current state: "

    .line 130
    .line 131
    const-string v9, "Unsupported format: "

    .line 132
    .line 133
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 134
    .line 135
    .line 136
    packed-switch v6, :pswitch_data_0

    .line 137
    .line 138
    .line 139
    iget-object v0, v4, Lcc;->Z:Ljava/lang/Object;

    .line 140
    .line 141
    check-cast v0, Lsp1;

    .line 142
    .line 143
    if-ne v0, v1, :cond_8

    .line 144
    .line 145
    new-instance v0, Landroid/media/MediaMuxer;

    .line 146
    .line 147
    if-eqz p1, :cond_6

    .line 148
    .line 149
    const/4 v1, 0x1

    .line 150
    if-eq p1, v1, :cond_5

    .line 151
    .line 152
    if-ne p1, v2, :cond_4

    .line 153
    .line 154
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 155
    .line 156
    const/16 v1, 0x1a

    .line 157
    .line 158
    if-ge p1, v1, :cond_7

    .line 159
    .line 160
    goto :goto_2

    .line 161
    :cond_4
    invoke-static {p1, v9}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object p1

    .line 165
    invoke-static {p1}, Lkk;->h(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    goto :goto_4

    .line 169
    :cond_5
    move v2, v1

    .line 170
    goto :goto_3

    .line 171
    :cond_6
    :goto_2
    move v2, v7

    .line 172
    :cond_7
    :goto_3
    invoke-direct {v0, v3, v2}, Landroid/media/MediaMuxer;-><init>(Ljava/lang/String;I)V

    .line 173
    .line 174
    .line 175
    iput-object v0, v4, Lcc;->Y:Ljava/lang/Object;

    .line 176
    .line 177
    sget-object p1, Lsp1;->X:Lsp1;

    .line 178
    .line 179
    iput-object p1, v4, Lcc;->Z:Ljava/lang/Object;

    .line 180
    .line 181
    goto :goto_4

    .line 182
    :cond_8
    invoke-static {v0, v8}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 183
    .line 184
    .line 185
    goto :goto_4

    .line 186
    :pswitch_0
    iget-object v1, v4, Lcc;->Z:Ljava/lang/Object;

    .line 187
    .line 188
    check-cast v1, Lop1;

    .line 189
    .line 190
    if-ne v1, v0, :cond_a

    .line 191
    .line 192
    new-instance v0, Lk50;

    .line 193
    .line 194
    if-eqz p1, :cond_9

    .line 195
    .line 196
    if-eq p1, v2, :cond_9

    .line 197
    .line 198
    invoke-static {p1, v9}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object p1

    .line 202
    invoke-static {p1}, Lkk;->h(Ljava/lang/String;)V

    .line 203
    .line 204
    .line 205
    goto :goto_4

    .line 206
    :cond_9
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 207
    .line 208
    .line 209
    iput-object v5, v0, Lk50;->c:Ljava/lang/Object;

    .line 210
    .line 211
    new-instance p1, Ljava/io/FileOutputStream;

    .line 212
    .line 213
    invoke-direct {p1, v3}, Ljava/io/FileOutputStream;-><init>(Ljava/lang/String;)V

    .line 214
    .line 215
    .line 216
    new-instance v1, Ljr0;

    .line 217
    .line 218
    invoke-direct {v1, p1}, Ljr0;-><init>(Ljava/io/FileOutputStream;)V

    .line 219
    .line 220
    .line 221
    new-instance p1, Lkt1;

    .line 222
    .line 223
    invoke-direct {p1, v1}, Lkt1;-><init>(Ljr0;)V

    .line 224
    .line 225
    .line 226
    iput-object p1, v0, Lk50;->d:Ljava/lang/Object;

    .line 227
    .line 228
    iput-object v0, v4, Lcc;->Y:Ljava/lang/Object;

    .line 229
    .line 230
    sget-object p1, Lop1;->X:Lop1;

    .line 231
    .line 232
    iput-object p1, v4, Lcc;->Z:Ljava/lang/Object;

    .line 233
    .line 234
    goto :goto_4

    .line 235
    :cond_a
    invoke-static {v1, v8}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 236
    .line 237
    .line 238
    :goto_4
    invoke-static {p0}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    iget-object p1, p2, Lwb2;->b:Ljava/lang/Object;

    .line 243
    .line 244
    check-cast p1, Ldc2;

    .line 245
    .line 246
    iput-object p0, p1, Ldc2;->N:Landroid/net/Uri;

    .line 247
    .line 248
    return-object v4

    .line 249
    :cond_b
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 250
    .line 251
    .line 252
    move-result-object p0

    .line 253
    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object p0

    .line 257
    const-string p1, "Invalid output options type: "

    .line 258
    .line 259
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object p0

    .line 263
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 264
    .line 265
    .line 266
    return-object v5

    .line 267
    :pswitch_data_0
    .packed-switch 0x5
        :pswitch_0
    .end packed-switch
.end method
