.class public final Lxo0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final A:[B

.field public static final B:[B

.field public static final C:[B

.field public static final D:[B

.field public static final E:[B

.field public static final F:[B

.field public static final G:[B

.field public static final H:[B

.field public static final I:[B

.field public static final J:[B

.field public static final K:[B

.field public static final L:[B

.field public static final M:[B

.field public static final N:[B

.field public static final O:[B

.field public static final P:[B

.field public static final Q:[B

.field public static final R:[B

.field public static final S:[B

.field public static final T:[Ljava/lang/String;

.field public static final U:[I

.field public static final V:[B

.field public static final W:Luo0;

.field public static final X:[[Luo0;

.field public static final Y:[Luo0;

.field public static final Z:[Ljava/util/HashMap;

.field public static final a0:[Ljava/util/HashMap;

.field public static final b0:Ljava/util/Set;

.field public static final c0:Ljava/util/HashMap;

.field public static final d0:Ljava/nio/charset/Charset;

.field public static final e0:[B

.field public static final f0:[B

.field public static final g0:Ljava/util/regex/Pattern;

.field public static final h0:Ljava/util/regex/Pattern;

.field public static final i0:Ljava/util/regex/Pattern;

.field public static final v:Z

.field public static final w:Ljava/util/List;

.field public static final x:Ljava/util/List;

.field public static final y:[I

.field public static final z:[I


# instance fields
.field public a:Ljava/lang/String;

.field public b:Ljava/io/FileDescriptor;

.field public c:Landroid/content/res/AssetManager$AssetInputStream;

.field public d:I

.field public final e:Z

.field public final f:[Ljava/util/HashMap;

.field public final g:Ljava/util/HashSet;

.field public h:Ljava/nio/ByteOrder;

.field public i:Z

.field public j:Z

.field public k:Z

.field public l:I

.field public m:I

.field public n:[B

.field public o:I

.field public p:I

.field public q:I

.field public r:I

.field public s:I

.field public t:Lto0;

.field public u:Z


# direct methods
.method static constructor <clinit>()V
    .locals 145

    .line 1
    const/4 v0, 0x3

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    const-string v2, "ExifInterface"

    .line 7
    .line 8
    invoke-static {v2, v0}, Landroid/util/Log;->isLoggable(Ljava/lang/String;I)Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    sput-boolean v2, Lxo0;->v:Z

    .line 13
    .line 14
    const/4 v2, 0x1

    .line 15
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    const/4 v4, 0x6

    .line 20
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v5

    .line 24
    const/16 v6, 0x8

    .line 25
    .line 26
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v7

    .line 30
    filled-new-array {v3, v5, v1, v7}, [Ljava/lang/Integer;

    .line 31
    .line 32
    .line 33
    move-result-object v5

    .line 34
    invoke-static {v5}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    sput-object v5, Lxo0;->w:Ljava/util/List;

    .line 39
    .line 40
    const/4 v5, 0x2

    .line 41
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v8

    .line 45
    const/4 v9, 0x7

    .line 46
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object v10

    .line 50
    const/4 v11, 0x4

    .line 51
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 52
    .line 53
    .line 54
    move-result-object v12

    .line 55
    const/4 v13, 0x5

    .line 56
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v14

    .line 60
    filled-new-array {v8, v10, v12, v14}, [Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object v12

    .line 64
    invoke-static {v12}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object v12

    .line 68
    sput-object v12, Lxo0;->x:Ljava/util/List;

    .line 69
    .line 70
    filled-new-array {v6, v6, v6}, [I

    .line 71
    .line 72
    .line 73
    move-result-object v12

    .line 74
    sput-object v12, Lxo0;->y:[I

    .line 75
    .line 76
    filled-new-array {v6}, [I

    .line 77
    .line 78
    .line 79
    move-result-object v12

    .line 80
    sput-object v12, Lxo0;->z:[I

    .line 81
    .line 82
    new-array v12, v0, [B

    .line 83
    .line 84
    fill-array-data v12, :array_0

    .line 85
    .line 86
    .line 87
    sput-object v12, Lxo0;->A:[B

    .line 88
    .line 89
    new-array v12, v11, [B

    .line 90
    .line 91
    fill-array-data v12, :array_1

    .line 92
    .line 93
    .line 94
    sput-object v12, Lxo0;->B:[B

    .line 95
    .line 96
    new-array v12, v11, [B

    .line 97
    .line 98
    fill-array-data v12, :array_2

    .line 99
    .line 100
    .line 101
    sput-object v12, Lxo0;->C:[B

    .line 102
    .line 103
    new-array v12, v11, [B

    .line 104
    .line 105
    fill-array-data v12, :array_3

    .line 106
    .line 107
    .line 108
    sput-object v12, Lxo0;->D:[B

    .line 109
    .line 110
    new-array v12, v11, [B

    .line 111
    .line 112
    fill-array-data v12, :array_4

    .line 113
    .line 114
    .line 115
    sput-object v12, Lxo0;->E:[B

    .line 116
    .line 117
    new-array v12, v11, [B

    .line 118
    .line 119
    fill-array-data v12, :array_5

    .line 120
    .line 121
    .line 122
    sput-object v12, Lxo0;->F:[B

    .line 123
    .line 124
    new-array v12, v4, [B

    .line 125
    .line 126
    fill-array-data v12, :array_6

    .line 127
    .line 128
    .line 129
    sput-object v12, Lxo0;->G:[B

    .line 130
    .line 131
    const/16 v12, 0xa

    .line 132
    .line 133
    new-array v15, v12, [B

    .line 134
    .line 135
    fill-array-data v15, :array_7

    .line 136
    .line 137
    .line 138
    sput-object v15, Lxo0;->H:[B

    .line 139
    .line 140
    new-array v15, v6, [B

    .line 141
    .line 142
    fill-array-data v15, :array_8

    .line 143
    .line 144
    .line 145
    sput-object v15, Lxo0;->I:[B

    .line 146
    .line 147
    const-string v15, "XML:com.adobe.xmp\u0000\u0000\u0000\u0000\u0000"

    .line 148
    .line 149
    sget-object v12, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 150
    .line 151
    invoke-virtual {v15, v12}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 152
    .line 153
    .line 154
    move-result-object v12

    .line 155
    sput-object v12, Lxo0;->J:[B

    .line 156
    .line 157
    new-array v12, v11, [B

    .line 158
    .line 159
    fill-array-data v12, :array_9

    .line 160
    .line 161
    .line 162
    sput-object v12, Lxo0;->K:[B

    .line 163
    .line 164
    new-array v12, v11, [B

    .line 165
    .line 166
    fill-array-data v12, :array_a

    .line 167
    .line 168
    .line 169
    sput-object v12, Lxo0;->L:[B

    .line 170
    .line 171
    new-array v12, v11, [B

    .line 172
    .line 173
    fill-array-data v12, :array_b

    .line 174
    .line 175
    .line 176
    sput-object v12, Lxo0;->M:[B

    .line 177
    .line 178
    new-array v12, v0, [B

    .line 179
    .line 180
    fill-array-data v12, :array_c

    .line 181
    .line 182
    .line 183
    sput-object v12, Lxo0;->N:[B

    .line 184
    .line 185
    const-string v12, "VP8X"

    .line 186
    .line 187
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 188
    .line 189
    .line 190
    move-result-object v15

    .line 191
    invoke-virtual {v12, v15}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 192
    .line 193
    .line 194
    move-result-object v12

    .line 195
    sput-object v12, Lxo0;->O:[B

    .line 196
    .line 197
    const-string v12, "VP8L"

    .line 198
    .line 199
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 200
    .line 201
    .line 202
    move-result-object v15

    .line 203
    invoke-virtual {v12, v15}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 204
    .line 205
    .line 206
    move-result-object v12

    .line 207
    sput-object v12, Lxo0;->P:[B

    .line 208
    .line 209
    const-string v12, "VP8 "

    .line 210
    .line 211
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 212
    .line 213
    .line 214
    move-result-object v15

    .line 215
    invoke-virtual {v12, v15}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 216
    .line 217
    .line 218
    move-result-object v12

    .line 219
    sput-object v12, Lxo0;->Q:[B

    .line 220
    .line 221
    const-string v12, "ANIM"

    .line 222
    .line 223
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 224
    .line 225
    .line 226
    move-result-object v15

    .line 227
    invoke-virtual {v12, v15}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 228
    .line 229
    .line 230
    move-result-object v12

    .line 231
    sput-object v12, Lxo0;->R:[B

    .line 232
    .line 233
    const-string v12, "ANMF"

    .line 234
    .line 235
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 236
    .line 237
    .line 238
    move-result-object v15

    .line 239
    invoke-virtual {v12, v15}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 240
    .line 241
    .line 242
    move-result-object v12

    .line 243
    sput-object v12, Lxo0;->S:[B

    .line 244
    .line 245
    const-string v28, "DOUBLE"

    .line 246
    .line 247
    const-string v29, "IFD"

    .line 248
    .line 249
    const-string v16, ""

    .line 250
    .line 251
    const-string v17, "BYTE"

    .line 252
    .line 253
    const-string v18, "STRING"

    .line 254
    .line 255
    const-string v19, "USHORT"

    .line 256
    .line 257
    const-string v20, "ULONG"

    .line 258
    .line 259
    const-string v21, "URATIONAL"

    .line 260
    .line 261
    const-string v22, "SBYTE"

    .line 262
    .line 263
    const-string v23, "UNDEFINED"

    .line 264
    .line 265
    const-string v24, "SSHORT"

    .line 266
    .line 267
    const-string v25, "SLONG"

    .line 268
    .line 269
    const-string v26, "SRATIONAL"

    .line 270
    .line 271
    const-string v27, "SINGLE"

    .line 272
    .line 273
    filled-new-array/range {v16 .. v29}, [Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object v12

    .line 277
    sput-object v12, Lxo0;->T:[Ljava/lang/String;

    .line 278
    .line 279
    const/16 v12, 0xe

    .line 280
    .line 281
    new-array v15, v12, [I

    .line 282
    .line 283
    fill-array-data v15, :array_d

    .line 284
    .line 285
    .line 286
    sput-object v15, Lxo0;->U:[I

    .line 287
    .line 288
    new-array v15, v6, [B

    .line 289
    .line 290
    fill-array-data v15, :array_e

    .line 291
    .line 292
    .line 293
    sput-object v15, Lxo0;->V:[B

    .line 294
    .line 295
    new-instance v15, Luo0;

    .line 296
    .line 297
    const-string v12, "NewSubfileType"

    .line 298
    .line 299
    const/16 v6, 0xfe

    .line 300
    .line 301
    invoke-direct {v15, v12, v6, v11}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 302
    .line 303
    .line 304
    new-instance v6, Luo0;

    .line 305
    .line 306
    const-string v2, "SubfileType"

    .line 307
    .line 308
    const/16 v9, 0xff

    .line 309
    .line 310
    invoke-direct {v6, v2, v9, v11}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 311
    .line 312
    .line 313
    new-instance v9, Luo0;

    .line 314
    .line 315
    const/16 v4, 0x100

    .line 316
    .line 317
    const-string v13, "ImageWidth"

    .line 318
    .line 319
    invoke-direct {v9, v4, v0, v11, v13}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 320
    .line 321
    .line 322
    new-instance v13, Luo0;

    .line 323
    .line 324
    const/16 v4, 0x101

    .line 325
    .line 326
    const-string v5, "ImageLength"

    .line 327
    .line 328
    invoke-direct {v13, v4, v0, v11, v5}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 329
    .line 330
    .line 331
    new-instance v5, Luo0;

    .line 332
    .line 333
    const-string v4, "BitsPerSample"

    .line 334
    .line 335
    const/16 v11, 0x102

    .line 336
    .line 337
    invoke-direct {v5, v4, v11, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 338
    .line 339
    .line 340
    new-instance v11, Luo0;

    .line 341
    .line 342
    move-object/from16 v20, v5

    .line 343
    .line 344
    const-string v5, "Compression"

    .line 345
    .line 346
    move-object/from16 v17, v6

    .line 347
    .line 348
    const/16 v6, 0x103

    .line 349
    .line 350
    invoke-direct {v11, v5, v6, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 351
    .line 352
    .line 353
    new-instance v6, Luo0;

    .line 354
    .line 355
    move-object/from16 v18, v9

    .line 356
    .line 357
    const-string v9, "PhotometricInterpretation"

    .line 358
    .line 359
    move-object/from16 v21, v11

    .line 360
    .line 361
    const/16 v11, 0x106

    .line 362
    .line 363
    invoke-direct {v6, v9, v11, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 364
    .line 365
    .line 366
    new-instance v11, Luo0;

    .line 367
    .line 368
    const-string v0, "ImageDescription"

    .line 369
    .line 370
    move-object/from16 v22, v6

    .line 371
    .line 372
    const/16 v6, 0x10e

    .line 373
    .line 374
    move-object/from16 v19, v13

    .line 375
    .line 376
    const/4 v13, 0x2

    .line 377
    invoke-direct {v11, v0, v6, v13}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 378
    .line 379
    .line 380
    new-instance v6, Luo0;

    .line 381
    .line 382
    move-object/from16 v23, v11

    .line 383
    .line 384
    const-string v11, "Make"

    .line 385
    .line 386
    move-object/from16 v16, v15

    .line 387
    .line 388
    const/16 v15, 0x10f

    .line 389
    .line 390
    invoke-direct {v6, v11, v15, v13}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 391
    .line 392
    .line 393
    new-instance v15, Luo0;

    .line 394
    .line 395
    move-object/from16 v24, v6

    .line 396
    .line 397
    const-string v6, "Model"

    .line 398
    .line 399
    move-object/from16 v63, v7

    .line 400
    .line 401
    const/16 v7, 0x110

    .line 402
    .line 403
    invoke-direct {v15, v6, v7, v13}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 404
    .line 405
    .line 406
    new-instance v13, Luo0;

    .line 407
    .line 408
    const/16 v7, 0x111

    .line 409
    .line 410
    move-object/from16 v25, v15

    .line 411
    .line 412
    const-string v15, "StripOffsets"

    .line 413
    .line 414
    move-object/from16 v65, v1

    .line 415
    .line 416
    move-object/from16 v64, v10

    .line 417
    .line 418
    const/4 v1, 0x4

    .line 419
    const/4 v10, 0x3

    .line 420
    invoke-direct {v13, v7, v10, v1, v15}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 421
    .line 422
    .line 423
    new-instance v1, Luo0;

    .line 424
    .line 425
    const-string v7, "Orientation"

    .line 426
    .line 427
    move-object/from16 v26, v13

    .line 428
    .line 429
    const/16 v13, 0x112

    .line 430
    .line 431
    invoke-direct {v1, v7, v13, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 432
    .line 433
    .line 434
    new-instance v7, Luo0;

    .line 435
    .line 436
    const-string v13, "SamplesPerPixel"

    .line 437
    .line 438
    move-object/from16 v27, v1

    .line 439
    .line 440
    const/16 v1, 0x115

    .line 441
    .line 442
    invoke-direct {v7, v13, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 443
    .line 444
    .line 445
    new-instance v1, Luo0;

    .line 446
    .line 447
    move-object/from16 v28, v7

    .line 448
    .line 449
    const-string v7, "RowsPerStrip"

    .line 450
    .line 451
    move-object/from16 v66, v8

    .line 452
    .line 453
    const/16 v8, 0x116

    .line 454
    .line 455
    move-object/from16 v67, v3

    .line 456
    .line 457
    const/4 v3, 0x4

    .line 458
    invoke-direct {v1, v8, v10, v3, v7}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 459
    .line 460
    .line 461
    new-instance v7, Luo0;

    .line 462
    .line 463
    const-string v8, "StripByteCounts"

    .line 464
    .line 465
    move-object/from16 v29, v1

    .line 466
    .line 467
    const/16 v1, 0x117

    .line 468
    .line 469
    invoke-direct {v7, v1, v10, v3, v8}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 470
    .line 471
    .line 472
    new-instance v1, Luo0;

    .line 473
    .line 474
    const-string v3, "XResolution"

    .line 475
    .line 476
    const/16 v8, 0x11a

    .line 477
    .line 478
    const/4 v10, 0x5

    .line 479
    invoke-direct {v1, v3, v8, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 480
    .line 481
    .line 482
    new-instance v3, Luo0;

    .line 483
    .line 484
    const-string v8, "YResolution"

    .line 485
    .line 486
    move-object/from16 v31, v1

    .line 487
    .line 488
    const/16 v1, 0x11b

    .line 489
    .line 490
    invoke-direct {v3, v8, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 491
    .line 492
    .line 493
    new-instance v1, Luo0;

    .line 494
    .line 495
    const-string v8, "PlanarConfiguration"

    .line 496
    .line 497
    const/16 v10, 0x11c

    .line 498
    .line 499
    move-object/from16 v32, v3

    .line 500
    .line 501
    const/4 v3, 0x3

    .line 502
    invoke-direct {v1, v8, v10, v3}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 503
    .line 504
    .line 505
    new-instance v8, Luo0;

    .line 506
    .line 507
    const-string v10, "ResolutionUnit"

    .line 508
    .line 509
    move-object/from16 v33, v1

    .line 510
    .line 511
    const/16 v1, 0x128

    .line 512
    .line 513
    invoke-direct {v8, v10, v1, v3}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 514
    .line 515
    .line 516
    new-instance v1, Luo0;

    .line 517
    .line 518
    const-string v10, "TransferFunction"

    .line 519
    .line 520
    move-object/from16 v30, v7

    .line 521
    .line 522
    const/16 v7, 0x12d

    .line 523
    .line 524
    invoke-direct {v1, v10, v7, v3}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 525
    .line 526
    .line 527
    new-instance v3, Luo0;

    .line 528
    .line 529
    const-string v7, "Software"

    .line 530
    .line 531
    const/16 v10, 0x131

    .line 532
    .line 533
    move-object/from16 v35, v1

    .line 534
    .line 535
    const/4 v1, 0x2

    .line 536
    invoke-direct {v3, v7, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 537
    .line 538
    .line 539
    new-instance v7, Luo0;

    .line 540
    .line 541
    const-string v10, "DateTime"

    .line 542
    .line 543
    move-object/from16 v36, v3

    .line 544
    .line 545
    const/16 v3, 0x132

    .line 546
    .line 547
    invoke-direct {v7, v10, v3, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 548
    .line 549
    .line 550
    new-instance v3, Luo0;

    .line 551
    .line 552
    const-string v10, "Artist"

    .line 553
    .line 554
    move-object/from16 v37, v7

    .line 555
    .line 556
    const/16 v7, 0x13b

    .line 557
    .line 558
    invoke-direct {v3, v10, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 559
    .line 560
    .line 561
    new-instance v1, Luo0;

    .line 562
    .line 563
    const-string v7, "WhitePoint"

    .line 564
    .line 565
    const/16 v10, 0x13e

    .line 566
    .line 567
    move-object/from16 v38, v3

    .line 568
    .line 569
    const/4 v3, 0x5

    .line 570
    invoke-direct {v1, v7, v10, v3}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 571
    .line 572
    .line 573
    new-instance v7, Luo0;

    .line 574
    .line 575
    const-string v10, "PrimaryChromaticities"

    .line 576
    .line 577
    move-object/from16 v39, v1

    .line 578
    .line 579
    const/16 v1, 0x13f

    .line 580
    .line 581
    invoke-direct {v7, v10, v1, v3}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 582
    .line 583
    .line 584
    new-instance v1, Luo0;

    .line 585
    .line 586
    const-string v3, "SubIFDPointer"

    .line 587
    .line 588
    const/16 v10, 0x14a

    .line 589
    .line 590
    move-object/from16 v40, v7

    .line 591
    .line 592
    const/4 v7, 0x4

    .line 593
    invoke-direct {v1, v3, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 594
    .line 595
    .line 596
    new-instance v10, Luo0;

    .line 597
    .line 598
    move-object/from16 v41, v1

    .line 599
    .line 600
    const-string v1, "JPEGInterchangeFormat"

    .line 601
    .line 602
    move-object/from16 v34, v8

    .line 603
    .line 604
    const/16 v8, 0x201

    .line 605
    .line 606
    invoke-direct {v10, v1, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 607
    .line 608
    .line 609
    new-instance v1, Luo0;

    .line 610
    .line 611
    const-string v8, "JPEGInterchangeFormatLength"

    .line 612
    .line 613
    move-object/from16 v42, v10

    .line 614
    .line 615
    const/16 v10, 0x202

    .line 616
    .line 617
    invoke-direct {v1, v8, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 618
    .line 619
    .line 620
    new-instance v7, Luo0;

    .line 621
    .line 622
    const-string v8, "YCbCrCoefficients"

    .line 623
    .line 624
    const/16 v10, 0x211

    .line 625
    .line 626
    move-object/from16 v43, v1

    .line 627
    .line 628
    const/4 v1, 0x5

    .line 629
    invoke-direct {v7, v8, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 630
    .line 631
    .line 632
    new-instance v1, Luo0;

    .line 633
    .line 634
    const-string v8, "YCbCrSubSampling"

    .line 635
    .line 636
    const/16 v10, 0x212

    .line 637
    .line 638
    move-object/from16 v44, v7

    .line 639
    .line 640
    const/4 v7, 0x3

    .line 641
    invoke-direct {v1, v8, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 642
    .line 643
    .line 644
    new-instance v8, Luo0;

    .line 645
    .line 646
    const-string v10, "YCbCrPositioning"

    .line 647
    .line 648
    move-object/from16 v45, v1

    .line 649
    .line 650
    const/16 v1, 0x213

    .line 651
    .line 652
    invoke-direct {v8, v10, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 653
    .line 654
    .line 655
    new-instance v1, Luo0;

    .line 656
    .line 657
    const-string v7, "ReferenceBlackWhite"

    .line 658
    .line 659
    const/16 v10, 0x214

    .line 660
    .line 661
    move-object/from16 v46, v8

    .line 662
    .line 663
    const/4 v8, 0x5

    .line 664
    invoke-direct {v1, v7, v10, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 665
    .line 666
    .line 667
    new-instance v7, Luo0;

    .line 668
    .line 669
    const-string v8, "Copyright"

    .line 670
    .line 671
    const v10, 0x8298

    .line 672
    .line 673
    .line 674
    move-object/from16 v47, v1

    .line 675
    .line 676
    const/4 v1, 0x2

    .line 677
    invoke-direct {v7, v8, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 678
    .line 679
    .line 680
    new-instance v1, Luo0;

    .line 681
    .line 682
    const-string v8, "ExifIFDPointer"

    .line 683
    .line 684
    const v10, 0x8769

    .line 685
    .line 686
    .line 687
    move-object/from16 v48, v7

    .line 688
    .line 689
    const/4 v7, 0x4

    .line 690
    invoke-direct {v1, v8, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 691
    .line 692
    .line 693
    new-instance v10, Luo0;

    .line 694
    .line 695
    move-object/from16 v49, v1

    .line 696
    .line 697
    const-string v1, "GPSInfoIFDPointer"

    .line 698
    .line 699
    move-object/from16 v68, v14

    .line 700
    .line 701
    const v14, 0x8825

    .line 702
    .line 703
    .line 704
    invoke-direct {v10, v1, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 705
    .line 706
    .line 707
    new-instance v14, Luo0;

    .line 708
    .line 709
    move-object/from16 v50, v10

    .line 710
    .line 711
    const-string v10, "SensorTopBorder"

    .line 712
    .line 713
    invoke-direct {v14, v10, v7, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 714
    .line 715
    .line 716
    new-instance v10, Luo0;

    .line 717
    .line 718
    move-object/from16 v51, v14

    .line 719
    .line 720
    const-string v14, "SensorLeftBorder"

    .line 721
    .line 722
    move-object/from16 v69, v1

    .line 723
    .line 724
    const/4 v1, 0x5

    .line 725
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 726
    .line 727
    .line 728
    new-instance v1, Luo0;

    .line 729
    .line 730
    const-string v14, "SensorBottomBorder"

    .line 731
    .line 732
    move-object/from16 v52, v10

    .line 733
    .line 734
    const/4 v10, 0x6

    .line 735
    invoke-direct {v1, v14, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 736
    .line 737
    .line 738
    new-instance v10, Luo0;

    .line 739
    .line 740
    const-string v14, "SensorRightBorder"

    .line 741
    .line 742
    move-object/from16 v53, v1

    .line 743
    .line 744
    const/4 v1, 0x7

    .line 745
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 746
    .line 747
    .line 748
    new-instance v7, Luo0;

    .line 749
    .line 750
    const-string v14, "ISO"

    .line 751
    .line 752
    const/16 v1, 0x17

    .line 753
    .line 754
    move-object/from16 v54, v10

    .line 755
    .line 756
    const/4 v10, 0x3

    .line 757
    invoke-direct {v7, v14, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 758
    .line 759
    .line 760
    new-instance v1, Luo0;

    .line 761
    .line 762
    const-string v10, "JpgFromRaw"

    .line 763
    .line 764
    const/16 v14, 0x2e

    .line 765
    .line 766
    move-object/from16 v55, v7

    .line 767
    .line 768
    const/4 v7, 0x7

    .line 769
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 770
    .line 771
    .line 772
    new-instance v7, Luo0;

    .line 773
    .line 774
    const-string v10, "Xmp"

    .line 775
    .line 776
    const/16 v14, 0x2bc

    .line 777
    .line 778
    move-object/from16 v56, v1

    .line 779
    .line 780
    const/4 v1, 0x1

    .line 781
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 782
    .line 783
    .line 784
    move-object/from16 v57, v7

    .line 785
    .line 786
    filled-new-array/range {v16 .. v57}, [Luo0;

    .line 787
    .line 788
    .line 789
    move-result-object v70

    .line 790
    new-instance v1, Luo0;

    .line 791
    .line 792
    const-string v7, "ExposureTime"

    .line 793
    .line 794
    const v10, 0x829a

    .line 795
    .line 796
    .line 797
    const/4 v14, 0x5

    .line 798
    invoke-direct {v1, v7, v10, v14}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 799
    .line 800
    .line 801
    new-instance v7, Luo0;

    .line 802
    .line 803
    const-string v10, "FNumber"

    .line 804
    .line 805
    move-object/from16 v71, v1

    .line 806
    .line 807
    const v1, 0x829d

    .line 808
    .line 809
    .line 810
    invoke-direct {v7, v10, v1, v14}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 811
    .line 812
    .line 813
    new-instance v1, Luo0;

    .line 814
    .line 815
    const-string v10, "ExposureProgram"

    .line 816
    .line 817
    const v14, 0x8822

    .line 818
    .line 819
    .line 820
    move-object/from16 v72, v7

    .line 821
    .line 822
    const/4 v7, 0x3

    .line 823
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 824
    .line 825
    .line 826
    new-instance v10, Luo0;

    .line 827
    .line 828
    const-string v14, "SpectralSensitivity"

    .line 829
    .line 830
    const v7, 0x8824

    .line 831
    .line 832
    .line 833
    move-object/from16 v73, v1

    .line 834
    .line 835
    const/4 v1, 0x2

    .line 836
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 837
    .line 838
    .line 839
    new-instance v1, Luo0;

    .line 840
    .line 841
    const-string v7, "PhotographicSensitivity"

    .line 842
    .line 843
    const v14, 0x8827

    .line 844
    .line 845
    .line 846
    move-object/from16 v74, v10

    .line 847
    .line 848
    const/4 v10, 0x3

    .line 849
    invoke-direct {v1, v7, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 850
    .line 851
    .line 852
    new-instance v7, Luo0;

    .line 853
    .line 854
    const-string v14, "OECF"

    .line 855
    .line 856
    const v10, 0x8828

    .line 857
    .line 858
    .line 859
    move-object/from16 v75, v1

    .line 860
    .line 861
    const/4 v1, 0x7

    .line 862
    invoke-direct {v7, v14, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 863
    .line 864
    .line 865
    new-instance v1, Luo0;

    .line 866
    .line 867
    const-string v10, "SensitivityType"

    .line 868
    .line 869
    const v14, 0x8830

    .line 870
    .line 871
    .line 872
    move-object/from16 v76, v7

    .line 873
    .line 874
    const/4 v7, 0x3

    .line 875
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 876
    .line 877
    .line 878
    new-instance v7, Luo0;

    .line 879
    .line 880
    const-string v10, "StandardOutputSensitivity"

    .line 881
    .line 882
    const v14, 0x8831

    .line 883
    .line 884
    .line 885
    move-object/from16 v77, v1

    .line 886
    .line 887
    const/4 v1, 0x4

    .line 888
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 889
    .line 890
    .line 891
    new-instance v10, Luo0;

    .line 892
    .line 893
    const-string v14, "RecommendedExposureIndex"

    .line 894
    .line 895
    move-object/from16 v78, v7

    .line 896
    .line 897
    const v7, 0x8832

    .line 898
    .line 899
    .line 900
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 901
    .line 902
    .line 903
    new-instance v7, Luo0;

    .line 904
    .line 905
    const-string v14, "ISOSpeed"

    .line 906
    .line 907
    move-object/from16 v79, v10

    .line 908
    .line 909
    const v10, 0x8833

    .line 910
    .line 911
    .line 912
    invoke-direct {v7, v14, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 913
    .line 914
    .line 915
    new-instance v10, Luo0;

    .line 916
    .line 917
    const-string v14, "ISOSpeedLatitudeyyy"

    .line 918
    .line 919
    move-object/from16 v80, v7

    .line 920
    .line 921
    const v7, 0x8834

    .line 922
    .line 923
    .line 924
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 925
    .line 926
    .line 927
    new-instance v7, Luo0;

    .line 928
    .line 929
    const-string v14, "ISOSpeedLatitudezzz"

    .line 930
    .line 931
    move-object/from16 v81, v10

    .line 932
    .line 933
    const v10, 0x8835

    .line 934
    .line 935
    .line 936
    invoke-direct {v7, v14, v10, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 937
    .line 938
    .line 939
    new-instance v1, Luo0;

    .line 940
    .line 941
    const-string v10, "ExifVersion"

    .line 942
    .line 943
    const v14, 0x9000

    .line 944
    .line 945
    .line 946
    move-object/from16 v82, v7

    .line 947
    .line 948
    const/4 v7, 0x2

    .line 949
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 950
    .line 951
    .line 952
    new-instance v10, Luo0;

    .line 953
    .line 954
    const-string v14, "DateTimeOriginal"

    .line 955
    .line 956
    move-object/from16 v83, v1

    .line 957
    .line 958
    const v1, 0x9003

    .line 959
    .line 960
    .line 961
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 962
    .line 963
    .line 964
    new-instance v1, Luo0;

    .line 965
    .line 966
    const-string v14, "DateTimeDigitized"

    .line 967
    .line 968
    move-object/from16 v84, v10

    .line 969
    .line 970
    const v10, 0x9004

    .line 971
    .line 972
    .line 973
    invoke-direct {v1, v14, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 974
    .line 975
    .line 976
    new-instance v10, Luo0;

    .line 977
    .line 978
    const-string v14, "OffsetTime"

    .line 979
    .line 980
    move-object/from16 v85, v1

    .line 981
    .line 982
    const v1, 0x9010

    .line 983
    .line 984
    .line 985
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 986
    .line 987
    .line 988
    new-instance v1, Luo0;

    .line 989
    .line 990
    const-string v14, "OffsetTimeOriginal"

    .line 991
    .line 992
    move-object/from16 v86, v10

    .line 993
    .line 994
    const v10, 0x9011

    .line 995
    .line 996
    .line 997
    invoke-direct {v1, v14, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 998
    .line 999
    .line 1000
    new-instance v10, Luo0;

    .line 1001
    .line 1002
    const-string v14, "OffsetTimeDigitized"

    .line 1003
    .line 1004
    move-object/from16 v87, v1

    .line 1005
    .line 1006
    const v1, 0x9012

    .line 1007
    .line 1008
    .line 1009
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1010
    .line 1011
    .line 1012
    new-instance v1, Luo0;

    .line 1013
    .line 1014
    const-string v7, "ComponentsConfiguration"

    .line 1015
    .line 1016
    const v14, 0x9101

    .line 1017
    .line 1018
    .line 1019
    move-object/from16 v88, v10

    .line 1020
    .line 1021
    const/4 v10, 0x7

    .line 1022
    invoke-direct {v1, v7, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1023
    .line 1024
    .line 1025
    new-instance v7, Luo0;

    .line 1026
    .line 1027
    const-string v10, "CompressedBitsPerPixel"

    .line 1028
    .line 1029
    const v14, 0x9102

    .line 1030
    .line 1031
    .line 1032
    move-object/from16 v89, v1

    .line 1033
    .line 1034
    const/4 v1, 0x5

    .line 1035
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1036
    .line 1037
    .line 1038
    new-instance v10, Luo0;

    .line 1039
    .line 1040
    const-string v14, "ShutterSpeedValue"

    .line 1041
    .line 1042
    const v1, 0x9201

    .line 1043
    .line 1044
    .line 1045
    move-object/from16 v90, v7

    .line 1046
    .line 1047
    const/16 v7, 0xa

    .line 1048
    .line 1049
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1050
    .line 1051
    .line 1052
    new-instance v1, Luo0;

    .line 1053
    .line 1054
    const-string v14, "ApertureValue"

    .line 1055
    .line 1056
    const v7, 0x9202

    .line 1057
    .line 1058
    .line 1059
    move-object/from16 v91, v10

    .line 1060
    .line 1061
    const/4 v10, 0x5

    .line 1062
    invoke-direct {v1, v14, v7, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1063
    .line 1064
    .line 1065
    new-instance v7, Luo0;

    .line 1066
    .line 1067
    const-string v10, "BrightnessValue"

    .line 1068
    .line 1069
    const v14, 0x9203

    .line 1070
    .line 1071
    .line 1072
    move-object/from16 v92, v1

    .line 1073
    .line 1074
    const/16 v1, 0xa

    .line 1075
    .line 1076
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1077
    .line 1078
    .line 1079
    new-instance v10, Luo0;

    .line 1080
    .line 1081
    const-string v14, "ExposureBiasValue"

    .line 1082
    .line 1083
    move-object/from16 v93, v7

    .line 1084
    .line 1085
    const v7, 0x9204

    .line 1086
    .line 1087
    .line 1088
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1089
    .line 1090
    .line 1091
    new-instance v1, Luo0;

    .line 1092
    .line 1093
    const-string v7, "MaxApertureValue"

    .line 1094
    .line 1095
    const v14, 0x9205

    .line 1096
    .line 1097
    .line 1098
    move-object/from16 v94, v10

    .line 1099
    .line 1100
    const/4 v10, 0x5

    .line 1101
    invoke-direct {v1, v7, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1102
    .line 1103
    .line 1104
    new-instance v7, Luo0;

    .line 1105
    .line 1106
    const-string v14, "SubjectDistance"

    .line 1107
    .line 1108
    move-object/from16 v95, v1

    .line 1109
    .line 1110
    const v1, 0x9206

    .line 1111
    .line 1112
    .line 1113
    invoke-direct {v7, v14, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1114
    .line 1115
    .line 1116
    new-instance v1, Luo0;

    .line 1117
    .line 1118
    const-string v10, "MeteringMode"

    .line 1119
    .line 1120
    const v14, 0x9207

    .line 1121
    .line 1122
    .line 1123
    move-object/from16 v96, v7

    .line 1124
    .line 1125
    const/4 v7, 0x3

    .line 1126
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1127
    .line 1128
    .line 1129
    new-instance v10, Luo0;

    .line 1130
    .line 1131
    const-string v14, "LightSource"

    .line 1132
    .line 1133
    move-object/from16 v97, v1

    .line 1134
    .line 1135
    const v1, 0x9208

    .line 1136
    .line 1137
    .line 1138
    invoke-direct {v10, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1139
    .line 1140
    .line 1141
    new-instance v1, Luo0;

    .line 1142
    .line 1143
    const-string v14, "Flash"

    .line 1144
    .line 1145
    move-object/from16 v98, v10

    .line 1146
    .line 1147
    const v10, 0x9209

    .line 1148
    .line 1149
    .line 1150
    invoke-direct {v1, v14, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1151
    .line 1152
    .line 1153
    new-instance v10, Luo0;

    .line 1154
    .line 1155
    const-string v14, "FocalLength"

    .line 1156
    .line 1157
    const v7, 0x920a

    .line 1158
    .line 1159
    .line 1160
    move-object/from16 v99, v1

    .line 1161
    .line 1162
    const/4 v1, 0x5

    .line 1163
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1164
    .line 1165
    .line 1166
    new-instance v1, Luo0;

    .line 1167
    .line 1168
    const-string v7, "SubjectArea"

    .line 1169
    .line 1170
    const v14, 0x9214

    .line 1171
    .line 1172
    .line 1173
    move-object/from16 v100, v10

    .line 1174
    .line 1175
    const/4 v10, 0x3

    .line 1176
    invoke-direct {v1, v7, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1177
    .line 1178
    .line 1179
    new-instance v7, Luo0;

    .line 1180
    .line 1181
    const-string v10, "MakerNote"

    .line 1182
    .line 1183
    const v14, 0x927c

    .line 1184
    .line 1185
    .line 1186
    move-object/from16 v101, v1

    .line 1187
    .line 1188
    const/4 v1, 0x7

    .line 1189
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1190
    .line 1191
    .line 1192
    new-instance v10, Luo0;

    .line 1193
    .line 1194
    const-string v14, "UserComment"

    .line 1195
    .line 1196
    move-object/from16 v102, v7

    .line 1197
    .line 1198
    const v7, 0x9286

    .line 1199
    .line 1200
    .line 1201
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1202
    .line 1203
    .line 1204
    new-instance v1, Luo0;

    .line 1205
    .line 1206
    const-string v7, "SubSecTime"

    .line 1207
    .line 1208
    const v14, 0x9290

    .line 1209
    .line 1210
    .line 1211
    move-object/from16 v103, v10

    .line 1212
    .line 1213
    const/4 v10, 0x2

    .line 1214
    invoke-direct {v1, v7, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1215
    .line 1216
    .line 1217
    new-instance v7, Luo0;

    .line 1218
    .line 1219
    const-string v14, "SubSecTimeOriginal"

    .line 1220
    .line 1221
    move-object/from16 v104, v1

    .line 1222
    .line 1223
    const v1, 0x9291

    .line 1224
    .line 1225
    .line 1226
    invoke-direct {v7, v14, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1227
    .line 1228
    .line 1229
    new-instance v1, Luo0;

    .line 1230
    .line 1231
    const-string v14, "SubSecTimeDigitized"

    .line 1232
    .line 1233
    move-object/from16 v105, v7

    .line 1234
    .line 1235
    const v7, 0x9292

    .line 1236
    .line 1237
    .line 1238
    invoke-direct {v1, v14, v7, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1239
    .line 1240
    .line 1241
    new-instance v7, Luo0;

    .line 1242
    .line 1243
    const-string v10, "FlashpixVersion"

    .line 1244
    .line 1245
    const v14, 0xa000

    .line 1246
    .line 1247
    .line 1248
    move-object/from16 v106, v1

    .line 1249
    .line 1250
    const/4 v1, 0x7

    .line 1251
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1252
    .line 1253
    .line 1254
    new-instance v1, Luo0;

    .line 1255
    .line 1256
    const-string v10, "ColorSpace"

    .line 1257
    .line 1258
    const v14, 0xa001

    .line 1259
    .line 1260
    .line 1261
    move-object/from16 v107, v7

    .line 1262
    .line 1263
    const/4 v7, 0x3

    .line 1264
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1265
    .line 1266
    .line 1267
    new-instance v10, Luo0;

    .line 1268
    .line 1269
    const-string v14, "PixelXDimension"

    .line 1270
    .line 1271
    move-object/from16 v108, v1

    .line 1272
    .line 1273
    const v1, 0xa002

    .line 1274
    .line 1275
    .line 1276
    move-object/from16 v16, v8

    .line 1277
    .line 1278
    const/4 v8, 0x4

    .line 1279
    invoke-direct {v10, v1, v7, v8, v14}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 1280
    .line 1281
    .line 1282
    new-instance v1, Luo0;

    .line 1283
    .line 1284
    const-string v14, "PixelYDimension"

    .line 1285
    .line 1286
    move-object/from16 v109, v10

    .line 1287
    .line 1288
    const v10, 0xa003

    .line 1289
    .line 1290
    .line 1291
    invoke-direct {v1, v10, v7, v8, v14}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 1292
    .line 1293
    .line 1294
    new-instance v7, Luo0;

    .line 1295
    .line 1296
    const-string v10, "RelatedSoundFile"

    .line 1297
    .line 1298
    const v14, 0xa004

    .line 1299
    .line 1300
    .line 1301
    const/4 v8, 0x2

    .line 1302
    invoke-direct {v7, v10, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1303
    .line 1304
    .line 1305
    new-instance v8, Luo0;

    .line 1306
    .line 1307
    const-string v10, "InteroperabilityIFDPointer"

    .line 1308
    .line 1309
    const v14, 0xa005

    .line 1310
    .line 1311
    .line 1312
    move-object/from16 v110, v1

    .line 1313
    .line 1314
    const/4 v1, 0x4

    .line 1315
    invoke-direct {v8, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1316
    .line 1317
    .line 1318
    new-instance v1, Luo0;

    .line 1319
    .line 1320
    const-string v10, "FlashEnergy"

    .line 1321
    .line 1322
    const v14, 0xa20b

    .line 1323
    .line 1324
    .line 1325
    move-object/from16 v111, v7

    .line 1326
    .line 1327
    const/4 v7, 0x5

    .line 1328
    invoke-direct {v1, v10, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1329
    .line 1330
    .line 1331
    new-instance v10, Luo0;

    .line 1332
    .line 1333
    const-string v14, "SpatialFrequencyResponse"

    .line 1334
    .line 1335
    const v7, 0xa20c

    .line 1336
    .line 1337
    .line 1338
    move-object/from16 v113, v1

    .line 1339
    .line 1340
    const/4 v1, 0x7

    .line 1341
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1342
    .line 1343
    .line 1344
    new-instance v1, Luo0;

    .line 1345
    .line 1346
    const-string v7, "FocalPlaneXResolution"

    .line 1347
    .line 1348
    const v14, 0xa20e

    .line 1349
    .line 1350
    .line 1351
    move-object/from16 v112, v8

    .line 1352
    .line 1353
    const/4 v8, 0x5

    .line 1354
    invoke-direct {v1, v7, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1355
    .line 1356
    .line 1357
    new-instance v7, Luo0;

    .line 1358
    .line 1359
    const-string v14, "FocalPlaneYResolution"

    .line 1360
    .line 1361
    move-object/from16 v115, v1

    .line 1362
    .line 1363
    const v1, 0xa20f

    .line 1364
    .line 1365
    .line 1366
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1367
    .line 1368
    .line 1369
    new-instance v1, Luo0;

    .line 1370
    .line 1371
    const-string v8, "FocalPlaneResolutionUnit"

    .line 1372
    .line 1373
    const v14, 0xa210

    .line 1374
    .line 1375
    .line 1376
    move-object/from16 v116, v7

    .line 1377
    .line 1378
    const/4 v7, 0x3

    .line 1379
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1380
    .line 1381
    .line 1382
    new-instance v8, Luo0;

    .line 1383
    .line 1384
    const-string v14, "SubjectLocation"

    .line 1385
    .line 1386
    move-object/from16 v117, v1

    .line 1387
    .line 1388
    const v1, 0xa214

    .line 1389
    .line 1390
    .line 1391
    invoke-direct {v8, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1392
    .line 1393
    .line 1394
    new-instance v1, Luo0;

    .line 1395
    .line 1396
    const-string v14, "ExposureIndex"

    .line 1397
    .line 1398
    const v7, 0xa215

    .line 1399
    .line 1400
    .line 1401
    move-object/from16 v118, v8

    .line 1402
    .line 1403
    const/4 v8, 0x5

    .line 1404
    invoke-direct {v1, v14, v7, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1405
    .line 1406
    .line 1407
    new-instance v7, Luo0;

    .line 1408
    .line 1409
    const-string v8, "SensingMethod"

    .line 1410
    .line 1411
    const v14, 0xa217

    .line 1412
    .line 1413
    .line 1414
    move-object/from16 v119, v1

    .line 1415
    .line 1416
    const/4 v1, 0x3

    .line 1417
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1418
    .line 1419
    .line 1420
    new-instance v1, Luo0;

    .line 1421
    .line 1422
    const-string v8, "FileSource"

    .line 1423
    .line 1424
    const v14, 0xa300

    .line 1425
    .line 1426
    .line 1427
    move-object/from16 v120, v7

    .line 1428
    .line 1429
    const/4 v7, 0x7

    .line 1430
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1431
    .line 1432
    .line 1433
    new-instance v8, Luo0;

    .line 1434
    .line 1435
    const-string v14, "SceneType"

    .line 1436
    .line 1437
    move-object/from16 v121, v1

    .line 1438
    .line 1439
    const v1, 0xa301

    .line 1440
    .line 1441
    .line 1442
    invoke-direct {v8, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1443
    .line 1444
    .line 1445
    new-instance v1, Luo0;

    .line 1446
    .line 1447
    const-string v14, "CFAPattern"

    .line 1448
    .line 1449
    move-object/from16 v122, v8

    .line 1450
    .line 1451
    const v8, 0xa302

    .line 1452
    .line 1453
    .line 1454
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1455
    .line 1456
    .line 1457
    new-instance v7, Luo0;

    .line 1458
    .line 1459
    const-string v8, "CustomRendered"

    .line 1460
    .line 1461
    const v14, 0xa401

    .line 1462
    .line 1463
    .line 1464
    move-object/from16 v123, v1

    .line 1465
    .line 1466
    const/4 v1, 0x3

    .line 1467
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1468
    .line 1469
    .line 1470
    new-instance v8, Luo0;

    .line 1471
    .line 1472
    const-string v14, "ExposureMode"

    .line 1473
    .line 1474
    move-object/from16 v124, v7

    .line 1475
    .line 1476
    const v7, 0xa402

    .line 1477
    .line 1478
    .line 1479
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1480
    .line 1481
    .line 1482
    new-instance v7, Luo0;

    .line 1483
    .line 1484
    const-string v14, "WhiteBalance"

    .line 1485
    .line 1486
    move-object/from16 v125, v8

    .line 1487
    .line 1488
    const v8, 0xa403

    .line 1489
    .line 1490
    .line 1491
    invoke-direct {v7, v14, v8, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1492
    .line 1493
    .line 1494
    new-instance v8, Luo0;

    .line 1495
    .line 1496
    const-string v14, "DigitalZoomRatio"

    .line 1497
    .line 1498
    const v1, 0xa404

    .line 1499
    .line 1500
    .line 1501
    move-object/from16 v126, v7

    .line 1502
    .line 1503
    const/4 v7, 0x5

    .line 1504
    invoke-direct {v8, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1505
    .line 1506
    .line 1507
    new-instance v1, Luo0;

    .line 1508
    .line 1509
    const-string v7, "FocalLengthIn35mmFilm"

    .line 1510
    .line 1511
    const v14, 0xa405

    .line 1512
    .line 1513
    .line 1514
    move-object/from16 v127, v8

    .line 1515
    .line 1516
    const/4 v8, 0x3

    .line 1517
    invoke-direct {v1, v7, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1518
    .line 1519
    .line 1520
    new-instance v7, Luo0;

    .line 1521
    .line 1522
    const-string v14, "SceneCaptureType"

    .line 1523
    .line 1524
    move-object/from16 v128, v1

    .line 1525
    .line 1526
    const v1, 0xa406

    .line 1527
    .line 1528
    .line 1529
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1530
    .line 1531
    .line 1532
    new-instance v1, Luo0;

    .line 1533
    .line 1534
    const-string v14, "GainControl"

    .line 1535
    .line 1536
    move-object/from16 v129, v7

    .line 1537
    .line 1538
    const v7, 0xa407

    .line 1539
    .line 1540
    .line 1541
    invoke-direct {v1, v14, v7, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1542
    .line 1543
    .line 1544
    new-instance v7, Luo0;

    .line 1545
    .line 1546
    const-string v14, "Contrast"

    .line 1547
    .line 1548
    move-object/from16 v130, v1

    .line 1549
    .line 1550
    const v1, 0xa408

    .line 1551
    .line 1552
    .line 1553
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1554
    .line 1555
    .line 1556
    new-instance v1, Luo0;

    .line 1557
    .line 1558
    const-string v14, "Saturation"

    .line 1559
    .line 1560
    move-object/from16 v131, v7

    .line 1561
    .line 1562
    const v7, 0xa409

    .line 1563
    .line 1564
    .line 1565
    invoke-direct {v1, v14, v7, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1566
    .line 1567
    .line 1568
    new-instance v7, Luo0;

    .line 1569
    .line 1570
    const-string v14, "Sharpness"

    .line 1571
    .line 1572
    move-object/from16 v132, v1

    .line 1573
    .line 1574
    const v1, 0xa40a

    .line 1575
    .line 1576
    .line 1577
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1578
    .line 1579
    .line 1580
    new-instance v1, Luo0;

    .line 1581
    .line 1582
    const-string v14, "DeviceSettingDescription"

    .line 1583
    .line 1584
    const v8, 0xa40b

    .line 1585
    .line 1586
    .line 1587
    move-object/from16 v133, v7

    .line 1588
    .line 1589
    const/4 v7, 0x7

    .line 1590
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1591
    .line 1592
    .line 1593
    new-instance v7, Luo0;

    .line 1594
    .line 1595
    const-string v8, "SubjectDistanceRange"

    .line 1596
    .line 1597
    const v14, 0xa40c

    .line 1598
    .line 1599
    .line 1600
    move-object/from16 v134, v1

    .line 1601
    .line 1602
    const/4 v1, 0x3

    .line 1603
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1604
    .line 1605
    .line 1606
    new-instance v1, Luo0;

    .line 1607
    .line 1608
    const-string v8, "ImageUniqueID"

    .line 1609
    .line 1610
    const v14, 0xa420

    .line 1611
    .line 1612
    .line 1613
    move-object/from16 v135, v7

    .line 1614
    .line 1615
    const/4 v7, 0x2

    .line 1616
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1617
    .line 1618
    .line 1619
    new-instance v8, Luo0;

    .line 1620
    .line 1621
    const-string v14, "CameraOwnerName"

    .line 1622
    .line 1623
    move-object/from16 v136, v1

    .line 1624
    .line 1625
    const v1, 0xa430

    .line 1626
    .line 1627
    .line 1628
    invoke-direct {v8, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1629
    .line 1630
    .line 1631
    new-instance v1, Luo0;

    .line 1632
    .line 1633
    const-string v14, "BodySerialNumber"

    .line 1634
    .line 1635
    move-object/from16 v137, v8

    .line 1636
    .line 1637
    const v8, 0xa431

    .line 1638
    .line 1639
    .line 1640
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1641
    .line 1642
    .line 1643
    new-instance v8, Luo0;

    .line 1644
    .line 1645
    const-string v14, "LensSpecification"

    .line 1646
    .line 1647
    const v7, 0xa432

    .line 1648
    .line 1649
    .line 1650
    move-object/from16 v138, v1

    .line 1651
    .line 1652
    const/4 v1, 0x5

    .line 1653
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1654
    .line 1655
    .line 1656
    new-instance v1, Luo0;

    .line 1657
    .line 1658
    const-string v7, "LensMake"

    .line 1659
    .line 1660
    const v14, 0xa433

    .line 1661
    .line 1662
    .line 1663
    move-object/from16 v139, v8

    .line 1664
    .line 1665
    const/4 v8, 0x2

    .line 1666
    invoke-direct {v1, v7, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1667
    .line 1668
    .line 1669
    new-instance v7, Luo0;

    .line 1670
    .line 1671
    const-string v14, "LensModel"

    .line 1672
    .line 1673
    move-object/from16 v140, v1

    .line 1674
    .line 1675
    const v1, 0xa434

    .line 1676
    .line 1677
    .line 1678
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1679
    .line 1680
    .line 1681
    new-instance v1, Luo0;

    .line 1682
    .line 1683
    const-string v8, "Gamma"

    .line 1684
    .line 1685
    const v14, 0xa500

    .line 1686
    .line 1687
    .line 1688
    move-object/from16 v141, v7

    .line 1689
    .line 1690
    const/4 v7, 0x5

    .line 1691
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1692
    .line 1693
    .line 1694
    new-instance v7, Luo0;

    .line 1695
    .line 1696
    const-string v8, "DNGVersion"

    .line 1697
    .line 1698
    const v14, 0xc612

    .line 1699
    .line 1700
    .line 1701
    move-object/from16 v142, v1

    .line 1702
    .line 1703
    const/4 v1, 0x1

    .line 1704
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1705
    .line 1706
    .line 1707
    new-instance v8, Luo0;

    .line 1708
    .line 1709
    const-string v14, "DefaultCropSize"

    .line 1710
    .line 1711
    const v1, 0xc620

    .line 1712
    .line 1713
    .line 1714
    move-object/from16 v143, v7

    .line 1715
    .line 1716
    move-object/from16 v114, v10

    .line 1717
    .line 1718
    const/4 v7, 0x3

    .line 1719
    const/4 v10, 0x4

    .line 1720
    invoke-direct {v8, v1, v7, v10, v14}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 1721
    .line 1722
    .line 1723
    move-object/from16 v144, v8

    .line 1724
    .line 1725
    filled-new-array/range {v71 .. v144}, [Luo0;

    .line 1726
    .line 1727
    .line 1728
    move-result-object v71

    .line 1729
    new-instance v1, Luo0;

    .line 1730
    .line 1731
    const-string v7, "GPSVersionID"

    .line 1732
    .line 1733
    const/4 v8, 0x0

    .line 1734
    const/4 v10, 0x1

    .line 1735
    invoke-direct {v1, v7, v8, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1736
    .line 1737
    .line 1738
    new-instance v7, Luo0;

    .line 1739
    .line 1740
    const-string v14, "GPSLatitudeRef"

    .line 1741
    .line 1742
    move/from16 v49, v8

    .line 1743
    .line 1744
    const/4 v8, 0x2

    .line 1745
    invoke-direct {v7, v14, v10, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1746
    .line 1747
    .line 1748
    new-instance v10, Luo0;

    .line 1749
    .line 1750
    const-string v14, "GPSLatitude"

    .line 1751
    .line 1752
    move-object/from16 v17, v1

    .line 1753
    .line 1754
    move-object/from16 v18, v7

    .line 1755
    .line 1756
    const/4 v1, 0x5

    .line 1757
    const/16 v7, 0xa

    .line 1758
    .line 1759
    invoke-direct {v10, v8, v1, v7, v14}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 1760
    .line 1761
    .line 1762
    new-instance v14, Luo0;

    .line 1763
    .line 1764
    const-string v1, "GPSLongitudeRef"

    .line 1765
    .line 1766
    const/4 v7, 0x3

    .line 1767
    invoke-direct {v14, v1, v7, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1768
    .line 1769
    .line 1770
    new-instance v1, Luo0;

    .line 1771
    .line 1772
    const-string v7, "GPSLongitude"

    .line 1773
    .line 1774
    move-object/from16 v19, v10

    .line 1775
    .line 1776
    move-object/from16 v20, v14

    .line 1777
    .line 1778
    const/4 v8, 0x4

    .line 1779
    const/4 v10, 0x5

    .line 1780
    const/16 v14, 0xa

    .line 1781
    .line 1782
    invoke-direct {v1, v8, v10, v14, v7}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 1783
    .line 1784
    .line 1785
    new-instance v7, Luo0;

    .line 1786
    .line 1787
    const-string v8, "GPSAltitudeRef"

    .line 1788
    .line 1789
    const/4 v14, 0x1

    .line 1790
    invoke-direct {v7, v8, v10, v14}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1791
    .line 1792
    .line 1793
    new-instance v8, Luo0;

    .line 1794
    .line 1795
    const-string v14, "GPSAltitude"

    .line 1796
    .line 1797
    move-object/from16 v21, v1

    .line 1798
    .line 1799
    const/4 v1, 0x6

    .line 1800
    invoke-direct {v8, v14, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1801
    .line 1802
    .line 1803
    new-instance v1, Luo0;

    .line 1804
    .line 1805
    const-string v14, "GPSTimeStamp"

    .line 1806
    .line 1807
    move-object/from16 v22, v7

    .line 1808
    .line 1809
    const/4 v7, 0x7

    .line 1810
    invoke-direct {v1, v14, v7, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1811
    .line 1812
    .line 1813
    new-instance v7, Luo0;

    .line 1814
    .line 1815
    const-string v10, "GPSSatellites"

    .line 1816
    .line 1817
    move-object/from16 v24, v1

    .line 1818
    .line 1819
    const/4 v1, 0x2

    .line 1820
    const/16 v14, 0x8

    .line 1821
    .line 1822
    invoke-direct {v7, v10, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1823
    .line 1824
    .line 1825
    new-instance v10, Luo0;

    .line 1826
    .line 1827
    const-string v14, "GPSStatus"

    .line 1828
    .line 1829
    move-object/from16 v25, v7

    .line 1830
    .line 1831
    const/16 v7, 0x9

    .line 1832
    .line 1833
    invoke-direct {v10, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1834
    .line 1835
    .line 1836
    new-instance v7, Luo0;

    .line 1837
    .line 1838
    const-string v14, "GPSMeasureMode"

    .line 1839
    .line 1840
    move-object/from16 v23, v8

    .line 1841
    .line 1842
    const/16 v8, 0xa

    .line 1843
    .line 1844
    invoke-direct {v7, v14, v8, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1845
    .line 1846
    .line 1847
    new-instance v8, Luo0;

    .line 1848
    .line 1849
    const-string v14, "GPSDOP"

    .line 1850
    .line 1851
    const/16 v1, 0xb

    .line 1852
    .line 1853
    move-object/from16 v27, v7

    .line 1854
    .line 1855
    const/4 v7, 0x5

    .line 1856
    invoke-direct {v8, v14, v1, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1857
    .line 1858
    .line 1859
    new-instance v1, Luo0;

    .line 1860
    .line 1861
    const-string v14, "GPSSpeedRef"

    .line 1862
    .line 1863
    const/16 v7, 0xc

    .line 1864
    .line 1865
    move-object/from16 v28, v8

    .line 1866
    .line 1867
    const/4 v8, 0x2

    .line 1868
    invoke-direct {v1, v14, v7, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1869
    .line 1870
    .line 1871
    new-instance v7, Luo0;

    .line 1872
    .line 1873
    const-string v14, "GPSSpeed"

    .line 1874
    .line 1875
    const/16 v8, 0xd

    .line 1876
    .line 1877
    move-object/from16 v29, v1

    .line 1878
    .line 1879
    const/4 v1, 0x5

    .line 1880
    invoke-direct {v7, v14, v8, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1881
    .line 1882
    .line 1883
    new-instance v8, Luo0;

    .line 1884
    .line 1885
    const-string v14, "GPSTrackRef"

    .line 1886
    .line 1887
    move-object/from16 v30, v7

    .line 1888
    .line 1889
    const/4 v1, 0x2

    .line 1890
    const/16 v7, 0xe

    .line 1891
    .line 1892
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1893
    .line 1894
    .line 1895
    new-instance v7, Luo0;

    .line 1896
    .line 1897
    const-string v14, "GPSTrack"

    .line 1898
    .line 1899
    const/16 v1, 0xf

    .line 1900
    .line 1901
    move-object/from16 v31, v8

    .line 1902
    .line 1903
    const/4 v8, 0x5

    .line 1904
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1905
    .line 1906
    .line 1907
    new-instance v1, Luo0;

    .line 1908
    .line 1909
    const-string v14, "GPSImgDirectionRef"

    .line 1910
    .line 1911
    const/16 v8, 0x10

    .line 1912
    .line 1913
    move-object/from16 v32, v7

    .line 1914
    .line 1915
    const/4 v7, 0x2

    .line 1916
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1917
    .line 1918
    .line 1919
    new-instance v8, Luo0;

    .line 1920
    .line 1921
    const-string v14, "GPSImgDirection"

    .line 1922
    .line 1923
    const/16 v7, 0x11

    .line 1924
    .line 1925
    move-object/from16 v33, v1

    .line 1926
    .line 1927
    const/4 v1, 0x5

    .line 1928
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1929
    .line 1930
    .line 1931
    new-instance v1, Luo0;

    .line 1932
    .line 1933
    const-string v7, "GPSMapDatum"

    .line 1934
    .line 1935
    const/16 v14, 0x12

    .line 1936
    .line 1937
    move-object/from16 v34, v8

    .line 1938
    .line 1939
    const/4 v8, 0x2

    .line 1940
    invoke-direct {v1, v7, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1941
    .line 1942
    .line 1943
    new-instance v7, Luo0;

    .line 1944
    .line 1945
    const-string v14, "GPSDestLatitudeRef"

    .line 1946
    .line 1947
    move-object/from16 v35, v1

    .line 1948
    .line 1949
    const/16 v1, 0x13

    .line 1950
    .line 1951
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1952
    .line 1953
    .line 1954
    new-instance v1, Luo0;

    .line 1955
    .line 1956
    const-string v14, "GPSDestLatitude"

    .line 1957
    .line 1958
    const/16 v8, 0x14

    .line 1959
    .line 1960
    move-object/from16 v36, v7

    .line 1961
    .line 1962
    const/4 v7, 0x5

    .line 1963
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1964
    .line 1965
    .line 1966
    new-instance v8, Luo0;

    .line 1967
    .line 1968
    const-string v14, "GPSDestLongitudeRef"

    .line 1969
    .line 1970
    const/16 v7, 0x15

    .line 1971
    .line 1972
    move-object/from16 v37, v1

    .line 1973
    .line 1974
    const/4 v1, 0x2

    .line 1975
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1976
    .line 1977
    .line 1978
    new-instance v7, Luo0;

    .line 1979
    .line 1980
    const-string v14, "GPSDestLongitude"

    .line 1981
    .line 1982
    const/16 v1, 0x16

    .line 1983
    .line 1984
    move-object/from16 v38, v8

    .line 1985
    .line 1986
    const/4 v8, 0x5

    .line 1987
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 1988
    .line 1989
    .line 1990
    new-instance v1, Luo0;

    .line 1991
    .line 1992
    const-string v14, "GPSDestBearingRef"

    .line 1993
    .line 1994
    const/16 v8, 0x17

    .line 1995
    .line 1996
    move-object/from16 v39, v7

    .line 1997
    .line 1998
    const/4 v7, 0x2

    .line 1999
    invoke-direct {v1, v14, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2000
    .line 2001
    .line 2002
    new-instance v8, Luo0;

    .line 2003
    .line 2004
    const-string v14, "GPSDestBearing"

    .line 2005
    .line 2006
    const/16 v7, 0x18

    .line 2007
    .line 2008
    move-object/from16 v40, v1

    .line 2009
    .line 2010
    const/4 v1, 0x5

    .line 2011
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2012
    .line 2013
    .line 2014
    new-instance v7, Luo0;

    .line 2015
    .line 2016
    const-string v14, "GPSDestDistanceRef"

    .line 2017
    .line 2018
    const/16 v1, 0x19

    .line 2019
    .line 2020
    move-object/from16 v41, v8

    .line 2021
    .line 2022
    const/4 v8, 0x2

    .line 2023
    invoke-direct {v7, v14, v1, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2024
    .line 2025
    .line 2026
    new-instance v1, Luo0;

    .line 2027
    .line 2028
    const-string v8, "GPSDestDistance"

    .line 2029
    .line 2030
    const/16 v14, 0x1a

    .line 2031
    .line 2032
    move-object/from16 v42, v7

    .line 2033
    .line 2034
    const/4 v7, 0x5

    .line 2035
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2036
    .line 2037
    .line 2038
    new-instance v7, Luo0;

    .line 2039
    .line 2040
    const-string v8, "GPSProcessingMethod"

    .line 2041
    .line 2042
    const/16 v14, 0x1b

    .line 2043
    .line 2044
    move-object/from16 v43, v1

    .line 2045
    .line 2046
    const/4 v1, 0x7

    .line 2047
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2048
    .line 2049
    .line 2050
    new-instance v8, Luo0;

    .line 2051
    .line 2052
    const-string v14, "GPSAreaInformation"

    .line 2053
    .line 2054
    move-object/from16 v44, v7

    .line 2055
    .line 2056
    const/16 v7, 0x1c

    .line 2057
    .line 2058
    invoke-direct {v8, v14, v7, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2059
    .line 2060
    .line 2061
    new-instance v1, Luo0;

    .line 2062
    .line 2063
    const-string v7, "GPSDateStamp"

    .line 2064
    .line 2065
    const/16 v14, 0x1d

    .line 2066
    .line 2067
    move-object/from16 v45, v8

    .line 2068
    .line 2069
    const/4 v8, 0x2

    .line 2070
    invoke-direct {v1, v7, v14, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2071
    .line 2072
    .line 2073
    new-instance v7, Luo0;

    .line 2074
    .line 2075
    const-string v8, "GPSDifferential"

    .line 2076
    .line 2077
    const/16 v14, 0x1e

    .line 2078
    .line 2079
    move-object/from16 v46, v1

    .line 2080
    .line 2081
    const/4 v1, 0x3

    .line 2082
    invoke-direct {v7, v8, v14, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2083
    .line 2084
    .line 2085
    new-instance v1, Luo0;

    .line 2086
    .line 2087
    const-string v8, "GPSHPositioningError"

    .line 2088
    .line 2089
    const/16 v14, 0x1f

    .line 2090
    .line 2091
    move-object/from16 v47, v7

    .line 2092
    .line 2093
    const/4 v7, 0x5

    .line 2094
    invoke-direct {v1, v8, v14, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2095
    .line 2096
    .line 2097
    move-object/from16 v48, v1

    .line 2098
    .line 2099
    move-object/from16 v26, v10

    .line 2100
    .line 2101
    filled-new-array/range {v17 .. v48}, [Luo0;

    .line 2102
    .line 2103
    .line 2104
    move-result-object v72

    .line 2105
    new-instance v1, Luo0;

    .line 2106
    .line 2107
    const-string v7, "InteroperabilityIndex"

    .line 2108
    .line 2109
    const/4 v8, 0x2

    .line 2110
    const/4 v10, 0x1

    .line 2111
    invoke-direct {v1, v7, v10, v8}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2112
    .line 2113
    .line 2114
    filled-new-array {v1}, [Luo0;

    .line 2115
    .line 2116
    .line 2117
    move-result-object v73

    .line 2118
    new-instance v1, Luo0;

    .line 2119
    .line 2120
    const/4 v7, 0x4

    .line 2121
    const/16 v8, 0xfe

    .line 2122
    .line 2123
    invoke-direct {v1, v12, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2124
    .line 2125
    .line 2126
    new-instance v8, Luo0;

    .line 2127
    .line 2128
    const/16 v10, 0xff

    .line 2129
    .line 2130
    invoke-direct {v8, v2, v10, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2131
    .line 2132
    .line 2133
    new-instance v2, Luo0;

    .line 2134
    .line 2135
    const-string v10, "ThumbnailImageWidth"

    .line 2136
    .line 2137
    const/4 v12, 0x3

    .line 2138
    const/16 v14, 0x100

    .line 2139
    .line 2140
    invoke-direct {v2, v14, v12, v7, v10}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2141
    .line 2142
    .line 2143
    new-instance v10, Luo0;

    .line 2144
    .line 2145
    const-string v14, "ThumbnailImageLength"

    .line 2146
    .line 2147
    move-object/from16 v74, v1

    .line 2148
    .line 2149
    const/16 v1, 0x101

    .line 2150
    .line 2151
    invoke-direct {v10, v1, v12, v7, v14}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2152
    .line 2153
    .line 2154
    new-instance v1, Luo0;

    .line 2155
    .line 2156
    const/16 v7, 0x102

    .line 2157
    .line 2158
    invoke-direct {v1, v4, v7, v12}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2159
    .line 2160
    .line 2161
    new-instance v4, Luo0;

    .line 2162
    .line 2163
    const/16 v7, 0x103

    .line 2164
    .line 2165
    invoke-direct {v4, v5, v7, v12}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2166
    .line 2167
    .line 2168
    new-instance v5, Luo0;

    .line 2169
    .line 2170
    const/16 v7, 0x106

    .line 2171
    .line 2172
    invoke-direct {v5, v9, v7, v12}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2173
    .line 2174
    .line 2175
    new-instance v7, Luo0;

    .line 2176
    .line 2177
    const/4 v9, 0x2

    .line 2178
    const/16 v14, 0x10e

    .line 2179
    .line 2180
    invoke-direct {v7, v0, v14, v9}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2181
    .line 2182
    .line 2183
    new-instance v0, Luo0;

    .line 2184
    .line 2185
    const/16 v14, 0x10f

    .line 2186
    .line 2187
    invoke-direct {v0, v11, v14, v9}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2188
    .line 2189
    .line 2190
    new-instance v11, Luo0;

    .line 2191
    .line 2192
    const/16 v14, 0x110

    .line 2193
    .line 2194
    invoke-direct {v11, v6, v14, v9}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2195
    .line 2196
    .line 2197
    new-instance v6, Luo0;

    .line 2198
    .line 2199
    const/4 v9, 0x4

    .line 2200
    const/16 v14, 0x111

    .line 2201
    .line 2202
    invoke-direct {v6, v14, v12, v9, v15}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2203
    .line 2204
    .line 2205
    new-instance v14, Luo0;

    .line 2206
    .line 2207
    const-string v9, "ThumbnailOrientation"

    .line 2208
    .line 2209
    move-object/from16 v82, v0

    .line 2210
    .line 2211
    const/16 v0, 0x112

    .line 2212
    .line 2213
    invoke-direct {v14, v9, v0, v12}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2214
    .line 2215
    .line 2216
    new-instance v0, Luo0;

    .line 2217
    .line 2218
    const/16 v9, 0x115

    .line 2219
    .line 2220
    invoke-direct {v0, v13, v9, v12}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2221
    .line 2222
    .line 2223
    new-instance v9, Luo0;

    .line 2224
    .line 2225
    const-string v13, "RowsPerStrip"

    .line 2226
    .line 2227
    move-object/from16 v86, v0

    .line 2228
    .line 2229
    const/16 v0, 0x116

    .line 2230
    .line 2231
    move-object/from16 v78, v1

    .line 2232
    .line 2233
    const/4 v1, 0x4

    .line 2234
    invoke-direct {v9, v0, v12, v1, v13}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2235
    .line 2236
    .line 2237
    new-instance v0, Luo0;

    .line 2238
    .line 2239
    const-string v13, "StripByteCounts"

    .line 2240
    .line 2241
    move-object/from16 v76, v2

    .line 2242
    .line 2243
    const/16 v2, 0x117

    .line 2244
    .line 2245
    invoke-direct {v0, v2, v12, v1, v13}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2246
    .line 2247
    .line 2248
    new-instance v1, Luo0;

    .line 2249
    .line 2250
    const-string v2, "XResolution"

    .line 2251
    .line 2252
    const/16 v12, 0x11a

    .line 2253
    .line 2254
    const/4 v13, 0x5

    .line 2255
    invoke-direct {v1, v2, v12, v13}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2256
    .line 2257
    .line 2258
    new-instance v2, Luo0;

    .line 2259
    .line 2260
    const-string v12, "YResolution"

    .line 2261
    .line 2262
    move-object/from16 v88, v0

    .line 2263
    .line 2264
    const/16 v0, 0x11b

    .line 2265
    .line 2266
    invoke-direct {v2, v12, v0, v13}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2267
    .line 2268
    .line 2269
    new-instance v0, Luo0;

    .line 2270
    .line 2271
    const-string v12, "PlanarConfiguration"

    .line 2272
    .line 2273
    const/16 v13, 0x11c

    .line 2274
    .line 2275
    move-object/from16 v89, v1

    .line 2276
    .line 2277
    const/4 v1, 0x3

    .line 2278
    invoke-direct {v0, v12, v13, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2279
    .line 2280
    .line 2281
    new-instance v12, Luo0;

    .line 2282
    .line 2283
    const-string v13, "ResolutionUnit"

    .line 2284
    .line 2285
    move-object/from16 v91, v0

    .line 2286
    .line 2287
    const/16 v0, 0x128

    .line 2288
    .line 2289
    invoke-direct {v12, v13, v0, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2290
    .line 2291
    .line 2292
    new-instance v0, Luo0;

    .line 2293
    .line 2294
    const-string v13, "TransferFunction"

    .line 2295
    .line 2296
    move-object/from16 v90, v2

    .line 2297
    .line 2298
    const/16 v2, 0x12d

    .line 2299
    .line 2300
    invoke-direct {v0, v13, v2, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2301
    .line 2302
    .line 2303
    new-instance v1, Luo0;

    .line 2304
    .line 2305
    const-string v2, "Software"

    .line 2306
    .line 2307
    const/16 v13, 0x131

    .line 2308
    .line 2309
    move-object/from16 v93, v0

    .line 2310
    .line 2311
    const/4 v0, 0x2

    .line 2312
    invoke-direct {v1, v2, v13, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2313
    .line 2314
    .line 2315
    new-instance v2, Luo0;

    .line 2316
    .line 2317
    const-string v13, "DateTime"

    .line 2318
    .line 2319
    move-object/from16 v94, v1

    .line 2320
    .line 2321
    const/16 v1, 0x132

    .line 2322
    .line 2323
    invoke-direct {v2, v13, v1, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2324
    .line 2325
    .line 2326
    new-instance v1, Luo0;

    .line 2327
    .line 2328
    const-string v13, "Artist"

    .line 2329
    .line 2330
    move-object/from16 v95, v2

    .line 2331
    .line 2332
    const/16 v2, 0x13b

    .line 2333
    .line 2334
    invoke-direct {v1, v13, v2, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2335
    .line 2336
    .line 2337
    new-instance v0, Luo0;

    .line 2338
    .line 2339
    const-string v2, "WhitePoint"

    .line 2340
    .line 2341
    const/16 v13, 0x13e

    .line 2342
    .line 2343
    move-object/from16 v96, v1

    .line 2344
    .line 2345
    const/4 v1, 0x5

    .line 2346
    invoke-direct {v0, v2, v13, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2347
    .line 2348
    .line 2349
    new-instance v2, Luo0;

    .line 2350
    .line 2351
    const-string v13, "PrimaryChromaticities"

    .line 2352
    .line 2353
    move-object/from16 v97, v0

    .line 2354
    .line 2355
    const/16 v0, 0x13f

    .line 2356
    .line 2357
    invoke-direct {v2, v13, v0, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2358
    .line 2359
    .line 2360
    new-instance v0, Luo0;

    .line 2361
    .line 2362
    const/4 v1, 0x4

    .line 2363
    const/16 v13, 0x14a

    .line 2364
    .line 2365
    invoke-direct {v0, v3, v13, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2366
    .line 2367
    .line 2368
    new-instance v13, Luo0;

    .line 2369
    .line 2370
    move-object/from16 v99, v0

    .line 2371
    .line 2372
    const-string v0, "JPEGInterchangeFormat"

    .line 2373
    .line 2374
    move-object/from16 v98, v2

    .line 2375
    .line 2376
    const/16 v2, 0x201

    .line 2377
    .line 2378
    invoke-direct {v13, v0, v2, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2379
    .line 2380
    .line 2381
    new-instance v0, Luo0;

    .line 2382
    .line 2383
    const-string v2, "JPEGInterchangeFormatLength"

    .line 2384
    .line 2385
    move-object/from16 v79, v4

    .line 2386
    .line 2387
    const/16 v4, 0x202

    .line 2388
    .line 2389
    invoke-direct {v0, v2, v4, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2390
    .line 2391
    .line 2392
    new-instance v1, Luo0;

    .line 2393
    .line 2394
    const-string v2, "YCbCrCoefficients"

    .line 2395
    .line 2396
    const/16 v4, 0x211

    .line 2397
    .line 2398
    move-object/from16 v101, v0

    .line 2399
    .line 2400
    const/4 v0, 0x5

    .line 2401
    invoke-direct {v1, v2, v4, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2402
    .line 2403
    .line 2404
    new-instance v0, Luo0;

    .line 2405
    .line 2406
    const-string v2, "YCbCrSubSampling"

    .line 2407
    .line 2408
    const/16 v4, 0x212

    .line 2409
    .line 2410
    move-object/from16 v102, v1

    .line 2411
    .line 2412
    const/4 v1, 0x3

    .line 2413
    invoke-direct {v0, v2, v4, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2414
    .line 2415
    .line 2416
    new-instance v2, Luo0;

    .line 2417
    .line 2418
    const-string v4, "YCbCrPositioning"

    .line 2419
    .line 2420
    move-object/from16 v103, v0

    .line 2421
    .line 2422
    const/16 v0, 0x213

    .line 2423
    .line 2424
    invoke-direct {v2, v4, v0, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2425
    .line 2426
    .line 2427
    new-instance v0, Luo0;

    .line 2428
    .line 2429
    const-string v1, "ReferenceBlackWhite"

    .line 2430
    .line 2431
    const/16 v4, 0x214

    .line 2432
    .line 2433
    move-object/from16 v104, v2

    .line 2434
    .line 2435
    const/4 v2, 0x5

    .line 2436
    invoke-direct {v0, v1, v4, v2}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2437
    .line 2438
    .line 2439
    new-instance v1, Luo0;

    .line 2440
    .line 2441
    const-string v2, "Copyright"

    .line 2442
    .line 2443
    const v4, 0x8298

    .line 2444
    .line 2445
    .line 2446
    move-object/from16 v105, v0

    .line 2447
    .line 2448
    const/4 v0, 0x2

    .line 2449
    invoke-direct {v1, v2, v4, v0}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2450
    .line 2451
    .line 2452
    new-instance v0, Luo0;

    .line 2453
    .line 2454
    move-object/from16 v106, v1

    .line 2455
    .line 2456
    move-object/from16 v4, v16

    .line 2457
    .line 2458
    const v1, 0x8769

    .line 2459
    .line 2460
    .line 2461
    const/4 v2, 0x4

    .line 2462
    invoke-direct {v0, v4, v1, v2}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2463
    .line 2464
    .line 2465
    new-instance v1, Luo0;

    .line 2466
    .line 2467
    move-object/from16 v107, v0

    .line 2468
    .line 2469
    move-object/from16 v80, v5

    .line 2470
    .line 2471
    move-object/from16 v0, v69

    .line 2472
    .line 2473
    const v5, 0x8825

    .line 2474
    .line 2475
    .line 2476
    invoke-direct {v1, v0, v5, v2}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2477
    .line 2478
    .line 2479
    new-instance v5, Luo0;

    .line 2480
    .line 2481
    const-string v2, "DNGVersion"

    .line 2482
    .line 2483
    move-object/from16 v108, v1

    .line 2484
    .line 2485
    const v1, 0xc612

    .line 2486
    .line 2487
    .line 2488
    move-object/from16 v84, v6

    .line 2489
    .line 2490
    const/4 v6, 0x1

    .line 2491
    invoke-direct {v5, v2, v1, v6}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2492
    .line 2493
    .line 2494
    new-instance v1, Luo0;

    .line 2495
    .line 2496
    const-string v2, "DefaultCropSize"

    .line 2497
    .line 2498
    const v6, 0xc620

    .line 2499
    .line 2500
    .line 2501
    move-object/from16 v109, v5

    .line 2502
    .line 2503
    move-object/from16 v81, v7

    .line 2504
    .line 2505
    const/4 v5, 0x3

    .line 2506
    const/4 v7, 0x4

    .line 2507
    invoke-direct {v1, v6, v5, v7, v2}, Luo0;-><init>(IIILjava/lang/String;)V

    .line 2508
    .line 2509
    .line 2510
    move-object/from16 v110, v1

    .line 2511
    .line 2512
    move-object/from16 v75, v8

    .line 2513
    .line 2514
    move-object/from16 v87, v9

    .line 2515
    .line 2516
    move-object/from16 v77, v10

    .line 2517
    .line 2518
    move-object/from16 v83, v11

    .line 2519
    .line 2520
    move-object/from16 v92, v12

    .line 2521
    .line 2522
    move-object/from16 v100, v13

    .line 2523
    .line 2524
    move-object/from16 v85, v14

    .line 2525
    .line 2526
    filled-new-array/range {v74 .. v110}, [Luo0;

    .line 2527
    .line 2528
    .line 2529
    move-result-object v74

    .line 2530
    new-instance v1, Luo0;

    .line 2531
    .line 2532
    const/16 v14, 0x111

    .line 2533
    .line 2534
    invoke-direct {v1, v15, v14, v5}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2535
    .line 2536
    .line 2537
    sput-object v1, Lxo0;->W:Luo0;

    .line 2538
    .line 2539
    new-instance v1, Luo0;

    .line 2540
    .line 2541
    const-string v2, "ThumbnailImage"

    .line 2542
    .line 2543
    const/4 v10, 0x7

    .line 2544
    const/16 v14, 0x100

    .line 2545
    .line 2546
    invoke-direct {v1, v2, v14, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2547
    .line 2548
    .line 2549
    new-instance v2, Luo0;

    .line 2550
    .line 2551
    const-string v5, "CameraSettingsIFDPointer"

    .line 2552
    .line 2553
    const/16 v6, 0x2020

    .line 2554
    .line 2555
    invoke-direct {v2, v5, v6, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2556
    .line 2557
    .line 2558
    new-instance v5, Luo0;

    .line 2559
    .line 2560
    const-string v6, "ImageProcessingIFDPointer"

    .line 2561
    .line 2562
    const/16 v8, 0x2040

    .line 2563
    .line 2564
    invoke-direct {v5, v6, v8, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2565
    .line 2566
    .line 2567
    filled-new-array {v1, v2, v5}, [Luo0;

    .line 2568
    .line 2569
    .line 2570
    move-result-object v76

    .line 2571
    new-instance v1, Luo0;

    .line 2572
    .line 2573
    const-string v2, "PreviewImageStart"

    .line 2574
    .line 2575
    const/16 v5, 0x101

    .line 2576
    .line 2577
    invoke-direct {v1, v2, v5, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2578
    .line 2579
    .line 2580
    new-instance v2, Luo0;

    .line 2581
    .line 2582
    const-string v5, "PreviewImageLength"

    .line 2583
    .line 2584
    const/16 v6, 0x102

    .line 2585
    .line 2586
    invoke-direct {v2, v5, v6, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2587
    .line 2588
    .line 2589
    filled-new-array {v1, v2}, [Luo0;

    .line 2590
    .line 2591
    .line 2592
    move-result-object v77

    .line 2593
    new-instance v1, Luo0;

    .line 2594
    .line 2595
    const-string v2, "AspectFrame"

    .line 2596
    .line 2597
    const/16 v5, 0x1113

    .line 2598
    .line 2599
    const/4 v7, 0x3

    .line 2600
    invoke-direct {v1, v2, v5, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2601
    .line 2602
    .line 2603
    filled-new-array {v1}, [Luo0;

    .line 2604
    .line 2605
    .line 2606
    move-result-object v78

    .line 2607
    new-instance v1, Luo0;

    .line 2608
    .line 2609
    const-string v2, "ColorSpace"

    .line 2610
    .line 2611
    const/16 v5, 0x37

    .line 2612
    .line 2613
    invoke-direct {v1, v2, v5, v7}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2614
    .line 2615
    .line 2616
    filled-new-array {v1}, [Luo0;

    .line 2617
    .line 2618
    .line 2619
    move-result-object v79

    .line 2620
    move-object/from16 v75, v70

    .line 2621
    .line 2622
    filled-new-array/range {v70 .. v79}, [[Luo0;

    .line 2623
    .line 2624
    .line 2625
    move-result-object v1

    .line 2626
    sput-object v1, Lxo0;->X:[[Luo0;

    .line 2627
    .line 2628
    new-instance v5, Luo0;

    .line 2629
    .line 2630
    const/4 v1, 0x4

    .line 2631
    const/16 v13, 0x14a

    .line 2632
    .line 2633
    invoke-direct {v5, v3, v13, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2634
    .line 2635
    .line 2636
    new-instance v6, Luo0;

    .line 2637
    .line 2638
    const v2, 0x8769

    .line 2639
    .line 2640
    .line 2641
    invoke-direct {v6, v4, v2, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2642
    .line 2643
    .line 2644
    new-instance v7, Luo0;

    .line 2645
    .line 2646
    const v2, 0x8825

    .line 2647
    .line 2648
    .line 2649
    invoke-direct {v7, v0, v2, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2650
    .line 2651
    .line 2652
    new-instance v8, Luo0;

    .line 2653
    .line 2654
    const-string v0, "InteroperabilityIFDPointer"

    .line 2655
    .line 2656
    const v2, 0xa005

    .line 2657
    .line 2658
    .line 2659
    invoke-direct {v8, v0, v2, v1}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2660
    .line 2661
    .line 2662
    new-instance v9, Luo0;

    .line 2663
    .line 2664
    const-string v0, "CameraSettingsIFDPointer"

    .line 2665
    .line 2666
    const/16 v1, 0x2020

    .line 2667
    .line 2668
    const/4 v10, 0x1

    .line 2669
    invoke-direct {v9, v0, v1, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2670
    .line 2671
    .line 2672
    new-instance v0, Luo0;

    .line 2673
    .line 2674
    const-string v1, "ImageProcessingIFDPointer"

    .line 2675
    .line 2676
    const/16 v2, 0x2040

    .line 2677
    .line 2678
    invoke-direct {v0, v1, v2, v10}, Luo0;-><init>(Ljava/lang/String;II)V

    .line 2679
    .line 2680
    .line 2681
    move-object v10, v0

    .line 2682
    filled-new-array/range {v5 .. v10}, [Luo0;

    .line 2683
    .line 2684
    .line 2685
    move-result-object v0

    .line 2686
    sput-object v0, Lxo0;->Y:[Luo0;

    .line 2687
    .line 2688
    const/16 v7, 0xa

    .line 2689
    .line 2690
    new-array v0, v7, [Ljava/util/HashMap;

    .line 2691
    .line 2692
    sput-object v0, Lxo0;->Z:[Ljava/util/HashMap;

    .line 2693
    .line 2694
    new-array v0, v7, [Ljava/util/HashMap;

    .line 2695
    .line 2696
    sput-object v0, Lxo0;->a0:[Ljava/util/HashMap;

    .line 2697
    .line 2698
    new-instance v0, Ljava/util/HashSet;

    .line 2699
    .line 2700
    const-string v1, "ExposureTime"

    .line 2701
    .line 2702
    const-string v2, "SubjectDistance"

    .line 2703
    .line 2704
    const-string v3, "FNumber"

    .line 2705
    .line 2706
    const-string v4, "DigitalZoomRatio"

    .line 2707
    .line 2708
    filled-new-array {v3, v4, v1, v2}, [Ljava/lang/String;

    .line 2709
    .line 2710
    .line 2711
    move-result-object v1

    .line 2712
    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 2713
    .line 2714
    .line 2715
    move-result-object v1

    .line 2716
    invoke-direct {v0, v1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 2717
    .line 2718
    .line 2719
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 2720
    .line 2721
    .line 2722
    move-result-object v0

    .line 2723
    sput-object v0, Lxo0;->b0:Ljava/util/Set;

    .line 2724
    .line 2725
    new-instance v0, Ljava/util/HashMap;

    .line 2726
    .line 2727
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 2728
    .line 2729
    .line 2730
    sput-object v0, Lxo0;->c0:Ljava/util/HashMap;

    .line 2731
    .line 2732
    const-string v0, "US-ASCII"

    .line 2733
    .line 2734
    invoke-static {v0}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 2735
    .line 2736
    .line 2737
    move-result-object v0

    .line 2738
    sput-object v0, Lxo0;->d0:Ljava/nio/charset/Charset;

    .line 2739
    .line 2740
    const-string v1, "Exif\u0000\u0000"

    .line 2741
    .line 2742
    invoke-virtual {v1, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 2743
    .line 2744
    .line 2745
    move-result-object v1

    .line 2746
    sput-object v1, Lxo0;->e0:[B

    .line 2747
    .line 2748
    const-string v1, "http://ns.adobe.com/xap/1.0/\u0000"

    .line 2749
    .line 2750
    invoke-virtual {v1, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 2751
    .line 2752
    .line 2753
    move-result-object v0

    .line 2754
    sput-object v0, Lxo0;->f0:[B

    .line 2755
    .line 2756
    new-instance v0, Ljava/text/SimpleDateFormat;

    .line 2757
    .line 2758
    sget-object v1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 2759
    .line 2760
    const-string v2, "yyyy:MM:dd HH:mm:ss"

    .line 2761
    .line 2762
    invoke-direct {v0, v2, v1}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 2763
    .line 2764
    .line 2765
    const-string v2, "UTC"

    .line 2766
    .line 2767
    invoke-static {v2}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    .line 2768
    .line 2769
    .line 2770
    move-result-object v2

    .line 2771
    invoke-virtual {v0, v2}, Ljava/text/DateFormat;->setTimeZone(Ljava/util/TimeZone;)V

    .line 2772
    .line 2773
    .line 2774
    new-instance v0, Ljava/text/SimpleDateFormat;

    .line 2775
    .line 2776
    const-string v2, "yyyy-MM-dd HH:mm:ss"

    .line 2777
    .line 2778
    invoke-direct {v0, v2, v1}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 2779
    .line 2780
    .line 2781
    const-string v1, "UTC"

    .line 2782
    .line 2783
    invoke-static {v1}, Ljava/util/TimeZone;->getTimeZone(Ljava/lang/String;)Ljava/util/TimeZone;

    .line 2784
    .line 2785
    .line 2786
    move-result-object v1

    .line 2787
    invoke-virtual {v0, v1}, Ljava/text/DateFormat;->setTimeZone(Ljava/util/TimeZone;)V

    .line 2788
    .line 2789
    .line 2790
    move/from16 v0, v49

    .line 2791
    .line 2792
    :goto_0
    sget-object v1, Lxo0;->X:[[Luo0;

    .line 2793
    .line 2794
    array-length v2, v1

    .line 2795
    if-ge v0, v2, :cond_1

    .line 2796
    .line 2797
    sget-object v2, Lxo0;->Z:[Ljava/util/HashMap;

    .line 2798
    .line 2799
    new-instance v3, Ljava/util/HashMap;

    .line 2800
    .line 2801
    invoke-direct {v3}, Ljava/util/HashMap;-><init>()V

    .line 2802
    .line 2803
    .line 2804
    aput-object v3, v2, v0

    .line 2805
    .line 2806
    sget-object v2, Lxo0;->a0:[Ljava/util/HashMap;

    .line 2807
    .line 2808
    new-instance v3, Ljava/util/HashMap;

    .line 2809
    .line 2810
    invoke-direct {v3}, Ljava/util/HashMap;-><init>()V

    .line 2811
    .line 2812
    .line 2813
    aput-object v3, v2, v0

    .line 2814
    .line 2815
    aget-object v1, v1, v0

    .line 2816
    .line 2817
    array-length v2, v1

    .line 2818
    move/from16 v3, v49

    .line 2819
    .line 2820
    :goto_1
    if-ge v3, v2, :cond_0

    .line 2821
    .line 2822
    aget-object v4, v1, v3

    .line 2823
    .line 2824
    sget-object v5, Lxo0;->Z:[Ljava/util/HashMap;

    .line 2825
    .line 2826
    aget-object v5, v5, v0

    .line 2827
    .line 2828
    iget-char v6, v4, Luo0;->a:C

    .line 2829
    .line 2830
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2831
    .line 2832
    .line 2833
    move-result-object v6

    .line 2834
    invoke-virtual {v5, v6, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2835
    .line 2836
    .line 2837
    sget-object v5, Lxo0;->a0:[Ljava/util/HashMap;

    .line 2838
    .line 2839
    aget-object v5, v5, v0

    .line 2840
    .line 2841
    iget-object v6, v4, Luo0;->b:Ljava/lang/String;

    .line 2842
    .line 2843
    invoke-virtual {v5, v6, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2844
    .line 2845
    .line 2846
    add-int/lit8 v3, v3, 0x1

    .line 2847
    .line 2848
    goto :goto_1

    .line 2849
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 2850
    .line 2851
    goto :goto_0

    .line 2852
    :cond_1
    sget-object v0, Lxo0;->c0:Ljava/util/HashMap;

    .line 2853
    .line 2854
    sget-object v1, Lxo0;->Y:[Luo0;

    .line 2855
    .line 2856
    aget-object v2, v1, v49

    .line 2857
    .line 2858
    iget-char v2, v2, Luo0;->a:C

    .line 2859
    .line 2860
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2861
    .line 2862
    .line 2863
    move-result-object v2

    .line 2864
    move-object/from16 v3, v68

    .line 2865
    .line 2866
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2867
    .line 2868
    .line 2869
    const/16 v58, 0x1

    .line 2870
    .line 2871
    aget-object v2, v1, v58

    .line 2872
    .line 2873
    iget-char v2, v2, Luo0;->a:C

    .line 2874
    .line 2875
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2876
    .line 2877
    .line 2878
    move-result-object v2

    .line 2879
    move-object/from16 v3, v67

    .line 2880
    .line 2881
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2882
    .line 2883
    .line 2884
    const/16 v60, 0x2

    .line 2885
    .line 2886
    aget-object v2, v1, v60

    .line 2887
    .line 2888
    iget-char v2, v2, Luo0;->a:C

    .line 2889
    .line 2890
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2891
    .line 2892
    .line 2893
    move-result-object v2

    .line 2894
    move-object/from16 v3, v66

    .line 2895
    .line 2896
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2897
    .line 2898
    .line 2899
    const/16 v62, 0x3

    .line 2900
    .line 2901
    aget-object v2, v1, v62

    .line 2902
    .line 2903
    iget-char v2, v2, Luo0;->a:C

    .line 2904
    .line 2905
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2906
    .line 2907
    .line 2908
    move-result-object v2

    .line 2909
    move-object/from16 v3, v65

    .line 2910
    .line 2911
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2912
    .line 2913
    .line 2914
    const/16 v61, 0x4

    .line 2915
    .line 2916
    aget-object v2, v1, v61

    .line 2917
    .line 2918
    iget-char v2, v2, Luo0;->a:C

    .line 2919
    .line 2920
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2921
    .line 2922
    .line 2923
    move-result-object v2

    .line 2924
    move-object/from16 v3, v64

    .line 2925
    .line 2926
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2927
    .line 2928
    .line 2929
    const/16 v59, 0x5

    .line 2930
    .line 2931
    aget-object v1, v1, v59

    .line 2932
    .line 2933
    iget-char v1, v1, Luo0;->a:C

    .line 2934
    .line 2935
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2936
    .line 2937
    .line 2938
    move-result-object v1

    .line 2939
    move-object/from16 v2, v63

    .line 2940
    .line 2941
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2942
    .line 2943
    .line 2944
    const-string v0, ".*[1-9].*"

    .line 2945
    .line 2946
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 2947
    .line 2948
    .line 2949
    const-string v0, "^(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 2950
    .line 2951
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 2952
    .line 2953
    .line 2954
    move-result-object v0

    .line 2955
    sput-object v0, Lxo0;->g0:Ljava/util/regex/Pattern;

    .line 2956
    .line 2957
    const-string v0, "^(\\d{4}):(\\d{2}):(\\d{2})\\s(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 2958
    .line 2959
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 2960
    .line 2961
    .line 2962
    move-result-object v0

    .line 2963
    sput-object v0, Lxo0;->h0:Ljava/util/regex/Pattern;

    .line 2964
    .line 2965
    const-string v0, "^(\\d{4})-(\\d{2})-(\\d{2})\\s(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 2966
    .line 2967
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 2968
    .line 2969
    .line 2970
    move-result-object v0

    .line 2971
    sput-object v0, Lxo0;->i0:Ljava/util/regex/Pattern;

    .line 2972
    .line 2973
    return-void

    .line 2974
    nop

    .line 2975
    :array_0
    .array-data 1
        -0x1t
        -0x28t
        -0x1t
    .end array-data

    .line 2976
    .line 2977
    .line 2978
    .line 2979
    .line 2980
    .line 2981
    :array_1
    .array-data 1
        0x66t
        0x74t
        0x79t
        0x70t
    .end array-data

    .line 2982
    .line 2983
    .line 2984
    .line 2985
    .line 2986
    .line 2987
    :array_2
    .array-data 1
        0x6dt
        0x69t
        0x66t
        0x31t
    .end array-data

    .line 2988
    .line 2989
    .line 2990
    .line 2991
    .line 2992
    .line 2993
    :array_3
    .array-data 1
        0x68t
        0x65t
        0x69t
        0x63t
    .end array-data

    .line 2994
    .line 2995
    .line 2996
    .line 2997
    .line 2998
    .line 2999
    :array_4
    .array-data 1
        0x61t
        0x76t
        0x69t
        0x66t
    .end array-data

    .line 3000
    .line 3001
    .line 3002
    .line 3003
    .line 3004
    .line 3005
    :array_5
    .array-data 1
        0x61t
        0x76t
        0x69t
        0x73t
    .end array-data

    .line 3006
    .line 3007
    .line 3008
    .line 3009
    .line 3010
    .line 3011
    :array_6
    .array-data 1
        0x4ft
        0x4ct
        0x59t
        0x4dt
        0x50t
        0x0t
    .end array-data

    .line 3012
    .line 3013
    .line 3014
    .line 3015
    .line 3016
    .line 3017
    .line 3018
    nop

    .line 3019
    :array_7
    .array-data 1
        0x4ft
        0x4ct
        0x59t
        0x4dt
        0x50t
        0x55t
        0x53t
        0x0t
        0x49t
        0x49t
    .end array-data

    .line 3020
    .line 3021
    .line 3022
    .line 3023
    .line 3024
    .line 3025
    .line 3026
    .line 3027
    .line 3028
    nop

    .line 3029
    :array_8
    .array-data 1
        -0x77t
        0x50t
        0x4et
        0x47t
        0xdt
        0xat
        0x1at
        0xat
    .end array-data

    .line 3030
    .line 3031
    .line 3032
    .line 3033
    .line 3034
    .line 3035
    .line 3036
    .line 3037
    :array_9
    .array-data 1
        0x52t
        0x49t
        0x46t
        0x46t
    .end array-data

    .line 3038
    .line 3039
    .line 3040
    .line 3041
    .line 3042
    .line 3043
    :array_a
    .array-data 1
        0x57t
        0x45t
        0x42t
        0x50t
    .end array-data

    .line 3044
    .line 3045
    .line 3046
    .line 3047
    .line 3048
    .line 3049
    :array_b
    .array-data 1
        0x45t
        0x58t
        0x49t
        0x46t
    .end array-data

    .line 3050
    .line 3051
    .line 3052
    .line 3053
    .line 3054
    .line 3055
    :array_c
    .array-data 1
        -0x63t
        0x1t
        0x2at
    .end array-data

    .line 3056
    .line 3057
    .line 3058
    .line 3059
    .line 3060
    .line 3061
    :array_d
    .array-data 4
        0x0
        0x1
        0x1
        0x2
        0x4
        0x8
        0x1
        0x1
        0x2
        0x4
        0x8
        0x4
        0x8
        0x1
    .end array-data

    .line 3062
    .line 3063
    .line 3064
    .line 3065
    .line 3066
    .line 3067
    .line 3068
    .line 3069
    .line 3070
    .line 3071
    .line 3072
    .line 3073
    .line 3074
    .line 3075
    .line 3076
    .line 3077
    .line 3078
    .line 3079
    .line 3080
    .line 3081
    .line 3082
    .line 3083
    .line 3084
    .line 3085
    .line 3086
    .line 3087
    .line 3088
    .line 3089
    .line 3090
    .line 3091
    .line 3092
    .line 3093
    :array_e
    .array-data 1
        0x41t
        0x53t
        0x43t
        0x49t
        0x49t
        0x0t
        0x0t
        0x0t
    .end array-data
.end method

.method public constructor <init>(Ljava/io/File;)V
    .locals 2

    .line 101
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 102
    sget-object v0, Lxo0;->X:[[Luo0;

    array-length v1, v0

    new-array v1, v1, [Ljava/util/HashMap;

    iput-object v1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 103
    new-instance v1, Ljava/util/HashSet;

    array-length v0, v0

    invoke-direct {v1, v0}, Ljava/util/HashSet;-><init>(I)V

    iput-object v1, p0, Lxo0;->g:Ljava/util/HashSet;

    .line 104
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    iput-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    if-eqz p1, :cond_0

    .line 105
    invoke-virtual {p1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {p0, p1}, Lxo0;->s(Ljava/lang/String;)V

    return-void

    .line 106
    :cond_0
    const-string p0, "file cannot be null"

    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    const/4 p0, 0x0

    throw p0
.end method

.method public constructor <init>(Ljava/io/InputStream;)V
    .locals 6

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lxo0;->X:[[Luo0;

    .line 5
    .line 6
    array-length v1, v0

    .line 7
    new-array v1, v1, [Ljava/util/HashMap;

    .line 8
    .line 9
    iput-object v1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 10
    .line 11
    new-instance v1, Ljava/util/HashSet;

    .line 12
    .line 13
    array-length v0, v0

    .line 14
    invoke-direct {v1, v0}, Ljava/util/HashSet;-><init>(I)V

    .line 15
    .line 16
    .line 17
    iput-object v1, p0, Lxo0;->g:Ljava/util/HashSet;

    .line 18
    .line 19
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 20
    .line 21
    iput-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 22
    .line 23
    const/4 v0, 0x0

    .line 24
    if-eqz p1, :cond_2

    .line 25
    .line 26
    iput-object v0, p0, Lxo0;->a:Ljava/lang/String;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    iput-boolean v1, p0, Lxo0;->e:Z

    .line 30
    .line 31
    instance-of v1, p1, Landroid/content/res/AssetManager$AssetInputStream;

    .line 32
    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    move-object v1, p1

    .line 36
    check-cast v1, Landroid/content/res/AssetManager$AssetInputStream;

    .line 37
    .line 38
    iput-object v1, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;

    .line 39
    .line 40
    iput-object v0, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    instance-of v1, p1, Ljava/io/FileInputStream;

    .line 44
    .line 45
    if-eqz v1, :cond_1

    .line 46
    .line 47
    move-object v1, p1

    .line 48
    check-cast v1, Ljava/io/FileInputStream;

    .line 49
    .line 50
    invoke-virtual {v1}, Ljava/io/FileInputStream;->getFD()Ljava/io/FileDescriptor;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    :try_start_0
    sget v3, Landroid/system/OsConstants;->SEEK_CUR:I

    .line 55
    .line 56
    const-wide/16 v4, 0x0

    .line 57
    .line 58
    invoke-static {v2, v4, v5, v3}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 59
    .line 60
    .line 61
    iput-object v0, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;

    .line 62
    .line 63
    invoke-virtual {v1}, Ljava/io/FileInputStream;->getFD()Ljava/io/FileDescriptor;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    iput-object v0, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :catch_0
    sget-boolean v1, Lxo0;->v:Z

    .line 71
    .line 72
    if-eqz v1, :cond_1

    .line 73
    .line 74
    const-string v1, "ExifInterface"

    .line 75
    .line 76
    const-string v2, "The file descriptor for the given input is not seekable"

    .line 77
    .line 78
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    :cond_1
    iput-object v0, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;

    .line 82
    .line 83
    iput-object v0, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 84
    .line 85
    :goto_0
    invoke-virtual {p0, p1}, Lxo0;->u(Ljava/io/InputStream;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :cond_2
    const-string p0, "inputStream cannot be null"

    .line 90
    .line 91
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    throw v0
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 2

    .line 95
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 96
    sget-object v0, Lxo0;->X:[[Luo0;

    array-length v1, v0

    new-array v1, v1, [Ljava/util/HashMap;

    iput-object v1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 97
    new-instance v1, Ljava/util/HashSet;

    array-length v0, v0

    invoke-direct {v1, v0}, Ljava/util/HashSet;-><init>(I)V

    iput-object v1, p0, Lxo0;->g:Ljava/util/HashSet;

    .line 98
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    iput-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    if-eqz p1, :cond_0

    .line 99
    invoke-virtual {p0, p1}, Lxo0;->s(Ljava/lang/String;)V

    return-void

    .line 100
    :cond_0
    const-string p0, "filename cannot be null"

    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    const/4 p0, 0x0

    throw p0
.end method

.method public static b(Ljava/lang/String;Ljava/lang/String;)D
    .locals 11

    .line 1
    const-string v0, "/"

    .line 2
    .line 3
    :try_start_0
    const-string v1, ","

    .line 4
    .line 5
    const/4 v2, -0x1

    .line 6
    invoke-virtual {p0, v1, v2}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    const/4 v1, 0x0

    .line 11
    aget-object v3, p0, v1

    .line 12
    .line 13
    invoke-virtual {v3, v0, v2}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    aget-object v4, v3, v1

    .line 18
    .line 19
    invoke-virtual {v4}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    invoke-static {v4}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 24
    .line 25
    .line 26
    move-result-wide v4

    .line 27
    const/4 v6, 0x1

    .line 28
    aget-object v3, v3, v6

    .line 29
    .line 30
    invoke-virtual {v3}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    invoke-static {v3}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 35
    .line 36
    .line 37
    move-result-wide v7

    .line 38
    div-double/2addr v4, v7

    .line 39
    aget-object v3, p0, v6

    .line 40
    .line 41
    invoke-virtual {v3, v0, v2}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    aget-object v7, v3, v1

    .line 46
    .line 47
    invoke-virtual {v7}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v7

    .line 51
    invoke-static {v7}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 52
    .line 53
    .line 54
    move-result-wide v7

    .line 55
    aget-object v3, v3, v6

    .line 56
    .line 57
    invoke-virtual {v3}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    invoke-static {v3}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 62
    .line 63
    .line 64
    move-result-wide v9

    .line 65
    div-double/2addr v7, v9

    .line 66
    const/4 v3, 0x2

    .line 67
    aget-object p0, p0, v3

    .line 68
    .line 69
    invoke-virtual {p0, v0, v2}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    aget-object v0, p0, v1

    .line 74
    .line 75
    invoke-virtual {v0}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    invoke-static {v0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 80
    .line 81
    .line 82
    move-result-wide v0

    .line 83
    aget-object p0, p0, v6

    .line 84
    .line 85
    invoke-virtual {p0}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 90
    .line 91
    .line 92
    move-result-wide v2

    .line 93
    div-double/2addr v0, v2

    .line 94
    const-wide/high16 v2, 0x404e000000000000L    # 60.0

    .line 95
    .line 96
    div-double/2addr v7, v2

    .line 97
    add-double/2addr v7, v4

    .line 98
    const-wide v2, 0x40ac200000000000L    # 3600.0

    .line 99
    .line 100
    .line 101
    .line 102
    .line 103
    div-double/2addr v0, v2

    .line 104
    add-double/2addr v0, v7

    .line 105
    const-string p0, "S"

    .line 106
    .line 107
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    if-nez p0, :cond_1

    .line 112
    .line 113
    const-string p0, "W"

    .line 114
    .line 115
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result p0

    .line 119
    if-nez p0, :cond_1

    .line 120
    .line 121
    const-string p0, "N"

    .line 122
    .line 123
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result p0

    .line 127
    if-nez p0, :cond_0

    .line 128
    .line 129
    const-string p0, "E"

    .line 130
    .line 131
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result p0

    .line 135
    if-nez p0, :cond_0

    .line 136
    .line 137
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 138
    .line 139
    invoke-direct {p0}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 140
    .line 141
    .line 142
    throw p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/ArrayIndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_0

    .line 143
    :cond_0
    return-wide v0

    .line 144
    :cond_1
    neg-double p0, v0

    .line 145
    return-wide p0

    .line 146
    :catch_0
    move-exception p0

    .line 147
    goto :goto_0

    .line 148
    :catch_1
    move-exception p0

    .line 149
    :goto_0
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 150
    .line 151
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/Throwable;)V

    .line 152
    .line 153
    .line 154
    throw p1
.end method

.method public static q(Ljava/lang/String;)Landroid/util/Pair;
    .locals 13

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    const/4 v1, 0x5

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/16 v2, 0xa

    .line 12
    .line 13
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    const/4 v3, 0x2

    .line 18
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object v4

    .line 22
    const/4 v5, -0x1

    .line 23
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object v6

    .line 27
    const-string v7, ","

    .line 28
    .line 29
    invoke-virtual {p0, v7}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 30
    .line 31
    .line 32
    move-result v8

    .line 33
    const/4 v9, 0x0

    .line 34
    const/4 v10, 0x1

    .line 35
    if-eqz v8, :cond_8

    .line 36
    .line 37
    invoke-virtual {p0, v7, v5}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    aget-object v0, p0, v9

    .line 42
    .line 43
    invoke-static {v0}, Lxo0;->q(Ljava/lang/String;)Landroid/util/Pair;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iget-object v1, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v1, Ljava/lang/Integer;

    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-ne v1, v3, :cond_0

    .line 56
    .line 57
    return-object v0

    .line 58
    :cond_0
    :goto_0
    array-length v1, p0

    .line 59
    if-ge v10, v1, :cond_7

    .line 60
    .line 61
    aget-object v1, p0, v10

    .line 62
    .line 63
    invoke-static {v1}, Lxo0;->q(Ljava/lang/String;)Landroid/util/Pair;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    iget-object v2, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast v2, Ljava/lang/Integer;

    .line 70
    .line 71
    iget-object v3, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 72
    .line 73
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    if-nez v2, :cond_1

    .line 78
    .line 79
    iget-object v2, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v2, Ljava/lang/Integer;

    .line 82
    .line 83
    iget-object v3, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 84
    .line 85
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v2

    .line 89
    if-nez v2, :cond_1

    .line 90
    .line 91
    move v2, v5

    .line 92
    goto :goto_1

    .line 93
    :cond_1
    iget-object v2, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 94
    .line 95
    check-cast v2, Ljava/lang/Integer;

    .line 96
    .line 97
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result v2

    .line 101
    :goto_1
    iget-object v3, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v3, Ljava/lang/Integer;

    .line 104
    .line 105
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 106
    .line 107
    .line 108
    move-result v3

    .line 109
    if-eq v3, v5, :cond_3

    .line 110
    .line 111
    iget-object v3, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v3, Ljava/lang/Integer;

    .line 114
    .line 115
    iget-object v7, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 116
    .line 117
    invoke-virtual {v3, v7}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result v3

    .line 121
    if-nez v3, :cond_2

    .line 122
    .line 123
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v1, Ljava/lang/Integer;

    .line 126
    .line 127
    iget-object v3, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 128
    .line 129
    invoke-virtual {v1, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v1

    .line 133
    if-eqz v1, :cond_3

    .line 134
    .line 135
    :cond_2
    iget-object v1, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 136
    .line 137
    check-cast v1, Ljava/lang/Integer;

    .line 138
    .line 139
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    goto :goto_2

    .line 144
    :cond_3
    move v1, v5

    .line 145
    :goto_2
    if-ne v2, v5, :cond_4

    .line 146
    .line 147
    if-ne v1, v5, :cond_4

    .line 148
    .line 149
    new-instance p0, Landroid/util/Pair;

    .line 150
    .line 151
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    return-object p0

    .line 155
    :cond_4
    if-ne v2, v5, :cond_5

    .line 156
    .line 157
    new-instance v0, Landroid/util/Pair;

    .line 158
    .line 159
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 160
    .line 161
    .line 162
    move-result-object v1

    .line 163
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    goto :goto_3

    .line 167
    :cond_5
    if-ne v1, v5, :cond_6

    .line 168
    .line 169
    new-instance v0, Landroid/util/Pair;

    .line 170
    .line 171
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 172
    .line 173
    .line 174
    move-result-object v1

    .line 175
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 176
    .line 177
    .line 178
    :cond_6
    :goto_3
    add-int/lit8 v10, v10, 0x1

    .line 179
    .line 180
    goto :goto_0

    .line 181
    :cond_7
    return-object v0

    .line 182
    :cond_8
    const-string v7, "/"

    .line 183
    .line 184
    invoke-virtual {p0, v7}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 185
    .line 186
    .line 187
    move-result v8

    .line 188
    const-wide/16 v11, 0x0

    .line 189
    .line 190
    if-eqz v8, :cond_c

    .line 191
    .line 192
    invoke-virtual {p0, v7, v5}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object p0

    .line 196
    array-length v0, p0

    .line 197
    if-ne v0, v3, :cond_b

    .line 198
    .line 199
    :try_start_0
    aget-object v0, p0, v9

    .line 200
    .line 201
    invoke-static {v0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 202
    .line 203
    .line 204
    move-result-wide v7

    .line 205
    double-to-long v7, v7

    .line 206
    aget-object p0, p0, v10

    .line 207
    .line 208
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 209
    .line 210
    .line 211
    move-result-wide v9

    .line 212
    double-to-long v9, v9

    .line 213
    cmp-long p0, v7, v11

    .line 214
    .line 215
    if-ltz p0, :cond_a

    .line 216
    .line 217
    cmp-long p0, v9, v11

    .line 218
    .line 219
    if-ltz p0, :cond_a

    .line 220
    .line 221
    const-wide/32 v11, 0x7fffffff

    .line 222
    .line 223
    .line 224
    cmp-long p0, v7, v11

    .line 225
    .line 226
    if-gtz p0, :cond_9

    .line 227
    .line 228
    cmp-long p0, v9, v11

    .line 229
    .line 230
    if-gtz p0, :cond_9

    .line 231
    .line 232
    new-instance p0, Landroid/util/Pair;

    .line 233
    .line 234
    invoke-direct {p0, v2, v1}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    return-object p0

    .line 238
    :cond_9
    new-instance p0, Landroid/util/Pair;

    .line 239
    .line 240
    invoke-direct {p0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 241
    .line 242
    .line 243
    return-object p0

    .line 244
    :cond_a
    new-instance p0, Landroid/util/Pair;

    .line 245
    .line 246
    invoke-direct {p0, v2, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 247
    .line 248
    .line 249
    return-object p0

    .line 250
    :catch_0
    :cond_b
    new-instance p0, Landroid/util/Pair;

    .line 251
    .line 252
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 253
    .line 254
    .line 255
    return-object p0

    .line 256
    :cond_c
    :try_start_1
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 257
    .line 258
    .line 259
    move-result-wide v1

    .line 260
    cmp-long v3, v1, v11

    .line 261
    .line 262
    if-ltz v3, :cond_d

    .line 263
    .line 264
    const-wide/32 v7, 0xffff

    .line 265
    .line 266
    .line 267
    cmp-long v1, v1, v7

    .line 268
    .line 269
    if-gtz v1, :cond_d

    .line 270
    .line 271
    new-instance v1, Landroid/util/Pair;

    .line 272
    .line 273
    const/4 v2, 0x3

    .line 274
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 275
    .line 276
    .line 277
    move-result-object v2

    .line 278
    invoke-direct {v1, v2, v0}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 279
    .line 280
    .line 281
    return-object v1

    .line 282
    :cond_d
    if-gez v3, :cond_e

    .line 283
    .line 284
    new-instance v0, Landroid/util/Pair;

    .line 285
    .line 286
    const/16 v1, 0x9

    .line 287
    .line 288
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 289
    .line 290
    .line 291
    move-result-object v1

    .line 292
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 293
    .line 294
    .line 295
    return-object v0

    .line 296
    :cond_e
    new-instance v1, Landroid/util/Pair;

    .line 297
    .line 298
    invoke-direct {v1, v0, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/lang/NumberFormatException; {:try_start_1 .. :try_end_1} :catch_1

    .line 299
    .line 300
    .line 301
    return-object v1

    .line 302
    :catch_1
    :try_start_2
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 303
    .line 304
    .line 305
    new-instance p0, Landroid/util/Pair;

    .line 306
    .line 307
    const/16 v0, 0xc

    .line 308
    .line 309
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    invoke-direct {p0, v0, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/lang/NumberFormatException; {:try_start_2 .. :try_end_2} :catch_2

    .line 314
    .line 315
    .line 316
    return-object p0

    .line 317
    :catch_2
    new-instance p0, Landroid/util/Pair;

    .line 318
    .line 319
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 320
    .line 321
    .line 322
    return-object p0
.end method

.method public static x(Lso0;)Ljava/nio/ByteOrder;
    .locals 3

    .line 1
    invoke-virtual {p0}, Lso0;->readShort()S

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/16 v0, 0x4949

    .line 6
    .line 7
    const-string v1, "ExifInterface"

    .line 8
    .line 9
    sget-boolean v2, Lxo0;->v:Z

    .line 10
    .line 11
    if-eq p0, v0, :cond_2

    .line 12
    .line 13
    const/16 v0, 0x4d4d

    .line 14
    .line 15
    if-ne p0, v0, :cond_1

    .line 16
    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    const-string p0, "readExifSegment: Byte Align MM"

    .line 20
    .line 21
    invoke-static {v1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    :cond_0
    sget-object p0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_1
    const-string v0, "Invalid byte order: "

    .line 28
    .line 29
    invoke-static {p0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {p0, v0}, Lkk;->q(Ljava/lang/Object;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x0

    .line 37
    return-object p0

    .line 38
    :cond_2
    if-eqz v2, :cond_3

    .line 39
    .line 40
    const-string p0, "readExifSegment: Byte Align II"

    .line 41
    .line 42
    invoke-static {v1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 43
    .line 44
    .line 45
    :cond_3
    sget-object p0, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 46
    .line 47
    return-object p0
.end method


# virtual methods
.method public final A(Ljava/lang/String;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    sget-object v1, Lxo0;->X:[[Luo0;

    .line 3
    .line 4
    array-length v1, v1

    .line 5
    if-ge v0, v1, :cond_0

    .line 6
    .line 7
    iget-object v1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 8
    .line 9
    aget-object v1, v1, v0

    .line 10
    .line 11
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    return-void
.end method

.method public final B(Ljava/lang/String;ILjava/lang/String;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 2
    .line 3
    aget-object v0, p0, p2

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/HashMap;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    aget-object v0, p0, p2

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    aget-object v0, p0, p2

    .line 20
    .line 21
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lto0;

    .line 26
    .line 27
    invoke-virtual {v0, p3, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    aget-object p0, p0, p2

    .line 31
    .line 32
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    :cond_0
    return-void
.end method

.method public final C()V
    .locals 14

    .line 1
    const-string v0, "Failed to save new file. Original file is stored in "

    .line 2
    .line 3
    iget v1, p0, Lxo0;->d:I

    .line 4
    .line 5
    const/16 v2, 0xe

    .line 6
    .line 7
    const/16 v3, 0xd

    .line 8
    .line 9
    const/4 v4, 0x4

    .line 10
    if-eq v1, v4, :cond_0

    .line 11
    .line 12
    if-eq v1, v3, :cond_0

    .line 13
    .line 14
    if-eq v1, v2, :cond_0

    .line 15
    .line 16
    const-string p0, "ExifInterface only supports saving attributes for JPEG, PNG, and WebP formats."

    .line 17
    .line 18
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object v1, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 23
    .line 24
    if-nez v1, :cond_1

    .line 25
    .line 26
    iget-object v1, p0, Lxo0;->a:Ljava/lang/String;

    .line 27
    .line 28
    if-nez v1, :cond_1

    .line 29
    .line 30
    const-string p0, "ExifInterface does not support saving attributes for the current input."

    .line 31
    .line 32
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    iget-boolean v1, p0, Lxo0;->i:Z

    .line 37
    .line 38
    if-eqz v1, :cond_2

    .line 39
    .line 40
    iget-boolean v1, p0, Lxo0;->j:Z

    .line 41
    .line 42
    if-eqz v1, :cond_2

    .line 43
    .line 44
    iget-boolean v1, p0, Lxo0;->k:Z

    .line 45
    .line 46
    if-nez v1, :cond_2

    .line 47
    .line 48
    const-string p0, "ExifInterface does not support saving attributes when the image file has non-consecutive thumbnail strips"

    .line 49
    .line 50
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_2
    iget v1, p0, Lxo0;->o:I

    .line 55
    .line 56
    const/4 v5, 0x6

    .line 57
    const/4 v6, 0x0

    .line 58
    if-eq v1, v5, :cond_3

    .line 59
    .line 60
    const/4 v5, 0x7

    .line 61
    if-eq v1, v5, :cond_3

    .line 62
    .line 63
    move-object v1, v6

    .line 64
    goto :goto_0

    .line 65
    :cond_3
    invoke-virtual {p0}, Lxo0;->o()[B

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    :goto_0
    iput-object v1, p0, Lxo0;->n:[B

    .line 70
    .line 71
    :try_start_0
    const-string v1, "temp"

    .line 72
    .line 73
    const-string v5, "tmp"

    .line 74
    .line 75
    invoke-static {v1, v5}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;)Ljava/io/File;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    iget-object v5, p0, Lxo0;->a:Ljava/lang/String;

    .line 80
    .line 81
    const-wide/16 v7, 0x0

    .line 82
    .line 83
    if-eqz v5, :cond_4

    .line 84
    .line 85
    new-instance v5, Ljava/io/FileInputStream;

    .line 86
    .line 87
    iget-object v9, p0, Lxo0;->a:Ljava/lang/String;

    .line 88
    .line 89
    invoke-direct {v5, v9}, Ljava/io/FileInputStream;-><init>(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_4
    iget-object v5, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 94
    .line 95
    sget v9, Landroid/system/OsConstants;->SEEK_SET:I

    .line 96
    .line 97
    invoke-static {v5, v7, v8, v9}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J

    .line 98
    .line 99
    .line 100
    new-instance v5, Ljava/io/FileInputStream;

    .line 101
    .line 102
    iget-object v9, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 103
    .line 104
    invoke-direct {v5, v9}, Ljava/io/FileInputStream;-><init>(Ljava/io/FileDescriptor;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_9
    .catchall {:try_start_0 .. :try_end_0} :catchall_7

    .line 105
    .line 106
    .line 107
    :goto_1
    :try_start_1
    new-instance v9, Ljava/io/FileOutputStream;

    .line 108
    .line 109
    invoke-direct {v9, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_8
    .catchall {:try_start_1 .. :try_end_1} :catchall_6

    .line 110
    .line 111
    .line 112
    :try_start_2
    invoke-static {v5, v9}, Lm04;->d(Ljava/io/InputStream;Ljava/io/OutputStream;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_7
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 113
    .line 114
    .line 115
    invoke-static {v5}, Lm04;->a(Ljava/io/Closeable;)V

    .line 116
    .line 117
    .line 118
    invoke-static {v9}, Lm04;->a(Ljava/io/Closeable;)V

    .line 119
    .line 120
    .line 121
    const/4 v5, 0x0

    .line 122
    :try_start_3
    new-instance v9, Ljava/io/FileInputStream;

    .line 123
    .line 124
    invoke-direct {v9, v1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_4
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 125
    .line 126
    .line 127
    :try_start_4
    iget-object v10, p0, Lxo0;->a:Ljava/lang/String;

    .line 128
    .line 129
    if-eqz v10, :cond_5

    .line 130
    .line 131
    new-instance v10, Ljava/io/FileOutputStream;

    .line 132
    .line 133
    iget-object v11, p0, Lxo0;->a:Ljava/lang/String;

    .line 134
    .line 135
    invoke-direct {v10, v11}, Ljava/io/FileOutputStream;-><init>(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    goto :goto_2

    .line 139
    :cond_5
    iget-object v10, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 140
    .line 141
    sget v11, Landroid/system/OsConstants;->SEEK_SET:I

    .line 142
    .line 143
    invoke-static {v10, v7, v8, v11}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J

    .line 144
    .line 145
    .line 146
    new-instance v10, Ljava/io/FileOutputStream;

    .line 147
    .line 148
    iget-object v11, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 149
    .line 150
    invoke-direct {v10, v11}, Ljava/io/FileOutputStream;-><init>(Ljava/io/FileDescriptor;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_3
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 151
    .line 152
    .line 153
    :goto_2
    :try_start_5
    new-instance v11, Ljava/io/BufferedInputStream;

    .line 154
    .line 155
    invoke-direct {v11, v9}, Ljava/io/BufferedInputStream;-><init>(Ljava/io/InputStream;)V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_2
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 156
    .line 157
    .line 158
    :try_start_6
    new-instance v12, Ljava/io/BufferedOutputStream;

    .line 159
    .line 160
    invoke-direct {v12, v10}, Ljava/io/BufferedOutputStream;-><init>(Ljava/io/OutputStream;)V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_1
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 161
    .line 162
    .line 163
    :try_start_7
    iget v13, p0, Lxo0;->d:I

    .line 164
    .line 165
    if-ne v13, v4, :cond_6

    .line 166
    .line 167
    invoke-virtual {p0, v11, v12}, Lxo0;->D(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V

    .line 168
    .line 169
    .line 170
    goto :goto_3

    .line 171
    :cond_6
    if-ne v13, v3, :cond_7

    .line 172
    .line 173
    invoke-virtual {p0, v11, v12}, Lxo0;->E(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V

    .line 174
    .line 175
    .line 176
    goto :goto_3

    .line 177
    :cond_7
    if-ne v13, v2, :cond_8

    .line 178
    .line 179
    invoke-virtual {p0, v11, v12}, Lxo0;->F(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_0
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 180
    .line 181
    .line 182
    :cond_8
    :goto_3
    invoke-static {v11}, Lm04;->a(Ljava/io/Closeable;)V

    .line 183
    .line 184
    .line 185
    invoke-static {v12}, Lm04;->a(Ljava/io/Closeable;)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v1}, Ljava/io/File;->delete()Z

    .line 189
    .line 190
    .line 191
    iput-object v6, p0, Lxo0;->n:[B

    .line 192
    .line 193
    return-void

    .line 194
    :catch_0
    move-exception v2

    .line 195
    :goto_4
    move-object v6, v9

    .line 196
    goto :goto_7

    .line 197
    :catchall_0
    move-exception p0

    .line 198
    move-object v12, v6

    .line 199
    :goto_5
    move-object v6, v11

    .line 200
    goto/16 :goto_b

    .line 201
    .line 202
    :catch_1
    move-exception v2

    .line 203
    move-object v12, v6

    .line 204
    goto :goto_4

    .line 205
    :catch_2
    move-exception v2

    .line 206
    move-object v11, v6

    .line 207
    :goto_6
    move-object v12, v11

    .line 208
    goto :goto_4

    .line 209
    :catch_3
    move-exception v2

    .line 210
    move-object v10, v6

    .line 211
    move-object v11, v10

    .line 212
    goto :goto_6

    .line 213
    :catchall_1
    move-exception p0

    .line 214
    move-object v12, v6

    .line 215
    goto :goto_b

    .line 216
    :catch_4
    move-exception v2

    .line 217
    move-object v10, v6

    .line 218
    move-object v11, v10

    .line 219
    move-object v12, v11

    .line 220
    :goto_7
    :try_start_8
    new-instance v3, Ljava/io/FileInputStream;

    .line 221
    .line 222
    invoke-direct {v3, v1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_6
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 223
    .line 224
    .line 225
    :try_start_9
    iget-object v4, p0, Lxo0;->a:Ljava/lang/String;

    .line 226
    .line 227
    if-eqz v4, :cond_9

    .line 228
    .line 229
    new-instance v4, Ljava/io/FileOutputStream;

    .line 230
    .line 231
    iget-object p0, p0, Lxo0;->a:Ljava/lang/String;

    .line 232
    .line 233
    invoke-direct {v4, p0}, Ljava/io/FileOutputStream;-><init>(Ljava/lang/String;)V

    .line 234
    .line 235
    .line 236
    goto :goto_8

    .line 237
    :cond_9
    iget-object v4, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 238
    .line 239
    sget v6, Landroid/system/OsConstants;->SEEK_SET:I

    .line 240
    .line 241
    invoke-static {v4, v7, v8, v6}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J

    .line 242
    .line 243
    .line 244
    new-instance v4, Ljava/io/FileOutputStream;

    .line 245
    .line 246
    iget-object p0, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 247
    .line 248
    invoke-direct {v4, p0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/FileDescriptor;)V

    .line 249
    .line 250
    .line 251
    :goto_8
    move-object v10, v4

    .line 252
    invoke-static {v3, v10}, Lm04;->d(Ljava/io/InputStream;Ljava/io/OutputStream;)V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_5
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 253
    .line 254
    .line 255
    :try_start_a
    invoke-static {v3}, Lm04;->a(Ljava/io/Closeable;)V

    .line 256
    .line 257
    .line 258
    invoke-static {v10}, Lm04;->a(Ljava/io/Closeable;)V

    .line 259
    .line 260
    .line 261
    new-instance p0, Ljava/io/IOException;

    .line 262
    .line 263
    const-string v0, "Failed to save new file"

    .line 264
    .line 265
    invoke-direct {p0, v0, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 266
    .line 267
    .line 268
    throw p0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 269
    :catchall_2
    move-exception p0

    .line 270
    move-object v6, v3

    .line 271
    goto :goto_a

    .line 272
    :catch_5
    move-exception p0

    .line 273
    move-object v6, v3

    .line 274
    goto :goto_9

    .line 275
    :catch_6
    move-exception p0

    .line 276
    :goto_9
    const/4 v5, 0x1

    .line 277
    :try_start_b
    new-instance v2, Ljava/io/IOException;

    .line 278
    .line 279
    new-instance v3, Ljava/lang/StringBuilder;

    .line 280
    .line 281
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 282
    .line 283
    .line 284
    invoke-virtual {v1}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 289
    .line 290
    .line 291
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    invoke-direct {v2, v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 296
    .line 297
    .line 298
    throw v2
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 299
    :catchall_3
    move-exception p0

    .line 300
    :goto_a
    :try_start_c
    invoke-static {v6}, Lm04;->a(Ljava/io/Closeable;)V

    .line 301
    .line 302
    .line 303
    invoke-static {v10}, Lm04;->a(Ljava/io/Closeable;)V

    .line 304
    .line 305
    .line 306
    throw p0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_4

    .line 307
    :catchall_4
    move-exception p0

    .line 308
    goto :goto_5

    .line 309
    :goto_b
    invoke-static {v6}, Lm04;->a(Ljava/io/Closeable;)V

    .line 310
    .line 311
    .line 312
    invoke-static {v12}, Lm04;->a(Ljava/io/Closeable;)V

    .line 313
    .line 314
    .line 315
    if-nez v5, :cond_a

    .line 316
    .line 317
    invoke-virtual {v1}, Ljava/io/File;->delete()Z

    .line 318
    .line 319
    .line 320
    :cond_a
    throw p0

    .line 321
    :catchall_5
    move-exception p0

    .line 322
    :goto_c
    move-object v6, v5

    .line 323
    goto :goto_f

    .line 324
    :catch_7
    move-exception p0

    .line 325
    :goto_d
    move-object v6, v5

    .line 326
    goto :goto_e

    .line 327
    :catchall_6
    move-exception p0

    .line 328
    move-object v9, v6

    .line 329
    goto :goto_c

    .line 330
    :catch_8
    move-exception p0

    .line 331
    move-object v9, v6

    .line 332
    goto :goto_d

    .line 333
    :catchall_7
    move-exception p0

    .line 334
    move-object v9, v6

    .line 335
    goto :goto_f

    .line 336
    :catch_9
    move-exception p0

    .line 337
    move-object v9, v6

    .line 338
    :goto_e
    :try_start_d
    new-instance v0, Ljava/io/IOException;

    .line 339
    .line 340
    const-string v1, "Failed to copy original file to temp file"

    .line 341
    .line 342
    invoke-direct {v0, v1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 343
    .line 344
    .line 345
    throw v0
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_8

    .line 346
    :catchall_8
    move-exception p0

    .line 347
    :goto_f
    invoke-static {v6}, Lm04;->a(Ljava/io/Closeable;)V

    .line 348
    .line 349
    .line 350
    invoke-static {v9}, Lm04;->a(Ljava/io/Closeable;)V

    .line 351
    .line 352
    .line 353
    throw p0
.end method

.method public final D(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V
    .locals 11

    .line 1
    sget-boolean v0, Lxo0;->v:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v1, "saveJpegAttributes starting with (inputStream: "

    .line 8
    .line 9
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v1, ", outputStream: "

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ")"

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v1, "ExifInterface"

    .line 33
    .line 34
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    :cond_0
    new-instance v0, Lso0;

    .line 38
    .line 39
    invoke-direct {v0, p1}, Lso0;-><init>(Ljava/io/InputStream;)V

    .line 40
    .line 41
    .line 42
    new-instance p1, Lzl;

    .line 43
    .line 44
    sget-object v1, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 45
    .line 46
    invoke-direct {p1, p2, v1}, Lzl;-><init>(Ljava/io/OutputStream;Ljava/nio/ByteOrder;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0}, Lso0;->readByte()B

    .line 50
    .line 51
    .line 52
    move-result p2

    .line 53
    const-string v1, "Invalid marker"

    .line 54
    .line 55
    const/4 v2, -0x1

    .line 56
    if-ne p2, v2, :cond_f

    .line 57
    .line 58
    invoke-virtual {p1, v2}, Lzl;->d(I)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0}, Lso0;->readByte()B

    .line 62
    .line 63
    .line 64
    move-result p2

    .line 65
    const/16 v3, -0x28

    .line 66
    .line 67
    if-ne p2, v3, :cond_e

    .line 68
    .line 69
    invoke-virtual {p1, v3}, Lzl;->d(I)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {p1, v2}, Lzl;->d(I)V

    .line 73
    .line 74
    .line 75
    const/16 p2, -0x1f

    .line 76
    .line 77
    invoke-virtual {p1, p2}, Lzl;->d(I)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p0, p1}, Lxo0;->L(Lzl;)I

    .line 81
    .line 82
    .line 83
    move-result v3

    .line 84
    iput v3, p0, Lxo0;->p:I

    .line 85
    .line 86
    iget-object v3, p0, Lxo0;->t:Lto0;

    .line 87
    .line 88
    sget-object v4, Lxo0;->f0:[B

    .line 89
    .line 90
    if-eqz v3, :cond_1

    .line 91
    .line 92
    invoke-virtual {p1, v2}, Ljava/io/OutputStream;->write(I)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1, p2}, Lzl;->d(I)V

    .line 96
    .line 97
    .line 98
    array-length v3, v4

    .line 99
    add-int/lit8 v3, v3, 0x2

    .line 100
    .line 101
    iget-object v5, p0, Lxo0;->t:Lto0;

    .line 102
    .line 103
    iget-object v5, v5, Lto0;->d:[B

    .line 104
    .line 105
    array-length v5, v5

    .line 106
    add-int/2addr v3, v5

    .line 107
    invoke-virtual {p1, v3}, Lzl;->o(I)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {p1, v4}, Lzl;->write([B)V

    .line 111
    .line 112
    .line 113
    iget-object v3, p0, Lxo0;->t:Lto0;

    .line 114
    .line 115
    iget-object v3, v3, Lto0;->d:[B

    .line 116
    .line 117
    invoke-virtual {p1, v3}, Lzl;->write([B)V

    .line 118
    .line 119
    .line 120
    const/4 v3, 0x1

    .line 121
    iput-boolean v3, p0, Lxo0;->u:Z

    .line 122
    .line 123
    :cond_1
    const/16 p0, 0x1000

    .line 124
    .line 125
    new-array v3, p0, [B

    .line 126
    .line 127
    :cond_2
    :goto_0
    invoke-virtual {v0}, Lso0;->readByte()B

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    if-ne v5, v2, :cond_d

    .line 132
    .line 133
    :cond_3
    invoke-virtual {v0}, Lso0;->readByte()B

    .line 134
    .line 135
    .line 136
    move-result v5

    .line 137
    if-eq v5, v2, :cond_3

    .line 138
    .line 139
    const/16 v6, -0x27

    .line 140
    .line 141
    if-eq v5, v6, :cond_c

    .line 142
    .line 143
    const/16 v6, -0x26

    .line 144
    .line 145
    if-eq v5, v6, :cond_c

    .line 146
    .line 147
    const-string v6, "Invalid length"

    .line 148
    .line 149
    const/4 v7, 0x0

    .line 150
    if-eq v5, p2, :cond_5

    .line 151
    .line 152
    invoke-virtual {p1, v2}, Lzl;->d(I)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {p1, v5}, Lzl;->d(I)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v0}, Lso0;->readUnsignedShort()I

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    invoke-virtual {p1, v5}, Lzl;->o(I)V

    .line 163
    .line 164
    .line 165
    add-int/lit8 v5, v5, -0x2

    .line 166
    .line 167
    if-ltz v5, :cond_4

    .line 168
    .line 169
    :goto_1
    if-lez v5, :cond_2

    .line 170
    .line 171
    invoke-static {v5, p0}, Ljava/lang/Math;->min(II)I

    .line 172
    .line 173
    .line 174
    move-result v6

    .line 175
    invoke-virtual {v0, v3, v7, v6}, Lso0;->read([BII)I

    .line 176
    .line 177
    .line 178
    move-result v6

    .line 179
    if-ltz v6, :cond_2

    .line 180
    .line 181
    invoke-virtual {p1, v3, v7, v6}, Lzl;->write([BII)V

    .line 182
    .line 183
    .line 184
    sub-int/2addr v5, v6

    .line 185
    goto :goto_1

    .line 186
    :cond_4
    invoke-static {v6}, Lkk;->r(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    return-void

    .line 190
    :cond_5
    invoke-virtual {v0}, Lso0;->readUnsignedShort()I

    .line 191
    .line 192
    .line 193
    move-result v8

    .line 194
    add-int/lit8 v9, v8, -0x2

    .line 195
    .line 196
    if-ltz v9, :cond_b

    .line 197
    .line 198
    array-length v6, v4

    .line 199
    sget-object v10, Lxo0;->e0:[B

    .line 200
    .line 201
    if-lt v9, v6, :cond_6

    .line 202
    .line 203
    array-length v6, v4

    .line 204
    new-array v6, v6, [B

    .line 205
    .line 206
    goto :goto_2

    .line 207
    :cond_6
    array-length v6, v10

    .line 208
    if-lt v9, v6, :cond_7

    .line 209
    .line 210
    array-length v6, v10

    .line 211
    new-array v6, v6, [B

    .line 212
    .line 213
    goto :goto_2

    .line 214
    :cond_7
    const/4 v6, 0x0

    .line 215
    :goto_2
    if-eqz v6, :cond_9

    .line 216
    .line 217
    invoke-virtual {v0, v6}, Lso0;->readFully([B)V

    .line 218
    .line 219
    .line 220
    invoke-static {v6, v10}, Lm04;->e([B[B)Z

    .line 221
    .line 222
    .line 223
    move-result v10

    .line 224
    if-nez v10, :cond_8

    .line 225
    .line 226
    invoke-static {v6, v4}, Lm04;->e([B[B)Z

    .line 227
    .line 228
    .line 229
    move-result v10

    .line 230
    if-eqz v10, :cond_9

    .line 231
    .line 232
    :cond_8
    array-length v5, v6

    .line 233
    sub-int/2addr v9, v5

    .line 234
    invoke-virtual {v0, v9}, Lso0;->d(I)V

    .line 235
    .line 236
    .line 237
    goto :goto_0

    .line 238
    :cond_9
    invoke-virtual {p1, v2}, Lzl;->d(I)V

    .line 239
    .line 240
    .line 241
    invoke-virtual {p1, v5}, Lzl;->d(I)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {p1, v8}, Lzl;->o(I)V

    .line 245
    .line 246
    .line 247
    if-eqz v6, :cond_a

    .line 248
    .line 249
    array-length v5, v6

    .line 250
    sub-int/2addr v9, v5

    .line 251
    invoke-virtual {p1, v6}, Lzl;->write([B)V

    .line 252
    .line 253
    .line 254
    :cond_a
    :goto_3
    if-lez v9, :cond_2

    .line 255
    .line 256
    invoke-static {v9, p0}, Ljava/lang/Math;->min(II)I

    .line 257
    .line 258
    .line 259
    move-result v5

    .line 260
    invoke-virtual {v0, v3, v7, v5}, Lso0;->read([BII)I

    .line 261
    .line 262
    .line 263
    move-result v5

    .line 264
    if-ltz v5, :cond_2

    .line 265
    .line 266
    invoke-virtual {p1, v3, v7, v5}, Lzl;->write([BII)V

    .line 267
    .line 268
    .line 269
    sub-int/2addr v9, v5

    .line 270
    goto :goto_3

    .line 271
    :cond_b
    invoke-static {v6}, Lkk;->r(Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    return-void

    .line 275
    :cond_c
    invoke-virtual {p1, v2}, Lzl;->d(I)V

    .line 276
    .line 277
    .line 278
    invoke-virtual {p1, v5}, Lzl;->d(I)V

    .line 279
    .line 280
    .line 281
    invoke-static {v0, p1}, Lm04;->d(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 282
    .line 283
    .line 284
    return-void

    .line 285
    :cond_d
    invoke-static {v1}, Lkk;->r(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    return-void

    .line 289
    :cond_e
    invoke-static {v1}, Lkk;->r(Ljava/lang/String;)V

    .line 290
    .line 291
    .line 292
    return-void

    .line 293
    :cond_f
    invoke-static {v1}, Lkk;->r(Ljava/lang/String;)V

    .line 294
    .line 295
    .line 296
    return-void
.end method

.method public final E(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V
    .locals 8

    .line 1
    sget-boolean v0, Lxo0;->v:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v1, "savePngAttributes starting with (inputStream: "

    .line 8
    .line 9
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v1, ", outputStream: "

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ")"

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v1, "ExifInterface"

    .line 33
    .line 34
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    :cond_0
    new-instance v0, Lso0;

    .line 38
    .line 39
    invoke-direct {v0, p1}, Lso0;-><init>(Ljava/io/InputStream;)V

    .line 40
    .line 41
    .line 42
    new-instance p1, Lzl;

    .line 43
    .line 44
    sget-object v1, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 45
    .line 46
    invoke-direct {p1, p2, v1}, Lzl;-><init>(Ljava/io/OutputStream;Ljava/nio/ByteOrder;)V

    .line 47
    .line 48
    .line 49
    sget-object p2, Lxo0;->I:[B

    .line 50
    .line 51
    array-length p2, p2

    .line 52
    invoke-static {v0, p1, p2}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 53
    .line 54
    .line 55
    iget-object p2, p0, Lxo0;->t:Lto0;

    .line 56
    .line 57
    const/4 v1, 0x1

    .line 58
    const/4 v2, 0x0

    .line 59
    if-nez p2, :cond_1

    .line 60
    .line 61
    iget-boolean p2, p0, Lxo0;->u:Z

    .line 62
    .line 63
    if-eqz p2, :cond_5

    .line 64
    .line 65
    :cond_1
    move p2, v1

    .line 66
    :cond_2
    :goto_0
    if-nez v1, :cond_3

    .line 67
    .line 68
    if-nez p2, :cond_3

    .line 69
    .line 70
    invoke-static {v0, p1}, Lm04;->d(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_3
    invoke-virtual {v0}, Lso0;->readInt()I

    .line 75
    .line 76
    .line 77
    move-result v3

    .line 78
    invoke-virtual {v0}, Lso0;->readInt()I

    .line 79
    .line 80
    .line 81
    move-result v4

    .line 82
    const v5, 0x49484452

    .line 83
    .line 84
    .line 85
    if-ne v4, v5, :cond_6

    .line 86
    .line 87
    invoke-virtual {p1, v3}, Lzl;->e(I)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p1, v4}, Lzl;->e(I)V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v3, v3, 0x4

    .line 94
    .line 95
    invoke-static {v0, p1, v3}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 96
    .line 97
    .line 98
    iget v3, p0, Lxo0;->p:I

    .line 99
    .line 100
    if-nez v3, :cond_4

    .line 101
    .line 102
    invoke-virtual {p0, p1}, Lxo0;->M(Lzl;)V

    .line 103
    .line 104
    .line 105
    move v1, v2

    .line 106
    :cond_4
    iget-object v3, p0, Lxo0;->t:Lto0;

    .line 107
    .line 108
    if-eqz v3, :cond_2

    .line 109
    .line 110
    iget-boolean v3, p0, Lxo0;->u:Z

    .line 111
    .line 112
    if-nez v3, :cond_2

    .line 113
    .line 114
    invoke-virtual {p0, p1}, Lxo0;->N(Lzl;)V

    .line 115
    .line 116
    .line 117
    :cond_5
    :goto_1
    move p2, v2

    .line 118
    goto :goto_0

    .line 119
    :cond_6
    const v5, 0x65584966

    .line 120
    .line 121
    .line 122
    if-ne v4, v5, :cond_7

    .line 123
    .line 124
    if-eqz v1, :cond_7

    .line 125
    .line 126
    invoke-virtual {p0, p1}, Lxo0;->M(Lzl;)V

    .line 127
    .line 128
    .line 129
    add-int/lit8 v3, v3, 0x4

    .line 130
    .line 131
    invoke-virtual {v0, v3}, Lso0;->d(I)V

    .line 132
    .line 133
    .line 134
    move v1, v2

    .line 135
    goto :goto_0

    .line 136
    :cond_7
    const v5, 0x69545874

    .line 137
    .line 138
    .line 139
    if-ne v4, v5, :cond_a

    .line 140
    .line 141
    sget-object v5, Lxo0;->J:[B

    .line 142
    .line 143
    array-length v6, v5

    .line 144
    if-lt v3, v6, :cond_a

    .line 145
    .line 146
    array-length v6, v5

    .line 147
    new-array v7, v6, [B

    .line 148
    .line 149
    invoke-virtual {v0, v7}, Lso0;->readFully([B)V

    .line 150
    .line 151
    .line 152
    sub-int v6, v3, v6

    .line 153
    .line 154
    add-int/lit8 v6, v6, 0x4

    .line 155
    .line 156
    invoke-static {v7, v5}, Ljava/util/Arrays;->equals([B[B)Z

    .line 157
    .line 158
    .line 159
    move-result v5

    .line 160
    if-eqz v5, :cond_9

    .line 161
    .line 162
    iget-object p2, p0, Lxo0;->t:Lto0;

    .line 163
    .line 164
    if-eqz p2, :cond_8

    .line 165
    .line 166
    invoke-virtual {p0, p1}, Lxo0;->N(Lzl;)V

    .line 167
    .line 168
    .line 169
    :cond_8
    invoke-virtual {v0, v6}, Lso0;->d(I)V

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :cond_9
    invoke-virtual {p1, v3}, Lzl;->e(I)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {p1, v4}, Lzl;->e(I)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {p1, v7}, Lzl;->write([B)V

    .line 180
    .line 181
    .line 182
    invoke-static {v0, p1, v6}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 183
    .line 184
    .line 185
    goto :goto_0

    .line 186
    :cond_a
    invoke-virtual {p1, v3}, Lzl;->e(I)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {p1, v4}, Lzl;->e(I)V

    .line 190
    .line 191
    .line 192
    add-int/lit8 v3, v3, 0x4

    .line 193
    .line 194
    invoke-static {v0, p1, v3}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 195
    .line 196
    .line 197
    goto/16 :goto_0
.end method

.method public final F(Ljava/io/BufferedInputStream;Ljava/io/BufferedOutputStream;)V
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    sget-boolean v3, Lxo0;->v:Z

    .line 8
    .line 9
    if-eqz v3, :cond_0

    .line 10
    .line 11
    new-instance v3, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v4, "saveWebpAttributes starting with (inputStream: "

    .line 14
    .line 15
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v4, ", outputStream: "

    .line 22
    .line 23
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v4, ")"

    .line 30
    .line 31
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    const-string v4, "ExifInterface"

    .line 39
    .line 40
    invoke-static {v4, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    :cond_0
    new-instance v3, Lso0;

    .line 44
    .line 45
    sget-object v4, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 46
    .line 47
    invoke-direct {v3, v1, v4}, Lso0;-><init>(Ljava/io/InputStream;Ljava/nio/ByteOrder;)V

    .line 48
    .line 49
    .line 50
    new-instance v1, Lzl;

    .line 51
    .line 52
    invoke-direct {v1, v2, v4}, Lzl;-><init>(Ljava/io/OutputStream;Ljava/nio/ByteOrder;)V

    .line 53
    .line 54
    .line 55
    sget-object v2, Lxo0;->K:[B

    .line 56
    .line 57
    array-length v5, v2

    .line 58
    invoke-static {v3, v1, v5}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 62
    .line 63
    .line 64
    move-result v5

    .line 65
    sget-object v6, Lxo0;->L:[B

    .line 66
    .line 67
    array-length v7, v6

    .line 68
    invoke-virtual {v3, v7}, Lso0;->d(I)V

    .line 69
    .line 70
    .line 71
    const/4 v7, 0x0

    .line 72
    :try_start_0
    new-instance v8, Ljava/io/ByteArrayOutputStream;

    .line 73
    .line 74
    invoke-direct {v8}, Ljava/io/ByteArrayOutputStream;-><init>()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_6
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 75
    .line 76
    .line 77
    :try_start_1
    new-instance v7, Lzl;

    .line 78
    .line 79
    invoke-direct {v7, v8, v4}, Lzl;-><init>(Ljava/io/OutputStream;Ljava/nio/ByteOrder;)V

    .line 80
    .line 81
    .line 82
    iget v4, v0, Lxo0;->p:I
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_5
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 83
    .line 84
    const/4 v10, 0x4

    .line 85
    const/16 v11, 0x8

    .line 86
    .line 87
    if-eqz v4, :cond_2

    .line 88
    .line 89
    :try_start_2
    array-length v2, v2

    .line 90
    add-int/2addr v2, v10

    .line 91
    array-length v12, v6

    .line 92
    add-int/2addr v2, v12

    .line 93
    sub-int/2addr v4, v2

    .line 94
    sub-int/2addr v4, v11

    .line 95
    invoke-static {v3, v7, v4}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v3, v10}, Lso0;->d(I)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 102
    .line 103
    .line 104
    move-result v2

    .line 105
    rem-int/lit8 v4, v2, 0x2

    .line 106
    .line 107
    if-eqz v4, :cond_1

    .line 108
    .line 109
    add-int/lit8 v2, v2, 0x1

    .line 110
    .line 111
    :cond_1
    invoke-virtual {v3, v2}, Lso0;->d(I)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v0, v7}, Lxo0;->L(Lzl;)I

    .line 115
    .line 116
    .line 117
    move-result v2
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 118
    move-object/from16 v17, v1

    .line 119
    .line 120
    move/from16 v18, v5

    .line 121
    .line 122
    move-object/from16 p2, v8

    .line 123
    .line 124
    move/from16 p1, v11

    .line 125
    .line 126
    :goto_0
    const/16 v19, -0x1

    .line 127
    .line 128
    goto/16 :goto_d

    .line 129
    .line 130
    :cond_2
    :try_start_3
    new-array v2, v10, [B

    .line 131
    .line 132
    invoke-virtual {v3, v2}, Lso0;->readFully([B)V

    .line 133
    .line 134
    .line 135
    sget-object v4, Lxo0;->O:[B

    .line 136
    .line 137
    invoke-static {v2, v4}, Ljava/util/Arrays;->equals([B[B)Z

    .line 138
    .line 139
    .line 140
    move-result v12
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_5
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    .line 141
    sget-object v13, Lxo0;->Q:[B

    .line 142
    .line 143
    sget-object v14, Lxo0;->P:[B

    .line 144
    .line 145
    const/4 v15, 0x0

    .line 146
    move/from16 p1, v11

    .line 147
    .line 148
    const/4 v11, 0x1

    .line 149
    if-eqz v12, :cond_c

    .line 150
    .line 151
    :try_start_4
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 152
    .line 153
    .line 154
    move-result v2

    .line 155
    rem-int/lit8 v12, v2, 0x2

    .line 156
    .line 157
    if-ne v12, v11, :cond_3

    .line 158
    .line 159
    add-int/lit8 v12, v2, 0x1

    .line 160
    .line 161
    goto :goto_1

    .line 162
    :cond_3
    move v12, v2

    .line 163
    :goto_1
    new-array v12, v12, [B

    .line 164
    .line 165
    invoke-virtual {v3, v12}, Lso0;->readFully([B)V

    .line 166
    .line 167
    .line 168
    aget-byte v16, v12, v15

    .line 169
    .line 170
    move/from16 p2, v15

    .line 171
    .line 172
    or-int/lit8 v15, v16, 0x8

    .line 173
    .line 174
    int-to-byte v15, v15

    .line 175
    aput-byte v15, v12, p2

    .line 176
    .line 177
    shr-int/2addr v15, v11

    .line 178
    and-int/2addr v15, v11

    .line 179
    if-ne v15, v11, :cond_4

    .line 180
    .line 181
    move v15, v11

    .line 182
    goto :goto_2

    .line 183
    :cond_4
    move/from16 v15, p2

    .line 184
    .line 185
    :goto_2
    invoke-virtual {v7, v4}, Lzl;->write([B)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v7, v2}, Lzl;->e(I)V

    .line 189
    .line 190
    .line 191
    invoke-virtual {v7, v12}, Lzl;->write([B)V

    .line 192
    .line 193
    .line 194
    if-eqz v15, :cond_9

    .line 195
    .line 196
    sget-object v2, Lxo0;->R:[B

    .line 197
    .line 198
    :cond_5
    new-array v4, v10, [B

    .line 199
    .line 200
    invoke-virtual {v3, v4}, Lso0;->readFully([B)V

    .line 201
    .line 202
    .line 203
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 204
    .line 205
    .line 206
    move-result v12

    .line 207
    invoke-virtual {v7, v4}, Lzl;->write([B)V

    .line 208
    .line 209
    .line 210
    invoke-virtual {v7, v12}, Lzl;->e(I)V

    .line 211
    .line 212
    .line 213
    rem-int/lit8 v13, v12, 0x2

    .line 214
    .line 215
    if-ne v13, v11, :cond_6

    .line 216
    .line 217
    add-int/lit8 v12, v12, 0x1

    .line 218
    .line 219
    :cond_6
    invoke-static {v3, v7, v12}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 220
    .line 221
    .line 222
    invoke-static {v4, v2}, Ljava/util/Arrays;->equals([B[B)Z

    .line 223
    .line 224
    .line 225
    move-result v4

    .line 226
    if-eqz v4, :cond_5

    .line 227
    .line 228
    :goto_3
    new-array v2, v10, [B
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 229
    .line 230
    :try_start_5
    invoke-virtual {v3, v2}, Lso0;->readFully([B)V

    .line 231
    .line 232
    .line 233
    sget-object v4, Lxo0;->S:[B

    .line 234
    .line 235
    invoke-static {v2, v4}, Ljava/util/Arrays;->equals([B[B)Z

    .line 236
    .line 237
    .line 238
    move-result v4
    :try_end_5
    .catch Ljava/io/EOFException; {:try_start_5 .. :try_end_5} :catch_0
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 239
    xor-int/2addr v4, v11

    .line 240
    goto :goto_4

    .line 241
    :catch_0
    move v4, v11

    .line 242
    :goto_4
    if-eqz v4, :cond_7

    .line 243
    .line 244
    :try_start_6
    invoke-virtual {v0, v7}, Lxo0;->L(Lzl;)I

    .line 245
    .line 246
    .line 247
    move-result v2

    .line 248
    goto :goto_5

    .line 249
    :cond_7
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 250
    .line 251
    .line 252
    move-result v4

    .line 253
    invoke-virtual {v7, v2}, Lzl;->write([B)V

    .line 254
    .line 255
    .line 256
    invoke-virtual {v7, v4}, Lzl;->e(I)V

    .line 257
    .line 258
    .line 259
    rem-int/lit8 v2, v4, 0x2

    .line 260
    .line 261
    if-ne v2, v11, :cond_8

    .line 262
    .line 263
    add-int/lit8 v4, v4, 0x1

    .line 264
    .line 265
    :cond_8
    invoke-static {v3, v7, v4}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 266
    .line 267
    .line 268
    goto :goto_3

    .line 269
    :cond_9
    new-array v2, v10, [B

    .line 270
    .line 271
    invoke-virtual {v3, v2}, Lso0;->readFully([B)V

    .line 272
    .line 273
    .line 274
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 275
    .line 276
    .line 277
    move-result v4

    .line 278
    invoke-virtual {v7, v2}, Lzl;->write([B)V

    .line 279
    .line 280
    .line 281
    invoke-virtual {v7, v4}, Lzl;->e(I)V

    .line 282
    .line 283
    .line 284
    rem-int/lit8 v12, v4, 0x2

    .line 285
    .line 286
    if-ne v12, v11, :cond_a

    .line 287
    .line 288
    add-int/lit8 v4, v4, 0x1

    .line 289
    .line 290
    :cond_a
    invoke-static {v3, v7, v4}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 291
    .line 292
    .line 293
    invoke-static {v2, v13}, Ljava/util/Arrays;->equals([B[B)Z

    .line 294
    .line 295
    .line 296
    move-result v4

    .line 297
    if-nez v4, :cond_b

    .line 298
    .line 299
    if-eqz v14, :cond_9

    .line 300
    .line 301
    invoke-static {v2, v14}, Ljava/util/Arrays;->equals([B[B)Z

    .line 302
    .line 303
    .line 304
    move-result v2

    .line 305
    if-eqz v2, :cond_9

    .line 306
    .line 307
    :cond_b
    invoke-virtual {v0, v7}, Lxo0;->L(Lzl;)I

    .line 308
    .line 309
    .line 310
    move-result v2
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_1
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 311
    :goto_5
    move-object/from16 v17, v1

    .line 312
    .line 313
    move/from16 v18, v5

    .line 314
    .line 315
    move-object/from16 p2, v8

    .line 316
    .line 317
    goto/16 :goto_0

    .line 318
    .line 319
    :goto_6
    move-object v7, v8

    .line 320
    goto/16 :goto_12

    .line 321
    .line 322
    :goto_7
    move-object v7, v8

    .line 323
    goto/16 :goto_11

    .line 324
    .line 325
    :cond_c
    move/from16 p2, v15

    .line 326
    .line 327
    :try_start_7
    invoke-static {v2, v13}, Ljava/util/Arrays;->equals([B[B)Z

    .line 328
    .line 329
    .line 330
    move-result v12
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_5
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 331
    if-nez v12, :cond_d

    .line 332
    .line 333
    :try_start_8
    invoke-static {v2, v14}, Ljava/util/Arrays;->equals([B[B)Z

    .line 334
    .line 335
    .line 336
    move-result v12
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_1
    .catchall {:try_start_8 .. :try_end_8} :catchall_0

    .line 337
    if-nez v12, :cond_d

    .line 338
    .line 339
    move-object/from16 v17, v1

    .line 340
    .line 341
    move/from16 v18, v5

    .line 342
    .line 343
    move-object/from16 p2, v8

    .line 344
    .line 345
    const/4 v2, -0x1

    .line 346
    goto/16 :goto_0

    .line 347
    .line 348
    :cond_d
    :try_start_9
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 349
    .line 350
    .line 351
    move-result v12

    .line 352
    rem-int/lit8 v15, v12, 0x2

    .line 353
    .line 354
    if-ne v15, v11, :cond_e

    .line 355
    .line 356
    add-int/lit8 v15, v12, 0x1

    .line 357
    .line 358
    :goto_8
    move/from16 v16, v10

    .line 359
    .line 360
    goto :goto_9

    .line 361
    :cond_e
    move v15, v12

    .line 362
    goto :goto_8

    .line 363
    :goto_9
    const/4 v10, 0x3

    .line 364
    move/from16 v17, v11

    .line 365
    .line 366
    new-array v11, v10, [B

    .line 367
    .line 368
    invoke-static {v2, v13}, Ljava/util/Arrays;->equals([B[B)Z

    .line 369
    .line 370
    .line 371
    move-result v18
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_5
    .catchall {:try_start_9 .. :try_end_9} :catchall_4

    .line 372
    const/16 v19, -0x1

    .line 373
    .line 374
    sget-object v9, Lxo0;->N:[B

    .line 375
    .line 376
    if-eqz v18, :cond_10

    .line 377
    .line 378
    :try_start_a
    invoke-virtual {v3, v11}, Lso0;->readFully([B)V

    .line 379
    .line 380
    .line 381
    new-array v10, v10, [B

    .line 382
    .line 383
    invoke-virtual {v3, v10}, Lso0;->readFully([B)V

    .line 384
    .line 385
    .line 386
    invoke-static {v9, v10}, Ljava/util/Arrays;->equals([B[B)Z

    .line 387
    .line 388
    .line 389
    move-result v10

    .line 390
    if-eqz v10, :cond_f

    .line 391
    .line 392
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 393
    .line 394
    .line 395
    move-result v10

    .line 396
    move/from16 v18, v5

    .line 397
    .line 398
    and-int/lit16 v5, v10, 0x3fff

    .line 399
    .line 400
    move/from16 v17, v5

    .line 401
    .line 402
    shr-int/lit8 v5, v10, 0x10

    .line 403
    .line 404
    and-int/lit16 v5, v5, 0x3fff

    .line 405
    .line 406
    add-int/lit8 v15, v15, -0xa

    .line 407
    .line 408
    move/from16 v20, v5

    .line 409
    .line 410
    move/from16 v5, v17

    .line 411
    .line 412
    move/from16 v17, p2

    .line 413
    .line 414
    goto :goto_a

    .line 415
    :cond_f
    new-instance v0, Ljava/io/IOException;

    .line 416
    .line 417
    const-string v1, "Error checking VP8 signature"

    .line 418
    .line 419
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 420
    .line 421
    .line 422
    throw v0
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_1
    .catchall {:try_start_a .. :try_end_a} :catchall_0

    .line 423
    :cond_10
    move/from16 v18, v5

    .line 424
    .line 425
    :try_start_b
    invoke-static {v2, v14}, Ljava/util/Arrays;->equals([B[B)Z

    .line 426
    .line 427
    .line 428
    move-result v5
    :try_end_b
    .catch Ljava/lang/Exception; {:try_start_b .. :try_end_b} :catch_5
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 429
    if-eqz v5, :cond_13

    .line 430
    .line 431
    :try_start_c
    invoke-virtual {v3}, Lso0;->readByte()B

    .line 432
    .line 433
    .line 434
    move-result v5

    .line 435
    const/16 v10, 0x2f

    .line 436
    .line 437
    if-ne v5, v10, :cond_12

    .line 438
    .line 439
    invoke-virtual {v3}, Lso0;->readInt()I

    .line 440
    .line 441
    .line 442
    move-result v10

    .line 443
    and-int/lit16 v5, v10, 0x3fff

    .line 444
    .line 445
    add-int/lit8 v5, v5, 0x1

    .line 446
    .line 447
    const v20, 0xfffc000

    .line 448
    .line 449
    .line 450
    and-int v20, v10, v20

    .line 451
    .line 452
    ushr-int/lit8 v20, v20, 0xe

    .line 453
    .line 454
    add-int/lit8 v20, v20, 0x1

    .line 455
    .line 456
    const/high16 v21, 0x10000000

    .line 457
    .line 458
    and-int v21, v10, v21

    .line 459
    .line 460
    if-nez v21, :cond_11

    .line 461
    .line 462
    move/from16 v17, p2

    .line 463
    .line 464
    :cond_11
    add-int/lit8 v15, v15, -0x5

    .line 465
    .line 466
    goto :goto_a

    .line 467
    :cond_12
    new-instance v0, Ljava/io/IOException;

    .line 468
    .line 469
    const-string v1, "Error checking VP8L signature"

    .line 470
    .line 471
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 472
    .line 473
    .line 474
    throw v0
    :try_end_c
    .catch Ljava/lang/Exception; {:try_start_c .. :try_end_c} :catch_1
    .catchall {:try_start_c .. :try_end_c} :catchall_0

    .line 475
    :cond_13
    move/from16 v5, p2

    .line 476
    .line 477
    move v10, v5

    .line 478
    move/from16 v17, v10

    .line 479
    .line 480
    move/from16 v20, v17

    .line 481
    .line 482
    :goto_a
    :try_start_d
    invoke-virtual {v7, v4}, Lzl;->write([B)V

    .line 483
    .line 484
    .line 485
    const/16 v4, 0xa

    .line 486
    .line 487
    invoke-virtual {v7, v4}, Lzl;->e(I)V

    .line 488
    .line 489
    .line 490
    new-array v4, v4, [B
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_d .. :try_end_d} :catch_5
    .catchall {:try_start_d .. :try_end_d} :catchall_4

    .line 491
    .line 492
    if-eqz v17, :cond_14

    .line 493
    .line 494
    :try_start_e
    aget-byte v17, v4, p2

    .line 495
    .line 496
    move/from16 v21, v5

    .line 497
    .line 498
    or-int/lit8 v5, v17, 0x10

    .line 499
    .line 500
    int-to-byte v5, v5

    .line 501
    aput-byte v5, v4, p2
    :try_end_e
    .catch Ljava/lang/Exception; {:try_start_e .. :try_end_e} :catch_1
    .catchall {:try_start_e .. :try_end_e} :catchall_0

    .line 502
    .line 503
    goto :goto_b

    .line 504
    :catchall_0
    move-exception v0

    .line 505
    goto/16 :goto_6

    .line 506
    .line 507
    :catch_1
    move-exception v0

    .line 508
    goto/16 :goto_7

    .line 509
    .line 510
    :cond_14
    move/from16 v21, v5

    .line 511
    .line 512
    :goto_b
    :try_start_f
    aget-byte v5, v4, p2

    .line 513
    .line 514
    or-int/lit8 v5, v5, 0x8

    .line 515
    .line 516
    int-to-byte v5, v5

    .line 517
    aput-byte v5, v4, p2
    :try_end_f
    .catch Ljava/lang/Exception; {:try_start_f .. :try_end_f} :catch_5
    .catchall {:try_start_f .. :try_end_f} :catchall_4

    .line 518
    .line 519
    add-int/lit8 v5, v21, -0x1

    .line 520
    .line 521
    move-object/from16 p2, v8

    .line 522
    .line 523
    add-int/lit8 v8, v20, -0x1

    .line 524
    .line 525
    move-object/from16 v17, v1

    .line 526
    .line 527
    int-to-byte v1, v5

    .line 528
    :try_start_10
    aput-byte v1, v4, v16

    .line 529
    .line 530
    shr-int/lit8 v1, v5, 0x8

    .line 531
    .line 532
    int-to-byte v1, v1

    .line 533
    const/16 v16, 0x5

    .line 534
    .line 535
    aput-byte v1, v4, v16

    .line 536
    .line 537
    shr-int/lit8 v5, v5, 0x10

    .line 538
    .line 539
    int-to-byte v1, v5

    .line 540
    const/4 v5, 0x6

    .line 541
    aput-byte v1, v4, v5

    .line 542
    .line 543
    const/4 v1, 0x7

    .line 544
    int-to-byte v5, v8

    .line 545
    aput-byte v5, v4, v1

    .line 546
    .line 547
    shr-int/lit8 v1, v8, 0x8

    .line 548
    .line 549
    int-to-byte v1, v1

    .line 550
    aput-byte v1, v4, p1

    .line 551
    .line 552
    shr-int/lit8 v8, v8, 0x10

    .line 553
    .line 554
    int-to-byte v1, v8

    .line 555
    const/16 v5, 0x9

    .line 556
    .line 557
    aput-byte v1, v4, v5

    .line 558
    .line 559
    invoke-virtual {v7, v4}, Lzl;->write([B)V

    .line 560
    .line 561
    .line 562
    invoke-virtual {v7, v2}, Lzl;->write([B)V

    .line 563
    .line 564
    .line 565
    invoke-virtual {v7, v12}, Lzl;->e(I)V

    .line 566
    .line 567
    .line 568
    invoke-static {v2, v13}, Ljava/util/Arrays;->equals([B[B)Z

    .line 569
    .line 570
    .line 571
    move-result v1
    :try_end_10
    .catch Ljava/lang/Exception; {:try_start_10 .. :try_end_10} :catch_4
    .catchall {:try_start_10 .. :try_end_10} :catchall_3

    .line 572
    if-eqz v1, :cond_15

    .line 573
    .line 574
    :try_start_11
    invoke-virtual {v7, v11}, Lzl;->write([B)V

    .line 575
    .line 576
    .line 577
    invoke-virtual {v7, v9}, Lzl;->write([B)V

    .line 578
    .line 579
    .line 580
    invoke-virtual {v7, v10}, Lzl;->e(I)V
    :try_end_11
    .catch Ljava/lang/Exception; {:try_start_11 .. :try_end_11} :catch_2
    .catchall {:try_start_11 .. :try_end_11} :catchall_1

    .line 581
    .line 582
    .line 583
    goto :goto_c

    .line 584
    :cond_15
    :try_start_12
    invoke-static {v2, v14}, Ljava/util/Arrays;->equals([B[B)Z

    .line 585
    .line 586
    .line 587
    move-result v1
    :try_end_12
    .catch Ljava/lang/Exception; {:try_start_12 .. :try_end_12} :catch_4
    .catchall {:try_start_12 .. :try_end_12} :catchall_3

    .line 588
    if-eqz v1, :cond_16

    .line 589
    .line 590
    const/16 v1, 0x2f

    .line 591
    .line 592
    :try_start_13
    invoke-virtual {v7, v1}, Ljava/io/OutputStream;->write(I)V

    .line 593
    .line 594
    .line 595
    invoke-virtual {v7, v10}, Lzl;->e(I)V
    :try_end_13
    .catch Ljava/lang/Exception; {:try_start_13 .. :try_end_13} :catch_2
    .catchall {:try_start_13 .. :try_end_13} :catchall_1

    .line 596
    .line 597
    .line 598
    :cond_16
    :goto_c
    :try_start_14
    invoke-static {v3, v7, v15}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 599
    .line 600
    .line 601
    invoke-virtual {v0, v7}, Lxo0;->L(Lzl;)I

    .line 602
    .line 603
    .line 604
    move-result v2

    .line 605
    :goto_d
    add-int/lit8 v5, v18, 0x8

    .line 606
    .line 607
    iget v1, v3, Lso0;->X:I

    .line 608
    .line 609
    sub-int/2addr v5, v1

    .line 610
    invoke-static {v3, v7, v5}, Lm04;->c(Lso0;Ljava/io/OutputStream;I)V

    .line 611
    .line 612
    .line 613
    invoke-virtual/range {p2 .. p2}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 614
    .line 615
    .line 616
    move-result v1

    .line 617
    array-length v4, v6

    .line 618
    add-int/2addr v1, v4

    .line 619
    move-object/from16 v4, v17

    .line 620
    .line 621
    invoke-virtual {v4, v1}, Lzl;->e(I)V

    .line 622
    .line 623
    .line 624
    invoke-virtual {v4, v6}, Lzl;->write([B)V
    :try_end_14
    .catch Ljava/lang/Exception; {:try_start_14 .. :try_end_14} :catch_4
    .catchall {:try_start_14 .. :try_end_14} :catchall_3

    .line 625
    .line 626
    .line 627
    move/from16 v1, v19

    .line 628
    .line 629
    if-eq v2, v1, :cond_17

    .line 630
    .line 631
    :try_start_15
    iget-object v1, v4, Lzl;->Y:Ljava/io/OutputStream;

    .line 632
    .line 633
    check-cast v1, Ljava/io/DataOutputStream;

    .line 634
    .line 635
    invoke-virtual {v1}, Ljava/io/DataOutputStream;->size()I

    .line 636
    .line 637
    .line 638
    move-result v1

    .line 639
    add-int/2addr v1, v2

    .line 640
    iput v1, v0, Lxo0;->p:I
    :try_end_15
    .catch Ljava/lang/Exception; {:try_start_15 .. :try_end_15} :catch_2
    .catchall {:try_start_15 .. :try_end_15} :catchall_1

    .line 641
    .line 642
    goto :goto_e

    .line 643
    :catchall_1
    move-exception v0

    .line 644
    move-object/from16 v7, p2

    .line 645
    .line 646
    goto :goto_12

    .line 647
    :catch_2
    move-exception v0

    .line 648
    move-object/from16 v7, p2

    .line 649
    .line 650
    goto :goto_11

    .line 651
    :cond_17
    :goto_e
    move-object/from16 v1, p2

    .line 652
    .line 653
    :try_start_16
    invoke-virtual {v1, v4}, Ljava/io/ByteArrayOutputStream;->writeTo(Ljava/io/OutputStream;)V

    .line 654
    .line 655
    .line 656
    invoke-static {v3, v4}, Lm04;->d(Ljava/io/InputStream;Ljava/io/OutputStream;)V
    :try_end_16
    .catch Ljava/lang/Exception; {:try_start_16 .. :try_end_16} :catch_3
    .catchall {:try_start_16 .. :try_end_16} :catchall_2

    .line 657
    .line 658
    .line 659
    invoke-static {v1}, Lm04;->a(Ljava/io/Closeable;)V

    .line 660
    .line 661
    .line 662
    return-void

    .line 663
    :catchall_2
    move-exception v0

    .line 664
    :goto_f
    move-object v7, v1

    .line 665
    goto :goto_12

    .line 666
    :catch_3
    move-exception v0

    .line 667
    :goto_10
    move-object v7, v1

    .line 668
    goto :goto_11

    .line 669
    :catchall_3
    move-exception v0

    .line 670
    move-object/from16 v1, p2

    .line 671
    .line 672
    goto :goto_f

    .line 673
    :catch_4
    move-exception v0

    .line 674
    move-object/from16 v1, p2

    .line 675
    .line 676
    goto :goto_10

    .line 677
    :catchall_4
    move-exception v0

    .line 678
    move-object v1, v8

    .line 679
    goto :goto_f

    .line 680
    :catch_5
    move-exception v0

    .line 681
    move-object v1, v8

    .line 682
    goto :goto_10

    .line 683
    :catch_6
    move-exception v0

    .line 684
    :goto_11
    :try_start_17
    new-instance v1, Ljava/io/IOException;

    .line 685
    .line 686
    const-string v2, "Failed to save WebP file"

    .line 687
    .line 688
    invoke-direct {v1, v2, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 689
    .line 690
    .line 691
    throw v1
    :try_end_17
    .catchall {:try_start_17 .. :try_end_17} :catchall_5

    .line 692
    :catchall_5
    move-exception v0

    .line 693
    :goto_12
    invoke-static {v7}, Lm04;->a(Ljava/io/Closeable;)V

    .line 694
    .line 695
    .line 696
    throw v0
.end method

.method public final G(Ljava/lang/String;Ljava/lang/String;)V
    .locals 35

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    const-string v2, "ISOSpeedRatings"

    .line 6
    .line 7
    move-object/from16 v3, p1

    .line 8
    .line 9
    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    sget-boolean v4, Lxo0;->v:Z

    .line 14
    .line 15
    const-string v5, "ExifInterface"

    .line 16
    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    if-eqz v4, :cond_0

    .line 20
    .line 21
    const-string v2, "setAttribute: Replacing TAG_ISO_SPEED_RATINGS with TAG_PHOTOGRAPHIC_SENSITIVITY."

    .line 22
    .line 23
    invoke-static {v5, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 24
    .line 25
    .line 26
    :cond_0
    const-string v2, "PhotographicSensitivity"

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    move-object v2, v3

    .line 30
    :goto_0
    const-string v7, "/"

    .line 31
    .line 32
    if-eqz v1, :cond_c

    .line 33
    .line 34
    sget-object v9, Lxo0;->b0:Ljava/util/Set;

    .line 35
    .line 36
    invoke-interface {v9, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v9

    .line 40
    const-string v10, " : "

    .line 41
    .line 42
    const-string v11, "Invalid value for "

    .line 43
    .line 44
    if-eqz v9, :cond_6

    .line 45
    .line 46
    invoke-virtual {v1, v7}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 47
    .line 48
    .line 49
    move-result v9

    .line 50
    if-nez v9, :cond_6

    .line 51
    .line 52
    :try_start_0
    invoke-static {v1}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 53
    .line 54
    .line 55
    move-result-wide v12

    .line 56
    const-wide/high16 v14, 0x43e0000000000000L    # 9.223372036854776E18

    .line 57
    .line 58
    cmpl-double v9, v12, v14

    .line 59
    .line 60
    const-wide/16 v16, 0x0

    .line 61
    .line 62
    const-wide/16 v14, 0x1

    .line 63
    .line 64
    if-gez v9, :cond_4

    .line 65
    .line 66
    const-wide/high16 v18, -0x3c20000000000000L    # -9.223372036854776E18

    .line 67
    .line 68
    cmpg-double v9, v12, v18

    .line 69
    .line 70
    if-lez v9, :cond_4

    .line 71
    .line 72
    invoke-static {v12, v13}, Ljava/lang/Math;->abs(D)D

    .line 73
    .line 74
    .line 75
    move-result-wide v18

    .line 76
    const-wide v20, 0x3e45798ee2308c3aL    # 1.0E-8

    .line 77
    .line 78
    .line 79
    .line 80
    .line 81
    mul-double v20, v20, v18

    .line 82
    .line 83
    const-wide/16 v22, 0x0

    .line 84
    .line 85
    move-wide/from16 v24, v14

    .line 86
    .line 87
    move-wide/from16 v28, v18

    .line 88
    .line 89
    move-wide/from16 v26, v22

    .line 90
    .line 91
    :goto_1
    const-wide/high16 v30, 0x3ff0000000000000L    # 1.0

    .line 92
    .line 93
    rem-double v32, v28, v30

    .line 94
    .line 95
    move v9, v4

    .line 96
    sub-double v3, v28, v32

    .line 97
    .line 98
    double-to-long v3, v3

    .line 99
    mul-long v28, v3, v14

    .line 100
    .line 101
    move-object/from16 v34, v7

    .line 102
    .line 103
    add-long v6, v28, v26

    .line 104
    .line 105
    mul-long v3, v3, v22

    .line 106
    .line 107
    add-long v3, v3, v24

    .line 108
    .line 109
    div-double v28, v30, v32

    .line 110
    .line 111
    move/from16 v25, v9

    .line 112
    .line 113
    long-to-double v8, v6

    .line 114
    move-wide/from16 v26, v8

    .line 115
    .line 116
    long-to-double v8, v3

    .line 117
    div-double v8, v26, v8

    .line 118
    .line 119
    sub-double v8, v18, v8

    .line 120
    .line 121
    invoke-static {v8, v9}, Ljava/lang/Math;->abs(D)D

    .line 122
    .line 123
    .line 124
    move-result-wide v8

    .line 125
    cmpl-double v8, v8, v20

    .line 126
    .line 127
    if-gtz v8, :cond_3

    .line 128
    .line 129
    new-instance v8, Lvo0;

    .line 130
    .line 131
    cmpg-double v9, v12, v16

    .line 132
    .line 133
    if-gez v9, :cond_2

    .line 134
    .line 135
    neg-long v6, v6

    .line 136
    :cond_2
    invoke-direct {v8, v6, v7, v3, v4}, Lvo0;-><init>(JJ)V

    .line 137
    .line 138
    .line 139
    goto :goto_3

    .line 140
    :cond_3
    move-wide/from16 v26, v3

    .line 141
    .line 142
    move/from16 v4, v25

    .line 143
    .line 144
    move-wide/from16 v24, v22

    .line 145
    .line 146
    move-wide/from16 v22, v26

    .line 147
    .line 148
    move-wide/from16 v26, v14

    .line 149
    .line 150
    move-wide v14, v6

    .line 151
    move-object/from16 v7, v34

    .line 152
    .line 153
    goto :goto_1

    .line 154
    :cond_4
    move/from16 v25, v4

    .line 155
    .line 156
    move-object/from16 v34, v7

    .line 157
    .line 158
    new-instance v8, Lvo0;

    .line 159
    .line 160
    cmpl-double v3, v12, v16

    .line 161
    .line 162
    if-lez v3, :cond_5

    .line 163
    .line 164
    const-wide v3, 0x7fffffffffffffffL

    .line 165
    .line 166
    .line 167
    .line 168
    .line 169
    goto :goto_2

    .line 170
    :cond_5
    const-wide/high16 v3, -0x8000000000000000L

    .line 171
    .line 172
    :goto_2
    invoke-direct {v8, v3, v4, v14, v15}, Lvo0;-><init>(JJ)V

    .line 173
    .line 174
    .line 175
    :goto_3
    invoke-virtual {v8}, Lvo0;->toString()Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 179
    goto/16 :goto_4

    .line 180
    .line 181
    :catch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 182
    .line 183
    invoke-direct {v0, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 187
    .line 188
    .line 189
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 200
    .line 201
    .line 202
    return-void

    .line 203
    :cond_6
    move/from16 v25, v4

    .line 204
    .line 205
    move-object/from16 v34, v7

    .line 206
    .line 207
    const-string v3, "GPSTimeStamp"

    .line 208
    .line 209
    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v3

    .line 213
    if-eqz v3, :cond_8

    .line 214
    .line 215
    sget-object v3, Lxo0;->g0:Ljava/util/regex/Pattern;

    .line 216
    .line 217
    invoke-virtual {v3, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 218
    .line 219
    .line 220
    move-result-object v3

    .line 221
    invoke-virtual {v3}, Ljava/util/regex/Matcher;->find()Z

    .line 222
    .line 223
    .line 224
    move-result v4

    .line 225
    if-nez v4, :cond_7

    .line 226
    .line 227
    new-instance v0, Ljava/lang/StringBuilder;

    .line 228
    .line 229
    invoke-direct {v0, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 239
    .line 240
    .line 241
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v0

    .line 245
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 246
    .line 247
    .line 248
    return-void

    .line 249
    :cond_7
    new-instance v1, Ljava/lang/StringBuilder;

    .line 250
    .line 251
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 252
    .line 253
    .line 254
    const/4 v4, 0x1

    .line 255
    invoke-virtual {v3, v4}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 256
    .line 257
    .line 258
    move-result-object v6

    .line 259
    invoke-static {v6}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 260
    .line 261
    .line 262
    move-result v4

    .line 263
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 264
    .line 265
    .line 266
    const-string v4, "/1,"

    .line 267
    .line 268
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 269
    .line 270
    .line 271
    const/4 v6, 0x2

    .line 272
    invoke-virtual {v3, v6}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 273
    .line 274
    .line 275
    move-result-object v7

    .line 276
    invoke-static {v7}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 277
    .line 278
    .line 279
    move-result v6

    .line 280
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 281
    .line 282
    .line 283
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 284
    .line 285
    .line 286
    const/4 v4, 0x3

    .line 287
    invoke-virtual {v3, v4}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 288
    .line 289
    .line 290
    move-result-object v3

    .line 291
    invoke-static {v3}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 292
    .line 293
    .line 294
    move-result v3

    .line 295
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 296
    .line 297
    .line 298
    const-string v3, "/1"

    .line 299
    .line 300
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 301
    .line 302
    .line 303
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 304
    .line 305
    .line 306
    move-result-object v1

    .line 307
    goto :goto_4

    .line 308
    :cond_8
    const-string v3, "DateTime"

    .line 309
    .line 310
    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 311
    .line 312
    .line 313
    move-result v3

    .line 314
    if-nez v3, :cond_9

    .line 315
    .line 316
    const-string v3, "DateTimeOriginal"

    .line 317
    .line 318
    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 319
    .line 320
    .line 321
    move-result v3

    .line 322
    if-nez v3, :cond_9

    .line 323
    .line 324
    const-string v3, "DateTimeDigitized"

    .line 325
    .line 326
    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 327
    .line 328
    .line 329
    move-result v3

    .line 330
    if-eqz v3, :cond_d

    .line 331
    .line 332
    :cond_9
    sget-object v3, Lxo0;->h0:Ljava/util/regex/Pattern;

    .line 333
    .line 334
    invoke-virtual {v3, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 335
    .line 336
    .line 337
    move-result-object v3

    .line 338
    invoke-virtual {v3}, Ljava/util/regex/Matcher;->find()Z

    .line 339
    .line 340
    .line 341
    move-result v3

    .line 342
    sget-object v4, Lxo0;->i0:Ljava/util/regex/Pattern;

    .line 343
    .line 344
    invoke-virtual {v4, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 345
    .line 346
    .line 347
    move-result-object v4

    .line 348
    invoke-virtual {v4}, Ljava/util/regex/Matcher;->find()Z

    .line 349
    .line 350
    .line 351
    move-result v4

    .line 352
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 353
    .line 354
    .line 355
    move-result v6

    .line 356
    const/16 v7, 0x13

    .line 357
    .line 358
    if-ne v6, v7, :cond_b

    .line 359
    .line 360
    if-nez v3, :cond_a

    .line 361
    .line 362
    if-eqz v4, :cond_b

    .line 363
    .line 364
    :cond_a
    if-eqz v4, :cond_d

    .line 365
    .line 366
    const-string v3, "-"

    .line 367
    .line 368
    const-string v4, ":"

    .line 369
    .line 370
    invoke-virtual {v1, v3, v4}, Ljava/lang/String;->replaceAll(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 371
    .line 372
    .line 373
    move-result-object v1

    .line 374
    goto :goto_4

    .line 375
    :cond_b
    new-instance v0, Ljava/lang/StringBuilder;

    .line 376
    .line 377
    invoke-direct {v0, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 378
    .line 379
    .line 380
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 381
    .line 382
    .line 383
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 384
    .line 385
    .line 386
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 390
    .line 391
    .line 392
    move-result-object v0

    .line 393
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 394
    .line 395
    .line 396
    return-void

    .line 397
    :cond_c
    move/from16 v25, v4

    .line 398
    .line 399
    move-object/from16 v34, v7

    .line 400
    .line 401
    :cond_d
    :goto_4
    const-string v3, "Xmp"

    .line 402
    .line 403
    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 404
    .line 405
    .line 406
    move-result v4

    .line 407
    const/16 v6, 0xc

    .line 408
    .line 409
    const/16 v7, 0x9

    .line 410
    .line 411
    const/4 v8, 0x4

    .line 412
    iget-object v9, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 413
    .line 414
    const/4 v10, 0x0

    .line 415
    if-eqz v4, :cond_14

    .line 416
    .line 417
    aget-object v4, v9, v10

    .line 418
    .line 419
    invoke-virtual {v4, v3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 420
    .line 421
    .line 422
    move-result v4

    .line 423
    if-nez v4, :cond_e

    .line 424
    .line 425
    const/4 v4, 0x5

    .line 426
    aget-object v4, v9, v4

    .line 427
    .line 428
    invoke-virtual {v4, v3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 429
    .line 430
    .line 431
    move-result v3

    .line 432
    if-nez v3, :cond_e

    .line 433
    .line 434
    move v3, v10

    .line 435
    goto :goto_5

    .line 436
    :cond_e
    const/4 v3, 0x1

    .line 437
    :goto_5
    iget v4, v0, Lxo0;->d:I

    .line 438
    .line 439
    if-eq v4, v8, :cond_10

    .line 440
    .line 441
    if-eq v4, v7, :cond_f

    .line 442
    .line 443
    const/16 v11, 0xf

    .line 444
    .line 445
    if-eq v4, v11, :cond_f

    .line 446
    .line 447
    if-eq v4, v6, :cond_f

    .line 448
    .line 449
    const/16 v11, 0xd

    .line 450
    .line 451
    if-eq v4, v11, :cond_f

    .line 452
    .line 453
    const/4 v4, 0x1

    .line 454
    :goto_6
    const/4 v11, 0x2

    .line 455
    goto :goto_7

    .line 456
    :cond_f
    const/4 v4, 0x2

    .line 457
    goto :goto_6

    .line 458
    :cond_10
    const/4 v4, 0x3

    .line 459
    goto :goto_6

    .line 460
    :goto_7
    if-ne v4, v11, :cond_11

    .line 461
    .line 462
    iget-object v11, v0, Lxo0;->t:Lto0;

    .line 463
    .line 464
    if-nez v11, :cond_12

    .line 465
    .line 466
    if-eqz v3, :cond_12

    .line 467
    .line 468
    :cond_11
    const/4 v11, 0x3

    .line 469
    if-ne v4, v11, :cond_14

    .line 470
    .line 471
    if-nez v3, :cond_14

    .line 472
    .line 473
    :cond_12
    if-eqz v1, :cond_13

    .line 474
    .line 475
    invoke-static {v1}, Lto0;->a(Ljava/lang/String;)Lto0;

    .line 476
    .line 477
    .line 478
    move-result-object v1

    .line 479
    goto :goto_8

    .line 480
    :cond_13
    const/4 v1, 0x0

    .line 481
    :goto_8
    iput-object v1, v0, Lxo0;->t:Lto0;

    .line 482
    .line 483
    return-void

    .line 484
    :cond_14
    move v3, v10

    .line 485
    :goto_9
    sget-object v4, Lxo0;->X:[[Luo0;

    .line 486
    .line 487
    array-length v4, v4

    .line 488
    if-ge v3, v4, :cond_27

    .line 489
    .line 490
    if-ne v3, v8, :cond_15

    .line 491
    .line 492
    iget-boolean v4, v0, Lxo0;->i:Z

    .line 493
    .line 494
    if-eqz v4, :cond_16

    .line 495
    .line 496
    :cond_15
    sget-object v4, Lxo0;->a0:[Ljava/util/HashMap;

    .line 497
    .line 498
    aget-object v4, v4, v3

    .line 499
    .line 500
    invoke-virtual {v4, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 501
    .line 502
    .line 503
    move-result-object v4

    .line 504
    check-cast v4, Luo0;

    .line 505
    .line 506
    if-eqz v4, :cond_16

    .line 507
    .line 508
    iget v11, v4, Luo0;->d:I

    .line 509
    .line 510
    iget-byte v4, v4, Luo0;->c:B

    .line 511
    .line 512
    if-nez v1, :cond_18

    .line 513
    .line 514
    aget-object v4, v9, v3

    .line 515
    .line 516
    invoke-virtual {v4, v2}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 517
    .line 518
    .line 519
    :cond_16
    move/from16 p2, v10

    .line 520
    .line 521
    :cond_17
    :goto_a
    move-object/from16 v6, v34

    .line 522
    .line 523
    goto/16 :goto_18

    .line 524
    .line 525
    :cond_18
    invoke-static {v1}, Lxo0;->q(Ljava/lang/String;)Landroid/util/Pair;

    .line 526
    .line 527
    .line 528
    move-result-object v12

    .line 529
    iget-object v13, v12, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 530
    .line 531
    check-cast v13, Ljava/lang/Integer;

    .line 532
    .line 533
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 534
    .line 535
    .line 536
    move-result v13

    .line 537
    const/4 v14, -0x1

    .line 538
    if-eq v4, v13, :cond_1d

    .line 539
    .line 540
    iget-object v13, v12, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 541
    .line 542
    check-cast v13, Ljava/lang/Integer;

    .line 543
    .line 544
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 545
    .line 546
    .line 547
    move-result v13

    .line 548
    if-eq v4, v13, :cond_1d

    .line 549
    .line 550
    if-eq v11, v14, :cond_1a

    .line 551
    .line 552
    iget-object v13, v12, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 553
    .line 554
    check-cast v13, Ljava/lang/Integer;

    .line 555
    .line 556
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 557
    .line 558
    .line 559
    move-result v13

    .line 560
    if-eq v11, v13, :cond_19

    .line 561
    .line 562
    iget-object v13, v12, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 563
    .line 564
    check-cast v13, Ljava/lang/Integer;

    .line 565
    .line 566
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 567
    .line 568
    .line 569
    move-result v13

    .line 570
    if-ne v11, v13, :cond_1a

    .line 571
    .line 572
    :cond_19
    move/from16 p2, v10

    .line 573
    .line 574
    goto/16 :goto_e

    .line 575
    .line 576
    :cond_1a
    const/4 v13, 0x1

    .line 577
    if-eq v4, v13, :cond_1d

    .line 578
    .line 579
    const/4 v13, 0x7

    .line 580
    if-eq v4, v13, :cond_1d

    .line 581
    .line 582
    const/4 v13, 0x2

    .line 583
    if-eq v4, v13, :cond_1d

    .line 584
    .line 585
    if-eqz v25, :cond_16

    .line 586
    .line 587
    const-string v15, "Given tag ("

    .line 588
    .line 589
    const-string v8, ") value didn\'t match with one of expected formats: "

    .line 590
    .line 591
    invoke-static {v15, v2, v8}, Lc70;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 592
    .line 593
    .line 594
    move-result-object v8

    .line 595
    sget-object v15, Lxo0;->T:[Ljava/lang/String;

    .line 596
    .line 597
    aget-object v4, v15, v4

    .line 598
    .line 599
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 600
    .line 601
    .line 602
    const-string v4, ", "

    .line 603
    .line 604
    const-string v16, ""

    .line 605
    .line 606
    move/from16 p2, v10

    .line 607
    .line 608
    if-ne v11, v14, :cond_1b

    .line 609
    .line 610
    move-object/from16 v10, v16

    .line 611
    .line 612
    goto :goto_b

    .line 613
    :cond_1b
    new-instance v10, Ljava/lang/StringBuilder;

    .line 614
    .line 615
    invoke-direct {v10, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 616
    .line 617
    .line 618
    aget-object v11, v15, v11

    .line 619
    .line 620
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 621
    .line 622
    .line 623
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 624
    .line 625
    .line 626
    move-result-object v10

    .line 627
    :goto_b
    invoke-virtual {v8, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 628
    .line 629
    .line 630
    const-string v10, " (guess: "

    .line 631
    .line 632
    invoke-virtual {v8, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 633
    .line 634
    .line 635
    iget-object v10, v12, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 636
    .line 637
    check-cast v10, Ljava/lang/Integer;

    .line 638
    .line 639
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 640
    .line 641
    .line 642
    move-result v10

    .line 643
    aget-object v10, v15, v10

    .line 644
    .line 645
    invoke-virtual {v8, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 646
    .line 647
    .line 648
    iget-object v10, v12, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 649
    .line 650
    check-cast v10, Ljava/lang/Integer;

    .line 651
    .line 652
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 653
    .line 654
    .line 655
    move-result v10

    .line 656
    if-ne v10, v14, :cond_1c

    .line 657
    .line 658
    :goto_c
    move-object/from16 v4, v16

    .line 659
    .line 660
    goto :goto_d

    .line 661
    :cond_1c
    new-instance v10, Ljava/lang/StringBuilder;

    .line 662
    .line 663
    invoke-direct {v10, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 664
    .line 665
    .line 666
    iget-object v4, v12, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 667
    .line 668
    check-cast v4, Ljava/lang/Integer;

    .line 669
    .line 670
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 671
    .line 672
    .line 673
    move-result v4

    .line 674
    aget-object v4, v15, v4

    .line 675
    .line 676
    invoke-virtual {v10, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 677
    .line 678
    .line 679
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 680
    .line 681
    .line 682
    move-result-object v16

    .line 683
    goto :goto_c

    .line 684
    :goto_d
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 685
    .line 686
    .line 687
    const-string v4, ")"

    .line 688
    .line 689
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 690
    .line 691
    .line 692
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 693
    .line 694
    .line 695
    move-result-object v4

    .line 696
    invoke-static {v5, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 697
    .line 698
    .line 699
    goto/16 :goto_a

    .line 700
    .line 701
    :cond_1d
    move/from16 p2, v10

    .line 702
    .line 703
    move v11, v4

    .line 704
    :goto_e
    sget-object v4, Lxo0;->U:[I

    .line 705
    .line 706
    const-string v8, ","

    .line 707
    .line 708
    packed-switch v11, :pswitch_data_0

    .line 709
    .line 710
    .line 711
    :pswitch_0
    if-eqz v25, :cond_17

    .line 712
    .line 713
    new-instance v4, Ljava/lang/StringBuilder;

    .line 714
    .line 715
    const-string v8, "Data format isn\'t one of expected formats: "

    .line 716
    .line 717
    invoke-direct {v4, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 718
    .line 719
    .line 720
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 721
    .line 722
    .line 723
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 724
    .line 725
    .line 726
    move-result-object v4

    .line 727
    invoke-static {v5, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 728
    .line 729
    .line 730
    goto/16 :goto_a

    .line 731
    .line 732
    :pswitch_1
    invoke-virtual {v1, v8, v14}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 733
    .line 734
    .line 735
    move-result-object v8

    .line 736
    array-length v10, v8

    .line 737
    new-array v11, v10, [D

    .line 738
    .line 739
    move/from16 v12, p2

    .line 740
    .line 741
    :goto_f
    array-length v14, v8

    .line 742
    if-ge v12, v14, :cond_1e

    .line 743
    .line 744
    aget-object v14, v8, v12

    .line 745
    .line 746
    invoke-static {v14}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 747
    .line 748
    .line 749
    move-result-wide v14

    .line 750
    aput-wide v14, v11, v12

    .line 751
    .line 752
    add-int/lit8 v12, v12, 0x1

    .line 753
    .line 754
    goto :goto_f

    .line 755
    :cond_1e
    aget-object v8, v9, v3

    .line 756
    .line 757
    iget-object v12, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 758
    .line 759
    aget v4, v4, v6

    .line 760
    .line 761
    mul-int/2addr v4, v10

    .line 762
    new-array v4, v4, [B

    .line 763
    .line 764
    invoke-static {v4}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 765
    .line 766
    .line 767
    move-result-object v4

    .line 768
    invoke-virtual {v4, v12}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 769
    .line 770
    .line 771
    move/from16 v12, p2

    .line 772
    .line 773
    :goto_10
    if-ge v12, v10, :cond_1f

    .line 774
    .line 775
    aget-wide v14, v11, v12

    .line 776
    .line 777
    invoke-virtual {v4, v14, v15}, Ljava/nio/ByteBuffer;->putDouble(D)Ljava/nio/ByteBuffer;

    .line 778
    .line 779
    .line 780
    add-int/lit8 v12, v12, 0x1

    .line 781
    .line 782
    goto :goto_10

    .line 783
    :cond_1f
    new-instance v11, Lto0;

    .line 784
    .line 785
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->array()[B

    .line 786
    .line 787
    .line 788
    move-result-object v4

    .line 789
    invoke-direct {v11, v4, v6, v10}, Lto0;-><init>([BII)V

    .line 790
    .line 791
    .line 792
    invoke-virtual {v8, v2, v11}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 793
    .line 794
    .line 795
    goto/16 :goto_a

    .line 796
    .line 797
    :pswitch_2
    invoke-virtual {v1, v8, v14}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 798
    .line 799
    .line 800
    move-result-object v8

    .line 801
    array-length v10, v8

    .line 802
    new-array v11, v10, [Lvo0;

    .line 803
    .line 804
    move/from16 v12, p2

    .line 805
    .line 806
    :goto_11
    array-length v15, v8

    .line 807
    if-ge v12, v15, :cond_20

    .line 808
    .line 809
    aget-object v15, v8, v12

    .line 810
    .line 811
    move-object/from16 v6, v34

    .line 812
    .line 813
    invoke-virtual {v15, v6, v14}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 814
    .line 815
    .line 816
    move-result-object v15

    .line 817
    new-instance v13, Lvo0;

    .line 818
    .line 819
    aget-object v17, v15, p2

    .line 820
    .line 821
    move-object/from16 v19, v8

    .line 822
    .line 823
    invoke-static/range {v17 .. v17}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 824
    .line 825
    .line 826
    move-result-wide v7

    .line 827
    double-to-long v7, v7

    .line 828
    const/16 v24, 0x1

    .line 829
    .line 830
    aget-object v15, v15, v24

    .line 831
    .line 832
    invoke-static {v15}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 833
    .line 834
    .line 835
    move-result-wide v14

    .line 836
    double-to-long v14, v14

    .line 837
    invoke-direct {v13, v7, v8, v14, v15}, Lvo0;-><init>(JJ)V

    .line 838
    .line 839
    .line 840
    aput-object v13, v11, v12

    .line 841
    .line 842
    add-int/lit8 v12, v12, 0x1

    .line 843
    .line 844
    move-object/from16 v8, v19

    .line 845
    .line 846
    const/4 v14, -0x1

    .line 847
    goto :goto_11

    .line 848
    :cond_20
    move-object/from16 v6, v34

    .line 849
    .line 850
    aget-object v7, v9, v3

    .line 851
    .line 852
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 853
    .line 854
    const/16 v12, 0xa

    .line 855
    .line 856
    aget v4, v4, v12

    .line 857
    .line 858
    mul-int/2addr v4, v10

    .line 859
    new-array v4, v4, [B

    .line 860
    .line 861
    invoke-static {v4}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 862
    .line 863
    .line 864
    move-result-object v4

    .line 865
    invoke-virtual {v4, v8}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 866
    .line 867
    .line 868
    move/from16 v8, p2

    .line 869
    .line 870
    :goto_12
    if-ge v8, v10, :cond_21

    .line 871
    .line 872
    aget-object v13, v11, v8

    .line 873
    .line 874
    iget-wide v14, v13, Lvo0;->a:J

    .line 875
    .line 876
    long-to-int v14, v14

    .line 877
    invoke-virtual {v4, v14}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 878
    .line 879
    .line 880
    iget-wide v13, v13, Lvo0;->b:J

    .line 881
    .line 882
    long-to-int v13, v13

    .line 883
    invoke-virtual {v4, v13}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 884
    .line 885
    .line 886
    add-int/lit8 v8, v8, 0x1

    .line 887
    .line 888
    goto :goto_12

    .line 889
    :cond_21
    new-instance v8, Lto0;

    .line 890
    .line 891
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->array()[B

    .line 892
    .line 893
    .line 894
    move-result-object v4

    .line 895
    invoke-direct {v8, v4, v12, v10}, Lto0;-><init>([BII)V

    .line 896
    .line 897
    .line 898
    invoke-virtual {v7, v2, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 899
    .line 900
    .line 901
    goto/16 :goto_18

    .line 902
    .line 903
    :pswitch_3
    move/from16 v18, v7

    .line 904
    .line 905
    move v7, v14

    .line 906
    move-object/from16 v6, v34

    .line 907
    .line 908
    invoke-virtual {v1, v8, v7}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 909
    .line 910
    .line 911
    move-result-object v7

    .line 912
    array-length v8, v7

    .line 913
    new-array v10, v8, [I

    .line 914
    .line 915
    move/from16 v11, p2

    .line 916
    .line 917
    :goto_13
    array-length v12, v7

    .line 918
    if-ge v11, v12, :cond_22

    .line 919
    .line 920
    aget-object v12, v7, v11

    .line 921
    .line 922
    invoke-static {v12}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 923
    .line 924
    .line 925
    move-result v12

    .line 926
    aput v12, v10, v11

    .line 927
    .line 928
    add-int/lit8 v11, v11, 0x1

    .line 929
    .line 930
    goto :goto_13

    .line 931
    :cond_22
    aget-object v7, v9, v3

    .line 932
    .line 933
    iget-object v11, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 934
    .line 935
    aget v4, v4, v18

    .line 936
    .line 937
    mul-int/2addr v4, v8

    .line 938
    new-array v4, v4, [B

    .line 939
    .line 940
    invoke-static {v4}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 941
    .line 942
    .line 943
    move-result-object v4

    .line 944
    invoke-virtual {v4, v11}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 945
    .line 946
    .line 947
    move/from16 v11, p2

    .line 948
    .line 949
    :goto_14
    if-ge v11, v8, :cond_23

    .line 950
    .line 951
    aget v12, v10, v11

    .line 952
    .line 953
    invoke-virtual {v4, v12}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 954
    .line 955
    .line 956
    add-int/lit8 v11, v11, 0x1

    .line 957
    .line 958
    goto :goto_14

    .line 959
    :cond_23
    new-instance v10, Lto0;

    .line 960
    .line 961
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->array()[B

    .line 962
    .line 963
    .line 964
    move-result-object v4

    .line 965
    move/from16 v11, v18

    .line 966
    .line 967
    invoke-direct {v10, v4, v11, v8}, Lto0;-><init>([BII)V

    .line 968
    .line 969
    .line 970
    invoke-virtual {v7, v2, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 971
    .line 972
    .line 973
    goto/16 :goto_18

    .line 974
    .line 975
    :pswitch_4
    move v7, v14

    .line 976
    move-object/from16 v6, v34

    .line 977
    .line 978
    invoke-virtual {v1, v8, v7}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 979
    .line 980
    .line 981
    move-result-object v4

    .line 982
    array-length v8, v4

    .line 983
    new-array v8, v8, [Lvo0;

    .line 984
    .line 985
    move/from16 v10, p2

    .line 986
    .line 987
    :goto_15
    array-length v12, v4

    .line 988
    if-ge v10, v12, :cond_24

    .line 989
    .line 990
    aget-object v12, v4, v10

    .line 991
    .line 992
    invoke-virtual {v12, v6, v7}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 993
    .line 994
    .line 995
    move-result-object v12

    .line 996
    new-instance v7, Lvo0;

    .line 997
    .line 998
    aget-object v13, v12, p2

    .line 999
    .line 1000
    invoke-static {v13}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 1001
    .line 1002
    .line 1003
    move-result-wide v13

    .line 1004
    double-to-long v13, v13

    .line 1005
    const/16 v24, 0x1

    .line 1006
    .line 1007
    aget-object v12, v12, v24

    .line 1008
    .line 1009
    invoke-static {v12}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 1010
    .line 1011
    .line 1012
    move-result-wide v11

    .line 1013
    double-to-long v11, v11

    .line 1014
    invoke-direct {v7, v13, v14, v11, v12}, Lvo0;-><init>(JJ)V

    .line 1015
    .line 1016
    .line 1017
    aput-object v7, v8, v10

    .line 1018
    .line 1019
    add-int/lit8 v10, v10, 0x1

    .line 1020
    .line 1021
    const/4 v7, -0x1

    .line 1022
    goto :goto_15

    .line 1023
    :cond_24
    aget-object v4, v9, v3

    .line 1024
    .line 1025
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 1026
    .line 1027
    invoke-static {v8, v7}, Lto0;->e([Lvo0;Ljava/nio/ByteOrder;)Lto0;

    .line 1028
    .line 1029
    .line 1030
    move-result-object v7

    .line 1031
    invoke-virtual {v4, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1032
    .line 1033
    .line 1034
    goto :goto_18

    .line 1035
    :pswitch_5
    move v7, v14

    .line 1036
    move-object/from16 v6, v34

    .line 1037
    .line 1038
    invoke-virtual {v1, v8, v7}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 1039
    .line 1040
    .line 1041
    move-result-object v4

    .line 1042
    array-length v7, v4

    .line 1043
    new-array v7, v7, [J

    .line 1044
    .line 1045
    move/from16 v8, p2

    .line 1046
    .line 1047
    :goto_16
    array-length v10, v4

    .line 1048
    if-ge v8, v10, :cond_25

    .line 1049
    .line 1050
    aget-object v10, v4, v8

    .line 1051
    .line 1052
    invoke-static {v10}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 1053
    .line 1054
    .line 1055
    move-result-wide v10

    .line 1056
    aput-wide v10, v7, v8

    .line 1057
    .line 1058
    add-int/lit8 v8, v8, 0x1

    .line 1059
    .line 1060
    goto :goto_16

    .line 1061
    :cond_25
    aget-object v4, v9, v3

    .line 1062
    .line 1063
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 1064
    .line 1065
    invoke-static {v7, v8}, Lto0;->d([JLjava/nio/ByteOrder;)Lto0;

    .line 1066
    .line 1067
    .line 1068
    move-result-object v7

    .line 1069
    invoke-virtual {v4, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1070
    .line 1071
    .line 1072
    goto :goto_18

    .line 1073
    :pswitch_6
    move v7, v14

    .line 1074
    move-object/from16 v6, v34

    .line 1075
    .line 1076
    invoke-virtual {v1, v8, v7}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 1077
    .line 1078
    .line 1079
    move-result-object v4

    .line 1080
    array-length v7, v4

    .line 1081
    new-array v7, v7, [I

    .line 1082
    .line 1083
    move/from16 v8, p2

    .line 1084
    .line 1085
    :goto_17
    array-length v10, v4

    .line 1086
    if-ge v8, v10, :cond_26

    .line 1087
    .line 1088
    aget-object v10, v4, v8

    .line 1089
    .line 1090
    invoke-static {v10}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 1091
    .line 1092
    .line 1093
    move-result v10

    .line 1094
    aput v10, v7, v8

    .line 1095
    .line 1096
    add-int/lit8 v8, v8, 0x1

    .line 1097
    .line 1098
    goto :goto_17

    .line 1099
    :cond_26
    aget-object v4, v9, v3

    .line 1100
    .line 1101
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 1102
    .line 1103
    invoke-static {v7, v8}, Lto0;->g([ILjava/nio/ByteOrder;)Lto0;

    .line 1104
    .line 1105
    .line 1106
    move-result-object v7

    .line 1107
    invoke-virtual {v4, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1108
    .line 1109
    .line 1110
    goto :goto_18

    .line 1111
    :pswitch_7
    move-object/from16 v6, v34

    .line 1112
    .line 1113
    aget-object v4, v9, v3

    .line 1114
    .line 1115
    invoke-static {v1}, Lto0;->b(Ljava/lang/String;)Lto0;

    .line 1116
    .line 1117
    .line 1118
    move-result-object v7

    .line 1119
    invoke-virtual {v4, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1120
    .line 1121
    .line 1122
    goto :goto_18

    .line 1123
    :pswitch_8
    move-object/from16 v6, v34

    .line 1124
    .line 1125
    aget-object v4, v9, v3

    .line 1126
    .line 1127
    invoke-static {v1}, Lto0;->a(Ljava/lang/String;)Lto0;

    .line 1128
    .line 1129
    .line 1130
    move-result-object v7

    .line 1131
    invoke-virtual {v4, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1132
    .line 1133
    .line 1134
    :goto_18
    add-int/lit8 v3, v3, 0x1

    .line 1135
    .line 1136
    move/from16 v10, p2

    .line 1137
    .line 1138
    move-object/from16 v34, v6

    .line 1139
    .line 1140
    const/16 v6, 0xc

    .line 1141
    .line 1142
    const/16 v7, 0x9

    .line 1143
    .line 1144
    const/4 v8, 0x4

    .line 1145
    goto/16 :goto_9

    .line 1146
    .line 1147
    :cond_27
    return-void

    .line 1148
    nop

    .line 1149
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_0
        :pswitch_7
        :pswitch_0
        :pswitch_3
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final H(Lso0;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 6
    .line 7
    const/4 v3, 0x4

    .line 8
    aget-object v2, v2, v3

    .line 9
    .line 10
    const-string v3, "Compression"

    .line 11
    .line 12
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    check-cast v3, Lto0;

    .line 17
    .line 18
    const/4 v4, 0x6

    .line 19
    if-eqz v3, :cond_e

    .line 20
    .line 21
    iget-object v5, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 22
    .line 23
    invoke-virtual {v3, v5}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    iput v3, v0, Lxo0;->o:I

    .line 28
    .line 29
    const/4 v5, 0x1

    .line 30
    if-eq v3, v5, :cond_1

    .line 31
    .line 32
    if-eq v3, v4, :cond_0

    .line 33
    .line 34
    const/4 v6, 0x7

    .line 35
    if-eq v3, v6, :cond_1

    .line 36
    .line 37
    goto/16 :goto_3

    .line 38
    .line 39
    :cond_0
    invoke-virtual {v0, v1, v2}, Lxo0;->r(Lso0;Ljava/util/HashMap;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_1
    const-string v3, "BitsPerSample"

    .line 44
    .line 45
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    check-cast v3, Lto0;

    .line 50
    .line 51
    const-string v6, "ExifInterface"

    .line 52
    .line 53
    if-eqz v3, :cond_c

    .line 54
    .line 55
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 56
    .line 57
    invoke-virtual {v3, v7}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    check-cast v3, [I

    .line 62
    .line 63
    sget-object v7, Lxo0;->y:[I

    .line 64
    .line 65
    invoke-static {v7, v3}, Ljava/util/Arrays;->equals([I[I)Z

    .line 66
    .line 67
    .line 68
    move-result v8

    .line 69
    if-nez v8, :cond_3

    .line 70
    .line 71
    iget v8, v0, Lxo0;->d:I

    .line 72
    .line 73
    const/4 v9, 0x3

    .line 74
    if-ne v8, v9, :cond_c

    .line 75
    .line 76
    const-string v8, "PhotometricInterpretation"

    .line 77
    .line 78
    invoke-virtual {v2, v8}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v8

    .line 82
    check-cast v8, Lto0;

    .line 83
    .line 84
    if-eqz v8, :cond_c

    .line 85
    .line 86
    iget-object v9, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 87
    .line 88
    invoke-virtual {v8, v9}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 89
    .line 90
    .line 91
    move-result v8

    .line 92
    if-ne v8, v5, :cond_2

    .line 93
    .line 94
    sget-object v9, Lxo0;->z:[I

    .line 95
    .line 96
    invoke-static {v3, v9}, Ljava/util/Arrays;->equals([I[I)Z

    .line 97
    .line 98
    .line 99
    move-result v9

    .line 100
    if-nez v9, :cond_3

    .line 101
    .line 102
    :cond_2
    if-ne v8, v4, :cond_c

    .line 103
    .line 104
    invoke-static {v3, v7}, Ljava/util/Arrays;->equals([I[I)Z

    .line 105
    .line 106
    .line 107
    move-result v3

    .line 108
    if-eqz v3, :cond_c

    .line 109
    .line 110
    :cond_3
    const-string v3, " bytes."

    .line 111
    .line 112
    const-string v4, "StripOffsets"

    .line 113
    .line 114
    invoke-virtual {v2, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    check-cast v4, Lto0;

    .line 119
    .line 120
    const-string v7, "StripByteCounts"

    .line 121
    .line 122
    invoke-virtual {v2, v7}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v2

    .line 126
    check-cast v2, Lto0;

    .line 127
    .line 128
    if-eqz v4, :cond_d

    .line 129
    .line 130
    if-eqz v2, :cond_d

    .line 131
    .line 132
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 133
    .line 134
    invoke-virtual {v4, v7}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 135
    .line 136
    .line 137
    move-result-object v4

    .line 138
    invoke-static {v4}, Lm04;->b(Ljava/io/Serializable;)[J

    .line 139
    .line 140
    .line 141
    move-result-object v4

    .line 142
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 143
    .line 144
    invoke-virtual {v2, v7}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    invoke-static {v2}, Lm04;->b(Ljava/io/Serializable;)[J

    .line 149
    .line 150
    .line 151
    move-result-object v2

    .line 152
    if-eqz v4, :cond_b

    .line 153
    .line 154
    array-length v7, v4

    .line 155
    if-eqz v7, :cond_b

    .line 156
    .line 157
    if-eqz v2, :cond_a

    .line 158
    .line 159
    array-length v7, v2

    .line 160
    if-eqz v7, :cond_a

    .line 161
    .line 162
    array-length v7, v4

    .line 163
    array-length v8, v2

    .line 164
    if-eq v7, v8, :cond_4

    .line 165
    .line 166
    const-string v0, "stripOffsets and stripByteCounts should have same length."

    .line 167
    .line 168
    invoke-static {v6, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 169
    .line 170
    .line 171
    goto/16 :goto_3

    .line 172
    .line 173
    :cond_4
    array-length v7, v2

    .line 174
    const/4 v8, 0x0

    .line 175
    const-wide/16 v9, 0x0

    .line 176
    .line 177
    move v11, v8

    .line 178
    :goto_0
    if-ge v11, v7, :cond_5

    .line 179
    .line 180
    aget-wide v12, v2, v11

    .line 181
    .line 182
    add-long/2addr v9, v12

    .line 183
    add-int/lit8 v11, v11, 0x1

    .line 184
    .line 185
    goto :goto_0

    .line 186
    :cond_5
    long-to-int v7, v9

    .line 187
    new-array v9, v7, [B

    .line 188
    .line 189
    iput-boolean v5, v0, Lxo0;->k:Z

    .line 190
    .line 191
    iput-boolean v5, v0, Lxo0;->j:Z

    .line 192
    .line 193
    iput-boolean v5, v0, Lxo0;->i:Z

    .line 194
    .line 195
    move v10, v8

    .line 196
    move v11, v10

    .line 197
    move v12, v11

    .line 198
    :goto_1
    array-length v13, v4

    .line 199
    if-ge v10, v13, :cond_9

    .line 200
    .line 201
    aget-wide v13, v4, v10

    .line 202
    .line 203
    long-to-int v13, v13

    .line 204
    aget-wide v14, v2, v10

    .line 205
    .line 206
    long-to-int v14, v14

    .line 207
    array-length v15, v4

    .line 208
    sub-int/2addr v15, v5

    .line 209
    if-ge v10, v15, :cond_6

    .line 210
    .line 211
    add-int v15, v13, v14

    .line 212
    .line 213
    move-object/from16 v16, v6

    .line 214
    .line 215
    int-to-long v5, v15

    .line 216
    add-int/lit8 v15, v10, 0x1

    .line 217
    .line 218
    aget-wide v17, v4, v15

    .line 219
    .line 220
    cmp-long v5, v5, v17

    .line 221
    .line 222
    if-eqz v5, :cond_7

    .line 223
    .line 224
    iput-boolean v8, v0, Lxo0;->k:Z

    .line 225
    .line 226
    goto :goto_2

    .line 227
    :cond_6
    move-object/from16 v16, v6

    .line 228
    .line 229
    :cond_7
    :goto_2
    sub-int/2addr v13, v11

    .line 230
    if-gez v13, :cond_8

    .line 231
    .line 232
    const-string v0, "Invalid strip offset value"

    .line 233
    .line 234
    move-object/from16 v5, v16

    .line 235
    .line 236
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 237
    .line 238
    .line 239
    goto :goto_3

    .line 240
    :cond_8
    move-object/from16 v5, v16

    .line 241
    .line 242
    :try_start_0
    invoke-virtual {v1, v13}, Lso0;->d(I)V
    :try_end_0
    .catch Ljava/io/EOFException; {:try_start_0 .. :try_end_0} :catch_1

    .line 243
    .line 244
    .line 245
    add-int/2addr v11, v13

    .line 246
    new-array v6, v14, [B

    .line 247
    .line 248
    :try_start_1
    invoke-virtual {v1, v6}, Lso0;->readFully([B)V
    :try_end_1
    .catch Ljava/io/EOFException; {:try_start_1 .. :try_end_1} :catch_0

    .line 249
    .line 250
    .line 251
    add-int/2addr v11, v14

    .line 252
    invoke-static {v6, v8, v9, v12, v14}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 253
    .line 254
    .line 255
    add-int/2addr v12, v14

    .line 256
    add-int/lit8 v10, v10, 0x1

    .line 257
    .line 258
    move-object v6, v5

    .line 259
    const/4 v5, 0x1

    .line 260
    goto :goto_1

    .line 261
    :catch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 262
    .line 263
    const-string v1, "Failed to read "

    .line 264
    .line 265
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 269
    .line 270
    .line 271
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 272
    .line 273
    .line 274
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 275
    .line 276
    .line 277
    move-result-object v0

    .line 278
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 279
    .line 280
    .line 281
    goto :goto_3

    .line 282
    :catch_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 283
    .line 284
    const-string v1, "Failed to skip "

    .line 285
    .line 286
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 290
    .line 291
    .line 292
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 293
    .line 294
    .line 295
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 296
    .line 297
    .line 298
    move-result-object v0

    .line 299
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 300
    .line 301
    .line 302
    goto :goto_3

    .line 303
    :cond_9
    iput-object v9, v0, Lxo0;->n:[B

    .line 304
    .line 305
    iget-boolean v1, v0, Lxo0;->k:Z

    .line 306
    .line 307
    if-eqz v1, :cond_d

    .line 308
    .line 309
    aget-wide v1, v4, v8

    .line 310
    .line 311
    long-to-int v1, v1

    .line 312
    iput v1, v0, Lxo0;->l:I

    .line 313
    .line 314
    iput v7, v0, Lxo0;->m:I

    .line 315
    .line 316
    goto :goto_3

    .line 317
    :cond_a
    move-object v5, v6

    .line 318
    const-string v0, "stripByteCounts should not be null or have zero length."

    .line 319
    .line 320
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 321
    .line 322
    .line 323
    goto :goto_3

    .line 324
    :cond_b
    move-object v5, v6

    .line 325
    const-string v0, "stripOffsets should not be null or have zero length."

    .line 326
    .line 327
    invoke-static {v5, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 328
    .line 329
    .line 330
    goto :goto_3

    .line 331
    :cond_c
    move-object v5, v6

    .line 332
    sget-boolean v0, Lxo0;->v:Z

    .line 333
    .line 334
    if-eqz v0, :cond_d

    .line 335
    .line 336
    const-string v0, "Unsupported data type value"

    .line 337
    .line 338
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 339
    .line 340
    .line 341
    :cond_d
    :goto_3
    return-void

    .line 342
    :cond_e
    iput v4, v0, Lxo0;->o:I

    .line 343
    .line 344
    invoke-virtual {v0, v1, v2}, Lxo0;->r(Lso0;Ljava/util/HashMap;)V

    .line 345
    .line 346
    .line 347
    return-void
.end method

.method public final I(II)V
    .locals 8

    .line 1
    iget-object v0, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 2
    .line 3
    aget-object v1, v0, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/util/HashMap;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const-string v2, "ExifInterface"

    .line 10
    .line 11
    sget-boolean v3, Lxo0;->v:Z

    .line 12
    .line 13
    if-nez v1, :cond_2

    .line 14
    .line 15
    aget-object v1, v0, p2

    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/util/HashMap;->isEmpty()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    aget-object v1, v0, p1

    .line 24
    .line 25
    const-string v4, "ImageLength"

    .line 26
    .line 27
    invoke-virtual {v1, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    check-cast v1, Lto0;

    .line 32
    .line 33
    aget-object v5, v0, p1

    .line 34
    .line 35
    const-string v6, "ImageWidth"

    .line 36
    .line 37
    invoke-virtual {v5, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v5

    .line 41
    check-cast v5, Lto0;

    .line 42
    .line 43
    aget-object v7, v0, p2

    .line 44
    .line 45
    invoke-virtual {v7, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    check-cast v4, Lto0;

    .line 50
    .line 51
    aget-object v7, v0, p2

    .line 52
    .line 53
    invoke-virtual {v7, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    check-cast v6, Lto0;

    .line 58
    .line 59
    if-eqz v1, :cond_1

    .line 60
    .line 61
    if-eqz v5, :cond_1

    .line 62
    .line 63
    if-eqz v4, :cond_0

    .line 64
    .line 65
    if-eqz v6, :cond_0

    .line 66
    .line 67
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 68
    .line 69
    invoke-virtual {v1, v2}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 74
    .line 75
    invoke-virtual {v5, v2}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 76
    .line 77
    .line 78
    move-result v2

    .line 79
    iget-object v3, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 80
    .line 81
    invoke-virtual {v4, v3}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 82
    .line 83
    .line 84
    move-result v3

    .line 85
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 86
    .line 87
    invoke-virtual {v6, p0}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    if-ge v1, v3, :cond_3

    .line 92
    .line 93
    if-ge v2, p0, :cond_3

    .line 94
    .line 95
    aget-object p0, v0, p1

    .line 96
    .line 97
    aget-object v1, v0, p2

    .line 98
    .line 99
    aput-object v1, v0, p1

    .line 100
    .line 101
    aput-object p0, v0, p2

    .line 102
    .line 103
    return-void

    .line 104
    :cond_0
    if-eqz v3, :cond_3

    .line 105
    .line 106
    const-string p0, "Second image does not contain valid size information"

    .line 107
    .line 108
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 109
    .line 110
    .line 111
    return-void

    .line 112
    :cond_1
    if-eqz v3, :cond_3

    .line 113
    .line 114
    const-string p0, "First image does not contain valid size information"

    .line 115
    .line 116
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 117
    .line 118
    .line 119
    return-void

    .line 120
    :cond_2
    if-eqz v3, :cond_3

    .line 121
    .line 122
    const-string p0, "Cannot perform swap since only one image data exists"

    .line 123
    .line 124
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 125
    .line 126
    .line 127
    :cond_3
    return-void
.end method

.method public final J(Lwo0;I)V
    .locals 11

    .line 1
    iget-object v0, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 2
    .line 3
    aget-object v1, v0, p2

    .line 4
    .line 5
    const-string v2, "DefaultCropSize"

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    check-cast v1, Lto0;

    .line 12
    .line 13
    aget-object v2, v0, p2

    .line 14
    .line 15
    const-string v3, "SensorTopBorder"

    .line 16
    .line 17
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    check-cast v2, Lto0;

    .line 22
    .line 23
    aget-object v3, v0, p2

    .line 24
    .line 25
    const-string v4, "SensorLeftBorder"

    .line 26
    .line 27
    invoke-virtual {v3, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    check-cast v3, Lto0;

    .line 32
    .line 33
    aget-object v4, v0, p2

    .line 34
    .line 35
    const-string v5, "SensorBottomBorder"

    .line 36
    .line 37
    invoke-virtual {v4, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    check-cast v4, Lto0;

    .line 42
    .line 43
    aget-object v5, v0, p2

    .line 44
    .line 45
    const-string v6, "SensorRightBorder"

    .line 46
    .line 47
    invoke-virtual {v5, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    check-cast v5, Lto0;

    .line 52
    .line 53
    const-string v6, "ImageLength"

    .line 54
    .line 55
    const-string v7, "ImageWidth"

    .line 56
    .line 57
    if-eqz v1, :cond_3

    .line 58
    .line 59
    iget p1, v1, Lto0;->a:I

    .line 60
    .line 61
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 62
    .line 63
    const-string v3, "Invalid crop size values. cropSize="

    .line 64
    .line 65
    const-string v4, "ExifInterface"

    .line 66
    .line 67
    const/4 v5, 0x1

    .line 68
    const/4 v8, 0x0

    .line 69
    const/4 v9, 0x2

    .line 70
    const/4 v10, 0x5

    .line 71
    if-ne p1, v10, :cond_1

    .line 72
    .line 73
    invoke-virtual {v1, v2}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    check-cast p1, [Lvo0;

    .line 78
    .line 79
    if-eqz p1, :cond_0

    .line 80
    .line 81
    array-length v1, p1

    .line 82
    if-ne v1, v9, :cond_0

    .line 83
    .line 84
    aget-object v1, p1, v8

    .line 85
    .line 86
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 87
    .line 88
    filled-new-array {v1}, [Lvo0;

    .line 89
    .line 90
    .line 91
    move-result-object v1

    .line 92
    invoke-static {v1, v2}, Lto0;->e([Lvo0;Ljava/nio/ByteOrder;)Lto0;

    .line 93
    .line 94
    .line 95
    move-result-object v1

    .line 96
    aget-object p1, p1, v5

    .line 97
    .line 98
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 99
    .line 100
    filled-new-array {p1}, [Lvo0;

    .line 101
    .line 102
    .line 103
    move-result-object p1

    .line 104
    invoke-static {p1, p0}, Lto0;->e([Lvo0;Ljava/nio/ByteOrder;)Lto0;

    .line 105
    .line 106
    .line 107
    move-result-object p0

    .line 108
    goto :goto_0

    .line 109
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    invoke-direct {p0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    invoke-static {p1}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 126
    .line 127
    .line 128
    return-void

    .line 129
    :cond_1
    invoke-virtual {v1, v2}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 130
    .line 131
    .line 132
    move-result-object p1

    .line 133
    check-cast p1, [I

    .line 134
    .line 135
    if-eqz p1, :cond_2

    .line 136
    .line 137
    array-length v1, p1

    .line 138
    if-ne v1, v9, :cond_2

    .line 139
    .line 140
    aget v1, p1, v8

    .line 141
    .line 142
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 143
    .line 144
    invoke-static {v1, v2}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 145
    .line 146
    .line 147
    move-result-object v1

    .line 148
    aget p1, p1, v5

    .line 149
    .line 150
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 151
    .line 152
    invoke-static {p1, p0}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    :goto_0
    aget-object p1, v0, p2

    .line 157
    .line 158
    invoke-virtual {p1, v7, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    aget-object p1, v0, p2

    .line 162
    .line 163
    invoke-virtual {p1, v6, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    return-void

    .line 167
    :cond_2
    new-instance p0, Ljava/lang/StringBuilder;

    .line 168
    .line 169
    invoke-direct {p0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    invoke-static {p1}, Ljava/util/Arrays;->toString([I)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object p1

    .line 176
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 177
    .line 178
    .line 179
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    invoke-static {v4, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 184
    .line 185
    .line 186
    return-void

    .line 187
    :cond_3
    if-eqz v2, :cond_4

    .line 188
    .line 189
    if-eqz v3, :cond_4

    .line 190
    .line 191
    if-eqz v4, :cond_4

    .line 192
    .line 193
    if-eqz v5, :cond_4

    .line 194
    .line 195
    iget-object p1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 196
    .line 197
    invoke-virtual {v2, p1}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 198
    .line 199
    .line 200
    move-result p1

    .line 201
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 202
    .line 203
    invoke-virtual {v4, v1}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 204
    .line 205
    .line 206
    move-result v1

    .line 207
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 208
    .line 209
    invoke-virtual {v5, v2}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 210
    .line 211
    .line 212
    move-result v2

    .line 213
    iget-object v4, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 214
    .line 215
    invoke-virtual {v3, v4}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 216
    .line 217
    .line 218
    move-result v3

    .line 219
    if-le v1, p1, :cond_6

    .line 220
    .line 221
    if-le v2, v3, :cond_6

    .line 222
    .line 223
    sub-int/2addr v1, p1

    .line 224
    sub-int/2addr v2, v3

    .line 225
    iget-object p1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 226
    .line 227
    invoke-static {v1, p1}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 228
    .line 229
    .line 230
    move-result-object p1

    .line 231
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 232
    .line 233
    invoke-static {v2, p0}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 234
    .line 235
    .line 236
    move-result-object p0

    .line 237
    aget-object v1, v0, p2

    .line 238
    .line 239
    invoke-virtual {v1, v6, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 240
    .line 241
    .line 242
    aget-object p1, v0, p2

    .line 243
    .line 244
    invoke-virtual {p1, v7, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    return-void

    .line 248
    :cond_4
    aget-object v1, v0, p2

    .line 249
    .line 250
    invoke-virtual {v1, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object v1

    .line 254
    check-cast v1, Lto0;

    .line 255
    .line 256
    aget-object v2, v0, p2

    .line 257
    .line 258
    invoke-virtual {v2, v7}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    move-result-object v2

    .line 262
    check-cast v2, Lto0;

    .line 263
    .line 264
    if-eqz v1, :cond_5

    .line 265
    .line 266
    if-nez v2, :cond_6

    .line 267
    .line 268
    :cond_5
    aget-object v1, v0, p2

    .line 269
    .line 270
    const-string v2, "JPEGInterchangeFormat"

    .line 271
    .line 272
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    move-result-object v1

    .line 276
    check-cast v1, Lto0;

    .line 277
    .line 278
    aget-object v0, v0, p2

    .line 279
    .line 280
    const-string v2, "JPEGInterchangeFormatLength"

    .line 281
    .line 282
    invoke-virtual {v0, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    check-cast v0, Lto0;

    .line 287
    .line 288
    if-eqz v1, :cond_6

    .line 289
    .line 290
    if-eqz v0, :cond_6

    .line 291
    .line 292
    iget-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 293
    .line 294
    invoke-virtual {v1, v0}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 299
    .line 300
    invoke-virtual {v1, v2}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 301
    .line 302
    .line 303
    move-result v1

    .line 304
    int-to-long v2, v0

    .line 305
    invoke-virtual {p1, v2, v3}, Lwo0;->e(J)V

    .line 306
    .line 307
    .line 308
    new-array v1, v1, [B

    .line 309
    .line 310
    invoke-virtual {p1, v1}, Lso0;->readFully([B)V

    .line 311
    .line 312
    .line 313
    new-instance p1, Lso0;

    .line 314
    .line 315
    invoke-direct {p1, v1}, Lso0;-><init>([B)V

    .line 316
    .line 317
    .line 318
    invoke-virtual {p0, p1, v0, p2}, Lxo0;->g(Lso0;II)V

    .line 319
    .line 320
    .line 321
    :cond_6
    return-void
.end method

.method public final K()V
    .locals 9

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x5

    .line 3
    invoke-virtual {p0, v0, v1}, Lxo0;->I(II)V

    .line 4
    .line 5
    .line 6
    const/4 v2, 0x4

    .line 7
    invoke-virtual {p0, v0, v2}, Lxo0;->I(II)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, v1, v2}, Lxo0;->I(II)V

    .line 11
    .line 12
    .line 13
    iget-object v3, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 14
    .line 15
    const/4 v4, 0x1

    .line 16
    aget-object v5, v3, v4

    .line 17
    .line 18
    const-string v6, "PixelXDimension"

    .line 19
    .line 20
    invoke-virtual {v5, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v5

    .line 24
    check-cast v5, Lto0;

    .line 25
    .line 26
    aget-object v4, v3, v4

    .line 27
    .line 28
    const-string v6, "PixelYDimension"

    .line 29
    .line 30
    invoke-virtual {v4, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    check-cast v4, Lto0;

    .line 35
    .line 36
    const-string v6, "ImageLength"

    .line 37
    .line 38
    const-string v7, "ImageWidth"

    .line 39
    .line 40
    if-eqz v5, :cond_0

    .line 41
    .line 42
    if-eqz v4, :cond_0

    .line 43
    .line 44
    aget-object v8, v3, v0

    .line 45
    .line 46
    invoke-virtual {v8, v7, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    aget-object v5, v3, v0

    .line 50
    .line 51
    invoke-virtual {v5, v6, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    :cond_0
    aget-object v4, v3, v2

    .line 55
    .line 56
    invoke-virtual {v4}, Ljava/util/HashMap;->isEmpty()Z

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    if-eqz v4, :cond_1

    .line 61
    .line 62
    aget-object v4, v3, v1

    .line 63
    .line 64
    invoke-virtual {p0, v4}, Lxo0;->t(Ljava/util/HashMap;)Z

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    if-eqz v4, :cond_1

    .line 69
    .line 70
    aget-object v4, v3, v1

    .line 71
    .line 72
    aput-object v4, v3, v2

    .line 73
    .line 74
    new-instance v4, Ljava/util/HashMap;

    .line 75
    .line 76
    invoke-direct {v4}, Ljava/util/HashMap;-><init>()V

    .line 77
    .line 78
    .line 79
    aput-object v4, v3, v1

    .line 80
    .line 81
    :cond_1
    aget-object v3, v3, v2

    .line 82
    .line 83
    invoke-virtual {p0, v3}, Lxo0;->t(Ljava/util/HashMap;)Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-nez v3, :cond_2

    .line 88
    .line 89
    const-string v3, "ExifInterface"

    .line 90
    .line 91
    const-string v4, "No image meets the size requirements of a thumbnail image."

    .line 92
    .line 93
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 94
    .line 95
    .line 96
    :cond_2
    const-string v3, "ThumbnailOrientation"

    .line 97
    .line 98
    const-string v4, "Orientation"

    .line 99
    .line 100
    invoke-virtual {p0, v3, v0, v4}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 101
    .line 102
    .line 103
    const-string v5, "ThumbnailImageLength"

    .line 104
    .line 105
    invoke-virtual {p0, v5, v0, v6}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 106
    .line 107
    .line 108
    const-string v8, "ThumbnailImageWidth"

    .line 109
    .line 110
    invoke-virtual {p0, v8, v0, v7}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {p0, v3, v1, v4}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {p0, v5, v1, v6}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0, v8, v1, v7}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {p0, v4, v2, v3}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {p0, v6, v2, v5}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0, v7, v2, v8}, Lxo0;->B(Ljava/lang/String;ILjava/lang/String;)V

    .line 129
    .line 130
    .line 131
    return-void
.end method

.method public final L(Lzl;)I
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    sget-object v2, Lxo0;->X:[[Luo0;

    .line 6
    .line 7
    array-length v3, v2

    .line 8
    new-array v3, v3, [I

    .line 9
    .line 10
    array-length v4, v2

    .line 11
    new-array v4, v4, [I

    .line 12
    .line 13
    sget-object v5, Lxo0;->Y:[Luo0;

    .line 14
    .line 15
    array-length v6, v5

    .line 16
    const/4 v7, 0x0

    .line 17
    move v8, v7

    .line 18
    :goto_0
    if-ge v8, v6, :cond_0

    .line 19
    .line 20
    aget-object v9, v5, v8

    .line 21
    .line 22
    iget-object v9, v9, Luo0;->b:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {v0, v9}, Lxo0;->A(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    add-int/lit8 v8, v8, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    iget-boolean v6, v0, Lxo0;->i:Z

    .line 31
    .line 32
    const-string v8, "JPEGInterchangeFormatLength"

    .line 33
    .line 34
    const-string v9, "StripByteCounts"

    .line 35
    .line 36
    const-string v10, "JPEGInterchangeFormat"

    .line 37
    .line 38
    const-string v11, "StripOffsets"

    .line 39
    .line 40
    if-eqz v6, :cond_2

    .line 41
    .line 42
    iget-boolean v6, v0, Lxo0;->j:Z

    .line 43
    .line 44
    if-eqz v6, :cond_1

    .line 45
    .line 46
    invoke-virtual {v0, v11}, Lxo0;->A(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0, v9}, Lxo0;->A(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_1
    invoke-virtual {v0, v10}, Lxo0;->A(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, v8}, Lxo0;->A(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    :cond_2
    :goto_1
    move v6, v7

    .line 60
    :goto_2
    array-length v12, v2

    .line 61
    iget-object v13, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 62
    .line 63
    if-ge v6, v12, :cond_5

    .line 64
    .line 65
    aget-object v12, v13, v6

    .line 66
    .line 67
    invoke-virtual {v12}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 68
    .line 69
    .line 70
    move-result-object v12

    .line 71
    invoke-interface {v12}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 72
    .line 73
    .line 74
    move-result-object v12

    .line 75
    :cond_3
    :goto_3
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 76
    .line 77
    .line 78
    move-result v13

    .line 79
    if-eqz v13, :cond_4

    .line 80
    .line 81
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v13

    .line 85
    check-cast v13, Ljava/util/Map$Entry;

    .line 86
    .line 87
    invoke-interface {v13}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object v13

    .line 91
    if-nez v13, :cond_3

    .line 92
    .line 93
    invoke-interface {v12}, Ljava/util/Iterator;->remove()V

    .line 94
    .line 95
    .line 96
    goto :goto_3

    .line 97
    :cond_4
    add-int/lit8 v6, v6, 0x1

    .line 98
    .line 99
    goto :goto_2

    .line 100
    :cond_5
    const/4 v6, 0x1

    .line 101
    aget-object v12, v13, v6

    .line 102
    .line 103
    invoke-virtual {v12}, Ljava/util/HashMap;->isEmpty()Z

    .line 104
    .line 105
    .line 106
    move-result v12

    .line 107
    const-wide/16 v14, 0x0

    .line 108
    .line 109
    if-nez v12, :cond_6

    .line 110
    .line 111
    aget-object v12, v13, v7

    .line 112
    .line 113
    move/from16 v16, v6

    .line 114
    .line 115
    aget-object v6, v5, v16

    .line 116
    .line 117
    iget-object v6, v6, Luo0;->b:Ljava/lang/String;

    .line 118
    .line 119
    move/from16 v17, v7

    .line 120
    .line 121
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 122
    .line 123
    invoke-static {v14, v15, v7}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 124
    .line 125
    .line 126
    move-result-object v7

    .line 127
    invoke-virtual {v12, v6, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    goto :goto_4

    .line 131
    :cond_6
    move/from16 v16, v6

    .line 132
    .line 133
    move/from16 v17, v7

    .line 134
    .line 135
    :goto_4
    const/4 v6, 0x2

    .line 136
    aget-object v7, v13, v6

    .line 137
    .line 138
    invoke-virtual {v7}, Ljava/util/HashMap;->isEmpty()Z

    .line 139
    .line 140
    .line 141
    move-result v7

    .line 142
    if-nez v7, :cond_7

    .line 143
    .line 144
    aget-object v7, v13, v17

    .line 145
    .line 146
    aget-object v12, v5, v6

    .line 147
    .line 148
    iget-object v12, v12, Luo0;->b:Ljava/lang/String;

    .line 149
    .line 150
    move/from16 v18, v6

    .line 151
    .line 152
    iget-object v6, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 153
    .line 154
    invoke-static {v14, v15, v6}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 155
    .line 156
    .line 157
    move-result-object v6

    .line 158
    invoke-virtual {v7, v12, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    goto :goto_5

    .line 162
    :cond_7
    move/from16 v18, v6

    .line 163
    .line 164
    :goto_5
    const/4 v6, 0x3

    .line 165
    aget-object v7, v13, v6

    .line 166
    .line 167
    invoke-virtual {v7}, Ljava/util/HashMap;->isEmpty()Z

    .line 168
    .line 169
    .line 170
    move-result v7

    .line 171
    if-nez v7, :cond_8

    .line 172
    .line 173
    aget-object v7, v13, v16

    .line 174
    .line 175
    aget-object v12, v5, v6

    .line 176
    .line 177
    iget-object v12, v12, Luo0;->b:Ljava/lang/String;

    .line 178
    .line 179
    move/from16 v19, v6

    .line 180
    .line 181
    iget-object v6, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 182
    .line 183
    invoke-static {v14, v15, v6}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 184
    .line 185
    .line 186
    move-result-object v6

    .line 187
    invoke-virtual {v7, v12, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    goto :goto_6

    .line 191
    :cond_8
    move/from16 v19, v6

    .line 192
    .line 193
    :goto_6
    iget-boolean v6, v0, Lxo0;->i:Z

    .line 194
    .line 195
    const/4 v7, 0x4

    .line 196
    if-eqz v6, :cond_a

    .line 197
    .line 198
    iget-boolean v6, v0, Lxo0;->j:Z

    .line 199
    .line 200
    if-eqz v6, :cond_9

    .line 201
    .line 202
    aget-object v6, v13, v7

    .line 203
    .line 204
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 205
    .line 206
    move/from16 v12, v17

    .line 207
    .line 208
    invoke-static {v12, v8}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 209
    .line 210
    .line 211
    move-result-object v8

    .line 212
    invoke-virtual {v6, v11, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 213
    .line 214
    .line 215
    aget-object v6, v13, v7

    .line 216
    .line 217
    iget v8, v0, Lxo0;->m:I

    .line 218
    .line 219
    iget-object v12, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 220
    .line 221
    invoke-static {v8, v12}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 222
    .line 223
    .line 224
    move-result-object v8

    .line 225
    invoke-virtual {v6, v9, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 226
    .line 227
    .line 228
    goto :goto_7

    .line 229
    :cond_9
    aget-object v6, v13, v7

    .line 230
    .line 231
    iget-object v9, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 232
    .line 233
    invoke-static {v14, v15, v9}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 234
    .line 235
    .line 236
    move-result-object v9

    .line 237
    invoke-virtual {v6, v10, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    aget-object v6, v13, v7

    .line 241
    .line 242
    iget v9, v0, Lxo0;->m:I

    .line 243
    .line 244
    int-to-long v14, v9

    .line 245
    iget-object v9, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 246
    .line 247
    invoke-static {v14, v15, v9}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 248
    .line 249
    .line 250
    move-result-object v9

    .line 251
    invoke-virtual {v6, v8, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    :cond_a
    :goto_7
    const/4 v6, 0x0

    .line 255
    :goto_8
    array-length v8, v2

    .line 256
    sget-object v9, Lxo0;->U:[I

    .line 257
    .line 258
    if-ge v6, v8, :cond_d

    .line 259
    .line 260
    aget-object v8, v13, v6

    .line 261
    .line 262
    invoke-virtual {v8}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 263
    .line 264
    .line 265
    move-result-object v8

    .line 266
    invoke-interface {v8}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 267
    .line 268
    .line 269
    move-result-object v8

    .line 270
    const/4 v12, 0x0

    .line 271
    :cond_b
    :goto_9
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 272
    .line 273
    .line 274
    move-result v14

    .line 275
    if-eqz v14, :cond_c

    .line 276
    .line 277
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 278
    .line 279
    .line 280
    move-result-object v14

    .line 281
    check-cast v14, Ljava/util/Map$Entry;

    .line 282
    .line 283
    invoke-interface {v14}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v14

    .line 287
    check-cast v14, Lto0;

    .line 288
    .line 289
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 290
    .line 291
    .line 292
    iget v15, v14, Lto0;->a:I

    .line 293
    .line 294
    aget v15, v9, v15

    .line 295
    .line 296
    iget v14, v14, Lto0;->b:I

    .line 297
    .line 298
    mul-int/2addr v15, v14

    .line 299
    if-le v15, v7, :cond_b

    .line 300
    .line 301
    add-int/2addr v12, v15

    .line 302
    goto :goto_9

    .line 303
    :cond_c
    aget v8, v4, v6

    .line 304
    .line 305
    add-int/2addr v8, v12

    .line 306
    aput v8, v4, v6

    .line 307
    .line 308
    add-int/lit8 v6, v6, 0x1

    .line 309
    .line 310
    goto :goto_8

    .line 311
    :cond_d
    const/16 v6, 0x8

    .line 312
    .line 313
    const/4 v8, 0x0

    .line 314
    :goto_a
    array-length v12, v2

    .line 315
    if-ge v8, v12, :cond_f

    .line 316
    .line 317
    aget-object v12, v13, v8

    .line 318
    .line 319
    invoke-virtual {v12}, Ljava/util/HashMap;->isEmpty()Z

    .line 320
    .line 321
    .line 322
    move-result v12

    .line 323
    if-nez v12, :cond_e

    .line 324
    .line 325
    aput v6, v3, v8

    .line 326
    .line 327
    aget-object v12, v13, v8

    .line 328
    .line 329
    invoke-virtual {v12}, Ljava/util/HashMap;->size()I

    .line 330
    .line 331
    .line 332
    move-result v12

    .line 333
    mul-int/lit8 v12, v12, 0xc

    .line 334
    .line 335
    add-int/lit8 v12, v12, 0x6

    .line 336
    .line 337
    aget v14, v4, v8

    .line 338
    .line 339
    add-int/2addr v12, v14

    .line 340
    add-int/2addr v12, v6

    .line 341
    move v6, v12

    .line 342
    :cond_e
    add-int/lit8 v8, v8, 0x1

    .line 343
    .line 344
    goto :goto_a

    .line 345
    :cond_f
    iget-boolean v8, v0, Lxo0;->i:Z

    .line 346
    .line 347
    if-eqz v8, :cond_11

    .line 348
    .line 349
    iget-boolean v8, v0, Lxo0;->j:Z

    .line 350
    .line 351
    if-eqz v8, :cond_10

    .line 352
    .line 353
    aget-object v8, v13, v7

    .line 354
    .line 355
    iget-object v10, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 356
    .line 357
    invoke-static {v6, v10}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 358
    .line 359
    .line 360
    move-result-object v10

    .line 361
    invoke-virtual {v8, v11, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 362
    .line 363
    .line 364
    goto :goto_b

    .line 365
    :cond_10
    aget-object v8, v13, v7

    .line 366
    .line 367
    int-to-long v11, v6

    .line 368
    iget-object v14, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 369
    .line 370
    invoke-static {v11, v12, v14}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 371
    .line 372
    .line 373
    move-result-object v11

    .line 374
    invoke-virtual {v8, v10, v11}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 375
    .line 376
    .line 377
    :goto_b
    iput v6, v0, Lxo0;->l:I

    .line 378
    .line 379
    iget v8, v0, Lxo0;->m:I

    .line 380
    .line 381
    add-int/2addr v6, v8

    .line 382
    :cond_11
    iget v8, v0, Lxo0;->d:I

    .line 383
    .line 384
    if-ne v8, v7, :cond_12

    .line 385
    .line 386
    add-int/lit8 v6, v6, 0x8

    .line 387
    .line 388
    :cond_12
    sget-boolean v8, Lxo0;->v:Z

    .line 389
    .line 390
    if-eqz v8, :cond_13

    .line 391
    .line 392
    const/4 v8, 0x0

    .line 393
    :goto_c
    array-length v10, v2

    .line 394
    if-ge v8, v10, :cond_13

    .line 395
    .line 396
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 397
    .line 398
    .line 399
    move-result-object v10

    .line 400
    aget v11, v3, v8

    .line 401
    .line 402
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 403
    .line 404
    .line 405
    move-result-object v11

    .line 406
    aget-object v12, v13, v8

    .line 407
    .line 408
    invoke-virtual {v12}, Ljava/util/HashMap;->size()I

    .line 409
    .line 410
    .line 411
    move-result v12

    .line 412
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 413
    .line 414
    .line 415
    move-result-object v12

    .line 416
    aget v14, v4, v8

    .line 417
    .line 418
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 419
    .line 420
    .line 421
    move-result-object v14

    .line 422
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 423
    .line 424
    .line 425
    move-result-object v15

    .line 426
    filled-new-array {v10, v11, v12, v14, v15}, [Ljava/lang/Object;

    .line 427
    .line 428
    .line 429
    move-result-object v10

    .line 430
    const-string v11, "index: %d, offsets: %d, tag count: %d, data sizes: %d, total size: %d"

    .line 431
    .line 432
    invoke-static {v11, v10}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 433
    .line 434
    .line 435
    move-result-object v10

    .line 436
    const-string v11, "ExifInterface"

    .line 437
    .line 438
    invoke-static {v11, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 439
    .line 440
    .line 441
    add-int/lit8 v8, v8, 0x1

    .line 442
    .line 443
    goto :goto_c

    .line 444
    :cond_13
    aget-object v4, v13, v16

    .line 445
    .line 446
    invoke-virtual {v4}, Ljava/util/HashMap;->isEmpty()Z

    .line 447
    .line 448
    .line 449
    move-result v4

    .line 450
    if-nez v4, :cond_14

    .line 451
    .line 452
    const/16 v17, 0x0

    .line 453
    .line 454
    aget-object v4, v13, v17

    .line 455
    .line 456
    aget-object v8, v5, v16

    .line 457
    .line 458
    iget-object v8, v8, Luo0;->b:Ljava/lang/String;

    .line 459
    .line 460
    aget v10, v3, v16

    .line 461
    .line 462
    int-to-long v10, v10

    .line 463
    iget-object v12, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 464
    .line 465
    invoke-static {v10, v11, v12}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 466
    .line 467
    .line 468
    move-result-object v10

    .line 469
    invoke-virtual {v4, v8, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 470
    .line 471
    .line 472
    :cond_14
    aget-object v4, v13, v18

    .line 473
    .line 474
    invoke-virtual {v4}, Ljava/util/HashMap;->isEmpty()Z

    .line 475
    .line 476
    .line 477
    move-result v4

    .line 478
    if-nez v4, :cond_15

    .line 479
    .line 480
    const/16 v17, 0x0

    .line 481
    .line 482
    aget-object v4, v13, v17

    .line 483
    .line 484
    aget-object v8, v5, v18

    .line 485
    .line 486
    iget-object v8, v8, Luo0;->b:Ljava/lang/String;

    .line 487
    .line 488
    aget v10, v3, v18

    .line 489
    .line 490
    int-to-long v10, v10

    .line 491
    iget-object v12, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 492
    .line 493
    invoke-static {v10, v11, v12}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 494
    .line 495
    .line 496
    move-result-object v10

    .line 497
    invoke-virtual {v4, v8, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 498
    .line 499
    .line 500
    :cond_15
    aget-object v4, v13, v19

    .line 501
    .line 502
    invoke-virtual {v4}, Ljava/util/HashMap;->isEmpty()Z

    .line 503
    .line 504
    .line 505
    move-result v4

    .line 506
    if-nez v4, :cond_16

    .line 507
    .line 508
    aget-object v4, v13, v16

    .line 509
    .line 510
    aget-object v5, v5, v19

    .line 511
    .line 512
    iget-object v5, v5, Luo0;->b:Ljava/lang/String;

    .line 513
    .line 514
    aget v8, v3, v19

    .line 515
    .line 516
    int-to-long v10, v8

    .line 517
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 518
    .line 519
    invoke-static {v10, v11, v8}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 520
    .line 521
    .line 522
    move-result-object v8

    .line 523
    invoke-virtual {v4, v5, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 524
    .line 525
    .line 526
    :cond_16
    iget v4, v0, Lxo0;->d:I

    .line 527
    .line 528
    const/16 v5, 0xe

    .line 529
    .line 530
    if-eq v4, v7, :cond_18

    .line 531
    .line 532
    const/16 v8, 0xd

    .line 533
    .line 534
    if-eq v4, v8, :cond_17

    .line 535
    .line 536
    if-ne v4, v5, :cond_19

    .line 537
    .line 538
    sget-object v4, Lxo0;->M:[B

    .line 539
    .line 540
    invoke-virtual {v1, v4}, Lzl;->write([B)V

    .line 541
    .line 542
    .line 543
    invoke-virtual {v1, v6}, Lzl;->e(I)V

    .line 544
    .line 545
    .line 546
    goto :goto_d

    .line 547
    :cond_17
    invoke-virtual {v1, v6}, Lzl;->e(I)V

    .line 548
    .line 549
    .line 550
    const v4, 0x65584966

    .line 551
    .line 552
    .line 553
    invoke-virtual {v1, v4}, Lzl;->e(I)V

    .line 554
    .line 555
    .line 556
    goto :goto_d

    .line 557
    :cond_18
    const v4, 0xffff

    .line 558
    .line 559
    .line 560
    if-gt v6, v4, :cond_25

    .line 561
    .line 562
    invoke-virtual {v1, v6}, Lzl;->o(I)V

    .line 563
    .line 564
    .line 565
    sget-object v4, Lxo0;->e0:[B

    .line 566
    .line 567
    invoke-virtual {v1, v4}, Lzl;->write([B)V

    .line 568
    .line 569
    .line 570
    :cond_19
    :goto_d
    iget-object v4, v1, Lzl;->Y:Ljava/io/OutputStream;

    .line 571
    .line 572
    check-cast v4, Ljava/io/DataOutputStream;

    .line 573
    .line 574
    invoke-virtual {v4}, Ljava/io/DataOutputStream;->size()I

    .line 575
    .line 576
    .line 577
    move-result v4

    .line 578
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 579
    .line 580
    sget-object v10, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 581
    .line 582
    if-ne v8, v10, :cond_1a

    .line 583
    .line 584
    const/16 v8, 0x4d4d

    .line 585
    .line 586
    goto :goto_e

    .line 587
    :cond_1a
    const/16 v8, 0x4949

    .line 588
    .line 589
    :goto_e
    invoke-virtual {v1, v8}, Lzl;->h(S)V

    .line 590
    .line 591
    .line 592
    iget-object v8, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 593
    .line 594
    iput-object v8, v1, Lzl;->X:Ljava/nio/ByteOrder;

    .line 595
    .line 596
    const/16 v8, 0x2a

    .line 597
    .line 598
    invoke-virtual {v1, v8}, Lzl;->o(I)V

    .line 599
    .line 600
    .line 601
    const-wide/16 v10, 0x8

    .line 602
    .line 603
    invoke-virtual {v1, v10, v11}, Lzl;->j(J)V

    .line 604
    .line 605
    .line 606
    const/4 v12, 0x0

    .line 607
    :goto_f
    array-length v8, v2

    .line 608
    if-ge v12, v8, :cond_22

    .line 609
    .line 610
    aget-object v8, v13, v12

    .line 611
    .line 612
    invoke-virtual {v8}, Ljava/util/HashMap;->isEmpty()Z

    .line 613
    .line 614
    .line 615
    move-result v8

    .line 616
    if-nez v8, :cond_21

    .line 617
    .line 618
    aget-object v8, v13, v12

    .line 619
    .line 620
    invoke-virtual {v8}, Ljava/util/HashMap;->size()I

    .line 621
    .line 622
    .line 623
    move-result v8

    .line 624
    invoke-virtual {v1, v8}, Lzl;->o(I)V

    .line 625
    .line 626
    .line 627
    aget v8, v3, v12

    .line 628
    .line 629
    add-int/lit8 v8, v8, 0x2

    .line 630
    .line 631
    aget-object v10, v13, v12

    .line 632
    .line 633
    invoke-virtual {v10}, Ljava/util/HashMap;->size()I

    .line 634
    .line 635
    .line 636
    move-result v10

    .line 637
    mul-int/lit8 v10, v10, 0xc

    .line 638
    .line 639
    add-int/2addr v10, v8

    .line 640
    add-int/2addr v10, v7

    .line 641
    aget-object v8, v13, v12

    .line 642
    .line 643
    invoke-virtual {v8}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 644
    .line 645
    .line 646
    move-result-object v8

    .line 647
    invoke-interface {v8}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 648
    .line 649
    .line 650
    move-result-object v8

    .line 651
    :goto_10
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 652
    .line 653
    .line 654
    move-result v11

    .line 655
    if-eqz v11, :cond_1d

    .line 656
    .line 657
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 658
    .line 659
    .line 660
    move-result-object v11

    .line 661
    check-cast v11, Ljava/util/Map$Entry;

    .line 662
    .line 663
    sget-object v14, Lxo0;->a0:[Ljava/util/HashMap;

    .line 664
    .line 665
    aget-object v14, v14, v12

    .line 666
    .line 667
    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 668
    .line 669
    .line 670
    move-result-object v15

    .line 671
    invoke-virtual {v14, v15}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 672
    .line 673
    .line 674
    move-result-object v14

    .line 675
    check-cast v14, Luo0;

    .line 676
    .line 677
    iget-char v14, v14, Luo0;->a:C

    .line 678
    .line 679
    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 680
    .line 681
    .line 682
    move-result-object v11

    .line 683
    check-cast v11, Lto0;

    .line 684
    .line 685
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 686
    .line 687
    .line 688
    iget v15, v11, Lto0;->b:I

    .line 689
    .line 690
    iget v5, v11, Lto0;->a:I

    .line 691
    .line 692
    aget v20, v9, v5

    .line 693
    .line 694
    mul-int v7, v20, v15

    .line 695
    .line 696
    invoke-virtual {v1, v14}, Lzl;->o(I)V

    .line 697
    .line 698
    .line 699
    invoke-virtual {v1, v5}, Lzl;->o(I)V

    .line 700
    .line 701
    .line 702
    invoke-virtual {v1, v15}, Lzl;->e(I)V

    .line 703
    .line 704
    .line 705
    const/4 v5, 0x4

    .line 706
    if-le v7, v5, :cond_1b

    .line 707
    .line 708
    int-to-long v14, v10

    .line 709
    invoke-virtual {v1, v14, v15}, Lzl;->j(J)V

    .line 710
    .line 711
    .line 712
    add-int/2addr v10, v7

    .line 713
    goto :goto_12

    .line 714
    :cond_1b
    iget-object v11, v11, Lto0;->d:[B

    .line 715
    .line 716
    invoke-virtual {v1, v11}, Lzl;->write([B)V

    .line 717
    .line 718
    .line 719
    if-ge v7, v5, :cond_1c

    .line 720
    .line 721
    :goto_11
    if-ge v7, v5, :cond_1c

    .line 722
    .line 723
    const/4 v11, 0x0

    .line 724
    invoke-virtual {v1, v11}, Lzl;->d(I)V

    .line 725
    .line 726
    .line 727
    add-int/lit8 v7, v7, 0x1

    .line 728
    .line 729
    goto :goto_11

    .line 730
    :cond_1c
    :goto_12
    move v7, v5

    .line 731
    goto :goto_10

    .line 732
    :cond_1d
    move v5, v7

    .line 733
    if-nez v12, :cond_1e

    .line 734
    .line 735
    aget-object v7, v13, v5

    .line 736
    .line 737
    invoke-virtual {v7}, Ljava/util/HashMap;->isEmpty()Z

    .line 738
    .line 739
    .line 740
    move-result v7

    .line 741
    if-nez v7, :cond_1e

    .line 742
    .line 743
    aget v7, v3, v5

    .line 744
    .line 745
    int-to-long v7, v7

    .line 746
    invoke-virtual {v1, v7, v8}, Lzl;->j(J)V

    .line 747
    .line 748
    .line 749
    goto :goto_13

    .line 750
    :cond_1e
    const-wide/16 v7, 0x0

    .line 751
    .line 752
    invoke-virtual {v1, v7, v8}, Lzl;->j(J)V

    .line 753
    .line 754
    .line 755
    :goto_13
    aget-object v5, v13, v12

    .line 756
    .line 757
    invoke-virtual {v5}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 758
    .line 759
    .line 760
    move-result-object v5

    .line 761
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 762
    .line 763
    .line 764
    move-result-object v5

    .line 765
    :cond_1f
    :goto_14
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 766
    .line 767
    .line 768
    move-result v10

    .line 769
    if-eqz v10, :cond_20

    .line 770
    .line 771
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 772
    .line 773
    .line 774
    move-result-object v10

    .line 775
    check-cast v10, Ljava/util/Map$Entry;

    .line 776
    .line 777
    invoke-interface {v10}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 778
    .line 779
    .line 780
    move-result-object v10

    .line 781
    check-cast v10, Lto0;

    .line 782
    .line 783
    iget-object v10, v10, Lto0;->d:[B

    .line 784
    .line 785
    array-length v11, v10

    .line 786
    const/4 v14, 0x4

    .line 787
    if-le v11, v14, :cond_1f

    .line 788
    .line 789
    array-length v11, v10

    .line 790
    const/4 v15, 0x0

    .line 791
    invoke-virtual {v1, v10, v15, v11}, Lzl;->write([BII)V

    .line 792
    .line 793
    .line 794
    goto :goto_14

    .line 795
    :cond_20
    const/4 v14, 0x4

    .line 796
    goto :goto_15

    .line 797
    :cond_21
    move v14, v7

    .line 798
    :goto_15
    add-int/lit8 v12, v12, 0x1

    .line 799
    .line 800
    move v7, v14

    .line 801
    goto/16 :goto_f

    .line 802
    .line 803
    :cond_22
    iget-boolean v2, v0, Lxo0;->i:Z

    .line 804
    .line 805
    if-eqz v2, :cond_23

    .line 806
    .line 807
    invoke-virtual {v0}, Lxo0;->o()[B

    .line 808
    .line 809
    .line 810
    move-result-object v2

    .line 811
    invoke-virtual {v1, v2}, Lzl;->write([B)V

    .line 812
    .line 813
    .line 814
    :cond_23
    iget v0, v0, Lxo0;->d:I

    .line 815
    .line 816
    const/16 v2, 0xe

    .line 817
    .line 818
    if-ne v0, v2, :cond_24

    .line 819
    .line 820
    rem-int/lit8 v6, v6, 0x2

    .line 821
    .line 822
    move/from16 v0, v16

    .line 823
    .line 824
    if-ne v6, v0, :cond_24

    .line 825
    .line 826
    const/4 v15, 0x0

    .line 827
    invoke-virtual {v1, v15}, Lzl;->d(I)V

    .line 828
    .line 829
    .line 830
    :cond_24
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 831
    .line 832
    iput-object v0, v1, Lzl;->X:Ljava/nio/ByteOrder;

    .line 833
    .line 834
    return v4

    .line 835
    :cond_25
    const/4 v15, 0x0

    .line 836
    const-string v0, "Size of exif data ("

    .line 837
    .line 838
    const-string v1, " bytes) exceeds the max size of a JPEG APP1 segment (65536 bytes)"

    .line 839
    .line 840
    invoke-static {v0, v6, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 841
    .line 842
    .line 843
    move-result-object v0

    .line 844
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 845
    .line 846
    .line 847
    return v15
.end method

.method public final M(Lzl;)V
    .locals 3

    .line 1
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lzl;

    .line 7
    .line 8
    sget-object v2, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 9
    .line 10
    invoke-direct {v1, v0, v2}, Lzl;-><init>(Ljava/io/OutputStream;Ljava/nio/ByteOrder;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, v1}, Lxo0;->L(Lzl;)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    iget-object v2, p1, Lzl;->Y:Ljava/io/OutputStream;

    .line 18
    .line 19
    check-cast v2, Ljava/io/DataOutputStream;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/io/DataOutputStream;->size()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    add-int/2addr v2, v1

    .line 26
    iput v2, p0, Lxo0;->p:I

    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p1, p0}, Lzl;->write([B)V

    .line 33
    .line 34
    .line 35
    new-instance v0, Ljava/util/zip/CRC32;

    .line 36
    .line 37
    invoke-direct {v0}, Ljava/util/zip/CRC32;-><init>()V

    .line 38
    .line 39
    .line 40
    array-length v1, p0

    .line 41
    const/4 v2, 0x4

    .line 42
    sub-int/2addr v1, v2

    .line 43
    invoke-virtual {v0, p0, v2, v1}, Ljava/util/zip/CRC32;->update([BII)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0}, Ljava/util/zip/CRC32;->getValue()J

    .line 47
    .line 48
    .line 49
    move-result-wide v0

    .line 50
    long-to-int p0, v0

    .line 51
    invoke-virtual {p1, p0}, Lzl;->e(I)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method public final N(Lzl;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lxo0;->t:Lto0;

    .line 2
    .line 3
    iget-object v0, v0, Lto0;->d:[B

    .line 4
    .line 5
    array-length v0, v0

    .line 6
    add-int/lit8 v0, v0, 0x16

    .line 7
    .line 8
    invoke-virtual {p1, v0}, Lzl;->e(I)V

    .line 9
    .line 10
    .line 11
    new-instance v0, Ljava/util/zip/CRC32;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/zip/CRC32;-><init>()V

    .line 14
    .line 15
    .line 16
    const v1, 0x69545874

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1, v1}, Lzl;->e(I)V

    .line 20
    .line 21
    .line 22
    const/16 v2, 0x69

    .line 23
    .line 24
    invoke-virtual {v0, v2}, Ljava/util/zip/CRC32;->update(I)V

    .line 25
    .line 26
    .line 27
    const/16 v2, 0x6954

    .line 28
    .line 29
    invoke-virtual {v0, v2}, Ljava/util/zip/CRC32;->update(I)V

    .line 30
    .line 31
    .line 32
    const v2, 0x695458

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v2}, Ljava/util/zip/CRC32;->update(I)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, v1}, Ljava/util/zip/CRC32;->update(I)V

    .line 39
    .line 40
    .line 41
    sget-object v1, Lxo0;->J:[B

    .line 42
    .line 43
    invoke-virtual {p1, v1}, Lzl;->write([B)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0, v1}, Ljava/util/zip/CRC32;->update([B)V

    .line 47
    .line 48
    .line 49
    iget-object v1, p0, Lxo0;->t:Lto0;

    .line 50
    .line 51
    iget-object v1, v1, Lto0;->d:[B

    .line 52
    .line 53
    invoke-virtual {p1, v1}, Lzl;->write([B)V

    .line 54
    .line 55
    .line 56
    iget-object v1, p0, Lxo0;->t:Lto0;

    .line 57
    .line 58
    iget-object v1, v1, Lto0;->d:[B

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/util/zip/CRC32;->update([B)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0}, Ljava/util/zip/CRC32;->getValue()J

    .line 64
    .line 65
    .line 66
    move-result-wide v0

    .line 67
    long-to-int v0, v0

    .line 68
    invoke-virtual {p1, v0}, Lzl;->e(I)V

    .line 69
    .line 70
    .line 71
    const/4 p1, 0x1

    .line 72
    iput-boolean p1, p0, Lxo0;->u:Z

    .line 73
    .line 74
    return-void
.end method

.method public final a()V
    .locals 7

    .line 1
    const-string v0, "DateTimeOriginal"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    iget-object v2, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    const-string v3, "DateTime"

    .line 13
    .line 14
    invoke-virtual {p0, v3}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    if-nez v4, :cond_0

    .line 19
    .line 20
    aget-object v4, v2, v1

    .line 21
    .line 22
    invoke-static {v0}, Lto0;->b(Ljava/lang/String;)Lto0;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v4, v3, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    :cond_0
    const-string v0, "ImageWidth"

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    const-wide/16 v4, 0x0

    .line 36
    .line 37
    if-nez v3, :cond_1

    .line 38
    .line 39
    aget-object v3, v2, v1

    .line 40
    .line 41
    iget-object v6, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 42
    .line 43
    invoke-static {v4, v5, v6}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 44
    .line 45
    .line 46
    move-result-object v6

    .line 47
    invoke-virtual {v3, v0, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    :cond_1
    const-string v0, "ImageLength"

    .line 51
    .line 52
    invoke-virtual {p0, v0}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    if-nez v3, :cond_2

    .line 57
    .line 58
    aget-object v3, v2, v1

    .line 59
    .line 60
    iget-object v6, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 61
    .line 62
    invoke-static {v4, v5, v6}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 63
    .line 64
    .line 65
    move-result-object v6

    .line 66
    invoke-virtual {v3, v0, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    :cond_2
    const-string v0, "Orientation"

    .line 70
    .line 71
    invoke-virtual {p0, v0}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    if-nez v3, :cond_3

    .line 76
    .line 77
    aget-object v1, v2, v1

    .line 78
    .line 79
    iget-object v3, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 80
    .line 81
    invoke-static {v4, v5, v3}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    invoke-virtual {v1, v0, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    :cond_3
    const-string v0, "LightSource"

    .line 89
    .line 90
    invoke-virtual {p0, v0}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    if-nez v1, :cond_4

    .line 95
    .line 96
    const/4 v1, 0x1

    .line 97
    aget-object v1, v2, v1

    .line 98
    .line 99
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 100
    .line 101
    invoke-static {v4, v5, p0}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-virtual {v1, v0, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    :cond_4
    return-void
.end method

.method public final c(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_5

    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lxo0;->e(Ljava/lang/String;)Lto0;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    if-eqz v1, :cond_3

    .line 9
    .line 10
    iget v2, v1, Lto0;->a:I

    .line 11
    .line 12
    const-string v3, "GPSTimeStamp"

    .line 13
    .line 14
    invoke-virtual {p1, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    if-eqz v3, :cond_2

    .line 19
    .line 20
    const/4 p1, 0x5

    .line 21
    const-string v3, "ExifInterface"

    .line 22
    .line 23
    if-eq v2, p1, :cond_0

    .line 24
    .line 25
    const/16 p1, 0xa

    .line 26
    .line 27
    if-eq v2, p1, :cond_0

    .line 28
    .line 29
    new-instance p0, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string p1, "GPS Timestamp format is not rational. format="

    .line 32
    .line 33
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 44
    .line 45
    .line 46
    return-object v0

    .line 47
    :cond_0
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 48
    .line 49
    invoke-virtual {v1, p0}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    check-cast p0, [Lvo0;

    .line 54
    .line 55
    if-eqz p0, :cond_1

    .line 56
    .line 57
    array-length p1, p0

    .line 58
    const/4 v1, 0x3

    .line 59
    if-ne p1, v1, :cond_1

    .line 60
    .line 61
    const/4 p1, 0x0

    .line 62
    aget-object p1, p0, p1

    .line 63
    .line 64
    iget-wide v0, p1, Lvo0;->a:J

    .line 65
    .line 66
    long-to-float v0, v0

    .line 67
    iget-wide v1, p1, Lvo0;->b:J

    .line 68
    .line 69
    long-to-float p1, v1

    .line 70
    div-float/2addr v0, p1

    .line 71
    float-to-int p1, v0

    .line 72
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    const/4 v0, 0x1

    .line 77
    aget-object v0, p0, v0

    .line 78
    .line 79
    iget-wide v1, v0, Lvo0;->a:J

    .line 80
    .line 81
    long-to-float v1, v1

    .line 82
    iget-wide v2, v0, Lvo0;->b:J

    .line 83
    .line 84
    long-to-float v0, v2

    .line 85
    div-float/2addr v1, v0

    .line 86
    float-to-int v0, v1

    .line 87
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    const/4 v1, 0x2

    .line 92
    aget-object p0, p0, v1

    .line 93
    .line 94
    iget-wide v1, p0, Lvo0;->a:J

    .line 95
    .line 96
    long-to-float v1, v1

    .line 97
    iget-wide v2, p0, Lvo0;->b:J

    .line 98
    .line 99
    long-to-float p0, v2

    .line 100
    div-float/2addr v1, p0

    .line 101
    float-to-int p0, v1

    .line 102
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    filled-new-array {p1, v0, p0}, [Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    const-string p1, "%02d:%02d:%02d"

    .line 111
    .line 112
    invoke-static {p1, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    return-object p0

    .line 117
    :cond_1
    new-instance p1, Ljava/lang/StringBuilder;

    .line 118
    .line 119
    const-string v1, "Invalid GPS Timestamp array. array="

    .line 120
    .line 121
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    invoke-static {p0}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 136
    .line 137
    .line 138
    return-object v0

    .line 139
    :cond_2
    sget-object v2, Lxo0;->b0:Ljava/util/Set;

    .line 140
    .line 141
    invoke-interface {v2, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    if-eqz p1, :cond_4

    .line 146
    .line 147
    :try_start_0
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 148
    .line 149
    invoke-virtual {v1, p0}, Lto0;->h(Ljava/nio/ByteOrder;)D

    .line 150
    .line 151
    .line 152
    move-result-wide p0

    .line 153
    invoke-static {p0, p1}, Ljava/lang/Double;->toString(D)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 157
    return-object p0

    .line 158
    :catch_0
    :cond_3
    return-object v0

    .line 159
    :cond_4
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 160
    .line 161
    invoke-virtual {v1, p0}, Lto0;->j(Ljava/nio/ByteOrder;)Ljava/lang/String;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    return-object p0

    .line 166
    :cond_5
    const-string p0, "tag shouldn\'t be null"

    .line 167
    .line 168
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    return-object v0
.end method

.method public final d(ILjava/lang/String;)I
    .locals 0

    .line 1
    invoke-virtual {p0, p2}, Lxo0;->e(Ljava/lang/String;)Lto0;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    if-eqz p2, :cond_0

    .line 6
    .line 7
    :try_start_0
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 8
    .line 9
    invoke-virtual {p2, p0}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 10
    .line 11
    .line 12
    move-result p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    return p0

    .line 14
    :catch_0
    :cond_0
    return p1
.end method

.method public final e(Ljava/lang/String;)Lto0;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_7

    .line 3
    .line 4
    const-string v1, "ISOSpeedRatings"

    .line 5
    .line 6
    invoke-virtual {v1, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-eqz v1, :cond_1

    .line 11
    .line 12
    sget-boolean p1, Lxo0;->v:Z

    .line 13
    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    const-string p1, "ExifInterface"

    .line 17
    .line 18
    const-string v1, "getExifAttribute: Replacing TAG_ISO_SPEED_RATINGS with TAG_PHOTOGRAPHIC_SENSITIVITY."

    .line 19
    .line 20
    invoke-static {p1, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    :cond_0
    const-string p1, "PhotographicSensitivity"

    .line 24
    .line 25
    :cond_1
    const-string v1, "Xmp"

    .line 26
    .line 27
    invoke-virtual {v1, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_3

    .line 32
    .line 33
    iget v2, p0, Lxo0;->d:I

    .line 34
    .line 35
    const/4 v3, 0x4

    .line 36
    if-eq v2, v3, :cond_3

    .line 37
    .line 38
    const/16 v3, 0x9

    .line 39
    .line 40
    if-eq v2, v3, :cond_2

    .line 41
    .line 42
    const/16 v3, 0xf

    .line 43
    .line 44
    if-eq v2, v3, :cond_2

    .line 45
    .line 46
    const/16 v3, 0xc

    .line 47
    .line 48
    if-eq v2, v3, :cond_2

    .line 49
    .line 50
    const/16 v3, 0xd

    .line 51
    .line 52
    if-ne v2, v3, :cond_3

    .line 53
    .line 54
    :cond_2
    iget-object v2, p0, Lxo0;->t:Lto0;

    .line 55
    .line 56
    if-eqz v2, :cond_3

    .line 57
    .line 58
    return-object v2

    .line 59
    :cond_3
    const/4 v2, 0x0

    .line 60
    :goto_0
    sget-object v3, Lxo0;->X:[[Luo0;

    .line 61
    .line 62
    array-length v3, v3

    .line 63
    if-ge v2, v3, :cond_5

    .line 64
    .line 65
    iget-object v3, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 66
    .line 67
    aget-object v3, v3, v2

    .line 68
    .line 69
    invoke-virtual {v3, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v3

    .line 73
    check-cast v3, Lto0;

    .line 74
    .line 75
    if-eqz v3, :cond_4

    .line 76
    .line 77
    return-object v3

    .line 78
    :cond_4
    add-int/lit8 v2, v2, 0x1

    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_5
    invoke-virtual {v1, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result p1

    .line 85
    if-eqz p1, :cond_6

    .line 86
    .line 87
    iget-object p0, p0, Lxo0;->t:Lto0;

    .line 88
    .line 89
    if-eqz p0, :cond_6

    .line 90
    .line 91
    return-object p0

    .line 92
    :cond_6
    return-object v0

    .line 93
    :cond_7
    const-string p0, "tag shouldn\'t be null"

    .line 94
    .line 95
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    return-object v0
.end method

.method public final f(Lwo0;I)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    const-string v2, "yes"

    .line 6
    .line 7
    const-string v3, "Heif meta: "

    .line 8
    .line 9
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 10
    .line 11
    const/16 v5, 0x1c

    .line 12
    .line 13
    if-lt v4, v5, :cond_e

    .line 14
    .line 15
    const/16 v5, 0xf

    .line 16
    .line 17
    const/16 v6, 0x1f

    .line 18
    .line 19
    move/from16 v7, p2

    .line 20
    .line 21
    if-ne v7, v5, :cond_0

    .line 22
    .line 23
    if-ge v4, v6, :cond_0

    .line 24
    .line 25
    const-string v0, "Reading EXIF from AVIF files is supported from SDK 31 and above"

    .line 26
    .line 27
    invoke-static {v0}, Lyt2;->e(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    new-instance v4, Landroid/media/MediaMetadataRetriever;

    .line 32
    .line 33
    invoke-direct {v4}, Landroid/media/MediaMetadataRetriever;-><init>()V

    .line 34
    .line 35
    .line 36
    :try_start_0
    new-instance v5, Lro0;

    .line 37
    .line 38
    invoke-direct {v5, v1}, Lro0;-><init>(Lwo0;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v4, v5}, Landroid/media/MediaMetadataRetriever;->setDataSource(Landroid/media/MediaDataSource;)V

    .line 42
    .line 43
    .line 44
    const/16 v5, 0x21

    .line 45
    .line 46
    invoke-virtual {v4, v5}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    const/16 v7, 0x22

    .line 51
    .line 52
    invoke-virtual {v4, v7}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v7

    .line 56
    const/16 v8, 0x1a

    .line 57
    .line 58
    invoke-virtual {v4, v8}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    const/16 v9, 0x11

    .line 63
    .line 64
    invoke-virtual {v4, v9}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    invoke-virtual {v2, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v8

    .line 72
    if-eqz v8, :cond_1

    .line 73
    .line 74
    const/16 v2, 0x1d

    .line 75
    .line 76
    invoke-virtual {v4, v2}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v2

    .line 80
    const/16 v8, 0x1e

    .line 81
    .line 82
    invoke-virtual {v4, v8}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v8

    .line 86
    invoke-virtual {v4, v6}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v6

    .line 90
    goto :goto_0

    .line 91
    :cond_1
    invoke-virtual {v2, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    if-eqz v2, :cond_2

    .line 96
    .line 97
    const/16 v2, 0x12

    .line 98
    .line 99
    invoke-virtual {v4, v2}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    const/16 v6, 0x13

    .line 104
    .line 105
    invoke-virtual {v4, v6}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v8

    .line 109
    const/16 v6, 0x18

    .line 110
    .line 111
    invoke-virtual {v4, v6}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v6
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_1
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 115
    goto :goto_0

    .line 116
    :cond_2
    const/4 v2, 0x0

    .line 117
    move-object v6, v2

    .line 118
    move-object v8, v6

    .line 119
    :goto_0
    iget-object v9, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 120
    .line 121
    const/4 v10, 0x0

    .line 122
    if-eqz v2, :cond_3

    .line 123
    .line 124
    :try_start_1
    aget-object v11, v9, v10

    .line 125
    .line 126
    const-string v12, "ImageWidth"

    .line 127
    .line 128
    invoke-static {v2}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 129
    .line 130
    .line 131
    move-result v13

    .line 132
    iget-object v14, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 133
    .line 134
    invoke-static {v13, v14}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 135
    .line 136
    .line 137
    move-result-object v13

    .line 138
    invoke-virtual {v11, v12, v13}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    :cond_3
    if-eqz v8, :cond_4

    .line 142
    .line 143
    aget-object v11, v9, v10

    .line 144
    .line 145
    const-string v12, "ImageLength"

    .line 146
    .line 147
    invoke-static {v8}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 148
    .line 149
    .line 150
    move-result v13

    .line 151
    iget-object v14, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 152
    .line 153
    invoke-static {v13, v14}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 154
    .line 155
    .line 156
    move-result-object v13

    .line 157
    invoke-virtual {v11, v12, v13}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    :cond_4
    const/4 v11, 0x1

    .line 161
    const/4 v12, 0x6

    .line 162
    if-eqz v6, :cond_8

    .line 163
    .line 164
    invoke-static {v6}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 165
    .line 166
    .line 167
    move-result v13

    .line 168
    const/16 v14, 0x5a

    .line 169
    .line 170
    if-eq v13, v14, :cond_7

    .line 171
    .line 172
    const/16 v14, 0xb4

    .line 173
    .line 174
    if-eq v13, v14, :cond_6

    .line 175
    .line 176
    const/16 v14, 0x10e

    .line 177
    .line 178
    if-eq v13, v14, :cond_5

    .line 179
    .line 180
    move v13, v11

    .line 181
    goto :goto_1

    .line 182
    :cond_5
    const/16 v13, 0x8

    .line 183
    .line 184
    goto :goto_1

    .line 185
    :cond_6
    const/4 v13, 0x3

    .line 186
    goto :goto_1

    .line 187
    :cond_7
    move v13, v12

    .line 188
    :goto_1
    aget-object v9, v9, v10

    .line 189
    .line 190
    const-string v14, "Orientation"

    .line 191
    .line 192
    iget-object v15, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 193
    .line 194
    invoke-static {v13, v15}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 195
    .line 196
    .line 197
    move-result-object v13

    .line 198
    invoke-virtual {v9, v14, v13}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 199
    .line 200
    .line 201
    :cond_8
    if-eqz v5, :cond_b

    .line 202
    .line 203
    if-eqz v7, :cond_b

    .line 204
    .line 205
    invoke-static {v5}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 206
    .line 207
    .line 208
    move-result v5

    .line 209
    invoke-static {v7}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 210
    .line 211
    .line 212
    move-result v7

    .line 213
    if-le v7, v12, :cond_a

    .line 214
    .line 215
    int-to-long v13, v5

    .line 216
    invoke-virtual {v1, v13, v14}, Lwo0;->e(J)V

    .line 217
    .line 218
    .line 219
    new-array v9, v12, [B

    .line 220
    .line 221
    invoke-virtual {v1, v9}, Lso0;->readFully([B)V

    .line 222
    .line 223
    .line 224
    add-int/2addr v5, v12

    .line 225
    add-int/lit8 v7, v7, -0x6

    .line 226
    .line 227
    sget-object v12, Lxo0;->e0:[B

    .line 228
    .line 229
    invoke-static {v9, v12}, Ljava/util/Arrays;->equals([B[B)Z

    .line 230
    .line 231
    .line 232
    move-result v9

    .line 233
    if-eqz v9, :cond_9

    .line 234
    .line 235
    new-array v7, v7, [B

    .line 236
    .line 237
    invoke-virtual {v1, v7}, Lso0;->readFully([B)V

    .line 238
    .line 239
    .line 240
    iput v5, v0, Lxo0;->p:I

    .line 241
    .line 242
    invoke-virtual {v0, v10, v7}, Lxo0;->y(I[B)V

    .line 243
    .line 244
    .line 245
    goto :goto_2

    .line 246
    :cond_9
    new-instance v0, Ljava/io/IOException;

    .line 247
    .line 248
    const-string v1, "Invalid identifier"

    .line 249
    .line 250
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 251
    .line 252
    .line 253
    throw v0

    .line 254
    :cond_a
    new-instance v0, Ljava/io/IOException;

    .line 255
    .line 256
    const-string v1, "Invalid exif length"

    .line 257
    .line 258
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 259
    .line 260
    .line 261
    throw v0

    .line 262
    :cond_b
    :goto_2
    const/16 v5, 0x29

    .line 263
    .line 264
    invoke-virtual {v4, v5}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v5

    .line 268
    const/16 v7, 0x2a

    .line 269
    .line 270
    invoke-virtual {v4, v7}, Landroid/media/MediaMetadataRetriever;->extractMetadata(I)Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object v7

    .line 274
    if-eqz v5, :cond_c

    .line 275
    .line 276
    if-eqz v7, :cond_c

    .line 277
    .line 278
    invoke-static {v5}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 279
    .line 280
    .line 281
    move-result v5

    .line 282
    invoke-static {v7}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 283
    .line 284
    .line 285
    move-result v7

    .line 286
    int-to-long v13, v5

    .line 287
    invoke-virtual {v1, v13, v14}, Lwo0;->e(J)V

    .line 288
    .line 289
    .line 290
    new-array v15, v7, [B

    .line 291
    .line 292
    invoke-virtual {v1, v15}, Lso0;->readFully([B)V

    .line 293
    .line 294
    .line 295
    new-instance v12, Lto0;

    .line 296
    .line 297
    const/16 v16, 0x1

    .line 298
    .line 299
    move/from16 v17, v7

    .line 300
    .line 301
    invoke-direct/range {v12 .. v17}, Lto0;-><init>(J[BII)V

    .line 302
    .line 303
    .line 304
    iput-object v12, v0, Lxo0;->t:Lto0;

    .line 305
    .line 306
    iput-boolean v11, v0, Lxo0;->u:Z

    .line 307
    .line 308
    :cond_c
    sget-boolean v0, Lxo0;->v:Z

    .line 309
    .line 310
    if-eqz v0, :cond_d

    .line 311
    .line 312
    const-string v0, "ExifInterface"

    .line 313
    .line 314
    new-instance v1, Ljava/lang/StringBuilder;

    .line 315
    .line 316
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 320
    .line 321
    .line 322
    const-string v2, "x"

    .line 323
    .line 324
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 325
    .line 326
    .line 327
    invoke-virtual {v1, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 328
    .line 329
    .line 330
    const-string v2, ", rotation "

    .line 331
    .line 332
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 333
    .line 334
    .line 335
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 336
    .line 337
    .line 338
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v1

    .line 342
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 343
    .line 344
    .line 345
    :cond_d
    :try_start_2
    invoke-virtual {v4}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0

    .line 346
    .line 347
    .line 348
    :catch_0
    return-void

    .line 349
    :catch_1
    move-exception v0

    .line 350
    :try_start_3
    new-instance v1, Ljava/lang/UnsupportedOperationException;

    .line 351
    .line 352
    const-string v2, "Failed to read EXIF from HEIF file. Given stream is either malformed or unsupported."

    .line 353
    .line 354
    invoke-direct {v1, v2, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 355
    .line 356
    .line 357
    throw v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 358
    :catchall_0
    move-exception v0

    .line 359
    :try_start_4
    invoke-virtual {v4}, Landroid/media/MediaMetadataRetriever;->release()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_2

    .line 360
    .line 361
    .line 362
    :catch_2
    throw v0

    .line 363
    :cond_e
    const-string v0, "Reading EXIF from HEIC files is supported from SDK 28 and above"

    .line 364
    .line 365
    invoke-static {v0}, Lyt2;->e(Ljava/lang/String;)V

    .line 366
    .line 367
    .line 368
    return-void
.end method

.method public final g(Lso0;II)V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    const-string v3, "ExifInterface"

    .line 8
    .line 9
    sget-boolean v4, Lxo0;->v:Z

    .line 10
    .line 11
    if-eqz v4, :cond_0

    .line 12
    .line 13
    new-instance v5, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v6, "getJpegAttributes starting with: "

    .line 16
    .line 17
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    invoke-static {v3, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    :cond_0
    sget-object v5, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 31
    .line 32
    iput-object v5, v1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 33
    .line 34
    invoke-virtual {v1}, Lso0;->readByte()B

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    const-string v6, "Invalid marker: "

    .line 39
    .line 40
    const/4 v7, -0x1

    .line 41
    if-ne v5, v7, :cond_10

    .line 42
    .line 43
    invoke-virtual {v1}, Lso0;->readByte()B

    .line 44
    .line 45
    .line 46
    move-result v8

    .line 47
    const/16 v9, -0x28

    .line 48
    .line 49
    if-ne v8, v9, :cond_f

    .line 50
    .line 51
    const/4 v5, 0x2

    .line 52
    :goto_0
    invoke-virtual {v1}, Lso0;->readByte()B

    .line 53
    .line 54
    .line 55
    move-result v6

    .line 56
    if-ne v6, v7, :cond_e

    .line 57
    .line 58
    :goto_1
    add-int/lit8 v6, v5, 0x1

    .line 59
    .line 60
    invoke-virtual {v1}, Lso0;->readByte()B

    .line 61
    .line 62
    .line 63
    move-result v8

    .line 64
    if-eq v8, v7, :cond_d

    .line 65
    .line 66
    if-eqz v4, :cond_1

    .line 67
    .line 68
    new-instance v6, Ljava/lang/StringBuilder;

    .line 69
    .line 70
    const-string v9, "Found JPEG segment indicator: "

    .line 71
    .line 72
    invoke-direct {v6, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    and-int/lit16 v9, v8, 0xff

    .line 76
    .line 77
    invoke-static {v9}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v9

    .line 81
    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v6

    .line 88
    invoke-static {v3, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 89
    .line 90
    .line 91
    :cond_1
    const/16 v6, -0x27

    .line 92
    .line 93
    if-eq v8, v6, :cond_c

    .line 94
    .line 95
    const/16 v6, -0x26

    .line 96
    .line 97
    if-eq v8, v6, :cond_c

    .line 98
    .line 99
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 100
    .line 101
    .line 102
    move-result v6

    .line 103
    add-int/lit8 v9, v6, -0x2

    .line 104
    .line 105
    add-int/lit8 v5, v5, 0x4

    .line 106
    .line 107
    if-eqz v4, :cond_2

    .line 108
    .line 109
    new-instance v10, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    const-string v11, "JPEG segment: "

    .line 112
    .line 113
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    and-int/lit16 v11, v8, 0xff

    .line 117
    .line 118
    invoke-static {v11}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v11

    .line 122
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string v11, " (length: "

    .line 126
    .line 127
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v10, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string v11, ")"

    .line 134
    .line 135
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v10

    .line 142
    invoke-static {v3, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 143
    .line 144
    .line 145
    :cond_2
    const-string v10, "Invalid length"

    .line 146
    .line 147
    if-ltz v9, :cond_b

    .line 148
    .line 149
    const/16 v11, -0x1f

    .line 150
    .line 151
    const/4 v12, 0x0

    .line 152
    const/4 v13, 0x1

    .line 153
    if-eq v8, v11, :cond_7

    .line 154
    .line 155
    const/4 v11, -0x2

    .line 156
    iget-object v14, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 157
    .line 158
    if-eq v8, v11, :cond_5

    .line 159
    .line 160
    packed-switch v8, :pswitch_data_0

    .line 161
    .line 162
    .line 163
    packed-switch v8, :pswitch_data_1

    .line 164
    .line 165
    .line 166
    packed-switch v8, :pswitch_data_2

    .line 167
    .line 168
    .line 169
    packed-switch v8, :pswitch_data_3

    .line 170
    .line 171
    .line 172
    goto/16 :goto_5

    .line 173
    .line 174
    :pswitch_0
    invoke-virtual {v1, v13}, Lso0;->d(I)V

    .line 175
    .line 176
    .line 177
    aget-object v8, v14, v2

    .line 178
    .line 179
    const/4 v9, 0x4

    .line 180
    if-eq v2, v9, :cond_3

    .line 181
    .line 182
    const-string v11, "ImageLength"

    .line 183
    .line 184
    goto :goto_2

    .line 185
    :cond_3
    const-string v11, "ThumbnailImageLength"

    .line 186
    .line 187
    :goto_2
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 188
    .line 189
    .line 190
    move-result v12

    .line 191
    int-to-long v12, v12

    .line 192
    iget-object v15, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 193
    .line 194
    invoke-static {v12, v13, v15}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 195
    .line 196
    .line 197
    move-result-object v12

    .line 198
    invoke-virtual {v8, v11, v12}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 199
    .line 200
    .line 201
    aget-object v8, v14, v2

    .line 202
    .line 203
    if-eq v2, v9, :cond_4

    .line 204
    .line 205
    const-string v9, "ImageWidth"

    .line 206
    .line 207
    goto :goto_3

    .line 208
    :cond_4
    const-string v9, "ThumbnailImageWidth"

    .line 209
    .line 210
    :goto_3
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 211
    .line 212
    .line 213
    move-result v11

    .line 214
    int-to-long v11, v11

    .line 215
    iget-object v13, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 216
    .line 217
    invoke-static {v11, v12, v13}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 218
    .line 219
    .line 220
    move-result-object v11

    .line 221
    invoke-virtual {v8, v9, v11}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    add-int/lit8 v9, v6, -0x7

    .line 225
    .line 226
    goto/16 :goto_5

    .line 227
    .line 228
    :cond_5
    new-array v6, v9, [B

    .line 229
    .line 230
    invoke-virtual {v1, v6}, Lso0;->readFully([B)V

    .line 231
    .line 232
    .line 233
    const-string v8, "UserComment"

    .line 234
    .line 235
    invoke-virtual {v0, v8}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 236
    .line 237
    .line 238
    move-result-object v9

    .line 239
    if-nez v9, :cond_6

    .line 240
    .line 241
    aget-object v9, v14, v13

    .line 242
    .line 243
    new-instance v11, Ljava/lang/String;

    .line 244
    .line 245
    sget-object v13, Lxo0;->d0:Ljava/nio/charset/Charset;

    .line 246
    .line 247
    invoke-direct {v11, v6, v13}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 248
    .line 249
    .line 250
    invoke-static {v11}, Lto0;->b(Ljava/lang/String;)Lto0;

    .line 251
    .line 252
    .line 253
    move-result-object v6

    .line 254
    invoke-virtual {v9, v8, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 255
    .line 256
    .line 257
    :cond_6
    move v9, v12

    .line 258
    goto :goto_5

    .line 259
    :cond_7
    new-array v6, v9, [B

    .line 260
    .line 261
    invoke-virtual {v1, v6}, Lso0;->readFully([B)V

    .line 262
    .line 263
    .line 264
    add-int v8, v5, v9

    .line 265
    .line 266
    sget-object v11, Lxo0;->e0:[B

    .line 267
    .line 268
    invoke-static {v6, v11}, Lm04;->e([B[B)Z

    .line 269
    .line 270
    .line 271
    move-result v14

    .line 272
    if-eqz v14, :cond_9

    .line 273
    .line 274
    array-length v13, v11

    .line 275
    invoke-static {v6, v13, v9}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 276
    .line 277
    .line 278
    move-result-object v6

    .line 279
    add-int v5, p2, v5

    .line 280
    .line 281
    array-length v9, v11

    .line 282
    add-int/2addr v5, v9

    .line 283
    iput v5, v0, Lxo0;->p:I

    .line 284
    .line 285
    invoke-virtual {v0, v2, v6}, Lxo0;->y(I[B)V

    .line 286
    .line 287
    .line 288
    new-instance v5, Lso0;

    .line 289
    .line 290
    invoke-direct {v5, v6}, Lso0;-><init>([B)V

    .line 291
    .line 292
    .line 293
    invoke-virtual {v0, v5}, Lxo0;->H(Lso0;)V

    .line 294
    .line 295
    .line 296
    :cond_8
    move/from16 v20, v8

    .line 297
    .line 298
    goto :goto_4

    .line 299
    :cond_9
    sget-object v11, Lxo0;->f0:[B

    .line 300
    .line 301
    invoke-static {v6, v11}, Lm04;->e([B[B)Z

    .line 302
    .line 303
    .line 304
    move-result v14

    .line 305
    if-eqz v14, :cond_8

    .line 306
    .line 307
    array-length v14, v11

    .line 308
    add-int/2addr v5, v14

    .line 309
    array-length v11, v11

    .line 310
    invoke-static {v6, v11, v9}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 311
    .line 312
    .line 313
    move-result-object v6

    .line 314
    new-instance v14, Lto0;

    .line 315
    .line 316
    array-length v9, v6

    .line 317
    move/from16 v20, v8

    .line 318
    .line 319
    int-to-long v7, v5

    .line 320
    const/16 v18, 0x1

    .line 321
    .line 322
    move-object/from16 v17, v6

    .line 323
    .line 324
    move-wide v15, v7

    .line 325
    move/from16 v19, v9

    .line 326
    .line 327
    invoke-direct/range {v14 .. v19}, Lto0;-><init>(J[BII)V

    .line 328
    .line 329
    .line 330
    iput-object v14, v0, Lxo0;->t:Lto0;

    .line 331
    .line 332
    iput-boolean v13, v0, Lxo0;->u:Z

    .line 333
    .line 334
    :goto_4
    move v9, v12

    .line 335
    move/from16 v5, v20

    .line 336
    .line 337
    :goto_5
    if-ltz v9, :cond_a

    .line 338
    .line 339
    invoke-virtual {v1, v9}, Lso0;->d(I)V

    .line 340
    .line 341
    .line 342
    add-int/2addr v5, v9

    .line 343
    const/4 v7, -0x1

    .line 344
    goto/16 :goto_0

    .line 345
    .line 346
    :cond_a
    invoke-static {v10}, Lkk;->r(Ljava/lang/String;)V

    .line 347
    .line 348
    .line 349
    return-void

    .line 350
    :cond_b
    invoke-static {v10}, Lkk;->r(Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    return-void

    .line 354
    :cond_c
    iget-object v0, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 355
    .line 356
    iput-object v0, v1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 357
    .line 358
    return-void

    .line 359
    :cond_d
    move v5, v6

    .line 360
    goto/16 :goto_1

    .line 361
    .line 362
    :cond_e
    and-int/lit16 v6, v6, 0xff

    .line 363
    .line 364
    invoke-static {v6}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 365
    .line 366
    .line 367
    move-result-object v0

    .line 368
    const-string v1, "Invalid marker:"

    .line 369
    .line 370
    invoke-static {v0, v1}, Lkk;->q(Ljava/lang/Object;Ljava/lang/String;)V

    .line 371
    .line 372
    .line 373
    return-void

    .line 374
    :cond_f
    and-int/lit16 v5, v5, 0xff

    .line 375
    .line 376
    invoke-static {v5}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object v0

    .line 380
    invoke-static {v0, v6}, Lkk;->q(Ljava/lang/Object;Ljava/lang/String;)V

    .line 381
    .line 382
    .line 383
    return-void

    .line 384
    :cond_10
    and-int/lit16 v5, v5, 0xff

    .line 385
    .line 386
    invoke-static {v5}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 387
    .line 388
    .line 389
    move-result-object v0

    .line 390
    invoke-static {v0, v6}, Lkk;->q(Ljava/lang/Object;Ljava/lang/String;)V

    .line 391
    .line 392
    .line 393
    return-void

    .line 394
    nop

    .line 395
    :pswitch_data_0
    .packed-switch -0x40
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 396
    .line 397
    .line 398
    .line 399
    .line 400
    .line 401
    .line 402
    .line 403
    .line 404
    .line 405
    .line 406
    .line 407
    :pswitch_data_1
    .packed-switch -0x3b
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 408
    .line 409
    .line 410
    .line 411
    .line 412
    .line 413
    .line 414
    .line 415
    .line 416
    .line 417
    :pswitch_data_2
    .packed-switch -0x37
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 418
    .line 419
    .line 420
    .line 421
    .line 422
    .line 423
    .line 424
    .line 425
    .line 426
    .line 427
    :pswitch_data_3
    .packed-switch -0x33
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final h(Ljava/io/BufferedInputStream;)I
    .locals 19

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    const/16 v2, 0x1388

    .line 6
    .line 7
    invoke-virtual {v0, v2}, Ljava/io/BufferedInputStream;->mark(I)V

    .line 8
    .line 9
    .line 10
    new-array v2, v2, [B

    .line 11
    .line 12
    invoke-virtual {v0, v2}, Ljava/io/InputStream;->read([B)I

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/io/BufferedInputStream;->reset()V

    .line 16
    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    :goto_0
    sget-object v4, Lxo0;->A:[B

    .line 20
    .line 21
    array-length v5, v4

    .line 22
    const/4 v6, 0x4

    .line 23
    if-ge v0, v5, :cond_21

    .line 24
    .line 25
    aget-byte v5, v2, v0

    .line 26
    .line 27
    aget-byte v4, v4, v0

    .line 28
    .line 29
    if-eq v5, v4, :cond_20

    .line 30
    .line 31
    const-string v0, "FUJIFILMCCD-RAW"

    .line 32
    .line 33
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    invoke-virtual {v0, v4}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    const/4 v4, 0x0

    .line 42
    :goto_1
    array-length v5, v0

    .line 43
    if-ge v4, v5, :cond_1f

    .line 44
    .line 45
    aget-byte v5, v2, v4

    .line 46
    .line 47
    aget-byte v7, v0, v4

    .line 48
    .line 49
    if-eq v5, v7, :cond_1e

    .line 50
    .line 51
    const/4 v4, 0x0

    .line 52
    const/4 v5, 0x1

    .line 53
    :try_start_0
    new-instance v7, Lso0;

    .line 54
    .line 55
    invoke-direct {v7, v2}, Lso0;-><init>([B)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_3
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 56
    .line 57
    .line 58
    :try_start_1
    invoke-virtual {v7}, Lso0;->readInt()I

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    int-to-long v8, v0

    .line 63
    new-array v0, v6, [B

    .line 64
    .line 65
    invoke-virtual {v7, v0}, Lso0;->readFully([B)V

    .line 66
    .line 67
    .line 68
    sget-object v10, Lxo0;->B:[B

    .line 69
    .line 70
    invoke-static {v0, v10}, Ljava/util/Arrays;->equals([B[B)Z

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    if-eqz v0, :cond_3

    .line 75
    .line 76
    const-wide/16 v10, 0x1

    .line 77
    .line 78
    cmp-long v0, v8, v10

    .line 79
    .line 80
    const-wide/16 v12, 0x8

    .line 81
    .line 82
    if-nez v0, :cond_0

    .line 83
    .line 84
    invoke-virtual {v7}, Lso0;->readLong()J

    .line 85
    .line 86
    .line 87
    move-result-wide v8
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_2
    .catchall {:try_start_1 .. :try_end_1} :catchall_5

    .line 88
    const-wide/16 v14, 0x10

    .line 89
    .line 90
    cmp-long v0, v8, v14

    .line 91
    .line 92
    if-gez v0, :cond_1

    .line 93
    .line 94
    goto :goto_2

    .line 95
    :cond_0
    move-wide v14, v12

    .line 96
    :cond_1
    const-wide/16 v16, 0x1388

    .line 97
    .line 98
    cmp-long v0, v8, v16

    .line 99
    .line 100
    if-lez v0, :cond_2

    .line 101
    .line 102
    move-wide/from16 v8, v16

    .line 103
    .line 104
    :cond_2
    sub-long/2addr v8, v14

    .line 105
    cmp-long v0, v8, v12

    .line 106
    .line 107
    if-gez v0, :cond_4

    .line 108
    .line 109
    :cond_3
    :goto_2
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V

    .line 110
    .line 111
    .line 112
    const/16 p1, 0x0

    .line 113
    .line 114
    const/4 v0, 0x0

    .line 115
    goto/16 :goto_7

    .line 116
    .line 117
    :cond_4
    :try_start_2
    new-array v0, v6, [B

    .line 118
    .line 119
    const-wide/16 v12, 0x0

    .line 120
    .line 121
    const/4 v14, 0x0

    .line 122
    const/4 v15, 0x0

    .line 123
    const/16 v16, 0x0

    .line 124
    .line 125
    :goto_3
    const-wide/16 v17, 0x4

    .line 126
    .line 127
    div-long v17, v8, v17
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 128
    .line 129
    cmp-long v17, v12, v17

    .line 130
    .line 131
    if-gez v17, :cond_b

    .line 132
    .line 133
    :try_start_3
    invoke-virtual {v7, v0}, Lso0;->readFully([B)V
    :try_end_3
    .catch Ljava/io/EOFException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_2
    .catchall {:try_start_3 .. :try_end_3} :catchall_5

    .line 134
    .line 135
    .line 136
    cmp-long v17, v12, v10

    .line 137
    .line 138
    if-eqz v17, :cond_a

    .line 139
    .line 140
    const/16 p1, 0x0

    .line 141
    .line 142
    :try_start_4
    sget-object v3, Lxo0;->C:[B

    .line 143
    .line 144
    invoke-static {v0, v3}, Ljava/util/Arrays;->equals([B[B)Z

    .line 145
    .line 146
    .line 147
    move-result v3

    .line 148
    if-eqz v3, :cond_5

    .line 149
    .line 150
    move v14, v5

    .line 151
    goto :goto_4

    .line 152
    :cond_5
    sget-object v3, Lxo0;->D:[B

    .line 153
    .line 154
    invoke-static {v0, v3}, Ljava/util/Arrays;->equals([B[B)Z

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    if-eqz v3, :cond_6

    .line 159
    .line 160
    move v15, v5

    .line 161
    goto :goto_4

    .line 162
    :cond_6
    sget-object v3, Lxo0;->E:[B

    .line 163
    .line 164
    invoke-static {v0, v3}, Ljava/util/Arrays;->equals([B[B)Z

    .line 165
    .line 166
    .line 167
    move-result v3

    .line 168
    if-nez v3, :cond_7

    .line 169
    .line 170
    sget-object v3, Lxo0;->F:[B

    .line 171
    .line 172
    invoke-static {v0, v3}, Ljava/util/Arrays;->equals([B[B)Z

    .line 173
    .line 174
    .line 175
    move-result v3
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_5

    .line 176
    if-eqz v3, :cond_8

    .line 177
    .line 178
    :cond_7
    move/from16 v16, v5

    .line 179
    .line 180
    :cond_8
    :goto_4
    if-eqz v14, :cond_a

    .line 181
    .line 182
    if-eqz v15, :cond_9

    .line 183
    .line 184
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V

    .line 185
    .line 186
    .line 187
    const/16 v0, 0xc

    .line 188
    .line 189
    goto :goto_7

    .line 190
    :cond_9
    if-eqz v16, :cond_a

    .line 191
    .line 192
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V

    .line 193
    .line 194
    .line 195
    const/16 v0, 0xf

    .line 196
    .line 197
    goto :goto_7

    .line 198
    :cond_a
    add-long/2addr v12, v10

    .line 199
    goto :goto_3

    .line 200
    :catch_0
    move-exception v0

    .line 201
    goto :goto_6

    .line 202
    :catch_1
    :cond_b
    const/16 p1, 0x0

    .line 203
    .line 204
    :goto_5
    invoke-virtual {v7}, Ljava/io/InputStream;->close()V

    .line 205
    .line 206
    .line 207
    :cond_c
    move/from16 v0, p1

    .line 208
    .line 209
    goto :goto_7

    .line 210
    :catch_2
    move-exception v0

    .line 211
    const/16 p1, 0x0

    .line 212
    .line 213
    goto :goto_6

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    goto/16 :goto_11

    .line 216
    .line 217
    :catch_3
    move-exception v0

    .line 218
    const/16 p1, 0x0

    .line 219
    .line 220
    move-object v7, v4

    .line 221
    :goto_6
    :try_start_5
    sget-boolean v3, Lxo0;->v:Z

    .line 222
    .line 223
    if-eqz v3, :cond_d

    .line 224
    .line 225
    const-string v3, "ExifInterface"

    .line 226
    .line 227
    const-string v8, "Exception parsing HEIF file type box."

    .line 228
    .line 229
    invoke-static {v3, v8, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_5

    .line 230
    .line 231
    .line 232
    :cond_d
    if-eqz v7, :cond_c

    .line 233
    .line 234
    goto :goto_5

    .line 235
    :goto_7
    if-eqz v0, :cond_e

    .line 236
    .line 237
    return v0

    .line 238
    :cond_e
    :try_start_6
    new-instance v3, Lso0;

    .line 239
    .line 240
    invoke-direct {v3, v2}, Lso0;-><init>([B)V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_4
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 241
    .line 242
    .line 243
    :try_start_7
    invoke-static {v3}, Lxo0;->x(Lso0;)Ljava/nio/ByteOrder;

    .line 244
    .line 245
    .line 246
    move-result-object v0

    .line 247
    iput-object v0, v1, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 248
    .line 249
    iput-object v0, v3, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 250
    .line 251
    invoke-virtual {v3}, Lso0;->readShort()S

    .line 252
    .line 253
    .line 254
    move-result v0
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_5
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 255
    const/16 v7, 0x4f52

    .line 256
    .line 257
    if-eq v0, v7, :cond_f

    .line 258
    .line 259
    const/16 v7, 0x5352

    .line 260
    .line 261
    if-eq v0, v7, :cond_f

    .line 262
    .line 263
    move/from16 v0, p1

    .line 264
    .line 265
    goto :goto_8

    .line 266
    :cond_f
    move v0, v5

    .line 267
    :goto_8
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    .line 268
    .line 269
    .line 270
    goto :goto_a

    .line 271
    :catchall_1
    move-exception v0

    .line 272
    move-object v4, v3

    .line 273
    goto :goto_9

    .line 274
    :catchall_2
    move-exception v0

    .line 275
    :goto_9
    if-eqz v4, :cond_10

    .line 276
    .line 277
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V

    .line 278
    .line 279
    .line 280
    :cond_10
    throw v0

    .line 281
    :catch_4
    move-object v3, v4

    .line 282
    :catch_5
    if-eqz v3, :cond_11

    .line 283
    .line 284
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    .line 285
    .line 286
    .line 287
    :cond_11
    move/from16 v0, p1

    .line 288
    .line 289
    :goto_a
    if-eqz v0, :cond_12

    .line 290
    .line 291
    const/4 v0, 0x7

    .line 292
    return v0

    .line 293
    :cond_12
    :try_start_8
    new-instance v3, Lso0;

    .line 294
    .line 295
    invoke-direct {v3, v2}, Lso0;-><init>([B)V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_7
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 296
    .line 297
    .line 298
    :try_start_9
    invoke-static {v3}, Lxo0;->x(Lso0;)Ljava/nio/ByteOrder;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    iput-object v0, v1, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 303
    .line 304
    iput-object v0, v3, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 305
    .line 306
    invoke-virtual {v3}, Lso0;->readShort()S

    .line 307
    .line 308
    .line 309
    move-result v0
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_6
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 310
    const/16 v1, 0x55

    .line 311
    .line 312
    if-eq v0, v1, :cond_13

    .line 313
    .line 314
    move/from16 v5, p1

    .line 315
    .line 316
    :cond_13
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    .line 317
    .line 318
    .line 319
    goto :goto_d

    .line 320
    :catchall_3
    move-exception v0

    .line 321
    move-object v4, v3

    .line 322
    goto :goto_b

    .line 323
    :catch_6
    move-object v4, v3

    .line 324
    goto :goto_c

    .line 325
    :catchall_4
    move-exception v0

    .line 326
    :goto_b
    if-eqz v4, :cond_14

    .line 327
    .line 328
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V

    .line 329
    .line 330
    .line 331
    :cond_14
    throw v0

    .line 332
    :catch_7
    :goto_c
    if-eqz v4, :cond_15

    .line 333
    .line 334
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V

    .line 335
    .line 336
    .line 337
    :cond_15
    move/from16 v5, p1

    .line 338
    .line 339
    :goto_d
    if-eqz v5, :cond_16

    .line 340
    .line 341
    const/16 v0, 0xa

    .line 342
    .line 343
    return v0

    .line 344
    :cond_16
    move/from16 v0, p1

    .line 345
    .line 346
    :goto_e
    sget-object v1, Lxo0;->I:[B

    .line 347
    .line 348
    array-length v3, v1

    .line 349
    if-ge v0, v3, :cond_1c

    .line 350
    .line 351
    aget-byte v3, v2, v0

    .line 352
    .line 353
    aget-byte v1, v1, v0

    .line 354
    .line 355
    if-eq v3, v1, :cond_1b

    .line 356
    .line 357
    move/from16 v0, p1

    .line 358
    .line 359
    :goto_f
    sget-object v1, Lxo0;->K:[B

    .line 360
    .line 361
    array-length v3, v1

    .line 362
    if-ge v0, v3, :cond_17

    .line 363
    .line 364
    aget-byte v3, v2, v0

    .line 365
    .line 366
    aget-byte v1, v1, v0

    .line 367
    .line 368
    if-ne v3, v1, :cond_18

    .line 369
    .line 370
    add-int/lit8 v0, v0, 0x1

    .line 371
    .line 372
    goto :goto_f

    .line 373
    :cond_17
    move/from16 v0, p1

    .line 374
    .line 375
    :goto_10
    sget-object v3, Lxo0;->L:[B

    .line 376
    .line 377
    array-length v4, v3

    .line 378
    if-ge v0, v4, :cond_1a

    .line 379
    .line 380
    array-length v4, v1

    .line 381
    add-int/2addr v4, v0

    .line 382
    add-int/2addr v4, v6

    .line 383
    aget-byte v4, v2, v4

    .line 384
    .line 385
    aget-byte v3, v3, v0

    .line 386
    .line 387
    if-eq v4, v3, :cond_19

    .line 388
    .line 389
    :cond_18
    return p1

    .line 390
    :cond_19
    add-int/lit8 v0, v0, 0x1

    .line 391
    .line 392
    goto :goto_10

    .line 393
    :cond_1a
    const/16 v0, 0xe

    .line 394
    .line 395
    return v0

    .line 396
    :cond_1b
    add-int/lit8 v0, v0, 0x1

    .line 397
    .line 398
    goto :goto_e

    .line 399
    :cond_1c
    const/16 v0, 0xd

    .line 400
    .line 401
    return v0

    .line 402
    :catchall_5
    move-exception v0

    .line 403
    move-object v4, v7

    .line 404
    :goto_11
    if-eqz v4, :cond_1d

    .line 405
    .line 406
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V

    .line 407
    .line 408
    .line 409
    :cond_1d
    throw v0

    .line 410
    :cond_1e
    add-int/lit8 v4, v4, 0x1

    .line 411
    .line 412
    goto/16 :goto_1

    .line 413
    .line 414
    :cond_1f
    const/16 v0, 0x9

    .line 415
    .line 416
    return v0

    .line 417
    :cond_20
    add-int/lit8 v0, v0, 0x1

    .line 418
    .line 419
    goto/16 :goto_0

    .line 420
    .line 421
    :cond_21
    return v6
.end method

.method public final i(Lwo0;)V
    .locals 6

    .line 1
    invoke-virtual {p0, p1}, Lxo0;->l(Lwo0;)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    aget-object v1, p1, v0

    .line 8
    .line 9
    const-string v2, "MakerNote"

    .line 10
    .line 11
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    check-cast v1, Lto0;

    .line 16
    .line 17
    if-eqz v1, :cond_5

    .line 18
    .line 19
    new-instance v2, Lwo0;

    .line 20
    .line 21
    iget-object v1, v1, Lto0;->d:[B

    .line 22
    .line 23
    invoke-direct {v2, v1}, Lwo0;-><init>([B)V

    .line 24
    .line 25
    .line 26
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 27
    .line 28
    iput-object v1, v2, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 29
    .line 30
    sget-object v1, Lxo0;->G:[B

    .line 31
    .line 32
    array-length v3, v1

    .line 33
    new-array v3, v3, [B

    .line 34
    .line 35
    invoke-virtual {v2, v3}, Lso0;->readFully([B)V

    .line 36
    .line 37
    .line 38
    const-wide/16 v4, 0x0

    .line 39
    .line 40
    invoke-virtual {v2, v4, v5}, Lwo0;->e(J)V

    .line 41
    .line 42
    .line 43
    sget-object v4, Lxo0;->H:[B

    .line 44
    .line 45
    array-length v5, v4

    .line 46
    new-array v5, v5, [B

    .line 47
    .line 48
    invoke-virtual {v2, v5}, Lso0;->readFully([B)V

    .line 49
    .line 50
    .line 51
    invoke-static {v3, v1}, Ljava/util/Arrays;->equals([B[B)Z

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-eqz v1, :cond_0

    .line 56
    .line 57
    const-wide/16 v3, 0x8

    .line 58
    .line 59
    invoke-virtual {v2, v3, v4}, Lwo0;->e(J)V

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_0
    invoke-static {v5, v4}, Ljava/util/Arrays;->equals([B[B)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_1

    .line 68
    .line 69
    const-wide/16 v3, 0xc

    .line 70
    .line 71
    invoke-virtual {v2, v3, v4}, Lwo0;->e(J)V

    .line 72
    .line 73
    .line 74
    :cond_1
    :goto_0
    const/4 v1, 0x6

    .line 75
    invoke-virtual {p0, v2, v1}, Lxo0;->z(Lwo0;I)V

    .line 76
    .line 77
    .line 78
    const/4 v1, 0x7

    .line 79
    aget-object v2, p1, v1

    .line 80
    .line 81
    const-string v3, "PreviewImageStart"

    .line 82
    .line 83
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    check-cast v2, Lto0;

    .line 88
    .line 89
    aget-object v1, p1, v1

    .line 90
    .line 91
    const-string v3, "PreviewImageLength"

    .line 92
    .line 93
    invoke-virtual {v1, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    check-cast v1, Lto0;

    .line 98
    .line 99
    if-eqz v2, :cond_2

    .line 100
    .line 101
    if-eqz v1, :cond_2

    .line 102
    .line 103
    const/4 v3, 0x5

    .line 104
    aget-object v4, p1, v3

    .line 105
    .line 106
    const-string v5, "JPEGInterchangeFormat"

    .line 107
    .line 108
    invoke-virtual {v4, v5, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    aget-object v2, p1, v3

    .line 112
    .line 113
    const-string v3, "JPEGInterchangeFormatLength"

    .line 114
    .line 115
    invoke-virtual {v2, v3, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    :cond_2
    const/16 v1, 0x8

    .line 119
    .line 120
    aget-object v1, p1, v1

    .line 121
    .line 122
    const-string v2, "AspectFrame"

    .line 123
    .line 124
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    check-cast v1, Lto0;

    .line 129
    .line 130
    if-eqz v1, :cond_5

    .line 131
    .line 132
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 133
    .line 134
    invoke-virtual {v1, v2}, Lto0;->k(Ljava/nio/ByteOrder;)Ljava/io/Serializable;

    .line 135
    .line 136
    .line 137
    move-result-object v1

    .line 138
    check-cast v1, [I

    .line 139
    .line 140
    if-eqz v1, :cond_4

    .line 141
    .line 142
    array-length v2, v1

    .line 143
    const/4 v3, 0x4

    .line 144
    if-ne v2, v3, :cond_4

    .line 145
    .line 146
    const/4 v2, 0x2

    .line 147
    aget v2, v1, v2

    .line 148
    .line 149
    const/4 v3, 0x0

    .line 150
    aget v4, v1, v3

    .line 151
    .line 152
    if-le v2, v4, :cond_5

    .line 153
    .line 154
    const/4 v5, 0x3

    .line 155
    aget v5, v1, v5

    .line 156
    .line 157
    aget v1, v1, v0

    .line 158
    .line 159
    if-le v5, v1, :cond_5

    .line 160
    .line 161
    sub-int/2addr v2, v4

    .line 162
    add-int/2addr v2, v0

    .line 163
    sub-int/2addr v5, v1

    .line 164
    add-int/2addr v5, v0

    .line 165
    if-ge v2, v5, :cond_3

    .line 166
    .line 167
    add-int/2addr v2, v5

    .line 168
    sub-int v5, v2, v5

    .line 169
    .line 170
    sub-int/2addr v2, v5

    .line 171
    :cond_3
    iget-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 172
    .line 173
    invoke-static {v2, v0}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 178
    .line 179
    invoke-static {v5, p0}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    aget-object v1, p1, v3

    .line 184
    .line 185
    const-string v2, "ImageWidth"

    .line 186
    .line 187
    invoke-virtual {v1, v2, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    aget-object p1, p1, v3

    .line 191
    .line 192
    const-string v0, "ImageLength"

    .line 193
    .line 194
    invoke-virtual {p1, v0, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 195
    .line 196
    .line 197
    return-void

    .line 198
    :cond_4
    new-instance p0, Ljava/lang/StringBuilder;

    .line 199
    .line 200
    const-string p1, "Invalid aspect frame values. frame="

    .line 201
    .line 202
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 203
    .line 204
    .line 205
    invoke-static {v1}, Ljava/util/Arrays;->toString([I)Ljava/lang/String;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object p0

    .line 216
    const-string p1, "ExifInterface"

    .line 217
    .line 218
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 219
    .line 220
    .line 221
    :cond_5
    return-void
.end method

.method public final j(Lso0;)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    sget-boolean v2, Lxo0;->v:Z

    .line 6
    .line 7
    if-eqz v2, :cond_0

    .line 8
    .line 9
    new-instance v2, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v3, "getPngAttributes starting with: "

    .line 12
    .line 13
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    const-string v3, "ExifInterface"

    .line 24
    .line 25
    invoke-static {v3, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 26
    .line 27
    .line 28
    :cond_0
    sget-object v2, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 29
    .line 30
    iput-object v2, v1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 31
    .line 32
    iget v2, v1, Lso0;->X:I

    .line 33
    .line 34
    sget-object v3, Lxo0;->I:[B

    .line 35
    .line 36
    array-length v3, v3

    .line 37
    invoke-virtual {v1, v3}, Lso0;->d(I)V

    .line 38
    .line 39
    .line 40
    const/4 v3, 0x0

    .line 41
    move v4, v3

    .line 42
    move v5, v4

    .line 43
    :goto_0
    if-eqz v4, :cond_1

    .line 44
    .line 45
    if-nez v5, :cond_3

    .line 46
    .line 47
    :cond_1
    :try_start_0
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 48
    .line 49
    .line 50
    move-result v6

    .line 51
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 52
    .line 53
    .line 54
    move-result v7

    .line 55
    iget v8, v1, Lso0;->X:I

    .line 56
    .line 57
    add-int v9, v8, v6

    .line 58
    .line 59
    add-int/lit8 v9, v9, 0x4

    .line 60
    .line 61
    sub-int/2addr v8, v2

    .line 62
    const/16 v10, 0x10

    .line 63
    .line 64
    if-ne v8, v10, :cond_2

    .line 65
    .line 66
    const v10, 0x49484452

    .line 67
    .line 68
    .line 69
    if-eq v7, v10, :cond_2

    .line 70
    .line 71
    new-instance v0, Ljava/io/IOException;

    .line 72
    .line 73
    const-string v1, "Encountered invalid PNG file--IHDR chunk should appear as the first chunk"

    .line 74
    .line 75
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    throw v0

    .line 79
    :cond_2
    const v10, 0x49454e44    # 808164.25f

    .line 80
    .line 81
    .line 82
    if-ne v7, v10, :cond_4

    .line 83
    .line 84
    :cond_3
    iput-boolean v5, v0, Lxo0;->u:Z

    .line 85
    .line 86
    return-void

    .line 87
    :cond_4
    const v10, 0x65584966

    .line 88
    .line 89
    .line 90
    const/4 v11, 0x1

    .line 91
    if-ne v7, v10, :cond_6

    .line 92
    .line 93
    if-nez v4, :cond_6

    .line 94
    .line 95
    iput v8, v0, Lxo0;->p:I

    .line 96
    .line 97
    new-array v4, v6, [B

    .line 98
    .line 99
    invoke-virtual {v1, v4}, Lso0;->readFully([B)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 103
    .line 104
    .line 105
    move-result v6

    .line 106
    new-instance v8, Ljava/util/zip/CRC32;

    .line 107
    .line 108
    invoke-direct {v8}, Ljava/util/zip/CRC32;-><init>()V

    .line 109
    .line 110
    .line 111
    ushr-int/lit8 v10, v7, 0x18

    .line 112
    .line 113
    invoke-virtual {v8, v10}, Ljava/util/zip/CRC32;->update(I)V

    .line 114
    .line 115
    .line 116
    ushr-int/lit8 v10, v7, 0x10

    .line 117
    .line 118
    invoke-virtual {v8, v10}, Ljava/util/zip/CRC32;->update(I)V

    .line 119
    .line 120
    .line 121
    ushr-int/lit8 v10, v7, 0x8

    .line 122
    .line 123
    invoke-virtual {v8, v10}, Ljava/util/zip/CRC32;->update(I)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v8, v7}, Ljava/util/zip/CRC32;->update(I)V

    .line 127
    .line 128
    .line 129
    invoke-virtual {v8, v4}, Ljava/util/zip/CRC32;->update([B)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v8}, Ljava/util/zip/CRC32;->getValue()J

    .line 133
    .line 134
    .line 135
    move-result-wide v12

    .line 136
    long-to-int v7, v12

    .line 137
    if-ne v7, v6, :cond_5

    .line 138
    .line 139
    invoke-virtual {v0, v3, v4}, Lxo0;->y(I[B)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v0}, Lxo0;->K()V

    .line 143
    .line 144
    .line 145
    new-instance v6, Lso0;

    .line 146
    .line 147
    invoke-direct {v6, v4}, Lso0;-><init>([B)V

    .line 148
    .line 149
    .line 150
    invoke-virtual {v0, v6}, Lxo0;->H(Lso0;)V

    .line 151
    .line 152
    .line 153
    move v4, v11

    .line 154
    goto :goto_1

    .line 155
    :cond_5
    new-instance v0, Ljava/io/IOException;

    .line 156
    .line 157
    new-instance v1, Ljava/lang/StringBuilder;

    .line 158
    .line 159
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 160
    .line 161
    .line 162
    const-string v2, "Encountered invalid CRC value for PNG-EXIF chunk.\n recorded CRC value: "

    .line 163
    .line 164
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 165
    .line 166
    .line 167
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    const-string v2, ", calculated CRC value: "

    .line 171
    .line 172
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v8}, Ljava/util/zip/CRC32;->getValue()J

    .line 176
    .line 177
    .line 178
    move-result-wide v2

    .line 179
    invoke-virtual {v1, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v1

    .line 186
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    throw v0

    .line 190
    :cond_6
    const v8, 0x69545874

    .line 191
    .line 192
    .line 193
    if-ne v7, v8, :cond_7

    .line 194
    .line 195
    if-nez v5, :cond_7

    .line 196
    .line 197
    sget-object v7, Lxo0;->J:[B

    .line 198
    .line 199
    array-length v8, v7

    .line 200
    if-lt v6, v8, :cond_7

    .line 201
    .line 202
    array-length v8, v7

    .line 203
    new-array v10, v8, [B

    .line 204
    .line 205
    invoke-virtual {v1, v10}, Lso0;->readFully([B)V

    .line 206
    .line 207
    .line 208
    invoke-static {v10, v7}, Ljava/util/Arrays;->equals([B[B)Z

    .line 209
    .line 210
    .line 211
    move-result v7

    .line 212
    if-eqz v7, :cond_7

    .line 213
    .line 214
    iget v5, v1, Lso0;->X:I

    .line 215
    .line 216
    sub-int/2addr v5, v2

    .line 217
    sub-int/2addr v6, v8

    .line 218
    new-array v15, v6, [B

    .line 219
    .line 220
    invoke-virtual {v1, v15}, Lso0;->readFully([B)V

    .line 221
    .line 222
    .line 223
    new-instance v12, Lto0;

    .line 224
    .line 225
    const/16 v16, 0x1

    .line 226
    .line 227
    int-to-long v13, v5

    .line 228
    move/from16 v17, v6

    .line 229
    .line 230
    invoke-direct/range {v12 .. v17}, Lto0;-><init>(J[BII)V

    .line 231
    .line 232
    .line 233
    iput-object v12, v0, Lxo0;->t:Lto0;

    .line 234
    .line 235
    move v5, v11

    .line 236
    :cond_7
    :goto_1
    iget v6, v1, Lso0;->X:I

    .line 237
    .line 238
    sub-int/2addr v9, v6

    .line 239
    invoke-virtual {v1, v9}, Lso0;->d(I)V
    :try_end_0
    .catch Ljava/io/EOFException; {:try_start_0 .. :try_end_0} :catch_0

    .line 240
    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :catch_0
    move-exception v0

    .line 245
    new-instance v1, Ljava/io/IOException;

    .line 246
    .line 247
    const-string v2, "Encountered corrupt PNG file."

    .line 248
    .line 249
    invoke-direct {v1, v2, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 250
    .line 251
    .line 252
    throw v1
.end method

.method public final k(Lso0;)V
    .locals 8

    .line 1
    const-string v0, "ExifInterface"

    .line 2
    .line 3
    sget-boolean v1, Lxo0;->v:Z

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "getRafAttributes starting with: "

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-static {v0, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    :cond_0
    const/16 v2, 0x54

    .line 25
    .line 26
    invoke-virtual {p1, v2}, Lso0;->d(I)V

    .line 27
    .line 28
    .line 29
    const/4 v2, 0x4

    .line 30
    new-array v3, v2, [B

    .line 31
    .line 32
    new-array v4, v2, [B

    .line 33
    .line 34
    new-array v2, v2, [B

    .line 35
    .line 36
    invoke-virtual {p1, v3}, Lso0;->readFully([B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, v4}, Lso0;->readFully([B)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1, v2}, Lso0;->readFully([B)V

    .line 43
    .line 44
    .line 45
    invoke-static {v3}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-virtual {v3}, Ljava/nio/ByteBuffer;->getInt()I

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    invoke-static {v4}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 54
    .line 55
    .line 56
    move-result-object v4

    .line 57
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->getInt()I

    .line 58
    .line 59
    .line 60
    move-result v4

    .line 61
    invoke-static {v2}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->getInt()I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    new-array v4, v4, [B

    .line 70
    .line 71
    iget v5, p1, Lso0;->X:I

    .line 72
    .line 73
    sub-int v5, v3, v5

    .line 74
    .line 75
    invoke-virtual {p1, v5}, Lso0;->d(I)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {p1, v4}, Lso0;->readFully([B)V

    .line 79
    .line 80
    .line 81
    new-instance v5, Lso0;

    .line 82
    .line 83
    invoke-direct {v5, v4}, Lso0;-><init>([B)V

    .line 84
    .line 85
    .line 86
    const/4 v4, 0x5

    .line 87
    invoke-virtual {p0, v5, v3, v4}, Lxo0;->g(Lso0;II)V

    .line 88
    .line 89
    .line 90
    iget v3, p1, Lso0;->X:I

    .line 91
    .line 92
    sub-int/2addr v2, v3

    .line 93
    invoke-virtual {p1, v2}, Lso0;->d(I)V

    .line 94
    .line 95
    .line 96
    sget-object v2, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 97
    .line 98
    iput-object v2, p1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 99
    .line 100
    invoke-virtual {p1}, Lso0;->readInt()I

    .line 101
    .line 102
    .line 103
    move-result v2

    .line 104
    if-eqz v1, :cond_1

    .line 105
    .line 106
    new-instance v3, Ljava/lang/StringBuilder;

    .line 107
    .line 108
    const-string v4, "numberOfDirectoryEntry: "

    .line 109
    .line 110
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v3

    .line 120
    invoke-static {v0, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 121
    .line 122
    .line 123
    :cond_1
    const/4 v3, 0x0

    .line 124
    move v4, v3

    .line 125
    :goto_0
    if-ge v4, v2, :cond_3

    .line 126
    .line 127
    invoke-virtual {p1}, Lso0;->readUnsignedShort()I

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    invoke-virtual {p1}, Lso0;->readUnsignedShort()I

    .line 132
    .line 133
    .line 134
    move-result v6

    .line 135
    sget-object v7, Lxo0;->W:Luo0;

    .line 136
    .line 137
    iget-char v7, v7, Luo0;->a:C

    .line 138
    .line 139
    if-ne v5, v7, :cond_2

    .line 140
    .line 141
    invoke-virtual {p1}, Lso0;->readShort()S

    .line 142
    .line 143
    .line 144
    move-result v2

    .line 145
    invoke-virtual {p1}, Lso0;->readShort()S

    .line 146
    .line 147
    .line 148
    move-result p1

    .line 149
    iget-object v4, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 150
    .line 151
    invoke-static {v2, v4}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 152
    .line 153
    .line 154
    move-result-object v4

    .line 155
    iget-object v5, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 156
    .line 157
    invoke-static {p1, v5}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 158
    .line 159
    .line 160
    move-result-object v5

    .line 161
    iget-object p0, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 162
    .line 163
    aget-object v6, p0, v3

    .line 164
    .line 165
    const-string v7, "ImageLength"

    .line 166
    .line 167
    invoke-virtual {v6, v7, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    aget-object p0, p0, v3

    .line 171
    .line 172
    const-string v3, "ImageWidth"

    .line 173
    .line 174
    invoke-virtual {p0, v3, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    if-eqz v1, :cond_3

    .line 178
    .line 179
    new-instance p0, Ljava/lang/StringBuilder;

    .line 180
    .line 181
    const-string v1, "Updated to length: "

    .line 182
    .line 183
    invoke-direct {p0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 187
    .line 188
    .line 189
    const-string v1, ", width: "

    .line 190
    .line 191
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 202
    .line 203
    .line 204
    return-void

    .line 205
    :cond_2
    invoke-virtual {p1, v6}, Lso0;->d(I)V

    .line 206
    .line 207
    .line 208
    add-int/lit8 v4, v4, 0x1

    .line 209
    .line 210
    goto :goto_0

    .line 211
    :cond_3
    return-void
.end method

.method public final l(Lwo0;)V
    .locals 3

    .line 1
    invoke-virtual {p0, p1}, Lxo0;->v(Lwo0;)V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-virtual {p0, p1, v0}, Lxo0;->z(Lwo0;I)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, p1, v0}, Lxo0;->J(Lwo0;I)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x5

    .line 12
    invoke-virtual {p0, p1, v0}, Lxo0;->J(Lwo0;I)V

    .line 13
    .line 14
    .line 15
    const/4 v0, 0x4

    .line 16
    invoke-virtual {p0, p1, v0}, Lxo0;->J(Lwo0;I)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lxo0;->K()V

    .line 20
    .line 21
    .line 22
    iget p1, p0, Lxo0;->d:I

    .line 23
    .line 24
    const/16 v0, 0x8

    .line 25
    .line 26
    if-ne p1, v0, :cond_0

    .line 27
    .line 28
    iget-object p1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 29
    .line 30
    const/4 v0, 0x1

    .line 31
    aget-object v1, p1, v0

    .line 32
    .line 33
    const-string v2, "MakerNote"

    .line 34
    .line 35
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    check-cast v1, Lto0;

    .line 40
    .line 41
    if-eqz v1, :cond_0

    .line 42
    .line 43
    new-instance v2, Lwo0;

    .line 44
    .line 45
    iget-object v1, v1, Lto0;->d:[B

    .line 46
    .line 47
    invoke-direct {v2, v1}, Lwo0;-><init>([B)V

    .line 48
    .line 49
    .line 50
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 51
    .line 52
    iput-object v1, v2, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 53
    .line 54
    const/4 v1, 0x6

    .line 55
    invoke-virtual {v2, v1}, Lso0;->d(I)V

    .line 56
    .line 57
    .line 58
    const/16 v1, 0x9

    .line 59
    .line 60
    invoke-virtual {p0, v2, v1}, Lxo0;->z(Lwo0;I)V

    .line 61
    .line 62
    .line 63
    aget-object p0, p1, v1

    .line 64
    .line 65
    const-string v1, "ColorSpace"

    .line 66
    .line 67
    invoke-virtual {p0, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    check-cast p0, Lto0;

    .line 72
    .line 73
    if-eqz p0, :cond_0

    .line 74
    .line 75
    aget-object p1, p1, v0

    .line 76
    .line 77
    invoke-virtual {p1, v1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    :cond_0
    return-void
.end method

.method public final m(Lwo0;)V
    .locals 5

    .line 1
    sget-boolean v0, Lxo0;->v:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v1, "getRw2Attributes starting with: "

    .line 8
    .line 9
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "ExifInterface"

    .line 20
    .line 21
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    :cond_0
    invoke-virtual {p0, p1}, Lxo0;->l(Lwo0;)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 28
    .line 29
    const/4 v0, 0x0

    .line 30
    aget-object v1, p1, v0

    .line 31
    .line 32
    const-string v2, "JpgFromRaw"

    .line 33
    .line 34
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    check-cast v1, Lto0;

    .line 39
    .line 40
    if-eqz v1, :cond_1

    .line 41
    .line 42
    new-instance v2, Lso0;

    .line 43
    .line 44
    iget-object v3, v1, Lto0;->d:[B

    .line 45
    .line 46
    invoke-direct {v2, v3}, Lso0;-><init>([B)V

    .line 47
    .line 48
    .line 49
    iget-wide v3, v1, Lto0;->c:J

    .line 50
    .line 51
    long-to-int v1, v3

    .line 52
    const/4 v3, 0x5

    .line 53
    invoke-virtual {p0, v2, v1, v3}, Lxo0;->g(Lso0;II)V

    .line 54
    .line 55
    .line 56
    :cond_1
    aget-object p0, p1, v0

    .line 57
    .line 58
    const-string v0, "ISO"

    .line 59
    .line 60
    invoke-virtual {p0, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    check-cast p0, Lto0;

    .line 65
    .line 66
    const/4 v0, 0x1

    .line 67
    aget-object v1, p1, v0

    .line 68
    .line 69
    const-string v2, "PhotographicSensitivity"

    .line 70
    .line 71
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    check-cast v1, Lto0;

    .line 76
    .line 77
    if-eqz p0, :cond_2

    .line 78
    .line 79
    if-nez v1, :cond_2

    .line 80
    .line 81
    aget-object p1, p1, v0

    .line 82
    .line 83
    invoke-virtual {p1, v2, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    :cond_2
    return-void
.end method

.method public final n(Lwo0;)Z
    .locals 7

    .line 1
    sget-object v0, Lxo0;->e0:[B

    .line 2
    .line 3
    array-length v1, v0

    .line 4
    new-array v1, v1, [B

    .line 5
    .line 6
    invoke-virtual {p1, v1}, Lso0;->readFully([B)V

    .line 7
    .line 8
    .line 9
    invoke-static {v1, v0}, Ljava/util/Arrays;->equals([B[B)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    const-string p0, "ExifInterface"

    .line 17
    .line 18
    const-string p1, "Given data is not EXIF-only."

    .line 19
    .line 20
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    return v2

    .line 24
    :cond_0
    const/16 v1, 0x400

    .line 25
    .line 26
    new-array v1, v1, [B

    .line 27
    .line 28
    move v3, v2

    .line 29
    :goto_0
    array-length v4, v1

    .line 30
    const/4 v5, 0x1

    .line 31
    if-ne v3, v4, :cond_1

    .line 32
    .line 33
    array-length v4, v1

    .line 34
    shl-int/2addr v4, v5

    .line 35
    invoke-static {v1, v4}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    :cond_1
    iget-object v4, p1, Lso0;->W:Ljava/io/DataInputStream;

    .line 40
    .line 41
    array-length v6, v1

    .line 42
    sub-int/2addr v6, v3

    .line 43
    invoke-virtual {v4, v1, v3, v6}, Ljava/io/DataInputStream;->read([BII)I

    .line 44
    .line 45
    .line 46
    move-result v4

    .line 47
    const/4 v6, -0x1

    .line 48
    if-eq v4, v6, :cond_2

    .line 49
    .line 50
    add-int/2addr v3, v4

    .line 51
    iget v5, p1, Lso0;->X:I

    .line 52
    .line 53
    add-int/2addr v5, v4

    .line 54
    iput v5, p1, Lso0;->X:I

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    invoke-static {v1, v3}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    array-length v0, v0

    .line 62
    iput v0, p0, Lxo0;->p:I

    .line 63
    .line 64
    invoke-virtual {p0, v2, p1}, Lxo0;->y(I[B)V

    .line 65
    .line 66
    .line 67
    return v5
.end method

.method public final o()[B
    .locals 10

    .line 1
    const-string v0, "Error closing fd."

    .line 2
    .line 3
    const-string v1, "ExifInterfaceUtils"

    .line 4
    .line 5
    const-string v2, "ExifInterface"

    .line 6
    .line 7
    iget-boolean v3, p0, Lxo0;->i:Z

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    if-eqz v3, :cond_5

    .line 11
    .line 12
    iget-object v3, p0, Lxo0;->n:[B

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    return-object v3

    .line 17
    :cond_0
    :try_start_0
    iget-object v3, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_4
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 18
    .line 19
    if-eqz v3, :cond_2

    .line 20
    .line 21
    :try_start_1
    invoke-virtual {v3}, Ljava/io/InputStream;->markSupported()Z

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    if-eqz v5, :cond_1

    .line 26
    .line 27
    invoke-virtual {v3}, Ljava/io/InputStream;->reset()V

    .line 28
    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_1
    const-string p0, "Cannot read thumbnail from inputstream without mark/reset support"

    .line 32
    .line 33
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    .line 35
    .line 36
    invoke-static {v3}, Lm04;->a(Ljava/io/Closeable;)V

    .line 37
    .line 38
    .line 39
    return-object v4

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    move-object v5, v4

    .line 42
    :goto_0
    move-object v4, v3

    .line 43
    goto/16 :goto_5

    .line 44
    .line 45
    :catch_0
    move-exception p0

    .line 46
    move-object v5, v4

    .line 47
    goto :goto_3

    .line 48
    :cond_2
    :try_start_2
    iget-object v3, p0, Lxo0;->a:Ljava/lang/String;

    .line 49
    .line 50
    if-eqz v3, :cond_3

    .line 51
    .line 52
    new-instance v3, Ljava/io/FileInputStream;

    .line 53
    .line 54
    iget-object v5, p0, Lxo0;->a:Ljava/lang/String;

    .line 55
    .line 56
    invoke-direct {v3, v5}, Ljava/io/FileInputStream;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    :goto_1
    move-object v5, v4

    .line 60
    goto :goto_2

    .line 61
    :cond_3
    iget-object v3, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 62
    .line 63
    invoke-static {v3}, Landroid/system/Os;->dup(Ljava/io/FileDescriptor;)Ljava/io/FileDescriptor;

    .line 64
    .line 65
    .line 66
    move-result-object v3
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_4
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 67
    :try_start_3
    sget v5, Landroid/system/OsConstants;->SEEK_SET:I

    .line 68
    .line 69
    const-wide/16 v6, 0x0

    .line 70
    .line 71
    invoke-static {v3, v6, v7, v5}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J

    .line 72
    .line 73
    .line 74
    new-instance v5, Ljava/io/FileInputStream;

    .line 75
    .line 76
    invoke-direct {v5, v3}, Ljava/io/FileInputStream;-><init>(Ljava/io/FileDescriptor;)V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 77
    .line 78
    .line 79
    move-object v9, v5

    .line 80
    move-object v5, v3

    .line 81
    move-object v3, v9

    .line 82
    :goto_2
    :try_start_4
    new-instance v6, Lso0;

    .line 83
    .line 84
    invoke-direct {v6, v3}, Lso0;-><init>(Ljava/io/InputStream;)V

    .line 85
    .line 86
    .line 87
    iget v7, p0, Lxo0;->l:I

    .line 88
    .line 89
    iget v8, p0, Lxo0;->p:I

    .line 90
    .line 91
    add-int/2addr v7, v8

    .line 92
    invoke-virtual {v6, v7}, Lso0;->d(I)V

    .line 93
    .line 94
    .line 95
    iget v7, p0, Lxo0;->m:I

    .line 96
    .line 97
    new-array v7, v7, [B

    .line 98
    .line 99
    invoke-virtual {v6, v7}, Lso0;->readFully([B)V

    .line 100
    .line 101
    .line 102
    iput-object v7, p0, Lxo0;->n:[B
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 103
    .line 104
    invoke-static {v3}, Lm04;->a(Ljava/io/Closeable;)V

    .line 105
    .line 106
    .line 107
    if-eqz v5, :cond_4

    .line 108
    .line 109
    :try_start_5
    invoke-static {v5}, Landroid/system/Os;->close(Ljava/io/FileDescriptor;)V
    :try_end_5
    .catch Landroid/system/ErrnoException; {:try_start_5 .. :try_end_5} :catch_1

    .line 110
    .line 111
    .line 112
    return-object v7

    .line 113
    :catch_1
    move-exception p0

    .line 114
    invoke-static {v1, v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 115
    .line 116
    .line 117
    :cond_4
    return-object v7

    .line 118
    :catch_2
    move-exception p0

    .line 119
    goto :goto_3

    .line 120
    :catchall_1
    move-exception p0

    .line 121
    move-object v5, v3

    .line 122
    goto :goto_5

    .line 123
    :catch_3
    move-exception p0

    .line 124
    move-object v5, v3

    .line 125
    move-object v3, v4

    .line 126
    goto :goto_3

    .line 127
    :catchall_2
    move-exception p0

    .line 128
    move-object v5, v4

    .line 129
    goto :goto_5

    .line 130
    :catch_4
    move-exception p0

    .line 131
    move-object v3, v4

    .line 132
    move-object v5, v3

    .line 133
    :goto_3
    :try_start_6
    const-string v6, "Encountered exception while getting thumbnail"

    .line 134
    .line 135
    invoke-static {v2, v6, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 136
    .line 137
    .line 138
    invoke-static {v3}, Lm04;->a(Ljava/io/Closeable;)V

    .line 139
    .line 140
    .line 141
    if-eqz v5, :cond_5

    .line 142
    .line 143
    :try_start_7
    invoke-static {v5}, Landroid/system/Os;->close(Ljava/io/FileDescriptor;)V
    :try_end_7
    .catch Landroid/system/ErrnoException; {:try_start_7 .. :try_end_7} :catch_5

    .line 144
    .line 145
    .line 146
    goto :goto_4

    .line 147
    :catch_5
    move-exception p0

    .line 148
    invoke-static {v1, v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 149
    .line 150
    .line 151
    :cond_5
    :goto_4
    return-object v4

    .line 152
    :catchall_3
    move-exception p0

    .line 153
    goto :goto_0

    .line 154
    :goto_5
    invoke-static {v4}, Lm04;->a(Ljava/io/Closeable;)V

    .line 155
    .line 156
    .line 157
    if-eqz v5, :cond_6

    .line 158
    .line 159
    :try_start_8
    invoke-static {v5}, Landroid/system/Os;->close(Ljava/io/FileDescriptor;)V
    :try_end_8
    .catch Landroid/system/ErrnoException; {:try_start_8 .. :try_end_8} :catch_6

    .line 160
    .line 161
    .line 162
    goto :goto_6

    .line 163
    :catch_6
    move-exception v2

    .line 164
    invoke-static {v1, v0, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 165
    .line 166
    .line 167
    :cond_6
    :goto_6
    throw p0
.end method

.method public final p(Lso0;)V
    .locals 5

    .line 1
    sget-boolean v0, Lxo0;->v:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v1, "getWebpAttributes starting with: "

    .line 8
    .line 9
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "ExifInterface"

    .line 20
    .line 21
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    :cond_0
    sget-object v0, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 25
    .line 26
    iput-object v0, p1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 27
    .line 28
    sget-object v0, Lxo0;->K:[B

    .line 29
    .line 30
    array-length v0, v0

    .line 31
    invoke-virtual {p1, v0}, Lso0;->d(I)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Lso0;->readInt()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    add-int/lit8 v0, v0, 0x8

    .line 39
    .line 40
    sget-object v1, Lxo0;->L:[B

    .line 41
    .line 42
    array-length v2, v1

    .line 43
    invoke-virtual {p1, v2}, Lso0;->d(I)V

    .line 44
    .line 45
    .line 46
    array-length v1, v1

    .line 47
    add-int/lit8 v1, v1, 0x8

    .line 48
    .line 49
    :goto_0
    const/4 v2, 0x4

    .line 50
    :try_start_0
    new-array v2, v2, [B

    .line 51
    .line 52
    invoke-virtual {p1, v2}, Lso0;->readFully([B)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p1}, Lso0;->readInt()I

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    add-int/lit8 v1, v1, 0x8

    .line 60
    .line 61
    sget-object v4, Lxo0;->M:[B

    .line 62
    .line 63
    invoke-static {v4, v2}, Ljava/util/Arrays;->equals([B[B)Z

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-eqz v2, :cond_2

    .line 68
    .line 69
    new-array v0, v3, [B

    .line 70
    .line 71
    invoke-virtual {p1, v0}, Lso0;->readFully([B)V

    .line 72
    .line 73
    .line 74
    sget-object p1, Lxo0;->e0:[B

    .line 75
    .line 76
    invoke-static {v0, p1}, Lm04;->e([B[B)Z

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    if-eqz v2, :cond_1

    .line 81
    .line 82
    array-length p1, p1

    .line 83
    invoke-static {v0, p1, v3}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    :cond_1
    iput v1, p0, Lxo0;->p:I

    .line 88
    .line 89
    const/4 p1, 0x0

    .line 90
    invoke-virtual {p0, p1, v0}, Lxo0;->y(I[B)V

    .line 91
    .line 92
    .line 93
    new-instance p1, Lso0;

    .line 94
    .line 95
    invoke-direct {p1, v0}, Lso0;-><init>([B)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p0, p1}, Lxo0;->H(Lso0;)V

    .line 99
    .line 100
    .line 101
    return-void

    .line 102
    :cond_2
    rem-int/lit8 v2, v3, 0x2

    .line 103
    .line 104
    const/4 v4, 0x1

    .line 105
    if-ne v2, v4, :cond_3

    .line 106
    .line 107
    add-int/lit8 v3, v3, 0x1

    .line 108
    .line 109
    :cond_3
    add-int/2addr v1, v3

    .line 110
    if-ne v1, v0, :cond_4

    .line 111
    .line 112
    return-void

    .line 113
    :cond_4
    if-gt v1, v0, :cond_5

    .line 114
    .line 115
    invoke-virtual {p1, v3}, Lso0;->d(I)V

    .line 116
    .line 117
    .line 118
    goto :goto_0

    .line 119
    :cond_5
    new-instance p0, Ljava/io/IOException;

    .line 120
    .line 121
    const-string p1, "Encountered WebP file with invalid chunk size"

    .line 122
    .line 123
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    throw p0
    :try_end_0
    .catch Ljava/io/EOFException; {:try_start_0 .. :try_end_0} :catch_0

    .line 127
    :catch_0
    move-exception p0

    .line 128
    new-instance p1, Ljava/io/IOException;

    .line 129
    .line 130
    const-string v0, "Encountered corrupt WebP file."

    .line 131
    .line 132
    invoke-direct {p1, v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 133
    .line 134
    .line 135
    throw p1
.end method

.method public final r(Lso0;Ljava/util/HashMap;)V
    .locals 3

    .line 1
    const-string v0, "JPEGInterchangeFormat"

    .line 2
    .line 3
    invoke-virtual {p2, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lto0;

    .line 8
    .line 9
    const-string v1, "JPEGInterchangeFormatLength"

    .line 10
    .line 11
    invoke-virtual {p2, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    check-cast p2, Lto0;

    .line 16
    .line 17
    if-eqz v0, :cond_3

    .line 18
    .line 19
    if-eqz p2, :cond_3

    .line 20
    .line 21
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 28
    .line 29
    invoke-virtual {p2, v1}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    iget v1, p0, Lxo0;->d:I

    .line 34
    .line 35
    const/4 v2, 0x7

    .line 36
    if-ne v1, v2, :cond_0

    .line 37
    .line 38
    iget v1, p0, Lxo0;->q:I

    .line 39
    .line 40
    add-int/2addr v0, v1

    .line 41
    :cond_0
    if-lez v0, :cond_2

    .line 42
    .line 43
    if-lez p2, :cond_2

    .line 44
    .line 45
    const/4 v1, 0x1

    .line 46
    iput-boolean v1, p0, Lxo0;->i:Z

    .line 47
    .line 48
    iget-object v1, p0, Lxo0;->a:Ljava/lang/String;

    .line 49
    .line 50
    if-nez v1, :cond_1

    .line 51
    .line 52
    iget-object v1, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;

    .line 53
    .line 54
    if-nez v1, :cond_1

    .line 55
    .line 56
    iget-object v1, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 57
    .line 58
    if-nez v1, :cond_1

    .line 59
    .line 60
    new-array v1, p2, [B

    .line 61
    .line 62
    invoke-virtual {p1, v0}, Lso0;->d(I)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p1, v1}, Lso0;->readFully([B)V

    .line 66
    .line 67
    .line 68
    iput-object v1, p0, Lxo0;->n:[B

    .line 69
    .line 70
    :cond_1
    iput v0, p0, Lxo0;->l:I

    .line 71
    .line 72
    iput p2, p0, Lxo0;->m:I

    .line 73
    .line 74
    :cond_2
    sget-boolean p0, Lxo0;->v:Z

    .line 75
    .line 76
    if-eqz p0, :cond_3

    .line 77
    .line 78
    new-instance p0, Ljava/lang/StringBuilder;

    .line 79
    .line 80
    const-string p1, "Setting thumbnail attributes with offset: "

    .line 81
    .line 82
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    const-string p1, ", length: "

    .line 89
    .line 90
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    const-string p1, "ExifInterface"

    .line 101
    .line 102
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 103
    .line 104
    .line 105
    :cond_3
    return-void
.end method

.method public final s(Ljava/lang/String;)V
    .locals 5

    .line 1
    if-eqz p1, :cond_2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    iput-object v0, p0, Lxo0;->c:Landroid/content/res/AssetManager$AssetInputStream;

    .line 5
    .line 6
    iput-object p1, p0, Lxo0;->a:Ljava/lang/String;

    .line 7
    .line 8
    :try_start_0
    new-instance v1, Ljava/io/FileInputStream;

    .line 9
    .line 10
    invoke-direct {v1, p1}, Ljava/io/FileInputStream;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 11
    .line 12
    .line 13
    :try_start_1
    invoke-virtual {v1}, Ljava/io/FileInputStream;->getFD()Ljava/io/FileDescriptor;

    .line 14
    .line 15
    .line 16
    move-result-object p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    :try_start_2
    sget v2, Landroid/system/OsConstants;->SEEK_CUR:I

    .line 18
    .line 19
    const-wide/16 v3, 0x0

    .line 20
    .line 21
    invoke-static {p1, v3, v4, v2}, Landroid/system/Os;->lseek(Ljava/io/FileDescriptor;JI)J
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 22
    .line 23
    .line 24
    const/4 p1, 0x1

    .line 25
    goto :goto_0

    .line 26
    :catch_0
    :try_start_3
    sget-boolean p1, Lxo0;->v:Z

    .line 27
    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    const-string p1, "ExifInterface"

    .line 31
    .line 32
    const-string v2, "The file descriptor for the given input is not seekable"

    .line 33
    .line 34
    invoke-static {p1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    :cond_0
    const/4 p1, 0x0

    .line 38
    :goto_0
    if-eqz p1, :cond_1

    .line 39
    .line 40
    invoke-virtual {v1}, Ljava/io/FileInputStream;->getFD()Ljava/io/FileDescriptor;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    iput-object p1, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    iput-object v0, p0, Lxo0;->b:Ljava/io/FileDescriptor;

    .line 48
    .line 49
    :goto_1
    invoke-virtual {p0, v1}, Lxo0;->u(Ljava/io/InputStream;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 50
    .line 51
    .line 52
    invoke-static {v1}, Lm04;->a(Ljava/io/Closeable;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :goto_2
    move-object v0, v1

    .line 57
    goto :goto_3

    .line 58
    :catchall_0
    move-exception p0

    .line 59
    goto :goto_2

    .line 60
    :catchall_1
    move-exception p0

    .line 61
    :goto_3
    invoke-static {v0}, Lm04;->a(Ljava/io/Closeable;)V

    .line 62
    .line 63
    .line 64
    throw p0

    .line 65
    :cond_2
    const-string p0, "filename cannot be null"

    .line 66
    .line 67
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    return-void
.end method

.method public final t(Ljava/util/HashMap;)Z
    .locals 2

    .line 1
    const-string v0, "ImageLength"

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lto0;

    .line 8
    .line 9
    const-string v1, "ImageWidth"

    .line 10
    .line 11
    invoke-virtual {p1, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    check-cast p1, Lto0;

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    iget-object v1, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object p0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 28
    .line 29
    invoke-virtual {p1, p0}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    const/16 p1, 0x200

    .line 34
    .line 35
    if-gt v0, p1, :cond_0

    .line 36
    .line 37
    if-gt p0, p1, :cond_0

    .line 38
    .line 39
    const/4 p0, 0x1

    .line 40
    return p0

    .line 41
    :cond_0
    const/4 p0, 0x0

    .line 42
    return p0
.end method

.method public final u(Ljava/io/InputStream;)V
    .locals 8

    .line 1
    sget-boolean v0, Lxo0;->v:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    move v2, v1

    .line 5
    :goto_0
    :try_start_0
    sget-object v3, Lxo0;->X:[[Luo0;

    .line 6
    .line 7
    array-length v3, v3

    .line 8
    if-ge v2, v3, :cond_0

    .line 9
    .line 10
    iget-object v3, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 11
    .line 12
    new-instance v4, Ljava/util/HashMap;

    .line 13
    .line 14
    invoke-direct {v4}, Ljava/util/HashMap;-><init>()V

    .line 15
    .line 16
    .line 17
    aput-object v4, v3, v2
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    add-int/lit8 v2, v2, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    iget-boolean v2, p0, Lxo0;->e:Z

    .line 23
    .line 24
    if-nez v2, :cond_1

    .line 25
    .line 26
    :try_start_1
    new-instance v3, Ljava/io/BufferedInputStream;

    .line 27
    .line 28
    const/16 v4, 0x1388

    .line 29
    .line 30
    invoke-direct {v3, p1, v4}, Ljava/io/BufferedInputStream;-><init>(Ljava/io/InputStream;I)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, v3}, Lxo0;->h(Ljava/io/BufferedInputStream;)I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    iput p1, p0, Lxo0;->d:I

    .line 38
    .line 39
    move-object p1, v3

    .line 40
    :cond_1
    iget v3, p0, Lxo0;->d:I

    .line 41
    .line 42
    const/16 v4, 0xe

    .line 43
    .line 44
    const/16 v5, 0xd

    .line 45
    .line 46
    const/16 v6, 0x9

    .line 47
    .line 48
    const/4 v7, 0x4

    .line 49
    if-eq v3, v7, :cond_7

    .line 50
    .line 51
    if-eq v3, v6, :cond_7

    .line 52
    .line 53
    if-eq v3, v5, :cond_7

    .line 54
    .line 55
    if-eq v3, v4, :cond_7

    .line 56
    .line 57
    new-instance v1, Lwo0;

    .line 58
    .line 59
    invoke-direct {v1, p1}, Lwo0;-><init>(Ljava/io/InputStream;)V

    .line 60
    .line 61
    .line 62
    if-eqz v2, :cond_2

    .line 63
    .line 64
    invoke-virtual {p0, v1}, Lxo0;->n(Lwo0;)Z

    .line 65
    .line 66
    .line 67
    move-result p1
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 68
    if-nez p1, :cond_6

    .line 69
    .line 70
    invoke-virtual {p0}, Lxo0;->a()V

    .line 71
    .line 72
    .line 73
    if-eqz v0, :cond_e

    .line 74
    .line 75
    goto :goto_3

    .line 76
    :cond_2
    :try_start_2
    iget p1, p0, Lxo0;->d:I

    .line 77
    .line 78
    const/16 v2, 0xc

    .line 79
    .line 80
    if-eq p1, v2, :cond_5

    .line 81
    .line 82
    const/16 v2, 0xf

    .line 83
    .line 84
    if-eq p1, v2, :cond_5

    .line 85
    .line 86
    const/4 v2, 0x7

    .line 87
    if-ne p1, v2, :cond_3

    .line 88
    .line 89
    invoke-virtual {p0, v1}, Lxo0;->i(Lwo0;)V

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_3
    const/16 v2, 0xa

    .line 94
    .line 95
    if-ne p1, v2, :cond_4

    .line 96
    .line 97
    invoke-virtual {p0, v1}, Lxo0;->m(Lwo0;)V

    .line 98
    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_4
    invoke-virtual {p0, v1}, Lxo0;->l(Lwo0;)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_5
    invoke-virtual {p0, v1, p1}, Lxo0;->f(Lwo0;I)V

    .line 106
    .line 107
    .line 108
    :cond_6
    :goto_1
    iget p1, p0, Lxo0;->p:I

    .line 109
    .line 110
    int-to-long v2, p1

    .line 111
    invoke-virtual {v1, v2, v3}, Lwo0;->e(J)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p0, v1}, Lxo0;->H(Lso0;)V

    .line 115
    .line 116
    .line 117
    goto :goto_2

    .line 118
    :cond_7
    new-instance v2, Lso0;

    .line 119
    .line 120
    invoke-direct {v2, p1}, Lso0;-><init>(Ljava/io/InputStream;)V

    .line 121
    .line 122
    .line 123
    iget p1, p0, Lxo0;->d:I

    .line 124
    .line 125
    if-ne p1, v7, :cond_8

    .line 126
    .line 127
    invoke-virtual {p0, v2, v1, v1}, Lxo0;->g(Lso0;II)V

    .line 128
    .line 129
    .line 130
    goto :goto_2

    .line 131
    :cond_8
    if-ne p1, v5, :cond_9

    .line 132
    .line 133
    invoke-virtual {p0, v2}, Lxo0;->j(Lso0;)V

    .line 134
    .line 135
    .line 136
    goto :goto_2

    .line 137
    :cond_9
    if-ne p1, v6, :cond_a

    .line 138
    .line 139
    invoke-virtual {p0, v2}, Lxo0;->k(Lso0;)V

    .line 140
    .line 141
    .line 142
    goto :goto_2

    .line 143
    :cond_a
    if-ne p1, v4, :cond_b

    .line 144
    .line 145
    invoke-virtual {p0, v2}, Lxo0;->p(Lso0;)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 146
    .line 147
    .line 148
    :cond_b
    :goto_2
    invoke-virtual {p0}, Lxo0;->a()V

    .line 149
    .line 150
    .line 151
    if-eqz v0, :cond_e

    .line 152
    .line 153
    :goto_3
    invoke-virtual {p0}, Lxo0;->w()V

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :catch_0
    move-exception p1

    .line 158
    goto :goto_4

    .line 159
    :catch_1
    move-exception p1

    .line 160
    :goto_4
    if-eqz v0, :cond_d

    .line 161
    .line 162
    :try_start_3
    const-string v1, "ExifInterface"

    .line 163
    .line 164
    const-string v2, "Invalid image: ExifInterface got an unsupported image format file (ExifInterface supports JPEG and some RAW image formats only) or a corrupted JPEG file to ExifInterface."

    .line 165
    .line 166
    invoke-static {v1, v2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 167
    .line 168
    .line 169
    goto :goto_5

    .line 170
    :catchall_0
    move-exception p1

    .line 171
    invoke-virtual {p0}, Lxo0;->a()V

    .line 172
    .line 173
    .line 174
    if-eqz v0, :cond_c

    .line 175
    .line 176
    invoke-virtual {p0}, Lxo0;->w()V

    .line 177
    .line 178
    .line 179
    :cond_c
    throw p1

    .line 180
    :cond_d
    :goto_5
    invoke-virtual {p0}, Lxo0;->a()V

    .line 181
    .line 182
    .line 183
    if-eqz v0, :cond_e

    .line 184
    .line 185
    invoke-virtual {p0}, Lxo0;->w()V

    .line 186
    .line 187
    .line 188
    :cond_e
    return-void
.end method

.method public final v(Lwo0;)V
    .locals 2

    .line 1
    invoke-static {p1}, Lxo0;->x(Lso0;)Ljava/nio/ByteOrder;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iput-object v0, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 6
    .line 7
    iput-object v0, p1, Lso0;->Y:Ljava/nio/ByteOrder;

    .line 8
    .line 9
    invoke-virtual {p1}, Lso0;->readUnsignedShort()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    iget p0, p0, Lxo0;->d:I

    .line 14
    .line 15
    const/4 v1, 0x7

    .line 16
    if-eq p0, v1, :cond_0

    .line 17
    .line 18
    const/16 v1, 0xa

    .line 19
    .line 20
    if-eq p0, v1, :cond_0

    .line 21
    .line 22
    const/16 p0, 0x2a

    .line 23
    .line 24
    if-eq v0, p0, :cond_0

    .line 25
    .line 26
    const-string p0, "Invalid start code: "

    .line 27
    .line 28
    invoke-static {v0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-static {p1, p0}, Lkk;->q(Ljava/lang/Object;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    invoke-virtual {p1}, Lso0;->readInt()I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    const/16 v0, 0x8

    .line 41
    .line 42
    if-lt p0, v0, :cond_2

    .line 43
    .line 44
    add-int/lit8 p0, p0, -0x8

    .line 45
    .line 46
    if-lez p0, :cond_1

    .line 47
    .line 48
    invoke-virtual {p1, p0}, Lso0;->d(I)V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void

    .line 52
    :cond_2
    const-string p1, "Invalid first Ifd offset: "

    .line 53
    .line 54
    invoke-static {p0, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final w()V
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lxo0;->f:[Ljava/util/HashMap;

    .line 3
    .line 4
    array-length v2, v1

    .line 5
    if-ge v0, v2, :cond_1

    .line 6
    .line 7
    const-string v2, "The size of tag group["

    .line 8
    .line 9
    const-string v3, "]: "

    .line 10
    .line 11
    invoke-static {v2, v0, v3}, Lc70;->o(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    aget-object v3, v1, v0

    .line 16
    .line 17
    invoke-virtual {v3}, Ljava/util/HashMap;->size()I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    const-string v3, "ExifInterface"

    .line 29
    .line 30
    invoke-static {v3, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    aget-object v1, v1, v0

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    if-eqz v2, :cond_0

    .line 48
    .line 49
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    check-cast v2, Ljava/util/Map$Entry;

    .line 54
    .line 55
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v4

    .line 59
    check-cast v4, Lto0;

    .line 60
    .line 61
    new-instance v5, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    const-string v6, "tagName: "

    .line 64
    .line 65
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    check-cast v2, Ljava/lang/String;

    .line 73
    .line 74
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v2, ", tagType: "

    .line 78
    .line 79
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v4}, Lto0;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v2

    .line 86
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    const-string v2, ", tagValue: \'"

    .line 90
    .line 91
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    iget-object v2, p0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 95
    .line 96
    invoke-virtual {v4, v2}, Lto0;->j(Ljava/nio/ByteOrder;)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v2

    .line 100
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string v2, "\'"

    .line 104
    .line 105
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v2

    .line 112
    invoke-static {v3, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 113
    .line 114
    .line 115
    goto :goto_1

    .line 116
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 117
    .line 118
    goto :goto_0

    .line 119
    :cond_1
    return-void
.end method

.method public final y(I[B)V
    .locals 1

    .line 1
    new-instance v0, Lwo0;

    .line 2
    .line 3
    invoke-direct {v0, p2}, Lwo0;-><init>([B)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, v0}, Lxo0;->v(Lwo0;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0, p1}, Lxo0;->z(Lwo0;I)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final z(Lwo0;I)V
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    iget v3, v1, Lso0;->X:I

    .line 8
    .line 9
    iget v4, v1, Lso0;->a0:I

    .line 10
    .line 11
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    iget-object v5, v0, Lxo0;->g:Ljava/util/HashSet;

    .line 16
    .line 17
    invoke-virtual {v5, v3}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1}, Lso0;->readShort()S

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    const-string v6, "ExifInterface"

    .line 25
    .line 26
    sget-boolean v7, Lxo0;->v:Z

    .line 27
    .line 28
    if-eqz v7, :cond_0

    .line 29
    .line 30
    new-instance v8, Ljava/lang/StringBuilder;

    .line 31
    .line 32
    const-string v9, "numberOfDirectoryEntry: "

    .line 33
    .line 34
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v8, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v8

    .line 44
    invoke-static {v6, v8}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 45
    .line 46
    .line 47
    :cond_0
    if-lez v3, :cond_2d

    .line 48
    .line 49
    const/4 v9, 0x0

    .line 50
    :goto_0
    iget-object v12, v0, Lxo0;->f:[Ljava/util/HashMap;

    .line 51
    .line 52
    if-ge v9, v3, :cond_28

    .line 53
    .line 54
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 55
    .line 56
    .line 57
    move-result v14

    .line 58
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 59
    .line 60
    .line 61
    move-result v15

    .line 62
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 63
    .line 64
    .line 65
    move-result v8

    .line 66
    const-wide/16 v16, 0x0

    .line 67
    .line 68
    iget v10, v1, Lso0;->X:I

    .line 69
    .line 70
    int-to-long v10, v10

    .line 71
    const-wide/16 v18, 0x4

    .line 72
    .line 73
    add-long v10, v10, v18

    .line 74
    .line 75
    sget-object v20, Lxo0;->Z:[Ljava/util/HashMap;

    .line 76
    .line 77
    aget-object v13, v20, v2

    .line 78
    .line 79
    move/from16 v22, v3

    .line 80
    .line 81
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    invoke-virtual {v13, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v3

    .line 89
    check-cast v3, Luo0;

    .line 90
    .line 91
    if-eqz v7, :cond_2

    .line 92
    .line 93
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 94
    .line 95
    .line 96
    move-result-object v13

    .line 97
    move/from16 v23, v7

    .line 98
    .line 99
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object v7

    .line 103
    move/from16 v24, v9

    .line 104
    .line 105
    if-eqz v3, :cond_1

    .line 106
    .line 107
    iget-object v9, v3, Luo0;->b:Ljava/lang/String;

    .line 108
    .line 109
    :goto_1
    move-object/from16 v25, v12

    .line 110
    .line 111
    goto :goto_2

    .line 112
    :cond_1
    const/4 v9, 0x0

    .line 113
    goto :goto_1

    .line 114
    :goto_2
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 115
    .line 116
    .line 117
    move-result-object v12

    .line 118
    move-object/from16 v26, v5

    .line 119
    .line 120
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    filled-new-array {v13, v7, v9, v12, v5}, [Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v5

    .line 128
    const-string v7, "ifdType: %d, tagNumber: %d, tagName: %s, dataFormat: %d, numberOfComponents: %d"

    .line 129
    .line 130
    invoke-static {v7, v5}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v5

    .line 134
    invoke-static {v6, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 135
    .line 136
    .line 137
    goto :goto_3

    .line 138
    :cond_2
    move-object/from16 v26, v5

    .line 139
    .line 140
    move/from16 v23, v7

    .line 141
    .line 142
    move/from16 v24, v9

    .line 143
    .line 144
    move-object/from16 v25, v12

    .line 145
    .line 146
    :goto_3
    const/4 v9, 0x3

    .line 147
    const/4 v12, 0x7

    .line 148
    if-nez v3, :cond_4

    .line 149
    .line 150
    if-eqz v23, :cond_3

    .line 151
    .line 152
    new-instance v13, Ljava/lang/StringBuilder;

    .line 153
    .line 154
    const-string v7, "Skip the tag entry since tag number is not defined: "

    .line 155
    .line 156
    invoke-direct {v13, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object v7

    .line 166
    invoke-static {v6, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 167
    .line 168
    .line 169
    :cond_3
    :goto_4
    move-wide/from16 v27, v10

    .line 170
    .line 171
    goto/16 :goto_6

    .line 172
    .line 173
    :cond_4
    if-lez v15, :cond_f

    .line 174
    .line 175
    sget-object v7, Lxo0;->U:[I

    .line 176
    .line 177
    array-length v13, v7

    .line 178
    if-ge v15, v13, :cond_f

    .line 179
    .line 180
    iget-byte v13, v3, Luo0;->c:B

    .line 181
    .line 182
    if-eq v13, v12, :cond_b

    .line 183
    .line 184
    if-eq v15, v12, :cond_b

    .line 185
    .line 186
    if-eq v13, v15, :cond_b

    .line 187
    .line 188
    iget v12, v3, Luo0;->d:I

    .line 189
    .line 190
    if-eq v12, v15, :cond_b

    .line 191
    .line 192
    const/4 v5, 0x4

    .line 193
    if-eq v13, v5, :cond_5

    .line 194
    .line 195
    if-ne v12, v5, :cond_6

    .line 196
    .line 197
    :cond_5
    if-eq v15, v9, :cond_b

    .line 198
    .line 199
    :cond_6
    const/16 v5, 0x9

    .line 200
    .line 201
    if-eq v13, v5, :cond_7

    .line 202
    .line 203
    if-ne v12, v5, :cond_8

    .line 204
    .line 205
    :cond_7
    const/16 v5, 0x8

    .line 206
    .line 207
    if-eq v15, v5, :cond_b

    .line 208
    .line 209
    :cond_8
    const/16 v5, 0xc

    .line 210
    .line 211
    if-eq v13, v5, :cond_9

    .line 212
    .line 213
    if-ne v12, v5, :cond_a

    .line 214
    .line 215
    :cond_9
    const/16 v5, 0xb

    .line 216
    .line 217
    if-eq v15, v5, :cond_b

    .line 218
    .line 219
    :cond_a
    if-eqz v23, :cond_3

    .line 220
    .line 221
    new-instance v5, Ljava/lang/StringBuilder;

    .line 222
    .line 223
    const-string v7, "Skip the tag entry since data format ("

    .line 224
    .line 225
    invoke-direct {v5, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    sget-object v7, Lxo0;->T:[Ljava/lang/String;

    .line 229
    .line 230
    aget-object v7, v7, v15

    .line 231
    .line 232
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    const-string v7, ") is unexpected for tag: "

    .line 236
    .line 237
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 238
    .line 239
    .line 240
    iget-object v7, v3, Luo0;->b:Ljava/lang/String;

    .line 241
    .line 242
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 243
    .line 244
    .line 245
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 246
    .line 247
    .line 248
    move-result-object v5

    .line 249
    invoke-static {v6, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 250
    .line 251
    .line 252
    goto :goto_4

    .line 253
    :cond_b
    const/4 v5, 0x7

    .line 254
    if-ne v15, v5, :cond_c

    .line 255
    .line 256
    move v15, v13

    .line 257
    :cond_c
    int-to-long v12, v8

    .line 258
    aget v5, v7, v15

    .line 259
    .line 260
    move-wide/from16 v27, v10

    .line 261
    .line 262
    int-to-long v9, v5

    .line 263
    mul-long/2addr v12, v9

    .line 264
    cmp-long v5, v12, v16

    .line 265
    .line 266
    if-ltz v5, :cond_d

    .line 267
    .line 268
    const-wide/32 v9, 0x7fffffff

    .line 269
    .line 270
    .line 271
    cmp-long v5, v12, v9

    .line 272
    .line 273
    if-gtz v5, :cond_d

    .line 274
    .line 275
    const/4 v5, 0x1

    .line 276
    goto :goto_7

    .line 277
    :cond_d
    if-eqz v23, :cond_e

    .line 278
    .line 279
    new-instance v5, Ljava/lang/StringBuilder;

    .line 280
    .line 281
    const-string v9, "Skip the tag entry since the number of components is invalid: "

    .line 282
    .line 283
    invoke-direct {v5, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 284
    .line 285
    .line 286
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 287
    .line 288
    .line 289
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 290
    .line 291
    .line 292
    move-result-object v5

    .line 293
    invoke-static {v6, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 294
    .line 295
    .line 296
    :cond_e
    :goto_5
    const/4 v5, 0x0

    .line 297
    goto :goto_7

    .line 298
    :cond_f
    move-wide/from16 v27, v10

    .line 299
    .line 300
    if-eqz v23, :cond_10

    .line 301
    .line 302
    new-instance v5, Ljava/lang/StringBuilder;

    .line 303
    .line 304
    const-string v9, "Skip the tag entry since data format is invalid: "

    .line 305
    .line 306
    invoke-direct {v5, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 307
    .line 308
    .line 309
    invoke-virtual {v5, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 310
    .line 311
    .line 312
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v5

    .line 316
    invoke-static {v6, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 317
    .line 318
    .line 319
    :cond_10
    :goto_6
    move-wide/from16 v12, v16

    .line 320
    .line 321
    goto :goto_5

    .line 322
    :goto_7
    move-wide/from16 v10, v27

    .line 323
    .line 324
    if-nez v5, :cond_11

    .line 325
    .line 326
    invoke-virtual {v1, v10, v11}, Lwo0;->e(J)V

    .line 327
    .line 328
    .line 329
    move-object/from16 v10, v26

    .line 330
    .line 331
    goto/16 :goto_f

    .line 332
    .line 333
    :cond_11
    cmp-long v5, v12, v18

    .line 334
    .line 335
    const-string v9, "Compression"

    .line 336
    .line 337
    if-lez v5, :cond_15

    .line 338
    .line 339
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 340
    .line 341
    .line 342
    move-result v5

    .line 343
    if-eqz v23, :cond_12

    .line 344
    .line 345
    new-instance v7, Ljava/lang/StringBuilder;

    .line 346
    .line 347
    move/from16 v19, v14

    .line 348
    .line 349
    const-string v14, "seek to data offset: "

    .line 350
    .line 351
    invoke-direct {v7, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 352
    .line 353
    .line 354
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 355
    .line 356
    .line 357
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 358
    .line 359
    .line 360
    move-result-object v7

    .line 361
    invoke-static {v6, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 362
    .line 363
    .line 364
    goto :goto_8

    .line 365
    :cond_12
    move/from16 v19, v14

    .line 366
    .line 367
    :goto_8
    iget v7, v0, Lxo0;->d:I

    .line 368
    .line 369
    const/4 v14, 0x7

    .line 370
    if-ne v7, v14, :cond_13

    .line 371
    .line 372
    const-string v7, "MakerNote"

    .line 373
    .line 374
    iget-object v14, v3, Luo0;->b:Ljava/lang/String;

    .line 375
    .line 376
    invoke-virtual {v7, v14}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 377
    .line 378
    .line 379
    move-result v7

    .line 380
    if-eqz v7, :cond_14

    .line 381
    .line 382
    iput v5, v0, Lxo0;->q:I

    .line 383
    .line 384
    :cond_13
    move-object v14, v3

    .line 385
    move-wide/from16 v27, v10

    .line 386
    .line 387
    goto :goto_9

    .line 388
    :cond_14
    const/4 v7, 0x6

    .line 389
    if-ne v2, v7, :cond_13

    .line 390
    .line 391
    const-string v14, "ThumbnailImage"

    .line 392
    .line 393
    iget-object v7, v3, Luo0;->b:Ljava/lang/String;

    .line 394
    .line 395
    invoke-virtual {v14, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 396
    .line 397
    .line 398
    move-result v7

    .line 399
    if-eqz v7, :cond_13

    .line 400
    .line 401
    iput v5, v0, Lxo0;->r:I

    .line 402
    .line 403
    iput v8, v0, Lxo0;->s:I

    .line 404
    .line 405
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 406
    .line 407
    const/4 v14, 0x6

    .line 408
    invoke-static {v14, v7}, Lto0;->f(ILjava/nio/ByteOrder;)Lto0;

    .line 409
    .line 410
    .line 411
    move-result-object v7

    .line 412
    iget v14, v0, Lxo0;->r:I

    .line 413
    .line 414
    move-wide/from16 v27, v10

    .line 415
    .line 416
    int-to-long v10, v14

    .line 417
    iget-object v14, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 418
    .line 419
    invoke-static {v10, v11, v14}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 420
    .line 421
    .line 422
    move-result-object v10

    .line 423
    iget v11, v0, Lxo0;->s:I

    .line 424
    .line 425
    move-object v14, v3

    .line 426
    int-to-long v2, v11

    .line 427
    iget-object v11, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 428
    .line 429
    invoke-static {v2, v3, v11}, Lto0;->c(JLjava/nio/ByteOrder;)Lto0;

    .line 430
    .line 431
    .line 432
    move-result-object v2

    .line 433
    const/16 v21, 0x4

    .line 434
    .line 435
    aget-object v3, v25, v21

    .line 436
    .line 437
    invoke-virtual {v3, v9, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 438
    .line 439
    .line 440
    aget-object v3, v25, v21

    .line 441
    .line 442
    const-string v7, "JPEGInterchangeFormat"

    .line 443
    .line 444
    invoke-virtual {v3, v7, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 445
    .line 446
    .line 447
    aget-object v3, v25, v21

    .line 448
    .line 449
    const-string v7, "JPEGInterchangeFormatLength"

    .line 450
    .line 451
    invoke-virtual {v3, v7, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 452
    .line 453
    .line 454
    :goto_9
    int-to-long v2, v5

    .line 455
    invoke-virtual {v1, v2, v3}, Lwo0;->e(J)V

    .line 456
    .line 457
    .line 458
    goto :goto_a

    .line 459
    :cond_15
    move-wide/from16 v27, v10

    .line 460
    .line 461
    move/from16 v19, v14

    .line 462
    .line 463
    move-object v14, v3

    .line 464
    :goto_a
    sget-object v2, Lxo0;->c0:Ljava/util/HashMap;

    .line 465
    .line 466
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 467
    .line 468
    .line 469
    move-result-object v3

    .line 470
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 471
    .line 472
    .line 473
    move-result-object v2

    .line 474
    check-cast v2, Ljava/lang/Integer;

    .line 475
    .line 476
    if-eqz v23, :cond_16

    .line 477
    .line 478
    new-instance v3, Ljava/lang/StringBuilder;

    .line 479
    .line 480
    const-string v5, "nextIfdType: "

    .line 481
    .line 482
    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 483
    .line 484
    .line 485
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 486
    .line 487
    .line 488
    const-string v5, " byteCount: "

    .line 489
    .line 490
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 491
    .line 492
    .line 493
    invoke-virtual {v3, v12, v13}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 494
    .line 495
    .line 496
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 497
    .line 498
    .line 499
    move-result-object v3

    .line 500
    invoke-static {v6, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 501
    .line 502
    .line 503
    :cond_16
    if-eqz v2, :cond_21

    .line 504
    .line 505
    const/4 v7, 0x3

    .line 506
    if-eq v15, v7, :cond_1a

    .line 507
    .line 508
    const/4 v5, 0x4

    .line 509
    if-eq v15, v5, :cond_19

    .line 510
    .line 511
    const/16 v5, 0x8

    .line 512
    .line 513
    if-eq v15, v5, :cond_18

    .line 514
    .line 515
    const/16 v5, 0x9

    .line 516
    .line 517
    if-eq v15, v5, :cond_17

    .line 518
    .line 519
    const/16 v3, 0xd

    .line 520
    .line 521
    if-eq v15, v3, :cond_17

    .line 522
    .line 523
    const-wide/16 v7, -0x1

    .line 524
    .line 525
    goto :goto_c

    .line 526
    :cond_17
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 527
    .line 528
    .line 529
    move-result v3

    .line 530
    :goto_b
    int-to-long v7, v3

    .line 531
    goto :goto_c

    .line 532
    :cond_18
    invoke-virtual {v1}, Lso0;->readShort()S

    .line 533
    .line 534
    .line 535
    move-result v3

    .line 536
    goto :goto_b

    .line 537
    :cond_19
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 538
    .line 539
    .line 540
    move-result v3

    .line 541
    int-to-long v7, v3

    .line 542
    const-wide v9, 0xffffffffL

    .line 543
    .line 544
    .line 545
    .line 546
    .line 547
    and-long/2addr v7, v9

    .line 548
    goto :goto_c

    .line 549
    :cond_1a
    invoke-virtual {v1}, Lso0;->readUnsignedShort()I

    .line 550
    .line 551
    .line 552
    move-result v3

    .line 553
    goto :goto_b

    .line 554
    :goto_c
    if-eqz v23, :cond_1b

    .line 555
    .line 556
    invoke-static {v7, v8}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 557
    .line 558
    .line 559
    move-result-object v3

    .line 560
    iget-object v5, v14, Luo0;->b:Ljava/lang/String;

    .line 561
    .line 562
    filled-new-array {v3, v5}, [Ljava/lang/Object;

    .line 563
    .line 564
    .line 565
    move-result-object v3

    .line 566
    const-string v5, "Offset: %d, tagName: %s"

    .line 567
    .line 568
    invoke-static {v5, v3}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 569
    .line 570
    .line 571
    move-result-object v3

    .line 572
    invoke-static {v6, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 573
    .line 574
    .line 575
    :cond_1b
    cmp-long v3, v7, v16

    .line 576
    .line 577
    const-string v5, ")"

    .line 578
    .line 579
    const/4 v9, -0x1

    .line 580
    if-lez v3, :cond_1f

    .line 581
    .line 582
    if-eq v4, v9, :cond_1c

    .line 583
    .line 584
    int-to-long v10, v4

    .line 585
    cmp-long v3, v7, v10

    .line 586
    .line 587
    if-gez v3, :cond_1f

    .line 588
    .line 589
    :cond_1c
    long-to-int v3, v7

    .line 590
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 591
    .line 592
    .line 593
    move-result-object v3

    .line 594
    move-object/from16 v10, v26

    .line 595
    .line 596
    invoke-virtual {v10, v3}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 597
    .line 598
    .line 599
    move-result v3

    .line 600
    if-nez v3, :cond_1e

    .line 601
    .line 602
    invoke-virtual {v1, v7, v8}, Lwo0;->e(J)V

    .line 603
    .line 604
    .line 605
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 606
    .line 607
    .line 608
    move-result v2

    .line 609
    invoke-virtual {v0, v1, v2}, Lxo0;->z(Lwo0;I)V

    .line 610
    .line 611
    .line 612
    :cond_1d
    :goto_d
    move-wide/from16 v2, v27

    .line 613
    .line 614
    goto :goto_e

    .line 615
    :cond_1e
    if-eqz v23, :cond_1d

    .line 616
    .line 617
    new-instance v3, Ljava/lang/StringBuilder;

    .line 618
    .line 619
    const-string v9, "Skip jump into the IFD since it has already been read: IfdType "

    .line 620
    .line 621
    invoke-direct {v3, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 622
    .line 623
    .line 624
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 625
    .line 626
    .line 627
    const-string v2, " (at "

    .line 628
    .line 629
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 630
    .line 631
    .line 632
    invoke-virtual {v3, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 633
    .line 634
    .line 635
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 636
    .line 637
    .line 638
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 639
    .line 640
    .line 641
    move-result-object v2

    .line 642
    invoke-static {v6, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 643
    .line 644
    .line 645
    goto :goto_d

    .line 646
    :cond_1f
    move-object/from16 v10, v26

    .line 647
    .line 648
    if-eqz v23, :cond_1d

    .line 649
    .line 650
    const-string v2, "Skip jump into the IFD since its offset is invalid: "

    .line 651
    .line 652
    invoke-static {v2, v7, v8}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 653
    .line 654
    .line 655
    move-result-object v2

    .line 656
    if-eq v4, v9, :cond_20

    .line 657
    .line 658
    new-instance v3, Ljava/lang/StringBuilder;

    .line 659
    .line 660
    invoke-direct {v3, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 661
    .line 662
    .line 663
    const-string v2, " (total length: "

    .line 664
    .line 665
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 666
    .line 667
    .line 668
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 669
    .line 670
    .line 671
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 672
    .line 673
    .line 674
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 675
    .line 676
    .line 677
    move-result-object v2

    .line 678
    :cond_20
    invoke-static {v6, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 679
    .line 680
    .line 681
    goto :goto_d

    .line 682
    :goto_e
    invoke-virtual {v1, v2, v3}, Lwo0;->e(J)V

    .line 683
    .line 684
    .line 685
    goto :goto_f

    .line 686
    :cond_21
    move-object/from16 v10, v26

    .line 687
    .line 688
    move-wide/from16 v2, v27

    .line 689
    .line 690
    iget v5, v1, Lso0;->X:I

    .line 691
    .line 692
    iget v11, v0, Lxo0;->p:I

    .line 693
    .line 694
    add-int/2addr v5, v11

    .line 695
    long-to-int v11, v12

    .line 696
    new-array v11, v11, [B

    .line 697
    .line 698
    invoke-virtual {v1, v11}, Lso0;->readFully([B)V

    .line 699
    .line 700
    .line 701
    new-instance v16, Lto0;

    .line 702
    .line 703
    int-to-long v12, v5

    .line 704
    move/from16 v21, v8

    .line 705
    .line 706
    move-object/from16 v19, v11

    .line 707
    .line 708
    move-wide/from16 v17, v12

    .line 709
    .line 710
    move/from16 v20, v15

    .line 711
    .line 712
    invoke-direct/range {v16 .. v21}, Lto0;-><init>(J[BII)V

    .line 713
    .line 714
    .line 715
    move-object/from16 v5, v16

    .line 716
    .line 717
    aget-object v8, v25, p2

    .line 718
    .line 719
    iget-object v11, v14, Luo0;->b:Ljava/lang/String;

    .line 720
    .line 721
    invoke-virtual {v8, v11, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 722
    .line 723
    .line 724
    const-string v8, "DNGVersion"

    .line 725
    .line 726
    invoke-virtual {v8, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 727
    .line 728
    .line 729
    move-result v8

    .line 730
    if-eqz v8, :cond_22

    .line 731
    .line 732
    const/4 v7, 0x3

    .line 733
    iput v7, v0, Lxo0;->d:I

    .line 734
    .line 735
    :cond_22
    const-string v7, "Make"

    .line 736
    .line 737
    invoke-virtual {v7, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 738
    .line 739
    .line 740
    move-result v7

    .line 741
    if-nez v7, :cond_23

    .line 742
    .line 743
    const-string v7, "Model"

    .line 744
    .line 745
    invoke-virtual {v7, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 746
    .line 747
    .line 748
    move-result v7

    .line 749
    if-eqz v7, :cond_24

    .line 750
    .line 751
    :cond_23
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 752
    .line 753
    invoke-virtual {v5, v7}, Lto0;->j(Ljava/nio/ByteOrder;)Ljava/lang/String;

    .line 754
    .line 755
    .line 756
    move-result-object v7

    .line 757
    const-string v8, "PENTAX"

    .line 758
    .line 759
    invoke-virtual {v7, v8}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 760
    .line 761
    .line 762
    move-result v7

    .line 763
    if-nez v7, :cond_25

    .line 764
    .line 765
    :cond_24
    invoke-virtual {v9, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 766
    .line 767
    .line 768
    move-result v7

    .line 769
    if-eqz v7, :cond_26

    .line 770
    .line 771
    iget-object v7, v0, Lxo0;->h:Ljava/nio/ByteOrder;

    .line 772
    .line 773
    invoke-virtual {v5, v7}, Lto0;->i(Ljava/nio/ByteOrder;)I

    .line 774
    .line 775
    .line 776
    move-result v5

    .line 777
    const v7, 0xffff

    .line 778
    .line 779
    .line 780
    if-ne v5, v7, :cond_26

    .line 781
    .line 782
    :cond_25
    const/16 v5, 0x8

    .line 783
    .line 784
    iput v5, v0, Lxo0;->d:I

    .line 785
    .line 786
    :cond_26
    iget v5, v1, Lso0;->X:I

    .line 787
    .line 788
    int-to-long v7, v5

    .line 789
    cmp-long v5, v7, v2

    .line 790
    .line 791
    if-eqz v5, :cond_27

    .line 792
    .line 793
    invoke-virtual {v1, v2, v3}, Lwo0;->e(J)V

    .line 794
    .line 795
    .line 796
    :cond_27
    :goto_f
    add-int/lit8 v9, v24, 0x1

    .line 797
    .line 798
    int-to-short v9, v9

    .line 799
    move/from16 v2, p2

    .line 800
    .line 801
    move-object v5, v10

    .line 802
    move/from16 v3, v22

    .line 803
    .line 804
    move/from16 v7, v23

    .line 805
    .line 806
    goto/16 :goto_0

    .line 807
    .line 808
    :cond_28
    move-object v10, v5

    .line 809
    move/from16 v23, v7

    .line 810
    .line 811
    move-object/from16 v25, v12

    .line 812
    .line 813
    const-wide/16 v16, 0x0

    .line 814
    .line 815
    invoke-virtual {v1}, Lso0;->readInt()I

    .line 816
    .line 817
    .line 818
    move-result v2

    .line 819
    if-eqz v23, :cond_29

    .line 820
    .line 821
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 822
    .line 823
    .line 824
    move-result-object v3

    .line 825
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 826
    .line 827
    .line 828
    move-result-object v3

    .line 829
    const-string v4, "nextIfdOffset: %d"

    .line 830
    .line 831
    invoke-static {v4, v3}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 832
    .line 833
    .line 834
    move-result-object v3

    .line 835
    invoke-static {v6, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 836
    .line 837
    .line 838
    :cond_29
    int-to-long v3, v2

    .line 839
    cmp-long v5, v3, v16

    .line 840
    .line 841
    if-lez v5, :cond_2c

    .line 842
    .line 843
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 844
    .line 845
    .line 846
    move-result-object v5

    .line 847
    invoke-virtual {v10, v5}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 848
    .line 849
    .line 850
    move-result v5

    .line 851
    if-nez v5, :cond_2b

    .line 852
    .line 853
    invoke-virtual {v1, v3, v4}, Lwo0;->e(J)V

    .line 854
    .line 855
    .line 856
    const/4 v5, 0x4

    .line 857
    aget-object v2, v25, v5

    .line 858
    .line 859
    invoke-virtual {v2}, Ljava/util/HashMap;->isEmpty()Z

    .line 860
    .line 861
    .line 862
    move-result v2

    .line 863
    if-eqz v2, :cond_2a

    .line 864
    .line 865
    invoke-virtual {v0, v1, v5}, Lxo0;->z(Lwo0;I)V

    .line 866
    .line 867
    .line 868
    return-void

    .line 869
    :cond_2a
    const/4 v2, 0x5

    .line 870
    aget-object v3, v25, v2

    .line 871
    .line 872
    invoke-virtual {v3}, Ljava/util/HashMap;->isEmpty()Z

    .line 873
    .line 874
    .line 875
    move-result v3

    .line 876
    if-eqz v3, :cond_2d

    .line 877
    .line 878
    invoke-virtual {v0, v1, v2}, Lxo0;->z(Lwo0;I)V

    .line 879
    .line 880
    .line 881
    return-void

    .line 882
    :cond_2b
    if-eqz v23, :cond_2d

    .line 883
    .line 884
    new-instance v0, Ljava/lang/StringBuilder;

    .line 885
    .line 886
    const-string v1, "Stop reading file since re-reading an IFD may cause an infinite loop: "

    .line 887
    .line 888
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 889
    .line 890
    .line 891
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 892
    .line 893
    .line 894
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 895
    .line 896
    .line 897
    move-result-object v0

    .line 898
    invoke-static {v6, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 899
    .line 900
    .line 901
    return-void

    .line 902
    :cond_2c
    if-eqz v23, :cond_2d

    .line 903
    .line 904
    new-instance v0, Ljava/lang/StringBuilder;

    .line 905
    .line 906
    const-string v1, "Stop reading file since a wrong offset may cause an infinite loop: "

    .line 907
    .line 908
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 909
    .line 910
    .line 911
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 912
    .line 913
    .line 914
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 915
    .line 916
    .line 917
    move-result-object v0

    .line 918
    invoke-static {v6, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 919
    .line 920
    .line 921
    :cond_2d
    return-void
.end method
