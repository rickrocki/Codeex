.class public final Lyz0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lyz0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lyz0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 11
    iput-byte p3, p0, Lyz0;->W:B

    iput-object p1, p0, Lyz0;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lyz0;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method private final a()V
    .locals 2

    .line 1
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldq3;

    .line 4
    .line 5
    iget-object v0, v0, Ldq3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Ldq3;

    .line 11
    .line 12
    iget-object v1, v1, Ldq3;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Lcz1;

    .line 15
    .line 16
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Ljv2;

    .line 19
    .line 20
    invoke-interface {v1, p0}, Lcz1;->onComplete(Ljv2;)V

    .line 21
    .line 22
    .line 23
    monitor-exit v0

    .line 24
    return-void

    .line 25
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    throw p0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    goto :goto_0
.end method

.method private final b()V
    .locals 2

    .line 1
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldq3;

    .line 4
    .line 5
    iget-object v0, v0, Ldq3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Ldq3;

    .line 11
    .line 12
    iget-object v1, v1, Ldq3;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Lfz1;

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Ljv2;

    .line 21
    .line 22
    invoke-virtual {p0}, Ljv2;->d()Ljava/lang/Exception;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-static {p0}, Lmv3;->f(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    invoke-interface {v1, p0}, Lfz1;->onFailure(Ljava/lang/Exception;)V

    .line 30
    .line 31
    .line 32
    :cond_0
    monitor-exit v0

    .line 33
    return-void

    .line 34
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    throw p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    goto :goto_0
.end method

.method private final c()V
    .locals 2

    .line 1
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldq3;

    .line 4
    .line 5
    iget-object v0, v0, Ldq3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Ldq3;

    .line 11
    .line 12
    iget-object v1, v1, Ldq3;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Lkz1;

    .line 15
    .line 16
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Ljv2;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljv2;->e()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-interface {v1, p0}, Lkz1;->d(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    monitor-exit v0

    .line 28
    return-void

    .line 29
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    throw p0

    .line 31
    :catchall_0
    move-exception p0

    .line 32
    goto :goto_0
.end method


# virtual methods
.method public final run()V
    .locals 10

    .line 1
    iget-byte v0, p0, Lyz0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x3

    .line 6
    const/4 v4, 0x1

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v6, 0x0

    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v0, Ldq3;

    .line 15
    .line 16
    iget-object v1, v0, Ldq3;->Z:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v1, Lf24;

    .line 19
    .line 20
    :try_start_0
    iget-object v2, v0, Ldq3;->X:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v2, Lfr2;

    .line 23
    .line 24
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ljv2;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljv2;->e()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-interface {v2, p0}, Lfr2;->then(Ljava/lang/Object;)Ljv2;

    .line 33
    .line 34
    .line 35
    move-result-object p0
    :try_end_0
    .catch Lwg2; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 36
    if-nez p0, :cond_0

    .line 37
    .line 38
    new-instance p0, Ljava/lang/NullPointerException;

    .line 39
    .line 40
    const-string v0, "Continuation returned null"

    .line 41
    .line 42
    invoke-direct {p0, v0}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_0
    sget-object v1, Lpv2;->b:Lif0;

    .line 50
    .line 51
    invoke-virtual {p0, v1, v0}, Ljv2;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0, v1, v0}, Ljv2;->b(Ljava/util/concurrent/Executor;Lfz1;)Lf24;

    .line 55
    .line 56
    .line 57
    check-cast p0, Lf24;

    .line 58
    .line 59
    new-instance v2, Ldq3;

    .line 60
    .line 61
    invoke-direct {v2, v1, v0}, Ldq3;-><init>(Lif0;Lbz1;)V

    .line 62
    .line 63
    .line 64
    iget-object v0, p0, Lf24;->b:Lw5;

    .line 65
    .line 66
    invoke-virtual {v0, v2}, Lw5;->m(Luz3;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p0}, Lf24;->n()V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :catch_0
    move-exception p0

    .line 74
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 75
    .line 76
    .line 77
    goto :goto_0

    .line 78
    :catch_1
    invoke-virtual {v0}, Ldq3;->b()V

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :catch_2
    move-exception p0

    .line 83
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    instance-of v2, v2, Ljava/lang/Exception;

    .line 88
    .line 89
    if-eqz v2, :cond_1

    .line 90
    .line 91
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    check-cast p0, Ljava/lang/Exception;

    .line 96
    .line 97
    invoke-virtual {v0, p0}, Ldq3;->onFailure(Ljava/lang/Exception;)V

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :cond_1
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 102
    .line 103
    .line 104
    :goto_0
    return-void

    .line 105
    :pswitch_0
    invoke-direct {p0}, Lyz0;->c()V

    .line 106
    .line 107
    .line 108
    return-void

    .line 109
    :pswitch_1
    invoke-direct {p0}, Lyz0;->b()V

    .line 110
    .line 111
    .line 112
    return-void

    .line 113
    :pswitch_2
    invoke-direct {p0}, Lyz0;->a()V

    .line 114
    .line 115
    .line 116
    return-void

    .line 117
    :pswitch_3
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 118
    .line 119
    check-cast v0, Ldn3;

    .line 120
    .line 121
    iget-object v1, v0, Ldn3;->X:Lf24;

    .line 122
    .line 123
    :try_start_1
    iget-object v2, v0, Ldn3;->W:Lcom/google/mlkit/common/sdkinternal/zzg;

    .line 124
    .line 125
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 126
    .line 127
    check-cast p0, Ljv2;

    .line 128
    .line 129
    invoke-virtual {v2, p0}, Lcom/google/mlkit/common/sdkinternal/zzg;->then(Ljv2;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    check-cast p0, Ljv2;
    :try_end_1
    .catch Lwg2; {:try_start_1 .. :try_end_1} :catch_4
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3

    .line 134
    .line 135
    if-nez p0, :cond_2

    .line 136
    .line 137
    new-instance p0, Ljava/lang/NullPointerException;

    .line 138
    .line 139
    const-string v1, "Continuation returned null"

    .line 140
    .line 141
    invoke-direct {p0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v0, p0}, Ldn3;->onFailure(Ljava/lang/Exception;)V

    .line 145
    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_2
    sget-object v1, Lpv2;->b:Lif0;

    .line 149
    .line 150
    invoke-virtual {p0, v1, v0}, Ljv2;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 151
    .line 152
    .line 153
    invoke-virtual {p0, v1, v0}, Ljv2;->b(Ljava/util/concurrent/Executor;Lfz1;)Lf24;

    .line 154
    .line 155
    .line 156
    check-cast p0, Lf24;

    .line 157
    .line 158
    new-instance v2, Ldq3;

    .line 159
    .line 160
    invoke-direct {v2, v1, v0}, Ldq3;-><init>(Lif0;Lbz1;)V

    .line 161
    .line 162
    .line 163
    iget-object v0, p0, Lf24;->b:Lw5;

    .line 164
    .line 165
    invoke-virtual {v0, v2}, Lw5;->m(Luz3;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {p0}, Lf24;->n()V

    .line 169
    .line 170
    .line 171
    goto :goto_1

    .line 172
    :catch_3
    move-exception p0

    .line 173
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 174
    .line 175
    .line 176
    goto :goto_1

    .line 177
    :catch_4
    move-exception p0

    .line 178
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    instance-of v0, v0, Ljava/lang/Exception;

    .line 183
    .line 184
    if-eqz v0, :cond_3

    .line 185
    .line 186
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    check-cast p0, Ljava/lang/Exception;

    .line 191
    .line 192
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 193
    .line 194
    .line 195
    goto :goto_1

    .line 196
    :cond_3
    invoke-virtual {v1, p0}, Lf24;->i(Ljava/lang/Exception;)V

    .line 197
    .line 198
    .line 199
    :goto_1
    return-void

    .line 200
    :pswitch_4
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 201
    .line 202
    check-cast v0, Lsd3;

    .line 203
    .line 204
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 205
    .line 206
    check-cast p0, Lb90;

    .line 207
    .line 208
    iget-byte v5, p0, Lb90;->X:B

    .line 209
    .line 210
    if-lez v5, :cond_5

    .line 211
    .line 212
    iget-object v5, p0, Lb90;->Z:Ljava/lang/Object;

    .line 213
    .line 214
    check-cast v5, Landroid/os/Bundle;

    .line 215
    .line 216
    if-eqz v5, :cond_4

    .line 217
    .line 218
    const-string v6, "ConnectionlessLifecycleHelper"

    .line 219
    .line 220
    invoke-virtual {v5, v6}, Landroid/os/Bundle;->getBundle(Ljava/lang/String;)Landroid/os/Bundle;

    .line 221
    .line 222
    .line 223
    move-result-object v6

    .line 224
    :cond_4
    invoke-virtual {v0, v6}, Lsd3;->b(Landroid/os/Bundle;)V

    .line 225
    .line 226
    .line 227
    :cond_5
    iget-byte v5, p0, Lb90;->X:B

    .line 228
    .line 229
    if-lt v5, v2, :cond_6

    .line 230
    .line 231
    iput-boolean v4, v0, Lsd3;->X:Z

    .line 232
    .line 233
    invoke-virtual {v0}, Lsd3;->d()V

    .line 234
    .line 235
    .line 236
    :cond_6
    iget-byte v2, p0, Lb90;->X:B

    .line 237
    .line 238
    if-lt v2, v3, :cond_7

    .line 239
    .line 240
    invoke-virtual {v0}, Lsd3;->d()V

    .line 241
    .line 242
    .line 243
    :cond_7
    iget-byte p0, p0, Lb90;->X:B

    .line 244
    .line 245
    if-lt p0, v1, :cond_8

    .line 246
    .line 247
    invoke-virtual {v0}, Lsd3;->c()V

    .line 248
    .line 249
    .line 250
    :cond_8
    return-void

    .line 251
    :pswitch_5
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 252
    .line 253
    check-cast v0, Lsd3;

    .line 254
    .line 255
    iget-boolean v0, v0, Lsd3;->X:Z

    .line 256
    .line 257
    if-eqz v0, :cond_11

    .line 258
    .line 259
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 260
    .line 261
    check-cast v0, Laf3;

    .line 262
    .line 263
    iget-object v0, v0, Laf3;->b:Li50;

    .line 264
    .line 265
    iget v1, v0, Li50;->X:I

    .line 266
    .line 267
    if-eqz v1, :cond_9

    .line 268
    .line 269
    iget-object v1, v0, Li50;->Y:Landroid/app/PendingIntent;

    .line 270
    .line 271
    if-eqz v1, :cond_9

    .line 272
    .line 273
    move v1, v4

    .line 274
    goto :goto_2

    .line 275
    :cond_9
    move v1, v5

    .line 276
    :goto_2
    iget-object v7, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 277
    .line 278
    check-cast v7, Lsd3;

    .line 279
    .line 280
    if-eqz v1, :cond_a

    .line 281
    .line 282
    iget-object v1, v7, Lsd3;->W:Lhl1;

    .line 283
    .line 284
    invoke-virtual {v7}, Lsd3;->a()Landroid/app/Activity;

    .line 285
    .line 286
    .line 287
    move-result-object v2

    .line 288
    iget-object v0, v0, Li50;->Y:Landroid/app/PendingIntent;

    .line 289
    .line 290
    invoke-static {v0}, Lmv3;->f(Ljava/lang/Object;)V

    .line 291
    .line 292
    .line 293
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 294
    .line 295
    check-cast p0, Laf3;

    .line 296
    .line 297
    iget p0, p0, Laf3;->a:I

    .line 298
    .line 299
    sget v3, Lcom/google/android/gms/common/api/GoogleApiActivity;->X:I

    .line 300
    .line 301
    const-class v3, Lcom/google/android/gms/common/api/GoogleApiActivity;

    .line 302
    .line 303
    new-instance v6, Landroid/content/Intent;

    .line 304
    .line 305
    invoke-direct {v6, v2, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 306
    .line 307
    .line 308
    const-string v2, "pending_intent"

    .line 309
    .line 310
    invoke-virtual {v6, v2, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;

    .line 311
    .line 312
    .line 313
    const-string v0, "failing_client_id"

    .line 314
    .line 315
    invoke-virtual {v6, v0, p0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 316
    .line 317
    .line 318
    const-string p0, "notify_manager"

    .line 319
    .line 320
    invoke-virtual {v6, p0, v5}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 321
    .line 322
    .line 323
    invoke-interface {v1, v6, v4}, Lhl1;->startActivityForResult(Landroid/content/Intent;I)V

    .line 324
    .line 325
    .line 326
    goto/16 :goto_5

    .line 327
    .line 328
    :cond_a
    invoke-virtual {v7}, Lsd3;->a()Landroid/app/Activity;

    .line 329
    .line 330
    .line 331
    move-result-object v1

    .line 332
    iget v8, v0, Li50;->X:I

    .line 333
    .line 334
    iget-object v7, v7, Lsd3;->a0:La11;

    .line 335
    .line 336
    invoke-virtual {v7, v1, v6, v8}, La11;->a(Landroid/content/Context;Ljava/lang/String;I)Landroid/content/Intent;

    .line 337
    .line 338
    .line 339
    move-result-object v1

    .line 340
    if-eqz v1, :cond_b

    .line 341
    .line 342
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 343
    .line 344
    check-cast v1, Lsd3;

    .line 345
    .line 346
    invoke-virtual {v1}, Lsd3;->a()Landroid/app/Activity;

    .line 347
    .line 348
    .line 349
    move-result-object v2

    .line 350
    iget-object v3, v1, Lsd3;->W:Lhl1;

    .line 351
    .line 352
    iget v0, v0, Li50;->X:I

    .line 353
    .line 354
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 355
    .line 356
    check-cast p0, Lsd3;

    .line 357
    .line 358
    iget-object v1, v1, Lsd3;->a0:La11;

    .line 359
    .line 360
    invoke-virtual {v1, v2, v3, v0, p0}, La11;->g(Landroid/app/Activity;Lhl1;ILandroid/content/DialogInterface$OnCancelListener;)V

    .line 361
    .line 362
    .line 363
    goto/16 :goto_5

    .line 364
    .line 365
    :cond_b
    iget v1, v0, Li50;->X:I

    .line 366
    .line 367
    iget-object v7, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 368
    .line 369
    check-cast v7, Lsd3;

    .line 370
    .line 371
    const/16 v8, 0x12

    .line 372
    .line 373
    if-ne v1, v8, :cond_10

    .line 374
    .line 375
    iget-object v0, v7, Lsd3;->a0:La11;

    .line 376
    .line 377
    invoke-virtual {v7}, Lsd3;->a()Landroid/app/Activity;

    .line 378
    .line 379
    .line 380
    move-result-object v1

    .line 381
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 382
    .line 383
    .line 384
    new-instance v0, Landroid/widget/ProgressBar;

    .line 385
    .line 386
    const v9, 0x101007a

    .line 387
    .line 388
    .line 389
    invoke-direct {v0, v1, v6, v9}, Landroid/widget/ProgressBar;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 390
    .line 391
    .line 392
    invoke-virtual {v0, v4}, Landroid/widget/ProgressBar;->setIndeterminate(Z)V

    .line 393
    .line 394
    .line 395
    invoke-virtual {v0, v5}, Landroid/view/View;->setVisibility(I)V

    .line 396
    .line 397
    .line 398
    new-instance v4, Landroid/app/AlertDialog$Builder;

    .line 399
    .line 400
    invoke-direct {v4, v1}, Landroid/app/AlertDialog$Builder;-><init>(Landroid/content/Context;)V

    .line 401
    .line 402
    .line 403
    invoke-virtual {v4, v0}, Landroid/app/AlertDialog$Builder;->setView(Landroid/view/View;)Landroid/app/AlertDialog$Builder;

    .line 404
    .line 405
    .line 406
    invoke-static {v1, v8}, Lbe3;->b(Landroid/content/Context;I)Ljava/lang/String;

    .line 407
    .line 408
    .line 409
    move-result-object v0

    .line 410
    invoke-virtual {v4, v0}, Landroid/app/AlertDialog$Builder;->setMessage(Ljava/lang/CharSequence;)Landroid/app/AlertDialog$Builder;

    .line 411
    .line 412
    .line 413
    const-string v0, ""

    .line 414
    .line 415
    invoke-virtual {v4, v0, v6}, Landroid/app/AlertDialog$Builder;->setPositiveButton(Ljava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)Landroid/app/AlertDialog$Builder;

    .line 416
    .line 417
    .line 418
    invoke-virtual {v4}, Landroid/app/AlertDialog$Builder;->create()Landroid/app/AlertDialog;

    .line 419
    .line 420
    .line 421
    move-result-object v0

    .line 422
    const-string v4, "GooglePlayServicesUpdatingDialog"

    .line 423
    .line 424
    invoke-static {v1, v0, v4, v7}, La11;->e(Landroid/app/Activity;Landroid/app/AlertDialog;Ljava/lang/String;Landroid/content/DialogInterface$OnCancelListener;)V

    .line 425
    .line 426
    .line 427
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 428
    .line 429
    check-cast v1, Lsd3;

    .line 430
    .line 431
    invoke-virtual {v1}, Lsd3;->a()Landroid/app/Activity;

    .line 432
    .line 433
    .line 434
    move-result-object v4

    .line 435
    invoke-virtual {v4}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 436
    .line 437
    .line 438
    move-result-object v4

    .line 439
    new-instance v7, Ltk2;

    .line 440
    .line 441
    const/16 v8, 0xd

    .line 442
    .line 443
    invoke-direct {v7, p0, v0, v8}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 444
    .line 445
    .line 446
    iget-object v1, v1, Lsd3;->a0:La11;

    .line 447
    .line 448
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 449
    .line 450
    .line 451
    new-instance v1, Landroid/content/IntentFilter;

    .line 452
    .line 453
    const-string v8, "android.intent.action.PACKAGE_ADDED"

    .line 454
    .line 455
    invoke-direct {v1, v8}, Landroid/content/IntentFilter;-><init>(Ljava/lang/String;)V

    .line 456
    .line 457
    .line 458
    const-string v8, "package"

    .line 459
    .line 460
    invoke-virtual {v1, v8}, Landroid/content/IntentFilter;->addDataScheme(Ljava/lang/String;)V

    .line 461
    .line 462
    .line 463
    new-instance v8, Lzd3;

    .line 464
    .line 465
    invoke-direct {v8, v7}, Lzd3;-><init>(Ltk2;)V

    .line 466
    .line 467
    .line 468
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 469
    .line 470
    const/16 v9, 0x21

    .line 471
    .line 472
    if-lt v7, v9, :cond_d

    .line 473
    .line 474
    if-ge v7, v9, :cond_c

    .line 475
    .line 476
    move v2, v5

    .line 477
    :cond_c
    invoke-static {v4, v8, v1, v2}, Lzv2;->b(Landroid/content/Context;Lzd3;Landroid/content/IntentFilter;I)Landroid/content/Intent;

    .line 478
    .line 479
    .line 480
    goto :goto_3

    .line 481
    :cond_d
    invoke-virtual {v4, v8, v1}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 482
    .line 483
    .line 484
    :goto_3
    iput-object v4, v8, Lzd3;->a:Landroid/content/Context;

    .line 485
    .line 486
    invoke-static {v4}, Lj11;->c(Landroid/content/Context;)Z

    .line 487
    .line 488
    .line 489
    move-result v1

    .line 490
    if-nez v1, :cond_11

    .line 491
    .line 492
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 493
    .line 494
    check-cast p0, Lsd3;

    .line 495
    .line 496
    iget-object v1, p0, Lsd3;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 497
    .line 498
    invoke-virtual {v1, v6}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 499
    .line 500
    .line 501
    iget-object p0, p0, Lsd3;->c0:Le11;

    .line 502
    .line 503
    iget-object p0, p0, Le11;->n:Lhf3;

    .line 504
    .line 505
    invoke-virtual {p0, v3}, Landroid/os/Handler;->obtainMessage(I)Landroid/os/Message;

    .line 506
    .line 507
    .line 508
    move-result-object v1

    .line 509
    invoke-virtual {p0, v1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 510
    .line 511
    .line 512
    invoke-virtual {v0}, Landroid/app/Dialog;->isShowing()Z

    .line 513
    .line 514
    .line 515
    move-result p0

    .line 516
    if-eqz p0, :cond_e

    .line 517
    .line 518
    invoke-virtual {v0}, Landroid/app/Dialog;->dismiss()V

    .line 519
    .line 520
    .line 521
    :cond_e
    monitor-enter v8

    .line 522
    :try_start_2
    iget-object p0, v8, Lzd3;->a:Landroid/content/Context;

    .line 523
    .line 524
    if-eqz p0, :cond_f

    .line 525
    .line 526
    invoke-virtual {p0, v8}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V

    .line 527
    .line 528
    .line 529
    :cond_f
    iput-object v6, v8, Lzd3;->a:Landroid/content/Context;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 530
    .line 531
    monitor-exit v8

    .line 532
    goto :goto_5

    .line 533
    :goto_4
    :try_start_3
    monitor-exit v8
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 534
    throw p0

    .line 535
    :catchall_0
    move-exception p0

    .line 536
    goto :goto_4

    .line 537
    :cond_10
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 538
    .line 539
    check-cast p0, Laf3;

    .line 540
    .line 541
    iget p0, p0, Laf3;->a:I

    .line 542
    .line 543
    iget-object v1, v7, Lsd3;->Y:Ljava/util/concurrent/atomic/AtomicReference;

    .line 544
    .line 545
    invoke-virtual {v1, v6}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 546
    .line 547
    .line 548
    iget-object v1, v7, Lsd3;->c0:Le11;

    .line 549
    .line 550
    invoke-virtual {v1, v0, p0}, Le11;->g(Li50;I)V

    .line 551
    .line 552
    .line 553
    :cond_11
    :goto_5
    return-void

    .line 554
    :pswitch_6
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 555
    .line 556
    check-cast v0, Lhe3;

    .line 557
    .line 558
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 559
    .line 560
    check-cast p0, Lye3;

    .line 561
    .line 562
    iget-object v2, p0, Lye3;->X:Li50;

    .line 563
    .line 564
    invoke-virtual {v2}, Li50;->b()Z

    .line 565
    .line 566
    .line 567
    move-result v4

    .line 568
    if-eqz v4, :cond_16

    .line 569
    .line 570
    iget-object p0, p0, Lye3;->Y:Lif3;

    .line 571
    .line 572
    invoke-static {p0}, Lmv3;->f(Ljava/lang/Object;)V

    .line 573
    .line 574
    .line 575
    iget-object v2, p0, Lif3;->Y:Li50;

    .line 576
    .line 577
    invoke-virtual {v2}, Li50;->b()Z

    .line 578
    .line 579
    .line 580
    move-result v4

    .line 581
    if-nez v4, :cond_12

    .line 582
    .line 583
    invoke-static {v2}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 584
    .line 585
    .line 586
    move-result-object p0

    .line 587
    new-instance v1, Ljava/lang/Exception;

    .line 588
    .line 589
    invoke-direct {v1}, Ljava/lang/Exception;-><init>()V

    .line 590
    .line 591
    .line 592
    const-string v3, "Sign-in succeeded with resolve account failure: "

    .line 593
    .line 594
    const-string v4, "SignInCoordinator"

    .line 595
    .line 596
    invoke-virtual {v3, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 597
    .line 598
    .line 599
    move-result-object p0

    .line 600
    invoke-static {v4, p0, v1}, Landroid/util/Log;->wtf(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 601
    .line 602
    .line 603
    iget-object p0, v0, Lhe3;->k:Lp4;

    .line 604
    .line 605
    invoke-virtual {p0, v2}, Lp4;->g(Li50;)V

    .line 606
    .line 607
    .line 608
    iget-object p0, v0, Lhe3;->j:Llm2;

    .line 609
    .line 610
    invoke-virtual {p0}, Lcom/google/android/gms/common/internal/a;->o()V

    .line 611
    .line 612
    .line 613
    goto :goto_8

    .line 614
    :cond_12
    iget-object v2, v0, Lhe3;->k:Lp4;

    .line 615
    .line 616
    iget-object p0, p0, Lif3;->X:Landroid/os/IBinder;

    .line 617
    .line 618
    if-eqz p0, :cond_14

    .line 619
    .line 620
    sget v4, Lr1;->e:I

    .line 621
    .line 622
    const-string v4, "com.google.android.gms.common.internal.IAccountAccessor"

    .line 623
    .line 624
    invoke-interface {p0, v4}, Landroid/os/IBinder;->queryLocalInterface(Ljava/lang/String;)Landroid/os/IInterface;

    .line 625
    .line 626
    .line 627
    move-result-object v5

    .line 628
    instance-of v6, v5, Lx91;

    .line 629
    .line 630
    if-eqz v6, :cond_13

    .line 631
    .line 632
    move-object v6, v5

    .line 633
    check-cast v6, Lx91;

    .line 634
    .line 635
    goto :goto_6

    .line 636
    :cond_13
    new-instance v6, Lh24;

    .line 637
    .line 638
    invoke-direct {v6, p0, v4, v3}, Lmd3;-><init>(Landroid/os/IBinder;Ljava/lang/String;B)V

    .line 639
    .line 640
    .line 641
    :cond_14
    :goto_6
    iget-object p0, v0, Lhe3;->h:Ljava/util/Set;

    .line 642
    .line 643
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 644
    .line 645
    .line 646
    if-eqz v6, :cond_15

    .line 647
    .line 648
    if-eqz p0, :cond_15

    .line 649
    .line 650
    iput-object v6, v2, Lp4;->Z:Ljava/lang/Object;

    .line 651
    .line 652
    iput-object p0, v2, Lp4;->a0:Ljava/lang/Object;

    .line 653
    .line 654
    iget-boolean v1, v2, Lp4;->W:Z

    .line 655
    .line 656
    if-eqz v1, :cond_17

    .line 657
    .line 658
    iget-object v1, v2, Lp4;->X:Ljava/lang/Object;

    .line 659
    .line 660
    check-cast v1, Lw6;

    .line 661
    .line 662
    invoke-interface {v1, v6, p0}, Lw6;->m(Lx91;Ljava/util/Set;)V

    .line 663
    .line 664
    .line 665
    goto :goto_7

    .line 666
    :cond_15
    new-instance p0, Ljava/lang/Exception;

    .line 667
    .line 668
    invoke-direct {p0}, Ljava/lang/Exception;-><init>()V

    .line 669
    .line 670
    .line 671
    const-string v3, "GoogleApiManager"

    .line 672
    .line 673
    const-string v4, "Received null response from onSignInSuccess"

    .line 674
    .line 675
    invoke-static {v3, v4, p0}, Landroid/util/Log;->wtf(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 676
    .line 677
    .line 678
    new-instance p0, Li50;

    .line 679
    .line 680
    invoke-direct {p0, v1}, Li50;-><init>(I)V

    .line 681
    .line 682
    .line 683
    invoke-virtual {v2, p0}, Lp4;->g(Li50;)V

    .line 684
    .line 685
    .line 686
    goto :goto_7

    .line 687
    :cond_16
    iget-object p0, v0, Lhe3;->k:Lp4;

    .line 688
    .line 689
    invoke-virtual {p0, v2}, Lp4;->g(Li50;)V

    .line 690
    .line 691
    .line 692
    :cond_17
    :goto_7
    iget-object p0, v0, Lhe3;->j:Llm2;

    .line 693
    .line 694
    invoke-virtual {p0}, Lcom/google/android/gms/common/internal/a;->o()V

    .line 695
    .line 696
    .line 697
    :goto_8
    return-void

    .line 698
    :pswitch_7
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 699
    .line 700
    check-cast v0, Li50;

    .line 701
    .line 702
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 703
    .line 704
    check-cast p0, Lp4;

    .line 705
    .line 706
    iget-object v1, p0, Lp4;->X:Ljava/lang/Object;

    .line 707
    .line 708
    check-cast v1, Lw6;

    .line 709
    .line 710
    iget-object v2, p0, Lp4;->b0:Ljava/lang/Object;

    .line 711
    .line 712
    check-cast v2, Le11;

    .line 713
    .line 714
    iget-object v2, v2, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 715
    .line 716
    iget-object v3, p0, Lp4;->Y:Ljava/lang/Object;

    .line 717
    .line 718
    check-cast v3, Lh7;

    .line 719
    .line 720
    invoke-virtual {v2, v3}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 721
    .line 722
    .line 723
    move-result-object v2

    .line 724
    check-cast v2, Lwd3;

    .line 725
    .line 726
    if-eqz v2, :cond_1a

    .line 727
    .line 728
    invoke-virtual {v0}, Li50;->b()Z

    .line 729
    .line 730
    .line 731
    move-result v3

    .line 732
    if-eqz v3, :cond_19

    .line 733
    .line 734
    iput-boolean v4, p0, Lp4;->W:Z

    .line 735
    .line 736
    invoke-interface {v1}, Lw6;->l()Z

    .line 737
    .line 738
    .line 739
    move-result v0

    .line 740
    if-eqz v0, :cond_18

    .line 741
    .line 742
    iget-boolean v0, p0, Lp4;->W:Z

    .line 743
    .line 744
    if-eqz v0, :cond_1a

    .line 745
    .line 746
    iget-object v0, p0, Lp4;->Z:Ljava/lang/Object;

    .line 747
    .line 748
    check-cast v0, Lx91;

    .line 749
    .line 750
    if-eqz v0, :cond_1a

    .line 751
    .line 752
    iget-object p0, p0, Lp4;->a0:Ljava/lang/Object;

    .line 753
    .line 754
    check-cast p0, Ljava/util/Set;

    .line 755
    .line 756
    invoke-interface {v1, v0, p0}, Lw6;->m(Lx91;Ljava/util/Set;)V

    .line 757
    .line 758
    .line 759
    goto :goto_9

    .line 760
    :cond_18
    :try_start_4
    invoke-interface {v1}, Lw6;->a()Ljava/util/Set;

    .line 761
    .line 762
    .line 763
    move-result-object p0

    .line 764
    invoke-interface {v1, v6, p0}, Lw6;->m(Lx91;Ljava/util/Set;)V
    :try_end_4
    .catch Ljava/lang/SecurityException; {:try_start_4 .. :try_end_4} :catch_5

    .line 765
    .line 766
    .line 767
    goto :goto_9

    .line 768
    :catch_5
    move-exception p0

    .line 769
    const-string v0, "GoogleApiManager"

    .line 770
    .line 771
    const-string v3, "Failed to get service from broker. "

    .line 772
    .line 773
    invoke-static {v0, v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 774
    .line 775
    .line 776
    const-string p0, "Failed to get service from broker."

    .line 777
    .line 778
    invoke-interface {v1, p0}, Lw6;->b(Ljava/lang/String;)V

    .line 779
    .line 780
    .line 781
    new-instance p0, Li50;

    .line 782
    .line 783
    const/16 v0, 0xa

    .line 784
    .line 785
    invoke-direct {p0, v0}, Li50;-><init>(I)V

    .line 786
    .line 787
    .line 788
    invoke-virtual {v2, p0, v6}, Lwd3;->n(Li50;Ljava/lang/RuntimeException;)V

    .line 789
    .line 790
    .line 791
    goto :goto_9

    .line 792
    :cond_19
    invoke-virtual {v2, v0, v6}, Lwd3;->n(Li50;Ljava/lang/RuntimeException;)V

    .line 793
    .line 794
    .line 795
    :cond_1a
    :goto_9
    return-void

    .line 796
    :pswitch_8
    const-string v0, "tmpfile"

    .line 797
    .line 798
    iget-object v1, p0, Lyz0;->X:Ljava/lang/Object;

    .line 799
    .line 800
    check-cast v1, Landroid/view/View;

    .line 801
    .line 802
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 803
    .line 804
    check-cast p0, Ls73;

    .line 805
    .line 806
    iget v2, p0, Ls73;->c:I

    .line 807
    .line 808
    iget-object v3, p0, Ls73;->h:Ljava/lang/String;

    .line 809
    .line 810
    :try_start_5
    invoke-virtual {v0, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 811
    .line 812
    .line 813
    move-result v4

    .line 814
    const/4 v5, -0x1

    .line 815
    if-eqz v4, :cond_1b

    .line 816
    .line 817
    if-ne v5, v2, :cond_1b

    .line 818
    .line 819
    invoke-virtual {p0, v1}, Ls73;->r(Landroid/view/View;)V

    .line 820
    .line 821
    .line 822
    goto/16 :goto_b

    .line 823
    .line 824
    :cond_1b
    invoke-virtual {v0, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 825
    .line 826
    .line 827
    move-result v0

    .line 828
    if-eqz v0, :cond_1c

    .line 829
    .line 830
    if-eq v5, v2, :cond_1c

    .line 831
    .line 832
    new-instance v0, Ljava/io/FileOutputStream;

    .line 833
    .line 834
    iget-object v2, p0, Ls73;->g:Ljava/io/File;

    .line 835
    .line 836
    invoke-direct {v0, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 837
    .line 838
    .line 839
    :try_start_6
    invoke-virtual {p0, v1, v0}, Ls73;->b(Landroid/view/View;Ljava/io/OutputStream;)Landroid/graphics/Point;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 840
    .line 841
    .line 842
    :try_start_7
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 843
    .line 844
    .line 845
    iget-object v0, p0, Ls73;->i:Lcom/facebook/react/bridge/Promise;

    .line 846
    .line 847
    invoke-static {v2}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 848
    .line 849
    .line 850
    move-result-object v1

    .line 851
    invoke-virtual {v1}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 852
    .line 853
    .line 854
    move-result-object v1

    .line 855
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 856
    .line 857
    .line 858
    goto :goto_b

    .line 859
    :catchall_1
    move-exception v1

    .line 860
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 861
    .line 862
    .line 863
    throw v1

    .line 864
    :cond_1c
    const-string v0, "base64"

    .line 865
    .line 866
    invoke-virtual {v0, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 867
    .line 868
    .line 869
    move-result v0

    .line 870
    if-nez v0, :cond_1d

    .line 871
    .line 872
    const-string v0, "zip-base64"

    .line 873
    .line 874
    invoke-virtual {v0, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 875
    .line 876
    .line 877
    move-result v0

    .line 878
    if-nez v0, :cond_1d

    .line 879
    .line 880
    const-string v0, "data-uri"

    .line 881
    .line 882
    invoke-virtual {v0, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 883
    .line 884
    .line 885
    move-result v0

    .line 886
    if-eqz v0, :cond_1f

    .line 887
    .line 888
    invoke-virtual {p0, v1}, Ls73;->q(Landroid/view/View;)V

    .line 889
    .line 890
    .line 891
    goto :goto_b

    .line 892
    :cond_1d
    invoke-virtual {p0, v1}, Ls73;->p(Landroid/view/View;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 893
    .line 894
    .line 895
    goto :goto_b

    .line 896
    :catchall_2
    move-exception v0

    .line 897
    sget-object v1, Ls73;->n:Lra0;

    .line 898
    .line 899
    const-string v1, "s73"

    .line 900
    .line 901
    const-string v2, "Failed to capture view snapshot"

    .line 902
    .line 903
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 904
    .line 905
    .line 906
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 907
    .line 908
    .line 909
    move-result-object v1

    .line 910
    if-eqz v1, :cond_1e

    .line 911
    .line 912
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 913
    .line 914
    .line 915
    move-result-object v1

    .line 916
    goto :goto_a

    .line 917
    :cond_1e
    invoke-virtual {v0}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 918
    .line 919
    .line 920
    move-result-object v1

    .line 921
    :goto_a
    new-instance v2, Ljava/lang/StringBuilder;

    .line 922
    .line 923
    const-string v3, "Failed to capture view snapshot: "

    .line 924
    .line 925
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 926
    .line 927
    .line 928
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 929
    .line 930
    .line 931
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 932
    .line 933
    .line 934
    move-result-object v1

    .line 935
    invoke-virtual {p0, v1, v0}, Ls73;->n(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 936
    .line 937
    .line 938
    :cond_1f
    :goto_b
    return-void

    .line 939
    :pswitch_9
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 940
    .line 941
    check-cast v0, Ldx2;

    .line 942
    .line 943
    iget-object v0, v0, Ldx2;->c:Lex2;

    .line 944
    .line 945
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 946
    .line 947
    check-cast p0, Landroid/util/Pair;

    .line 948
    .line 949
    iget-object v1, p0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 950
    .line 951
    check-cast v1, Ly50;

    .line 952
    .line 953
    iget-object p0, p0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 954
    .line 955
    check-cast p0, Li62;

    .line 956
    .line 957
    move-object v2, p0

    .line 958
    check-cast v2, Lth;

    .line 959
    .line 960
    iget-object v2, v2, Lth;->c:Lxf1;

    .line 961
    .line 962
    const-string v3, "ThrottlingProducer"

    .line 963
    .line 964
    invoke-virtual {v2, p0, v3, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 965
    .line 966
    .line 967
    iget-object v2, v0, Lex2;->a:Lae2;

    .line 968
    .line 969
    new-instance v3, Ldx2;

    .line 970
    .line 971
    invoke-direct {v3, v0, v1}, Ldx2;-><init>(Lex2;Ly50;)V

    .line 972
    .line 973
    .line 974
    invoke-virtual {v2, v3, p0}, Lae2;->a(Ly50;Li62;)V

    .line 975
    .line 976
    .line 977
    return-void

    .line 978
    :pswitch_a
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 979
    .line 980
    check-cast v0, Lnu0;

    .line 981
    .line 982
    iget-object v1, v0, Lnu0;->X:Ljava/lang/Object;

    .line 983
    .line 984
    check-cast v1, Lmv2;

    .line 985
    .line 986
    :try_start_8
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 987
    .line 988
    check-cast p0, Ljava/util/concurrent/Callable;

    .line 989
    .line 990
    invoke-interface {p0}, Ljava/util/concurrent/Callable;->call()Ljava/lang/Object;

    .line 991
    .line 992
    .line 993
    move-result-object p0

    .line 994
    invoke-virtual {v1, p0}, Lmv2;->g(Ljava/lang/Object;)Z

    .line 995
    .line 996
    .line 997
    move-result p0

    .line 998
    if-nez p0, :cond_20

    .line 999
    .line 1000
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 1001
    .line 1002
    const-string v2, "Cannot set the result of a completed task."

    .line 1003
    .line 1004
    invoke-direct {p0, v2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 1005
    .line 1006
    .line 1007
    throw p0
    :try_end_8
    .catch Ljava/util/concurrent/CancellationException; {:try_start_8 .. :try_end_8} :catch_7
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_6

    .line 1008
    :catch_6
    move-exception p0

    .line 1009
    invoke-virtual {v0, p0}, Lnu0;->l(Ljava/lang/Exception;)V

    .line 1010
    .line 1011
    .line 1012
    goto :goto_c

    .line 1013
    :catch_7
    invoke-virtual {v1}, Lmv2;->f()Z

    .line 1014
    .line 1015
    .line 1016
    move-result p0

    .line 1017
    if-nez p0, :cond_20

    .line 1018
    .line 1019
    const-string p0, "Cannot cancel a completed task."

    .line 1020
    .line 1021
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1022
    .line 1023
    .line 1024
    :cond_20
    :goto_c
    return-void

    .line 1025
    :pswitch_b
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1026
    .line 1027
    check-cast v0, Lzw;

    .line 1028
    .line 1029
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1030
    .line 1031
    check-cast p0, Ljo0;

    .line 1032
    .line 1033
    invoke-virtual {v0, p0}, Lzw;->C(Li70;)V

    .line 1034
    .line 1035
    .line 1036
    return-void

    .line 1037
    :pswitch_c
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1038
    .line 1039
    check-cast v0, Lpj0;

    .line 1040
    .line 1041
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1042
    .line 1043
    invoke-virtual {v0, p0}, Lpj0;->accept(Ljava/lang/Object;)V

    .line 1044
    .line 1045
    .line 1046
    return-void

    .line 1047
    :pswitch_d
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1048
    .line 1049
    check-cast v0, Lqb;

    .line 1050
    .line 1051
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1052
    .line 1053
    iget-object v1, v0, Lqb;->Y:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 1054
    .line 1055
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 1056
    .line 1057
    .line 1058
    move-result v1

    .line 1059
    iget-object v2, v0, Lqb;->a0:Lof3;

    .line 1060
    .line 1061
    if-eqz v1, :cond_21

    .line 1062
    .line 1063
    iget-object p0, v2, Lof3;->h:Lqb;

    .line 1064
    .line 1065
    if-ne p0, v0, :cond_24

    .line 1066
    .line 1067
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 1068
    .line 1069
    .line 1070
    iput-object v6, v2, Lof3;->h:Lqb;

    .line 1071
    .line 1072
    invoke-virtual {v2}, Lof3;->a()V

    .line 1073
    .line 1074
    .line 1075
    goto :goto_d

    .line 1076
    :cond_21
    iget-object v1, v2, Lof3;->g:Lqb;

    .line 1077
    .line 1078
    if-eq v1, v0, :cond_22

    .line 1079
    .line 1080
    iget-object p0, v2, Lof3;->h:Lqb;

    .line 1081
    .line 1082
    if-ne p0, v0, :cond_24

    .line 1083
    .line 1084
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 1085
    .line 1086
    .line 1087
    iput-object v6, v2, Lof3;->h:Lqb;

    .line 1088
    .line 1089
    invoke-virtual {v2}, Lof3;->a()V

    .line 1090
    .line 1091
    .line 1092
    goto :goto_d

    .line 1093
    :cond_22
    iget-boolean v1, v2, Lof3;->c:Z

    .line 1094
    .line 1095
    if-nez v1, :cond_24

    .line 1096
    .line 1097
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 1098
    .line 1099
    .line 1100
    iput-object v6, v2, Lof3;->g:Lqb;

    .line 1101
    .line 1102
    iget-object v1, v2, Lof3;->a:Lwm1;

    .line 1103
    .line 1104
    if-eqz v1, :cond_24

    .line 1105
    .line 1106
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 1107
    .line 1108
    .line 1109
    move-result-object v2

    .line 1110
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 1111
    .line 1112
    .line 1113
    move-result-object v4

    .line 1114
    if-ne v2, v4, :cond_23

    .line 1115
    .line 1116
    invoke-virtual {v1, p0}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 1117
    .line 1118
    .line 1119
    goto :goto_d

    .line 1120
    :cond_23
    invoke-virtual {v1, p0}, Lbu1;->k(Ljava/lang/Object;)V

    .line 1121
    .line 1122
    .line 1123
    :cond_24
    :goto_d
    iput v3, v0, Lqb;->X:I

    .line 1124
    .line 1125
    return-void

    .line 1126
    :cond_25
    :pswitch_e
    :try_start_9
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1127
    .line 1128
    check-cast v0, Ljava/lang/Runnable;

    .line 1129
    .line 1130
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 1131
    .line 1132
    .line 1133
    goto :goto_e

    .line 1134
    :catchall_3
    move-exception v0

    .line 1135
    :try_start_a
    sget-object v1, Ltk0;->W:Ltk0;

    .line 1136
    .line 1137
    invoke-static {v1, v0}, Lxy3;->a(Lg70;Ljava/lang/Throwable;)V

    .line 1138
    .line 1139
    .line 1140
    :goto_e
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1141
    .line 1142
    check-cast v0, Lml1;

    .line 1143
    .line 1144
    invoke-virtual {v0}, Lml1;->U()Ljava/lang/Runnable;

    .line 1145
    .line 1146
    .line 1147
    move-result-object v0

    .line 1148
    if-eqz v0, :cond_26

    .line 1149
    .line 1150
    iput-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1151
    .line 1152
    add-int/2addr v5, v4

    .line 1153
    const/16 v0, 0x10

    .line 1154
    .line 1155
    if-lt v5, v0, :cond_25

    .line 1156
    .line 1157
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1158
    .line 1159
    check-cast v0, Lml1;

    .line 1160
    .line 1161
    iget-object v1, v0, Lml1;->Z:Li70;

    .line 1162
    .line 1163
    invoke-static {v1, v0}, Lso1;->e(Li70;Lg70;)Z

    .line 1164
    .line 1165
    .line 1166
    move-result v0

    .line 1167
    if-eqz v0, :cond_25

    .line 1168
    .line 1169
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1170
    .line 1171
    check-cast v0, Lml1;

    .line 1172
    .line 1173
    iget-object v1, v0, Lml1;->Z:Li70;

    .line 1174
    .line 1175
    invoke-static {v1, v0, p0}, Lso1;->d(Li70;Lg70;Ljava/lang/Runnable;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 1176
    .line 1177
    .line 1178
    :cond_26
    return-void

    .line 1179
    :catchall_4
    move-exception v0

    .line 1180
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1181
    .line 1182
    check-cast p0, Lml1;

    .line 1183
    .line 1184
    iget-object v1, p0, Lml1;->d0:Ljava/lang/Object;

    .line 1185
    .line 1186
    monitor-enter v1

    .line 1187
    :try_start_b
    sget-object v2, Lml1;->e0:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 1188
    .line 1189
    invoke-virtual {v2, p0}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 1190
    .line 1191
    .line 1192
    monitor-exit v1

    .line 1193
    throw v0

    .line 1194
    :catchall_5
    move-exception p0

    .line 1195
    monitor-exit v1

    .line 1196
    throw p0

    .line 1197
    :pswitch_f
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1198
    .line 1199
    check-cast v0, Lcom/google/android/datatransport/runtime/scheduling/jobscheduling/JobInfoSchedulerService;

    .line 1200
    .line 1201
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1202
    .line 1203
    check-cast p0, Landroid/app/job/JobParameters;

    .line 1204
    .line 1205
    sget v1, Lcom/google/android/datatransport/runtime/scheduling/jobscheduling/JobInfoSchedulerService;->W:I

    .line 1206
    .line 1207
    invoke-virtual {v0, p0, v5}, Landroid/app/job/JobService;->jobFinished(Landroid/app/job/JobParameters;Z)V

    .line 1208
    .line 1209
    .line 1210
    return-void

    .line 1211
    :pswitch_10
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1212
    .line 1213
    check-cast v0, Ljk1;

    .line 1214
    .line 1215
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1216
    .line 1217
    check-cast p0, Le72;

    .line 1218
    .line 1219
    monitor-enter v0

    .line 1220
    :try_start_c
    iget-object v1, v0, Ljk1;->b:Ljava/util/Set;

    .line 1221
    .line 1222
    if-nez v1, :cond_27

    .line 1223
    .line 1224
    iget-object v1, v0, Ljk1;->a:Ljava/util/Set;

    .line 1225
    .line 1226
    invoke-interface {v1, p0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 1227
    .line 1228
    .line 1229
    goto :goto_f

    .line 1230
    :cond_27
    iget-object v1, v0, Ljk1;->b:Ljava/util/Set;

    .line 1231
    .line 1232
    invoke-interface {p0}, Le72;->get()Ljava/lang/Object;

    .line 1233
    .line 1234
    .line 1235
    move-result-object p0

    .line 1236
    invoke-interface {v1, p0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_6

    .line 1237
    .line 1238
    .line 1239
    :goto_f
    monitor-exit v0

    .line 1240
    return-void

    .line 1241
    :goto_10
    :try_start_d
    monitor-exit v0
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_6

    .line 1242
    throw p0

    .line 1243
    :catchall_6
    move-exception p0

    .line 1244
    goto :goto_10

    .line 1245
    :pswitch_11
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1246
    .line 1247
    check-cast v0, Le02;

    .line 1248
    .line 1249
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1250
    .line 1251
    check-cast p0, Le72;

    .line 1252
    .line 1253
    iget-object v1, v0, Le02;->b:Le72;

    .line 1254
    .line 1255
    sget-object v2, Lo40;->c:Lo40;

    .line 1256
    .line 1257
    if-ne v1, v2, :cond_28

    .line 1258
    .line 1259
    monitor-enter v0

    .line 1260
    :try_start_e
    iget-object v1, v0, Le02;->a:Lgw1;

    .line 1261
    .line 1262
    iput-object v6, v0, Le02;->a:Lgw1;

    .line 1263
    .line 1264
    iput-object p0, v0, Le02;->b:Le72;

    .line 1265
    .line 1266
    monitor-exit v0
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_7

    .line 1267
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1268
    .line 1269
    .line 1270
    goto :goto_12

    .line 1271
    :goto_11
    :try_start_f
    monitor-exit v0
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_7

    .line 1272
    throw p0

    .line 1273
    :catchall_7
    move-exception p0

    .line 1274
    goto :goto_11

    .line 1275
    :cond_28
    const-string p0, "provide() can be called only once."

    .line 1276
    .line 1277
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1278
    .line 1279
    .line 1280
    :goto_12
    return-void

    .line 1281
    :pswitch_12
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1282
    .line 1283
    check-cast v0, Lf30;

    .line 1284
    .line 1285
    iget-object v0, v0, Lf30;->a:Lfd2;

    .line 1286
    .line 1287
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1288
    .line 1289
    check-cast p0, Lhd2;

    .line 1290
    .line 1291
    invoke-interface {v0, p0}, Lfd2;->E(Lhd2;)V

    .line 1292
    .line 1293
    .line 1294
    return-void

    .line 1295
    :pswitch_13
    :try_start_10
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1296
    .line 1297
    check-cast v0, Lrz;

    .line 1298
    .line 1299
    iget-object v1, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1300
    .line 1301
    check-cast v1, Lom1;

    .line 1302
    .line 1303
    invoke-static {v1}, Lxf2;->d(Ljava/util/concurrent/Future;)Ljava/lang/Object;

    .line 1304
    .line 1305
    .line 1306
    move-result-object v1

    .line 1307
    iget-object v0, v0, Luz0;->X:Lcn;

    .line 1308
    .line 1309
    if-eqz v0, :cond_29

    .line 1310
    .line 1311
    invoke-virtual {v0, v1}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_10
    .catch Ljava/util/concurrent/CancellationException; {:try_start_10 .. :try_end_10} :catch_9
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_10 .. :try_end_10} :catch_8
    .catchall {:try_start_10 .. :try_end_10} :catchall_8

    .line 1312
    .line 1313
    .line 1314
    goto :goto_13

    .line 1315
    :catch_8
    move-exception v0

    .line 1316
    :try_start_11
    iget-object v1, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1317
    .line 1318
    check-cast v1, Lrz;

    .line 1319
    .line 1320
    invoke-virtual {v0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 1321
    .line 1322
    .line 1323
    move-result-object v0

    .line 1324
    iget-object v1, v1, Luz0;->X:Lcn;

    .line 1325
    .line 1326
    if-eqz v1, :cond_29

    .line 1327
    .line 1328
    invoke-virtual {v1, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 1329
    .line 1330
    .line 1331
    goto :goto_13

    .line 1332
    :catch_9
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1333
    .line 1334
    check-cast v0, Lrz;

    .line 1335
    .line 1336
    invoke-virtual {v0, v5}, Lrz;->cancel(Z)Z
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_8

    .line 1337
    .line 1338
    .line 1339
    :cond_29
    :goto_13
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1340
    .line 1341
    check-cast p0, Lrz;

    .line 1342
    .line 1343
    iput-object v6, p0, Lrz;->c0:Lom1;

    .line 1344
    .line 1345
    return-void

    .line 1346
    :catchall_8
    move-exception v0

    .line 1347
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1348
    .line 1349
    check-cast p0, Lrz;

    .line 1350
    .line 1351
    iput-object v6, p0, Lrz;->c0:Lom1;

    .line 1352
    .line 1353
    throw v0

    .line 1354
    :pswitch_14
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1355
    .line 1356
    check-cast v0, Lnu0;

    .line 1357
    .line 1358
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1359
    .line 1360
    check-cast p0, Landroid/graphics/Typeface;

    .line 1361
    .line 1362
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 1363
    .line 1364
    check-cast v0, Lo9;

    .line 1365
    .line 1366
    if-eqz v0, :cond_2a

    .line 1367
    .line 1368
    invoke-virtual {v0, p0}, Lo9;->b(Landroid/graphics/Typeface;)V

    .line 1369
    .line 1370
    .line 1371
    :cond_2a
    return-void

    .line 1372
    :pswitch_15
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1373
    .line 1374
    check-cast v0, Lki;

    .line 1375
    .line 1376
    iget-object v0, v0, Lki;->X:Lyi;

    .line 1377
    .line 1378
    iget-object v1, v0, Lyi;->e:Lpi;

    .line 1379
    .line 1380
    if-nez v1, :cond_2b

    .line 1381
    .line 1382
    new-instance v1, Lui;

    .line 1383
    .line 1384
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 1385
    .line 1386
    .line 1387
    iput-object v1, v0, Lyi;->e:Lpi;

    .line 1388
    .line 1389
    :cond_2b
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1390
    .line 1391
    check-cast p0, Lqi;

    .line 1392
    .line 1393
    invoke-virtual {v1, p0}, Lpi;->onAuthenticationSucceeded(Lqi;)V

    .line 1394
    .line 1395
    .line 1396
    return-void

    .line 1397
    :pswitch_16
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1398
    .line 1399
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1400
    .line 1401
    :try_start_12
    sget-object v1, Ld3;->d:Ljava/lang/reflect/Method;

    .line 1402
    .line 1403
    if-eqz v1, :cond_2c

    .line 1404
    .line 1405
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 1406
    .line 1407
    const-string v3, "AppCompat recreation"

    .line 1408
    .line 1409
    filled-new-array {v0, v2, v3}, [Ljava/lang/Object;

    .line 1410
    .line 1411
    .line 1412
    move-result-object v0

    .line 1413
    invoke-virtual {v1, p0, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 1414
    .line 1415
    .line 1416
    goto :goto_14

    .line 1417
    :cond_2c
    sget-object v1, Ld3;->e:Ljava/lang/reflect/Method;

    .line 1418
    .line 1419
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 1420
    .line 1421
    filled-new-array {v0, v2}, [Ljava/lang/Object;

    .line 1422
    .line 1423
    .line 1424
    move-result-object v0

    .line 1425
    invoke-virtual {v1, p0, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_12
    .catch Ljava/lang/RuntimeException; {:try_start_12 .. :try_end_12} :catch_a
    .catchall {:try_start_12 .. :try_end_12} :catchall_9

    .line 1426
    .line 1427
    .line 1428
    goto :goto_14

    .line 1429
    :catchall_9
    move-exception p0

    .line 1430
    const-string v0, "ActivityRecreator"

    .line 1431
    .line 1432
    const-string v1, "Exception while invoking performStopActivity"

    .line 1433
    .line 1434
    invoke-static {v0, v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 1435
    .line 1436
    .line 1437
    goto :goto_14

    .line 1438
    :catch_a
    move-exception p0

    .line 1439
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1440
    .line 1441
    .line 1442
    move-result-object v0

    .line 1443
    const-class v1, Ljava/lang/RuntimeException;

    .line 1444
    .line 1445
    if-ne v0, v1, :cond_2d

    .line 1446
    .line 1447
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 1448
    .line 1449
    .line 1450
    move-result-object v0

    .line 1451
    if-eqz v0, :cond_2d

    .line 1452
    .line 1453
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 1454
    .line 1455
    .line 1456
    move-result-object v0

    .line 1457
    const-string v1, "Unable to stop"

    .line 1458
    .line 1459
    invoke-virtual {v0, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 1460
    .line 1461
    .line 1462
    move-result v0

    .line 1463
    if-eqz v0, :cond_2d

    .line 1464
    .line 1465
    throw p0

    .line 1466
    :cond_2d
    :goto_14
    return-void

    .line 1467
    :pswitch_17
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1468
    .line 1469
    check-cast v0, Landroid/app/Application;

    .line 1470
    .line 1471
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1472
    .line 1473
    check-cast p0, Lc3;

    .line 1474
    .line 1475
    invoke-virtual {v0, p0}, Landroid/app/Application;->unregisterActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 1476
    .line 1477
    .line 1478
    return-void

    .line 1479
    :pswitch_18
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1480
    .line 1481
    check-cast v0, Lc3;

    .line 1482
    .line 1483
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1484
    .line 1485
    iput-object p0, v0, Lc3;->W:Ljava/lang/Object;

    .line 1486
    .line 1487
    return-void

    .line 1488
    :pswitch_19
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1489
    .line 1490
    check-cast v0, Le2;

    .line 1491
    .line 1492
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1493
    .line 1494
    check-cast p0, Lh2;

    .line 1495
    .line 1496
    iget-object v1, p0, Lh2;->Y:Lwq1;

    .line 1497
    .line 1498
    if-eqz v1, :cond_2e

    .line 1499
    .line 1500
    iget-object v2, v1, Lwq1;->e:Luq1;

    .line 1501
    .line 1502
    if-eqz v2, :cond_2e

    .line 1503
    .line 1504
    invoke-interface {v2, v1}, Luq1;->C(Lwq1;)V

    .line 1505
    .line 1506
    .line 1507
    :cond_2e
    iget-object v1, p0, Lh2;->d0:Ltr1;

    .line 1508
    .line 1509
    check-cast v1, Landroid/view/View;

    .line 1510
    .line 1511
    if-eqz v1, :cond_30

    .line 1512
    .line 1513
    invoke-virtual {v1}, Landroid/view/View;->getWindowToken()Landroid/os/IBinder;

    .line 1514
    .line 1515
    .line 1516
    move-result-object v1

    .line 1517
    if-eqz v1, :cond_30

    .line 1518
    .line 1519
    invoke-virtual {v0}, Lkr1;->b()Z

    .line 1520
    .line 1521
    .line 1522
    move-result v1

    .line 1523
    if-nez v1, :cond_2f

    .line 1524
    .line 1525
    iget-object v1, v0, Lkr1;->e:Landroid/view/View;

    .line 1526
    .line 1527
    if-eqz v1, :cond_30

    .line 1528
    .line 1529
    invoke-virtual {v0, v5, v5, v5, v5}, Lkr1;->d(IIZZ)V

    .line 1530
    .line 1531
    .line 1532
    :cond_2f
    iput-object v0, p0, Lh2;->o0:Le2;

    .line 1533
    .line 1534
    :cond_30
    iput-object v6, p0, Lh2;->q0:Lyz0;

    .line 1535
    .line 1536
    return-void

    .line 1537
    :pswitch_1a
    iget-object v0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1538
    .line 1539
    check-cast v0, Loa0;

    .line 1540
    .line 1541
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1542
    .line 1543
    check-cast p0, Lo;

    .line 1544
    .line 1545
    invoke-interface {v0, p0}, Loa0;->onProgressUpdate(Lp90;)V

    .line 1546
    .line 1547
    .line 1548
    return-void

    .line 1549
    :pswitch_1b
    iget-object v0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 1550
    .line 1551
    check-cast v0, Ltz0;

    .line 1552
    .line 1553
    :try_start_13
    iget-object p0, p0, Lyz0;->X:Ljava/lang/Object;

    .line 1554
    .line 1555
    check-cast p0, Lom1;

    .line 1556
    .line 1557
    invoke-static {p0}, Lxf2;->c(Lom1;)Ljava/lang/Object;

    .line 1558
    .line 1559
    .line 1560
    move-result-object p0
    :try_end_13
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_13 .. :try_end_13} :catch_d
    .catch Ljava/lang/RuntimeException; {:try_start_13 .. :try_end_13} :catch_c
    .catch Ljava/lang/Error; {:try_start_13 .. :try_end_13} :catch_b

    .line 1561
    invoke-interface {v0, p0}, Ltz0;->d(Ljava/lang/Object;)V

    .line 1562
    .line 1563
    .line 1564
    goto :goto_16

    .line 1565
    :catch_b
    move-exception p0

    .line 1566
    goto :goto_15

    .line 1567
    :catch_c
    move-exception p0

    .line 1568
    :goto_15
    invoke-interface {v0, p0}, Ltz0;->A(Ljava/lang/Throwable;)V

    .line 1569
    .line 1570
    .line 1571
    goto :goto_16

    .line 1572
    :catch_d
    move-exception p0

    .line 1573
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 1574
    .line 1575
    .line 1576
    move-result-object v1

    .line 1577
    if-nez v1, :cond_31

    .line 1578
    .line 1579
    invoke-interface {v0, p0}, Ltz0;->A(Ljava/lang/Throwable;)V

    .line 1580
    .line 1581
    .line 1582
    goto :goto_16

    .line 1583
    :cond_31
    invoke-interface {v0, v1}, Ltz0;->A(Ljava/lang/Throwable;)V

    .line 1584
    .line 1585
    .line 1586
    :goto_16
    return-void

    .line 1587
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Lyz0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-class v1, Lyz0;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const-string v1, ","

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    iget-object p0, p0, Lyz0;->Y:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast p0, Ltz0;

    .line 30
    .line 31
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
