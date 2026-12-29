.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private addAndroidDownloads:Lcom/facebook/react/bridge/ReadableMap;

.field private appendExt:Ljava/lang/String;

.field private auto:Ljava/lang/Boolean;

.field private background:Z

.field private binaryContentTypes:Lcom/facebook/react/bridge/ReadableArray;

.field private bodyType:Ljava/lang/String;

.field private customCACerts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private fileCache:Ljava/lang/Boolean;

.field private followRedirect:Ljava/lang/Boolean;

.field private increment:Ljava/lang/Boolean;

.field private key:Ljava/lang/String;

.field private mime:Ljava/lang/String;

.field private overwrite:Ljava/lang/Boolean;

.field private path:Ljava/lang/String;

.field private pinnedHosts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private rangeFrom:J

.field private rangeIfRange:Ljava/lang/String;

.field private targetHostIp:Ljava/lang/String;

.field private timeout:J

.field private transformFile:Ljava/lang/Boolean;

.field private trustSystemCerts:Ljava/lang/Boolean;

.field private trusty:Ljava/lang/Boolean;

.field private wifiOnly:Ljava/lang/Boolean;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->wifiOnly:Ljava/lang/Boolean;

    .line 7
    .line 8
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 9
    .line 10
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->overwrite:Ljava/lang/Boolean;

    .line 11
    .line 12
    const-wide/32 v2, 0xea60

    .line 13
    .line 14
    .line 15
    iput-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->timeout:J

    .line 16
    .line 17
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->increment:Ljava/lang/Boolean;

    .line 18
    .line 19
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->followRedirect:Ljava/lang/Boolean;

    .line 20
    .line 21
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trustSystemCerts:Ljava/lang/Boolean;

    .line 22
    .line 23
    const-wide/16 v1, -0x1

    .line 24
    .line 25
    iput-wide v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeFrom:J

    .line 26
    .line 27
    if-eqz p1, :cond_1b

    .line 28
    .line 29
    const-string v1, "fileCache"

    .line 30
    .line 31
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    const/4 v3, 0x1

    .line 36
    const/4 v4, 0x0

    .line 37
    if-eqz v2, :cond_0

    .line 38
    .line 39
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_0

    .line 44
    .line 45
    move v1, v3

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    move v1, v4

    .line 48
    :goto_0
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->fileCache:Ljava/lang/Boolean;

    .line 53
    .line 54
    const-string v1, "transformFile"

    .line 55
    .line 56
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    if-eqz v2, :cond_1

    .line 61
    .line 62
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    goto :goto_1

    .line 71
    :cond_1
    move-object v1, v0

    .line 72
    :goto_1
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->transformFile:Ljava/lang/Boolean;

    .line 73
    .line 74
    const-string v1, "path"

    .line 75
    .line 76
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    const/4 v5, 0x0

    .line 81
    if-eqz v2, :cond_2

    .line 82
    .line 83
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v1

    .line 87
    goto :goto_2

    .line 88
    :cond_2
    move-object v1, v5

    .line 89
    :goto_2
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->path:Ljava/lang/String;

    .line 90
    .line 91
    const-string v1, "appendExt"

    .line 92
    .line 93
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    const-string v6, ""

    .line 98
    .line 99
    if-eqz v2, :cond_3

    .line 100
    .line 101
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v1

    .line 105
    goto :goto_3

    .line 106
    :cond_3
    move-object v1, v6

    .line 107
    :goto_3
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->appendExt:Ljava/lang/String;

    .line 108
    .line 109
    const-string v1, "trusty"

    .line 110
    .line 111
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 112
    .line 113
    .line 114
    move-result v2

    .line 115
    if-eqz v2, :cond_4

    .line 116
    .line 117
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-eqz v1, :cond_4

    .line 122
    .line 123
    move v1, v3

    .line 124
    goto :goto_4

    .line 125
    :cond_4
    move v1, v4

    .line 126
    :goto_4
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trusty:Ljava/lang/Boolean;

    .line 131
    .line 132
    const-string v1, "wifiOnly"

    .line 133
    .line 134
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 135
    .line 136
    .line 137
    move-result v2

    .line 138
    if-eqz v2, :cond_5

    .line 139
    .line 140
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 141
    .line 142
    .line 143
    move-result v1

    .line 144
    if-eqz v1, :cond_5

    .line 145
    .line 146
    move v1, v3

    .line 147
    goto :goto_5

    .line 148
    :cond_5
    move v1, v4

    .line 149
    :goto_5
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 150
    .line 151
    .line 152
    move-result-object v1

    .line 153
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->wifiOnly:Ljava/lang/Boolean;

    .line 154
    .line 155
    const-string v1, "targetHostIp"

    .line 156
    .line 157
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 158
    .line 159
    .line 160
    move-result v2

    .line 161
    if-eqz v2, :cond_6

    .line 162
    .line 163
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v6

    .line 167
    :cond_6
    iput-object v6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->targetHostIp:Ljava/lang/String;

    .line 168
    .line 169
    const-string v1, "addAndroidDownloads"

    .line 170
    .line 171
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 172
    .line 173
    .line 174
    move-result v2

    .line 175
    if-eqz v2, :cond_7

    .line 176
    .line 177
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 178
    .line 179
    .line 180
    move-result-object v1

    .line 181
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->addAndroidDownloads:Lcom/facebook/react/bridge/ReadableMap;

    .line 182
    .line 183
    :cond_7
    const-string v1, "binaryContentTypes"

    .line 184
    .line 185
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 186
    .line 187
    .line 188
    move-result v2

    .line 189
    if-eqz v2, :cond_8

    .line 190
    .line 191
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 192
    .line 193
    .line 194
    move-result-object v1

    .line 195
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->binaryContentTypes:Lcom/facebook/react/bridge/ReadableArray;

    .line 196
    .line 197
    :cond_8
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->path:Ljava/lang/String;

    .line 198
    .line 199
    if-eqz v1, :cond_9

    .line 200
    .line 201
    sget-object v2, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 202
    .line 203
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v1, v2}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v1

    .line 210
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 211
    .line 212
    .line 213
    const-string v2, "?append=true"

    .line 214
    .line 215
    invoke-static {v1, v2, v4}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 216
    .line 217
    .line 218
    move-result v1

    .line 219
    if-eqz v1, :cond_9

    .line 220
    .line 221
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->overwrite:Ljava/lang/Boolean;

    .line 222
    .line 223
    :cond_9
    const-string v0, "overwrite"

    .line 224
    .line 225
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 226
    .line 227
    .line 228
    move-result v1

    .line 229
    if-eqz v1, :cond_a

    .line 230
    .line 231
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 232
    .line 233
    .line 234
    move-result v0

    .line 235
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 236
    .line 237
    .line 238
    move-result-object v0

    .line 239
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->overwrite:Ljava/lang/Boolean;

    .line 240
    .line 241
    :cond_a
    const-string v0, "followRedirect"

    .line 242
    .line 243
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 244
    .line 245
    .line 246
    move-result v1

    .line 247
    if-eqz v1, :cond_b

    .line 248
    .line 249
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 250
    .line 251
    .line 252
    move-result v0

    .line 253
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 254
    .line 255
    .line 256
    move-result-object v0

    .line 257
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->followRedirect:Ljava/lang/Boolean;

    .line 258
    .line 259
    :cond_b
    const-string v0, "key"

    .line 260
    .line 261
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 262
    .line 263
    .line 264
    move-result v1

    .line 265
    if-eqz v1, :cond_c

    .line 266
    .line 267
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    goto :goto_6

    .line 272
    :cond_c
    move-object v0, v5

    .line 273
    :goto_6
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->key:Ljava/lang/String;

    .line 274
    .line 275
    const-string v0, "bodyType"

    .line 276
    .line 277
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 278
    .line 279
    .line 280
    move-result v1

    .line 281
    if-eqz v1, :cond_d

    .line 282
    .line 283
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    goto :goto_7

    .line 288
    :cond_d
    move-object v0, v5

    .line 289
    :goto_7
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->bodyType:Ljava/lang/String;

    .line 290
    .line 291
    const-string v0, "contentType"

    .line 292
    .line 293
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 294
    .line 295
    .line 296
    move-result v1

    .line 297
    if-eqz v1, :cond_e

    .line 298
    .line 299
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v0

    .line 303
    goto :goto_8

    .line 304
    :cond_e
    move-object v0, v5

    .line 305
    :goto_8
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->mime:Ljava/lang/String;

    .line 306
    .line 307
    const-string v0, "increment"

    .line 308
    .line 309
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 310
    .line 311
    .line 312
    move-result v1

    .line 313
    if-eqz v1, :cond_f

    .line 314
    .line 315
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 316
    .line 317
    .line 318
    move-result v0

    .line 319
    if-eqz v0, :cond_f

    .line 320
    .line 321
    move v0, v3

    .line 322
    goto :goto_9

    .line 323
    :cond_f
    move v0, v4

    .line 324
    :goto_9
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 325
    .line 326
    .line 327
    move-result-object v0

    .line 328
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->increment:Ljava/lang/Boolean;

    .line 329
    .line 330
    const-string v0, "auto"

    .line 331
    .line 332
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 333
    .line 334
    .line 335
    move-result v1

    .line 336
    if-eqz v1, :cond_10

    .line 337
    .line 338
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 339
    .line 340
    .line 341
    move-result v0

    .line 342
    if-eqz v0, :cond_10

    .line 343
    .line 344
    move v0, v3

    .line 345
    goto :goto_a

    .line 346
    :cond_10
    move v0, v4

    .line 347
    :goto_a
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->auto:Ljava/lang/Boolean;

    .line 352
    .line 353
    const-string v0, "timeout"

    .line 354
    .line 355
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 356
    .line 357
    .line 358
    move-result v1

    .line 359
    if-eqz v1, :cond_11

    .line 360
    .line 361
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 362
    .line 363
    .line 364
    move-result v0

    .line 365
    int-to-long v0, v0

    .line 366
    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->timeout:J

    .line 367
    .line 368
    :cond_11
    const-string v0, "customCACerts"

    .line 369
    .line 370
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 371
    .line 372
    .line 373
    move-result v1

    .line 374
    if-eqz v1, :cond_13

    .line 375
    .line 376
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 377
    .line 378
    .line 379
    move-result-object v0

    .line 380
    if-eqz v0, :cond_13

    .line 381
    .line 382
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 383
    .line 384
    .line 385
    move-result v1

    .line 386
    if-lez v1, :cond_13

    .line 387
    .line 388
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 389
    .line 390
    .line 391
    move-result v1

    .line 392
    new-instance v2, Ljava/util/ArrayList;

    .line 393
    .line 394
    invoke-direct {v2, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 395
    .line 396
    .line 397
    move v6, v4

    .line 398
    :goto_b
    if-ge v6, v1, :cond_12

    .line 399
    .line 400
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 401
    .line 402
    .line 403
    move-result-object v7

    .line 404
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 405
    .line 406
    .line 407
    add-int/lit8 v6, v6, 0x1

    .line 408
    .line 409
    goto :goto_b

    .line 410
    :cond_12
    iput-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->customCACerts:Ljava/util/List;

    .line 411
    .line 412
    :cond_13
    const-string v0, "pinnedHosts"

    .line 413
    .line 414
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 415
    .line 416
    .line 417
    move-result v1

    .line 418
    if-eqz v1, :cond_15

    .line 419
    .line 420
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 421
    .line 422
    .line 423
    move-result-object v0

    .line 424
    if-eqz v0, :cond_15

    .line 425
    .line 426
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 427
    .line 428
    .line 429
    move-result v1

    .line 430
    if-lez v1, :cond_15

    .line 431
    .line 432
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 433
    .line 434
    .line 435
    move-result v1

    .line 436
    new-instance v2, Ljava/util/ArrayList;

    .line 437
    .line 438
    invoke-direct {v2, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 439
    .line 440
    .line 441
    move v6, v4

    .line 442
    :goto_c
    if-ge v6, v1, :cond_14

    .line 443
    .line 444
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 445
    .line 446
    .line 447
    move-result-object v7

    .line 448
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 449
    .line 450
    .line 451
    add-int/lit8 v6, v6, 0x1

    .line 452
    .line 453
    goto :goto_c

    .line 454
    :cond_14
    iput-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->pinnedHosts:Ljava/util/List;

    .line 455
    .line 456
    :cond_15
    const-string v0, "trustSystemCerts"

    .line 457
    .line 458
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 459
    .line 460
    .line 461
    move-result v1

    .line 462
    if-eqz v1, :cond_16

    .line 463
    .line 464
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 465
    .line 466
    .line 467
    move-result v0

    .line 468
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 469
    .line 470
    .line 471
    move-result-object v0

    .line 472
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trustSystemCerts:Ljava/lang/Boolean;

    .line 473
    .line 474
    :cond_16
    const-string v0, "background"

    .line 475
    .line 476
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 477
    .line 478
    .line 479
    move-result v1

    .line 480
    if-eqz v1, :cond_17

    .line 481
    .line 482
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 483
    .line 484
    .line 485
    move-result v0

    .line 486
    if-eqz v0, :cond_18

    .line 487
    .line 488
    :cond_17
    move v3, v4

    .line 489
    :cond_18
    iput-boolean v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->background:Z

    .line 490
    .line 491
    const-string v0, "range"

    .line 492
    .line 493
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 494
    .line 495
    .line 496
    move-result v1

    .line 497
    if-eqz v1, :cond_19

    .line 498
    .line 499
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 500
    .line 501
    .line 502
    move-result-object p1

    .line 503
    goto :goto_d

    .line 504
    :cond_19
    move-object p1, v5

    .line 505
    :goto_d
    if-eqz p1, :cond_1b

    .line 506
    .line 507
    const-string v0, "from"

    .line 508
    .line 509
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 510
    .line 511
    .line 512
    move-result v1

    .line 513
    if-eqz v1, :cond_1b

    .line 514
    .line 515
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 516
    .line 517
    .line 518
    move-result-wide v0

    .line 519
    double-to-long v0, v0

    .line 520
    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeFrom:J

    .line 521
    .line 522
    const-string v0, "ifRange"

    .line 523
    .line 524
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 525
    .line 526
    .line 527
    move-result v1

    .line 528
    if-eqz v1, :cond_1a

    .line 529
    .line 530
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 531
    .line 532
    .line 533
    move-result-object v5

    .line 534
    :cond_1a
    iput-object v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeIfRange:Ljava/lang/String;

    .line 535
    .line 536
    :cond_1b
    return-void
.end method


# virtual methods
.method public final getAddAndroidDownloads()Lcom/facebook/react/bridge/ReadableMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->addAndroidDownloads:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAppendExt()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->appendExt:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAuto()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->auto:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBackground()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->background:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getBinaryContentTypes()Lcom/facebook/react/bridge/ReadableArray;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->binaryContentTypes:Lcom/facebook/react/bridge/ReadableArray;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBodyType()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->bodyType:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCustomCACerts()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->customCACerts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFileCache()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->fileCache:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFollowRedirect()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->followRedirect:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIncrement()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->increment:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->key:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMime()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->mime:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOverwrite()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->overwrite:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPinnedHosts()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->pinnedHosts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRangeFrom()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeFrom:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRangeIfRange()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeIfRange:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTargetHostIp()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->targetHostIp:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTimeout()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->timeout:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTransformFile()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->transformFile:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTrustSystemCerts()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trustSystemCerts:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTrusty()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trusty:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWifiOnly()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->wifiOnly:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setAddAndroidDownloads(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->addAndroidDownloads:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    return-void
.end method

.method public final setAppendExt(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->appendExt:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setAuto(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->auto:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setBackground(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->background:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setBinaryContentTypes(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->binaryContentTypes:Lcom/facebook/react/bridge/ReadableArray;

    .line 2
    .line 3
    return-void
.end method

.method public final setBodyType(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->bodyType:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setCustomCACerts(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->customCACerts:Ljava/util/List;

    .line 2
    .line 3
    return-void
.end method

.method public final setFileCache(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->fileCache:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setFollowRedirect(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->followRedirect:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setIncrement(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->increment:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setKey(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->key:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setMime(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->mime:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setOverwrite(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->overwrite:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setPath(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setPinnedHosts(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->pinnedHosts:Ljava/util/List;

    .line 2
    .line 3
    return-void
.end method

.method public final setRangeFrom(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeFrom:J

    .line 2
    .line 3
    return-void
.end method

.method public final setRangeIfRange(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->rangeIfRange:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setTargetHostIp(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->targetHostIp:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public final setTimeout(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->timeout:J

    .line 2
    .line 3
    return-void
.end method

.method public final setTransformFile(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->transformFile:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setTrustSystemCerts(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trustSystemCerts:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setTrusty(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->trusty:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method

.method public final setWifiOnly(Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->wifiOnly:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-void
.end method
