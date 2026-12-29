.class public final enum Lsw3;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lph3;


# static fields
.field public static final enum X:Lsw3;

.field public static final enum Y:Lsw3;

.field public static final enum Z:Lsw3;

.field public static final synthetic a0:[Lsw3;


# instance fields
.field public final W:S


# direct methods
.method static constructor <clinit>()V
    .locals 57

    .line 1
    new-instance v1, Lsw3;

    .line 2
    .line 3
    const-string v0, "NO_ERROR"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, v0, v2, v2}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v1, Lsw3;->X:Lsw3;

    .line 10
    .line 11
    new-instance v2, Lsw3;

    .line 12
    .line 13
    const-string v0, "INCOMPATIBLE_INPUT"

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v2, v0, v3, v3}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    new-instance v3, Lsw3;

    .line 20
    .line 21
    const-string v0, "INCOMPATIBLE_OUTPUT"

    .line 22
    .line 23
    const/4 v4, 0x2

    .line 24
    invoke-direct {v3, v0, v4, v4}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 25
    .line 26
    .line 27
    new-instance v4, Lsw3;

    .line 28
    .line 29
    const-string v0, "INCOMPATIBLE_TFLITE_VERSION"

    .line 30
    .line 31
    const/4 v5, 0x3

    .line 32
    invoke-direct {v4, v0, v5, v5}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 33
    .line 34
    .line 35
    new-instance v5, Lsw3;

    .line 36
    .line 37
    const-string v0, "MISSING_OP"

    .line 38
    .line 39
    const/4 v6, 0x4

    .line 40
    invoke-direct {v5, v0, v6, v6}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 41
    .line 42
    .line 43
    new-instance v6, Lsw3;

    .line 44
    .line 45
    const-string v0, "DATA_TYPE_ERROR"

    .line 46
    .line 47
    const/4 v7, 0x5

    .line 48
    const/4 v8, 0x6

    .line 49
    invoke-direct {v6, v0, v7, v8}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 50
    .line 51
    .line 52
    new-instance v0, Lsw3;

    .line 53
    .line 54
    const-string v9, "TFLITE_INTERNAL_ERROR"

    .line 55
    .line 56
    const/4 v10, 0x7

    .line 57
    invoke-direct {v0, v9, v8, v10}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 58
    .line 59
    .line 60
    new-instance v8, Lsw3;

    .line 61
    .line 62
    const-string v9, "TFLITE_UNKNOWN_ERROR"

    .line 63
    .line 64
    const/16 v11, 0x8

    .line 65
    .line 66
    invoke-direct {v8, v9, v10, v11}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    new-instance v9, Lsw3;

    .line 70
    .line 71
    const-string v10, "MEDIAPIPE_ERROR"

    .line 72
    .line 73
    const/16 v12, 0x9

    .line 74
    .line 75
    invoke-direct {v9, v10, v11, v12}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 76
    .line 77
    .line 78
    new-instance v10, Lsw3;

    .line 79
    .line 80
    const-string v11, "TIME_OUT_FETCHING_MODEL_METADATA"

    .line 81
    .line 82
    invoke-direct {v10, v11, v12, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 83
    .line 84
    .line 85
    new-instance v11, Lsw3;

    .line 86
    .line 87
    const/16 v7, 0xa

    .line 88
    .line 89
    const/16 v12, 0x64

    .line 90
    .line 91
    const-string v13, "MODEL_NOT_DOWNLOADED"

    .line 92
    .line 93
    invoke-direct {v11, v13, v7, v12}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 94
    .line 95
    .line 96
    new-instance v12, Lsw3;

    .line 97
    .line 98
    const/16 v7, 0xb

    .line 99
    .line 100
    const/16 v13, 0x65

    .line 101
    .line 102
    const-string v14, "URI_EXPIRED"

    .line 103
    .line 104
    invoke-direct {v12, v14, v7, v13}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 105
    .line 106
    .line 107
    new-instance v13, Lsw3;

    .line 108
    .line 109
    const/16 v7, 0xc

    .line 110
    .line 111
    const/16 v14, 0x66

    .line 112
    .line 113
    const-string v15, "NO_NETWORK_CONNECTION"

    .line 114
    .line 115
    invoke-direct {v13, v15, v7, v14}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 116
    .line 117
    .line 118
    new-instance v14, Lsw3;

    .line 119
    .line 120
    const/16 v7, 0xd

    .line 121
    .line 122
    const/16 v15, 0x67

    .line 123
    .line 124
    move-object/from16 v16, v0

    .line 125
    .line 126
    const-string v0, "METERED_NETWORK"

    .line 127
    .line 128
    invoke-direct {v14, v0, v7, v15}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 129
    .line 130
    .line 131
    new-instance v15, Lsw3;

    .line 132
    .line 133
    const/16 v0, 0xe

    .line 134
    .line 135
    const/16 v7, 0x68

    .line 136
    .line 137
    move-object/from16 v17, v1

    .line 138
    .line 139
    const-string v1, "DOWNLOAD_FAILED"

    .line 140
    .line 141
    invoke-direct {v15, v1, v0, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 142
    .line 143
    .line 144
    sput-object v15, Lsw3;->Y:Lsw3;

    .line 145
    .line 146
    new-instance v0, Lsw3;

    .line 147
    .line 148
    const/16 v1, 0xf

    .line 149
    .line 150
    const/16 v7, 0x69

    .line 151
    .line 152
    move-object/from16 v18, v2

    .line 153
    .line 154
    const-string v2, "MODEL_INFO_DOWNLOAD_UNSUCCESSFUL_HTTP_STATUS"

    .line 155
    .line 156
    invoke-direct {v0, v2, v1, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 157
    .line 158
    .line 159
    new-instance v1, Lsw3;

    .line 160
    .line 161
    const/16 v2, 0x10

    .line 162
    .line 163
    const/16 v7, 0x6a

    .line 164
    .line 165
    move-object/from16 v19, v0

    .line 166
    .line 167
    const-string v0, "MODEL_INFO_DOWNLOAD_NO_HASH"

    .line 168
    .line 169
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 170
    .line 171
    .line 172
    new-instance v0, Lsw3;

    .line 173
    .line 174
    const/16 v2, 0x11

    .line 175
    .line 176
    const/16 v7, 0x6b

    .line 177
    .line 178
    move-object/from16 v20, v1

    .line 179
    .line 180
    const-string v1, "MODEL_INFO_DOWNLOAD_CONNECTION_FAILED"

    .line 181
    .line 182
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 183
    .line 184
    .line 185
    new-instance v1, Lsw3;

    .line 186
    .line 187
    const/16 v2, 0x12

    .line 188
    .line 189
    const/16 v7, 0x6c

    .line 190
    .line 191
    move-object/from16 v21, v0

    .line 192
    .line 193
    const-string v0, "NO_VALID_MODEL"

    .line 194
    .line 195
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 196
    .line 197
    .line 198
    new-instance v0, Lsw3;

    .line 199
    .line 200
    const/16 v2, 0x13

    .line 201
    .line 202
    const/16 v7, 0x6d

    .line 203
    .line 204
    move-object/from16 v22, v1

    .line 205
    .line 206
    const-string v1, "LOCAL_MODEL_INVALID"

    .line 207
    .line 208
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 209
    .line 210
    .line 211
    new-instance v1, Lsw3;

    .line 212
    .line 213
    const/16 v2, 0x14

    .line 214
    .line 215
    const/16 v7, 0x6e

    .line 216
    .line 217
    move-object/from16 v23, v0

    .line 218
    .line 219
    const-string v0, "REMOTE_MODEL_INVALID"

    .line 220
    .line 221
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 222
    .line 223
    .line 224
    new-instance v0, Lsw3;

    .line 225
    .line 226
    const/16 v2, 0x15

    .line 227
    .line 228
    const/16 v7, 0x6f

    .line 229
    .line 230
    move-object/from16 v24, v1

    .line 231
    .line 232
    const-string v1, "REMOTE_MODEL_LOADER_ERROR"

    .line 233
    .line 234
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 235
    .line 236
    .line 237
    new-instance v1, Lsw3;

    .line 238
    .line 239
    const/16 v2, 0x16

    .line 240
    .line 241
    const/16 v7, 0x70

    .line 242
    .line 243
    move-object/from16 v25, v0

    .line 244
    .line 245
    const-string v0, "REMOTE_MODEL_LOADER_LOADS_NO_MODEL"

    .line 246
    .line 247
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 248
    .line 249
    .line 250
    new-instance v0, Lsw3;

    .line 251
    .line 252
    const/16 v2, 0x17

    .line 253
    .line 254
    const/16 v7, 0x71

    .line 255
    .line 256
    move-object/from16 v26, v1

    .line 257
    .line 258
    const-string v1, "SMART_REPLY_LANG_ID_DETECTAION_FAILURE"

    .line 259
    .line 260
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 261
    .line 262
    .line 263
    new-instance v1, Lsw3;

    .line 264
    .line 265
    const/16 v2, 0x18

    .line 266
    .line 267
    const/16 v7, 0x72

    .line 268
    .line 269
    move-object/from16 v27, v0

    .line 270
    .line 271
    const-string v0, "MODEL_NOT_REGISTERED"

    .line 272
    .line 273
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 274
    .line 275
    .line 276
    new-instance v0, Lsw3;

    .line 277
    .line 278
    const/16 v2, 0x19

    .line 279
    .line 280
    const/16 v7, 0x73

    .line 281
    .line 282
    move-object/from16 v28, v1

    .line 283
    .line 284
    const-string v1, "MODEL_TYPE_MISUSE"

    .line 285
    .line 286
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 287
    .line 288
    .line 289
    new-instance v1, Lsw3;

    .line 290
    .line 291
    const/16 v2, 0x1a

    .line 292
    .line 293
    const/16 v7, 0x74

    .line 294
    .line 295
    move-object/from16 v29, v0

    .line 296
    .line 297
    const-string v0, "MODEL_HASH_MISMATCH"

    .line 298
    .line 299
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 300
    .line 301
    .line 302
    sput-object v1, Lsw3;->Z:Lsw3;

    .line 303
    .line 304
    new-instance v0, Lsw3;

    .line 305
    .line 306
    const/16 v2, 0x1b

    .line 307
    .line 308
    const/16 v7, 0xc9

    .line 309
    .line 310
    move-object/from16 v30, v1

    .line 311
    .line 312
    const-string v1, "OPTIONAL_MODULE_NOT_AVAILABLE"

    .line 313
    .line 314
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 315
    .line 316
    .line 317
    new-instance v1, Lsw3;

    .line 318
    .line 319
    const/16 v2, 0x1c

    .line 320
    .line 321
    const/16 v7, 0xca

    .line 322
    .line 323
    move-object/from16 v31, v0

    .line 324
    .line 325
    const-string v0, "OPTIONAL_MODULE_INIT_ERROR"

    .line 326
    .line 327
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 328
    .line 329
    .line 330
    new-instance v0, Lsw3;

    .line 331
    .line 332
    const/16 v2, 0x1d

    .line 333
    .line 334
    const/16 v7, 0xcb

    .line 335
    .line 336
    move-object/from16 v32, v1

    .line 337
    .line 338
    const-string v1, "OPTIONAL_MODULE_INFERENCE_ERROR"

    .line 339
    .line 340
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 341
    .line 342
    .line 343
    new-instance v1, Lsw3;

    .line 344
    .line 345
    const/16 v2, 0x1e

    .line 346
    .line 347
    const/16 v7, 0xcc

    .line 348
    .line 349
    move-object/from16 v33, v0

    .line 350
    .line 351
    const-string v0, "OPTIONAL_MODULE_RELEASE_ERROR"

    .line 352
    .line 353
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 354
    .line 355
    .line 356
    new-instance v0, Lsw3;

    .line 357
    .line 358
    const/16 v2, 0x1f

    .line 359
    .line 360
    const/16 v7, 0xcd

    .line 361
    .line 362
    move-object/from16 v34, v1

    .line 363
    .line 364
    const-string v1, "OPTIONAL_TFLITE_MODULE_INIT_ERROR"

    .line 365
    .line 366
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 367
    .line 368
    .line 369
    new-instance v1, Lsw3;

    .line 370
    .line 371
    const/16 v2, 0x20

    .line 372
    .line 373
    const/16 v7, 0xce

    .line 374
    .line 375
    move-object/from16 v35, v0

    .line 376
    .line 377
    const-string v0, "NATIVE_LIBRARY_LOAD_ERROR"

    .line 378
    .line 379
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 380
    .line 381
    .line 382
    new-instance v0, Lsw3;

    .line 383
    .line 384
    const/16 v2, 0x21

    .line 385
    .line 386
    const/16 v7, 0xcf

    .line 387
    .line 388
    move-object/from16 v36, v1

    .line 389
    .line 390
    const-string v1, "OPTIONAL_MODULE_CREATE_ERROR"

    .line 391
    .line 392
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 393
    .line 394
    .line 395
    new-instance v1, Lsw3;

    .line 396
    .line 397
    const/16 v2, 0x22

    .line 398
    .line 399
    const/16 v7, 0x12d

    .line 400
    .line 401
    move-object/from16 v37, v0

    .line 402
    .line 403
    const-string v0, "CAMERAX_SOURCE_ERROR"

    .line 404
    .line 405
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 406
    .line 407
    .line 408
    new-instance v0, Lsw3;

    .line 409
    .line 410
    const/16 v2, 0x23

    .line 411
    .line 412
    const/16 v7, 0x12e

    .line 413
    .line 414
    move-object/from16 v38, v1

    .line 415
    .line 416
    const-string v1, "CAMERA1_SOURCE_CANT_START_ERROR"

    .line 417
    .line 418
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 419
    .line 420
    .line 421
    new-instance v1, Lsw3;

    .line 422
    .line 423
    const/16 v2, 0x24

    .line 424
    .line 425
    const/16 v7, 0x12f

    .line 426
    .line 427
    move-object/from16 v39, v0

    .line 428
    .line 429
    const-string v0, "CAMERA1_SOURCE_NO_SUITABLE_SIZE_ERROR"

    .line 430
    .line 431
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 432
    .line 433
    .line 434
    new-instance v0, Lsw3;

    .line 435
    .line 436
    const/16 v2, 0x25

    .line 437
    .line 438
    const/16 v7, 0x130

    .line 439
    .line 440
    move-object/from16 v40, v1

    .line 441
    .line 442
    const-string v1, "CAMERA1_SOURCE_NO_SUITABLE_FPS_ERROR"

    .line 443
    .line 444
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 445
    .line 446
    .line 447
    new-instance v1, Lsw3;

    .line 448
    .line 449
    const/16 v2, 0x26

    .line 450
    .line 451
    const/16 v7, 0x131

    .line 452
    .line 453
    move-object/from16 v41, v0

    .line 454
    .line 455
    const-string v0, "CAMERA1_SOURCE_NO_BYTE_SOURCE_FOUND_ERROR"

    .line 456
    .line 457
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 458
    .line 459
    .line 460
    new-instance v0, Lsw3;

    .line 461
    .line 462
    const/16 v2, 0x27

    .line 463
    .line 464
    const/16 v7, 0x190

    .line 465
    .line 466
    move-object/from16 v42, v1

    .line 467
    .line 468
    const-string v1, "CODE_SCANNER_UNAVAILABLE"

    .line 469
    .line 470
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 471
    .line 472
    .line 473
    new-instance v1, Lsw3;

    .line 474
    .line 475
    const/16 v2, 0x28

    .line 476
    .line 477
    const/16 v7, 0x191

    .line 478
    .line 479
    move-object/from16 v43, v0

    .line 480
    .line 481
    const-string v0, "CODE_SCANNER_CANCELLED"

    .line 482
    .line 483
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 484
    .line 485
    .line 486
    new-instance v0, Lsw3;

    .line 487
    .line 488
    const/16 v2, 0x29

    .line 489
    .line 490
    const/16 v7, 0x192

    .line 491
    .line 492
    move-object/from16 v44, v1

    .line 493
    .line 494
    const-string v1, "CODE_SCANNER_CAMERA_PERMISSION_NOT_GRANTED"

    .line 495
    .line 496
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 497
    .line 498
    .line 499
    new-instance v1, Lsw3;

    .line 500
    .line 501
    const/16 v2, 0x2a

    .line 502
    .line 503
    const/16 v7, 0x193

    .line 504
    .line 505
    move-object/from16 v45, v0

    .line 506
    .line 507
    const-string v0, "CODE_SCANNER_APP_NAME_UNAVAILABLE"

    .line 508
    .line 509
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 510
    .line 511
    .line 512
    new-instance v0, Lsw3;

    .line 513
    .line 514
    const/16 v2, 0x2b

    .line 515
    .line 516
    const/16 v7, 0x194

    .line 517
    .line 518
    move-object/from16 v46, v1

    .line 519
    .line 520
    const-string v1, "CODE_SCANNER_TASK_IN_PROGRESS"

    .line 521
    .line 522
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 523
    .line 524
    .line 525
    new-instance v1, Lsw3;

    .line 526
    .line 527
    const/16 v2, 0x2c

    .line 528
    .line 529
    const/16 v7, 0x195

    .line 530
    .line 531
    move-object/from16 v47, v0

    .line 532
    .line 533
    const-string v0, "CODE_SCANNER_PIPELINE_INITIALIZATION_ERROR"

    .line 534
    .line 535
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 536
    .line 537
    .line 538
    new-instance v0, Lsw3;

    .line 539
    .line 540
    const/16 v2, 0x2d

    .line 541
    .line 542
    const/16 v7, 0x196

    .line 543
    .line 544
    move-object/from16 v48, v1

    .line 545
    .line 546
    const-string v1, "CODE_SCANNER_PIPELINE_INFERENCE_ERROR"

    .line 547
    .line 548
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 549
    .line 550
    .line 551
    new-instance v1, Lsw3;

    .line 552
    .line 553
    const/16 v2, 0x2e

    .line 554
    .line 555
    const/16 v7, 0x197

    .line 556
    .line 557
    move-object/from16 v49, v0

    .line 558
    .line 559
    const-string v0, "CODE_SCANNER_GOOGLE_PLAY_SERVICES_VERSION_TOO_OLD"

    .line 560
    .line 561
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 562
    .line 563
    .line 564
    new-instance v0, Lsw3;

    .line 565
    .line 566
    const/16 v2, 0x2f

    .line 567
    .line 568
    const/16 v7, 0x1f4

    .line 569
    .line 570
    move-object/from16 v50, v1

    .line 571
    .line 572
    const-string v1, "LOW_LIGHT_AUTO_EXPOSURE_COMPUTATION_FAILURE"

    .line 573
    .line 574
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 575
    .line 576
    .line 577
    new-instance v1, Lsw3;

    .line 578
    .line 579
    const/16 v2, 0x30

    .line 580
    .line 581
    const/16 v7, 0x1f5

    .line 582
    .line 583
    move-object/from16 v51, v0

    .line 584
    .line 585
    const-string v0, "LOW_LIGHT_IMAGE_CAPTURE_PROCESSING_FAILURE"

    .line 586
    .line 587
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 588
    .line 589
    .line 590
    new-instance v0, Lsw3;

    .line 591
    .line 592
    const/16 v2, 0x31

    .line 593
    .line 594
    const/16 v7, 0x258

    .line 595
    .line 596
    move-object/from16 v52, v1

    .line 597
    .line 598
    const-string v1, "PERMISSION_DENIED"

    .line 599
    .line 600
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 601
    .line 602
    .line 603
    new-instance v1, Lsw3;

    .line 604
    .line 605
    const/16 v2, 0x32

    .line 606
    .line 607
    const/16 v7, 0x259

    .line 608
    .line 609
    move-object/from16 v53, v0

    .line 610
    .line 611
    const-string v0, "CANCELLED"

    .line 612
    .line 613
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 614
    .line 615
    .line 616
    new-instance v0, Lsw3;

    .line 617
    .line 618
    const/16 v2, 0x33

    .line 619
    .line 620
    const/16 v7, 0x25a

    .line 621
    .line 622
    move-object/from16 v54, v1

    .line 623
    .line 624
    const-string v1, "GOOGLE_PLAY_SERVICES_VERSION_TOO_OLD"

    .line 625
    .line 626
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 627
    .line 628
    .line 629
    new-instance v1, Lsw3;

    .line 630
    .line 631
    const/16 v2, 0x34

    .line 632
    .line 633
    const/16 v7, 0x25b

    .line 634
    .line 635
    move-object/from16 v55, v0

    .line 636
    .line 637
    const-string v0, "LOW_MEMORY"

    .line 638
    .line 639
    invoke-direct {v1, v0, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 640
    .line 641
    .line 642
    new-instance v0, Lsw3;

    .line 643
    .line 644
    const/16 v2, 0x35

    .line 645
    .line 646
    const/16 v7, 0x270f

    .line 647
    .line 648
    move-object/from16 v56, v1

    .line 649
    .line 650
    const-string v1, "UNKNOWN_ERROR"

    .line 651
    .line 652
    invoke-direct {v0, v1, v2, v7}, Lsw3;-><init>(Ljava/lang/String;II)V

    .line 653
    .line 654
    .line 655
    move-object/from16 v7, v16

    .line 656
    .line 657
    move-object/from16 v1, v17

    .line 658
    .line 659
    move-object/from16 v2, v18

    .line 660
    .line 661
    move-object/from16 v16, v19

    .line 662
    .line 663
    move-object/from16 v17, v20

    .line 664
    .line 665
    move-object/from16 v18, v21

    .line 666
    .line 667
    move-object/from16 v19, v22

    .line 668
    .line 669
    move-object/from16 v20, v23

    .line 670
    .line 671
    move-object/from16 v21, v24

    .line 672
    .line 673
    move-object/from16 v22, v25

    .line 674
    .line 675
    move-object/from16 v23, v26

    .line 676
    .line 677
    move-object/from16 v24, v27

    .line 678
    .line 679
    move-object/from16 v25, v28

    .line 680
    .line 681
    move-object/from16 v26, v29

    .line 682
    .line 683
    move-object/from16 v27, v30

    .line 684
    .line 685
    move-object/from16 v28, v31

    .line 686
    .line 687
    move-object/from16 v29, v32

    .line 688
    .line 689
    move-object/from16 v30, v33

    .line 690
    .line 691
    move-object/from16 v31, v34

    .line 692
    .line 693
    move-object/from16 v32, v35

    .line 694
    .line 695
    move-object/from16 v33, v36

    .line 696
    .line 697
    move-object/from16 v34, v37

    .line 698
    .line 699
    move-object/from16 v35, v38

    .line 700
    .line 701
    move-object/from16 v36, v39

    .line 702
    .line 703
    move-object/from16 v37, v40

    .line 704
    .line 705
    move-object/from16 v38, v41

    .line 706
    .line 707
    move-object/from16 v39, v42

    .line 708
    .line 709
    move-object/from16 v40, v43

    .line 710
    .line 711
    move-object/from16 v41, v44

    .line 712
    .line 713
    move-object/from16 v42, v45

    .line 714
    .line 715
    move-object/from16 v43, v46

    .line 716
    .line 717
    move-object/from16 v44, v47

    .line 718
    .line 719
    move-object/from16 v45, v48

    .line 720
    .line 721
    move-object/from16 v46, v49

    .line 722
    .line 723
    move-object/from16 v47, v50

    .line 724
    .line 725
    move-object/from16 v48, v51

    .line 726
    .line 727
    move-object/from16 v49, v52

    .line 728
    .line 729
    move-object/from16 v50, v53

    .line 730
    .line 731
    move-object/from16 v51, v54

    .line 732
    .line 733
    move-object/from16 v52, v55

    .line 734
    .line 735
    move-object/from16 v53, v56

    .line 736
    .line 737
    move-object/from16 v54, v0

    .line 738
    .line 739
    filled-new-array/range {v1 .. v54}, [Lsw3;

    .line 740
    .line 741
    .line 742
    move-result-object v0

    .line 743
    sput-object v0, Lsw3;->a0:[Lsw3;

    .line 744
    .line 745
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-short p3, p0, Lsw3;->W:S

    .line 5
    .line 6
    return-void
.end method

.method public static values()[Lsw3;
    .locals 1

    .line 1
    sget-object v0, Lsw3;->a0:[Lsw3;

    .line 2
    .line 3
    invoke-virtual {v0}, [Lsw3;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lsw3;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final zza()I
    .locals 0

    .line 1
    iget-short p0, p0, Lsw3;->W:S

    .line 2
    .line 3
    return p0
.end method
