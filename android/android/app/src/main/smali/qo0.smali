.class public final Lqo0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final b:[Lzo0;

.field public static final c:[[Lzo0;

.field public static final d:Ljava/util/HashSet;

.field public static final e:Ljava/lang/String;


# instance fields
.field public final a:Ljava/util/ArrayList;


# direct methods
.method static constructor <clinit>()V
    .locals 58

    .line 1
    new-instance v0, Lzo0;

    .line 2
    .line 3
    const/16 v1, 0x100

    .line 4
    .line 5
    const/4 v14, 0x3

    .line 6
    const/4 v15, 0x4

    .line 7
    const-string v2, "ImageWidth"

    .line 8
    .line 9
    invoke-direct {v0, v1, v14, v15, v2}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 10
    .line 11
    .line 12
    new-instance v1, Lzo0;

    .line 13
    .line 14
    const-string v2, "ImageLength"

    .line 15
    .line 16
    const/16 v3, 0x101

    .line 17
    .line 18
    invoke-direct {v1, v3, v14, v15, v2}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 19
    .line 20
    .line 21
    new-instance v2, Lzo0;

    .line 22
    .line 23
    const-string v3, "Make"

    .line 24
    .line 25
    const/16 v4, 0x10f

    .line 26
    .line 27
    const/4 v5, 0x2

    .line 28
    invoke-direct {v2, v3, v4, v5}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 29
    .line 30
    .line 31
    new-instance v3, Lzo0;

    .line 32
    .line 33
    const-string v4, "Model"

    .line 34
    .line 35
    const/16 v6, 0x110

    .line 36
    .line 37
    invoke-direct {v3, v4, v6, v5}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 38
    .line 39
    .line 40
    new-instance v4, Lzo0;

    .line 41
    .line 42
    const-string v6, "Orientation"

    .line 43
    .line 44
    const/16 v7, 0x112

    .line 45
    .line 46
    invoke-direct {v4, v6, v7, v14}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    new-instance v6, Lzo0;

    .line 50
    .line 51
    const-string v7, "XResolution"

    .line 52
    .line 53
    const/16 v8, 0x11a

    .line 54
    .line 55
    const/4 v9, 0x5

    .line 56
    invoke-direct {v6, v7, v8, v9}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    move-object v7, v6

    .line 60
    new-instance v6, Lzo0;

    .line 61
    .line 62
    const-string v8, "YResolution"

    .line 63
    .line 64
    const/16 v10, 0x11b

    .line 65
    .line 66
    invoke-direct {v6, v8, v10, v9}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    move-object v8, v7

    .line 70
    new-instance v7, Lzo0;

    .line 71
    .line 72
    const-string v10, "ResolutionUnit"

    .line 73
    .line 74
    const/16 v11, 0x128

    .line 75
    .line 76
    invoke-direct {v7, v10, v11, v14}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 77
    .line 78
    .line 79
    move-object v10, v8

    .line 80
    new-instance v8, Lzo0;

    .line 81
    .line 82
    const-string v11, "Software"

    .line 83
    .line 84
    const/16 v12, 0x131

    .line 85
    .line 86
    invoke-direct {v8, v11, v12, v5}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 87
    .line 88
    .line 89
    new-instance v9, Lzo0;

    .line 90
    .line 91
    const-string v12, "DateTime"

    .line 92
    .line 93
    const/16 v13, 0x132

    .line 94
    .line 95
    invoke-direct {v9, v12, v13, v5}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 96
    .line 97
    .line 98
    move-object v5, v10

    .line 99
    new-instance v10, Lzo0;

    .line 100
    .line 101
    const-string v13, "YCbCrPositioning"

    .line 102
    .line 103
    const/16 v11, 0x213

    .line 104
    .line 105
    invoke-direct {v10, v13, v11, v14}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 106
    .line 107
    .line 108
    new-instance v11, Lzo0;

    .line 109
    .line 110
    const-string v13, "SubIFDPointer"

    .line 111
    .line 112
    const/16 v14, 0x14a

    .line 113
    .line 114
    invoke-direct {v11, v13, v14, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 115
    .line 116
    .line 117
    new-instance v12, Lzo0;

    .line 118
    .line 119
    const-string v14, "ExifIFDPointer"

    .line 120
    .line 121
    move-object/from16 v17, v0

    .line 122
    .line 123
    const v0, 0x8769

    .line 124
    .line 125
    .line 126
    invoke-direct {v12, v14, v0, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 127
    .line 128
    .line 129
    move-object/from16 v18, v13

    .line 130
    .line 131
    new-instance v13, Lzo0;

    .line 132
    .line 133
    move-object/from16 v19, v14

    .line 134
    .line 135
    const-string v14, "GPSInfoIFDPointer"

    .line 136
    .line 137
    const v0, 0x8825

    .line 138
    .line 139
    .line 140
    invoke-direct {v13, v14, v0, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 141
    .line 142
    .line 143
    move-object/from16 v0, v17

    .line 144
    .line 145
    move-object/from16 v20, v18

    .line 146
    .line 147
    const/4 v15, 0x5

    .line 148
    filled-new-array/range {v0 .. v13}, [Lzo0;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    new-instance v1, Lzo0;

    .line 153
    .line 154
    const v2, 0x829a

    .line 155
    .line 156
    .line 157
    const-string v3, "ExposureTime"

    .line 158
    .line 159
    invoke-direct {v1, v3, v2, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 160
    .line 161
    .line 162
    new-instance v2, Lzo0;

    .line 163
    .line 164
    const v4, 0x829d

    .line 165
    .line 166
    .line 167
    const-string v5, "FNumber"

    .line 168
    .line 169
    invoke-direct {v2, v5, v4, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 170
    .line 171
    .line 172
    new-instance v4, Lzo0;

    .line 173
    .line 174
    const-string v6, "ExposureProgram"

    .line 175
    .line 176
    const v7, 0x8822

    .line 177
    .line 178
    .line 179
    const/4 v8, 0x3

    .line 180
    invoke-direct {v4, v6, v7, v8}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 181
    .line 182
    .line 183
    new-instance v6, Lzo0;

    .line 184
    .line 185
    const-string v7, "PhotographicSensitivity"

    .line 186
    .line 187
    const v9, 0x8827

    .line 188
    .line 189
    .line 190
    invoke-direct {v6, v7, v9, v8}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 191
    .line 192
    .line 193
    new-instance v7, Lzo0;

    .line 194
    .line 195
    const-string v9, "SensitivityType"

    .line 196
    .line 197
    const v10, 0x8830

    .line 198
    .line 199
    .line 200
    invoke-direct {v7, v9, v10, v8}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 201
    .line 202
    .line 203
    new-instance v8, Lzo0;

    .line 204
    .line 205
    const-string v9, "ExifVersion"

    .line 206
    .line 207
    const v10, 0x9000

    .line 208
    .line 209
    .line 210
    const/4 v12, 0x2

    .line 211
    invoke-direct {v8, v9, v10, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 212
    .line 213
    .line 214
    new-instance v9, Lzo0;

    .line 215
    .line 216
    const-string v10, "DateTimeOriginal"

    .line 217
    .line 218
    const v11, 0x9003

    .line 219
    .line 220
    .line 221
    invoke-direct {v9, v10, v11, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 222
    .line 223
    .line 224
    new-instance v10, Lzo0;

    .line 225
    .line 226
    const-string v11, "DateTimeDigitized"

    .line 227
    .line 228
    const v13, 0x9004

    .line 229
    .line 230
    .line 231
    invoke-direct {v10, v11, v13, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 232
    .line 233
    .line 234
    new-instance v11, Lzo0;

    .line 235
    .line 236
    const-string v12, "ComponentsConfiguration"

    .line 237
    .line 238
    const v13, 0x9101

    .line 239
    .line 240
    .line 241
    const/4 v15, 0x7

    .line 242
    invoke-direct {v11, v12, v13, v15}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 243
    .line 244
    .line 245
    new-instance v12, Lzo0;

    .line 246
    .line 247
    const-string v13, "ShutterSpeedValue"

    .line 248
    .line 249
    const v15, 0x9201

    .line 250
    .line 251
    .line 252
    move-object/from16 v21, v1

    .line 253
    .line 254
    const/16 v1, 0xa

    .line 255
    .line 256
    invoke-direct {v12, v13, v15, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 257
    .line 258
    .line 259
    new-instance v13, Lzo0;

    .line 260
    .line 261
    const-string v15, "ApertureValue"

    .line 262
    .line 263
    const v1, 0x9202

    .line 264
    .line 265
    .line 266
    move-object/from16 v22, v2

    .line 267
    .line 268
    const/4 v2, 0x5

    .line 269
    invoke-direct {v13, v15, v1, v2}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 270
    .line 271
    .line 272
    new-instance v1, Lzo0;

    .line 273
    .line 274
    const-string v2, "BrightnessValue"

    .line 275
    .line 276
    const v15, 0x9203

    .line 277
    .line 278
    .line 279
    move-object/from16 v23, v4

    .line 280
    .line 281
    const/16 v4, 0xa

    .line 282
    .line 283
    invoke-direct {v1, v2, v15, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 284
    .line 285
    .line 286
    new-instance v2, Lzo0;

    .line 287
    .line 288
    const-string v15, "ExposureBiasValue"

    .line 289
    .line 290
    move-object/from16 v32, v1

    .line 291
    .line 292
    const v1, 0x9204

    .line 293
    .line 294
    .line 295
    invoke-direct {v2, v15, v1, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 296
    .line 297
    .line 298
    new-instance v1, Lzo0;

    .line 299
    .line 300
    const-string v4, "MaxApertureValue"

    .line 301
    .line 302
    const v15, 0x9205

    .line 303
    .line 304
    .line 305
    move-object/from16 v33, v2

    .line 306
    .line 307
    const/4 v2, 0x5

    .line 308
    invoke-direct {v1, v4, v15, v2}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 309
    .line 310
    .line 311
    new-instance v2, Lzo0;

    .line 312
    .line 313
    const-string v4, "MeteringMode"

    .line 314
    .line 315
    const v15, 0x9207

    .line 316
    .line 317
    .line 318
    move-object/from16 v34, v1

    .line 319
    .line 320
    const/4 v1, 0x3

    .line 321
    invoke-direct {v2, v4, v15, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 322
    .line 323
    .line 324
    new-instance v4, Lzo0;

    .line 325
    .line 326
    const-string v15, "LightSource"

    .line 327
    .line 328
    move-object/from16 v35, v2

    .line 329
    .line 330
    const v2, 0x9208

    .line 331
    .line 332
    .line 333
    invoke-direct {v4, v15, v2, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 334
    .line 335
    .line 336
    new-instance v2, Lzo0;

    .line 337
    .line 338
    const-string v15, "Flash"

    .line 339
    .line 340
    move-object/from16 v36, v4

    .line 341
    .line 342
    const v4, 0x9209

    .line 343
    .line 344
    .line 345
    invoke-direct {v2, v15, v4, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 346
    .line 347
    .line 348
    new-instance v1, Lzo0;

    .line 349
    .line 350
    const-string v4, "FocalLength"

    .line 351
    .line 352
    const v15, 0x920a

    .line 353
    .line 354
    .line 355
    move-object/from16 v37, v2

    .line 356
    .line 357
    const/4 v2, 0x5

    .line 358
    invoke-direct {v1, v4, v15, v2}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 359
    .line 360
    .line 361
    new-instance v2, Lzo0;

    .line 362
    .line 363
    const-string v4, "SubSecTime"

    .line 364
    .line 365
    const v15, 0x9290

    .line 366
    .line 367
    .line 368
    move-object/from16 v38, v1

    .line 369
    .line 370
    const/4 v1, 0x2

    .line 371
    invoke-direct {v2, v4, v15, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 372
    .line 373
    .line 374
    new-instance v4, Lzo0;

    .line 375
    .line 376
    const-string v15, "SubSecTimeOriginal"

    .line 377
    .line 378
    move-object/from16 v39, v2

    .line 379
    .line 380
    const v2, 0x9291

    .line 381
    .line 382
    .line 383
    invoke-direct {v4, v15, v2, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 384
    .line 385
    .line 386
    new-instance v2, Lzo0;

    .line 387
    .line 388
    const-string v15, "SubSecTimeDigitized"

    .line 389
    .line 390
    move-object/from16 v40, v4

    .line 391
    .line 392
    const v4, 0x9292

    .line 393
    .line 394
    .line 395
    invoke-direct {v2, v15, v4, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 396
    .line 397
    .line 398
    new-instance v1, Lzo0;

    .line 399
    .line 400
    const-string v4, "FlashpixVersion"

    .line 401
    .line 402
    const v15, 0xa000

    .line 403
    .line 404
    .line 405
    move-object/from16 v41, v2

    .line 406
    .line 407
    const/4 v2, 0x7

    .line 408
    invoke-direct {v1, v4, v15, v2}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 409
    .line 410
    .line 411
    new-instance v2, Lzo0;

    .line 412
    .line 413
    const-string v4, "ColorSpace"

    .line 414
    .line 415
    const v15, 0xa001

    .line 416
    .line 417
    .line 418
    move-object/from16 v42, v1

    .line 419
    .line 420
    const/4 v1, 0x3

    .line 421
    invoke-direct {v2, v4, v15, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 422
    .line 423
    .line 424
    new-instance v4, Lzo0;

    .line 425
    .line 426
    const-string v15, "PixelXDimension"

    .line 427
    .line 428
    move-object/from16 v43, v2

    .line 429
    .line 430
    const v2, 0xa002

    .line 431
    .line 432
    .line 433
    move-object/from16 v24, v6

    .line 434
    .line 435
    const/4 v6, 0x4

    .line 436
    invoke-direct {v4, v2, v1, v6, v15}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 437
    .line 438
    .line 439
    new-instance v2, Lzo0;

    .line 440
    .line 441
    const-string v15, "PixelYDimension"

    .line 442
    .line 443
    move-object/from16 v44, v4

    .line 444
    .line 445
    const v4, 0xa003

    .line 446
    .line 447
    .line 448
    invoke-direct {v2, v4, v1, v6, v15}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 449
    .line 450
    .line 451
    new-instance v4, Lzo0;

    .line 452
    .line 453
    const-string v15, "InteroperabilityIFDPointer"

    .line 454
    .line 455
    const v1, 0xa005

    .line 456
    .line 457
    .line 458
    invoke-direct {v4, v15, v1, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 459
    .line 460
    .line 461
    new-instance v6, Lzo0;

    .line 462
    .line 463
    const-string v1, "FocalPlaneResolutionUnit"

    .line 464
    .line 465
    move-object/from16 v45, v2

    .line 466
    .line 467
    const v2, 0xa210

    .line 468
    .line 469
    .line 470
    move-object/from16 v46, v4

    .line 471
    .line 472
    const/4 v4, 0x3

    .line 473
    invoke-direct {v6, v1, v2, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 474
    .line 475
    .line 476
    new-instance v1, Lzo0;

    .line 477
    .line 478
    const-string v2, "SensingMethod"

    .line 479
    .line 480
    move-object/from16 v47, v6

    .line 481
    .line 482
    const v6, 0xa217

    .line 483
    .line 484
    .line 485
    invoke-direct {v1, v2, v6, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 486
    .line 487
    .line 488
    new-instance v2, Lzo0;

    .line 489
    .line 490
    const-string v4, "FileSource"

    .line 491
    .line 492
    const v6, 0xa300

    .line 493
    .line 494
    .line 495
    move-object/from16 v48, v1

    .line 496
    .line 497
    const/4 v1, 0x7

    .line 498
    invoke-direct {v2, v4, v6, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 499
    .line 500
    .line 501
    new-instance v4, Lzo0;

    .line 502
    .line 503
    const-string v6, "SceneType"

    .line 504
    .line 505
    move-object/from16 v49, v2

    .line 506
    .line 507
    const v2, 0xa301

    .line 508
    .line 509
    .line 510
    invoke-direct {v4, v6, v2, v1}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 511
    .line 512
    .line 513
    new-instance v1, Lzo0;

    .line 514
    .line 515
    const-string v2, "CustomRendered"

    .line 516
    .line 517
    const v6, 0xa401

    .line 518
    .line 519
    .line 520
    move-object/from16 v50, v4

    .line 521
    .line 522
    const/4 v4, 0x3

    .line 523
    invoke-direct {v1, v2, v6, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 524
    .line 525
    .line 526
    new-instance v2, Lzo0;

    .line 527
    .line 528
    const-string v6, "ExposureMode"

    .line 529
    .line 530
    move-object/from16 v51, v1

    .line 531
    .line 532
    const v1, 0xa402

    .line 533
    .line 534
    .line 535
    invoke-direct {v2, v6, v1, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 536
    .line 537
    .line 538
    new-instance v1, Lzo0;

    .line 539
    .line 540
    const-string v6, "WhiteBalance"

    .line 541
    .line 542
    move-object/from16 v52, v2

    .line 543
    .line 544
    const v2, 0xa403

    .line 545
    .line 546
    .line 547
    invoke-direct {v1, v6, v2, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 548
    .line 549
    .line 550
    new-instance v2, Lzo0;

    .line 551
    .line 552
    const-string v6, "SceneCaptureType"

    .line 553
    .line 554
    move-object/from16 v53, v1

    .line 555
    .line 556
    const v1, 0xa406

    .line 557
    .line 558
    .line 559
    invoke-direct {v2, v6, v1, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 560
    .line 561
    .line 562
    new-instance v1, Lzo0;

    .line 563
    .line 564
    const-string v6, "Contrast"

    .line 565
    .line 566
    move-object/from16 v54, v2

    .line 567
    .line 568
    const v2, 0xa408

    .line 569
    .line 570
    .line 571
    invoke-direct {v1, v6, v2, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 572
    .line 573
    .line 574
    new-instance v2, Lzo0;

    .line 575
    .line 576
    const-string v6, "Saturation"

    .line 577
    .line 578
    move-object/from16 v55, v1

    .line 579
    .line 580
    const v1, 0xa409

    .line 581
    .line 582
    .line 583
    invoke-direct {v2, v6, v1, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 584
    .line 585
    .line 586
    new-instance v1, Lzo0;

    .line 587
    .line 588
    const-string v6, "Sharpness"

    .line 589
    .line 590
    move-object/from16 v56, v2

    .line 591
    .line 592
    const v2, 0xa40a

    .line 593
    .line 594
    .line 595
    invoke-direct {v1, v6, v2, v4}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 596
    .line 597
    .line 598
    move-object/from16 v57, v1

    .line 599
    .line 600
    move-object/from16 v25, v7

    .line 601
    .line 602
    move-object/from16 v26, v8

    .line 603
    .line 604
    move-object/from16 v27, v9

    .line 605
    .line 606
    move-object/from16 v28, v10

    .line 607
    .line 608
    move-object/from16 v29, v11

    .line 609
    .line 610
    move-object/from16 v30, v12

    .line 611
    .line 612
    move-object/from16 v31, v13

    .line 613
    .line 614
    filled-new-array/range {v21 .. v57}, [Lzo0;

    .line 615
    .line 616
    .line 617
    move-result-object v1

    .line 618
    new-instance v2, Lzo0;

    .line 619
    .line 620
    const-string v4, "GPSVersionID"

    .line 621
    .line 622
    const/4 v6, 0x0

    .line 623
    const/4 v7, 0x1

    .line 624
    invoke-direct {v2, v4, v6, v7}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 625
    .line 626
    .line 627
    new-instance v4, Lzo0;

    .line 628
    .line 629
    const-string v6, "GPSLatitudeRef"

    .line 630
    .line 631
    const/4 v12, 0x2

    .line 632
    invoke-direct {v4, v6, v7, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 633
    .line 634
    .line 635
    new-instance v6, Lzo0;

    .line 636
    .line 637
    const-string v8, "GPSLatitude"

    .line 638
    .line 639
    const/16 v9, 0xa

    .line 640
    .line 641
    const/4 v11, 0x5

    .line 642
    invoke-direct {v6, v12, v11, v9, v8}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 643
    .line 644
    .line 645
    new-instance v8, Lzo0;

    .line 646
    .line 647
    const-string v10, "GPSLongitudeRef"

    .line 648
    .line 649
    const/4 v13, 0x3

    .line 650
    invoke-direct {v8, v10, v13, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 651
    .line 652
    .line 653
    new-instance v10, Lzo0;

    .line 654
    .line 655
    const-string v12, "GPSLongitude"

    .line 656
    .line 657
    const/4 v13, 0x4

    .line 658
    invoke-direct {v10, v13, v11, v9, v12}, Lzo0;-><init>(IIILjava/lang/String;)V

    .line 659
    .line 660
    .line 661
    new-instance v9, Lzo0;

    .line 662
    .line 663
    const-string v12, "GPSAltitudeRef"

    .line 664
    .line 665
    invoke-direct {v9, v12, v11, v7}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 666
    .line 667
    .line 668
    new-instance v12, Lzo0;

    .line 669
    .line 670
    const-string v13, "GPSAltitude"

    .line 671
    .line 672
    const/4 v7, 0x6

    .line 673
    invoke-direct {v12, v13, v7, v11}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 674
    .line 675
    .line 676
    new-instance v7, Lzo0;

    .line 677
    .line 678
    const-string v13, "GPSTimeStamp"

    .line 679
    .line 680
    move-object/from16 v21, v2

    .line 681
    .line 682
    const/4 v2, 0x7

    .line 683
    invoke-direct {v7, v13, v2, v11}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 684
    .line 685
    .line 686
    new-instance v2, Lzo0;

    .line 687
    .line 688
    const-string v11, "GPSSpeedRef"

    .line 689
    .line 690
    move-object/from16 v22, v4

    .line 691
    .line 692
    const/16 v4, 0xc

    .line 693
    .line 694
    move-object/from16 v23, v6

    .line 695
    .line 696
    const/4 v6, 0x2

    .line 697
    invoke-direct {v2, v11, v4, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 698
    .line 699
    .line 700
    new-instance v4, Lzo0;

    .line 701
    .line 702
    const-string v11, "GPSTrackRef"

    .line 703
    .line 704
    move-object/from16 v29, v2

    .line 705
    .line 706
    const/16 v2, 0xe

    .line 707
    .line 708
    invoke-direct {v4, v11, v2, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 709
    .line 710
    .line 711
    new-instance v2, Lzo0;

    .line 712
    .line 713
    const-string v11, "GPSImgDirectionRef"

    .line 714
    .line 715
    move-object/from16 v30, v4

    .line 716
    .line 717
    const/16 v4, 0x10

    .line 718
    .line 719
    invoke-direct {v2, v11, v4, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 720
    .line 721
    .line 722
    new-instance v4, Lzo0;

    .line 723
    .line 724
    const-string v11, "GPSDestBearingRef"

    .line 725
    .line 726
    move-object/from16 v31, v2

    .line 727
    .line 728
    const/16 v2, 0x17

    .line 729
    .line 730
    invoke-direct {v4, v11, v2, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 731
    .line 732
    .line 733
    new-instance v2, Lzo0;

    .line 734
    .line 735
    const-string v11, "GPSDestDistanceRef"

    .line 736
    .line 737
    move-object/from16 v32, v4

    .line 738
    .line 739
    const/16 v4, 0x19

    .line 740
    .line 741
    invoke-direct {v2, v11, v4, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 742
    .line 743
    .line 744
    move-object/from16 v33, v2

    .line 745
    .line 746
    move-object/from16 v28, v7

    .line 747
    .line 748
    move-object/from16 v24, v8

    .line 749
    .line 750
    move-object/from16 v26, v9

    .line 751
    .line 752
    move-object/from16 v25, v10

    .line 753
    .line 754
    move-object/from16 v27, v12

    .line 755
    .line 756
    filled-new-array/range {v21 .. v33}, [Lzo0;

    .line 757
    .line 758
    .line 759
    move-result-object v2

    .line 760
    new-instance v4, Lzo0;

    .line 761
    .line 762
    move-object/from16 v7, v20

    .line 763
    .line 764
    const/4 v6, 0x4

    .line 765
    const/16 v8, 0x14a

    .line 766
    .line 767
    invoke-direct {v4, v7, v8, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 768
    .line 769
    .line 770
    new-instance v7, Lzo0;

    .line 771
    .line 772
    move-object/from16 v8, v19

    .line 773
    .line 774
    const v9, 0x8769

    .line 775
    .line 776
    .line 777
    invoke-direct {v7, v8, v9, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 778
    .line 779
    .line 780
    new-instance v8, Lzo0;

    .line 781
    .line 782
    const v9, 0x8825

    .line 783
    .line 784
    .line 785
    invoke-direct {v8, v14, v9, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 786
    .line 787
    .line 788
    new-instance v9, Lzo0;

    .line 789
    .line 790
    const v10, 0xa005

    .line 791
    .line 792
    .line 793
    invoke-direct {v9, v15, v10, v6}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 794
    .line 795
    .line 796
    filled-new-array {v4, v7, v8, v9}, [Lzo0;

    .line 797
    .line 798
    .line 799
    move-result-object v4

    .line 800
    sput-object v4, Lqo0;->b:[Lzo0;

    .line 801
    .line 802
    new-instance v4, Lzo0;

    .line 803
    .line 804
    const-string v6, "InteroperabilityIndex"

    .line 805
    .line 806
    const/4 v7, 0x1

    .line 807
    const/4 v12, 0x2

    .line 808
    invoke-direct {v4, v6, v7, v12}, Lzo0;-><init>(Ljava/lang/String;II)V

    .line 809
    .line 810
    .line 811
    filled-new-array {v4}, [Lzo0;

    .line 812
    .line 813
    .line 814
    move-result-object v4

    .line 815
    filled-new-array {v0, v1, v2, v4}, [[Lzo0;

    .line 816
    .line 817
    .line 818
    move-result-object v0

    .line 819
    sput-object v0, Lqo0;->c:[[Lzo0;

    .line 820
    .line 821
    new-instance v0, Ljava/util/HashSet;

    .line 822
    .line 823
    filled-new-array {v5, v3, v13}, [Ljava/lang/String;

    .line 824
    .line 825
    .line 826
    move-result-object v1

    .line 827
    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 828
    .line 829
    .line 830
    move-result-object v1

    .line 831
    invoke-direct {v0, v1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 832
    .line 833
    .line 834
    sput-object v0, Lqo0;->d:Ljava/util/HashSet;

    .line 835
    .line 836
    new-instance v0, Ljava/lang/String;

    .line 837
    .line 838
    const/4 v6, 0x4

    .line 839
    new-array v1, v6, [B

    .line 840
    .line 841
    fill-array-data v1, :array_0

    .line 842
    .line 843
    .line 844
    sget-object v2, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 845
    .line 846
    invoke-direct {v0, v1, v2}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 847
    .line 848
    .line 849
    sput-object v0, Lqo0;->e:Ljava/lang/String;

    .line 850
    .line 851
    return-void

    .line 852
    nop

    .line 853
    :array_0
    .array-data 1
        0x1t
        0x2t
        0x3t
        0x0t
    .end array-data
.end method

.method public constructor <init>(Ljava/util/ArrayList;)V
    .locals 2

    .line 1
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, 0x4

    .line 11
    if-ne v0, v1, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v0, 0x0

    .line 16
    :goto_0
    const-string v1, "Malformed attributes list. Number of IFDs mismatch."

    .line 17
    .line 18
    invoke-static {v1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lqo0;->a:Ljava/util/ArrayList;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final a(I)Ljava/util/Map;
    .locals 3

    .line 1
    const-string v0, "Invalid IFD index: "

    .line 2
    .line 3
    const-string v1, ". Index should be between [0, EXIF_TAGS.length] "

    .line 4
    .line 5
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    const/4 v1, 0x0

    .line 10
    const/4 v2, 0x4

    .line 11
    invoke-static {p1, v1, v2, v0}, Lsv3;->c(IIILjava/lang/String;)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lqo0;->a:Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    check-cast p0, Ljava/util/Map;

    .line 21
    .line 22
    return-object p0
.end method
