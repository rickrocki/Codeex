.class public final Lem0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldm0;


# instance fields
.field public final c:Ljava/lang/String;

.field public final d:Lf82;

.field public final e:Z

.field public final f:I

.field public final g:Ljava/util/LinkedHashMap;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lf82;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lem0;->c:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p2, p0, Lem0;->d:Lf82;

    .line 10
    .line 11
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p2, p0, Lem0;->g:Ljava/util/LinkedHashMap;

    .line 17
    .line 18
    :try_start_0
    invoke-static {p1}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result p1
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    const/4 p2, 0x1

    .line 23
    goto :goto_0

    .line 24
    :catch_0
    iget-object p1, p0, Lem0;->c:Ljava/lang/String;

    .line 25
    .line 26
    new-instance p2, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    const-string v0, "Camera id is not an integer:  "

    .line 29
    .line 30
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string p1, ", unable to create EncoderProfilesProviderAdapter."

    .line 37
    .line 38
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    const-string p2, "EncoderProfilesProviderAdapter"

    .line 46
    .line 47
    invoke-static {p2, p1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    const/4 p2, 0x0

    .line 51
    const/4 p1, -0x1

    .line 52
    :goto_0
    iput-boolean p2, p0, Lem0;->e:Z

    .line 53
    .line 54
    iput p1, p0, Lem0;->f:I

    .line 55
    .line 56
    return-void
.end method


# virtual methods
.method public final a(I)Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lem0;->e:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lem0;->b(I)Lfm0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public final b(I)Lfm0;
    .locals 21

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move/from16 v2, p1

    .line 4
    .line 5
    iget-boolean v0, v1, Lem0;->e:Z

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget v0, v1, Lem0;->f:I

    .line 11
    .line 12
    invoke-static {v0, v2}, Landroid/media/CamcorderProfile;->hasProfile(II)Z

    .line 13
    .line 14
    .line 15
    move-result v4

    .line 16
    if-nez v4, :cond_1

    .line 17
    .line 18
    :cond_0
    return-object v3

    .line 19
    :cond_1
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    iget-object v5, v1, Lem0;->g:Ljava/util/LinkedHashMap;

    .line 24
    .line 25
    invoke-interface {v5, v4}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    if-eqz v4, :cond_2

    .line 30
    .line 31
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v5, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    check-cast v0, Lfm0;

    .line 40
    .line 41
    return-object v0

    .line 42
    :cond_2
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 43
    .line 44
    const/4 v6, -0x1

    .line 45
    const-string v7, "EncoderProfilesProviderAdapter"

    .line 46
    .line 47
    const/16 v8, 0x1f

    .line 48
    .line 49
    if-lt v4, v8, :cond_6

    .line 50
    .line 51
    iget-object v9, v1, Lem0;->c:Ljava/lang/String;

    .line 52
    .line 53
    invoke-static {v2, v9}, La7;->b(ILjava/lang/String;)Landroid/media/EncoderProfiles;

    .line 54
    .line 55
    .line 56
    move-result-object v9

    .line 57
    if-eqz v9, :cond_b

    .line 58
    .line 59
    const-class v10, Landroidx/camera/camera2/compat/quirk/InvalidVideoProfilesQuirk;

    .line 60
    .line 61
    invoke-static {}, Lxe0;->a()Lf82;

    .line 62
    .line 63
    .line 64
    move-result-object v11

    .line 65
    invoke-virtual {v11, v10}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 66
    .line 67
    .line 68
    move-result-object v10

    .line 69
    if-eqz v10, :cond_3

    .line 70
    .line 71
    const-string v4, "EncoderProfiles contains invalid video profiles, use CamcorderProfile to create EncoderProfilesProxy."

    .line 72
    .line 73
    invoke-static {v7, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_3
    const/16 v10, 0x21

    .line 78
    .line 79
    if-lt v4, v10, :cond_4

    .line 80
    .line 81
    :try_start_0
    invoke-static {v9}, Lc1;->a(Landroid/media/EncoderProfiles;)Lie;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    goto/16 :goto_5

    .line 86
    .line 87
    :cond_4
    if-lt v4, v8, :cond_5

    .line 88
    .line 89
    invoke-static {v9}, La7;->a(Landroid/media/EncoderProfiles;)Lie;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    goto/16 :goto_5

    .line 94
    .line 95
    :cond_5
    new-instance v9, Ljava/lang/RuntimeException;

    .line 96
    .line 97
    new-instance v10, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string v11, "Unable to call from(EncoderProfiles) on API "

    .line 100
    .line 101
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v10, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string v4, ". Version 31 or higher required."

    .line 108
    .line 109
    invoke-virtual {v10, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v4

    .line 116
    invoke-direct {v9, v4}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    throw v9
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 120
    :catch_0
    const-string v4, "Unable to create EncoderProfilesProxy. Fall back to CamcorderProfile."

    .line 121
    .line 122
    invoke-static {v7, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    :cond_6
    :goto_0
    :try_start_1
    invoke-static {v0, v2}, Landroid/media/CamcorderProfile;->get(II)Landroid/media/CamcorderProfile;

    .line 126
    .line 127
    .line 128
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1

    .line 129
    goto :goto_1

    .line 130
    :catch_1
    move-exception v0

    .line 131
    new-instance v4, Ljava/lang/StringBuilder;

    .line 132
    .line 133
    const-string v9, "Unable to get CamcorderProfile by quality: "

    .line 134
    .line 135
    invoke-direct {v4, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v4

    .line 145
    invoke-static {v7, v4, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 146
    .line 147
    .line 148
    move-object v0, v3

    .line 149
    :goto_1
    if-eqz v0, :cond_b

    .line 150
    .line 151
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 152
    .line 153
    if-lt v4, v8, :cond_7

    .line 154
    .line 155
    new-instance v7, Ljava/lang/StringBuilder;

    .line 156
    .line 157
    const-string v8, "Should use from(EncoderProfiles) on API "

    .line 158
    .line 159
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    const-string v4, "instead. CamcorderProfile is deprecated on API 31."

    .line 166
    .line 167
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v4

    .line 174
    const-string v7, "EncoderProfilesProxyCompat"

    .line 175
    .line 176
    invoke-static {v7, v4}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    :cond_7
    iget v4, v0, Landroid/media/CamcorderProfile;->duration:I

    .line 180
    .line 181
    iget v7, v0, Landroid/media/CamcorderProfile;->fileFormat:I

    .line 182
    .line 183
    new-instance v8, Ljava/util/ArrayList;

    .line 184
    .line 185
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 186
    .line 187
    .line 188
    iget v10, v0, Landroid/media/CamcorderProfile;->audioCodec:I

    .line 189
    .line 190
    packed-switch v10, :pswitch_data_0

    .line 191
    .line 192
    .line 193
    const-string v9, "audio/none"

    .line 194
    .line 195
    :goto_2
    move-object v12, v9

    .line 196
    goto :goto_3

    .line 197
    :pswitch_0
    const-string v9, "audio/opus"

    .line 198
    .line 199
    goto :goto_2

    .line 200
    :pswitch_1
    const-string v9, "audio/vorbis"

    .line 201
    .line 202
    goto :goto_2

    .line 203
    :pswitch_2
    const-string v9, "audio/mp4a-latm"

    .line 204
    .line 205
    goto :goto_2

    .line 206
    :pswitch_3
    const-string v9, "audio/amr-wb"

    .line 207
    .line 208
    goto :goto_2

    .line 209
    :pswitch_4
    const-string v9, "audio/3gpp"

    .line 210
    .line 211
    goto :goto_2

    .line 212
    :goto_3
    iget v11, v0, Landroid/media/CamcorderProfile;->audioBitRate:I

    .line 213
    .line 214
    iget v13, v0, Landroid/media/CamcorderProfile;->audioSampleRate:I

    .line 215
    .line 216
    iget v14, v0, Landroid/media/CamcorderProfile;->audioChannels:I

    .line 217
    .line 218
    const/4 v9, 0x3

    .line 219
    if-eq v10, v9, :cond_9

    .line 220
    .line 221
    const/4 v9, 0x4

    .line 222
    const/4 v15, 0x5

    .line 223
    if-eq v10, v9, :cond_a

    .line 224
    .line 225
    if-eq v10, v15, :cond_8

    .line 226
    .line 227
    move v15, v6

    .line 228
    goto :goto_4

    .line 229
    :cond_8
    const/16 v15, 0x27

    .line 230
    .line 231
    goto :goto_4

    .line 232
    :cond_9
    const/4 v15, 0x2

    .line 233
    :cond_a
    :goto_4
    new-instance v9, Lhe;

    .line 234
    .line 235
    invoke-direct/range {v9 .. v15}, Lhe;-><init>(IILjava/lang/String;III)V

    .line 236
    .line 237
    .line 238
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 239
    .line 240
    .line 241
    new-instance v9, Ljava/util/ArrayList;

    .line 242
    .line 243
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 244
    .line 245
    .line 246
    iget v11, v0, Landroid/media/CamcorderProfile;->videoCodec:I

    .line 247
    .line 248
    invoke-static {v11}, Lfm0;->e(I)Ljava/lang/String;

    .line 249
    .line 250
    .line 251
    move-result-object v12

    .line 252
    iget v13, v0, Landroid/media/CamcorderProfile;->videoBitRate:I

    .line 253
    .line 254
    iget v14, v0, Landroid/media/CamcorderProfile;->videoFrameRate:I

    .line 255
    .line 256
    iget v15, v0, Landroid/media/CamcorderProfile;->videoFrameWidth:I

    .line 257
    .line 258
    iget v0, v0, Landroid/media/CamcorderProfile;->videoFrameHeight:I

    .line 259
    .line 260
    new-instance v10, Lje;

    .line 261
    .line 262
    const/16 v17, -0x1

    .line 263
    .line 264
    const/16 v18, 0x8

    .line 265
    .line 266
    const/16 v19, 0x0

    .line 267
    .line 268
    const/16 v20, 0x0

    .line 269
    .line 270
    move/from16 v16, v0

    .line 271
    .line 272
    invoke-direct/range {v10 .. v20}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 273
    .line 274
    .line 275
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 276
    .line 277
    .line 278
    invoke-static {v4, v7, v8, v9}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 279
    .line 280
    .line 281
    move-result-object v0

    .line 282
    goto :goto_5

    .line 283
    :cond_b
    move-object v0, v3

    .line 284
    :goto_5
    if-eqz v0, :cond_12

    .line 285
    .line 286
    iget-object v4, v1, Lem0;->d:Lf82;

    .line 287
    .line 288
    const-class v7, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;

    .line 289
    .line 290
    invoke-virtual {v4, v7}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 291
    .line 292
    .line 293
    move-result-object v4

    .line 294
    check-cast v4, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;

    .line 295
    .line 296
    const/4 v7, 0x1

    .line 297
    if-eqz v4, :cond_c

    .line 298
    .line 299
    iget-object v8, v0, Lie;->d:Ljava/util/List;

    .line 300
    .line 301
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 302
    .line 303
    .line 304
    invoke-interface {v8}, Ljava/util/List;->isEmpty()Z

    .line 305
    .line 306
    .line 307
    move-result v9

    .line 308
    if-eqz v9, :cond_d

    .line 309
    .line 310
    :cond_c
    move v4, v7

    .line 311
    goto :goto_6

    .line 312
    :cond_d
    const/4 v9, 0x0

    .line 313
    invoke-interface {v8, v9}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object v8

    .line 317
    check-cast v8, Lje;

    .line 318
    .line 319
    iget-object v4, v4, Landroidx/camera/camera2/compat/quirk/CamcorderProfileResolutionQuirk;->b:Lxt2;

    .line 320
    .line 321
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 322
    .line 323
    .line 324
    move-result-object v4

    .line 325
    check-cast v4, Ljava/util/List;

    .line 326
    .line 327
    invoke-static {v4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 328
    .line 329
    .line 330
    move-result-object v4

    .line 331
    invoke-virtual {v8}, Lje;->a()Landroid/util/Size;

    .line 332
    .line 333
    .line 334
    move-result-object v8

    .line 335
    invoke-interface {v4, v8}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 336
    .line 337
    .line 338
    move-result v4

    .line 339
    :goto_6
    if-nez v4, :cond_12

    .line 340
    .line 341
    sget-object v0, Ldm0;->b:Ljava/util/List;

    .line 342
    .line 343
    if-eqz v2, :cond_f

    .line 344
    .line 345
    if-ne v2, v7, :cond_11

    .line 346
    .line 347
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    :cond_e
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 352
    .line 353
    .line 354
    move-result v4

    .line 355
    if-eqz v4, :cond_11

    .line 356
    .line 357
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 358
    .line 359
    .line 360
    move-result-object v4

    .line 361
    check-cast v4, Ljava/lang/Integer;

    .line 362
    .line 363
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 364
    .line 365
    .line 366
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 367
    .line 368
    .line 369
    move-result v4

    .line 370
    invoke-virtual {v1, v4}, Lem0;->b(I)Lfm0;

    .line 371
    .line 372
    .line 373
    move-result-object v4

    .line 374
    if-eqz v4, :cond_e

    .line 375
    .line 376
    move-object v3, v4

    .line 377
    goto :goto_8

    .line 378
    :cond_f
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 379
    .line 380
    .line 381
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 382
    .line 383
    .line 384
    move-result v4

    .line 385
    sub-int/2addr v4, v7

    .line 386
    :goto_7
    if-ge v6, v4, :cond_11

    .line 387
    .line 388
    invoke-interface {v0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 389
    .line 390
    .line 391
    move-result-object v7

    .line 392
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 393
    .line 394
    .line 395
    check-cast v7, Ljava/lang/Number;

    .line 396
    .line 397
    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    .line 398
    .line 399
    .line 400
    move-result v7

    .line 401
    invoke-virtual {v1, v7}, Lem0;->b(I)Lfm0;

    .line 402
    .line 403
    .line 404
    move-result-object v7

    .line 405
    if-eqz v7, :cond_10

    .line 406
    .line 407
    move-object v3, v7

    .line 408
    goto :goto_8

    .line 409
    :cond_10
    add-int/lit8 v4, v4, -0x1

    .line 410
    .line 411
    goto :goto_7

    .line 412
    :cond_11
    :goto_8
    move-object v0, v3

    .line 413
    :cond_12
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 414
    .line 415
    .line 416
    move-result-object v1

    .line 417
    invoke-interface {v5, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 418
    .line 419
    .line 420
    return-object v0

    .line 421
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
