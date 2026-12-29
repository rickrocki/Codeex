.class public final synthetic Ls61;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ls61;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ls61;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Ls61;->X:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Ls61;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Ls61;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Ls61;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Ls61;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p0, p0, Ls61;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    check-cast p0, Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 15
    .line 16
    check-cast v3, Ljava/lang/String;

    .line 17
    .line 18
    check-cast v2, Ljava/lang/String;

    .line 19
    .line 20
    invoke-static {p0, v3, v2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->m(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/VoiceOnDeviceModule;

    .line 26
    .line 27
    check-cast v3, Lcom/dsh/mobile/VadSession;

    .line 28
    .line 29
    check-cast v2, [F

    .line 30
    .line 31
    invoke-static {p0, v3, v2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->l(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VadSession;[F)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :pswitch_1
    check-cast p0, Lok2;

    .line 37
    .line 38
    move-object v4, v3

    .line 39
    check-cast v4, Los;

    .line 40
    .line 41
    move-object v8, v2

    .line 42
    check-cast v8, Lp21;

    .line 43
    .line 44
    iget-object v0, p0, Lok2;->d:Lxt2;

    .line 45
    .line 46
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    check-cast v0, Lkk2;

    .line 51
    .line 52
    invoke-virtual {v0}, Lkk2;->c()Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    const/4 v1, 0x0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    invoke-virtual {p0}, Lok2;->a()Llk2;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    move-object v6, v0

    .line 64
    goto :goto_0

    .line 65
    :cond_0
    move-object v6, v1

    .line 66
    :goto_0
    if-eqz v6, :cond_1

    .line 67
    .line 68
    iget v0, v6, Llk2;->h:I

    .line 69
    .line 70
    new-instance v2, Lyp;

    .line 71
    .line 72
    iget-object v2, v6, Llk2;->g:Lix;

    .line 73
    .line 74
    iget-object v2, v2, Lix;->b:Li02;

    .line 75
    .line 76
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object v3

    .line 80
    sget-object v5, Lyp;->t0:Lce;

    .line 81
    .line 82
    invoke-virtual {v2, v5, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v2

    .line 86
    check-cast v2, Ljava/lang/Integer;

    .line 87
    .line 88
    if-nez v2, :cond_2

    .line 89
    .line 90
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    goto :goto_1

    .line 95
    :cond_1
    move-object v2, v1

    .line 96
    :cond_2
    :goto_1
    const/4 v0, 0x0

    .line 97
    if-eqz v6, :cond_5

    .line 98
    .line 99
    const/4 v3, 0x1

    .line 100
    if-eqz v2, :cond_4

    .line 101
    .line 102
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 103
    .line 104
    .line 105
    move-result v5

    .line 106
    if-ne v5, v3, :cond_3

    .line 107
    .line 108
    move v5, v3

    .line 109
    goto :goto_2

    .line 110
    :cond_3
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 111
    .line 112
    .line 113
    move-result v5

    .line 114
    if-eqz v5, :cond_5

    .line 115
    .line 116
    :cond_4
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 120
    .line 121
    .line 122
    move-result v0

    .line 123
    if-eqz v0, :cond_6

    .line 124
    .line 125
    if-eq v0, v3, :cond_6

    .line 126
    .line 127
    :cond_5
    move v5, v0

    .line 128
    :goto_2
    iget-object p0, p0, Lok2;->c:Lxt2;

    .line 129
    .line 130
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    move-object v9, p0

    .line 135
    check-cast v9, Ljava/util/Map;

    .line 136
    .line 137
    const/4 v7, 0x0

    .line 138
    invoke-virtual/range {v4 .. v9}, Los;->a(ILlk2;ZLp21;Ljava/util/Map;)Lx11;

    .line 139
    .line 140
    .line 141
    move-result-object v1

    .line 142
    goto :goto_3

    .line 143
    :cond_6
    new-instance p0, Ljava/lang/StringBuilder;

    .line 144
    .line 145
    const-string v2, "Custom operating mode "

    .line 146
    .line 147
    invoke-direct {p0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    const-string v0, " conflicts with standard modes"

    .line 154
    .line 155
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    const-string v0, "CXCP"

    .line 163
    .line 164
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 165
    .line 166
    .line 167
    const-string p0, "kotlin.Unit"

    .line 168
    .line 169
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    :goto_3
    return-object v1

    .line 173
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 174
    .line 175
    check-cast v3, Ljava/lang/String;

    .line 176
    .line 177
    check-cast v2, Ljava/lang/String;

    .line 178
    .line 179
    invoke-static {p0, v3, v2}, Lcom/dsh/mobile/UploadJob;->b(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    return-object p0

    .line 184
    :pswitch_3
    check-cast p0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 185
    .line 186
    check-cast v3, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 187
    .line 188
    check-cast v2, Landroid/content/Context;

    .line 189
    .line 190
    invoke-static {p0, v3, v2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->a(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;)Landroid/text/SpannableStringBuilder;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    return-object p0

    .line 195
    :pswitch_4
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 196
    .line 197
    check-cast v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 198
    .line 199
    check-cast v2, Lsy0;

    .line 200
    .line 201
    invoke-static {p0, v3, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->a(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lsy0;)Ln13;

    .line 202
    .line 203
    .line 204
    move-result-object p0

    .line 205
    return-object p0

    .line 206
    :pswitch_5
    check-cast p0, Lv81;

    .line 207
    .line 208
    check-cast v3, Lac1;

    .line 209
    .line 210
    check-cast v2, Lcom/margelo/nitro/camera/MirrorMode;

    .line 211
    .line 212
    iput-object v3, p0, Lv81;->Z:Lac1;

    .line 213
    .line 214
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 215
    .line 216
    .line 217
    iput-object v2, p0, Lv81;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 218
    .line 219
    return-object v1

    .line 220
    :pswitch_6
    check-cast p0, La71;

    .line 221
    .line 222
    check-cast v3, Ljb1;

    .line 223
    .line 224
    check-cast v2, Lcom/margelo/nitro/camera/MirrorMode;

    .line 225
    .line 226
    iput-object v3, p0, La71;->c0:Ljb1;

    .line 227
    .line 228
    iget-object v0, p0, La71;->d0:Lkotlin/jvm/functions/Function1;

    .line 229
    .line 230
    if-eqz v0, :cond_7

    .line 231
    .line 232
    iget-object v4, p0, La71;->X:Lcb1;

    .line 233
    .line 234
    new-instance v5, Lql;

    .line 235
    .line 236
    const/4 v6, 0x7

    .line 237
    invoke-direct {v5, p0, v0, v6}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 238
    .line 239
    .line 240
    invoke-virtual {v3, v4, v5}, Ljb1;->N(Ljava/util/concurrent/Executor;Leb1;)V

    .line 241
    .line 242
    .line 243
    goto :goto_4

    .line 244
    :cond_7
    invoke-virtual {v3}, Ljb1;->J()V

    .line 245
    .line 246
    .line 247
    :goto_4
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 248
    .line 249
    .line 250
    iput-object v2, p0, La71;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 251
    .line 252
    return-object v1

    .line 253
    :pswitch_7
    check-cast p0, Lt61;

    .line 254
    .line 255
    check-cast v3, Ljb1;

    .line 256
    .line 257
    check-cast v2, Lcom/margelo/nitro/camera/MirrorMode;

    .line 258
    .line 259
    iput-object v3, p0, Lt61;->c0:Ljb1;

    .line 260
    .line 261
    iget-object v0, p0, Lt61;->d0:Lkotlin/jvm/functions/Function1;

    .line 262
    .line 263
    if-eqz v0, :cond_8

    .line 264
    .line 265
    iget-object v4, p0, Lt61;->X:Lcb1;

    .line 266
    .line 267
    new-instance v5, Lql;

    .line 268
    .line 269
    const/4 v6, 0x6

    .line 270
    invoke-direct {v5, p0, v0, v6}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 271
    .line 272
    .line 273
    invoke-virtual {v3, v4, v5}, Ljb1;->N(Ljava/util/concurrent/Executor;Leb1;)V

    .line 274
    .line 275
    .line 276
    goto :goto_5

    .line 277
    :cond_8
    invoke-virtual {v3}, Ljb1;->J()V

    .line 278
    .line 279
    .line 280
    :goto_5
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 281
    .line 282
    .line 283
    iput-object v2, p0, Lt61;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 284
    .line 285
    return-object v1

    .line 286
    nop

    .line 287
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
