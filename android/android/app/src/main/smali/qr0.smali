.class public final Lqr0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lt10;


# instance fields
.field public final a:Ljava/io/File;

.field public final b:Lan2;

.field public final c:Lia;

.field public final d:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final e:Lju1;


# direct methods
.method public constructor <init>(Ljava/io/File;Lan2;Lia;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lqr0;->a:Ljava/io/File;

    .line 8
    .line 9
    iput-object p2, p0, Lqr0;->b:Lan2;

    .line 10
    .line 11
    iput-object p3, p0, Lqr0;->c:Lia;

    .line 12
    .line 13
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 14
    .line 15
    const/4 p2, 0x0

    .line 16
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lqr0;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 20
    .line 21
    new-instance p1, Lju1;

    .line 22
    .line 23
    invoke-direct {p1}, Lju1;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Lqr0;->e:Lju1;

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final a(Lx90;Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p2, Lor0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lor0;

    .line 7
    .line 8
    iget v1, v0, Lor0;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lor0;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lor0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lor0;-><init>(Lqr0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lor0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lor0;->a0:I

    .line 28
    .line 29
    iget-object v2, p0, Lqr0;->e:Lju1;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    const/4 v4, 0x0

    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v3, :cond_1

    .line 36
    .line 37
    iget-boolean p0, v0, Lor0;->W:Z

    .line 38
    .line 39
    iget-object p1, v0, Lor0;->X:Lmr0;

    .line 40
    .line 41
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :catchall_0
    move-exception p2

    .line 46
    goto :goto_3

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v4

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    iget-object p2, p0, Lqr0;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 57
    .line 58
    invoke-virtual {p2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 59
    .line 60
    .line 61
    move-result p2

    .line 62
    if-nez p2, :cond_7

    .line 63
    .line 64
    invoke-virtual {v2}, Lju1;->e()Z

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    :try_start_1
    new-instance v1, Lmr0;

    .line 69
    .line 70
    iget-object p0, p0, Lqr0;->a:Ljava/io/File;

    .line 71
    .line 72
    invoke-direct {v1, p0}, Lmr0;-><init>(Ljava/io/File;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_5

    .line 73
    .line 74
    .line 75
    :try_start_2
    invoke-static {p2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    iput-object v1, v0, Lor0;->X:Lmr0;

    .line 80
    .line 81
    iput-boolean p2, v0, Lor0;->W:Z

    .line 82
    .line 83
    iput v3, v0, Lor0;->a0:I

    .line 84
    .line 85
    invoke-virtual {p1, v1, p0, v0}, Lx90;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 89
    sget-object p1, Lq70;->W:Lq70;

    .line 90
    .line 91
    if-ne p0, p1, :cond_3

    .line 92
    .line 93
    return-object p1

    .line 94
    :cond_3
    move p1, p2

    .line 95
    move-object p2, p0

    .line 96
    move p0, p1

    .line 97
    move-object p1, v1

    .line 98
    :goto_1
    :try_start_3
    invoke-interface {p1}, Lt10;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 99
    .line 100
    .line 101
    move-object p1, v4

    .line 102
    goto :goto_2

    .line 103
    :catchall_1
    move-exception p1

    .line 104
    :goto_2
    if-nez p1, :cond_5

    .line 105
    .line 106
    if-eqz p0, :cond_4

    .line 107
    .line 108
    invoke-virtual {v2, v4}, Lju1;->b(Ljava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    :cond_4
    return-object p2

    .line 112
    :cond_5
    :try_start_4
    throw p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 113
    :catchall_2
    move-exception p0

    .line 114
    move p1, p2

    .line 115
    move-object p2, p0

    .line 116
    move p0, p1

    .line 117
    move-object p1, v1

    .line 118
    :goto_3
    :try_start_5
    invoke-interface {p1}, Lt10;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 119
    .line 120
    .line 121
    goto :goto_4

    .line 122
    :catchall_3
    move-exception p1

    .line 123
    :try_start_6
    invoke-static {p2, p1}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 124
    .line 125
    .line 126
    :goto_4
    throw p2
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 127
    :catchall_4
    move-exception p1

    .line 128
    move p2, p0

    .line 129
    goto :goto_5

    .line 130
    :catchall_5
    move-exception p1

    .line 131
    :goto_5
    if-eqz p2, :cond_6

    .line 132
    .line 133
    invoke-virtual {v2, v4}, Lju1;->b(Ljava/lang/Object;)V

    .line 134
    .line 135
    .line 136
    :cond_6
    throw p1

    .line 137
    :cond_7
    const-string p0, "StorageConnection has already been disposed."

    .line 138
    .line 139
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    return-object v4
.end method

.method public final b(Lla0;Ls60;)Ljava/lang/Object;
    .locals 8

    .line 1
    const-string v0, "Unable to rename "

    .line 2
    .line 3
    instance-of v1, p2, Lpr0;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, p2

    .line 8
    check-cast v1, Lpr0;

    .line 9
    .line 10
    iget v2, v1, Lpr0;->b0:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Lpr0;->b0:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Lpr0;

    .line 23
    .line 24
    invoke-direct {v1, p0, p2}, Lpr0;-><init>(Lqr0;Ls60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p2, v1, Lpr0;->Z:Ljava/lang/Object;

    .line 28
    .line 29
    iget v2, v1, Lpr0;->b0:I

    .line 30
    .line 31
    const/4 v3, 0x2

    .line 32
    const/4 v4, 0x1

    .line 33
    iget-object v5, p0, Lqr0;->a:Ljava/io/File;

    .line 34
    .line 35
    const/4 v6, 0x0

    .line 36
    sget-object v7, Lq70;->W:Lq70;

    .line 37
    .line 38
    if-eqz v2, :cond_3

    .line 39
    .line 40
    if-eq v2, v4, :cond_2

    .line 41
    .line 42
    if-ne v2, v3, :cond_1

    .line 43
    .line 44
    iget-object p0, v1, Lpr0;->Y:Lfs0;

    .line 45
    .line 46
    iget-object p1, v1, Lpr0;->X:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast p1, Ljava/io/File;

    .line 49
    .line 50
    iget-object v1, v1, Lpr0;->W:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v1, Lhu1;

    .line 53
    .line 54
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 55
    .line 56
    .line 57
    goto/16 :goto_2

    .line 58
    .line 59
    :catchall_0
    move-exception p2

    .line 60
    goto/16 :goto_6

    .line 61
    .line 62
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 63
    .line 64
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-object v6

    .line 68
    :cond_2
    iget-object p0, v1, Lpr0;->X:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast p0, Lhu1;

    .line 71
    .line 72
    iget-object p1, v1, Lpr0;->W:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast p1, Lkotlin/jvm/functions/Function2;

    .line 75
    .line 76
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    iget-object p2, p0, Lqr0;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 84
    .line 85
    invoke-virtual {p2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 86
    .line 87
    .line 88
    move-result p2

    .line 89
    if-nez p2, :cond_b

    .line 90
    .line 91
    invoke-virtual {v5}, Ljava/io/File;->getCanonicalFile()Ljava/io/File;

    .line 92
    .line 93
    .line 94
    move-result-object p2

    .line 95
    invoke-virtual {p2}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 96
    .line 97
    .line 98
    move-result-object p2

    .line 99
    if-eqz p2, :cond_4

    .line 100
    .line 101
    invoke-virtual {p2}, Ljava/io/File;->mkdirs()Z

    .line 102
    .line 103
    .line 104
    invoke-virtual {p2}, Ljava/io/File;->isDirectory()Z

    .line 105
    .line 106
    .line 107
    move-result p2

    .line 108
    if-nez p2, :cond_4

    .line 109
    .line 110
    const-string p0, "Unable to create parent directories of "

    .line 111
    .line 112
    invoke-static {v5, p0}, Lyt2;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return-object v6

    .line 116
    :cond_4
    iput-object p1, v1, Lpr0;->W:Ljava/lang/Object;

    .line 117
    .line 118
    iget-object p0, p0, Lqr0;->e:Lju1;

    .line 119
    .line 120
    iput-object p0, v1, Lpr0;->X:Ljava/lang/Object;

    .line 121
    .line 122
    iput v4, v1, Lpr0;->b0:I

    .line 123
    .line 124
    invoke-virtual {p0, v1}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object p2

    .line 128
    if-eq p2, v7, :cond_5

    .line 129
    .line 130
    :goto_1
    :try_start_1
    new-instance p2, Ljava/io/File;

    .line 131
    .line 132
    new-instance v2, Ljava/lang/StringBuilder;

    .line 133
    .line 134
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 135
    .line 136
    .line 137
    invoke-virtual {v5}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v4

    .line 141
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    const-string v4, ".tmp"

    .line 145
    .line 146
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 147
    .line 148
    .line 149
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v2

    .line 153
    invoke-direct {p2, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_5

    .line 154
    .line 155
    .line 156
    :try_start_2
    new-instance v2, Lfs0;

    .line 157
    .line 158
    invoke-direct {v2, p2}, Lmr0;-><init>(Ljava/io/File;)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 159
    .line 160
    .line 161
    :try_start_3
    iput-object p0, v1, Lpr0;->W:Ljava/lang/Object;

    .line 162
    .line 163
    iput-object p2, v1, Lpr0;->X:Ljava/lang/Object;

    .line 164
    .line 165
    iput-object v2, v1, Lpr0;->Y:Lfs0;

    .line 166
    .line 167
    iput v3, v1, Lpr0;->b0:I

    .line 168
    .line 169
    invoke-interface {p1, v2, v1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 173
    if-ne p1, v7, :cond_6

    .line 174
    .line 175
    :cond_5
    return-object v7

    .line 176
    :cond_6
    move-object v1, p0

    .line 177
    move-object p1, p2

    .line 178
    move-object p0, v2

    .line 179
    :goto_2
    :try_start_4
    invoke-interface {p0}, Lt10;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 180
    .line 181
    .line 182
    move-object p0, v6

    .line 183
    goto :goto_3

    .line 184
    :catchall_1
    move-exception p0

    .line 185
    :goto_3
    if-nez p0, :cond_9

    .line 186
    .line 187
    :try_start_5
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    .line 188
    .line 189
    .line 190
    move-result p0

    .line 191
    if-eqz p0, :cond_8

    .line 192
    .line 193
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 194
    .line 195
    const/16 p2, 0x1a

    .line 196
    .line 197
    if-lt p0, p2, :cond_7

    .line 198
    .line 199
    invoke-static {p1, v5}, Lx6;->c(Ljava/io/File;Ljava/io/File;)Z

    .line 200
    .line 201
    .line 202
    move-result p0

    .line 203
    goto :goto_4

    .line 204
    :cond_7
    invoke-virtual {p1, v5}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    .line 205
    .line 206
    .line 207
    move-result p0

    .line 208
    :goto_4
    if-nez p0, :cond_8

    .line 209
    .line 210
    new-instance p0, Ljava/io/IOException;

    .line 211
    .line 212
    new-instance p2, Ljava/lang/StringBuilder;

    .line 213
    .line 214
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 215
    .line 216
    .line 217
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    const-string v0, " to "

    .line 221
    .line 222
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 223
    .line 224
    .line 225
    invoke-virtual {p2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 226
    .line 227
    .line 228
    const-string v0, ". This likely means that there are multiple instances of DataStore for this file. Ensure that you are only creating a single instance of datastore for this file."

    .line 229
    .line 230
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 231
    .line 232
    .line 233
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 234
    .line 235
    .line 236
    move-result-object p2

    .line 237
    invoke-direct {p0, p2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    throw p0
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_4

    .line 241
    :goto_5
    move-object p2, p1

    .line 242
    goto :goto_8

    .line 243
    :cond_8
    invoke-interface {v1, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 244
    .line 245
    .line 246
    sget-object p0, Ln13;->a:Ln13;

    .line 247
    .line 248
    return-object p0

    .line 249
    :cond_9
    :try_start_6
    throw p0
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 250
    :catchall_2
    move-exception p1

    .line 251
    move-object v1, p2

    .line 252
    move-object p2, p1

    .line 253
    move-object p1, v1

    .line 254
    move-object v1, p0

    .line 255
    move-object p0, v2

    .line 256
    :goto_6
    :try_start_7
    invoke-interface {p0}, Lt10;->close()V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 257
    .line 258
    .line 259
    goto :goto_7

    .line 260
    :catchall_3
    move-exception p0

    .line 261
    :try_start_8
    invoke-static {p2, p0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 262
    .line 263
    .line 264
    :goto_7
    throw p2
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_0
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 265
    :catch_0
    move-exception p0

    .line 266
    goto :goto_5

    .line 267
    :catch_1
    move-exception p1

    .line 268
    move-object v1, p0

    .line 269
    move-object p0, p1

    .line 270
    :goto_8
    :try_start_9
    invoke-virtual {p2}, Ljava/io/File;->exists()Z

    .line 271
    .line 272
    .line 273
    move-result p1

    .line 274
    if-eqz p1, :cond_a

    .line 275
    .line 276
    invoke-virtual {p2}, Ljava/io/File;->delete()Z

    .line 277
    .line 278
    .line 279
    :cond_a
    throw p0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_4

    .line 280
    :catchall_4
    move-exception p0

    .line 281
    goto :goto_9

    .line 282
    :catchall_5
    move-exception p1

    .line 283
    move-object v1, p0

    .line 284
    move-object p0, p1

    .line 285
    :goto_9
    invoke-interface {v1, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 286
    .line 287
    .line 288
    throw p0

    .line 289
    :cond_b
    const-string p0, "StorageConnection has already been disposed."

    .line 290
    .line 291
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    return-object v6
.end method

.method public final close()V
    .locals 2

    .line 1
    iget-object v0, p0, Lqr0;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lqr0;->c:Lia;

    .line 8
    .line 9
    invoke-virtual {p0}, Lia;->invoke()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    return-void
.end method
