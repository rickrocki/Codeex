.class public final Lcom/dsh/mobile/StatusWidgetProvider$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/StatusWidgetProvider;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$buildViews(Lcom/dsh/mobile/StatusWidgetProvider$Companion;Landroid/content/Context;)Landroid/widget/RemoteViews;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->buildViews(Landroid/content/Context;)Landroid/widget/RemoteViews;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final buildViews(Landroid/content/Context;)Landroid/widget/RemoteViews;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    const-string v2, "dsh_widget_status"

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    invoke-virtual {v1, v2, v3}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    const-string v4, "running"

    .line 13
    .line 14
    invoke-interface {v2, v4, v3}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    .line 15
    .line 16
    .line 17
    move-result v4

    .line 18
    const-string v5, "pending"

    .line 19
    .line 20
    invoke-interface {v2, v5, v3}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I

    .line 21
    .line 22
    .line 23
    move-result v5

    .line 24
    const-string v6, "topTitle"

    .line 25
    .line 26
    const-string v7, ""

    .line 27
    .line 28
    invoke-interface {v2, v6, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v6

    .line 32
    if-nez v6, :cond_0

    .line 33
    .line 34
    move-object v6, v7

    .line 35
    :cond_0
    invoke-static {v6}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 36
    .line 37
    .line 38
    move-result-object v6

    .line 39
    invoke-virtual {v6}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v6

    .line 43
    const-string v8, "updatedAt"

    .line 44
    .line 45
    const-wide/16 v9, 0x0

    .line 46
    .line 47
    invoke-interface {v2, v8, v9, v10}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    .line 48
    .line 49
    .line 50
    move-result-wide v11

    .line 51
    const-string v8, "reviewLine"

    .line 52
    .line 53
    invoke-interface {v2, v8, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v8

    .line 57
    if-nez v8, :cond_1

    .line 58
    .line 59
    move-object v8, v7

    .line 60
    :cond_1
    invoke-static {v8}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    invoke-virtual {v8}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v8

    .line 68
    const-string v13, "disconnectWord"

    .line 69
    .line 70
    invoke-interface {v2, v13, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v13

    .line 74
    if-nez v13, :cond_2

    .line 75
    .line 76
    move-object v13, v7

    .line 77
    :cond_2
    invoke-static {v13}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 78
    .line 79
    .line 80
    move-result-object v13

    .line 81
    invoke-virtual {v13}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v13

    .line 85
    const-string v14, "disconnectedAt"

    .line 86
    .line 87
    invoke-interface {v2, v14, v9, v10}, Landroid/content/SharedPreferences;->getLong(Ljava/lang/String;J)J

    .line 88
    .line 89
    .line 90
    move-result-wide v14

    .line 91
    move-wide/from16 v16, v9

    .line 92
    .line 93
    new-instance v9, Landroid/widget/RemoteViews;

    .line 94
    .line 95
    invoke-virtual {v1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v10

    .line 99
    sget v3, Lcom/dsh/mobile/R$layout;->widget_status:I

    .line 100
    .line 101
    invoke-direct {v9, v10, v3}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    .line 102
    .line 103
    .line 104
    if-lez v5, :cond_4

    .line 105
    .line 106
    if-lez v4, :cond_3

    .line 107
    .line 108
    sget v3, Lcom/dsh/mobile/R$string;->widget_status_running_pending:I

    .line 109
    .line 110
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 111
    .line 112
    .line 113
    move-result-object v10

    .line 114
    move/from16 v18, v4

    .line 115
    .line 116
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 117
    .line 118
    .line 119
    move-result-object v4

    .line 120
    filled-new-array {v10, v4}, [Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v4

    .line 124
    invoke-virtual {v1, v3, v4}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    goto :goto_0

    .line 129
    :cond_3
    move/from16 v18, v4

    .line 130
    .line 131
    sget v3, Lcom/dsh/mobile/R$string;->widget_status_pending:I

    .line 132
    .line 133
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v4

    .line 141
    invoke-virtual {v1, v3, v4}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v3

    .line 145
    goto :goto_0

    .line 146
    :cond_4
    move/from16 v18, v4

    .line 147
    .line 148
    if-lez v18, :cond_5

    .line 149
    .line 150
    sget v3, Lcom/dsh/mobile/R$string;->widget_status_running:I

    .line 151
    .line 152
    invoke-static/range {v18 .. v18}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 153
    .line 154
    .line 155
    move-result-object v4

    .line 156
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object v4

    .line 160
    invoke-virtual {v1, v3, v4}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object v3

    .line 164
    goto :goto_0

    .line 165
    :cond_5
    sget v3, Lcom/dsh/mobile/R$string;->widget_status_idle:I

    .line 166
    .line 167
    invoke-virtual {v1, v3}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object v3

    .line 171
    :goto_0
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 172
    .line 173
    .line 174
    sget v4, Lcom/dsh/mobile/R$id;->widget_summary:I

    .line 175
    .line 176
    invoke-virtual {v9, v4, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 177
    .line 178
    .line 179
    sget v3, Lcom/dsh/mobile/R$id;->widget_top:I

    .line 180
    .line 181
    invoke-virtual {v9, v3, v6}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 182
    .line 183
    .line 184
    sget v3, Lcom/dsh/mobile/R$id;->widget_top:I

    .line 185
    .line 186
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 187
    .line 188
    .line 189
    move-result v4

    .line 190
    const/16 v6, 0x8

    .line 191
    .line 192
    if-nez v4, :cond_6

    .line 193
    .line 194
    move v4, v6

    .line 195
    goto :goto_1

    .line 196
    :cond_6
    const/4 v4, 0x0

    .line 197
    :goto_1
    invoke-virtual {v9, v3, v4}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 198
    .line 199
    .line 200
    add-int v4, v18, v5

    .line 201
    .line 202
    if-lez v4, :cond_7

    .line 203
    .line 204
    move-object v3, v7

    .line 205
    goto :goto_2

    .line 206
    :cond_7
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 207
    .line 208
    .line 209
    move-result v3

    .line 210
    if-lez v3, :cond_8

    .line 211
    .line 212
    move-object v3, v8

    .line 213
    goto :goto_2

    .line 214
    :cond_8
    invoke-direct {v0, v1, v13, v14, v15}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->disconnectText(Landroid/content/Context;Ljava/lang/String;J)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v3

    .line 218
    :goto_2
    sget v5, Lcom/dsh/mobile/R$id;->widget_review:I

    .line 219
    .line 220
    invoke-virtual {v9, v5, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 221
    .line 222
    .line 223
    sget v5, Lcom/dsh/mobile/R$id;->widget_review:I

    .line 224
    .line 225
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 226
    .line 227
    .line 228
    move-result v3

    .line 229
    if-nez v3, :cond_9

    .line 230
    .line 231
    move v3, v6

    .line 232
    goto :goto_3

    .line 233
    :cond_9
    const/4 v3, 0x0

    .line 234
    :goto_3
    invoke-virtual {v9, v5, v3}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 235
    .line 236
    .line 237
    cmp-long v3, v11, v16

    .line 238
    .line 239
    if-lez v3, :cond_a

    .line 240
    .line 241
    new-instance v3, Ljava/text/SimpleDateFormat;

    .line 242
    .line 243
    const-string v5, "HH:mm"

    .line 244
    .line 245
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    .line 246
    .line 247
    .line 248
    move-result-object v6

    .line 249
    invoke-direct {v3, v5, v6}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    .line 250
    .line 251
    .line 252
    new-instance v5, Ljava/util/Date;

    .line 253
    .line 254
    invoke-direct {v5, v11, v12}, Ljava/util/Date;-><init>(J)V

    .line 255
    .line 256
    .line 257
    invoke-virtual {v3, v5}, Ljava/text/DateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    .line 258
    .line 259
    .line 260
    move-result-object v3

    .line 261
    sget v5, Lcom/dsh/mobile/R$id;->widget_updated:I

    .line 262
    .line 263
    sget v6, Lcom/dsh/mobile/R$string;->widget_status_updated:I

    .line 264
    .line 265
    filled-new-array {v3}, [Ljava/lang/Object;

    .line 266
    .line 267
    .line 268
    move-result-object v3

    .line 269
    invoke-virtual {v1, v6, v3}, Landroid/content/Context;->getString(I[Ljava/lang/Object;)Ljava/lang/String;

    .line 270
    .line 271
    .line 272
    move-result-object v3

    .line 273
    invoke-virtual {v9, v5, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 274
    .line 275
    .line 276
    sget v3, Lcom/dsh/mobile/R$id;->widget_updated:I

    .line 277
    .line 278
    const/4 v5, 0x0

    .line 279
    invoke-virtual {v9, v3, v5}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 280
    .line 281
    .line 282
    goto :goto_4

    .line 283
    :cond_a
    const/4 v5, 0x0

    .line 284
    sget v3, Lcom/dsh/mobile/R$id;->widget_updated:I

    .line 285
    .line 286
    invoke-virtual {v9, v3, v6}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 287
    .line 288
    .line 289
    :goto_4
    invoke-virtual {v1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 290
    .line 291
    .line 292
    move-result-object v3

    .line 293
    invoke-virtual {v1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 294
    .line 295
    .line 296
    move-result-object v6

    .line 297
    invoke-virtual {v3, v6}, Landroid/content/pm/PackageManager;->getLaunchIntentForPackage(Ljava/lang/String;)Landroid/content/Intent;

    .line 298
    .line 299
    .line 300
    move-result-object v3

    .line 301
    if-eqz v3, :cond_12

    .line 302
    .line 303
    const/high16 v6, 0x30000000

    .line 304
    .line 305
    invoke-virtual {v3, v6}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 306
    .line 307
    .line 308
    if-gtz v4, :cond_b

    .line 309
    .line 310
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 311
    .line 312
    .line 313
    move-result v4

    .line 314
    if-nez v4, :cond_b

    .line 315
    .line 316
    invoke-direct {v0, v1, v13, v14, v15}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->disconnectText(Landroid/content/Context;Ljava/lang/String;J)Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v0

    .line 320
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 321
    .line 322
    .line 323
    move-result v0

    .line 324
    if-lez v0, :cond_b

    .line 325
    .line 326
    const/4 v0, 0x1

    .line 327
    goto :goto_5

    .line 328
    :cond_b
    move v0, v5

    .line 329
    :goto_5
    if-eqz v0, :cond_c

    .line 330
    .line 331
    move-object v4, v7

    .line 332
    goto :goto_6

    .line 333
    :cond_c
    const-string v4, "targetDevice"

    .line 334
    .line 335
    invoke-interface {v2, v4, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v4

    .line 339
    if-nez v4, :cond_d

    .line 340
    .line 341
    move-object v4, v7

    .line 342
    :cond_d
    invoke-static {v4}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 343
    .line 344
    .line 345
    move-result-object v4

    .line 346
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 347
    .line 348
    .line 349
    move-result-object v4

    .line 350
    :goto_6
    if-nez v0, :cond_f

    .line 351
    .line 352
    const-string v5, "targetSession"

    .line 353
    .line 354
    invoke-interface {v2, v5, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 355
    .line 356
    .line 357
    move-result-object v2

    .line 358
    if-eqz v2, :cond_e

    .line 359
    .line 360
    move-object v7, v2

    .line 361
    :cond_e
    invoke-static {v7}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 362
    .line 363
    .line 364
    move-result-object v2

    .line 365
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 366
    .line 367
    .line 368
    move-result-object v7

    .line 369
    :cond_f
    if-eqz v0, :cond_10

    .line 370
    .line 371
    sget-object v10, Lcom/dsh/mobile/EntryLink;->INSTANCE:Lcom/dsh/mobile/EntryLink;

    .line 372
    .line 373
    const/16 v15, 0xe

    .line 374
    .line 375
    const/16 v16, 0x0

    .line 376
    .line 377
    const-string v11, "diagnostics"

    .line 378
    .line 379
    const/4 v12, 0x0

    .line 380
    const/4 v13, 0x0

    .line 381
    const/4 v14, 0x0

    .line 382
    invoke-static/range {v10 .. v16}, Lcom/dsh/mobile/EntryLink;->uri$default(Lcom/dsh/mobile/EntryLink;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Ljava/lang/String;

    .line 383
    .line 384
    .line 385
    move-result-object v0

    .line 386
    invoke-static {v0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 387
    .line 388
    .line 389
    move-result-object v0

    .line 390
    invoke-virtual {v3, v0}, Landroid/content/Intent;->setData(Landroid/net/Uri;)Landroid/content/Intent;

    .line 391
    .line 392
    .line 393
    :cond_10
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 394
    .line 395
    .line 396
    move-result v0

    .line 397
    if-lez v0, :cond_11

    .line 398
    .line 399
    const-string v0, "com.dsh.mobile.extra.SESSION_ID"

    .line 400
    .line 401
    invoke-virtual {v3, v0, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 402
    .line 403
    .line 404
    const-string v0, "com.dsh.mobile.extra.DEVICE_ID"

    .line 405
    .line 406
    invoke-virtual {v3, v0, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 407
    .line 408
    .line 409
    :cond_11
    const/high16 v0, 0xc000000

    .line 410
    .line 411
    const/16 v2, 0x4b3

    .line 412
    .line 413
    invoke-static {v1, v2, v3, v0}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 414
    .line 415
    .line 416
    move-result-object v0

    .line 417
    sget v1, Lcom/dsh/mobile/R$id;->widget_root:I

    .line 418
    .line 419
    invoke-virtual {v9, v1, v0}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    .line 420
    .line 421
    .line 422
    :cond_12
    return-object v9
.end method

.method private final disconnectText(Landroid/content/Context;Ljava/lang/String;J)Ljava/lang/String;
    .locals 0

    .line 1
    sget-object p0, Lcom/dsh/mobile/ConnectionText;->INSTANCE:Lcom/dsh/mobile/ConnectionText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/ConnectionText;->line(Landroid/content/Context;Ljava/lang/String;J)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final pushUpdate(Landroid/content/Context;)V
    .locals 7

    .line 1
    const-string v0, "push update failed: "

    .line 2
    .line 3
    const-string v1, "DSH-Widget"

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    :try_start_0
    invoke-static {p1}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    new-instance v3, Landroid/content/ComponentName;

    .line 15
    .line 16
    const-class v4, Lcom/dsh/mobile/StatusWidgetProvider;

    .line 17
    .line 18
    invoke-direct {v3, p1, v4}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v2, v3}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    if-eqz v3, :cond_0

    .line 26
    .line 27
    array-length v4, v3

    .line 28
    if-eqz v4, :cond_0

    .line 29
    .line 30
    invoke-direct {p0, p1}, Lcom/dsh/mobile/StatusWidgetProvider$Companion;->buildViews(Landroid/content/Context;)Landroid/widget/RemoteViews;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    array-length p1, v3

    .line 35
    const/4 v4, 0x0

    .line 36
    :goto_0
    if-ge v4, p1, :cond_0

    .line 37
    .line 38
    aget v5, v3, v4
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 39
    .line 40
    :try_start_1
    invoke-virtual {v2, v5, p0}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    .line 42
    .line 43
    goto :goto_1

    .line 44
    :catchall_0
    move-exception v5

    .line 45
    :try_start_2
    invoke-virtual {v5}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    new-instance v6, Ljava/lang/StringBuilder;

    .line 50
    .line 51
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v5

    .line 64
    invoke-static {v1, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 65
    .line 66
    .line 67
    :goto_1
    add-int/lit8 v4, v4, 0x1

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :catchall_1
    move-exception p0

    .line 71
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {v0, p0, v1}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    :cond_0
    return-void
.end method
