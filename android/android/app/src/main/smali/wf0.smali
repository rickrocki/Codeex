.class public final Lwf0;
.super Llv2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:B

.field public final synthetic f:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lwf0;->e:B

    .line 2
    .line 3
    iput-object p1, p0, Lwf0;->f:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p2, p1}, Llv2;-><init>(Ljava/lang/String;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Lm41;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lwf0;->e:B

    iput-object p2, p0, Lwf0;->f:Ljava/lang/Object;

    .line 10
    invoke-direct {p0, p1, v0}, Llv2;-><init>(Ljava/lang/String;Z)V

    return-void
.end method


# virtual methods
.method public final a()J
    .locals 15

    .line 1
    iget-byte v0, p0, Lwf0;->e:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    const-wide/16 v3, -0x1

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lwf0;->f:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lh41;

    .line 13
    .line 14
    invoke-virtual {p0}, Lh41;->invoke()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    return-wide v3

    .line 18
    :pswitch_0
    iget-object p0, p0, Lwf0;->f:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Ltj0;

    .line 21
    .line 22
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 23
    .line 24
    .line 25
    move-result-wide v5

    .line 26
    iget-object v0, p0, Ltj0;->d:Ljava/io/Serializable;

    .line 27
    .line 28
    check-cast v0, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentLinkedQueue;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const/4 v7, 0x0

    .line 35
    const-wide/high16 v8, -0x8000000000000000L

    .line 36
    .line 37
    move-wide v9, v8

    .line 38
    move-object v8, v7

    .line 39
    move v7, v2

    .line 40
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v11

    .line 44
    if-eqz v11, :cond_2

    .line 45
    .line 46
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v11

    .line 50
    check-cast v11, Lnb2;

    .line 51
    .line 52
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    monitor-enter v11

    .line 56
    :try_start_0
    invoke-virtual {p0, v11, v5, v6}, Ltj0;->b(Lnb2;J)I

    .line 57
    .line 58
    .line 59
    move-result v12

    .line 60
    if-lez v12, :cond_0

    .line 61
    .line 62
    add-int/lit8 v7, v7, 0x1

    .line 63
    .line 64
    goto :goto_1

    .line 65
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 66
    .line 67
    iget-wide v12, v11, Lnb2;->p:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 68
    .line 69
    sub-long v12, v5, v12

    .line 70
    .line 71
    cmp-long v14, v12, v9

    .line 72
    .line 73
    if-lez v14, :cond_1

    .line 74
    .line 75
    move-object v8, v11

    .line 76
    move-wide v9, v12

    .line 77
    :cond_1
    :goto_1
    monitor-exit v11

    .line 78
    goto :goto_0

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v11

    .line 81
    throw p0

    .line 82
    :cond_2
    iget-wide v11, p0, Ltj0;->a:J

    .line 83
    .line 84
    cmp-long v0, v9, v11

    .line 85
    .line 86
    if-gez v0, :cond_4

    .line 87
    .line 88
    const/4 v0, 0x5

    .line 89
    if-gt v2, v0, :cond_4

    .line 90
    .line 91
    if-lez v2, :cond_3

    .line 92
    .line 93
    sub-long v3, v11, v9

    .line 94
    .line 95
    goto :goto_2

    .line 96
    :cond_3
    if-lez v7, :cond_7

    .line 97
    .line 98
    move-wide v3, v11

    .line 99
    goto :goto_2

    .line 100
    :cond_4
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    monitor-enter v8

    .line 104
    :try_start_1
    iget-object v0, v8, Lnb2;->o:Ljava/util/ArrayList;

    .line 105
    .line 106
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 107
    .line 108
    .line 109
    move-result v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 110
    const-wide/16 v3, 0x0

    .line 111
    .line 112
    if-nez v0, :cond_5

    .line 113
    .line 114
    monitor-exit v8

    .line 115
    goto :goto_2

    .line 116
    :cond_5
    :try_start_2
    iget-wide v11, v8, Lnb2;->p:J
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 117
    .line 118
    add-long/2addr v11, v9

    .line 119
    cmp-long v0, v11, v5

    .line 120
    .line 121
    if-eqz v0, :cond_6

    .line 122
    .line 123
    monitor-exit v8

    .line 124
    goto :goto_2

    .line 125
    :cond_6
    :try_start_3
    iput-boolean v1, v8, Lnb2;->i:Z

    .line 126
    .line 127
    iget-object v0, p0, Ltj0;->d:Ljava/io/Serializable;

    .line 128
    .line 129
    check-cast v0, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 130
    .line 131
    invoke-virtual {v0, v8}, Ljava/util/concurrent/ConcurrentLinkedQueue;->remove(Ljava/lang/Object;)Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 132
    .line 133
    .line 134
    monitor-exit v8

    .line 135
    iget-object v0, v8, Lnb2;->c:Ljava/net/Socket;

    .line 136
    .line 137
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    invoke-static {v0}, Lh43;->d(Ljava/net/Socket;)V

    .line 141
    .line 142
    .line 143
    iget-object v0, p0, Ltj0;->d:Ljava/io/Serializable;

    .line 144
    .line 145
    check-cast v0, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 146
    .line 147
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentLinkedQueue;->isEmpty()Z

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    if-eqz v0, :cond_7

    .line 152
    .line 153
    iget-object p0, p0, Ltj0;->b:Ljava/lang/Object;

    .line 154
    .line 155
    check-cast p0, Lbw2;

    .line 156
    .line 157
    invoke-virtual {p0}, Lbw2;->a()V

    .line 158
    .line 159
    .line 160
    :cond_7
    :goto_2
    return-wide v3

    .line 161
    :catchall_1
    move-exception p0

    .line 162
    monitor-exit v8

    .line 163
    throw p0

    .line 164
    :pswitch_1
    iget-object p0, p0, Lwf0;->f:Ljava/lang/Object;

    .line 165
    .line 166
    check-cast p0, Lm41;

    .line 167
    .line 168
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 169
    .line 170
    .line 171
    const/4 v0, 0x2

    .line 172
    :try_start_4
    iget-object v1, p0, Lm41;->t0:Lu41;

    .line 173
    .line 174
    invoke-virtual {v1, v0, v2, v2}, Lu41;->p(IIZ)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 175
    .line 176
    .line 177
    goto :goto_3

    .line 178
    :catch_0
    move-exception v1

    .line 179
    invoke-virtual {p0, v0, v0, v1}, Lm41;->d(IILjava/io/IOException;)V

    .line 180
    .line 181
    .line 182
    :goto_3
    return-wide v3

    .line 183
    :pswitch_2
    iget-object v0, p0, Lwf0;->f:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast v0, Lxf0;

    .line 186
    .line 187
    monitor-enter v0

    .line 188
    :try_start_5
    iget-object v5, p0, Lwf0;->f:Ljava/lang/Object;

    .line 189
    .line 190
    check-cast v5, Lxf0;

    .line 191
    .line 192
    iget-boolean v6, v5, Lxf0;->g0:Z

    .line 193
    .line 194
    if-eqz v6, :cond_9

    .line 195
    .line 196
    iget-boolean v6, v5, Lxf0;->h0:Z
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 197
    .line 198
    if-nez v6, :cond_9

    .line 199
    .line 200
    :try_start_6
    invoke-virtual {v5}, Lxf0;->E()V
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_1
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 201
    .line 202
    .line 203
    goto :goto_4

    .line 204
    :catch_1
    :try_start_7
    iget-object v5, p0, Lwf0;->f:Ljava/lang/Object;

    .line 205
    .line 206
    check-cast v5, Lxf0;

    .line 207
    .line 208
    iput-boolean v1, v5, Lxf0;->i0:Z
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 209
    .line 210
    :goto_4
    :try_start_8
    iget-object v5, p0, Lwf0;->f:Ljava/lang/Object;

    .line 211
    .line 212
    check-cast v5, Lxf0;

    .line 213
    .line 214
    invoke-virtual {v5}, Lxf0;->p()Z

    .line 215
    .line 216
    .line 217
    move-result v5

    .line 218
    if-eqz v5, :cond_8

    .line 219
    .line 220
    iget-object v5, p0, Lwf0;->f:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast v5, Lxf0;

    .line 223
    .line 224
    invoke-virtual {v5}, Lxf0;->z()V

    .line 225
    .line 226
    .line 227
    iget-object v5, p0, Lwf0;->f:Ljava/lang/Object;

    .line 228
    .line 229
    check-cast v5, Lxf0;

    .line 230
    .line 231
    iput v2, v5, Lxf0;->d0:I
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_2
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 232
    .line 233
    goto :goto_5

    .line 234
    :catch_2
    :try_start_9
    iget-object p0, p0, Lwf0;->f:Ljava/lang/Object;

    .line 235
    .line 236
    check-cast p0, Lxf0;

    .line 237
    .line 238
    iput-boolean v1, p0, Lxf0;->j0:Z

    .line 239
    .line 240
    new-instance v1, Llj;

    .line 241
    .line 242
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 243
    .line 244
    .line 245
    new-instance v2, Leb2;

    .line 246
    .line 247
    invoke-direct {v2, v1}, Leb2;-><init>(Lcn2;)V

    .line 248
    .line 249
    .line 250
    iput-object v2, p0, Lxf0;->b0:Leb2;
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 251
    .line 252
    :cond_8
    :goto_5
    monitor-exit v0

    .line 253
    goto :goto_6

    .line 254
    :cond_9
    monitor-exit v0

    .line 255
    :goto_6
    return-wide v3

    .line 256
    :catchall_2
    move-exception p0

    .line 257
    monitor-exit v0

    .line 258
    throw p0

    .line 259
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
