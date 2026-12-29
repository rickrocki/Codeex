.class public final Loy;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:B

.field public final synthetic X:Ljava/util/List;

.field public final synthetic Y:Z

.field public final synthetic Z:Luy;

.field public final synthetic a0:Z

.field public final synthetic b0:Z

.field public final synthetic c0:I

.field public final synthetic d0:Z

.field public e0:Ljava/lang/AutoCloseable;


# direct methods
.method public constructor <init>(Ljava/util/List;Lq60;ZLuy;ZZIZ)V
    .locals 0

    .line 1
    iput-object p1, p0, Loy;->X:Ljava/util/List;

    .line 2
    .line 3
    iput-boolean p3, p0, Loy;->Y:Z

    .line 4
    .line 5
    iput-object p4, p0, Loy;->Z:Luy;

    .line 6
    .line 7
    iput-boolean p5, p0, Loy;->a0:Z

    .line 8
    .line 9
    iput-boolean p6, p0, Loy;->b0:Z

    .line 10
    .line 11
    iput p7, p0, Loy;->c0:I

    .line 12
    .line 13
    iput-boolean p8, p0, Loy;->d0:Z

    .line 14
    .line 15
    const/4 p1, 0x2

    .line 16
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 9

    .line 1
    new-instance v0, Loy;

    .line 2
    .line 3
    iget v7, p0, Loy;->c0:I

    .line 4
    .line 5
    iget-boolean v8, p0, Loy;->d0:Z

    .line 6
    .line 7
    iget-object v1, p0, Loy;->X:Ljava/util/List;

    .line 8
    .line 9
    iget-boolean v3, p0, Loy;->Y:Z

    .line 10
    .line 11
    iget-object v4, p0, Loy;->Z:Luy;

    .line 12
    .line 13
    iget-boolean v5, p0, Loy;->a0:Z

    .line 14
    .line 15
    iget-boolean v6, p0, Loy;->b0:Z

    .line 16
    .line 17
    move-object v2, p2

    .line 18
    invoke-direct/range {v0 .. v8}, Loy;-><init>(Ljava/util/List;Lq60;ZLuy;ZZIZ)V

    .line 19
    .line 20
    .line 21
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Loy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Loy;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Loy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-byte v0, p0, Loy;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget v2, p0, Loy;->c0:I

    .line 5
    .line 6
    const/4 v3, 0x5

    .line 7
    const/4 v4, 0x4

    .line 8
    const/4 v5, 0x3

    .line 9
    const/4 v6, 0x2

    .line 10
    const/4 v7, 0x1

    .line 11
    iget-object v8, p0, Loy;->Z:Luy;

    .line 12
    .line 13
    const-string v9, "CXCP"

    .line 14
    .line 15
    const/4 v10, 0x0

    .line 16
    sget-object v11, Lq70;->W:Lq70;

    .line 17
    .line 18
    if-eqz v0, :cond_5

    .line 19
    .line 20
    if-eq v0, v7, :cond_4

    .line 21
    .line 22
    if-eq v0, v6, :cond_3

    .line 23
    .line 24
    if-eq v0, v5, :cond_2

    .line 25
    .line 26
    if-eq v0, v4, :cond_1

    .line 27
    .line 28
    if-ne v0, v3, :cond_0

    .line 29
    .line 30
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    goto/16 :goto_5

    .line 34
    .line 35
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 36
    .line 37
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    return-object v10

    .line 41
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto/16 :goto_3

    .line 45
    .line 46
    :cond_2
    iget-object v0, p0, Loy;->e0:Ljava/lang/AutoCloseable;

    .line 47
    .line 48
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    .line 51
    goto/16 :goto_2

    .line 52
    .line 53
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 65
    .line 66
    .line 67
    move-result p1

    .line 68
    if-eqz p1, :cond_6

    .line 69
    .line 70
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal"

    .line 71
    .line 72
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 73
    .line 74
    .line 75
    :cond_6
    iput-byte v7, p0, Loy;->W:B

    .line 76
    .line 77
    iget-object p1, p0, Loy;->X:Ljava/util/List;

    .line 78
    .line 79
    invoke-static {p1, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    if-eq p1, v11, :cond_10

    .line 84
    .line 85
    :goto_0
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 86
    .line 87
    .line 88
    move-result p1

    .line 89
    if-eqz p1, :cond_7

    .line 90
    .line 91
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal done"

    .line 92
    .line 93
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 94
    .line 95
    .line 96
    :cond_7
    iget-boolean p1, p0, Loy;->Y:Z

    .line 97
    .line 98
    if-eqz p1, :cond_9

    .line 99
    .line 100
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 101
    .line 102
    .line 103
    move-result p1

    .line 104
    if-eqz p1, :cond_8

    .line 105
    .line 106
    const-string p1, "CapturePipeline#torchApplyCapture: Unsetting torch"

    .line 107
    .line 108
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 109
    .line 110
    .line 111
    :cond_8
    iget-object p1, v8, Luy;->c:Lly2;

    .line 112
    .line 113
    const/4 v0, 0x6

    .line 114
    invoke-static {p1, v1, v0}, Lly2;->d(Lly2;II)Lp30;

    .line 115
    .line 116
    .line 117
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 118
    .line 119
    .line 120
    move-result p1

    .line 121
    if-eqz p1, :cond_9

    .line 122
    .line 123
    const-string p1, "CapturePipeline#torchApplyCapture: Unsetting torch done"

    .line 124
    .line 125
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 126
    .line 127
    .line 128
    :cond_9
    iget-boolean p1, p0, Loy;->a0:Z

    .line 129
    .line 130
    if-eqz p1, :cond_c

    .line 131
    .line 132
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 133
    .line 134
    .line 135
    move-result p1

    .line 136
    if-eqz p1, :cond_a

    .line 137
    .line 138
    const-string p1, "CapturePipeline#torchApplyCapture: Unlocking 3A for capture"

    .line 139
    .line 140
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 141
    .line 142
    .line 143
    :cond_a
    iget-object p1, v8, Luy;->j:Lo23;

    .line 144
    .line 145
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 146
    .line 147
    .line 148
    move-result-object p1

    .line 149
    iput-byte v6, p0, Loy;->W:B

    .line 150
    .line 151
    invoke-virtual {p1, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p1

    .line 155
    if-eq p1, v11, :cond_10

    .line 156
    .line 157
    :goto_1
    move-object v0, p1

    .line 158
    check-cast v0, Ljava/lang/AutoCloseable;

    .line 159
    .line 160
    :try_start_1
    move-object p1, v0

    .line 161
    check-cast p1, Lus;

    .line 162
    .line 163
    if-nez v2, :cond_b

    .line 164
    .line 165
    move v1, v7

    .line 166
    :cond_b
    iput-object v0, p0, Loy;->e0:Ljava/lang/AutoCloseable;

    .line 167
    .line 168
    iput-byte v5, p0, Loy;->W:B

    .line 169
    .line 170
    invoke-virtual {p1, v1}, Lus;->v(Z)Lp30;

    .line 171
    .line 172
    .line 173
    move-result-object p1

    .line 174
    if-eq p1, v11, :cond_10

    .line 175
    .line 176
    :goto_2
    check-cast p1, Lad0;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 177
    .line 178
    invoke-static {v0, v10}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 179
    .line 180
    .line 181
    goto :goto_4

    .line 182
    :catchall_0
    move-exception p0

    .line 183
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 184
    :catchall_1
    move-exception p1

    .line 185
    invoke-static {v0, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 186
    .line 187
    .line 188
    throw p1

    .line 189
    :cond_c
    iget-boolean p1, p0, Loy;->b0:Z

    .line 190
    .line 191
    if-eqz p1, :cond_e

    .line 192
    .line 193
    if-nez v2, :cond_e

    .line 194
    .line 195
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 196
    .line 197
    .line 198
    move-result p1

    .line 199
    if-eqz p1, :cond_d

    .line 200
    .line 201
    const-string p1, "CapturePipeline#torchApplyCapture: Unlocking 3A"

    .line 202
    .line 203
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 204
    .line 205
    .line 206
    :cond_d
    iput-byte v4, p0, Loy;->W:B

    .line 207
    .line 208
    const-wide/32 v0, 0x3b9aca00

    .line 209
    .line 210
    .line 211
    invoke-virtual {v8, v0, v1, p0}, Luy;->q(JLs60;)Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object p1

    .line 215
    if-eq p1, v11, :cond_10

    .line 216
    .line 217
    :goto_3
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 218
    .line 219
    .line 220
    move-result p1

    .line 221
    if-eqz p1, :cond_e

    .line 222
    .line 223
    const-string p1, "CapturePipeline#torchApplyCapture: Unlocking 3A done"

    .line 224
    .line 225
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 226
    .line 227
    .line 228
    :cond_e
    :goto_4
    iget-boolean p1, p0, Loy;->d0:Z

    .line 229
    .line 230
    if-eqz p1, :cond_12

    .line 231
    .line 232
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 233
    .line 234
    .line 235
    move-result p1

    .line 236
    if-eqz p1, :cond_f

    .line 237
    .line 238
    const-string p1, "CapturePipeline#torchApplyCapture: Restoring LLB after flash"

    .line 239
    .line 240
    invoke-static {v9, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 241
    .line 242
    .line 243
    :cond_f
    iget-object p1, v8, Luy;->k:Llo1;

    .line 244
    .line 245
    if-eqz p1, :cond_11

    .line 246
    .line 247
    invoke-virtual {p1}, Llo1;->e()Lp30;

    .line 248
    .line 249
    .line 250
    move-result-object p1

    .line 251
    iput-object v10, p0, Loy;->e0:Ljava/lang/AutoCloseable;

    .line 252
    .line 253
    iput-byte v3, p0, Loy;->W:B

    .line 254
    .line 255
    invoke-virtual {p1, p0}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object p0

    .line 259
    if-ne p0, v11, :cond_11

    .line 260
    .line 261
    :cond_10
    return-object v11

    .line 262
    :cond_11
    :goto_5
    invoke-static {v9}, Lzi3;->f(Ljava/lang/String;)Z

    .line 263
    .line 264
    .line 265
    move-result p0

    .line 266
    if-eqz p0, :cond_12

    .line 267
    .line 268
    const-string p0, "CapturePipeline#torchApplyCapture: Restoring LLB after flash done"

    .line 269
    .line 270
    invoke-static {v9, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 271
    .line 272
    .line 273
    :cond_12
    sget-object p0, Ln13;->a:Ln13;

    .line 274
    .line 275
    return-object p0
.end method
