.class public final Lv33;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Lok2;

.field public final synthetic Z:Lw33;

.field public final synthetic a0:Ljava/util/List;

.field public final synthetic b0:Ljava/util/Map;

.field public final synthetic c0:Lrs;


# direct methods
.method public constructor <init>(Lok2;Lw33;Ljava/util/List;Ljava/util/Map;Lrs;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lv33;->Y:Lok2;

    .line 2
    .line 3
    iput-object p2, p0, Lv33;->Z:Lw33;

    .line 4
    .line 5
    iput-object p3, p0, Lv33;->a0:Ljava/util/List;

    .line 6
    .line 7
    iput-object p4, p0, Lv33;->b0:Ljava/util/Map;

    .line 8
    .line 9
    iput-object p5, p0, Lv33;->c0:Lrs;

    .line 10
    .line 11
    const/4 p1, 0x2

    .line 12
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Lv33;

    .line 2
    .line 3
    iget-object v4, p0, Lv33;->b0:Ljava/util/Map;

    .line 4
    .line 5
    iget-object v5, p0, Lv33;->c0:Lrs;

    .line 6
    .line 7
    iget-object v1, p0, Lv33;->Y:Lok2;

    .line 8
    .line 9
    iget-object v2, p0, Lv33;->Z:Lw33;

    .line 10
    .line 11
    iget-object v3, p0, Lv33;->a0:Ljava/util/List;

    .line 12
    .line 13
    move-object v6, p2

    .line 14
    invoke-direct/range {v0 .. v6}, Lv33;-><init>(Lok2;Lw33;Ljava/util/List;Ljava/util/Map;Lrs;Lq60;)V

    .line 15
    .line 16
    .line 17
    iput-object p1, v0, Lv33;->X:Ljava/lang/Object;

    .line 18
    .line 19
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
    invoke-virtual {p0, p1, p2}, Lv33;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lv33;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lv33;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-object v0, p0, Lv33;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lp70;

    .line 4
    .line 5
    sget-object v1, Lq70;->W:Lq70;

    .line 6
    .line 7
    iget-boolean v2, p0, Lv33;->W:Z

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    const/4 v4, 0x1

    .line 11
    if-eqz v2, :cond_1

    .line 12
    .line 13
    if-ne v2, v4, :cond_0

    .line 14
    .line 15
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lyc0; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lmx2; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 20
    .line 21
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-object v3

    .line 25
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    iget-object p1, p0, Lv33;->Y:Lok2;

    .line 29
    .line 30
    iget-object p1, p1, Lok2;->d:Lxt2;

    .line 31
    .line 32
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    check-cast p1, Lkk2;

    .line 37
    .line 38
    invoke-virtual {p1}, Lkk2;->c()Z

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    if-eqz p1, :cond_f

    .line 43
    .line 44
    :try_start_1
    iget-object p1, p0, Lv33;->Z:Lw33;

    .line 45
    .line 46
    iget-object v2, p0, Lv33;->a0:Ljava/util/List;

    .line 47
    .line 48
    iput-object v0, p0, Lv33;->X:Ljava/lang/Object;

    .line 49
    .line 50
    iput-boolean v4, p0, Lv33;->W:Z

    .line 51
    .line 52
    const-wide/16 v4, 0x1388

    .line 53
    .line 54
    invoke-virtual {p1, v2, v4, v5, p0}, Lw33;->b(Ljava/util/List;JLs60;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    if-ne p1, v1, :cond_2

    .line 59
    .line 60
    return-object v1

    .line 61
    :cond_2
    :goto_0
    check-cast p1, Ljava/util/List;
    :try_end_1
    .catch Lyc0; {:try_start_1 .. :try_end_1} :catch_1
    .catch Lmx2; {:try_start_1 .. :try_end_1} :catch_0

    .line 62
    .line 63
    invoke-static {v0}, Lyy3;->e(Lp70;)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_b

    .line 68
    .line 69
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    if-nez v1, :cond_b

    .line 74
    .line 75
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    if-nez v0, :cond_9

    .line 80
    .line 81
    invoke-interface {p1, v3}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    if-nez v0, :cond_9

    .line 86
    .line 87
    iget-object v0, p0, Lv33;->Z:Lw33;

    .line 88
    .line 89
    iget-object v1, v0, Lw33;->e:Ljava/lang/Object;

    .line 90
    .line 91
    iget-object v2, p0, Lv33;->a0:Ljava/util/List;

    .line 92
    .line 93
    monitor-enter v1

    .line 94
    const/16 v3, 0xa

    .line 95
    .line 96
    :try_start_2
    invoke-static {v2, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 97
    .line 98
    .line 99
    move-result v3

    .line 100
    invoke-static {v3}, Lfp1;->d(I)I

    .line 101
    .line 102
    .line 103
    move-result v3

    .line 104
    const/16 v4, 0x10

    .line 105
    .line 106
    if-ge v3, v4, :cond_3

    .line 107
    .line 108
    move v3, v4

    .line 109
    :cond_3
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 110
    .line 111
    invoke-direct {v4, v3}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 112
    .line 113
    .line 114
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 119
    .line 120
    .line 121
    move-result v5

    .line 122
    if-eqz v5, :cond_5

    .line 123
    .line 124
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v5

    .line 128
    move-object v6, v5

    .line 129
    check-cast v6, Lzc0;

    .line 130
    .line 131
    invoke-interface {v2, v6}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 132
    .line 133
    .line 134
    move-result v6

    .line 135
    invoke-interface {p1, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v6

    .line 139
    if-eqz v6, :cond_4

    .line 140
    .line 141
    check-cast v6, Landroid/view/Surface;

    .line 142
    .line 143
    invoke-interface {v4, v6, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    goto :goto_1

    .line 147
    :cond_4
    const-string p0, "Required value was null."

    .line 148
    .line 149
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 150
    .line 151
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    throw p1

    .line 155
    :cond_5
    iput-object v4, v0, Lw33;->h:Ljava/util/LinkedHashMap;

    .line 156
    .line 157
    invoke-virtual {v0}, Lw33;->d()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 158
    .line 159
    .line 160
    monitor-exit v1

    .line 161
    iget-object v0, p0, Lv33;->b0:Ljava/util/Map;

    .line 162
    .line 163
    iget-object v1, p0, Lv33;->a0:Ljava/util/List;

    .line 164
    .line 165
    iget-object v2, p0, Lv33;->c0:Lrs;

    .line 166
    .line 167
    iget-object p0, p0, Lv33;->Z:Lw33;

    .line 168
    .line 169
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 178
    .line 179
    .line 180
    move-result v3

    .line 181
    if-eqz v3, :cond_7

    .line 182
    .line 183
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v3

    .line 187
    check-cast v3, Ljava/util/Map$Entry;

    .line 188
    .line 189
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object v4

    .line 193
    check-cast v4, Lbq2;

    .line 194
    .line 195
    iget v4, v4, Lbq2;->a:I

    .line 196
    .line 197
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v5

    .line 201
    invoke-interface {v1, v5}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 202
    .line 203
    .line 204
    move-result v5

    .line 205
    invoke-interface {p1, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v5

    .line 209
    check-cast v5, Landroid/view/Surface;

    .line 210
    .line 211
    const-string v6, "CXCP"

    .line 212
    .line 213
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 214
    .line 215
    .line 216
    move-result v6

    .line 217
    if-eqz v6, :cond_6

    .line 218
    .line 219
    const-string v6, "CXCP"

    .line 220
    .line 221
    invoke-static {v4}, Lbq2;->a(I)Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object v7

    .line 225
    new-instance v8, Ljava/lang/StringBuilder;

    .line 226
    .line 227
    const-string v9, "Configured "

    .line 228
    .line 229
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    invoke-virtual {v8, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 233
    .line 234
    .line 235
    const-string v9, " for "

    .line 236
    .line 237
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 238
    .line 239
    .line 240
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v7

    .line 247
    invoke-static {v6, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 248
    .line 249
    .line 250
    :cond_6
    invoke-virtual {v2, v4, v5}, Lrs;->h(ILandroid/view/Surface;)V

    .line 251
    .line 252
    .line 253
    iget-object v5, p0, Lw33;->c:Lge1;

    .line 254
    .line 255
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object v3

    .line 259
    check-cast v3, Lzc0;

    .line 260
    .line 261
    invoke-interface {v5, v4, v3, v2}, Lge1;->c(ILzc0;Lrs;)V

    .line 262
    .line 263
    .line 264
    goto :goto_2

    .line 265
    :cond_7
    invoke-static {}, Lzi3;->h()Z

    .line 266
    .line 267
    .line 268
    move-result p0

    .line 269
    if-eqz p0, :cond_8

    .line 270
    .line 271
    const-string p0, "CXCP"

    .line 272
    .line 273
    const-string p1, "Surface setup complete"

    .line 274
    .line 275
    invoke-static {p0, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 276
    .line 277
    .line 278
    :cond_8
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 279
    .line 280
    return-object p0

    .line 281
    :catchall_0
    move-exception p0

    .line 282
    monitor-exit v1

    .line 283
    throw p0

    .line 284
    :cond_9
    invoke-static {}, Lzi3;->j()Z

    .line 285
    .line 286
    .line 287
    move-result v0

    .line 288
    if-eqz v0, :cond_a

    .line 289
    .line 290
    const-string v0, "CXCP"

    .line 291
    .line 292
    const-string v1, "Surface setup failed: Some Surfaces are invalid"

    .line 293
    .line 294
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 295
    .line 296
    .line 297
    :cond_a
    iget-object v0, p0, Lv33;->Y:Lok2;

    .line 298
    .line 299
    iget-object p0, p0, Lv33;->a0:Ljava/util/List;

    .line 300
    .line 301
    invoke-interface {p1, v3}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 302
    .line 303
    .line 304
    move-result p1

    .line 305
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 306
    .line 307
    .line 308
    move-result-object p0

    .line 309
    check-cast p0, Lzc0;

    .line 310
    .line 311
    invoke-virtual {v0, p0}, Lok2;->b(Lzc0;)V

    .line 312
    .line 313
    .line 314
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 315
    .line 316
    return-object p0

    .line 317
    :cond_b
    invoke-static {}, Lzi3;->h()Z

    .line 318
    .line 319
    .line 320
    move-result p0

    .line 321
    if-eqz p0, :cond_c

    .line 322
    .line 323
    const-string p0, "CXCP"

    .line 324
    .line 325
    invoke-static {v0}, Lyy3;->e(Lp70;)Z

    .line 326
    .line 327
    .line 328
    move-result v0

    .line 329
    new-instance v1, Ljava/lang/StringBuilder;

    .line 330
    .line 331
    const-string v2, "Failed to get Surfaces: isActive="

    .line 332
    .line 333
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 334
    .line 335
    .line 336
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 337
    .line 338
    .line 339
    const-string v0, ", surfaces="

    .line 340
    .line 341
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 342
    .line 343
    .line 344
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 345
    .line 346
    .line 347
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 348
    .line 349
    .line 350
    move-result-object p1

    .line 351
    invoke-static {p0, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 352
    .line 353
    .line 354
    :cond_c
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 355
    .line 356
    return-object p0

    .line 357
    :catch_0
    invoke-static {}, Lzi3;->j()Z

    .line 358
    .line 359
    .line 360
    move-result p0

    .line 361
    if-eqz p0, :cond_d

    .line 362
    .line 363
    const-string p0, "CXCP"

    .line 364
    .line 365
    const-string p1, "Failed to get Surfaces within 5000 ms"

    .line 366
    .line 367
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 368
    .line 369
    .line 370
    :cond_d
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 371
    .line 372
    return-object p0

    .line 373
    :catch_1
    move-exception p1

    .line 374
    invoke-static {}, Lzi3;->j()Z

    .line 375
    .line 376
    .line 377
    move-result v0

    .line 378
    if-eqz v0, :cond_e

    .line 379
    .line 380
    const-string v0, "CXCP"

    .line 381
    .line 382
    const-string v1, "Failed to get Surfaces: Surfaces closed"

    .line 383
    .line 384
    invoke-static {v0, v1, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 385
    .line 386
    .line 387
    :cond_e
    iget-object p0, p0, Lv33;->Y:Lok2;

    .line 388
    .line 389
    iget-object p1, p1, Lyc0;->W:Lzc0;

    .line 390
    .line 391
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 392
    .line 393
    .line 394
    invoke-virtual {p0, p1}, Lok2;->b(Lzc0;)V

    .line 395
    .line 396
    .line 397
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 398
    .line 399
    return-object p0

    .line 400
    :cond_f
    const-string p0, "Check failed."

    .line 401
    .line 402
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 403
    .line 404
    .line 405
    return-object v3
.end method
