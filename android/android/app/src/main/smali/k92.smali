.class public final synthetic Lk92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lk92;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lk92;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lk92;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lk92;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Ljava/util/List;

    .line 9
    .line 10
    check-cast p1, Ljava/lang/Throwable;

    .line 11
    .line 12
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    check-cast p1, Lzc0;

    .line 27
    .line 28
    invoke-virtual {p1}, Lzc0;->b()V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_0
    check-cast p0, Lrs;

    .line 36
    .line 37
    check-cast p1, Ljs;

    .line 38
    .line 39
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    return-object p0

    .line 43
    :pswitch_1
    check-cast p0, Ls33;

    .line 44
    .line 45
    check-cast p1, Ljs;

    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    iget-object p0, p0, Ls33;->a:Lyt;

    .line 51
    .line 52
    iget-object v0, p0, Lyt;->c:Ljava/lang/Object;

    .line 53
    .line 54
    monitor-enter v0

    .line 55
    :try_start_0
    iget-boolean v1, p0, Lyt;->d:Z

    .line 56
    .line 57
    if-nez v1, :cond_1

    .line 58
    .line 59
    sget-object v1, Lps;->b:Lwb;

    .line 60
    .line 61
    invoke-static {}, Liw1;->x()Lps;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    invoke-virtual {p0, p1, v1}, Lyt;->c(Ljs;Lps;)Lrs;

    .line 66
    .line 67
    .line 68
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 69
    monitor-exit v0

    .line 70
    return-object p0

    .line 71
    :cond_1
    :try_start_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 72
    .line 73
    const-string p1, "Check failed."

    .line 74
    .line 75
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v0

    .line 81
    throw p0

    .line 82
    :pswitch_2
    check-cast p0, Lly2;

    .line 83
    .line 84
    check-cast p1, Ljava/lang/Throwable;

    .line 85
    .line 86
    const/4 p1, 0x0

    .line 87
    iput-object p1, p0, Lly2;->g0:Lp30;

    .line 88
    .line 89
    sget-object p0, Ln13;->a:Ln13;

    .line 90
    .line 91
    return-object p0

    .line 92
    :pswitch_3
    check-cast p0, Lorg/json/JSONObject;

    .line 93
    .line 94
    check-cast p1, Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$NotificationPreferences$Companion;->a(Lorg/json/JSONObject;Ljava/lang/String;)Li12;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    return-object p0

    .line 101
    :pswitch_4
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 102
    .line 103
    check-cast p1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 104
    .line 105
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->k(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ljava/lang/CharSequence;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    return-object p0

    .line 110
    :pswitch_5
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;

    .line 111
    .line 112
    check-cast p1, Ljava/util/List;

    .line 113
    .line 114
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->b(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Ljava/util/List;)Ln13;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    return-object p0

    .line 119
    :pswitch_6
    check-cast p0, Lbk2;

    .line 120
    .line 121
    check-cast p1, Ljava/lang/Integer;

    .line 122
    .line 123
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 124
    .line 125
    .line 126
    move-result p1

    .line 127
    new-instance v0, Ljava/lang/StringBuilder;

    .line 128
    .line 129
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 130
    .line 131
    .line 132
    iget-object v1, p0, Lbk2;->f:[Ljava/lang/String;

    .line 133
    .line 134
    aget-object v1, v1, p1

    .line 135
    .line 136
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    const-string v1, ": "

    .line 140
    .line 141
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    iget-object p0, p0, Lbk2;->g:[Lak2;

    .line 145
    .line 146
    aget-object p0, p0, p1

    .line 147
    .line 148
    invoke-interface {p0}, Lak2;->a()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    return-object p0

    .line 160
    :pswitch_7
    check-cast p0, Ltf2;

    .line 161
    .line 162
    check-cast p1, Lhy0;

    .line 163
    .line 164
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 165
    .line 166
    .line 167
    iput-object p1, p0, Ltf2;->h:Lhy0;

    .line 168
    .line 169
    sget-object p0, Ln13;->a:Ln13;

    .line 170
    .line 171
    return-object p0

    .line 172
    :pswitch_8
    check-cast p0, Ljava/util/Map;

    .line 173
    .line 174
    check-cast p1, Ln5;

    .line 175
    .line 176
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 177
    .line 178
    .line 179
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    :cond_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-eqz v0, :cond_3

    .line 192
    .line 193
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    move-result-object v0

    .line 197
    check-cast v0, Ljava/util/Map$Entry;

    .line 198
    .line 199
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v1

    .line 203
    check-cast v1, Landroid/hardware/camera2/CaptureResult$Key;

    .line 204
    .line 205
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v0

    .line 209
    check-cast v0, Ljava/util/List;

    .line 210
    .line 211
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    iget-object v2, p1, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 215
    .line 216
    invoke-virtual {v2, v1}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    move-result-object v1

    .line 220
    invoke-static {v0, v1}, Lp20;->u(Ljava/lang/Iterable;Ljava/lang/Object;)Z

    .line 221
    .line 222
    .line 223
    move-result v0

    .line 224
    if-nez v0, :cond_2

    .line 225
    .line 226
    const/4 p0, 0x0

    .line 227
    goto :goto_1

    .line 228
    :cond_3
    const/4 p0, 0x1

    .line 229
    :goto_1
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 230
    .line 231
    .line 232
    move-result-object p0

    .line 233
    return-object p0

    .line 234
    :pswitch_9
    check-cast p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 235
    .line 236
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 237
    .line 238
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->a(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Ln13;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    return-object p0

    .line 243
    :pswitch_a
    check-cast p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 244
    .line 245
    check-cast p1, Lqe2;

    .line 246
    .line 247
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->d(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)Lqe2;

    .line 248
    .line 249
    .line 250
    move-result-object p0

    .line 251
    return-object p0

    .line 252
    :pswitch_b
    check-cast p0, Lcom/facebook/react/runtime/ReactHostInspectorTarget;

    .line 253
    .line 254
    check-cast p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

    .line 255
    .line 256
    invoke-static {p0, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->S(Lcom/facebook/react/runtime/ReactHostInspectorTarget;Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;)Ln13;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    return-object p0

    .line 261
    :pswitch_c
    check-cast p0, Landroidx/activity/result/ActivityResultCallback;

    .line 262
    .line 263
    check-cast p1, Ljava/lang/RuntimeException;

    .line 264
    .line 265
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->b(Landroidx/activity/result/ActivityResultCallback;Ljava/lang/RuntimeException;)Ln13;

    .line 266
    .line 267
    .line 268
    move-result-object p0

    .line 269
    return-object p0

    .line 270
    nop

    .line 271
    :pswitch_data_0
    .packed-switch 0x0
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
