.class public Lcom/facebook/hermes/intl/NumberFormat;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final v:[Ljava/lang/String;


# instance fields
.field public final a:Lxa1;

.field public final b:Ljava/lang/String;

.field public final c:Lta1;

.field public final d:Lua1;

.field public final e:Ljava/lang/String;

.field public final f:Lya1;

.field public final g:Z

.field public final h:I

.field public final i:I

.field public final j:I

.field public final k:I

.field public final l:I

.field public final m:I

.field public final n:Lwa1;

.field public final o:Lcd0;

.field public final p:Z

.field public final q:Ljava/lang/String;

.field public final r:Lva1;

.field public final s:Lsa1;

.field public final t:Lln1;

.field public final u:Lln1;


# direct methods
.method static constructor <clinit>()V
    .locals 44

    .line 1
    const-string v42, "yard"

    .line 2
    .line 3
    const-string v43, "year"

    .line 4
    .line 5
    const-string v1, "acre"

    .line 6
    .line 7
    const-string v2, "bit"

    .line 8
    .line 9
    const-string v3, "byte"

    .line 10
    .line 11
    const-string v4, "celsius"

    .line 12
    .line 13
    const-string v5, "centimeter"

    .line 14
    .line 15
    const-string v6, "day"

    .line 16
    .line 17
    const-string v7, "degree"

    .line 18
    .line 19
    const-string v8, "fahrenheit"

    .line 20
    .line 21
    const-string v9, "fluid-ounce"

    .line 22
    .line 23
    const-string v10, "foot"

    .line 24
    .line 25
    const-string v11, "gallon"

    .line 26
    .line 27
    const-string v12, "gigabit"

    .line 28
    .line 29
    const-string v13, "gigabyte"

    .line 30
    .line 31
    const-string v14, "gram"

    .line 32
    .line 33
    const-string v15, "hectare"

    .line 34
    .line 35
    const-string v16, "hour"

    .line 36
    .line 37
    const-string v17, "inch"

    .line 38
    .line 39
    const-string v18, "kilobit"

    .line 40
    .line 41
    const-string v19, "kilobyte"

    .line 42
    .line 43
    const-string v20, "kilogram"

    .line 44
    .line 45
    const-string v21, "kilometer"

    .line 46
    .line 47
    const-string v22, "liter"

    .line 48
    .line 49
    const-string v23, "megabit"

    .line 50
    .line 51
    const-string v24, "megabyte"

    .line 52
    .line 53
    const-string v25, "meter"

    .line 54
    .line 55
    const-string v26, "mile"

    .line 56
    .line 57
    const-string v27, "mile-scandinavian"

    .line 58
    .line 59
    const-string v28, "milliliter"

    .line 60
    .line 61
    const-string v29, "millimeter"

    .line 62
    .line 63
    const-string v30, "millisecond"

    .line 64
    .line 65
    const-string v31, "minute"

    .line 66
    .line 67
    const-string v32, "month"

    .line 68
    .line 69
    const-string v33, "ounce"

    .line 70
    .line 71
    const-string v34, "percent"

    .line 72
    .line 73
    const-string v35, "petabyte"

    .line 74
    .line 75
    const-string v36, "pound"

    .line 76
    .line 77
    const-string v37, "second"

    .line 78
    .line 79
    const-string v38, "stone"

    .line 80
    .line 81
    const-string v39, "terabit"

    .line 82
    .line 83
    const-string v40, "terabyte"

    .line 84
    .line 85
    const-string v41, "week"

    .line 86
    .line 87
    filled-new-array/range {v1 .. v43}, [Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    sput-object v0, Lcom/facebook/hermes/intl/NumberFormat;->v:[Ljava/lang/String;

    .line 92
    .line 93
    return-void
.end method

.method public constructor <init>(Ljava/util/List;Ljava/util/Map;)V
    .locals 29
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->b:Ljava/lang/String;

    .line 8
    .line 9
    sget-object v2, Lta1;->W:Lta1;

    .line 10
    .line 11
    iput-object v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->c:Lta1;

    .line 12
    .line 13
    sget-object v2, Lua1;->W:Lua1;

    .line 14
    .line 15
    iput-object v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->d:Lua1;

    .line 16
    .line 17
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->e:Ljava/lang/String;

    .line 18
    .line 19
    const/4 v3, 0x1

    .line 20
    iput-boolean v3, v0, Lcom/facebook/hermes/intl/NumberFormat;->g:Z

    .line 21
    .line 22
    const/4 v4, -0x1

    .line 23
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->h:I

    .line 24
    .line 25
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->i:I

    .line 26
    .line 27
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 28
    .line 29
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->k:I

    .line 30
    .line 31
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->l:I

    .line 32
    .line 33
    sget-object v5, Lwa1;->W:Lwa1;

    .line 34
    .line 35
    iput-object v5, v0, Lcom/facebook/hermes/intl/NumberFormat;->n:Lwa1;

    .line 36
    .line 37
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->q:Ljava/lang/String;

    .line 38
    .line 39
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 40
    .line 41
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->t:Lln1;

    .line 42
    .line 43
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->u:Lln1;

    .line 44
    .line 45
    new-instance v5, Lcd0;

    .line 46
    .line 47
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object v5, v0, Lcom/facebook/hermes/intl/NumberFormat;->o:Lcd0;

    .line 51
    .line 52
    const-wide/16 v6, 0x0

    .line 53
    .line 54
    invoke-static {v6, v7}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 55
    .line 56
    .line 57
    move-result-object v6

    .line 58
    new-instance v7, Ljava/util/HashMap;

    .line 59
    .line 60
    invoke-direct {v7}, Ljava/util/HashMap;-><init>()V

    .line 61
    .line 62
    .line 63
    move-object/from16 v8, p2

    .line 64
    .line 65
    check-cast v8, Ljava/util/Map;

    .line 66
    .line 67
    const-string v9, "localeMatcher"

    .line 68
    .line 69
    const/4 v10, 0x2

    .line 70
    sget-object v11, Lif1;->c:[Ljava/lang/String;

    .line 71
    .line 72
    const-string v12, "best fit"

    .line 73
    .line 74
    invoke-static {v8, v9, v10, v11, v12}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v11

    .line 78
    invoke-virtual {v7, v9, v11}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    const-string v9, "numberingSystem"

    .line 82
    .line 83
    sget-object v11, Lld3;->a:Lsg1;

    .line 84
    .line 85
    invoke-static {v8, v9, v10, v11, v11}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v9

    .line 89
    instance-of v12, v9, Lsg1;

    .line 90
    .line 91
    const/4 v13, 0x5

    .line 92
    if-nez v12, :cond_0

    .line 93
    .line 94
    move-object v12, v9

    .line 95
    check-cast v12, Ljava/lang/String;

    .line 96
    .line 97
    invoke-virtual {v12}, Ljava/lang/String;->length()I

    .line 98
    .line 99
    .line 100
    move-result v14

    .line 101
    sub-int/2addr v14, v3

    .line 102
    invoke-static {v14, v12}, Luh3;->b(ILjava/lang/String;)Z

    .line 103
    .line 104
    .line 105
    move-result v12

    .line 106
    if-nez v12, :cond_0

    .line 107
    .line 108
    new-instance v0, Ljr;

    .line 109
    .line 110
    const-string v1, "Invalid numbering system !"

    .line 111
    .line 112
    invoke-direct {v0, v1, v13}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 113
    .line 114
    .line 115
    throw v0

    .line 116
    :cond_0
    const-string v12, "nu"

    .line 117
    .line 118
    invoke-virtual {v7, v12, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    invoke-static {v12}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 122
    .line 123
    .line 124
    move-result-object v9

    .line 125
    move-object/from16 v14, p1

    .line 126
    .line 127
    invoke-static {v14, v7, v9}, Lwi3;->c(Ljava/util/List;Ljava/util/HashMap;Ljava/util/List;)Ljava/util/HashMap;

    .line 128
    .line 129
    .line 130
    move-result-object v7

    .line 131
    const-string v9, "locale"

    .line 132
    .line 133
    invoke-virtual {v7, v9}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v9

    .line 137
    check-cast v9, Lln1;

    .line 138
    .line 139
    iput-object v9, v0, Lcom/facebook/hermes/intl/NumberFormat;->t:Lln1;

    .line 140
    .line 141
    invoke-virtual {v9}, Lln1;->b()V

    .line 142
    .line 143
    .line 144
    new-instance v14, Lln1;

    .line 145
    .line 146
    iget-object v9, v9, Lln1;->a:Landroid/icu/util/ULocale;

    .line 147
    .line 148
    invoke-direct {v14, v9}, Lln1;-><init>(Landroid/icu/util/ULocale;)V

    .line 149
    .line 150
    .line 151
    iput-object v14, v0, Lcom/facebook/hermes/intl/NumberFormat;->u:Lln1;

    .line 152
    .line 153
    invoke-static {v12, v7}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v7

    .line 157
    instance-of v9, v7, Lrg1;

    .line 158
    .line 159
    const/4 v14, 0x0

    .line 160
    if-nez v9, :cond_1

    .line 161
    .line 162
    iput-boolean v14, v0, Lcom/facebook/hermes/intl/NumberFormat;->p:Z

    .line 163
    .line 164
    check-cast v7, Ljava/lang/String;

    .line 165
    .line 166
    iput-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->q:Ljava/lang/String;

    .line 167
    .line 168
    goto :goto_0

    .line 169
    :cond_1
    iput-boolean v3, v0, Lcom/facebook/hermes/intl/NumberFormat;->p:Z

    .line 170
    .line 171
    iget-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->t:Lln1;

    .line 172
    .line 173
    invoke-virtual {v7}, Lln1;->b()V

    .line 174
    .line 175
    .line 176
    iget-object v7, v7, Lln1;->a:Landroid/icu/util/ULocale;

    .line 177
    .line 178
    invoke-static {v7}, Landroid/icu/text/NumberingSystem;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberingSystem;

    .line 179
    .line 180
    .line 181
    move-result-object v7

    .line 182
    invoke-virtual {v7}, Landroid/icu/text/NumberingSystem;->getName()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v7

    .line 186
    iput-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->q:Ljava/lang/String;

    .line 187
    .line 188
    :goto_0
    const-string v7, "decimal"

    .line 189
    .line 190
    const-string v9, "percent"

    .line 191
    .line 192
    const-string v15, "currency"

    .line 193
    .line 194
    const-string v4, "unit"

    .line 195
    .line 196
    filled-new-array {v7, v9, v15, v4}, [Ljava/lang/String;

    .line 197
    .line 198
    .line 199
    move-result-object v9

    .line 200
    const-string v1, "style"

    .line 201
    .line 202
    invoke-static {v8, v1, v10, v9, v7}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    move-result-object v1

    .line 206
    const-class v7, Lxa1;

    .line 207
    .line 208
    check-cast v1, Ljava/lang/String;

    .line 209
    .line 210
    invoke-static {v7, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 211
    .line 212
    .line 213
    move-result-object v1

    .line 214
    check-cast v1, Lxa1;

    .line 215
    .line 216
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 217
    .line 218
    invoke-static {v8, v15, v10, v11, v11}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 219
    .line 220
    .line 221
    move-result-object v1

    .line 222
    instance-of v7, v1, Lsg1;

    .line 223
    .line 224
    sget-object v9, Lxa1;->Y:Lxa1;

    .line 225
    .line 226
    if-eqz v7, :cond_2

    .line 227
    .line 228
    iget-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 229
    .line 230
    if-ne v7, v9, :cond_3

    .line 231
    .line 232
    new-instance v0, Ljr;

    .line 233
    .line 234
    const-string v1, "Expected currency style !"

    .line 235
    .line 236
    invoke-direct {v0, v1, v13}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 237
    .line 238
    .line 239
    throw v0

    .line 240
    :cond_2
    move-object v7, v1

    .line 241
    check-cast v7, Ljava/lang/String;

    .line 242
    .line 243
    invoke-static {v7}, Lcom/facebook/hermes/intl/NumberFormat;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v7

    .line 247
    const-string v15, "^[A-Z][A-Z][A-Z]$"

    .line 248
    .line 249
    invoke-virtual {v7, v15}, Ljava/lang/String;->matches(Ljava/lang/String;)Z

    .line 250
    .line 251
    .line 252
    move-result v7

    .line 253
    if-eqz v7, :cond_3a

    .line 254
    .line 255
    :cond_3
    const-string v7, "code"

    .line 256
    .line 257
    const-string v15, "name"

    .line 258
    .line 259
    const-string v3, "symbol"

    .line 260
    .line 261
    const-string v14, "narrowSymbol"

    .line 262
    .line 263
    filled-new-array {v3, v14, v7, v15}, [Ljava/lang/String;

    .line 264
    .line 265
    .line 266
    move-result-object v7

    .line 267
    const-string v14, "currencyDisplay"

    .line 268
    .line 269
    invoke-static {v8, v14, v10, v7, v3}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 270
    .line 271
    .line 272
    move-result-object v3

    .line 273
    const-string v7, "accounting"

    .line 274
    .line 275
    const-string v14, "standard"

    .line 276
    .line 277
    filled-new-array {v7, v14}, [Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object v7

    .line 281
    const-string v15, "currencySign"

    .line 282
    .line 283
    invoke-static {v8, v15, v10, v7, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v7

    .line 287
    invoke-static {v8, v4, v10, v11, v11}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v4

    .line 291
    instance-of v15, v4, Lsg1;

    .line 292
    .line 293
    sget-object v10, Lxa1;->Z:Lxa1;

    .line 294
    .line 295
    if-eqz v15, :cond_5

    .line 296
    .line 297
    iget-object v15, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 298
    .line 299
    if-eq v15, v10, :cond_4

    .line 300
    .line 301
    move-object/from16 v17, v1

    .line 302
    .line 303
    move-object/from16 v18, v3

    .line 304
    .line 305
    move-object/from16 v19, v4

    .line 306
    .line 307
    move/from16 v16, v13

    .line 308
    .line 309
    goto :goto_1

    .line 310
    :cond_4
    new-instance v0, Ljr;

    .line 311
    .line 312
    const-string v1, "Expected unit !"

    .line 313
    .line 314
    invoke-direct {v0, v1, v13}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 315
    .line 316
    .line 317
    throw v0

    .line 318
    :cond_5
    move-object v15, v4

    .line 319
    check-cast v15, Ljava/lang/String;

    .line 320
    .line 321
    move/from16 v16, v13

    .line 322
    .line 323
    sget-object v13, Lcom/facebook/hermes/intl/NumberFormat;->v:[Ljava/lang/String;

    .line 324
    .line 325
    invoke-static {v13, v15}, Ljava/util/Arrays;->binarySearch([Ljava/lang/Object;Ljava/lang/Object;)I

    .line 326
    .line 327
    .line 328
    move-result v17

    .line 329
    if-ltz v17, :cond_6

    .line 330
    .line 331
    move-object/from16 v17, v1

    .line 332
    .line 333
    move-object/from16 v18, v3

    .line 334
    .line 335
    move-object/from16 v19, v4

    .line 336
    .line 337
    goto :goto_1

    .line 338
    :cond_6
    move-object/from16 v17, v1

    .line 339
    .line 340
    const-string v1, "-per-"

    .line 341
    .line 342
    move-object/from16 v18, v3

    .line 343
    .line 344
    invoke-virtual {v15, v1}, Ljava/lang/String;->indexOf(Ljava/lang/String;)I

    .line 345
    .line 346
    .line 347
    move-result v3

    .line 348
    if-ltz v3, :cond_39

    .line 349
    .line 350
    move-object/from16 v19, v4

    .line 351
    .line 352
    add-int/lit8 v4, v3, 0x1

    .line 353
    .line 354
    invoke-virtual {v15, v1, v4}, Ljava/lang/String;->indexOf(Ljava/lang/String;I)I

    .line 355
    .line 356
    .line 357
    move-result v1

    .line 358
    if-gez v1, :cond_39

    .line 359
    .line 360
    const/4 v1, 0x0

    .line 361
    invoke-virtual {v15, v1, v3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 362
    .line 363
    .line 364
    move-result-object v4

    .line 365
    invoke-static {v13, v4}, Ljava/util/Arrays;->binarySearch([Ljava/lang/Object;Ljava/lang/Object;)I

    .line 366
    .line 367
    .line 368
    move-result v1

    .line 369
    if-ltz v1, :cond_39

    .line 370
    .line 371
    add-int/lit8 v3, v3, 0x5

    .line 372
    .line 373
    invoke-virtual {v15, v3}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 374
    .line 375
    .line 376
    move-result-object v1

    .line 377
    invoke-static {v13, v1}, Ljava/util/Arrays;->binarySearch([Ljava/lang/Object;Ljava/lang/Object;)I

    .line 378
    .line 379
    .line 380
    move-result v1

    .line 381
    if-ltz v1, :cond_39

    .line 382
    .line 383
    :goto_1
    const-string v1, "narrow"

    .line 384
    .line 385
    const-string v3, "long"

    .line 386
    .line 387
    const-string v4, "short"

    .line 388
    .line 389
    filled-new-array {v3, v4, v1}, [Ljava/lang/String;

    .line 390
    .line 391
    .line 392
    move-result-object v1

    .line 393
    const-string v13, "unitDisplay"

    .line 394
    .line 395
    const/4 v15, 0x2

    .line 396
    invoke-static {v8, v13, v15, v1, v4}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object v1

    .line 400
    iget-object v13, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 401
    .line 402
    if-ne v13, v9, :cond_7

    .line 403
    .line 404
    move-object/from16 v1, v17

    .line 405
    .line 406
    check-cast v1, Ljava/lang/String;

    .line 407
    .line 408
    invoke-static {v1}, Lcom/facebook/hermes/intl/NumberFormat;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 409
    .line 410
    .line 411
    move-result-object v1

    .line 412
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->b:Ljava/lang/String;

    .line 413
    .line 414
    const-class v1, Lta1;

    .line 415
    .line 416
    move-object/from16 v13, v18

    .line 417
    .line 418
    check-cast v13, Ljava/lang/String;

    .line 419
    .line 420
    invoke-static {v1, v13}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 421
    .line 422
    .line 423
    move-result-object v1

    .line 424
    check-cast v1, Lta1;

    .line 425
    .line 426
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->c:Lta1;

    .line 427
    .line 428
    const-class v1, Lua1;

    .line 429
    .line 430
    check-cast v7, Ljava/lang/String;

    .line 431
    .line 432
    invoke-static {v1, v7}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 433
    .line 434
    .line 435
    move-result-object v1

    .line 436
    check-cast v1, Lua1;

    .line 437
    .line 438
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->d:Lua1;

    .line 439
    .line 440
    goto :goto_2

    .line 441
    :cond_7
    if-ne v13, v10, :cond_8

    .line 442
    .line 443
    move-object/from16 v7, v19

    .line 444
    .line 445
    check-cast v7, Ljava/lang/String;

    .line 446
    .line 447
    iput-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->e:Ljava/lang/String;

    .line 448
    .line 449
    const-class v7, Lya1;

    .line 450
    .line 451
    check-cast v1, Ljava/lang/String;

    .line 452
    .line 453
    invoke-static {v7, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 454
    .line 455
    .line 456
    move-result-object v1

    .line 457
    check-cast v1, Lya1;

    .line 458
    .line 459
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->f:Lya1;

    .line 460
    .line 461
    :cond_8
    :goto_2
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 462
    .line 463
    if-ne v1, v9, :cond_9

    .line 464
    .line 465
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->b:Ljava/lang/String;

    .line 466
    .line 467
    :try_start_0
    invoke-static {v1}, Landroid/icu/util/Currency;->getInstance(Ljava/lang/String;)Landroid/icu/util/Currency;

    .line 468
    .line 469
    .line 470
    move-result-object v1

    .line 471
    invoke-virtual {v1}, Landroid/icu/util/Currency;->getDefaultFractionDigits()I

    .line 472
    .line 473
    .line 474
    move-result v1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 475
    move-object v7, v2

    .line 476
    int-to-double v1, v1

    .line 477
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 478
    .line 479
    .line 480
    move-result-object v13

    .line 481
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 482
    .line 483
    .line 484
    move-result-object v1

    .line 485
    goto :goto_3

    .line 486
    :catch_0
    new-instance v0, Ljr;

    .line 487
    .line 488
    const-string v1, "Invalid currency code !"

    .line 489
    .line 490
    move/from16 v2, v16

    .line 491
    .line 492
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 493
    .line 494
    .line 495
    throw v0

    .line 496
    :cond_9
    move-object v7, v2

    .line 497
    sget-object v2, Lxa1;->X:Lxa1;

    .line 498
    .line 499
    if-ne v1, v2, :cond_a

    .line 500
    .line 501
    move-object v1, v6

    .line 502
    move-object v13, v1

    .line 503
    goto :goto_3

    .line 504
    :cond_a
    const-wide/high16 v1, 0x4008000000000000L    # 3.0

    .line 505
    .line 506
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 507
    .line 508
    .line 509
    move-result-object v1

    .line 510
    move-object v13, v6

    .line 511
    :goto_3
    const-string v2, "engineering"

    .line 512
    .line 513
    const-string v15, "compact"

    .line 514
    .line 515
    move-object/from16 v17, v1

    .line 516
    .line 517
    const-string v1, "scientific"

    .line 518
    .line 519
    filled-new-array {v14, v1, v2, v15}, [Ljava/lang/String;

    .line 520
    .line 521
    .line 522
    move-result-object v1

    .line 523
    const-string v2, "notation"

    .line 524
    .line 525
    const/4 v15, 0x2

    .line 526
    invoke-static {v8, v2, v15, v1, v14}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 527
    .line 528
    .line 529
    move-result-object v1

    .line 530
    const-class v2, Lva1;

    .line 531
    .line 532
    check-cast v1, Ljava/lang/String;

    .line 533
    .line 534
    invoke-static {v2, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 535
    .line 536
    .line 537
    move-result-object v1

    .line 538
    check-cast v1, Lva1;

    .line 539
    .line 540
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 541
    .line 542
    const-wide/high16 v1, 0x4034000000000000L    # 20.0

    .line 543
    .line 544
    invoke-static {v1, v2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 545
    .line 546
    .line 547
    move-result-object v1

    .line 548
    const-wide/high16 v14, 0x3ff0000000000000L    # 1.0

    .line 549
    .line 550
    invoke-static {v14, v15}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 551
    .line 552
    .line 553
    move-result-object v2

    .line 554
    const-wide/high16 v14, 0x4035000000000000L    # 21.0

    .line 555
    .line 556
    invoke-static {v14, v15}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 557
    .line 558
    .line 559
    move-result-object v14

    .line 560
    const-string v15, "minimumIntegerDigits"

    .line 561
    .line 562
    move-object/from16 v18, v7

    .line 563
    .line 564
    invoke-static {v15, v8}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 565
    .line 566
    .line 567
    move-result-object v7

    .line 568
    invoke-static {v15, v7, v2, v14, v2}, Lxu3;->a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;

    .line 569
    .line 570
    .line 571
    move-result-object v7

    .line 572
    const-string v15, "minimumFractionDigits"

    .line 573
    .line 574
    move-object/from16 v19, v7

    .line 575
    .line 576
    invoke-static {v15, v8}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 577
    .line 578
    .line 579
    move-result-object v7

    .line 580
    move-object/from16 v20, v13

    .line 581
    .line 582
    const-string v13, "maximumFractionDigits"

    .line 583
    .line 584
    move-object/from16 v21, v9

    .line 585
    .line 586
    invoke-static {v13, v8}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 587
    .line 588
    .line 589
    move-result-object v9

    .line 590
    move-object/from16 v22, v5

    .line 591
    .line 592
    const-string v5, "minimumSignificantDigits"

    .line 593
    .line 594
    move-object/from16 v23, v10

    .line 595
    .line 596
    invoke-static {v5, v8}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 597
    .line 598
    .line 599
    move-result-object v10

    .line 600
    move-object/from16 v24, v12

    .line 601
    .line 602
    const-string v12, "maximumSignificantDigits"

    .line 603
    .line 604
    move-object/from16 v25, v3

    .line 605
    .line 606
    invoke-static {v12, v8}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 607
    .line 608
    .line 609
    move-result-object v3

    .line 610
    check-cast v19, Ljava/lang/Double;

    .line 611
    .line 612
    invoke-virtual/range {v19 .. v19}, Ljava/lang/Double;->doubleValue()D

    .line 613
    .line 614
    .line 615
    move-result-wide v26

    .line 616
    move-object/from16 v19, v4

    .line 617
    .line 618
    move-object/from16 v28, v5

    .line 619
    .line 620
    invoke-static/range {v26 .. v27}, Ljava/lang/Math;->floor(D)D

    .line 621
    .line 622
    .line 623
    move-result-wide v4

    .line 624
    double-to-int v4, v4

    .line 625
    iput v4, v0, Lcom/facebook/hermes/intl/NumberFormat;->h:I

    .line 626
    .line 627
    instance-of v4, v10, Lsg1;

    .line 628
    .line 629
    sget-object v5, Lva1;->X:Lva1;

    .line 630
    .line 631
    move/from16 v26, v4

    .line 632
    .line 633
    sget-object v4, Lva1;->Y:Lva1;

    .line 634
    .line 635
    if-eqz v26, :cond_12

    .line 636
    .line 637
    move-object/from16 v26, v8

    .line 638
    .line 639
    instance-of v8, v3, Lsg1;

    .line 640
    .line 641
    if-nez v8, :cond_b

    .line 642
    .line 643
    :goto_4
    const/4 v1, 0x1

    .line 644
    goto/16 :goto_6

    .line 645
    .line 646
    :cond_b
    instance-of v2, v7, Lsg1;

    .line 647
    .line 648
    if-eqz v2, :cond_e

    .line 649
    .line 650
    instance-of v2, v9, Lsg1;

    .line 651
    .line 652
    if-eqz v2, :cond_e

    .line 653
    .line 654
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 655
    .line 656
    if-ne v1, v4, :cond_c

    .line 657
    .line 658
    const/4 v2, 0x3

    .line 659
    iput v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 660
    .line 661
    goto/16 :goto_7

    .line 662
    .line 663
    :cond_c
    const/4 v2, 0x2

    .line 664
    if-ne v1, v5, :cond_d

    .line 665
    .line 666
    iput v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 667
    .line 668
    const/4 v1, 0x5

    .line 669
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 670
    .line 671
    goto/16 :goto_7

    .line 672
    .line 673
    :cond_d
    iput v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 674
    .line 675
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Double;->doubleValue()D

    .line 676
    .line 677
    .line 678
    move-result-wide v6

    .line 679
    invoke-static {v6, v7}, Ljava/lang/Math;->floor(D)D

    .line 680
    .line 681
    .line 682
    move-result-wide v6

    .line 683
    double-to-int v1, v6

    .line 684
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->i:I

    .line 685
    .line 686
    invoke-virtual/range {v17 .. v17}, Ljava/lang/Double;->doubleValue()D

    .line 687
    .line 688
    .line 689
    move-result-wide v6

    .line 690
    invoke-static {v6, v7}, Ljava/lang/Math;->floor(D)D

    .line 691
    .line 692
    .line 693
    move-result-wide v6

    .line 694
    double-to-int v1, v6

    .line 695
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 696
    .line 697
    goto/16 :goto_7

    .line 698
    .line 699
    :cond_e
    const/4 v2, 0x2

    .line 700
    iput v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 701
    .line 702
    invoke-static {v15, v7, v6, v1, v11}, Lxu3;->a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;

    .line 703
    .line 704
    .line 705
    move-result-object v2

    .line 706
    invoke-static {v13, v9, v6, v1, v11}, Lxu3;->a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;

    .line 707
    .line 708
    .line 709
    move-result-object v1

    .line 710
    instance-of v3, v2, Lsg1;

    .line 711
    .line 712
    if-eqz v3, :cond_f

    .line 713
    .line 714
    invoke-virtual/range {v20 .. v20}, Ljava/lang/Double;->doubleValue()D

    .line 715
    .line 716
    .line 717
    move-result-wide v2

    .line 718
    move-object v6, v1

    .line 719
    check-cast v6, Ljava/lang/Double;

    .line 720
    .line 721
    invoke-virtual {v6}, Ljava/lang/Double;->doubleValue()D

    .line 722
    .line 723
    .line 724
    move-result-wide v6

    .line 725
    invoke-static {v2, v3, v6, v7}, Ljava/lang/Math;->min(DD)D

    .line 726
    .line 727
    .line 728
    move-result-wide v2

    .line 729
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 730
    .line 731
    .line 732
    move-result-object v2

    .line 733
    goto :goto_5

    .line 734
    :cond_f
    instance-of v3, v1, Lsg1;

    .line 735
    .line 736
    if-eqz v3, :cond_10

    .line 737
    .line 738
    invoke-virtual/range {v17 .. v17}, Ljava/lang/Double;->doubleValue()D

    .line 739
    .line 740
    .line 741
    move-result-wide v6

    .line 742
    move-object v1, v2

    .line 743
    check-cast v1, Ljava/lang/Double;

    .line 744
    .line 745
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 746
    .line 747
    .line 748
    move-result-wide v8

    .line 749
    invoke-static {v6, v7, v8, v9}, Ljava/lang/Math;->max(DD)D

    .line 750
    .line 751
    .line 752
    move-result-wide v6

    .line 753
    invoke-static {v6, v7}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 754
    .line 755
    .line 756
    move-result-object v1

    .line 757
    goto :goto_5

    .line 758
    :cond_10
    move-object v3, v2

    .line 759
    check-cast v3, Ljava/lang/Double;

    .line 760
    .line 761
    invoke-virtual {v3}, Ljava/lang/Double;->doubleValue()D

    .line 762
    .line 763
    .line 764
    move-result-wide v6

    .line 765
    move-object v3, v1

    .line 766
    check-cast v3, Ljava/lang/Double;

    .line 767
    .line 768
    invoke-virtual {v3}, Ljava/lang/Double;->doubleValue()D

    .line 769
    .line 770
    .line 771
    move-result-wide v8

    .line 772
    cmpl-double v3, v6, v8

    .line 773
    .line 774
    if-gtz v3, :cond_11

    .line 775
    .line 776
    :goto_5
    check-cast v2, Ljava/lang/Double;

    .line 777
    .line 778
    invoke-virtual {v2}, Ljava/lang/Double;->doubleValue()D

    .line 779
    .line 780
    .line 781
    move-result-wide v2

    .line 782
    invoke-static {v2, v3}, Ljava/lang/Math;->floor(D)D

    .line 783
    .line 784
    .line 785
    move-result-wide v2

    .line 786
    double-to-int v2, v2

    .line 787
    iput v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->i:I

    .line 788
    .line 789
    check-cast v1, Ljava/lang/Double;

    .line 790
    .line 791
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 792
    .line 793
    .line 794
    move-result-wide v1

    .line 795
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    .line 796
    .line 797
    .line 798
    move-result-wide v1

    .line 799
    double-to-int v1, v1

    .line 800
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 801
    .line 802
    goto :goto_7

    .line 803
    :cond_11
    new-instance v0, Ljr;

    .line 804
    .line 805
    const-string v1, "minimumFractionDigits is greater than maximumFractionDigits"

    .line 806
    .line 807
    const/4 v2, 0x5

    .line 808
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 809
    .line 810
    .line 811
    throw v0

    .line 812
    :cond_12
    move-object/from16 v26, v8

    .line 813
    .line 814
    goto/16 :goto_4

    .line 815
    .line 816
    :goto_6
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 817
    .line 818
    move-object/from16 v1, v28

    .line 819
    .line 820
    invoke-static {v1, v10, v2, v14, v2}, Lxu3;->a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;

    .line 821
    .line 822
    .line 823
    move-result-object v1

    .line 824
    invoke-static {v12, v3, v1, v14, v14}, Lxu3;->a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;

    .line 825
    .line 826
    .line 827
    move-result-object v2

    .line 828
    check-cast v1, Ljava/lang/Double;

    .line 829
    .line 830
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 831
    .line 832
    .line 833
    move-result-wide v6

    .line 834
    invoke-static {v6, v7}, Ljava/lang/Math;->floor(D)D

    .line 835
    .line 836
    .line 837
    move-result-wide v6

    .line 838
    double-to-int v1, v6

    .line 839
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->k:I

    .line 840
    .line 841
    check-cast v2, Ljava/lang/Double;

    .line 842
    .line 843
    invoke-virtual {v2}, Ljava/lang/Double;->doubleValue()D

    .line 844
    .line 845
    .line 846
    move-result-wide v1

    .line 847
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    .line 848
    .line 849
    .line 850
    move-result-wide v1

    .line 851
    double-to-int v1, v1

    .line 852
    iput v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->l:I

    .line 853
    .line 854
    :goto_7
    const-string v1, "compactDisplay"

    .line 855
    .line 856
    move-object/from16 v3, v19

    .line 857
    .line 858
    move-object/from16 v2, v25

    .line 859
    .line 860
    filled-new-array {v3, v2}, [Ljava/lang/String;

    .line 861
    .line 862
    .line 863
    move-result-object v2

    .line 864
    move-object/from16 v6, v26

    .line 865
    .line 866
    const/4 v15, 0x2

    .line 867
    invoke-static {v6, v1, v15, v2, v3}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 868
    .line 869
    .line 870
    move-result-object v1

    .line 871
    iget-object v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 872
    .line 873
    if-ne v2, v4, :cond_13

    .line 874
    .line 875
    const-class v2, Lsa1;

    .line 876
    .line 877
    check-cast v1, Ljava/lang/String;

    .line 878
    .line 879
    invoke-static {v2, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 880
    .line 881
    .line 882
    move-result-object v1

    .line 883
    check-cast v1, Lsa1;

    .line 884
    .line 885
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->s:Lsa1;

    .line 886
    .line 887
    :cond_13
    const-string v1, "useGrouping"

    .line 888
    .line 889
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 890
    .line 891
    const/4 v3, 0x1

    .line 892
    invoke-static {v6, v1, v3, v11, v2}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 893
    .line 894
    .line 895
    move-result-object v1

    .line 896
    check-cast v1, Ljava/lang/Boolean;

    .line 897
    .line 898
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 899
    .line 900
    .line 901
    move-result v1

    .line 902
    iput-boolean v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->g:Z

    .line 903
    .line 904
    const-string v1, "always"

    .line 905
    .line 906
    const-string v2, "exceptZero"

    .line 907
    .line 908
    const-string v3, "auto"

    .line 909
    .line 910
    const-string v7, "never"

    .line 911
    .line 912
    filled-new-array {v3, v7, v1, v2}, [Ljava/lang/String;

    .line 913
    .line 914
    .line 915
    move-result-object v1

    .line 916
    const-string v2, "signDisplay"

    .line 917
    .line 918
    const/4 v15, 0x2

    .line 919
    invoke-static {v6, v2, v15, v1, v3}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 920
    .line 921
    .line 922
    move-result-object v1

    .line 923
    const-class v2, Lwa1;

    .line 924
    .line 925
    check-cast v1, Ljava/lang/String;

    .line 926
    .line 927
    invoke-static {v2, v1}, Lxu3;->d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;

    .line 928
    .line 929
    .line 930
    move-result-object v1

    .line 931
    check-cast v1, Lwa1;

    .line 932
    .line 933
    iput-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->n:Lwa1;

    .line 934
    .line 935
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->t:Lln1;

    .line 936
    .line 937
    iget-boolean v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->p:Z

    .line 938
    .line 939
    const-string v3, ""

    .line 940
    .line 941
    if-eqz v2, :cond_14

    .line 942
    .line 943
    move-object v2, v3

    .line 944
    goto :goto_8

    .line 945
    :cond_14
    iget-object v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->q:Ljava/lang/String;

    .line 946
    .line 947
    :goto_8
    iget-object v6, v0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 948
    .line 949
    iget-object v7, v0, Lcom/facebook/hermes/intl/NumberFormat;->d:Lua1;

    .line 950
    .line 951
    iget-object v8, v0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 952
    .line 953
    iget-object v9, v0, Lcom/facebook/hermes/intl/NumberFormat;->s:Lsa1;

    .line 954
    .line 955
    const-string v10, "Invalid numbering system: "

    .line 956
    .line 957
    invoke-virtual {v2}, Ljava/lang/String;->isEmpty()Z

    .line 958
    .line 959
    .line 960
    move-result v11

    .line 961
    if-nez v11, :cond_16

    .line 962
    .line 963
    :try_start_1
    invoke-static {v2}, Landroid/icu/text/NumberingSystem;->getInstanceByName(Ljava/lang/String;)Landroid/icu/text/NumberingSystem;

    .line 964
    .line 965
    .line 966
    move-result-object v11
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1

    .line 967
    if-eqz v11, :cond_15

    .line 968
    .line 969
    new-instance v10, Ljava/util/ArrayList;

    .line 970
    .line 971
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 972
    .line 973
    .line 974
    invoke-virtual {v10, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 975
    .line 976
    .line 977
    move-object/from16 v2, v24

    .line 978
    .line 979
    invoke-virtual {v1, v2, v10}, Lln1;->d(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 980
    .line 981
    .line 982
    goto :goto_9

    .line 983
    :cond_15
    new-instance v0, Ljr;

    .line 984
    .line 985
    invoke-virtual {v10, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 986
    .line 987
    .line 988
    move-result-object v1

    .line 989
    const/4 v3, 0x5

    .line 990
    invoke-direct {v0, v1, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 991
    .line 992
    .line 993
    throw v0

    .line 994
    :catch_1
    const/4 v3, 0x5

    .line 995
    new-instance v0, Ljr;

    .line 996
    .line 997
    invoke-virtual {v10, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 998
    .line 999
    .line 1000
    move-result-object v1

    .line 1001
    invoke-direct {v0, v1, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1002
    .line 1003
    .line 1004
    throw v0

    .line 1005
    :cond_16
    :goto_9
    const/4 v2, 0x4

    .line 1006
    if-ne v8, v4, :cond_1a

    .line 1007
    .line 1008
    sget-object v4, Lxa1;->W:Lxa1;

    .line 1009
    .line 1010
    if-eq v6, v4, :cond_17

    .line 1011
    .line 1012
    move-object/from16 v4, v23

    .line 1013
    .line 1014
    if-eq v6, v4, :cond_18

    .line 1015
    .line 1016
    :goto_a
    move-object/from16 v9, v22

    .line 1017
    .line 1018
    goto :goto_c

    .line 1019
    :cond_17
    move-object/from16 v4, v23

    .line 1020
    .line 1021
    :cond_18
    sget-object v5, Lsa1;->W:Lsa1;

    .line 1022
    .line 1023
    if-ne v9, v5, :cond_19

    .line 1024
    .line 1025
    sget-object v5, Landroid/icu/text/CompactDecimalFormat$CompactStyle;->SHORT:Landroid/icu/text/CompactDecimalFormat$CompactStyle;

    .line 1026
    .line 1027
    goto :goto_b

    .line 1028
    :cond_19
    sget-object v5, Landroid/icu/text/CompactDecimalFormat$CompactStyle;->LONG:Landroid/icu/text/CompactDecimalFormat$CompactStyle;

    .line 1029
    .line 1030
    :goto_b
    invoke-virtual {v1}, Lln1;->b()V

    .line 1031
    .line 1032
    .line 1033
    iget-object v7, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1034
    .line 1035
    invoke-static {v7, v5}, Landroid/icu/text/CompactDecimalFormat;->getInstance(Landroid/icu/util/ULocale;Landroid/icu/text/CompactDecimalFormat$CompactStyle;)Landroid/icu/text/CompactDecimalFormat;

    .line 1036
    .line 1037
    .line 1038
    move-result-object v5

    .line 1039
    move-object/from16 v9, v22

    .line 1040
    .line 1041
    iput-object v5, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1042
    .line 1043
    iput-object v5, v9, Lcd0;->W:Ljava/lang/Object;

    .line 1044
    .line 1045
    iput-object v1, v9, Lcd0;->Y:Ljava/lang/Object;

    .line 1046
    .line 1047
    iput-object v6, v9, Lcd0;->Z:Ljava/lang/Object;

    .line 1048
    .line 1049
    invoke-virtual {v5, v2}, Landroid/icu/text/NumberFormat;->setRoundingMode(I)V

    .line 1050
    .line 1051
    .line 1052
    goto :goto_e

    .line 1053
    :cond_1a
    move-object/from16 v4, v23

    .line 1054
    .line 1055
    goto :goto_a

    .line 1056
    :goto_c
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 1057
    .line 1058
    .line 1059
    move-result v10

    .line 1060
    const/4 v11, 0x1

    .line 1061
    if-eq v10, v11, :cond_1f

    .line 1062
    .line 1063
    const/4 v15, 0x2

    .line 1064
    if-eq v10, v15, :cond_1c

    .line 1065
    .line 1066
    sget-object v7, Lva1;->W:Lva1;

    .line 1067
    .line 1068
    if-eq v8, v7, :cond_1b

    .line 1069
    .line 1070
    if-eq v8, v5, :cond_1b

    .line 1071
    .line 1072
    const/4 v7, 0x0

    .line 1073
    goto :goto_d

    .line 1074
    :cond_1b
    const/4 v7, 0x3

    .line 1075
    goto :goto_d

    .line 1076
    :cond_1c
    sget-object v10, Lua1;->X:Lua1;

    .line 1077
    .line 1078
    if-ne v7, v10, :cond_1d

    .line 1079
    .line 1080
    const/4 v7, 0x7

    .line 1081
    goto :goto_d

    .line 1082
    :cond_1d
    move-object/from16 v10, v18

    .line 1083
    .line 1084
    if-ne v7, v10, :cond_1e

    .line 1085
    .line 1086
    const/4 v7, 0x1

    .line 1087
    goto :goto_d

    .line 1088
    :cond_1e
    new-instance v0, Ljr;

    .line 1089
    .line 1090
    const-string v1, "Unrecognized formatting style requested."

    .line 1091
    .line 1092
    const/4 v2, 0x5

    .line 1093
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1094
    .line 1095
    .line 1096
    throw v0

    .line 1097
    :cond_1f
    const/4 v7, 0x2

    .line 1098
    :goto_d
    invoke-virtual {v1}, Lln1;->b()V

    .line 1099
    .line 1100
    .line 1101
    iget-object v10, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1102
    .line 1103
    invoke-static {v10, v7}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;I)Landroid/icu/text/NumberFormat;

    .line 1104
    .line 1105
    .line 1106
    move-result-object v7

    .line 1107
    if-ne v8, v5, :cond_20

    .line 1108
    .line 1109
    const/4 v5, 0x3

    .line 1110
    invoke-virtual {v7, v5}, Landroid/icu/text/NumberFormat;->setMaximumIntegerDigits(I)V

    .line 1111
    .line 1112
    .line 1113
    :cond_20
    iput-object v7, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1114
    .line 1115
    iput-object v7, v9, Lcd0;->W:Ljava/lang/Object;

    .line 1116
    .line 1117
    iput-object v1, v9, Lcd0;->Y:Ljava/lang/Object;

    .line 1118
    .line 1119
    iput-object v6, v9, Lcd0;->Z:Ljava/lang/Object;

    .line 1120
    .line 1121
    invoke-virtual {v7, v2}, Landroid/icu/text/NumberFormat;->setRoundingMode(I)V

    .line 1122
    .line 1123
    .line 1124
    :goto_e
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->b:Ljava/lang/String;

    .line 1125
    .line 1126
    iget-object v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->c:Lta1;

    .line 1127
    .line 1128
    iget-object v5, v9, Lcd0;->Z:Ljava/lang/Object;

    .line 1129
    .line 1130
    check-cast v5, Lxa1;

    .line 1131
    .line 1132
    move-object/from16 v6, v21

    .line 1133
    .line 1134
    if-ne v5, v6, :cond_23

    .line 1135
    .line 1136
    invoke-static {v1}, Landroid/icu/util/Currency;->getInstance(Ljava/lang/String;)Landroid/icu/util/Currency;

    .line 1137
    .line 1138
    .line 1139
    move-result-object v5

    .line 1140
    iget-object v6, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1141
    .line 1142
    check-cast v6, Landroid/icu/text/NumberFormat;

    .line 1143
    .line 1144
    invoke-virtual {v6, v5}, Landroid/icu/text/NumberFormat;->setCurrency(Landroid/icu/util/Currency;)V

    .line 1145
    .line 1146
    .line 1147
    sget-object v6, Lta1;->X:Lta1;

    .line 1148
    .line 1149
    if-eq v2, v6, :cond_22

    .line 1150
    .line 1151
    iget-object v1, v9, Lcd0;->Y:Ljava/lang/Object;

    .line 1152
    .line 1153
    check-cast v1, Lln1;

    .line 1154
    .line 1155
    invoke-virtual {v1}, Lln1;->b()V

    .line 1156
    .line 1157
    .line 1158
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1159
    .line 1160
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 1161
    .line 1162
    .line 1163
    move-result v2

    .line 1164
    const/4 v6, 0x3

    .line 1165
    if-eq v2, v6, :cond_21

    .line 1166
    .line 1167
    const/4 v2, 0x0

    .line 1168
    :goto_f
    const/4 v6, 0x0

    .line 1169
    goto :goto_10

    .line 1170
    :cond_21
    const/4 v2, 0x1

    .line 1171
    goto :goto_f

    .line 1172
    :goto_10
    invoke-virtual {v5, v1, v2, v6}, Landroid/icu/util/Currency;->getName(Landroid/icu/util/ULocale;I[Z)Ljava/lang/String;

    .line 1173
    .line 1174
    .line 1175
    move-result-object v1

    .line 1176
    :cond_22
    iget-object v2, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1177
    .line 1178
    check-cast v2, Landroid/icu/text/NumberFormat;

    .line 1179
    .line 1180
    instance-of v5, v2, Landroid/icu/text/DecimalFormat;

    .line 1181
    .line 1182
    if-eqz v5, :cond_23

    .line 1183
    .line 1184
    check-cast v2, Landroid/icu/text/DecimalFormat;

    .line 1185
    .line 1186
    invoke-virtual {v2}, Landroid/icu/text/DecimalFormat;->getDecimalFormatSymbols()Landroid/icu/text/DecimalFormatSymbols;

    .line 1187
    .line 1188
    .line 1189
    move-result-object v5

    .line 1190
    invoke-virtual {v5, v1}, Landroid/icu/text/DecimalFormatSymbols;->setCurrencySymbol(Ljava/lang/String;)V

    .line 1191
    .line 1192
    .line 1193
    invoke-virtual {v2, v5}, Landroid/icu/text/DecimalFormat;->setDecimalFormatSymbols(Landroid/icu/text/DecimalFormatSymbols;)V

    .line 1194
    .line 1195
    .line 1196
    :cond_23
    iget-boolean v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->g:Z

    .line 1197
    .line 1198
    iget-object v2, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1199
    .line 1200
    check-cast v2, Landroid/icu/text/NumberFormat;

    .line 1201
    .line 1202
    invoke-virtual {v2, v1}, Landroid/icu/text/NumberFormat;->setGroupingUsed(Z)V

    .line 1203
    .line 1204
    .line 1205
    iget v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->h:I

    .line 1206
    .line 1207
    const/4 v2, -0x1

    .line 1208
    if-eq v1, v2, :cond_24

    .line 1209
    .line 1210
    iget-object v2, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1211
    .line 1212
    check-cast v2, Landroid/icu/text/NumberFormat;

    .line 1213
    .line 1214
    invoke-virtual {v2, v1}, Landroid/icu/text/NumberFormat;->setMinimumIntegerDigits(I)V

    .line 1215
    .line 1216
    .line 1217
    :cond_24
    iget v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 1218
    .line 1219
    iget v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->k:I

    .line 1220
    .line 1221
    iget v5, v0, Lcom/facebook/hermes/intl/NumberFormat;->l:I

    .line 1222
    .line 1223
    iget-object v6, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1224
    .line 1225
    check-cast v6, Landroid/icu/text/NumberFormat;

    .line 1226
    .line 1227
    instance-of v7, v6, Landroid/icu/text/DecimalFormat;

    .line 1228
    .line 1229
    if-eqz v7, :cond_28

    .line 1230
    .line 1231
    const/4 v11, 0x1

    .line 1232
    if-ne v1, v11, :cond_28

    .line 1233
    .line 1234
    check-cast v6, Landroid/icu/text/DecimalFormat;

    .line 1235
    .line 1236
    if-ltz v2, :cond_25

    .line 1237
    .line 1238
    invoke-virtual {v6, v2}, Landroid/icu/text/DecimalFormat;->setMinimumSignificantDigits(I)V

    .line 1239
    .line 1240
    .line 1241
    :cond_25
    if-ltz v5, :cond_26

    .line 1242
    .line 1243
    invoke-virtual {v6}, Landroid/icu/text/DecimalFormat;->getMinimumSignificantDigits()I

    .line 1244
    .line 1245
    .line 1246
    move-result v1

    .line 1247
    if-lt v5, v1, :cond_27

    .line 1248
    .line 1249
    invoke-virtual {v6, v5}, Landroid/icu/text/DecimalFormat;->setMaximumSignificantDigits(I)V

    .line 1250
    .line 1251
    .line 1252
    :cond_26
    const/4 v11, 0x1

    .line 1253
    goto :goto_11

    .line 1254
    :cond_27
    new-instance v0, Ljr;

    .line 1255
    .line 1256
    const-string v1, "maximumSignificantDigits should be at least equal to minimumSignificantDigits"

    .line 1257
    .line 1258
    const/4 v2, 0x5

    .line 1259
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1260
    .line 1261
    .line 1262
    throw v0

    .line 1263
    :goto_11
    invoke-virtual {v6, v11}, Landroid/icu/text/DecimalFormat;->setSignificantDigitsUsed(Z)V

    .line 1264
    .line 1265
    .line 1266
    :cond_28
    iget v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 1267
    .line 1268
    iget v2, v0, Lcom/facebook/hermes/intl/NumberFormat;->i:I

    .line 1269
    .line 1270
    iget v5, v0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 1271
    .line 1272
    const/4 v15, 0x2

    .line 1273
    if-ne v1, v15, :cond_2b

    .line 1274
    .line 1275
    if-ltz v2, :cond_29

    .line 1276
    .line 1277
    iget-object v1, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1278
    .line 1279
    check-cast v1, Landroid/icu/text/NumberFormat;

    .line 1280
    .line 1281
    invoke-virtual {v1, v2}, Landroid/icu/text/NumberFormat;->setMinimumFractionDigits(I)V

    .line 1282
    .line 1283
    .line 1284
    :cond_29
    if-ltz v5, :cond_2a

    .line 1285
    .line 1286
    iget-object v1, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1287
    .line 1288
    check-cast v1, Landroid/icu/text/NumberFormat;

    .line 1289
    .line 1290
    invoke-virtual {v1, v5}, Landroid/icu/text/NumberFormat;->setMaximumFractionDigits(I)V

    .line 1291
    .line 1292
    .line 1293
    :cond_2a
    iget-object v1, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1294
    .line 1295
    check-cast v1, Landroid/icu/text/NumberFormat;

    .line 1296
    .line 1297
    instance-of v2, v1, Landroid/icu/text/DecimalFormat;

    .line 1298
    .line 1299
    if-eqz v2, :cond_2b

    .line 1300
    .line 1301
    check-cast v1, Landroid/icu/text/DecimalFormat;

    .line 1302
    .line 1303
    const/4 v2, 0x0

    .line 1304
    invoke-virtual {v1, v2}, Landroid/icu/text/DecimalFormat;->setSignificantDigitsUsed(Z)V

    .line 1305
    .line 1306
    .line 1307
    :cond_2b
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->n:Lwa1;

    .line 1308
    .line 1309
    iget-object v2, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1310
    .line 1311
    check-cast v2, Landroid/icu/text/NumberFormat;

    .line 1312
    .line 1313
    instance-of v5, v2, Landroid/icu/text/DecimalFormat;

    .line 1314
    .line 1315
    if-eqz v5, :cond_32

    .line 1316
    .line 1317
    check-cast v2, Landroid/icu/text/DecimalFormat;

    .line 1318
    .line 1319
    invoke-virtual {v2}, Landroid/icu/text/DecimalFormat;->getDecimalFormatSymbols()Landroid/icu/text/DecimalFormatSymbols;

    .line 1320
    .line 1321
    .line 1322
    move-result-object v5

    .line 1323
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1324
    .line 1325
    const/16 v7, 0x1f

    .line 1326
    .line 1327
    if-lt v6, v7, :cond_2e

    .line 1328
    .line 1329
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 1330
    .line 1331
    .line 1332
    move-result v1

    .line 1333
    const/4 v11, 0x1

    .line 1334
    if-eq v1, v11, :cond_2d

    .line 1335
    .line 1336
    const/4 v15, 0x2

    .line 1337
    if-eq v1, v15, :cond_2c

    .line 1338
    .line 1339
    const/4 v6, 0x3

    .line 1340
    if-eq v1, v6, :cond_2d

    .line 1341
    .line 1342
    goto :goto_13

    .line 1343
    :cond_2c
    invoke-static {v2}, Lpe0;->w(Landroid/icu/text/DecimalFormat;)V

    .line 1344
    .line 1345
    .line 1346
    goto :goto_13

    .line 1347
    :cond_2d
    invoke-static {v2}, Lpe0;->D(Landroid/icu/text/DecimalFormat;)V

    .line 1348
    .line 1349
    .line 1350
    goto :goto_13

    .line 1351
    :cond_2e
    const/4 v6, 0x3

    .line 1352
    const/4 v11, 0x1

    .line 1353
    const/4 v15, 0x2

    .line 1354
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 1355
    .line 1356
    .line 1357
    move-result v1

    .line 1358
    if-eq v1, v11, :cond_30

    .line 1359
    .line 1360
    if-eq v1, v15, :cond_2f

    .line 1361
    .line 1362
    if-eq v1, v6, :cond_30

    .line 1363
    .line 1364
    goto :goto_13

    .line 1365
    :cond_2f
    invoke-virtual {v2, v3}, Landroid/icu/text/DecimalFormat;->setPositivePrefix(Ljava/lang/String;)V

    .line 1366
    .line 1367
    .line 1368
    invoke-virtual {v2, v3}, Landroid/icu/text/DecimalFormat;->setPositiveSuffix(Ljava/lang/String;)V

    .line 1369
    .line 1370
    .line 1371
    invoke-virtual {v2, v3}, Landroid/icu/text/DecimalFormat;->setNegativePrefix(Ljava/lang/String;)V

    .line 1372
    .line 1373
    .line 1374
    invoke-virtual {v2, v3}, Landroid/icu/text/DecimalFormat;->setNegativeSuffix(Ljava/lang/String;)V

    .line 1375
    .line 1376
    .line 1377
    goto :goto_13

    .line 1378
    :cond_30
    invoke-virtual {v2}, Landroid/icu/text/DecimalFormat;->getNegativePrefix()Ljava/lang/String;

    .line 1379
    .line 1380
    .line 1381
    move-result-object v1

    .line 1382
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    .line 1383
    .line 1384
    .line 1385
    move-result v1

    .line 1386
    if-nez v1, :cond_31

    .line 1387
    .line 1388
    new-instance v1, Ljava/lang/String;

    .line 1389
    .line 1390
    invoke-virtual {v5}, Landroid/icu/text/DecimalFormatSymbols;->getPlusSign()C

    .line 1391
    .line 1392
    .line 1393
    move-result v3

    .line 1394
    const/4 v11, 0x1

    .line 1395
    new-array v6, v11, [C

    .line 1396
    .line 1397
    const/4 v7, 0x0

    .line 1398
    aput-char v3, v6, v7

    .line 1399
    .line 1400
    invoke-direct {v1, v6}, Ljava/lang/String;-><init>([C)V

    .line 1401
    .line 1402
    .line 1403
    invoke-virtual {v2, v1}, Landroid/icu/text/DecimalFormat;->setPositivePrefix(Ljava/lang/String;)V

    .line 1404
    .line 1405
    .line 1406
    goto :goto_12

    .line 1407
    :cond_31
    const/4 v7, 0x0

    .line 1408
    const/4 v11, 0x1

    .line 1409
    :goto_12
    invoke-virtual {v2}, Landroid/icu/text/DecimalFormat;->getNegativeSuffix()Ljava/lang/String;

    .line 1410
    .line 1411
    .line 1412
    move-result-object v1

    .line 1413
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    .line 1414
    .line 1415
    .line 1416
    move-result v1

    .line 1417
    if-nez v1, :cond_32

    .line 1418
    .line 1419
    new-instance v1, Ljava/lang/String;

    .line 1420
    .line 1421
    invoke-virtual {v5}, Landroid/icu/text/DecimalFormatSymbols;->getPlusSign()C

    .line 1422
    .line 1423
    .line 1424
    move-result v3

    .line 1425
    new-array v5, v11, [C

    .line 1426
    .line 1427
    aput-char v3, v5, v7

    .line 1428
    .line 1429
    invoke-direct {v1, v5}, Ljava/lang/String;-><init>([C)V

    .line 1430
    .line 1431
    .line 1432
    invoke-virtual {v2, v1}, Landroid/icu/text/DecimalFormat;->setPositiveSuffix(Ljava/lang/String;)V

    .line 1433
    .line 1434
    .line 1435
    :cond_32
    :goto_13
    iget-object v1, v0, Lcom/facebook/hermes/intl/NumberFormat;->e:Ljava/lang/String;

    .line 1436
    .line 1437
    iget-object v0, v0, Lcom/facebook/hermes/intl/NumberFormat;->f:Lya1;

    .line 1438
    .line 1439
    iget-object v2, v9, Lcd0;->Z:Ljava/lang/Object;

    .line 1440
    .line 1441
    check-cast v2, Lxa1;

    .line 1442
    .line 1443
    if-ne v2, v4, :cond_38

    .line 1444
    .line 1445
    invoke-static {}, Landroid/icu/util/MeasureUnit;->getAvailable()Ljava/util/Set;

    .line 1446
    .line 1447
    .line 1448
    move-result-object v2

    .line 1449
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 1450
    .line 1451
    .line 1452
    move-result-object v2

    .line 1453
    :cond_33
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 1454
    .line 1455
    .line 1456
    move-result v3

    .line 1457
    if-eqz v3, :cond_37

    .line 1458
    .line 1459
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1460
    .line 1461
    .line 1462
    move-result-object v3

    .line 1463
    check-cast v3, Landroid/icu/util/MeasureUnit;

    .line 1464
    .line 1465
    invoke-virtual {v3}, Landroid/icu/util/MeasureUnit;->getSubtype()Ljava/lang/String;

    .line 1466
    .line 1467
    .line 1468
    move-result-object v4

    .line 1469
    invoke-virtual {v4, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1470
    .line 1471
    .line 1472
    move-result v4

    .line 1473
    if-nez v4, :cond_34

    .line 1474
    .line 1475
    invoke-virtual {v3}, Landroid/icu/util/MeasureUnit;->getSubtype()Ljava/lang/String;

    .line 1476
    .line 1477
    .line 1478
    move-result-object v4

    .line 1479
    new-instance v5, Ljava/lang/StringBuilder;

    .line 1480
    .line 1481
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 1482
    .line 1483
    .line 1484
    invoke-virtual {v3}, Landroid/icu/util/MeasureUnit;->getType()Ljava/lang/String;

    .line 1485
    .line 1486
    .line 1487
    move-result-object v6

    .line 1488
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1489
    .line 1490
    .line 1491
    const-string v6, "-"

    .line 1492
    .line 1493
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1494
    .line 1495
    .line 1496
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1497
    .line 1498
    .line 1499
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1500
    .line 1501
    .line 1502
    move-result-object v5

    .line 1503
    invoke-virtual {v4, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 1504
    .line 1505
    .line 1506
    move-result v4

    .line 1507
    if-eqz v4, :cond_33

    .line 1508
    .line 1509
    :cond_34
    iput-object v3, v9, Lcd0;->a0:Ljava/lang/Object;

    .line 1510
    .line 1511
    iget-object v1, v9, Lcd0;->Y:Ljava/lang/Object;

    .line 1512
    .line 1513
    check-cast v1, Lln1;

    .line 1514
    .line 1515
    invoke-virtual {v1}, Lln1;->b()V

    .line 1516
    .line 1517
    .line 1518
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 1519
    .line 1520
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 1521
    .line 1522
    .line 1523
    move-result v0

    .line 1524
    const/4 v11, 0x1

    .line 1525
    if-eq v0, v11, :cond_36

    .line 1526
    .line 1527
    const/4 v15, 0x2

    .line 1528
    if-eq v0, v15, :cond_35

    .line 1529
    .line 1530
    sget-object v0, Landroid/icu/text/MeasureFormat$FormatWidth;->SHORT:Landroid/icu/text/MeasureFormat$FormatWidth;

    .line 1531
    .line 1532
    goto :goto_14

    .line 1533
    :cond_35
    sget-object v0, Landroid/icu/text/MeasureFormat$FormatWidth;->WIDE:Landroid/icu/text/MeasureFormat$FormatWidth;

    .line 1534
    .line 1535
    goto :goto_14

    .line 1536
    :cond_36
    sget-object v0, Landroid/icu/text/MeasureFormat$FormatWidth;->NARROW:Landroid/icu/text/MeasureFormat$FormatWidth;

    .line 1537
    .line 1538
    :goto_14
    iget-object v2, v9, Lcd0;->X:Ljava/lang/Object;

    .line 1539
    .line 1540
    check-cast v2, Landroid/icu/text/NumberFormat;

    .line 1541
    .line 1542
    invoke-static {v1, v0, v2}, Landroid/icu/text/MeasureFormat;->getInstance(Landroid/icu/util/ULocale;Landroid/icu/text/MeasureFormat$FormatWidth;Landroid/icu/text/NumberFormat;)Landroid/icu/text/MeasureFormat;

    .line 1543
    .line 1544
    .line 1545
    move-result-object v0

    .line 1546
    iput-object v0, v9, Lcd0;->W:Ljava/lang/Object;

    .line 1547
    .line 1548
    return-void

    .line 1549
    :cond_37
    new-instance v0, Ljr;

    .line 1550
    .line 1551
    const-string v2, "Unknown unit: "

    .line 1552
    .line 1553
    invoke-static {v2, v1}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 1554
    .line 1555
    .line 1556
    move-result-object v1

    .line 1557
    const/4 v2, 0x5

    .line 1558
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1559
    .line 1560
    .line 1561
    throw v0

    .line 1562
    :cond_38
    return-void

    .line 1563
    :cond_39
    move/from16 v2, v16

    .line 1564
    .line 1565
    new-instance v0, Ljr;

    .line 1566
    .line 1567
    const-string v1, "Malformed unit identifier !"

    .line 1568
    .line 1569
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1570
    .line 1571
    .line 1572
    throw v0

    .line 1573
    :cond_3a
    move v2, v13

    .line 1574
    new-instance v0, Ljr;

    .line 1575
    .line 1576
    const-string v1, "Malformed currency code !"

    .line 1577
    .line 1578
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 1579
    .line 1580
    .line 1581
    throw v0
.end method

.method public static a(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 8
    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-ge v1, v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0, v1}, Ljava/lang/String;->charAt(I)C

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    const/16 v3, 0x61

    .line 22
    .line 23
    if-lt v2, v3, :cond_0

    .line 24
    .line 25
    const/16 v3, 0x7a

    .line 26
    .line 27
    if-gt v2, v3, :cond_0

    .line 28
    .line 29
    add-int/lit8 v2, v2, -0x20

    .line 30
    .line 31
    int-to-char v2, v2

    .line 32
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    goto :goto_1

    .line 36
    :cond_0
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    :goto_1
    add-int/lit8 v1, v1, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0
.end method

.method public static supportedLocalesOf(Ljava/util/List;Ljava/util/Map;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;)",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    check-cast p1, Ljava/util/Map;

    .line 2
    .line 3
    const-string v0, "localeMatcher"

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    sget-object v2, Lif1;->c:[Ljava/lang/String;

    .line 7
    .line 8
    const-string v3, "best fit"

    .line 9
    .line 10
    invoke-static {p1, v0, v1, v2, v3}, Lxu3;->b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    check-cast p1, Ljava/lang/String;

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    new-array v0, v0, [Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {p1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    invoke-interface {p0, v0}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast p0, [Ljava/lang/String;

    .line 33
    .line 34
    invoke-static {p0}, Lvi3;->d([Ljava/lang/String;)[Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_0
    invoke-interface {p0, v0}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, [Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {p0}, Lvi3;->g([Ljava/lang/String;)[Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-static {p0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method


# virtual methods
.method public format(D)Ljava/lang/String;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/facebook/hermes/intl/NumberFormat;->o:Lcd0;

    .line 2
    .line 3
    :try_start_0
    iget-object v0, p0, Lcd0;->W:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Landroid/icu/text/UFormat;

    .line 6
    .line 7
    instance-of v1, v0, Landroid/icu/text/MeasureFormat;

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    iget-object v1, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v1, Landroid/icu/util/MeasureUnit;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    new-instance v1, Landroid/icu/util/Measure;

    .line 18
    .line 19
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    iget-object p0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Landroid/icu/util/MeasureUnit;

    .line 26
    .line 27
    invoke-direct {v1, v2, p0}, Landroid/icu/util/Measure;-><init>(Ljava/lang/Number;Landroid/icu/util/MeasureUnit;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/text/Format;->format(Ljava/lang/Object;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :cond_0
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {v0, p0}, Ljava/text/Format;->format(Ljava/lang/Object;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    return-object p0

    .line 44
    :catch_0
    :try_start_1
    invoke-static {}, Landroid/icu/util/ULocale;->getDefault()Landroid/icu/util/ULocale;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-static {p0}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberFormat;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0, p1, p2}, Landroid/icu/text/NumberFormat;->format(D)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1

    .line 56
    goto :goto_0

    .line 57
    :catch_1
    const-string p0, "en"

    .line 58
    .line 59
    invoke-static {p0}, Landroid/icu/util/ULocale;->forLanguageTag(Ljava/lang/String;)Landroid/icu/util/ULocale;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-static {p0}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberFormat;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0, p1, p2}, Landroid/icu/text/NumberFormat;->format(D)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    :goto_0
    return-object p0
.end method

.method public formatToParts(D)Ljava/util/List;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Ljava/util/List<",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;>;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/facebook/hermes/intl/NumberFormat;->o:Lcd0;

    .line 7
    .line 8
    const-string v1, "en"

    .line 9
    .line 10
    :try_start_0
    iget-object v2, p0, Lcd0;->W:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v2, Landroid/icu/text/UFormat;

    .line 13
    .line 14
    instance-of v3, v2, Landroid/icu/text/MeasureFormat;

    .line 15
    .line 16
    if-eqz v3, :cond_0

    .line 17
    .line 18
    iget-object v3, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v3, Landroid/icu/util/MeasureUnit;

    .line 21
    .line 22
    if-eqz v3, :cond_0

    .line 23
    .line 24
    new-instance v3, Landroid/icu/util/Measure;

    .line 25
    .line 26
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    iget-object p0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Landroid/icu/util/MeasureUnit;

    .line 33
    .line 34
    invoke-direct {v3, v4, p0}, Landroid/icu/util/Measure;-><init>(Ljava/lang/Number;Landroid/icu/util/MeasureUnit;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2, v3}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    goto :goto_0

    .line 42
    :cond_0
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-virtual {v2, p0}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 50
    goto :goto_0

    .line 51
    :catch_0
    invoke-static {v1}, Landroid/icu/util/ULocale;->forLanguageTag(Ljava/lang/String;)Landroid/icu/util/ULocale;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {p0}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberFormat;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {p0, v1}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    goto :goto_0

    .line 68
    :catch_1
    :try_start_1
    invoke-static {}, Landroid/icu/util/ULocale;->getDefault()Landroid/icu/util/ULocale;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-static {p0}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberFormat;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    invoke-virtual {p0, v2}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 81
    .line 82
    .line 83
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_2

    .line 84
    goto :goto_0

    .line 85
    :catch_2
    invoke-static {v1}, Landroid/icu/util/ULocale;->forLanguageTag(Ljava/lang/String;)Landroid/icu/util/ULocale;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    invoke-static {p0}, Landroid/icu/text/NumberFormat;->getInstance(Landroid/icu/util/ULocale;)Landroid/icu/text/NumberFormat;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-virtual {p0, v1}, Ljava/text/Format;->formatToCharacterIterator(Ljava/lang/Object;)Ljava/text/AttributedCharacterIterator;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    :goto_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 104
    .line 105
    .line 106
    invoke-interface {p0}, Ljava/text/CharacterIterator;->first()C

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    :goto_1
    const v3, 0xffff

    .line 111
    .line 112
    .line 113
    if-eq v2, v3, :cond_11

    .line 114
    .line 115
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    invoke-interface {p0}, Ljava/text/CharacterIterator;->getIndex()I

    .line 119
    .line 120
    .line 121
    move-result v2

    .line 122
    add-int/lit8 v2, v2, 0x1

    .line 123
    .line 124
    invoke-interface {p0}, Ljava/text/AttributedCharacterIterator;->getRunLimit()I

    .line 125
    .line 126
    .line 127
    move-result v3

    .line 128
    if-ne v2, v3, :cond_10

    .line 129
    .line 130
    invoke-interface {p0}, Ljava/text/AttributedCharacterIterator;->getAttributes()Ljava/util/Map;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    invoke-interface {v2}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 135
    .line 136
    .line 137
    move-result-object v2

    .line 138
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 139
    .line 140
    .line 141
    move-result-object v2

    .line 142
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 143
    .line 144
    .line 145
    move-result v3

    .line 146
    const-string v4, "literal"

    .line 147
    .line 148
    if-eqz v3, :cond_f

    .line 149
    .line 150
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object v2

    .line 154
    check-cast v2, Ljava/text/AttributedCharacterIterator$Attribute;

    .line 155
    .line 156
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->SIGN:Landroid/icu/text/NumberFormat$Field;

    .line 157
    .line 158
    if-ne v2, v3, :cond_2

    .line 159
    .line 160
    const-wide/16 v2, 0x0

    .line 161
    .line 162
    invoke-static {p1, p2, v2, v3}, Ljava/lang/Double;->compare(DD)I

    .line 163
    .line 164
    .line 165
    move-result v2

    .line 166
    if-ltz v2, :cond_1

    .line 167
    .line 168
    const-string v4, "plusSign"

    .line 169
    .line 170
    goto/16 :goto_2

    .line 171
    .line 172
    :cond_1
    const-string v4, "minusSign"

    .line 173
    .line 174
    goto/16 :goto_2

    .line 175
    .line 176
    :cond_2
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->INTEGER:Landroid/icu/text/NumberFormat$Field;

    .line 177
    .line 178
    if-ne v2, v3, :cond_5

    .line 179
    .line 180
    invoke-static {p1, p2}, Ljava/lang/Double;->isNaN(D)Z

    .line 181
    .line 182
    .line 183
    move-result v2

    .line 184
    if-eqz v2, :cond_3

    .line 185
    .line 186
    const-string v4, "nan"

    .line 187
    .line 188
    goto :goto_2

    .line 189
    :cond_3
    invoke-static {p1, p2}, Ljava/lang/Double;->isInfinite(D)Z

    .line 190
    .line 191
    .line 192
    move-result v2

    .line 193
    if-eqz v2, :cond_4

    .line 194
    .line 195
    const-string v4, "infinity"

    .line 196
    .line 197
    goto :goto_2

    .line 198
    :cond_4
    const-string v4, "integer"

    .line 199
    .line 200
    goto :goto_2

    .line 201
    :cond_5
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->FRACTION:Landroid/icu/text/NumberFormat$Field;

    .line 202
    .line 203
    if-ne v2, v3, :cond_6

    .line 204
    .line 205
    const-string v4, "fraction"

    .line 206
    .line 207
    goto :goto_2

    .line 208
    :cond_6
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->EXPONENT:Landroid/icu/text/NumberFormat$Field;

    .line 209
    .line 210
    if-ne v2, v3, :cond_7

    .line 211
    .line 212
    const-string v4, "exponentInteger"

    .line 213
    .line 214
    goto :goto_2

    .line 215
    :cond_7
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->EXPONENT_SIGN:Landroid/icu/text/NumberFormat$Field;

    .line 216
    .line 217
    if-ne v2, v3, :cond_8

    .line 218
    .line 219
    const-string v4, "exponentMinusSign"

    .line 220
    .line 221
    goto :goto_2

    .line 222
    :cond_8
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->EXPONENT_SYMBOL:Landroid/icu/text/NumberFormat$Field;

    .line 223
    .line 224
    if-ne v2, v3, :cond_9

    .line 225
    .line 226
    const-string v4, "exponentSeparator"

    .line 227
    .line 228
    goto :goto_2

    .line 229
    :cond_9
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->DECIMAL_SEPARATOR:Landroid/icu/text/NumberFormat$Field;

    .line 230
    .line 231
    if-ne v2, v3, :cond_a

    .line 232
    .line 233
    const-string v4, "decimal"

    .line 234
    .line 235
    goto :goto_2

    .line 236
    :cond_a
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->GROUPING_SEPARATOR:Landroid/icu/text/NumberFormat$Field;

    .line 237
    .line 238
    if-ne v2, v3, :cond_b

    .line 239
    .line 240
    const-string v4, "group"

    .line 241
    .line 242
    goto :goto_2

    .line 243
    :cond_b
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->PERCENT:Landroid/icu/text/NumberFormat$Field;

    .line 244
    .line 245
    if-ne v2, v3, :cond_c

    .line 246
    .line 247
    const-string v4, "percentSign"

    .line 248
    .line 249
    goto :goto_2

    .line 250
    :cond_c
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->PERMILLE:Landroid/icu/text/NumberFormat$Field;

    .line 251
    .line 252
    if-ne v2, v3, :cond_d

    .line 253
    .line 254
    const-string v4, "permilleSign"

    .line 255
    .line 256
    goto :goto_2

    .line 257
    :cond_d
    sget-object v3, Landroid/icu/text/NumberFormat$Field;->CURRENCY:Landroid/icu/text/NumberFormat$Field;

    .line 258
    .line 259
    if-ne v2, v3, :cond_e

    .line 260
    .line 261
    const-string v4, "currency"

    .line 262
    .line 263
    goto :goto_2

    .line 264
    :cond_e
    invoke-virtual {v2}, Ljava/text/AttributedCharacterIterator$Attribute;->toString()Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v2

    .line 268
    const-string v3, "android.icu.text.NumberFormat$Field(compact)"

    .line 269
    .line 270
    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result v2

    .line 274
    if-eqz v2, :cond_f

    .line 275
    .line 276
    const-string v4, "compact"

    .line 277
    .line 278
    :cond_f
    :goto_2
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 279
    .line 280
    .line 281
    move-result-object v2

    .line 282
    const/4 v3, 0x0

    .line 283
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 284
    .line 285
    .line 286
    new-instance v3, Ljava/util/HashMap;

    .line 287
    .line 288
    invoke-direct {v3}, Ljava/util/HashMap;-><init>()V

    .line 289
    .line 290
    .line 291
    const-string v5, "type"

    .line 292
    .line 293
    invoke-virtual {v3, v5, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    const-string v4, "value"

    .line 297
    .line 298
    invoke-virtual {v3, v4, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 302
    .line 303
    .line 304
    :cond_10
    invoke-interface {p0}, Ljava/text/CharacterIterator;->next()C

    .line 305
    .line 306
    .line 307
    move-result v2

    .line 308
    goto/16 :goto_1

    .line 309
    .line 310
    :cond_11
    return-object v0
.end method

.method public resolvedOptions()Ljava/util/Map;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->u:Lln1;

    .line 7
    .line 8
    invoke-virtual {v1}, Lln1;->b()V

    .line 9
    .line 10
    .line 11
    iget-object v1, v1, Lln1;->a:Landroid/icu/util/ULocale;

    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/icu/util/ULocale;->toLanguageTag()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    const-string v2, "locale"

    .line 18
    .line 19
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    const-string v1, "numberingSystem"

    .line 23
    .line 24
    iget-object v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->q:Ljava/lang/String;

    .line 25
    .line 26
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->a:Lxa1;

    .line 30
    .line 31
    invoke-virtual {v1}, Lxa1;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    const-string v3, "style"

    .line 36
    .line 37
    invoke-virtual {v0, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    sget-object v2, Lxa1;->Y:Lxa1;

    .line 41
    .line 42
    if-ne v1, v2, :cond_0

    .line 43
    .line 44
    const-string v1, "currency"

    .line 45
    .line 46
    iget-object v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->b:Ljava/lang/String;

    .line 47
    .line 48
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->c:Lta1;

    .line 52
    .line 53
    invoke-virtual {v1}, Lta1;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    const-string v2, "currencyDisplay"

    .line 58
    .line 59
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->d:Lua1;

    .line 63
    .line 64
    invoke-virtual {v1}, Lua1;->toString()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    const-string v2, "currencySign"

    .line 69
    .line 70
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    sget-object v2, Lxa1;->Z:Lxa1;

    .line 75
    .line 76
    if-ne v1, v2, :cond_1

    .line 77
    .line 78
    const-string v1, "unit"

    .line 79
    .line 80
    iget-object v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->e:Ljava/lang/String;

    .line 81
    .line 82
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->f:Lya1;

    .line 86
    .line 87
    invoke-virtual {v1}, Lya1;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    const-string v2, "unitDisplay"

    .line 92
    .line 93
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    :cond_1
    :goto_0
    const/4 v1, -0x1

    .line 97
    iget v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->h:I

    .line 98
    .line 99
    if-eq v2, v1, :cond_2

    .line 100
    .line 101
    const-string v3, "minimumIntegerDigits"

    .line 102
    .line 103
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    invoke-virtual {v0, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    :cond_2
    const/4 v2, 0x1

    .line 111
    iget v3, p0, Lcom/facebook/hermes/intl/NumberFormat;->m:I

    .line 112
    .line 113
    if-ne v3, v2, :cond_4

    .line 114
    .line 115
    iget v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->l:I

    .line 116
    .line 117
    if-eq v2, v1, :cond_3

    .line 118
    .line 119
    const-string v3, "maximumSignificantDigits"

    .line 120
    .line 121
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 122
    .line 123
    .line 124
    move-result-object v2

    .line 125
    invoke-virtual {v0, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    :cond_3
    iget v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->k:I

    .line 129
    .line 130
    if-eq v2, v1, :cond_6

    .line 131
    .line 132
    const-string v1, "minimumSignificantDigits"

    .line 133
    .line 134
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 135
    .line 136
    .line 137
    move-result-object v2

    .line 138
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    goto :goto_1

    .line 142
    :cond_4
    const/4 v2, 0x2

    .line 143
    if-ne v3, v2, :cond_6

    .line 144
    .line 145
    iget v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->i:I

    .line 146
    .line 147
    if-eq v2, v1, :cond_5

    .line 148
    .line 149
    const-string v3, "minimumFractionDigits"

    .line 150
    .line 151
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 152
    .line 153
    .line 154
    move-result-object v2

    .line 155
    invoke-virtual {v0, v3, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    :cond_5
    iget v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->j:I

    .line 159
    .line 160
    if-eq v2, v1, :cond_6

    .line 161
    .line 162
    const-string v1, "maximumFractionDigits"

    .line 163
    .line 164
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 165
    .line 166
    .line 167
    move-result-object v2

    .line 168
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    :cond_6
    :goto_1
    iget-boolean v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->g:Z

    .line 172
    .line 173
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 174
    .line 175
    .line 176
    move-result-object v1

    .line 177
    const-string v2, "useGrouping"

    .line 178
    .line 179
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    const-string v1, "notation"

    .line 183
    .line 184
    iget-object v2, p0, Lcom/facebook/hermes/intl/NumberFormat;->r:Lva1;

    .line 185
    .line 186
    invoke-virtual {v2}, Lva1;->toString()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v3

    .line 190
    invoke-virtual {v0, v1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    sget-object v1, Lva1;->Y:Lva1;

    .line 194
    .line 195
    if-ne v2, v1, :cond_7

    .line 196
    .line 197
    iget-object v1, p0, Lcom/facebook/hermes/intl/NumberFormat;->s:Lsa1;

    .line 198
    .line 199
    invoke-virtual {v1}, Lsa1;->toString()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v1

    .line 203
    const-string v2, "compactDisplay"

    .line 204
    .line 205
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    :cond_7
    iget-object p0, p0, Lcom/facebook/hermes/intl/NumberFormat;->n:Lwa1;

    .line 209
    .line 210
    invoke-virtual {p0}, Lwa1;->toString()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object p0

    .line 214
    const-string v1, "signDisplay"

    .line 215
    .line 216
    invoke-virtual {v0, v1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    return-object v0
.end method
