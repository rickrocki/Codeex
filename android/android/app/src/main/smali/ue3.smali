.class public final Lue3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/os/Parcelable$Creator;


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lue3;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static a(Lt01;Landroid/os/Parcel;I)V
    .locals 4

    .line 1
    const/16 v0, 0x4f45

    .line 2
    .line 3
    invoke-static {v0, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget v1, p0, Lt01;->W:I

    .line 8
    .line 9
    const/4 v2, 0x1

    .line 10
    const/4 v3, 0x4

    .line 11
    invoke-static {p1, v2, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeInt(I)V

    .line 15
    .line 16
    .line 17
    iget v1, p0, Lt01;->X:I

    .line 18
    .line 19
    const/4 v2, 0x2

    .line 20
    invoke-static {p1, v2, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeInt(I)V

    .line 24
    .line 25
    .line 26
    iget v1, p0, Lt01;->Y:I

    .line 27
    .line 28
    const/4 v2, 0x3

    .line 29
    invoke-static {p1, v2, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeInt(I)V

    .line 33
    .line 34
    .line 35
    iget-object v1, p0, Lt01;->Z:Ljava/lang/String;

    .line 36
    .line 37
    invoke-static {p1, v3, v1}, Lhx3;->e(Landroid/os/Parcel;ILjava/lang/String;)V

    .line 38
    .line 39
    .line 40
    iget-object v1, p0, Lt01;->a0:Landroid/os/IBinder;

    .line 41
    .line 42
    if-eqz v1, :cond_0

    .line 43
    .line 44
    const/4 v2, 0x5

    .line 45
    invoke-static {v2, p1}, Lhx3;->i(ILandroid/os/Parcel;)I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    invoke-virtual {p1, v1}, Landroid/os/Parcel;->writeStrongBinder(Landroid/os/IBinder;)V

    .line 50
    .line 51
    .line 52
    invoke-static {v2, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 53
    .line 54
    .line 55
    :cond_0
    const/4 v1, 0x6

    .line 56
    iget-object v2, p0, Lt01;->b0:[Lcom/google/android/gms/common/api/Scope;

    .line 57
    .line 58
    invoke-static {p1, v1, v2, p2}, Lhx3;->g(Landroid/os/Parcel;I[Landroid/os/Parcelable;I)V

    .line 59
    .line 60
    .line 61
    const/4 v1, 0x7

    .line 62
    iget-object v2, p0, Lt01;->c0:Landroid/os/Bundle;

    .line 63
    .line 64
    invoke-static {p1, v1, v2}, Lhx3;->b(Landroid/os/Parcel;ILandroid/os/Bundle;)V

    .line 65
    .line 66
    .line 67
    const/16 v1, 0x8

    .line 68
    .line 69
    iget-object v2, p0, Lt01;->d0:Landroid/accounts/Account;

    .line 70
    .line 71
    invoke-static {p1, v1, v2, p2}, Lhx3;->d(Landroid/os/Parcel;ILandroid/os/Parcelable;I)V

    .line 72
    .line 73
    .line 74
    const/16 v1, 0xa

    .line 75
    .line 76
    iget-object v2, p0, Lt01;->e0:[Lrq0;

    .line 77
    .line 78
    invoke-static {p1, v1, v2, p2}, Lhx3;->g(Landroid/os/Parcel;I[Landroid/os/Parcelable;I)V

    .line 79
    .line 80
    .line 81
    const/16 v1, 0xb

    .line 82
    .line 83
    iget-object v2, p0, Lt01;->f0:[Lrq0;

    .line 84
    .line 85
    invoke-static {p1, v1, v2, p2}, Lhx3;->g(Landroid/os/Parcel;I[Landroid/os/Parcelable;I)V

    .line 86
    .line 87
    .line 88
    iget-boolean p2, p0, Lt01;->g0:Z

    .line 89
    .line 90
    const/16 v1, 0xc

    .line 91
    .line 92
    invoke-static {p1, v1, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 96
    .line 97
    .line 98
    iget p2, p0, Lt01;->h0:I

    .line 99
    .line 100
    const/16 v1, 0xd

    .line 101
    .line 102
    invoke-static {p1, v1, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 106
    .line 107
    .line 108
    iget-boolean p2, p0, Lt01;->i0:Z

    .line 109
    .line 110
    const/16 v1, 0xe

    .line 111
    .line 112
    invoke-static {p1, v1, v3}, Lhx3;->k(Landroid/os/Parcel;II)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {p1, p2}, Landroid/os/Parcel;->writeInt(I)V

    .line 116
    .line 117
    .line 118
    const/16 p2, 0xf

    .line 119
    .line 120
    iget-object p0, p0, Lt01;->j0:Ljava/lang/String;

    .line 121
    .line 122
    invoke-static {p1, p2, p0}, Lhx3;->e(Landroid/os/Parcel;ILjava/lang/String;)V

    .line 123
    .line 124
    .line 125
    invoke-static {v0, p1}, Lhx3;->j(ILandroid/os/Parcel;)V

    .line 126
    .line 127
    .line 128
    return-void
.end method


# virtual methods
.method public final createFromParcel(Landroid/os/Parcel;)Ljava/lang/Object;
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-byte v0, v0, Lue3;->a:B

    .line 6
    .line 7
    const/16 v2, 0x8

    .line 8
    .line 9
    const/4 v3, 0x5

    .line 10
    const/4 v4, 0x4

    .line 11
    const/4 v5, 0x3

    .line 12
    const/4 v6, 0x1

    .line 13
    const/4 v7, 0x2

    .line 14
    const/4 v8, 0x0

    .line 15
    const/4 v9, 0x0

    .line 16
    packed-switch v0, :pswitch_data_0

    .line 17
    .line 18
    .line 19
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    new-instance v2, Landroid/os/Bundle;

    .line 24
    .line 25
    invoke-direct {v2}, Landroid/os/Bundle;-><init>()V

    .line 26
    .line 27
    .line 28
    sget-object v3, Lt01;->k0:[Lcom/google/android/gms/common/api/Scope;

    .line 29
    .line 30
    sget-object v4, Lt01;->l0:[Lrq0;

    .line 31
    .line 32
    move-object/from16 v17, v2

    .line 33
    .line 34
    move-object/from16 v16, v3

    .line 35
    .line 36
    move-object/from16 v19, v4

    .line 37
    .line 38
    move-object/from16 v20, v19

    .line 39
    .line 40
    move v11, v8

    .line 41
    move v12, v11

    .line 42
    move v13, v12

    .line 43
    move/from16 v21, v13

    .line 44
    .line 45
    move/from16 v22, v21

    .line 46
    .line 47
    move/from16 v23, v22

    .line 48
    .line 49
    move-object v14, v9

    .line 50
    move-object v15, v14

    .line 51
    move-object/from16 v18, v15

    .line 52
    .line 53
    move-object/from16 v24, v18

    .line 54
    .line 55
    :goto_0
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-ge v2, v0, :cond_1

    .line 60
    .line 61
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    int-to-char v3, v2

    .line 66
    packed-switch v3, :pswitch_data_1

    .line 67
    .line 68
    .line 69
    :pswitch_0
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :pswitch_1
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v24

    .line 77
    goto :goto_0

    .line 78
    :pswitch_2
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 79
    .line 80
    .line 81
    move-result v23

    .line 82
    goto :goto_0

    .line 83
    :pswitch_3
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 84
    .line 85
    .line 86
    move-result v22

    .line 87
    goto :goto_0

    .line 88
    :pswitch_4
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 89
    .line 90
    .line 91
    move-result v21

    .line 92
    goto :goto_0

    .line 93
    :pswitch_5
    sget-object v3, Lrq0;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 94
    .line 95
    invoke-static {v1, v2, v3}, Lgx3;->f(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    move-object/from16 v20, v2

    .line 100
    .line 101
    check-cast v20, [Lrq0;

    .line 102
    .line 103
    goto :goto_0

    .line 104
    :pswitch_6
    sget-object v3, Lrq0;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 105
    .line 106
    invoke-static {v1, v2, v3}, Lgx3;->f(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v2

    .line 110
    move-object/from16 v19, v2

    .line 111
    .line 112
    check-cast v19, [Lrq0;

    .line 113
    .line 114
    goto :goto_0

    .line 115
    :pswitch_7
    sget-object v3, Landroid/accounts/Account;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 116
    .line 117
    invoke-static {v1, v2, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 118
    .line 119
    .line 120
    move-result-object v2

    .line 121
    move-object/from16 v18, v2

    .line 122
    .line 123
    check-cast v18, Landroid/accounts/Account;

    .line 124
    .line 125
    goto :goto_0

    .line 126
    :pswitch_8
    invoke-static {v2, v1}, Lgx3;->a(ILandroid/os/Parcel;)Landroid/os/Bundle;

    .line 127
    .line 128
    .line 129
    move-result-object v17

    .line 130
    goto :goto_0

    .line 131
    :pswitch_9
    sget-object v3, Lcom/google/android/gms/common/api/Scope;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 132
    .line 133
    invoke-static {v1, v2, v3}, Lgx3;->f(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v2

    .line 137
    move-object/from16 v16, v2

    .line 138
    .line 139
    check-cast v16, [Lcom/google/android/gms/common/api/Scope;

    .line 140
    .line 141
    goto :goto_0

    .line 142
    :pswitch_a
    invoke-static {v2, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 143
    .line 144
    .line 145
    move-result v2

    .line 146
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 147
    .line 148
    .line 149
    move-result v3

    .line 150
    if-nez v2, :cond_0

    .line 151
    .line 152
    move-object v15, v9

    .line 153
    goto :goto_0

    .line 154
    :cond_0
    invoke-virtual {v1}, Landroid/os/Parcel;->readStrongBinder()Landroid/os/IBinder;

    .line 155
    .line 156
    .line 157
    move-result-object v4

    .line 158
    add-int/2addr v3, v2

    .line 159
    invoke-virtual {v1, v3}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 160
    .line 161
    .line 162
    move-object v15, v4

    .line 163
    goto :goto_0

    .line 164
    :pswitch_b
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v14

    .line 168
    goto :goto_0

    .line 169
    :pswitch_c
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 170
    .line 171
    .line 172
    move-result v13

    .line 173
    goto :goto_0

    .line 174
    :pswitch_d
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 175
    .line 176
    .line 177
    move-result v12

    .line 178
    goto :goto_0

    .line 179
    :pswitch_e
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 180
    .line 181
    .line 182
    move-result v11

    .line 183
    goto :goto_0

    .line 184
    :cond_1
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 185
    .line 186
    .line 187
    new-instance v10, Lt01;

    .line 188
    .line 189
    invoke-direct/range {v10 .. v24}, Lt01;-><init>(IIILjava/lang/String;Landroid/os/IBinder;[Lcom/google/android/gms/common/api/Scope;Landroid/os/Bundle;Landroid/accounts/Account;[Lrq0;[Lrq0;ZIZLjava/lang/String;)V

    .line 190
    .line 191
    .line 192
    return-object v10

    .line 193
    :pswitch_f
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 194
    .line 195
    .line 196
    move-result v0

    .line 197
    move v11, v8

    .line 198
    move v14, v11

    .line 199
    move v15, v14

    .line 200
    move-object v12, v9

    .line 201
    move-object v13, v12

    .line 202
    move-object/from16 v16, v13

    .line 203
    .line 204
    move-object/from16 v17, v16

    .line 205
    .line 206
    :goto_1
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 207
    .line 208
    .line 209
    move-result v3

    .line 210
    if-ge v3, v0, :cond_5

    .line 211
    .line 212
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 213
    .line 214
    .line 215
    move-result v3

    .line 216
    int-to-char v4, v3

    .line 217
    packed-switch v4, :pswitch_data_2

    .line 218
    .line 219
    .line 220
    invoke-static {v3, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 221
    .line 222
    .line 223
    goto :goto_1

    .line 224
    :pswitch_10
    invoke-static {v3, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v17

    .line 228
    goto :goto_1

    .line 229
    :pswitch_11
    invoke-static {v3, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 230
    .line 231
    .line 232
    move-result v3

    .line 233
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 234
    .line 235
    .line 236
    move-result v4

    .line 237
    if-nez v3, :cond_2

    .line 238
    .line 239
    move-object/from16 v16, v9

    .line 240
    .line 241
    goto :goto_1

    .line 242
    :cond_2
    invoke-virtual {v1}, Landroid/os/Parcel;->createStringArrayList()Ljava/util/ArrayList;

    .line 243
    .line 244
    .line 245
    move-result-object v5

    .line 246
    add-int/2addr v4, v3

    .line 247
    invoke-virtual {v1, v4}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 248
    .line 249
    .line 250
    move-object/from16 v16, v5

    .line 251
    .line 252
    goto :goto_1

    .line 253
    :pswitch_12
    invoke-static {v3, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 254
    .line 255
    .line 256
    move-result v15

    .line 257
    goto :goto_1

    .line 258
    :pswitch_13
    invoke-static {v3, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 259
    .line 260
    .line 261
    move-result v14

    .line 262
    goto :goto_1

    .line 263
    :pswitch_14
    invoke-static {v3, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 264
    .line 265
    .line 266
    move-result v3

    .line 267
    if-nez v3, :cond_3

    .line 268
    .line 269
    move-object v13, v9

    .line 270
    goto :goto_1

    .line 271
    :cond_3
    if-ne v3, v2, :cond_4

    .line 272
    .line 273
    invoke-virtual {v1}, Landroid/os/Parcel;->readLong()J

    .line 274
    .line 275
    .line 276
    move-result-wide v3

    .line 277
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 278
    .line 279
    .line 280
    move-result-object v3

    .line 281
    move-object v13, v3

    .line 282
    goto :goto_1

    .line 283
    :cond_4
    new-instance v0, Lqh;

    .line 284
    .line 285
    invoke-static {v3}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 286
    .line 287
    .line 288
    move-result-object v2

    .line 289
    new-instance v4, Ljava/lang/StringBuilder;

    .line 290
    .line 291
    const-string v5, "Expected size 8 got "

    .line 292
    .line 293
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 294
    .line 295
    .line 296
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    const-string v3, " (0x"

    .line 300
    .line 301
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 302
    .line 303
    .line 304
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 305
    .line 306
    .line 307
    const-string v2, ")"

    .line 308
    .line 309
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 310
    .line 311
    .line 312
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v2

    .line 316
    invoke-direct {v0, v2, v1}, Lqh;-><init>(Ljava/lang/String;Landroid/os/Parcel;)V

    .line 317
    .line 318
    .line 319
    throw v0

    .line 320
    :pswitch_15
    invoke-static {v3, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v12

    .line 324
    goto :goto_1

    .line 325
    :pswitch_16
    invoke-static {v3, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 326
    .line 327
    .line 328
    move-result v11

    .line 329
    goto :goto_1

    .line 330
    :cond_5
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 331
    .line 332
    .line 333
    new-instance v10, Lcom/google/android/gms/auth/TokenData;

    .line 334
    .line 335
    invoke-direct/range {v10 .. v17}, Lcom/google/android/gms/auth/TokenData;-><init>(ILjava/lang/String;Ljava/lang/Long;ZZLjava/util/ArrayList;Ljava/lang/String;)V

    .line 336
    .line 337
    .line 338
    return-object v10

    .line 339
    :pswitch_17
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 340
    .line 341
    .line 342
    move-result v0

    .line 343
    move v3, v8

    .line 344
    move v4, v3

    .line 345
    move v6, v4

    .line 346
    move-object v2, v9

    .line 347
    move-object v5, v2

    .line 348
    move-object v7, v5

    .line 349
    :goto_2
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 350
    .line 351
    .line 352
    move-result v8

    .line 353
    if-ge v8, v0, :cond_8

    .line 354
    .line 355
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 356
    .line 357
    .line 358
    move-result v8

    .line 359
    int-to-char v10, v8

    .line 360
    packed-switch v10, :pswitch_data_3

    .line 361
    .line 362
    .line 363
    invoke-static {v8, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 364
    .line 365
    .line 366
    goto :goto_2

    .line 367
    :pswitch_18
    invoke-static {v8, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 368
    .line 369
    .line 370
    move-result v7

    .line 371
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 372
    .line 373
    .line 374
    move-result v8

    .line 375
    if-nez v7, :cond_6

    .line 376
    .line 377
    move-object v7, v9

    .line 378
    goto :goto_2

    .line 379
    :cond_6
    invoke-virtual {v1}, Landroid/os/Parcel;->createIntArray()[I

    .line 380
    .line 381
    .line 382
    move-result-object v10

    .line 383
    add-int/2addr v8, v7

    .line 384
    invoke-virtual {v1, v8}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 385
    .line 386
    .line 387
    move-object v7, v10

    .line 388
    goto :goto_2

    .line 389
    :pswitch_19
    invoke-static {v8, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 390
    .line 391
    .line 392
    move-result v6

    .line 393
    goto :goto_2

    .line 394
    :pswitch_1a
    invoke-static {v8, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 395
    .line 396
    .line 397
    move-result v5

    .line 398
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 399
    .line 400
    .line 401
    move-result v8

    .line 402
    if-nez v5, :cond_7

    .line 403
    .line 404
    move-object v5, v9

    .line 405
    goto :goto_2

    .line 406
    :cond_7
    invoke-virtual {v1}, Landroid/os/Parcel;->createIntArray()[I

    .line 407
    .line 408
    .line 409
    move-result-object v10

    .line 410
    add-int/2addr v8, v5

    .line 411
    invoke-virtual {v1, v8}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 412
    .line 413
    .line 414
    move-object v5, v10

    .line 415
    goto :goto_2

    .line 416
    :pswitch_1b
    invoke-static {v8, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 417
    .line 418
    .line 419
    move-result v4

    .line 420
    goto :goto_2

    .line 421
    :pswitch_1c
    invoke-static {v8, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 422
    .line 423
    .line 424
    move-result v3

    .line 425
    goto :goto_2

    .line 426
    :pswitch_1d
    sget-object v2, Ldg2;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 427
    .line 428
    invoke-static {v1, v8, v2}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 429
    .line 430
    .line 431
    move-result-object v2

    .line 432
    check-cast v2, Ldg2;

    .line 433
    .line 434
    goto :goto_2

    .line 435
    :cond_8
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 436
    .line 437
    .line 438
    new-instance v1, Ln50;

    .line 439
    .line 440
    invoke-direct/range {v1 .. v7}, Ln50;-><init>(Ldg2;ZZ[II[I)V

    .line 441
    .line 442
    .line 443
    return-object v1

    .line 444
    :pswitch_1e
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 445
    .line 446
    .line 447
    move-result v0

    .line 448
    move-object v2, v9

    .line 449
    move-object v3, v2

    .line 450
    :goto_3
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 451
    .line 452
    .line 453
    move-result v10

    .line 454
    if-ge v10, v0, :cond_d

    .line 455
    .line 456
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 457
    .line 458
    .line 459
    move-result v10

    .line 460
    int-to-char v11, v10

    .line 461
    if-eq v11, v6, :cond_c

    .line 462
    .line 463
    if-eq v11, v7, :cond_b

    .line 464
    .line 465
    if-eq v11, v5, :cond_a

    .line 466
    .line 467
    if-eq v11, v4, :cond_9

    .line 468
    .line 469
    invoke-static {v10, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 470
    .line 471
    .line 472
    goto :goto_3

    .line 473
    :cond_9
    sget-object v3, Ln50;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 474
    .line 475
    invoke-static {v1, v10, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 476
    .line 477
    .line 478
    move-result-object v3

    .line 479
    check-cast v3, Ln50;

    .line 480
    .line 481
    goto :goto_3

    .line 482
    :cond_a
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 483
    .line 484
    .line 485
    move-result v8

    .line 486
    goto :goto_3

    .line 487
    :cond_b
    sget-object v2, Lrq0;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 488
    .line 489
    invoke-static {v1, v10, v2}, Lgx3;->f(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 490
    .line 491
    .line 492
    move-result-object v2

    .line 493
    check-cast v2, [Lrq0;

    .line 494
    .line 495
    goto :goto_3

    .line 496
    :cond_c
    invoke-static {v10, v1}, Lgx3;->a(ILandroid/os/Parcel;)Landroid/os/Bundle;

    .line 497
    .line 498
    .line 499
    move-result-object v9

    .line 500
    goto :goto_3

    .line 501
    :cond_d
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 502
    .line 503
    .line 504
    new-instance v0, Lzt3;

    .line 505
    .line 506
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 507
    .line 508
    .line 509
    iput-object v9, v0, Lzt3;->W:Landroid/os/Bundle;

    .line 510
    .line 511
    iput-object v2, v0, Lzt3;->X:[Lrq0;

    .line 512
    .line 513
    iput v8, v0, Lzt3;->Y:I

    .line 514
    .line 515
    iput-object v3, v0, Lzt3;->Z:Ln50;

    .line 516
    .line 517
    return-object v0

    .line 518
    :pswitch_1f
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 519
    .line 520
    .line 521
    move-result v0

    .line 522
    move-object v2, v9

    .line 523
    move-object v3, v2

    .line 524
    :goto_4
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 525
    .line 526
    .line 527
    move-result v10

    .line 528
    if-ge v10, v0, :cond_12

    .line 529
    .line 530
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 531
    .line 532
    .line 533
    move-result v10

    .line 534
    int-to-char v11, v10

    .line 535
    if-eq v11, v6, :cond_11

    .line 536
    .line 537
    if-eq v11, v7, :cond_10

    .line 538
    .line 539
    if-eq v11, v5, :cond_f

    .line 540
    .line 541
    if-eq v11, v4, :cond_e

    .line 542
    .line 543
    invoke-static {v10, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 544
    .line 545
    .line 546
    goto :goto_4

    .line 547
    :cond_e
    sget-object v3, Li50;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 548
    .line 549
    invoke-static {v1, v10, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 550
    .line 551
    .line 552
    move-result-object v3

    .line 553
    check-cast v3, Li50;

    .line 554
    .line 555
    goto :goto_4

    .line 556
    :cond_f
    sget-object v2, Landroid/app/PendingIntent;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 557
    .line 558
    invoke-static {v1, v10, v2}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 559
    .line 560
    .line 561
    move-result-object v2

    .line 562
    check-cast v2, Landroid/app/PendingIntent;

    .line 563
    .line 564
    goto :goto_4

    .line 565
    :cond_10
    invoke-static {v10, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 566
    .line 567
    .line 568
    move-result-object v9

    .line 569
    goto :goto_4

    .line 570
    :cond_11
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 571
    .line 572
    .line 573
    move-result v8

    .line 574
    goto :goto_4

    .line 575
    :cond_12
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 576
    .line 577
    .line 578
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 579
    .line 580
    invoke-direct {v0, v8, v9, v2, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 581
    .line 582
    .line 583
    return-object v0

    .line 584
    :pswitch_20
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 585
    .line 586
    .line 587
    move-result v0

    .line 588
    :goto_5
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 589
    .line 590
    .line 591
    move-result v2

    .line 592
    if-ge v2, v0, :cond_15

    .line 593
    .line 594
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 595
    .line 596
    .line 597
    move-result v2

    .line 598
    int-to-char v3, v2

    .line 599
    if-eq v3, v6, :cond_14

    .line 600
    .line 601
    if-eq v3, v7, :cond_13

    .line 602
    .line 603
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 604
    .line 605
    .line 606
    goto :goto_5

    .line 607
    :cond_13
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 608
    .line 609
    .line 610
    move-result-object v9

    .line 611
    goto :goto_5

    .line 612
    :cond_14
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 613
    .line 614
    .line 615
    move-result v8

    .line 616
    goto :goto_5

    .line 617
    :cond_15
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 618
    .line 619
    .line 620
    new-instance v0, Lcom/google/android/gms/common/api/Scope;

    .line 621
    .line 622
    invoke-direct {v0, v8, v9}, Lcom/google/android/gms/common/api/Scope;-><init>(ILjava/lang/String;)V

    .line 623
    .line 624
    .line 625
    return-object v0

    .line 626
    :pswitch_21
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 627
    .line 628
    .line 629
    move-result v0

    .line 630
    const-wide/16 v2, -0x1

    .line 631
    .line 632
    :goto_6
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 633
    .line 634
    .line 635
    move-result v4

    .line 636
    if-ge v4, v0, :cond_19

    .line 637
    .line 638
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 639
    .line 640
    .line 641
    move-result v4

    .line 642
    int-to-char v10, v4

    .line 643
    if-eq v10, v6, :cond_18

    .line 644
    .line 645
    if-eq v10, v7, :cond_17

    .line 646
    .line 647
    if-eq v10, v5, :cond_16

    .line 648
    .line 649
    invoke-static {v4, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 650
    .line 651
    .line 652
    goto :goto_6

    .line 653
    :cond_16
    invoke-static {v4, v1}, Lgx3;->l(ILandroid/os/Parcel;)J

    .line 654
    .line 655
    .line 656
    move-result-wide v2

    .line 657
    goto :goto_6

    .line 658
    :cond_17
    invoke-static {v4, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 659
    .line 660
    .line 661
    move-result v4

    .line 662
    move v8, v4

    .line 663
    goto :goto_6

    .line 664
    :cond_18
    invoke-static {v4, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 665
    .line 666
    .line 667
    move-result-object v4

    .line 668
    move-object v9, v4

    .line 669
    goto :goto_6

    .line 670
    :cond_19
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 671
    .line 672
    .line 673
    new-instance v0, Lrq0;

    .line 674
    .line 675
    invoke-direct {v0, v2, v3, v8, v9}, Lrq0;-><init>(JILjava/lang/String;)V

    .line 676
    .line 677
    .line 678
    return-object v0

    .line 679
    :pswitch_22
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 680
    .line 681
    .line 682
    move-result v0

    .line 683
    :goto_7
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 684
    .line 685
    .line 686
    move-result v2

    .line 687
    if-ge v2, v0, :cond_1c

    .line 688
    .line 689
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 690
    .line 691
    .line 692
    move-result v2

    .line 693
    int-to-char v3, v2

    .line 694
    if-eq v3, v6, :cond_1b

    .line 695
    .line 696
    if-eq v3, v7, :cond_1a

    .line 697
    .line 698
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 699
    .line 700
    .line 701
    goto :goto_7

    .line 702
    :cond_1a
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 703
    .line 704
    .line 705
    move-result-object v9

    .line 706
    goto :goto_7

    .line 707
    :cond_1b
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 708
    .line 709
    .line 710
    move-result v8

    .line 711
    goto :goto_7

    .line 712
    :cond_1c
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 713
    .line 714
    .line 715
    new-instance v0, Lii3;

    .line 716
    .line 717
    invoke-direct {v0, v8, v9}, Lii3;-><init>(ILjava/lang/String;)V

    .line 718
    .line 719
    .line 720
    return-object v0

    .line 721
    :pswitch_23
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 722
    .line 723
    .line 724
    move-result v0

    .line 725
    move v2, v8

    .line 726
    move-object v3, v9

    .line 727
    :goto_8
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 728
    .line 729
    .line 730
    move-result v10

    .line 731
    if-ge v10, v0, :cond_21

    .line 732
    .line 733
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 734
    .line 735
    .line 736
    move-result v10

    .line 737
    int-to-char v11, v10

    .line 738
    if-eq v11, v6, :cond_20

    .line 739
    .line 740
    if-eq v11, v7, :cond_1f

    .line 741
    .line 742
    if-eq v11, v5, :cond_1e

    .line 743
    .line 744
    if-eq v11, v4, :cond_1d

    .line 745
    .line 746
    invoke-static {v10, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 747
    .line 748
    .line 749
    goto :goto_8

    .line 750
    :cond_1d
    invoke-static {v10, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 751
    .line 752
    .line 753
    move-result-object v3

    .line 754
    goto :goto_8

    .line 755
    :cond_1e
    sget-object v9, Landroid/app/PendingIntent;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 756
    .line 757
    invoke-static {v1, v10, v9}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 758
    .line 759
    .line 760
    move-result-object v9

    .line 761
    check-cast v9, Landroid/app/PendingIntent;

    .line 762
    .line 763
    goto :goto_8

    .line 764
    :cond_1f
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 765
    .line 766
    .line 767
    move-result v2

    .line 768
    goto :goto_8

    .line 769
    :cond_20
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 770
    .line 771
    .line 772
    move-result v8

    .line 773
    goto :goto_8

    .line 774
    :cond_21
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 775
    .line 776
    .line 777
    new-instance v0, Li50;

    .line 778
    .line 779
    invoke-direct {v0, v8, v2, v9, v3}, Li50;-><init>(IILandroid/app/PendingIntent;Ljava/lang/String;)V

    .line 780
    .line 781
    .line 782
    return-object v0

    .line 783
    :pswitch_24
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 784
    .line 785
    .line 786
    move-result v0

    .line 787
    move v10, v8

    .line 788
    move v11, v10

    .line 789
    move v12, v11

    .line 790
    move v13, v12

    .line 791
    move v14, v13

    .line 792
    :goto_9
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 793
    .line 794
    .line 795
    move-result v2

    .line 796
    if-ge v2, v0, :cond_27

    .line 797
    .line 798
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 799
    .line 800
    .line 801
    move-result v2

    .line 802
    int-to-char v8, v2

    .line 803
    if-eq v8, v6, :cond_26

    .line 804
    .line 805
    if-eq v8, v7, :cond_25

    .line 806
    .line 807
    if-eq v8, v5, :cond_24

    .line 808
    .line 809
    if-eq v8, v4, :cond_23

    .line 810
    .line 811
    if-eq v8, v3, :cond_22

    .line 812
    .line 813
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 814
    .line 815
    .line 816
    goto :goto_9

    .line 817
    :cond_22
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 818
    .line 819
    .line 820
    move-result v14

    .line 821
    goto :goto_9

    .line 822
    :cond_23
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 823
    .line 824
    .line 825
    move-result v13

    .line 826
    goto :goto_9

    .line 827
    :cond_24
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 828
    .line 829
    .line 830
    move-result v12

    .line 831
    goto :goto_9

    .line 832
    :cond_25
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 833
    .line 834
    .line 835
    move-result v11

    .line 836
    goto :goto_9

    .line 837
    :cond_26
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 838
    .line 839
    .line 840
    move-result v10

    .line 841
    goto :goto_9

    .line 842
    :cond_27
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 843
    .line 844
    .line 845
    new-instance v9, Ldg2;

    .line 846
    .line 847
    invoke-direct/range {v9 .. v14}, Ldg2;-><init>(IZZII)V

    .line 848
    .line 849
    .line 850
    return-object v9

    .line 851
    :pswitch_25
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 852
    .line 853
    .line 854
    move-result v0

    .line 855
    move-object v2, v9

    .line 856
    :goto_a
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 857
    .line 858
    .line 859
    move-result v4

    .line 860
    if-ge v4, v0, :cond_2a

    .line 861
    .line 862
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 863
    .line 864
    .line 865
    move-result v4

    .line 866
    int-to-char v5, v4

    .line 867
    if-eq v5, v7, :cond_29

    .line 868
    .line 869
    if-eq v5, v3, :cond_28

    .line 870
    .line 871
    invoke-static {v4, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 872
    .line 873
    .line 874
    goto :goto_a

    .line 875
    :cond_28
    sget-object v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 876
    .line 877
    invoke-static {v1, v4, v2}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 878
    .line 879
    .line 880
    move-result-object v2

    .line 881
    check-cast v2, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    .line 882
    .line 883
    goto :goto_a

    .line 884
    :cond_29
    invoke-static {v4, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 885
    .line 886
    .line 887
    move-result-object v9

    .line 888
    goto :goto_a

    .line 889
    :cond_2a
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 890
    .line 891
    .line 892
    new-instance v0, Lcom/google/android/gms/auth/api/signin/internal/SignInConfiguration;

    .line 893
    .line 894
    invoke-direct {v0, v9, v2}, Lcom/google/android/gms/auth/api/signin/internal/SignInConfiguration;-><init>(Ljava/lang/String;Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;)V

    .line 895
    .line 896
    .line 897
    return-object v0

    .line 898
    :pswitch_26
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 899
    .line 900
    .line 901
    move-result v0

    .line 902
    const-string v3, ""

    .line 903
    .line 904
    move-object v5, v3

    .line 905
    :goto_b
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 906
    .line 907
    .line 908
    move-result v6

    .line 909
    if-ge v6, v0, :cond_2e

    .line 910
    .line 911
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 912
    .line 913
    .line 914
    move-result v6

    .line 915
    int-to-char v7, v6

    .line 916
    if-eq v7, v4, :cond_2d

    .line 917
    .line 918
    const/4 v8, 0x7

    .line 919
    if-eq v7, v8, :cond_2c

    .line 920
    .line 921
    if-eq v7, v2, :cond_2b

    .line 922
    .line 923
    invoke-static {v6, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 924
    .line 925
    .line 926
    goto :goto_b

    .line 927
    :cond_2b
    invoke-static {v6, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 928
    .line 929
    .line 930
    move-result-object v5

    .line 931
    goto :goto_b

    .line 932
    :cond_2c
    sget-object v7, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 933
    .line 934
    invoke-static {v1, v6, v7}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 935
    .line 936
    .line 937
    move-result-object v6

    .line 938
    move-object v9, v6

    .line 939
    check-cast v9, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 940
    .line 941
    goto :goto_b

    .line 942
    :cond_2d
    invoke-static {v6, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 943
    .line 944
    .line 945
    move-result-object v3

    .line 946
    goto :goto_b

    .line 947
    :cond_2e
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 948
    .line 949
    .line 950
    new-instance v0, Lcom/google/android/gms/auth/api/signin/SignInAccount;

    .line 951
    .line 952
    invoke-direct {v0, v3, v9, v5}, Lcom/google/android/gms/auth/api/signin/SignInAccount;-><init>(Ljava/lang/String;Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;Ljava/lang/String;)V

    .line 953
    .line 954
    .line 955
    return-object v0

    .line 956
    :pswitch_27
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 957
    .line 958
    .line 959
    move-result v0

    .line 960
    move v2, v8

    .line 961
    move v3, v2

    .line 962
    :goto_c
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 963
    .line 964
    .line 965
    move-result v10

    .line 966
    if-ge v10, v0, :cond_33

    .line 967
    .line 968
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 969
    .line 970
    .line 971
    move-result v10

    .line 972
    int-to-char v11, v10

    .line 973
    if-eq v11, v6, :cond_32

    .line 974
    .line 975
    if-eq v11, v7, :cond_31

    .line 976
    .line 977
    if-eq v11, v5, :cond_30

    .line 978
    .line 979
    if-eq v11, v4, :cond_2f

    .line 980
    .line 981
    invoke-static {v10, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 982
    .line 983
    .line 984
    goto :goto_c

    .line 985
    :cond_2f
    sget-object v9, Lcom/google/android/gms/common/api/Scope;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 986
    .line 987
    invoke-static {v1, v10, v9}, Lgx3;->f(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)[Ljava/lang/Object;

    .line 988
    .line 989
    .line 990
    move-result-object v9

    .line 991
    check-cast v9, [Lcom/google/android/gms/common/api/Scope;

    .line 992
    .line 993
    goto :goto_c

    .line 994
    :cond_30
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 995
    .line 996
    .line 997
    move-result v3

    .line 998
    goto :goto_c

    .line 999
    :cond_31
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1000
    .line 1001
    .line 1002
    move-result v2

    .line 1003
    goto :goto_c

    .line 1004
    :cond_32
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1005
    .line 1006
    .line 1007
    move-result v8

    .line 1008
    goto :goto_c

    .line 1009
    :cond_33
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1010
    .line 1011
    .line 1012
    new-instance v0, Ljf3;

    .line 1013
    .line 1014
    invoke-direct {v0, v8, v2, v3, v9}, Ljf3;-><init>(III[Lcom/google/android/gms/common/api/Scope;)V

    .line 1015
    .line 1016
    .line 1017
    return-object v0

    .line 1018
    :pswitch_28
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1019
    .line 1020
    .line 1021
    move-result v0

    .line 1022
    move v11, v8

    .line 1023
    move v14, v11

    .line 1024
    move v15, v14

    .line 1025
    move-object v12, v9

    .line 1026
    move-object v13, v12

    .line 1027
    :goto_d
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1028
    .line 1029
    .line 1030
    move-result v2

    .line 1031
    if-ge v2, v0, :cond_3a

    .line 1032
    .line 1033
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1034
    .line 1035
    .line 1036
    move-result v2

    .line 1037
    int-to-char v8, v2

    .line 1038
    if-eq v8, v6, :cond_39

    .line 1039
    .line 1040
    if-eq v8, v7, :cond_37

    .line 1041
    .line 1042
    if-eq v8, v5, :cond_36

    .line 1043
    .line 1044
    if-eq v8, v4, :cond_35

    .line 1045
    .line 1046
    if-eq v8, v3, :cond_34

    .line 1047
    .line 1048
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1049
    .line 1050
    .line 1051
    goto :goto_d

    .line 1052
    :cond_34
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 1053
    .line 1054
    .line 1055
    move-result v15

    .line 1056
    goto :goto_d

    .line 1057
    :cond_35
    invoke-static {v2, v1}, Lgx3;->i(ILandroid/os/Parcel;)Z

    .line 1058
    .line 1059
    .line 1060
    move-result v14

    .line 1061
    goto :goto_d

    .line 1062
    :cond_36
    sget-object v8, Li50;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1063
    .line 1064
    invoke-static {v1, v2, v8}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1065
    .line 1066
    .line 1067
    move-result-object v2

    .line 1068
    move-object v13, v2

    .line 1069
    check-cast v13, Li50;

    .line 1070
    .line 1071
    goto :goto_d

    .line 1072
    :cond_37
    invoke-static {v2, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 1073
    .line 1074
    .line 1075
    move-result v2

    .line 1076
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1077
    .line 1078
    .line 1079
    move-result v8

    .line 1080
    if-nez v2, :cond_38

    .line 1081
    .line 1082
    move-object v12, v9

    .line 1083
    goto :goto_d

    .line 1084
    :cond_38
    invoke-virtual {v1}, Landroid/os/Parcel;->readStrongBinder()Landroid/os/IBinder;

    .line 1085
    .line 1086
    .line 1087
    move-result-object v10

    .line 1088
    add-int/2addr v8, v2

    .line 1089
    invoke-virtual {v1, v8}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 1090
    .line 1091
    .line 1092
    move-object v12, v10

    .line 1093
    goto :goto_d

    .line 1094
    :cond_39
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1095
    .line 1096
    .line 1097
    move-result v11

    .line 1098
    goto :goto_d

    .line 1099
    :cond_3a
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1100
    .line 1101
    .line 1102
    new-instance v10, Lif3;

    .line 1103
    .line 1104
    invoke-direct/range {v10 .. v15}, Lif3;-><init>(ILandroid/os/IBinder;Li50;ZZ)V

    .line 1105
    .line 1106
    .line 1107
    return-object v10

    .line 1108
    :pswitch_29
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1109
    .line 1110
    .line 1111
    move-result v0

    .line 1112
    move v2, v8

    .line 1113
    move-object v3, v9

    .line 1114
    :goto_e
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1115
    .line 1116
    .line 1117
    move-result v10

    .line 1118
    if-ge v10, v0, :cond_3f

    .line 1119
    .line 1120
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1121
    .line 1122
    .line 1123
    move-result v10

    .line 1124
    int-to-char v11, v10

    .line 1125
    if-eq v11, v6, :cond_3e

    .line 1126
    .line 1127
    if-eq v11, v7, :cond_3d

    .line 1128
    .line 1129
    if-eq v11, v5, :cond_3c

    .line 1130
    .line 1131
    if-eq v11, v4, :cond_3b

    .line 1132
    .line 1133
    invoke-static {v10, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1134
    .line 1135
    .line 1136
    goto :goto_e

    .line 1137
    :cond_3b
    sget-object v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1138
    .line 1139
    invoke-static {v1, v10, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1140
    .line 1141
    .line 1142
    move-result-object v3

    .line 1143
    check-cast v3, Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    .line 1144
    .line 1145
    goto :goto_e

    .line 1146
    :cond_3c
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1147
    .line 1148
    .line 1149
    move-result v2

    .line 1150
    goto :goto_e

    .line 1151
    :cond_3d
    sget-object v9, Landroid/accounts/Account;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1152
    .line 1153
    invoke-static {v1, v10, v9}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1154
    .line 1155
    .line 1156
    move-result-object v9

    .line 1157
    check-cast v9, Landroid/accounts/Account;

    .line 1158
    .line 1159
    goto :goto_e

    .line 1160
    :cond_3e
    invoke-static {v10, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1161
    .line 1162
    .line 1163
    move-result v8

    .line 1164
    goto :goto_e

    .line 1165
    :cond_3f
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1166
    .line 1167
    .line 1168
    new-instance v0, Lgf3;

    .line 1169
    .line 1170
    invoke-direct {v0, v8, v9, v2, v3}, Lgf3;-><init>(ILandroid/accounts/Account;ILcom/google/android/gms/auth/api/signin/GoogleSignInAccount;)V

    .line 1171
    .line 1172
    .line 1173
    return-object v0

    .line 1174
    :pswitch_2a
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1175
    .line 1176
    .line 1177
    move-result v0

    .line 1178
    const/4 v2, -0x1

    .line 1179
    const-wide/16 v3, 0x0

    .line 1180
    .line 1181
    move/from16 v21, v2

    .line 1182
    .line 1183
    move-wide v14, v3

    .line 1184
    move-wide/from16 v16, v14

    .line 1185
    .line 1186
    move v11, v8

    .line 1187
    move v12, v11

    .line 1188
    move v13, v12

    .line 1189
    move/from16 v20, v13

    .line 1190
    .line 1191
    move-object/from16 v18, v9

    .line 1192
    .line 1193
    move-object/from16 v19, v18

    .line 1194
    .line 1195
    :goto_f
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1196
    .line 1197
    .line 1198
    move-result v2

    .line 1199
    if-ge v2, v0, :cond_40

    .line 1200
    .line 1201
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1202
    .line 1203
    .line 1204
    move-result v2

    .line 1205
    int-to-char v3, v2

    .line 1206
    packed-switch v3, :pswitch_data_4

    .line 1207
    .line 1208
    .line 1209
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1210
    .line 1211
    .line 1212
    goto :goto_f

    .line 1213
    :pswitch_2b
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1214
    .line 1215
    .line 1216
    move-result v2

    .line 1217
    move/from16 v21, v2

    .line 1218
    .line 1219
    goto :goto_f

    .line 1220
    :pswitch_2c
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1221
    .line 1222
    .line 1223
    move-result v2

    .line 1224
    move/from16 v20, v2

    .line 1225
    .line 1226
    goto :goto_f

    .line 1227
    :pswitch_2d
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 1228
    .line 1229
    .line 1230
    move-result-object v2

    .line 1231
    move-object/from16 v19, v2

    .line 1232
    .line 1233
    goto :goto_f

    .line 1234
    :pswitch_2e
    invoke-static {v2, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 1235
    .line 1236
    .line 1237
    move-result-object v2

    .line 1238
    move-object/from16 v18, v2

    .line 1239
    .line 1240
    goto :goto_f

    .line 1241
    :pswitch_2f
    invoke-static {v2, v1}, Lgx3;->l(ILandroid/os/Parcel;)J

    .line 1242
    .line 1243
    .line 1244
    move-result-wide v2

    .line 1245
    move-wide/from16 v16, v2

    .line 1246
    .line 1247
    goto :goto_f

    .line 1248
    :pswitch_30
    invoke-static {v2, v1}, Lgx3;->l(ILandroid/os/Parcel;)J

    .line 1249
    .line 1250
    .line 1251
    move-result-wide v2

    .line 1252
    move-wide v14, v2

    .line 1253
    goto :goto_f

    .line 1254
    :pswitch_31
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1255
    .line 1256
    .line 1257
    move-result v2

    .line 1258
    move v13, v2

    .line 1259
    goto :goto_f

    .line 1260
    :pswitch_32
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1261
    .line 1262
    .line 1263
    move-result v2

    .line 1264
    move v12, v2

    .line 1265
    goto :goto_f

    .line 1266
    :pswitch_33
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1267
    .line 1268
    .line 1269
    move-result v2

    .line 1270
    move v11, v2

    .line 1271
    goto :goto_f

    .line 1272
    :cond_40
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1273
    .line 1274
    .line 1275
    new-instance v10, Lts1;

    .line 1276
    .line 1277
    invoke-direct/range {v10 .. v21}, Lts1;-><init>(IIIJJLjava/lang/String;Ljava/lang/String;II)V

    .line 1278
    .line 1279
    .line 1280
    return-object v10

    .line 1281
    :pswitch_34
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1282
    .line 1283
    .line 1284
    move-result v0

    .line 1285
    move-object v2, v9

    .line 1286
    :goto_10
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1287
    .line 1288
    .line 1289
    move-result v3

    .line 1290
    if-ge v3, v0, :cond_44

    .line 1291
    .line 1292
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1293
    .line 1294
    .line 1295
    move-result v3

    .line 1296
    int-to-char v4, v3

    .line 1297
    if-eq v4, v6, :cond_43

    .line 1298
    .line 1299
    if-eq v4, v7, :cond_42

    .line 1300
    .line 1301
    if-eq v4, v5, :cond_41

    .line 1302
    .line 1303
    invoke-static {v3, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1304
    .line 1305
    .line 1306
    goto :goto_10

    .line 1307
    :cond_41
    sget-object v2, Lif3;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1308
    .line 1309
    invoke-static {v1, v3, v2}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1310
    .line 1311
    .line 1312
    move-result-object v2

    .line 1313
    check-cast v2, Lif3;

    .line 1314
    .line 1315
    goto :goto_10

    .line 1316
    :cond_42
    sget-object v4, Li50;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1317
    .line 1318
    invoke-static {v1, v3, v4}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1319
    .line 1320
    .line 1321
    move-result-object v3

    .line 1322
    move-object v9, v3

    .line 1323
    check-cast v9, Li50;

    .line 1324
    .line 1325
    goto :goto_10

    .line 1326
    :cond_43
    invoke-static {v3, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1327
    .line 1328
    .line 1329
    move-result v8

    .line 1330
    goto :goto_10

    .line 1331
    :cond_44
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1332
    .line 1333
    .line 1334
    new-instance v0, Lye3;

    .line 1335
    .line 1336
    invoke-direct {v0, v8, v9, v2}, Lye3;-><init>(ILi50;Lif3;)V

    .line 1337
    .line 1338
    .line 1339
    return-object v0

    .line 1340
    :pswitch_35
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1341
    .line 1342
    .line 1343
    move-result v0

    .line 1344
    :goto_11
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1345
    .line 1346
    .line 1347
    move-result v2

    .line 1348
    if-ge v2, v0, :cond_47

    .line 1349
    .line 1350
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1351
    .line 1352
    .line 1353
    move-result v2

    .line 1354
    int-to-char v3, v2

    .line 1355
    if-eq v3, v6, :cond_46

    .line 1356
    .line 1357
    if-eq v3, v7, :cond_45

    .line 1358
    .line 1359
    invoke-static {v2, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1360
    .line 1361
    .line 1362
    goto :goto_11

    .line 1363
    :cond_45
    sget-object v3, Lgf3;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 1364
    .line 1365
    invoke-static {v1, v2, v3}, Lgx3;->c(Landroid/os/Parcel;ILandroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 1366
    .line 1367
    .line 1368
    move-result-object v2

    .line 1369
    move-object v9, v2

    .line 1370
    check-cast v9, Lgf3;

    .line 1371
    .line 1372
    goto :goto_11

    .line 1373
    :cond_46
    invoke-static {v2, v1}, Lgx3;->k(ILandroid/os/Parcel;)I

    .line 1374
    .line 1375
    .line 1376
    move-result v8

    .line 1377
    goto :goto_11

    .line 1378
    :cond_47
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1379
    .line 1380
    .line 1381
    new-instance v0, Lwe3;

    .line 1382
    .line 1383
    invoke-direct {v0, v8, v9}, Lwe3;-><init>(ILgf3;)V

    .line 1384
    .line 1385
    .line 1386
    return-object v0

    .line 1387
    :pswitch_36
    invoke-static {v1}, Lgx3;->o(Landroid/os/Parcel;)I

    .line 1388
    .line 1389
    .line 1390
    move-result v0

    .line 1391
    move-object v2, v9

    .line 1392
    move-object v3, v2

    .line 1393
    :goto_12
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1394
    .line 1395
    .line 1396
    move-result v4

    .line 1397
    if-ge v4, v0, :cond_4b

    .line 1398
    .line 1399
    invoke-virtual {v1}, Landroid/os/Parcel;->readInt()I

    .line 1400
    .line 1401
    .line 1402
    move-result v4

    .line 1403
    int-to-char v5, v4

    .line 1404
    if-eq v5, v6, :cond_49

    .line 1405
    .line 1406
    if-eq v5, v7, :cond_48

    .line 1407
    .line 1408
    invoke-static {v4, v1}, Lgx3;->n(ILandroid/os/Parcel;)V

    .line 1409
    .line 1410
    .line 1411
    goto :goto_12

    .line 1412
    :cond_48
    invoke-static {v4, v1}, Lgx3;->d(ILandroid/os/Parcel;)Ljava/lang/String;

    .line 1413
    .line 1414
    .line 1415
    move-result-object v3

    .line 1416
    goto :goto_12

    .line 1417
    :cond_49
    invoke-static {v4, v1}, Lgx3;->m(ILandroid/os/Parcel;)I

    .line 1418
    .line 1419
    .line 1420
    move-result v2

    .line 1421
    invoke-virtual {v1}, Landroid/os/Parcel;->dataPosition()I

    .line 1422
    .line 1423
    .line 1424
    move-result v4

    .line 1425
    if-nez v2, :cond_4a

    .line 1426
    .line 1427
    move-object v2, v9

    .line 1428
    goto :goto_12

    .line 1429
    :cond_4a
    invoke-virtual {v1}, Landroid/os/Parcel;->createStringArrayList()Ljava/util/ArrayList;

    .line 1430
    .line 1431
    .line 1432
    move-result-object v5

    .line 1433
    add-int/2addr v4, v2

    .line 1434
    invoke-virtual {v1, v4}, Landroid/os/Parcel;->setDataPosition(I)V

    .line 1435
    .line 1436
    .line 1437
    move-object v2, v5

    .line 1438
    goto :goto_12

    .line 1439
    :cond_4b
    invoke-static {v0, v1}, Lgx3;->h(ILandroid/os/Parcel;)V

    .line 1440
    .line 1441
    .line 1442
    new-instance v0, Lre3;

    .line 1443
    .line 1444
    invoke-direct {v0, v3, v2}, Lre3;-><init>(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 1445
    .line 1446
    .line 1447
    return-object v0

    .line 1448
    nop

    .line 1449
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_36
        :pswitch_35
        :pswitch_34
        :pswitch_2a
        :pswitch_29
        :pswitch_28
        :pswitch_27
        :pswitch_26
        :pswitch_25
        :pswitch_24
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_17
        :pswitch_f
    .end packed-switch

    .line 1450
    .line 1451
    .line 1452
    .line 1453
    .line 1454
    .line 1455
    .line 1456
    .line 1457
    .line 1458
    .line 1459
    .line 1460
    .line 1461
    .line 1462
    .line 1463
    .line 1464
    .line 1465
    .line 1466
    .line 1467
    .line 1468
    .line 1469
    .line 1470
    .line 1471
    .line 1472
    .line 1473
    .line 1474
    .line 1475
    .line 1476
    .line 1477
    .line 1478
    .line 1479
    .line 1480
    .line 1481
    .line 1482
    .line 1483
    .line 1484
    .line 1485
    .line 1486
    .line 1487
    .line 1488
    .line 1489
    :pswitch_data_1
    .packed-switch 0x1
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch

    .line 1490
    .line 1491
    .line 1492
    .line 1493
    .line 1494
    .line 1495
    .line 1496
    .line 1497
    .line 1498
    .line 1499
    .line 1500
    .line 1501
    .line 1502
    .line 1503
    .line 1504
    .line 1505
    .line 1506
    .line 1507
    .line 1508
    .line 1509
    .line 1510
    .line 1511
    .line 1512
    .line 1513
    .line 1514
    .line 1515
    .line 1516
    .line 1517
    .line 1518
    .line 1519
    .line 1520
    .line 1521
    .line 1522
    .line 1523
    :pswitch_data_2
    .packed-switch 0x1
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
    .end packed-switch

    .line 1524
    .line 1525
    .line 1526
    .line 1527
    .line 1528
    .line 1529
    .line 1530
    .line 1531
    .line 1532
    .line 1533
    .line 1534
    .line 1535
    .line 1536
    .line 1537
    .line 1538
    .line 1539
    .line 1540
    .line 1541
    :pswitch_data_3
    .packed-switch 0x1
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
    .end packed-switch

    .line 1542
    .line 1543
    .line 1544
    .line 1545
    .line 1546
    .line 1547
    .line 1548
    .line 1549
    .line 1550
    .line 1551
    .line 1552
    .line 1553
    .line 1554
    .line 1555
    .line 1556
    .line 1557
    :pswitch_data_4
    .packed-switch 0x1
        :pswitch_33
        :pswitch_32
        :pswitch_31
        :pswitch_30
        :pswitch_2f
        :pswitch_2e
        :pswitch_2d
        :pswitch_2c
        :pswitch_2b
    .end packed-switch
.end method

.method public final synthetic newArray(I)[Ljava/lang/Object;
    .locals 0

    .line 1
    iget-byte p0, p0, Lue3;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-array p0, p1, [Lt01;

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    new-array p0, p1, [Lcom/google/android/gms/auth/TokenData;

    .line 10
    .line 11
    return-object p0

    .line 12
    :pswitch_1
    new-array p0, p1, [Ln50;

    .line 13
    .line 14
    return-object p0

    .line 15
    :pswitch_2
    new-array p0, p1, [Lzt3;

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_3
    new-array p0, p1, [Lcom/google/android/gms/common/api/Status;

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_4
    new-array p0, p1, [Lcom/google/android/gms/common/api/Scope;

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_5
    new-array p0, p1, [Lrq0;

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_6
    new-array p0, p1, [Lii3;

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_7
    new-array p0, p1, [Li50;

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_8
    new-array p0, p1, [Ldg2;

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_9
    new-array p0, p1, [Lcom/google/android/gms/auth/api/signin/internal/SignInConfiguration;

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_a
    new-array p0, p1, [Lcom/google/android/gms/auth/api/signin/SignInAccount;

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_b
    new-array p0, p1, [Ljf3;

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_c
    new-array p0, p1, [Lif3;

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_d
    new-array p0, p1, [Lgf3;

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_e
    new-array p0, p1, [Lts1;

    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_f
    new-array p0, p1, [Lye3;

    .line 55
    .line 56
    return-object p0

    .line 57
    :pswitch_10
    new-array p0, p1, [Lwe3;

    .line 58
    .line 59
    return-object p0

    .line 60
    :pswitch_11
    new-array p0, p1, [Lre3;

    .line 61
    .line 62
    return-object p0

    .line 63
    :pswitch_data_0
    .packed-switch 0x0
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
