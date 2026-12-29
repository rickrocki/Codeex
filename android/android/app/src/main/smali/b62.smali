.class public final synthetic Lb62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ld62;

.field public final synthetic Y:Lef;


# direct methods
.method public synthetic constructor <init>(Ld62;Lef;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lb62;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lb62;->X:Ld62;

    .line 4
    .line 5
    iput-object p2, p0, Lb62;->Y:Lef;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 8

    .line 1
    iget-byte v0, p0, Lb62;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    iget-object v3, p0, Lb62;->Y:Lef;

    .line 6
    .line 7
    iget-object p0, p0, Lb62;->X:Ld62;

    .line 8
    .line 9
    const/4 v4, 0x2

    .line 10
    packed-switch v0, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    iget-object v0, v3, Lef;->a:Lf62;

    .line 14
    .line 15
    :try_start_0
    iget-object v5, v0, Lf62;->c:Ltl0;

    .line 16
    .line 17
    if-nez v5, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0, v3}, Ld62;->a(Lef;)Lcd1;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    new-instance v3, Lc62;

    .line 28
    .line 29
    invoke-direct {v3, v0, p0, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 30
    .line 31
    .line 32
    check-cast v1, Ly21;

    .line 33
    .line 34
    invoke-virtual {v1, v3}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    invoke-virtual {p0, v3}, Ld62;->b(Lef;)Lxb1;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    new-instance v5, Lc62;

    .line 47
    .line 48
    invoke-direct {v5, v0, p0, v1}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 49
    .line 50
    .line 51
    check-cast v3, Ly21;

    .line 52
    .line 53
    invoke-virtual {v3, v5}, Ly21;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Lcc1; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :catch_0
    move-exception p0

    .line 58
    new-instance v1, Lcc1;

    .line 59
    .line 60
    const-string v3, "Processing failed."

    .line 61
    .line 62
    invoke-direct {v1, v3, v2, p0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 63
    .line 64
    .line 65
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    new-instance v2, Lc62;

    .line 70
    .line 71
    invoke-direct {v2, v0, v1, v4}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 72
    .line 73
    .line 74
    check-cast p0, Ly21;

    .line 75
    .line 76
    invoke-virtual {p0, v2}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :catch_1
    move-exception p0

    .line 81
    new-instance v1, Lcc1;

    .line 82
    .line 83
    const-string v3, "Processing failed due to low memory."

    .line 84
    .line 85
    invoke-direct {v1, v3, v2, p0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 86
    .line 87
    .line 88
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    new-instance v2, Lc62;

    .line 93
    .line 94
    invoke-direct {v2, v0, v1, v4}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 95
    .line 96
    .line 97
    check-cast p0, Ly21;

    .line 98
    .line 99
    invoke-virtual {p0, v2}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 100
    .line 101
    .line 102
    goto :goto_0

    .line 103
    :catch_2
    move-exception p0

    .line 104
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    new-instance v2, Lc62;

    .line 109
    .line 110
    invoke-direct {v2, v0, p0, v4}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 111
    .line 112
    .line 113
    check-cast v1, Ly21;

    .line 114
    .line 115
    invoke-virtual {v1, v2}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 116
    .line 117
    .line 118
    :goto_0
    return-void

    .line 119
    :pswitch_0
    new-instance v0, Lb62;

    .line 120
    .line 121
    invoke-direct {v0, p0, v3, v4}, Lb62;-><init>(Ld62;Lef;B)V

    .line 122
    .line 123
    .line 124
    const-string p0, "CX:processInputPacket"

    .line 125
    .line 126
    invoke-static {p0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    :try_start_1
    invoke-virtual {v0}, Lb62;->run()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 134
    .line 135
    .line 136
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 137
    .line 138
    .line 139
    return-void

    .line 140
    :catchall_0
    move-exception p0

    .line 141
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 142
    .line 143
    .line 144
    throw p0

    .line 145
    :pswitch_1
    const-string v0, "Postview only supports to convert YUV, JPEG and JPEG_R format image to the postview output bitmap. Image format: "

    .line 146
    .line 147
    iget-object v4, v3, Lef;->a:Lf62;

    .line 148
    .line 149
    :try_start_2
    iget-object v5, p0, Ld62;->e:Liw1;

    .line 150
    .line 151
    invoke-virtual {v5, v3}, Liw1;->apply(Ljava/lang/Object;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v5

    .line 155
    check-cast v5, Lbf;

    .line 156
    .line 157
    iget v6, v5, Lbf;->c:I

    .line 158
    .line 159
    const/16 v7, 0x23

    .line 160
    .line 161
    if-eq v6, v7, :cond_1

    .line 162
    .line 163
    const/16 v7, 0x100

    .line 164
    .line 165
    if-eq v6, v7, :cond_1

    .line 166
    .line 167
    const/16 v7, 0x1005

    .line 168
    .line 169
    if-eq v6, v7, :cond_1

    .line 170
    .line 171
    move v1, v2

    .line 172
    :cond_1
    new-instance v2, Ljava/lang/StringBuilder;

    .line 173
    .line 174
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 178
    .line 179
    .line 180
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-static {v0, v1}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 185
    .line 186
    .line 187
    iget-object p0, p0, Ld62;->l:La24;

    .line 188
    .line 189
    invoke-virtual {p0, v5}, La24;->a(Ljava/lang/Object;)Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object p0

    .line 193
    check-cast p0, Landroid/graphics/Bitmap;

    .line 194
    .line 195
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    new-instance v1, Lpl0;

    .line 200
    .line 201
    const/16 v2, 0x1d

    .line 202
    .line 203
    invoke-direct {v1, v4, p0, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 204
    .line 205
    .line 206
    check-cast v0, Ly21;

    .line 207
    .line 208
    invoke-virtual {v0, v1}, Ly21;->execute(Ljava/lang/Runnable;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_3

    .line 209
    .line 210
    .line 211
    goto :goto_1

    .line 212
    :catch_3
    move-exception p0

    .line 213
    iget-object v0, v3, Lef;->b:Lcd1;

    .line 214
    .line 215
    invoke-interface {v0}, Lqd1;->close()V

    .line 216
    .line 217
    .line 218
    const-string v0, "ProcessingNode"

    .line 219
    .line 220
    const-string v1, "process postview input packet failed."

    .line 221
    .line 222
    invoke-static {v0, v1, p0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 223
    .line 224
    .line 225
    :goto_1
    return-void

    .line 226
    nop

    .line 227
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
