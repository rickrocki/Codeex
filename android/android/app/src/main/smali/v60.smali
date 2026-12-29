.class public final Lv60;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final f:Ljava/util/List;

.field public static final g:Ljava/util/List;

.field public static final h:Ljava/util/List;

.field public static final i:Ljava/util/List;

.field public static final j:Ljava/util/List;

.field public static final k:Ljava/util/List;

.field public static final l:Ljava/util/List;

.field public static final m:Ljava/util/List;

.field public static final n:Ljava/util/Map;

.field public static final o:Ljava/util/Map;

.field public static final p:Ljava/util/Map;

.field public static final q:Ljava/util/Map;

.field public static final r:Lp30;

.field public static final s:Ljava/util/List;

.field public static final t:Ljava/util/List;

.field public static final u:Ljava/util/List;

.field public static final v:Ljava/util/Map;

.field public static final w:Ljava/util/Map;

.field public static final x:Lk92;

.field public static final y:Lp30;


# instance fields
.field public final a:Lf21;

.field public final b:Lot;

.field public final c:Ln21;

.field public final d:Lpm1;

.field public e:Lp30;


# direct methods
.method static constructor <clinit>()V
    .locals 11

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    const/4 v1, 0x4

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    const/4 v3, 0x3

    .line 12
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    filled-new-array {v0, v2, v3}, [Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v4

    .line 20
    invoke-static {v4}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    sput-object v4, Lv60;->f:Ljava/util/List;

    .line 25
    .line 26
    filled-new-array {v0, v3}, [Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    invoke-static {v4}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    sput-object v4, Lv60;->g:Ljava/util/List;

    .line 35
    .line 36
    const/4 v4, 0x6

    .line 37
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object v5

    .line 41
    const/4 v6, 0x5

    .line 42
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    filled-new-array {v0, v5, v2, v6}, [Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object v7

    .line 50
    invoke-static {v7}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 51
    .line 52
    .line 53
    move-result-object v7

    .line 54
    sput-object v7, Lv60;->h:Ljava/util/List;

    .line 55
    .line 56
    invoke-static {v3}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object v7

    .line 60
    sput-object v7, Lv60;->i:Ljava/util/List;

    .line 61
    .line 62
    invoke-static {v3}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 63
    .line 64
    .line 65
    move-result-object v7

    .line 66
    sput-object v7, Lv60;->j:Ljava/util/List;

    .line 67
    .line 68
    filled-new-array {v2, v6}, [Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object v6

    .line 72
    invoke-static {v6}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 73
    .line 74
    .line 75
    move-result-object v6

    .line 76
    sput-object v6, Lv60;->k:Ljava/util/List;

    .line 77
    .line 78
    filled-new-array {v0, v2, v3}, [Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v6

    .line 82
    invoke-static {v6}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 83
    .line 84
    .line 85
    move-result-object v6

    .line 86
    sput-object v6, Lv60;->l:Ljava/util/List;

    .line 87
    .line 88
    filled-new-array {v0, v3}, [Ljava/lang/Integer;

    .line 89
    .line 90
    .line 91
    move-result-object v6

    .line 92
    invoke-static {v6}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 93
    .line 94
    .line 95
    move-result-object v6

    .line 96
    sput-object v6, Lv60;->m:Ljava/util/List;

    .line 97
    .line 98
    sget-object v6, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AF_TRIGGER:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 99
    .line 100
    const/4 v7, 0x1

    .line 101
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 102
    .line 103
    .line 104
    move-result-object v7

    .line 105
    invoke-static {v6, v7}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 106
    .line 107
    .line 108
    move-result-object v8

    .line 109
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    sput-object v8, Lv60;->n:Ljava/util/Map;

    .line 113
    .line 114
    invoke-static {v6, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 115
    .line 116
    .line 117
    move-result-object v8

    .line 118
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    sput-object v8, Lv60;->o:Ljava/util/Map;

    .line 122
    .line 123
    sget-object v8, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_PRECAPTURE_TRIGGER:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 124
    .line 125
    invoke-static {v8, v7}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 126
    .line 127
    .line 128
    move-result-object v9

    .line 129
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 130
    .line 131
    .line 132
    sput-object v9, Lv60;->p:Ljava/util/Map;

    .line 133
    .line 134
    new-instance v9, Li12;

    .line 135
    .line 136
    invoke-direct {v9, v6, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 137
    .line 138
    .line 139
    new-instance v10, Li12;

    .line 140
    .line 141
    invoke-direct {v10, v8, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    filled-new-array {v9, v10}, [Li12;

    .line 145
    .line 146
    .line 147
    move-result-object v9

    .line 148
    invoke-static {v9}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 149
    .line 150
    .line 151
    move-result-object v9

    .line 152
    sput-object v9, Lv60;->q:Ljava/util/Map;

    .line 153
    .line 154
    new-instance v9, Laf2;

    .line 155
    .line 156
    const/4 v10, 0x0

    .line 157
    invoke-direct {v9, v1, v10, v4}, Laf2;-><init>(ILad0;I)V

    .line 158
    .line 159
    .line 160
    invoke-static {v9}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 161
    .line 162
    .line 163
    move-result-object v4

    .line 164
    sput-object v4, Lv60;->r:Lp30;

    .line 165
    .line 166
    const/4 v4, 0x0

    .line 167
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 168
    .line 169
    .line 170
    move-result-object v9

    .line 171
    filled-new-array {v9, v7, v0, v2}, [Ljava/lang/Integer;

    .line 172
    .line 173
    .line 174
    move-result-object v2

    .line 175
    invoke-static {v2}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 176
    .line 177
    .line 178
    move-result-object v2

    .line 179
    sput-object v2, Lv60;->s:Ljava/util/List;

    .line 180
    .line 181
    filled-new-array {v9, v3, v7, v0, v5}, [Ljava/lang/Integer;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-static {v2}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 186
    .line 187
    .line 188
    move-result-object v2

    .line 189
    sput-object v2, Lv60;->t:Ljava/util/List;

    .line 190
    .line 191
    filled-new-array {v9, v7, v0}, [Ljava/lang/Integer;

    .line 192
    .line 193
    .line 194
    move-result-object v3

    .line 195
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 196
    .line 197
    .line 198
    move-result-object v3

    .line 199
    sput-object v3, Lv60;->u:Ljava/util/List;

    .line 200
    .line 201
    sget-object v3, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_LOCK:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 202
    .line 203
    sget-object v5, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 204
    .line 205
    invoke-static {v3, v5}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 206
    .line 207
    .line 208
    move-result-object v7

    .line 209
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 210
    .line 211
    .line 212
    new-instance v7, Li12;

    .line 213
    .line 214
    invoke-direct {v7, v6, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 215
    .line 216
    .line 217
    new-instance v9, Li12;

    .line 218
    .line 219
    invoke-direct {v9, v3, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 220
    .line 221
    .line 222
    filled-new-array {v7, v9}, [Li12;

    .line 223
    .line 224
    .line 225
    move-result-object v5

    .line 226
    invoke-static {v5}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 227
    .line 228
    .line 229
    sget-object v5, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 230
    .line 231
    invoke-static {v3, v5}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 232
    .line 233
    .line 234
    move-result-object v3

    .line 235
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 236
    .line 237
    .line 238
    invoke-static {v8, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 239
    .line 240
    .line 241
    move-result-object v3

    .line 242
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 243
    .line 244
    .line 245
    sput-object v3, Lv60;->v:Ljava/util/Map;

    .line 246
    .line 247
    new-instance v3, Li12;

    .line 248
    .line 249
    invoke-direct {v3, v6, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 250
    .line 251
    .line 252
    new-instance v5, Li12;

    .line 253
    .line 254
    invoke-direct {v5, v8, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 255
    .line 256
    .line 257
    filled-new-array {v3, v5}, [Li12;

    .line 258
    .line 259
    .line 260
    move-result-object v0

    .line 261
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 262
    .line 263
    .line 264
    move-result-object v0

    .line 265
    sput-object v0, Lv60;->w:Ljava/util/Map;

    .line 266
    .line 267
    sget-object v0, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 268
    .line 269
    invoke-static {v0, v2}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 270
    .line 271
    .line 272
    move-result-object v0

    .line 273
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 274
    .line 275
    .line 276
    new-instance v2, Lk92;

    .line 277
    .line 278
    invoke-direct {v2, v0, v1}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 279
    .line 280
    .line 281
    sput-object v2, Lv60;->x:Lk92;

    .line 282
    .line 283
    new-instance v0, Laf2;

    .line 284
    .line 285
    invoke-direct {v0, v4, v10, v1}, Laf2;-><init>(ILad0;I)V

    .line 286
    .line 287
    .line 288
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 289
    .line 290
    .line 291
    move-result-object v0

    .line 292
    sput-object v0, Lv60;->y:Lp30;

    .line 293
    .line 294
    return-void
.end method

.method public constructor <init>(Lf21;Lot;Ln21;Lpm1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lv60;->a:Lf21;

    .line 17
    .line 18
    iput-object p2, p0, Lv60;->b:Lot;

    .line 19
    .line 20
    iput-object p3, p0, Lv60;->c:Ln21;

    .line 21
    .line 22
    iput-object p4, p0, Lv60;->d:Lpm1;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;ILjava/lang/Long;Ljava/lang/Long;Ls60;)Ljava/lang/Object;
    .locals 47

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    move-object/from16 v2, p5

    .line 6
    .line 7
    move-object/from16 v3, p6

    .line 8
    .line 9
    move/from16 v4, p9

    .line 10
    .line 11
    move-object/from16 v5, p12

    .line 12
    .line 13
    instance-of v6, v5, Lu60;

    .line 14
    .line 15
    if-eqz v6, :cond_0

    .line 16
    .line 17
    move-object v6, v5

    .line 18
    check-cast v6, Lu60;

    .line 19
    .line 20
    iget v7, v6, Lu60;->f0:I

    .line 21
    .line 22
    const/high16 v8, -0x80000000

    .line 23
    .line 24
    and-int v9, v7, v8

    .line 25
    .line 26
    if-eqz v9, :cond_0

    .line 27
    .line 28
    sub-int/2addr v7, v8

    .line 29
    iput v7, v6, Lu60;->f0:I

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    new-instance v6, Lu60;

    .line 33
    .line 34
    invoke-direct {v6, v0, v5}, Lu60;-><init>(Lv60;Ls60;)V

    .line 35
    .line 36
    .line 37
    :goto_0
    iget-object v5, v6, Lu60;->d0:Ljava/lang/Object;

    .line 38
    .line 39
    iget v7, v6, Lu60;->f0:I

    .line 40
    .line 41
    iget-object v9, v0, Lv60;->d:Lpm1;

    .line 42
    .line 43
    sget-object v10, Lwk0;->W:Lwk0;

    .line 44
    .line 45
    iget-object v11, v0, Lv60;->c:Ln21;

    .line 46
    .line 47
    const-string v13, "CXCP"

    .line 48
    .line 49
    iget-object v14, v0, Lv60;->a:Lf21;

    .line 50
    .line 51
    const/4 v15, 0x1

    .line 52
    const/16 v16, 0x0

    .line 53
    .line 54
    if-eqz v7, :cond_2

    .line 55
    .line 56
    if-ne v7, v15, :cond_1

    .line 57
    .line 58
    iget-byte v1, v6, Lu60;->c0:B

    .line 59
    .line 60
    iget-object v2, v6, Lu60;->b0:Lbf2;

    .line 61
    .line 62
    iget-object v3, v6, Lu60;->a0:Lmn1;

    .line 63
    .line 64
    iget-object v4, v6, Lu60;->Z:Ljava/lang/Long;

    .line 65
    .line 66
    iget-object v7, v6, Lu60;->Y:Lb4;

    .line 67
    .line 68
    iget-object v12, v6, Lu60;->X:Lmn1;

    .line 69
    .line 70
    iget-object v6, v6, Lu60;->W:Lmn1;

    .line 71
    .line 72
    invoke-static {v5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    move-object v8, v4

    .line 76
    move-object/from16 v31, v10

    .line 77
    .line 78
    move-object/from16 v19, v11

    .line 79
    .line 80
    move v4, v1

    .line 81
    move-object v1, v5

    .line 82
    move-object v5, v3

    .line 83
    move-object v3, v12

    .line 84
    goto/16 :goto_f

    .line 85
    .line 86
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 87
    .line 88
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    return-object v16

    .line 92
    :cond_2
    invoke-static {v5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    sget-object v5, Lot;->i:Lnt;

    .line 96
    .line 97
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    iget-object v5, v0, Lv60;->b:Lot;

    .line 101
    .line 102
    invoke-static {v5}, Lnt;->c(Lot;)Z

    .line 103
    .line 104
    .line 105
    move-result v5

    .line 106
    if-nez v5, :cond_3

    .line 107
    .line 108
    move-object/from16 v5, v16

    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_3
    move-object v5, v2

    .line 112
    :goto_1
    if-nez v1, :cond_4

    .line 113
    .line 114
    if-nez v5, :cond_4

    .line 115
    .line 116
    if-nez v3, :cond_4

    .line 117
    .line 118
    sget-object v0, Lv60;->y:Lp30;

    .line 119
    .line 120
    return-object v0

    .line 121
    :cond_4
    invoke-virtual {v11}, Ln21;->a()Lno2;

    .line 122
    .line 123
    .line 124
    move-result-object v7

    .line 125
    const/16 v27, 0x0

    .line 126
    .line 127
    const/16 v28, 0x718

    .line 128
    .line 129
    iget-object v12, v0, Lv60;->c:Ln21;

    .line 130
    .line 131
    const/16 v18, 0x0

    .line 132
    .line 133
    const/16 v19, 0x0

    .line 134
    .line 135
    const/16 v20, 0x0

    .line 136
    .line 137
    const/16 v21, 0x0

    .line 138
    .line 139
    const/16 v25, 0x0

    .line 140
    .line 141
    const/16 v26, 0x0

    .line 142
    .line 143
    move-object/from16 v22, p1

    .line 144
    .line 145
    move-object/from16 v23, p2

    .line 146
    .line 147
    move-object/from16 v24, p3

    .line 148
    .line 149
    move-object/from16 v17, v12

    .line 150
    .line 151
    invoke-static/range {v17 .. v28}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 152
    .line 153
    .line 154
    move-object/from16 v12, v19

    .line 155
    .line 156
    invoke-virtual {v11}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 157
    .line 158
    .line 159
    move-result-object v8

    .line 160
    if-eqz v2, :cond_5

    .line 161
    .line 162
    iget-byte v2, v2, Lmn1;->a:B

    .line 163
    .line 164
    if-ne v2, v15, :cond_5

    .line 165
    .line 166
    iget-object v2, v7, Lno2;->b:Lc4;

    .line 167
    .line 168
    invoke-static {v12, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 169
    .line 170
    .line 171
    :cond_5
    invoke-virtual {v14, v8}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 172
    .line 173
    .line 174
    iget-object v2, v14, Lf21;->c:Ld21;

    .line 175
    .line 176
    invoke-virtual {v2}, Ld21;->h()Lhd2;

    .line 177
    .line 178
    .line 179
    move-result-object v2

    .line 180
    if-eqz v2, :cond_26

    .line 181
    .line 182
    const/4 v2, 0x3

    .line 183
    if-eqz v5, :cond_6

    .line 184
    .line 185
    iget-byte v7, v5, Lmn1;->a:B

    .line 186
    .line 187
    if-ne v7, v2, :cond_6

    .line 188
    .line 189
    const-string v7, "lock3A - sending a request to unlock af first."

    .line 190
    .line 191
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 192
    .line 193
    .line 194
    sget-object v7, Lv60;->o:Ljava/util/Map;

    .line 195
    .line 196
    invoke-virtual {v14, v7}, Lf21;->e(Ljava/util/Map;)Z

    .line 197
    .line 198
    .line 199
    move-result v7

    .line 200
    if-eqz v7, :cond_26

    .line 201
    .line 202
    :cond_6
    if-eqz v1, :cond_7

    .line 203
    .line 204
    iget-byte v7, v1, Lmn1;->a:B

    .line 205
    .line 206
    if-eq v7, v15, :cond_7

    .line 207
    .line 208
    move v7, v15

    .line 209
    goto :goto_2

    .line 210
    :cond_7
    const/4 v7, 0x0

    .line 211
    :goto_2
    if-eqz v5, :cond_8

    .line 212
    .line 213
    iget-byte v8, v5, Lmn1;->a:B

    .line 214
    .line 215
    if-eq v8, v15, :cond_8

    .line 216
    .line 217
    move v8, v15

    .line 218
    goto :goto_3

    .line 219
    :cond_8
    const/4 v8, 0x0

    .line 220
    :goto_3
    if-eqz v3, :cond_9

    .line 221
    .line 222
    iget-byte v12, v3, Lmn1;->a:B

    .line 223
    .line 224
    if-eq v12, v15, :cond_9

    .line 225
    .line 226
    move v12, v15

    .line 227
    goto :goto_4

    .line 228
    :cond_9
    const/4 v12, 0x0

    .line 229
    :goto_4
    if-nez v7, :cond_a

    .line 230
    .line 231
    if-nez v8, :cond_a

    .line 232
    .line 233
    if-nez v12, :cond_a

    .line 234
    .line 235
    move-object/from16 v33, p7

    .line 236
    .line 237
    move-object/from16 v8, p11

    .line 238
    .line 239
    move-object v6, v1

    .line 240
    move-object/from16 v31, v10

    .line 241
    .line 242
    move-object/from16 v19, v11

    .line 243
    .line 244
    goto/16 :goto_11

    .line 245
    .line 246
    :cond_a
    new-instance v15, Ljava/lang/Integer;

    .line 247
    .line 248
    invoke-direct {v15, v4}, Ljava/lang/Integer;-><init>(I)V

    .line 249
    .line 250
    .line 251
    if-nez p8, :cond_f

    .line 252
    .line 253
    if-nez v7, :cond_b

    .line 254
    .line 255
    if-nez v8, :cond_b

    .line 256
    .line 257
    if-nez v12, :cond_b

    .line 258
    .line 259
    move/from16 p2, v7

    .line 260
    .line 261
    move/from16 p3, v8

    .line 262
    .line 263
    move-object v2, v10

    .line 264
    goto :goto_6

    .line 265
    :cond_b
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 266
    .line 267
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 268
    .line 269
    .line 270
    move/from16 p2, v7

    .line 271
    .line 272
    if-eqz v7, :cond_c

    .line 273
    .line 274
    sget-object v7, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 275
    .line 276
    move/from16 p3, v8

    .line 277
    .line 278
    sget-object v8, Lv60;->f:Ljava/util/List;

    .line 279
    .line 280
    invoke-interface {v2, v7, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 281
    .line 282
    .line 283
    goto :goto_5

    .line 284
    :cond_c
    move/from16 p3, v8

    .line 285
    .line 286
    :goto_5
    if-eqz v12, :cond_d

    .line 287
    .line 288
    sget-object v7, Landroid/hardware/camera2/CaptureResult;->CONTROL_AWB_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 289
    .line 290
    sget-object v8, Lv60;->g:Ljava/util/List;

    .line 291
    .line 292
    invoke-interface {v2, v7, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    :cond_d
    if-eqz p3, :cond_e

    .line 296
    .line 297
    sget-object v7, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 298
    .line 299
    sget-object v8, Lv60;->h:Ljava/util/List;

    .line 300
    .line 301
    invoke-interface {v2, v7, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 302
    .line 303
    .line 304
    :cond_e
    :goto_6
    new-instance v7, Lk92;

    .line 305
    .line 306
    const/4 v8, 0x4

    .line 307
    invoke-direct {v7, v2, v8}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 308
    .line 309
    .line 310
    goto :goto_7

    .line 311
    :cond_f
    move/from16 p2, v7

    .line 312
    .line 313
    move/from16 p3, v8

    .line 314
    .line 315
    move-object/from16 v7, p8

    .line 316
    .line 317
    :goto_7
    new-instance v2, Lbf2;

    .line 318
    .line 319
    move-object/from16 v8, p10

    .line 320
    .line 321
    invoke-direct {v2, v7, v15, v8}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    .line 322
    .line 323
    .line 324
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 325
    .line 326
    .line 327
    iget-object v7, v9, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 328
    .line 329
    invoke-virtual {v7, v2}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 330
    .line 331
    .line 332
    if-nez v1, :cond_10

    .line 333
    .line 334
    const/4 v8, 0x3

    .line 335
    goto :goto_8

    .line 336
    :cond_10
    iget-byte v7, v1, Lmn1;->a:B

    .line 337
    .line 338
    const/4 v8, 0x3

    .line 339
    if-ne v7, v8, :cond_11

    .line 340
    .line 341
    sget-object v7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 342
    .line 343
    goto :goto_9

    .line 344
    :cond_11
    :goto_8
    move-object/from16 v7, v16

    .line 345
    .line 346
    :goto_9
    if-eqz v3, :cond_12

    .line 347
    .line 348
    iget-byte v15, v3, Lmn1;->a:B

    .line 349
    .line 350
    if-ne v15, v8, :cond_12

    .line 351
    .line 352
    sget-object v8, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 353
    .line 354
    goto :goto_a

    .line 355
    :cond_12
    move-object/from16 v8, v16

    .line 356
    .line 357
    :goto_a
    if-nez v7, :cond_13

    .line 358
    .line 359
    if-nez v8, :cond_13

    .line 360
    .line 361
    move-object/from16 v31, v10

    .line 362
    .line 363
    goto :goto_b

    .line 364
    :cond_13
    new-instance v15, Ljava/lang/StringBuilder;

    .line 365
    .line 366
    move-object/from16 v31, v10

    .line 367
    .line 368
    const-string v10, "lock3A - setting aeLock="

    .line 369
    .line 370
    invoke-direct {v15, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 371
    .line 372
    .line 373
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 374
    .line 375
    .line 376
    const-string v10, ", awbLock="

    .line 377
    .line 378
    invoke-virtual {v15, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 379
    .line 380
    .line 381
    invoke-virtual {v15, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 382
    .line 383
    .line 384
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 385
    .line 386
    .line 387
    move-result-object v10

    .line 388
    invoke-static {v13, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 389
    .line 390
    .line 391
    const/16 v28, 0x0

    .line 392
    .line 393
    const/16 v30, 0x2ff

    .line 394
    .line 395
    iget-object v10, v0, Lv60;->c:Ln21;

    .line 396
    .line 397
    const/16 v20, 0x0

    .line 398
    .line 399
    const/16 v21, 0x0

    .line 400
    .line 401
    const/16 v22, 0x0

    .line 402
    .line 403
    const/16 v23, 0x0

    .line 404
    .line 405
    const/16 v24, 0x0

    .line 406
    .line 407
    const/16 v25, 0x0

    .line 408
    .line 409
    const/16 v26, 0x0

    .line 410
    .line 411
    move-object/from16 v27, v7

    .line 412
    .line 413
    move-object/from16 v29, v8

    .line 414
    .line 415
    move-object/from16 v19, v10

    .line 416
    .line 417
    invoke-static/range {v19 .. v30}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 418
    .line 419
    .line 420
    :goto_b
    invoke-virtual {v11}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 421
    .line 422
    .line 423
    move-result-object v7

    .line 424
    invoke-virtual {v14, v7}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 425
    .line 426
    .line 427
    const-string v7, ""

    .line 428
    .line 429
    if-eqz p2, :cond_14

    .line 430
    .line 431
    const-string v8, " ae"

    .line 432
    .line 433
    goto :goto_c

    .line 434
    :cond_14
    move-object v8, v7

    .line 435
    :goto_c
    if-eqz p3, :cond_15

    .line 436
    .line 437
    const-string v10, " af"

    .line 438
    .line 439
    goto :goto_d

    .line 440
    :cond_15
    move-object v10, v7

    .line 441
    :goto_d
    if-eqz v12, :cond_16

    .line 442
    .line 443
    const-string v7, " awb"

    .line 444
    .line 445
    :cond_16
    if-eqz p8, :cond_17

    .line 446
    .line 447
    const/4 v12, 0x1

    .line 448
    goto :goto_e

    .line 449
    :cond_17
    const/4 v12, 0x0

    .line 450
    :goto_e
    const-string v15, "lock3A - waiting for"

    .line 451
    .line 452
    move-object/from16 v19, v11

    .line 453
    .line 454
    const-string v11, " to converge before locking them. Custom converge condition isSet="

    .line 455
    .line 456
    invoke-static {v15, v8, v10, v7, v11}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 457
    .line 458
    .line 459
    move-result-object v7

    .line 460
    invoke-virtual {v7, v12}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 461
    .line 462
    .line 463
    const-string v8, "."

    .line 464
    .line 465
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 466
    .line 467
    .line 468
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 469
    .line 470
    .line 471
    move-result-object v7

    .line 472
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 473
    .line 474
    .line 475
    iput-object v1, v6, Lu60;->W:Lmn1;

    .line 476
    .line 477
    iput-object v3, v6, Lu60;->X:Lmn1;

    .line 478
    .line 479
    move-object/from16 v7, p7

    .line 480
    .line 481
    iput-object v7, v6, Lu60;->Y:Lb4;

    .line 482
    .line 483
    move-object/from16 v8, p11

    .line 484
    .line 485
    iput-object v8, v6, Lu60;->Z:Ljava/lang/Long;

    .line 486
    .line 487
    iput-object v5, v6, Lu60;->a0:Lmn1;

    .line 488
    .line 489
    iput-object v2, v6, Lu60;->b0:Lbf2;

    .line 490
    .line 491
    iput-byte v4, v6, Lu60;->c0:B

    .line 492
    .line 493
    const/4 v10, 0x1

    .line 494
    iput v10, v6, Lu60;->f0:I

    .line 495
    .line 496
    iget-object v11, v2, Lbf2;->Z:Lp30;

    .line 497
    .line 498
    invoke-virtual {v11, v6}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 499
    .line 500
    .line 501
    move-result-object v6

    .line 502
    sget-object v11, Lq70;->W:Lq70;

    .line 503
    .line 504
    if-ne v6, v11, :cond_18

    .line 505
    .line 506
    return-object v11

    .line 507
    :cond_18
    move-object/from16 v46, v6

    .line 508
    .line 509
    move-object v6, v1

    .line 510
    move-object/from16 v1, v46

    .line 511
    .line 512
    :goto_f
    check-cast v1, Laf2;

    .line 513
    .line 514
    iget-object v11, v1, Laf2;->b:Ln5;

    .line 515
    .line 516
    iget-byte v1, v1, Laf2;->a:B

    .line 517
    .line 518
    if-eqz v11, :cond_19

    .line 519
    .line 520
    iget-object v11, v11, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 521
    .line 522
    invoke-virtual {v11}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 523
    .line 524
    .line 525
    move-result-wide v11

    .line 526
    new-instance v15, Ljava/lang/Long;

    .line 527
    .line 528
    invoke-direct {v15, v11, v12}, Ljava/lang/Long;-><init>(J)V

    .line 529
    .line 530
    .line 531
    goto :goto_10

    .line 532
    :cond_19
    move-object/from16 v15, v16

    .line 533
    .line 534
    :goto_10
    const-string v11, "Status(value="

    .line 535
    .line 536
    const-string v12, ")"

    .line 537
    .line 538
    invoke-static {v11, v1, v12}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 539
    .line 540
    .line 541
    move-result-object v11

    .line 542
    new-instance v12, Ljava/lang/StringBuilder;

    .line 543
    .line 544
    const-string v10, "lock3A - converged at frame number="

    .line 545
    .line 546
    invoke-direct {v12, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 547
    .line 548
    .line 549
    invoke-virtual {v12, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 550
    .line 551
    .line 552
    const-string v10, ", status="

    .line 553
    .line 554
    invoke-virtual {v12, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 555
    .line 556
    .line 557
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 558
    .line 559
    .line 560
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 561
    .line 562
    .line 563
    move-result-object v10

    .line 564
    invoke-static {v13, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 565
    .line 566
    .line 567
    if-nez v1, :cond_29

    .line 568
    .line 569
    move-object/from16 v33, v7

    .line 570
    .line 571
    :goto_11
    new-instance v1, Ljava/lang/Integer;

    .line 572
    .line 573
    invoke-direct {v1, v4}, Ljava/lang/Integer;-><init>(I)V

    .line 574
    .line 575
    .line 576
    if-nez v6, :cond_1a

    .line 577
    .line 578
    move-object/from16 v42, v16

    .line 579
    .line 580
    goto :goto_12

    .line 581
    :cond_1a
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 582
    .line 583
    move-object/from16 v42, v2

    .line 584
    .line 585
    :goto_12
    if-nez v3, :cond_1b

    .line 586
    .line 587
    move-object/from16 v44, v16

    .line 588
    .line 589
    goto :goto_13

    .line 590
    :cond_1b
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 591
    .line 592
    move-object/from16 v44, v2

    .line 593
    .line 594
    :goto_13
    if-eqz v42, :cond_1c

    .line 595
    .line 596
    const/4 v2, 0x1

    .line 597
    goto :goto_14

    .line 598
    :cond_1c
    const/4 v2, 0x0

    .line 599
    :goto_14
    if-eqz v5, :cond_1d

    .line 600
    .line 601
    const/4 v3, 0x1

    .line 602
    goto :goto_15

    .line 603
    :cond_1d
    const/4 v3, 0x0

    .line 604
    :goto_15
    if-eqz v44, :cond_1e

    .line 605
    .line 606
    const/4 v12, 0x1

    .line 607
    goto :goto_16

    .line 608
    :cond_1e
    const/4 v12, 0x0

    .line 609
    :goto_16
    if-nez v2, :cond_1f

    .line 610
    .line 611
    if-nez v3, :cond_1f

    .line 612
    .line 613
    if-nez v12, :cond_1f

    .line 614
    .line 615
    move-object/from16 v10, v31

    .line 616
    .line 617
    goto :goto_17

    .line 618
    :cond_1f
    new-instance v10, Ljava/util/LinkedHashMap;

    .line 619
    .line 620
    invoke-direct {v10}, Ljava/util/LinkedHashMap;-><init>()V

    .line 621
    .line 622
    .line 623
    if-eqz v2, :cond_20

    .line 624
    .line 625
    sget-object v2, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 626
    .line 627
    sget-object v4, Lv60;->i:Ljava/util/List;

    .line 628
    .line 629
    invoke-interface {v10, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 630
    .line 631
    .line 632
    :cond_20
    if-eqz v3, :cond_21

    .line 633
    .line 634
    sget-object v2, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 635
    .line 636
    sget-object v3, Lv60;->k:Ljava/util/List;

    .line 637
    .line 638
    invoke-interface {v10, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 639
    .line 640
    .line 641
    :cond_21
    if-eqz v12, :cond_22

    .line 642
    .line 643
    sget-object v2, Landroid/hardware/camera2/CaptureResult;->CONTROL_AWB_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 644
    .line 645
    sget-object v3, Lv60;->j:Ljava/util/List;

    .line 646
    .line 647
    invoke-interface {v10, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 648
    .line 649
    .line 650
    :cond_22
    :goto_17
    invoke-interface {v10}, Ljava/util/Map;->isEmpty()Z

    .line 651
    .line 652
    .line 653
    move-result v2

    .line 654
    if-nez v2, :cond_23

    .line 655
    .line 656
    new-instance v2, Lk92;

    .line 657
    .line 658
    const/4 v3, 0x4

    .line 659
    invoke-direct {v2, v10, v3}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 660
    .line 661
    .line 662
    new-instance v3, Lbf2;

    .line 663
    .line 664
    invoke-direct {v3, v2, v1, v8}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    .line 665
    .line 666
    .line 667
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 668
    .line 669
    .line 670
    iget-object v1, v9, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 671
    .line 672
    invoke-virtual {v1, v3}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 673
    .line 674
    .line 675
    const/16 v43, 0x0

    .line 676
    .line 677
    const/16 v45, 0x2ff

    .line 678
    .line 679
    iget-object v1, v0, Lv60;->c:Ln21;

    .line 680
    .line 681
    const/16 v35, 0x0

    .line 682
    .line 683
    const/16 v36, 0x0

    .line 684
    .line 685
    const/16 v37, 0x0

    .line 686
    .line 687
    const/16 v38, 0x0

    .line 688
    .line 689
    const/16 v39, 0x0

    .line 690
    .line 691
    const/16 v40, 0x0

    .line 692
    .line 693
    const/16 v41, 0x0

    .line 694
    .line 695
    move-object/from16 v34, v1

    .line 696
    .line 697
    invoke-static/range {v34 .. v45}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 698
    .line 699
    .line 700
    move-object/from16 v2, v42

    .line 701
    .line 702
    move-object/from16 v1, v44

    .line 703
    .line 704
    new-instance v4, Ljava/lang/StringBuilder;

    .line 705
    .line 706
    const-string v6, "lock3A - submitting request with aeLock="

    .line 707
    .line 708
    invoke-direct {v4, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 709
    .line 710
    .line 711
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 712
    .line 713
    .line 714
    const-string v2, " , awbLock="

    .line 715
    .line 716
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 717
    .line 718
    .line 719
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 720
    .line 721
    .line 722
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 723
    .line 724
    .line 725
    move-result-object v1

    .line 726
    invoke-static {v13, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 727
    .line 728
    .line 729
    invoke-virtual/range {v19 .. v19}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 730
    .line 731
    .line 732
    move-result-object v1

    .line 733
    invoke-virtual {v14, v1}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 734
    .line 735
    .line 736
    iget-object v1, v3, Lbf2;->Z:Lp30;

    .line 737
    .line 738
    goto :goto_18

    .line 739
    :cond_23
    move-object/from16 v1, v16

    .line 740
    .line 741
    :goto_18
    if-nez v5, :cond_24

    .line 742
    .line 743
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 744
    .line 745
    .line 746
    return-object v1

    .line 747
    :cond_24
    if-eqz v33, :cond_25

    .line 748
    .line 749
    invoke-virtual/range {v19 .. v19}, Ln21;->a()Lno2;

    .line 750
    .line 751
    .line 752
    move-result-object v2

    .line 753
    iget-object v2, v2, Lno2;->a:Lb4;

    .line 754
    .line 755
    const/16 v42, 0x0

    .line 756
    .line 757
    const/16 v43, 0x7fe

    .line 758
    .line 759
    iget-object v3, v0, Lv60;->c:Ln21;

    .line 760
    .line 761
    const/16 v34, 0x0

    .line 762
    .line 763
    const/16 v35, 0x0

    .line 764
    .line 765
    const/16 v36, 0x0

    .line 766
    .line 767
    const/16 v37, 0x0

    .line 768
    .line 769
    const/16 v38, 0x0

    .line 770
    .line 771
    const/16 v39, 0x0

    .line 772
    .line 773
    const/16 v40, 0x0

    .line 774
    .line 775
    const/16 v41, 0x0

    .line 776
    .line 777
    move-object/from16 v32, v3

    .line 778
    .line 779
    invoke-static/range {v32 .. v43}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 780
    .line 781
    .line 782
    invoke-virtual/range {v19 .. v19}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 783
    .line 784
    .line 785
    move-result-object v3

    .line 786
    invoke-virtual {v14, v3}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 787
    .line 788
    .line 789
    move-object/from16 v16, v2

    .line 790
    .line 791
    :cond_25
    const-string v2, "lock3A - submitting a request to lock af."

    .line 792
    .line 793
    invoke-static {v13, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 794
    .line 795
    .line 796
    sget-object v2, Lv60;->n:Ljava/util/Map;

    .line 797
    .line 798
    invoke-virtual {v14, v2}, Lf21;->e(Ljava/util/Map;)Z

    .line 799
    .line 800
    .line 801
    move-result v2

    .line 802
    if-nez v2, :cond_27

    .line 803
    .line 804
    :cond_26
    sget-object v0, Lv60;->r:Lp30;

    .line 805
    .line 806
    return-object v0

    .line 807
    :cond_27
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 808
    .line 809
    const/4 v3, 0x0

    .line 810
    const/16 v4, 0x5ff

    .line 811
    .line 812
    iget-object v5, v0, Lv60;->c:Ln21;

    .line 813
    .line 814
    const/4 v6, 0x0

    .line 815
    const/4 v7, 0x0

    .line 816
    const/4 v8, 0x0

    .line 817
    const/4 v9, 0x0

    .line 818
    const/4 v10, 0x0

    .line 819
    const/4 v11, 0x0

    .line 820
    const/4 v12, 0x0

    .line 821
    const/4 v13, 0x0

    .line 822
    move-object/from16 p10, v2

    .line 823
    .line 824
    move-object/from16 p11, v3

    .line 825
    .line 826
    move/from16 p12, v4

    .line 827
    .line 828
    move-object/from16 p1, v5

    .line 829
    .line 830
    move-object/from16 p2, v6

    .line 831
    .line 832
    move-object/from16 p3, v7

    .line 833
    .line 834
    move-object/from16 p4, v8

    .line 835
    .line 836
    move-object/from16 p5, v9

    .line 837
    .line 838
    move-object/from16 p6, v10

    .line 839
    .line 840
    move-object/from16 p7, v11

    .line 841
    .line 842
    move-object/from16 p8, v12

    .line 843
    .line 844
    move-object/from16 p9, v13

    .line 845
    .line 846
    invoke-static/range {p1 .. p12}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 847
    .line 848
    .line 849
    if-eqz v16, :cond_28

    .line 850
    .line 851
    const/4 v2, 0x0

    .line 852
    const/16 v3, 0x7fe

    .line 853
    .line 854
    iget-object v0, v0, Lv60;->c:Ln21;

    .line 855
    .line 856
    const/4 v4, 0x0

    .line 857
    const/4 v5, 0x0

    .line 858
    const/4 v6, 0x0

    .line 859
    const/4 v7, 0x0

    .line 860
    const/4 v8, 0x0

    .line 861
    const/4 v9, 0x0

    .line 862
    const/4 v10, 0x0

    .line 863
    const/4 v11, 0x0

    .line 864
    move-object/from16 p0, v0

    .line 865
    .line 866
    move-object/from16 p10, v2

    .line 867
    .line 868
    move/from16 p11, v3

    .line 869
    .line 870
    move-object/from16 p2, v4

    .line 871
    .line 872
    move-object/from16 p3, v5

    .line 873
    .line 874
    move-object/from16 p4, v6

    .line 875
    .line 876
    move-object/from16 p5, v7

    .line 877
    .line 878
    move-object/from16 p6, v8

    .line 879
    .line 880
    move-object/from16 p7, v9

    .line 881
    .line 882
    move-object/from16 p8, v10

    .line 883
    .line 884
    move-object/from16 p9, v11

    .line 885
    .line 886
    move-object/from16 p1, v16

    .line 887
    .line 888
    invoke-static/range {p0 .. p11}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 889
    .line 890
    .line 891
    invoke-virtual/range {v19 .. v19}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 892
    .line 893
    .line 894
    move-result-object v0

    .line 895
    invoke-virtual {v14, v0}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 896
    .line 897
    .line 898
    :cond_28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 899
    .line 900
    .line 901
    return-object v1

    .line 902
    :cond_29
    iget-object v0, v2, Lbf2;->Z:Lp30;

    .line 903
    .line 904
    return-object v0
.end method

.method public final b(Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lp30;
    .locals 16

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v0, "Controller3A#update3A: cancelling previous request "

    .line 4
    .line 5
    iget-object v2, v1, Lv60;->a:Lf21;

    .line 6
    .line 7
    iget-object v2, v2, Lf21;->c:Ld21;

    .line 8
    .line 9
    invoke-virtual {v2}, Ld21;->h()Lhd2;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-nez v2, :cond_0

    .line 14
    .line 15
    iget-object v2, v1, Lv60;->c:Ln21;

    .line 16
    .line 17
    const/4 v12, 0x0

    .line 18
    const/16 v13, 0x700

    .line 19
    .line 20
    const/4 v10, 0x0

    .line 21
    const/4 v11, 0x0

    .line 22
    move-object/from16 v3, p1

    .line 23
    .line 24
    move-object/from16 v4, p2

    .line 25
    .line 26
    move-object/from16 v5, p3

    .line 27
    .line 28
    move-object/from16 v6, p4

    .line 29
    .line 30
    move-object/from16 v7, p5

    .line 31
    .line 32
    move-object/from16 v8, p6

    .line 33
    .line 34
    move-object/from16 v9, p7

    .line 35
    .line 36
    invoke-static/range {v2 .. v13}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 37
    .line 38
    .line 39
    iget-object v0, v1, Lv60;->a:Lf21;

    .line 40
    .line 41
    iget-object v1, v1, Lv60;->c:Ln21;

    .line 42
    .line 43
    invoke-virtual {v1}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    invoke-virtual {v0, v1}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 48
    .line 49
    .line 50
    sget-object v0, Lv60;->r:Lp30;

    .line 51
    .line 52
    return-object v0

    .line 53
    :cond_0
    move-object/from16 v3, p1

    .line 54
    .line 55
    move-object/from16 v4, p2

    .line 56
    .line 57
    move-object/from16 v5, p3

    .line 58
    .line 59
    move-object/from16 v6, p4

    .line 60
    .line 61
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 62
    .line 63
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 64
    .line 65
    .line 66
    if-eqz v3, :cond_1

    .line 67
    .line 68
    iget-byte v7, v3, Lb4;->a:B

    .line 69
    .line 70
    sget-object v8, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 71
    .line 72
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 76
    .line 77
    .line 78
    move-result-object v7

    .line 79
    invoke-static {v7}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 80
    .line 81
    .line 82
    move-result-object v7

    .line 83
    invoke-interface {v2, v8, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v7

    .line 87
    check-cast v7, Ljava/util/List;

    .line 88
    .line 89
    :cond_1
    if-eqz v4, :cond_2

    .line 90
    .line 91
    iget-byte v7, v4, Lc4;->a:B

    .line 92
    .line 93
    sget-object v8, Landroid/hardware/camera2/CaptureResult;->CONTROL_AF_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 94
    .line 95
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 99
    .line 100
    .line 101
    move-result-object v7

    .line 102
    invoke-static {v7}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 103
    .line 104
    .line 105
    move-result-object v7

    .line 106
    invoke-interface {v2, v8, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v7

    .line 110
    check-cast v7, Ljava/util/List;

    .line 111
    .line 112
    :cond_2
    if-eqz v5, :cond_3

    .line 113
    .line 114
    iget-byte v7, v5, Ljg;->a:B

    .line 115
    .line 116
    sget-object v8, Landroid/hardware/camera2/CaptureResult;->CONTROL_AWB_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 117
    .line 118
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 122
    .line 123
    .line 124
    move-result-object v7

    .line 125
    invoke-static {v7}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 126
    .line 127
    .line 128
    move-result-object v7

    .line 129
    invoke-interface {v2, v8, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v7

    .line 133
    check-cast v7, Ljava/util/List;

    .line 134
    .line 135
    :cond_3
    if-eqz v6, :cond_4

    .line 136
    .line 137
    iget-byte v7, v6, Lbt0;->a:B

    .line 138
    .line 139
    sget-object v8, Landroid/hardware/camera2/CaptureResult;->FLASH_MODE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 140
    .line 141
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 145
    .line 146
    .line 147
    move-result-object v7

    .line 148
    invoke-static {v7}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 149
    .line 150
    .line 151
    move-result-object v7

    .line 152
    invoke-interface {v2, v8, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    move-result-object v7

    .line 156
    check-cast v7, Ljava/util/List;

    .line 157
    .line 158
    :cond_4
    new-instance v14, Lbf2;

    .line 159
    .line 160
    invoke-static {v2}, Lfp1;->k(Ljava/util/LinkedHashMap;)Ljava/util/Map;

    .line 161
    .line 162
    .line 163
    move-result-object v2

    .line 164
    invoke-direct {v14, v2}, Lbf2;-><init>(Ljava/util/Map;)V

    .line 165
    .line 166
    .line 167
    iget-object v2, v1, Lv60;->d:Lpm1;

    .line 168
    .line 169
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 170
    .line 171
    .line 172
    iget-object v2, v2, Lpm1;->W:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 173
    .line 174
    invoke-virtual {v2, v14}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    iget-object v2, v1, Lv60;->c:Ln21;

    .line 178
    .line 179
    invoke-virtual {v2}, Ln21;->a()Lno2;

    .line 180
    .line 181
    .line 182
    move-result-object v15

    .line 183
    iget-object v2, v1, Lv60;->c:Ln21;

    .line 184
    .line 185
    const/4 v11, 0x0

    .line 186
    const/16 v13, 0x200

    .line 187
    .line 188
    const/4 v10, 0x0

    .line 189
    move-object v12, v10

    .line 190
    move-object/from16 v7, p5

    .line 191
    .line 192
    move-object/from16 v8, p6

    .line 193
    .line 194
    move-object/from16 v9, p7

    .line 195
    .line 196
    invoke-static/range {v2 .. v13}, Ln21;->c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V

    .line 197
    .line 198
    .line 199
    iget-object v2, v1, Lv60;->c:Ln21;

    .line 200
    .line 201
    invoke-virtual {v2}, Ln21;->b()Ljava/util/LinkedHashMap;

    .line 202
    .line 203
    .line 204
    move-result-object v2

    .line 205
    if-eqz v4, :cond_6

    .line 206
    .line 207
    iget-byte v3, v4, Lc4;->a:B

    .line 208
    .line 209
    const/4 v5, 0x3

    .line 210
    if-eq v3, v5, :cond_5

    .line 211
    .line 212
    const/4 v5, 0x4

    .line 213
    if-ne v3, v5, :cond_6

    .line 214
    .line 215
    :cond_5
    iget-object v3, v15, Lno2;->b:Lc4;

    .line 216
    .line 217
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 218
    .line 219
    .line 220
    :cond_6
    iget-object v3, v15, Lno2;->i:Ljava/lang/Boolean;

    .line 221
    .line 222
    sget-object v4, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 223
    .line 224
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 225
    .line 226
    .line 227
    iget-object v3, v1, Lv60;->a:Lf21;

    .line 228
    .line 229
    invoke-virtual {v3, v2}, Lf21;->f(Ljava/util/LinkedHashMap;)V

    .line 230
    .line 231
    .line 232
    iget-object v2, v14, Lbf2;->Z:Lp30;

    .line 233
    .line 234
    monitor-enter p0

    .line 235
    :try_start_0
    const-string v3, "CXCP"

    .line 236
    .line 237
    iget-object v4, v1, Lv60;->e:Lp30;

    .line 238
    .line 239
    new-instance v5, Ljava/lang/StringBuilder;

    .line 240
    .line 241
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v0

    .line 251
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 252
    .line 253
    .line 254
    iget-object v0, v1, Lv60;->e:Lp30;

    .line 255
    .line 256
    if-eqz v0, :cond_7

    .line 257
    .line 258
    const-string v3, "A newer call for 3A state update initiated."

    .line 259
    .line 260
    new-instance v4, Ljava/util/concurrent/CancellationException;

    .line 261
    .line 262
    invoke-direct {v4, v3}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    invoke-virtual {v4, v10}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 266
    .line 267
    .line 268
    invoke-virtual {v0, v4}, Loh1;->q(Ljava/lang/Throwable;)V

    .line 269
    .line 270
    .line 271
    :cond_7
    iput-object v2, v1, Lv60;->e:Lp30;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 272
    .line 273
    monitor-exit p0

    .line 274
    return-object v2

    .line 275
    :catchall_0
    move-exception v0

    .line 276
    monitor-exit p0

    .line 277
    throw v0
.end method
