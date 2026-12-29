.class public final Lf41;
.super Llv2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:B

.field public final synthetic f:Lh41;

.field public final synthetic g:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Lh41;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lf41;->e:B

    .line 2
    .line 3
    iput-object p2, p0, Lf41;->f:Lh41;

    .line 4
    .line 5
    iput-object p3, p0, Lf41;->g:Ljava/lang/Object;

    .line 6
    .line 7
    const/4 p2, 0x1

    .line 8
    invoke-direct {p0, p1, p2}, Llv2;-><init>(Ljava/lang/String;Z)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final a()J
    .locals 14

    .line 1
    iget-byte v0, p0, Lf41;->e:B

    .line 2
    .line 3
    const-wide/16 v1, -0x1

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lf41;->f:Lh41;

    .line 9
    .line 10
    iget-object p0, p0, Lf41;->g:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lyk2;

    .line 13
    .line 14
    new-instance v3, Lpc2;

    .line 15
    .line 16
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iget-object v4, v0, Lh41;->X:Lm41;

    .line 20
    .line 21
    iget-object v4, v4, Lm41;->t0:Lu41;

    .line 22
    .line 23
    monitor-enter v4

    .line 24
    :try_start_0
    iget-object v5, v0, Lh41;->X:Lm41;

    .line 25
    .line 26
    monitor-enter v5
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 27
    :try_start_1
    iget-object v6, v0, Lh41;->X:Lm41;

    .line 28
    .line 29
    iget-object v6, v6, Lm41;->n0:Lyk2;

    .line 30
    .line 31
    new-instance v7, Lyk2;

    .line 32
    .line 33
    invoke-direct {v7}, Lyk2;-><init>()V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    const/4 v8, 0x0

    .line 40
    move v9, v8

    .line 41
    :goto_0
    const/16 v10, 0xa

    .line 42
    .line 43
    const/4 v11, 0x1

    .line 44
    if-ge v9, v10, :cond_1

    .line 45
    .line 46
    shl-int/2addr v11, v9

    .line 47
    iget v10, v6, Lyk2;->a:I

    .line 48
    .line 49
    and-int/2addr v10, v11

    .line 50
    if-eqz v10, :cond_0

    .line 51
    .line 52
    iget-object v10, v6, Lyk2;->b:[I

    .line 53
    .line 54
    aget v10, v10, v9

    .line 55
    .line 56
    invoke-virtual {v7, v9, v10}, Lyk2;->b(II)V

    .line 57
    .line 58
    .line 59
    :cond_0
    add-int/lit8 v9, v9, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    move v9, v8

    .line 63
    :goto_1
    if-ge v9, v10, :cond_3

    .line 64
    .line 65
    shl-int v12, v11, v9

    .line 66
    .line 67
    iget v13, p0, Lyk2;->a:I

    .line 68
    .line 69
    and-int/2addr v13, v12

    .line 70
    if-eqz v13, :cond_2

    .line 71
    .line 72
    iget-object v12, p0, Lyk2;->b:[I

    .line 73
    .line 74
    aget v12, v12, v9

    .line 75
    .line 76
    invoke-virtual {v7, v9, v12}, Lyk2;->b(II)V

    .line 77
    .line 78
    .line 79
    :cond_2
    add-int/lit8 v9, v9, 0x1

    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_3
    iput-object v7, v3, Lpc2;->W:Ljava/lang/Object;

    .line 83
    .line 84
    invoke-virtual {v7}, Lyk2;->a()I

    .line 85
    .line 86
    .line 87
    move-result p0

    .line 88
    int-to-long v9, p0

    .line 89
    invoke-virtual {v6}, Lyk2;->a()I

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    int-to-long v6, p0

    .line 94
    sub-long/2addr v9, v6

    .line 95
    const-wide/16 v6, 0x0

    .line 96
    .line 97
    cmp-long p0, v9, v6

    .line 98
    .line 99
    if-eqz p0, :cond_5

    .line 100
    .line 101
    iget-object p0, v0, Lh41;->X:Lm41;

    .line 102
    .line 103
    iget-object p0, p0, Lm41;->X:Ljava/util/LinkedHashMap;

    .line 104
    .line 105
    invoke-interface {p0}, Ljava/util/Map;->isEmpty()Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    if-nez p0, :cond_5

    .line 110
    .line 111
    iget-object p0, v0, Lh41;->X:Lm41;

    .line 112
    .line 113
    iget-object p0, p0, Lm41;->X:Ljava/util/LinkedHashMap;

    .line 114
    .line 115
    invoke-virtual {p0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    new-array v11, v8, [Lt41;

    .line 120
    .line 121
    invoke-interface {p0, v11}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    if-eqz p0, :cond_4

    .line 126
    .line 127
    check-cast p0, [Lt41;

    .line 128
    .line 129
    goto :goto_2

    .line 130
    :cond_4
    new-instance p0, Ljava/lang/NullPointerException;

    .line 131
    .line 132
    const-string v0, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 133
    .line 134
    invoke-direct {p0, v0}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    throw p0

    .line 138
    :cond_5
    const/4 p0, 0x0

    .line 139
    :goto_2
    iget-object v11, v0, Lh41;->X:Lm41;

    .line 140
    .line 141
    iget-object v12, v3, Lpc2;->W:Ljava/lang/Object;

    .line 142
    .line 143
    check-cast v12, Lyk2;

    .line 144
    .line 145
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 146
    .line 147
    .line 148
    iput-object v12, v11, Lm41;->n0:Lyk2;

    .line 149
    .line 150
    iget-object v11, v0, Lh41;->X:Lm41;

    .line 151
    .line 152
    iget-object v11, v11, Lm41;->f0:Lbw2;

    .line 153
    .line 154
    new-instance v12, Ljava/lang/StringBuilder;

    .line 155
    .line 156
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 157
    .line 158
    .line 159
    iget-object v13, v0, Lh41;->X:Lm41;

    .line 160
    .line 161
    iget-object v13, v13, Lm41;->Y:Ljava/lang/String;

    .line 162
    .line 163
    invoke-virtual {v12, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 164
    .line 165
    .line 166
    const-string v13, " onSettings"

    .line 167
    .line 168
    invoke-virtual {v12, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v12

    .line 175
    new-instance v13, Lf41;

    .line 176
    .line 177
    invoke-direct {v13, v12, v0, v3, v8}, Lf41;-><init>(Ljava/lang/String;Lh41;Ljava/lang/Object;B)V

    .line 178
    .line 179
    .line 180
    invoke-virtual {v11, v13, v6, v7}, Lbw2;->c(Llv2;J)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 181
    .line 182
    .line 183
    :try_start_2
    monitor-exit v5
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 184
    :try_start_3
    iget-object v5, v0, Lh41;->X:Lm41;

    .line 185
    .line 186
    iget-object v5, v5, Lm41;->t0:Lu41;

    .line 187
    .line 188
    iget-object v3, v3, Lpc2;->W:Ljava/lang/Object;

    .line 189
    .line 190
    check-cast v3, Lyk2;

    .line 191
    .line 192
    invoke-virtual {v5, v3}, Lu41;->d(Lyk2;)V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 193
    .line 194
    .line 195
    goto :goto_3

    .line 196
    :catch_0
    move-exception v3

    .line 197
    :try_start_4
    iget-object v0, v0, Lh41;->X:Lm41;

    .line 198
    .line 199
    const/4 v5, 0x2

    .line 200
    invoke-virtual {v0, v5, v5, v3}, Lm41;->d(IILjava/io/IOException;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 201
    .line 202
    .line 203
    :goto_3
    monitor-exit v4

    .line 204
    if-eqz p0, :cond_7

    .line 205
    .line 206
    array-length v0, p0

    .line 207
    :goto_4
    if-ge v8, v0, :cond_7

    .line 208
    .line 209
    aget-object v3, p0, v8

    .line 210
    .line 211
    monitor-enter v3

    .line 212
    :try_start_5
    iget-wide v4, v3, Lt41;->d:J

    .line 213
    .line 214
    add-long/2addr v4, v9

    .line 215
    iput-wide v4, v3, Lt41;->d:J

    .line 216
    .line 217
    cmp-long v4, v9, v6

    .line 218
    .line 219
    if-lez v4, :cond_6

    .line 220
    .line 221
    invoke-virtual {v3}, Ljava/lang/Object;->notifyAll()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 222
    .line 223
    .line 224
    :cond_6
    monitor-exit v3

    .line 225
    add-int/lit8 v8, v8, 0x1

    .line 226
    .line 227
    goto :goto_4

    .line 228
    :catchall_0
    move-exception p0

    .line 229
    monitor-exit v3

    .line 230
    throw p0

    .line 231
    :cond_7
    return-wide v1

    .line 232
    :catchall_1
    move-exception p0

    .line 233
    :try_start_6
    monitor-exit v5

    .line 234
    throw p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 235
    :catchall_2
    move-exception p0

    .line 236
    monitor-exit v4

    .line 237
    throw p0

    .line 238
    :pswitch_0
    iget-object v0, p0, Lf41;->f:Lh41;

    .line 239
    .line 240
    iget-object v0, v0, Lh41;->X:Lm41;

    .line 241
    .line 242
    iget-object v3, v0, Lm41;->W:Le41;

    .line 243
    .line 244
    iget-object p0, p0, Lf41;->g:Ljava/lang/Object;

    .line 245
    .line 246
    check-cast p0, Lpc2;

    .line 247
    .line 248
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 249
    .line 250
    check-cast p0, Lyk2;

    .line 251
    .line 252
    invoke-virtual {v3, v0, p0}, Le41;->a(Lm41;Lyk2;)V

    .line 253
    .line 254
    .line 255
    return-wide v1

    .line 256
    nop

    .line 257
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
