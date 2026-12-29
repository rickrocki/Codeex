.class public final Lp9;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Landroid/widget/TextView;Landroid/graphics/Typeface;I)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lp9;->W:B

    .line 14
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lp9;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lp9;->Z:Ljava/lang/Object;

    iput p3, p0, Lp9;->X:I

    return-void
.end method

.method public constructor <init>(Lbm1;ILom1;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lp9;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lp9;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput p2, p0, Lp9;->X:I

    .line 10
    .line 11
    iput-object p3, p0, Lp9;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 11

    .line 1
    iget-byte v0, p0, Lp9;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lp9;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget v2, p0, Lp9;->X:I

    .line 6
    .line 7
    iget-object p0, p0, Lp9;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lbm1;

    .line 13
    .line 14
    check-cast v1, Lom1;

    .line 15
    .line 16
    iget-boolean v0, p0, Lbm1;->Y:Z

    .line 17
    .line 18
    const-string v3, "Less than 0 remaining futures"

    .line 19
    .line 20
    iget-object v4, p0, Lbm1;->Z:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 21
    .line 22
    iget-object v5, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-virtual {p0}, Lbm1;->isDone()Z

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    if-nez v6, :cond_c

    .line 29
    .line 30
    if-eqz v5, :cond_c

    .line 31
    .line 32
    const/4 v6, 0x0

    .line 33
    const/4 v7, 0x1

    .line 34
    const/4 v8, 0x0

    .line 35
    :try_start_0
    invoke-interface {v1}, Ljava/util/concurrent/Future;->isDone()Z

    .line 36
    .line 37
    .line 38
    move-result v9

    .line 39
    const-string v10, "Tried to set value from future which is not done"

    .line 40
    .line 41
    invoke-static {v10, v9}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 42
    .line 43
    .line 44
    invoke-static {v1}, Lxf2;->d(Ljava/util/concurrent/Future;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    invoke-virtual {v5, v2, v1}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_3
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Error; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    .line 51
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    if-gez v0, :cond_0

    .line 56
    .line 57
    move v7, v8

    .line 58
    :cond_0
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 59
    .line 60
    .line 61
    if-nez v0, :cond_d

    .line 62
    .line 63
    iget-object v0, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 64
    .line 65
    if-eqz v0, :cond_b

    .line 66
    .line 67
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 68
    .line 69
    new-instance v1, Ljava/util/ArrayList;

    .line 70
    .line 71
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 72
    .line 73
    .line 74
    :goto_0
    invoke-virtual {p0, v1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    goto/16 :goto_3

    .line 78
    .line 79
    :catch_0
    move-exception v0

    .line 80
    :try_start_1
    iget-object v1, p0, Lbm1;->b0:Lcn;

    .line 81
    .line 82
    invoke-virtual {v1, v0}, Lcn;->d(Ljava/lang/Throwable;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 83
    .line 84
    .line 85
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-gez v0, :cond_1

    .line 90
    .line 91
    move v7, v8

    .line 92
    :cond_1
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 93
    .line 94
    .line 95
    if-nez v0, :cond_d

    .line 96
    .line 97
    iget-object v0, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 98
    .line 99
    if-eqz v0, :cond_b

    .line 100
    .line 101
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 102
    .line 103
    new-instance v1, Ljava/util/ArrayList;

    .line 104
    .line 105
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 106
    .line 107
    .line 108
    goto :goto_0

    .line 109
    :catch_1
    move-exception v1

    .line 110
    if-eqz v0, :cond_2

    .line 111
    .line 112
    :try_start_2
    iget-object v0, p0, Lbm1;->b0:Lcn;

    .line 113
    .line 114
    invoke-virtual {v0, v1}, Lcn;->d(Ljava/lang/Throwable;)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 115
    .line 116
    .line 117
    :cond_2
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 118
    .line 119
    .line 120
    move-result v0

    .line 121
    if-gez v0, :cond_3

    .line 122
    .line 123
    move v7, v8

    .line 124
    :cond_3
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 125
    .line 126
    .line 127
    if-nez v0, :cond_d

    .line 128
    .line 129
    iget-object v0, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 130
    .line 131
    if-eqz v0, :cond_b

    .line 132
    .line 133
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 134
    .line 135
    new-instance v1, Ljava/util/ArrayList;

    .line 136
    .line 137
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 138
    .line 139
    .line 140
    goto :goto_0

    .line 141
    :catch_2
    move-exception v1

    .line 142
    if-eqz v0, :cond_4

    .line 143
    .line 144
    :try_start_3
    iget-object v0, p0, Lbm1;->b0:Lcn;

    .line 145
    .line 146
    invoke-virtual {v1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 147
    .line 148
    .line 149
    move-result-object v1

    .line 150
    invoke-virtual {v0, v1}, Lcn;->d(Ljava/lang/Throwable;)Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 151
    .line 152
    .line 153
    :cond_4
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 154
    .line 155
    .line 156
    move-result v0

    .line 157
    if-gez v0, :cond_5

    .line 158
    .line 159
    move v7, v8

    .line 160
    :cond_5
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 161
    .line 162
    .line 163
    if-nez v0, :cond_d

    .line 164
    .line 165
    iget-object v0, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 166
    .line 167
    if-eqz v0, :cond_b

    .line 168
    .line 169
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 170
    .line 171
    new-instance v1, Ljava/util/ArrayList;

    .line 172
    .line 173
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 174
    .line 175
    .line 176
    goto :goto_0

    .line 177
    :catch_3
    if-eqz v0, :cond_9

    .line 178
    .line 179
    :try_start_4
    invoke-virtual {p0, v8}, Lbm1;->cancel(Z)Z
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 180
    .line 181
    .line 182
    goto :goto_2

    .line 183
    :catchall_0
    move-exception v0

    .line 184
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 185
    .line 186
    .line 187
    move-result v1

    .line 188
    if-gez v1, :cond_6

    .line 189
    .line 190
    move v7, v8

    .line 191
    :cond_6
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 192
    .line 193
    .line 194
    if-nez v1, :cond_8

    .line 195
    .line 196
    iget-object v1, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 197
    .line 198
    if-eqz v1, :cond_7

    .line 199
    .line 200
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 201
    .line 202
    new-instance v2, Ljava/util/ArrayList;

    .line 203
    .line 204
    invoke-direct {v2, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 205
    .line 206
    .line 207
    invoke-virtual {p0, v2}, Lcn;->b(Ljava/lang/Object;)Z

    .line 208
    .line 209
    .line 210
    goto :goto_1

    .line 211
    :cond_7
    invoke-virtual {p0}, Lbm1;->isDone()Z

    .line 212
    .line 213
    .line 214
    move-result p0

    .line 215
    invoke-static {v6, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 216
    .line 217
    .line 218
    :cond_8
    :goto_1
    throw v0

    .line 219
    :cond_9
    :goto_2
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    if-gez v0, :cond_a

    .line 224
    .line 225
    move v7, v8

    .line 226
    :cond_a
    invoke-static {v3, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 227
    .line 228
    .line 229
    if-nez v0, :cond_d

    .line 230
    .line 231
    iget-object v0, p0, Lbm1;->X:Ljava/util/ArrayList;

    .line 232
    .line 233
    if-eqz v0, :cond_b

    .line 234
    .line 235
    iget-object p0, p0, Lbm1;->b0:Lcn;

    .line 236
    .line 237
    new-instance v1, Ljava/util/ArrayList;

    .line 238
    .line 239
    invoke-direct {v1, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 240
    .line 241
    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :cond_b
    invoke-virtual {p0}, Lbm1;->isDone()Z

    .line 245
    .line 246
    .line 247
    move-result p0

    .line 248
    invoke-static {v6, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 249
    .line 250
    .line 251
    goto :goto_3

    .line 252
    :cond_c
    const-string p0, "Future was done before all dependencies completed"

    .line 253
    .line 254
    invoke-static {p0, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 255
    .line 256
    .line 257
    :cond_d
    :goto_3
    return-void

    .line 258
    :pswitch_0
    check-cast v1, Landroid/widget/TextView;

    .line 259
    .line 260
    check-cast p0, Landroid/graphics/Typeface;

    .line 261
    .line 262
    invoke-virtual {v1, p0, v2}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 263
    .line 264
    .line 265
    return-void

    .line 266
    nop

    .line 267
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
