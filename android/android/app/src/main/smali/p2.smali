.class public final synthetic Lp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lp2;->W:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-byte p0, p0, Lp2;->W:B

    .line 2
    .line 3
    const-string v0, "CXCP"

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    sget-object v2, Ln13;->a:Ln13;

    .line 7
    .line 8
    packed-switch p0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 12
    .line 13
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->d(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :pswitch_0
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 19
    .line 20
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->b(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 26
    .line 27
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->e(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_2
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 33
    .line 34
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->a(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0

    .line 39
    :pswitch_3
    check-cast p1, Ljava/lang/Byte;

    .line 40
    .line 41
    invoke-virtual {p1}, Ljava/lang/Byte;->byteValue()B

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->b(B)Ljava/lang/CharSequence;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    :pswitch_4
    check-cast p1, Ljava/util/Map$Entry;

    .line 51
    .line 52
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->a(Ljava/util/Map$Entry;)Ljava/lang/CharSequence;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0

    .line 57
    :pswitch_5
    check-cast p1, Ljava/lang/Throwable;

    .line 58
    .line 59
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    const-string p0, "HybridTapToFocusGestureControllerSpec"

    .line 63
    .line 64
    const-string v0, "Failed to focus!"

    .line 65
    .line 66
    invoke-static {p0, v0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 67
    .line 68
    .line 69
    return-object v2

    .line 70
    :pswitch_6
    check-cast p1, Lk23;

    .line 71
    .line 72
    invoke-virtual {p1}, Lk23;->i()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0

    .line 77
    :pswitch_7
    check-cast p1, Lu40;

    .line 78
    .line 79
    iget-object p0, p1, Lu40;->c:Ltk2;

    .line 80
    .line 81
    iget-object p0, p0, Ltk2;->X:Ljava/lang/Object;

    .line 82
    .line 83
    move-object v0, p0

    .line 84
    check-cast v0, Ljava/util/ArrayList;

    .line 85
    .line 86
    new-instance v4, Lp2;

    .line 87
    .line 88
    const/16 p0, 0x16

    .line 89
    .line 90
    invoke-direct {v4, p0}, Lp2;-><init>(B)V

    .line 91
    .line 92
    .line 93
    const/16 v5, 0x1f

    .line 94
    .line 95
    const/4 v1, 0x0

    .line 96
    const/4 v2, 0x0

    .line 97
    const/4 v3, 0x0

    .line 98
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    return-object p0

    .line 103
    :pswitch_8
    check-cast p1, Lcom/swmansion/gesturehandler/core/GestureHandler;

    .line 104
    .line 105
    invoke-static {p1}, Lcom/swmansion/gesturehandler/core/GestureHandlerOrchestrator;->c(Lcom/swmansion/gesturehandler/core/GestureHandler;)Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    return-object p0

    .line 114
    :pswitch_9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 115
    .line 116
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->a(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)Z

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    return-object p0

    .line 125
    :pswitch_a
    return-object p1

    .line 126
    :pswitch_b
    check-cast p1, Ljava/lang/Throwable;

    .line 127
    .line 128
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 129
    .line 130
    .line 131
    move-result p0

    .line 132
    if-eqz p0, :cond_0

    .line 133
    .line 134
    const-string p0, "setExternalFlashAeModeAsync: state3AControl.updateSignal completed"

    .line 135
    .line 136
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 137
    .line 138
    .line 139
    :cond_0
    return-object v2

    .line 140
    :pswitch_c
    check-cast p1, Ljava/lang/Throwable;

    .line 141
    .line 142
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 143
    .line 144
    .line 145
    move-result p0

    .line 146
    if-eqz p0, :cond_1

    .line 147
    .line 148
    const-string p0, "setTorchIfRequired: torch control completed"

    .line 149
    .line 150
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 151
    .line 152
    .line 153
    :cond_1
    return-object v2

    .line 154
    :pswitch_d
    check-cast p1, Ljava/io/File;

    .line 155
    .line 156
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    invoke-virtual {p1}, Ljava/io/File;->getCanonicalFile()Ljava/io/File;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 168
    .line 169
    .line 170
    new-instance p1, Lan2;

    .line 171
    .line 172
    invoke-direct {p1, p0}, Lan2;-><init>(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    return-object p1

    .line 176
    :pswitch_e
    check-cast p1, Lsy0;

    .line 177
    .line 178
    invoke-static {p1}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->a(Lsy0;)Ln13;

    .line 179
    .line 180
    .line 181
    move-result-object p0

    .line 182
    return-object p0

    .line 183
    :pswitch_f
    check-cast p1, Ljava/lang/RuntimeException;

    .line 184
    .line 185
    invoke-static {p1}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->c(Ljava/lang/RuntimeException;)Ln13;

    .line 186
    .line 187
    .line 188
    move-result-object p0

    .line 189
    return-object p0

    .line 190
    :pswitch_10
    check-cast p1, Ljava/lang/Exception;

    .line 191
    .line 192
    invoke-static {p1}, Lcom/facebook/react/defaults/DefaultReactHostDelegate;->a(Ljava/lang/Exception;)Ln13;

    .line 193
    .line 194
    .line 195
    move-result-object p0

    .line 196
    return-object p0

    .line 197
    :pswitch_11
    check-cast p1, Ljava/lang/Exception;

    .line 198
    .line 199
    invoke-static {p1}, Lcom/facebook/react/defaults/DefaultReactHost;->a(Ljava/lang/Exception;)Ln13;

    .line 200
    .line 201
    .line 202
    move-result-object p0

    .line 203
    return-object p0

    .line 204
    :pswitch_12
    instance-of p0, p1, [Ljava/lang/Object;

    .line 205
    .line 206
    if-eqz p0, :cond_2

    .line 207
    .line 208
    check-cast p1, [Ljava/lang/Object;

    .line 209
    .line 210
    new-instance p0, Lp2;

    .line 211
    .line 212
    const/16 v0, 0xa

    .line 213
    .line 214
    invoke-direct {p0, v0}, Lp2;-><init>(B)V

    .line 215
    .line 216
    .line 217
    const/16 v0, 0x19

    .line 218
    .line 219
    invoke-static {p1, v1, p0, v0}, Lbb;->x([Ljava/lang/Object;Ljava/lang/String;Lp2;I)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p0

    .line 223
    goto :goto_0

    .line 224
    :cond_2
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object p0

    .line 228
    :goto_0
    return-object p0

    .line 229
    :pswitch_13
    check-cast p1, Le70;

    .line 230
    .line 231
    instance-of p0, p1, Li70;

    .line 232
    .line 233
    if-eqz p0, :cond_3

    .line 234
    .line 235
    move-object v1, p1

    .line 236
    check-cast v1, Li70;

    .line 237
    .line 238
    :cond_3
    return-object v1

    .line 239
    :pswitch_14
    check-cast p1, Lsx0;

    .line 240
    .line 241
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 242
    .line 243
    .line 244
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 245
    .line 246
    return-object p0

    .line 247
    :pswitch_15
    invoke-static {p1}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    .line 248
    .line 249
    .line 250
    move-result-object p0

    .line 251
    throw p0

    .line 252
    :pswitch_16
    check-cast p1, Laf2;

    .line 253
    .line 254
    return-object v1

    .line 255
    :pswitch_17
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 256
    .line 257
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->a(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 258
    .line 259
    .line 260
    move-result p0

    .line 261
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 262
    .line 263
    .line 264
    move-result-object p0

    .line 265
    return-object p0

    .line 266
    :pswitch_18
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 267
    .line 268
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->b(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 269
    .line 270
    .line 271
    move-result p0

    .line 272
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 273
    .line 274
    .line 275
    move-result-object p0

    .line 276
    return-object p0

    .line 277
    :pswitch_19
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 278
    .line 279
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->c(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 280
    .line 281
    .line 282
    move-result p0

    .line 283
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 284
    .line 285
    .line 286
    move-result-object p0

    .line 287
    return-object p0

    .line 288
    :pswitch_1a
    check-cast p1, Ljava/lang/StackTraceElement;

    .line 289
    .line 290
    invoke-static {p1}, Lcom/dsh/mobile/ActionTraceMainSamplerKt;->a(Ljava/lang/StackTraceElement;)Ljava/lang/CharSequence;

    .line 291
    .line 292
    .line 293
    move-result-object p0

    .line 294
    return-object p0

    .line 295
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_15
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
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
