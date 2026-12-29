.class public final Lvr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lwf1;


# instance fields
.field public a:Lyt;

.field public final b:Las;

.field public final c:Ljava/lang/Object;

.field public d:Lwu;

.field public e:Ljava/util/Set;

.field public f:Ljava/util/List;

.field public final g:Ljava/util/ArrayList;

.field public h:B

.field public i:Z


# direct methods
.method public constructor <init>(Lyt;Las;)V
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
    iput-object p1, p0, Lvr;->a:Lyt;

    .line 8
    .line 9
    iput-object p2, p0, Lvr;->b:Las;

    .line 10
    .line 11
    new-instance p1, Ljava/lang/Object;

    .line 12
    .line 13
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lvr;->c:Ljava/lang/Object;

    .line 17
    .line 18
    sget-object p1, Lyk0;->W:Lyk0;

    .line 19
    .line 20
    iput-object p1, p0, Lvr;->e:Ljava/util/Set;

    .line 21
    .line 22
    sget-object p1, Lvk0;->W:Lvk0;

    .line 23
    .line 24
    iput-object p1, p0, Lvr;->f:Ljava/util/List;

    .line 25
    .line 26
    new-instance p1, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lvr;->g:Ljava/util/ArrayList;

    .line 32
    .line 33
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/List;)V
    .locals 8

    .line 1
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 9
    .line 10
    .line 11
    :try_start_0
    iget-object v2, p0, Lvr;->b:Las;

    .line 12
    .line 13
    invoke-virtual {v2}, Las;->c()Ljava/util/Set;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    if-nez v2, :cond_0

    .line 18
    .line 19
    sget-object v2, Lyk0;->W:Lyk0;

    .line 20
    .line 21
    :cond_0
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    :cond_1
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-eqz v3, :cond_6

    .line 30
    .line 31
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    check-cast v3, Ljava/util/Set;

    .line 36
    .line 37
    new-instance v4, Ljava/util/ArrayList;

    .line 38
    .line 39
    const/16 v5, 0xa

    .line 40
    .line 41
    invoke-static {v3, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 42
    .line 43
    .line 44
    move-result v5

    .line 45
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 46
    .line 47
    .line 48
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v5

    .line 52
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v6

    .line 56
    if-eqz v6, :cond_2

    .line 57
    .line 58
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    check-cast v6, Lws;

    .line 63
    .line 64
    iget-object v6, v6, Lws;->a:Ljava/lang/String;

    .line 65
    .line 66
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    goto :goto_1

    .line 70
    :cond_2
    invoke-static {v4}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 71
    .line 72
    .line 73
    move-result-object v4

    .line 74
    invoke-interface {p1, v4}, Ljava/util/List;->containsAll(Ljava/util/Collection;)Z

    .line 75
    .line 76
    .line 77
    move-result v5

    .line 78
    if-nez v5, :cond_3

    .line 79
    .line 80
    invoke-static {}, Lzi3;->j()Z

    .line 81
    .line 82
    .line 83
    move-result v3

    .line 84
    if-eqz v3, :cond_1

    .line 85
    .line 86
    const-string v3, "CXCP"

    .line 87
    .line 88
    new-instance v5, Ljava/lang/StringBuilder;

    .line 89
    .line 90
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 91
    .line 92
    .line 93
    const-string v6, "Failed to retrieve concurrent camera: "

    .line 94
    .line 95
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v4, " from "

    .line 102
    .line 103
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v4

    .line 113
    invoke-static {v3, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 114
    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_3
    invoke-static {v3}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 118
    .line 119
    .line 120
    move-result-object v4

    .line 121
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    const/4 v6, 0x2

    .line 126
    if-lt v5, v6, :cond_1

    .line 127
    .line 128
    const/4 v5, 0x0

    .line 129
    invoke-interface {v4, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v5

    .line 133
    check-cast v5, Lws;

    .line 134
    .line 135
    iget-object v5, v5, Lws;->a:Ljava/lang/String;

    .line 136
    .line 137
    const/4 v6, 0x1

    .line 138
    invoke-interface {v4, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v4

    .line 142
    check-cast v4, Lws;

    .line 143
    .line 144
    iget-object v4, v4, Lws;->a:Ljava/lang/String;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 145
    .line 146
    :try_start_1
    iget-object v6, p0, Lvr;->b:Las;

    .line 147
    .line 148
    invoke-static {v5, v6}, Lex3;->c(Ljava/lang/String;Las;)Z

    .line 149
    .line 150
    .line 151
    move-result v6

    .line 152
    if-eqz v6, :cond_1

    .line 153
    .line 154
    iget-object v6, p0, Lvr;->b:Las;

    .line 155
    .line 156
    invoke-static {v4, v6}, Lex3;->c(Ljava/lang/String;Las;)Z

    .line 157
    .line 158
    .line 159
    move-result v6

    .line 160
    if-eqz v6, :cond_1

    .line 161
    .line 162
    invoke-interface {v0, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    invoke-interface {v1, v5}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    move-result v6

    .line 169
    if-nez v6, :cond_4

    .line 170
    .line 171
    new-instance v6, Ljava/util/ArrayList;

    .line 172
    .line 173
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 174
    .line 175
    .line 176
    invoke-interface {v1, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    :cond_4
    invoke-virtual {v1, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v6

    .line 183
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    check-cast v6, Ljava/util/List;

    .line 187
    .line 188
    invoke-interface {v6, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    invoke-interface {v1, v4}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v6

    .line 195
    if-nez v6, :cond_5

    .line 196
    .line 197
    new-instance v6, Ljava/util/ArrayList;

    .line 198
    .line 199
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 200
    .line 201
    .line 202
    invoke-interface {v1, v4, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    :cond_5
    invoke-virtual {v1, v4}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v4

    .line 209
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 210
    .line 211
    .line 212
    check-cast v4, Ljava/util/List;

    .line 213
    .line 214
    invoke-interface {v4, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catch Lre1; {:try_start_1 .. :try_end_1} :catch_0
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 215
    .line 216
    .line 217
    goto/16 :goto_0

    .line 218
    .line 219
    :catch_0
    move-exception v4

    .line 220
    :try_start_2
    invoke-static {}, Lzi3;->j()Z

    .line 221
    .line 222
    .line 223
    move-result v5

    .line 224
    if-eqz v5, :cond_1

    .line 225
    .line 226
    const-string v5, "CXCP"

    .line 227
    .line 228
    invoke-virtual {v4}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 229
    .line 230
    .line 231
    move-result-object v4

    .line 232
    new-instance v6, Ljava/lang/StringBuilder;

    .line 233
    .line 234
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 235
    .line 236
    .line 237
    const-string v7, "Skipping incompatible concurrent pair: "

    .line 238
    .line 239
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 240
    .line 241
    .line 242
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 243
    .line 244
    .line 245
    const-string v3, " due to "

    .line 246
    .line 247
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 248
    .line 249
    .line 250
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v3

    .line 257
    invoke-static {v5, v3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 258
    .line 259
    .line 260
    goto/16 :goto_0

    .line 261
    .line 262
    :cond_6
    iget-object p1, p0, Lvr;->c:Ljava/lang/Object;

    .line 263
    .line 264
    monitor-enter p1

    .line 265
    :try_start_3
    iput-object v0, p0, Lvr;->e:Ljava/util/Set;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 266
    .line 267
    monitor-exit p1

    .line 268
    return-void

    .line 269
    :catchall_0
    move-exception p0

    .line 270
    monitor-exit p1

    .line 271
    throw p0

    .line 272
    :catch_1
    move-exception p0

    .line 273
    new-instance p1, Ldw;

    .line 274
    .line 275
    const-string v0, "Failed to retrieve concurrent camera id info for camera-pipe."

    .line 276
    .line 277
    invoke-direct {p1, v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 278
    .line 279
    .line 280
    throw p1
.end method

.method public final b()Ljava/util/List;
    .locals 9

    .line 1
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lvr;->e:Ljava/util/Set;

    .line 5
    .line 6
    new-instance v1, Ljava/util/ArrayList;

    .line 7
    .line 8
    const/16 v2, 0xa

    .line 9
    .line 10
    invoke-static {p0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    invoke-direct {v1, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 15
    .line 16
    .line 17
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    if-eqz v3, :cond_1

    .line 26
    .line 27
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    check-cast v3, Ljava/util/Set;

    .line 32
    .line 33
    new-instance v4, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-static {v3, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 40
    .line 41
    .line 42
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    if-eqz v5, :cond_0

    .line 51
    .line 52
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    check-cast v5, Lws;

    .line 57
    .line 58
    iget-object v5, v5, Lws;->a:Ljava/lang/String;

    .line 59
    .line 60
    invoke-static {v5}, Ljx3;->a(Ljava/lang/String;)Lys;

    .line 61
    .line 62
    .line 63
    move-result-object v5

    .line 64
    filled-new-array {v5}, [Lys;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    sget-object v6, Lyu;->d:Lyu;

    .line 69
    .line 70
    new-instance v6, Ljava/util/LinkedHashSet;

    .line 71
    .line 72
    invoke-direct {v6}, Ljava/util/LinkedHashSet;-><init>()V

    .line 73
    .line 74
    .line 75
    new-instance v7, Lct;

    .line 76
    .line 77
    const/4 v8, 0x1

    .line 78
    invoke-direct {v7, v5, v8}, Lct;-><init>(Ljava/lang/Object;B)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {v6, v7}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    new-instance v5, Lyu;

    .line 85
    .line 86
    const/4 v7, 0x0

    .line 87
    invoke-direct {v5, v6, v7, v7}, Lyu;-><init>(Ljava/util/LinkedHashSet;Ljava/lang/String;Ljava/lang/Integer;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    goto :goto_1

    .line 94
    :cond_0
    invoke-static {v4}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 95
    .line 96
    .line 97
    move-result-object v3

    .line 98
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_1
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 103
    .line 104
    .line 105
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 106
    monitor-exit v0

    .line 107
    return-object p0

    .line 108
    :catchall_0
    move-exception p0

    .line 109
    monitor-exit v0

    .line 110
    throw p0
.end method

.method public final c(Lwu;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iput-object p1, p0, Lvr;->d:Lwu;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    monitor-exit v0

    .line 10
    iget-object p1, p0, Lvr;->b:Las;

    .line 11
    .line 12
    invoke-virtual {p1}, Las;->a()Ljava/util/ArrayList;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    new-instance v0, Ljava/util/ArrayList;

    .line 19
    .line 20
    const/16 v1, 0xa

    .line 21
    .line 22
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    const/4 v2, 0x0

    .line 34
    :goto_0
    if-ge v2, v1, :cond_1

    .line 35
    .line 36
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    add-int/lit8 v2, v2, 0x1

    .line 41
    .line 42
    check-cast v3, Lws;

    .line 43
    .line 44
    iget-object v3, v3, Lws;->a:Ljava/lang/String;

    .line 45
    .line 46
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    sget-object v0, Lvk0;->W:Lvk0;

    .line 51
    .line 52
    :cond_1
    invoke-virtual {p0, v0}, Lvr;->a(Ljava/util/List;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :catchall_0
    move-exception p0

    .line 57
    monitor-exit v0

    .line 58
    throw p0
.end method

.method public final d()V
    .locals 11

    .line 1
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lvr;->f:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-nez v1, :cond_17

    .line 11
    .line 12
    iget-object v1, p0, Lvr;->g:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-nez v1, :cond_17

    .line 19
    .line 20
    iget-object v1, p0, Lvr;->f:Ljava/util/List;

    .line 21
    .line 22
    new-instance v2, Ljava/util/ArrayList;

    .line 23
    .line 24
    const/16 v3, 0xa

    .line 25
    .line 26
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    invoke-direct {v2, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 31
    .line 32
    .line 33
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    const/4 v5, 0x0

    .line 42
    if-eqz v4, :cond_2

    .line 43
    .line 44
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    check-cast v4, Lzs;

    .line 49
    .line 50
    invoke-static {v4}, Lkx3;->a(Lzs;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    if-eqz v4, :cond_0

    .line 55
    .line 56
    new-instance v5, Lws;

    .line 57
    .line 58
    invoke-direct {v5, v4}, Lws;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    :cond_0
    if-eqz v5, :cond_1

    .line 62
    .line 63
    iget-object v4, v5, Lws;->a:Ljava/lang/String;

    .line 64
    .line 65
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_1
    const-string p0, "Required value was null."

    .line 70
    .line 71
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 72
    .line 73
    invoke-direct {v1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    throw v1

    .line 77
    :cond_2
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    iget-object v2, p0, Lvr;->g:Ljava/util/ArrayList;

    .line 82
    .line 83
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    if-eqz v1, :cond_17

    .line 92
    .line 93
    iget-object v1, p0, Lvr;->g:Ljava/util/ArrayList;

    .line 94
    .line 95
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 96
    .line 97
    .line 98
    iget-object v1, p0, Lvr;->f:Ljava/util/List;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 99
    .line 100
    monitor-exit v0

    .line 101
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 102
    .line 103
    monitor-enter v0

    .line 104
    :try_start_1
    iget-object v2, p0, Lvr;->d:Lwu;

    .line 105
    .line 106
    if-nez v2, :cond_4

    .line 107
    .line 108
    invoke-static {}, Lzi3;->g()Z

    .line 109
    .line 110
    .line 111
    move-result p0

    .line 112
    if-eqz p0, :cond_3

    .line 113
    .line 114
    const-string p0, "CXCP"

    .line 115
    .line 116
    const-string v1, "Coordinator has not been initialized with a CameraRepository."

    .line 117
    .line 118
    invoke-static {p0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 119
    .line 120
    .line 121
    :cond_3
    monitor-exit v0

    .line 122
    return-void

    .line 123
    :cond_4
    :try_start_2
    new-instance v4, Ljava/util/ArrayList;

    .line 124
    .line 125
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 126
    .line 127
    .line 128
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 129
    .line 130
    .line 131
    move-result-object v1

    .line 132
    :cond_5
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 133
    .line 134
    .line 135
    move-result v6

    .line 136
    if-eqz v6, :cond_7

    .line 137
    .line 138
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v6

    .line 142
    check-cast v6, Lzs;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 143
    .line 144
    :try_start_3
    invoke-static {v6}, Lkx3;->a(Lzs;)Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v6

    .line 148
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v2, v6}, Lwu;->b(Ljava/lang/String;)Lgt;

    .line 152
    .line 153
    .line 154
    move-result-object v6

    .line 155
    instance-of v7, v6, Ljt;

    .line 156
    .line 157
    if-eqz v7, :cond_6

    .line 158
    .line 159
    check-cast v6, Ljt;
    :try_end_3
    .catch Ljava/lang/IllegalArgumentException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 160
    .line 161
    goto :goto_2

    .line 162
    :catch_0
    :cond_6
    move-object v6, v5

    .line 163
    :goto_2
    if-eqz v6, :cond_5

    .line 164
    .line 165
    :try_start_4
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 166
    .line 167
    .line 168
    goto :goto_1

    .line 169
    :cond_7
    monitor-exit v0

    .line 170
    new-instance v0, Ljava/util/ArrayList;

    .line 171
    .line 172
    invoke-static {v4, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 173
    .line 174
    .line 175
    move-result v1

    .line 176
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 180
    .line 181
    .line 182
    move-result v1

    .line 183
    const/4 v2, 0x0

    .line 184
    move v6, v2

    .line 185
    :goto_3
    if-ge v6, v1, :cond_a

    .line 186
    .line 187
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v7

    .line 191
    add-int/lit8 v6, v6, 0x1

    .line 192
    .line 193
    check-cast v7, Ljt;

    .line 194
    .line 195
    iget-object v7, v7, Ljt;->W:Ls33;

    .line 196
    .line 197
    iget-object v8, v7, Ls33;->m:Ljava/lang/Object;

    .line 198
    .line 199
    monitor-enter v8

    .line 200
    :try_start_5
    iget-object v7, v7, Ls33;->r:Lm23;

    .line 201
    .line 202
    if-eqz v7, :cond_8

    .line 203
    .line 204
    iget-object v7, v7, Lm23;->d:Lkotlin/Lazy;

    .line 205
    .line 206
    invoke-interface {v7}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 207
    .line 208
    .line 209
    move-result-object v7

    .line 210
    check-cast v7, Lx11;

    .line 211
    .line 212
    iget-object v7, v7, Lx11;->a:Ljs;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 213
    .line 214
    goto :goto_4

    .line 215
    :cond_8
    move-object v7, v5

    .line 216
    :goto_4
    monitor-exit v8

    .line 217
    if-eqz v7, :cond_9

    .line 218
    .line 219
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 220
    .line 221
    .line 222
    goto :goto_3

    .line 223
    :cond_9
    const-string p0, "Every CameraInternal instance is expected to have a deferred CameraGraph config"

    .line 224
    .line 225
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    return-void

    .line 229
    :catchall_0
    move-exception p0

    .line 230
    monitor-exit v8

    .line 231
    throw p0

    .line 232
    :cond_a
    iget-object p0, p0, Lvr;->a:Lyt;

    .line 233
    .line 234
    if-eqz p0, :cond_16

    .line 235
    .line 236
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 237
    .line 238
    .line 239
    move-result v1

    .line 240
    const/4 v5, 0x2

    .line 241
    if-lt v1, v5, :cond_15

    .line 242
    .line 243
    invoke-static {v0}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 244
    .line 245
    .line 246
    move-result-object v1

    .line 247
    check-cast v1, Ljs;

    .line 248
    .line 249
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 250
    .line 251
    .line 252
    move-result v5

    .line 253
    if-nez v5, :cond_b

    .line 254
    .line 255
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 256
    .line 257
    .line 258
    move-result v5

    .line 259
    move v6, v2

    .line 260
    :goto_5
    if-ge v6, v5, :cond_b

    .line 261
    .line 262
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    move-result-object v7

    .line 266
    add-int/lit8 v6, v6, 0x1

    .line 267
    .line 268
    check-cast v7, Ljs;

    .line 269
    .line 270
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 274
    .line 275
    .line 276
    goto :goto_5

    .line 277
    :cond_b
    new-instance v1, Ljava/util/ArrayList;

    .line 278
    .line 279
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 280
    .line 281
    .line 282
    move-result v5

    .line 283
    invoke-direct {v1, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 284
    .line 285
    .line 286
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 287
    .line 288
    .line 289
    move-result v5

    .line 290
    move v6, v2

    .line 291
    :goto_6
    if-ge v6, v5, :cond_c

    .line 292
    .line 293
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    move-result-object v7

    .line 297
    add-int/lit8 v6, v6, 0x1

    .line 298
    .line 299
    check-cast v7, Ljs;

    .line 300
    .line 301
    iget-object v7, v7, Ljs;->a:Ljava/lang/String;

    .line 302
    .line 303
    new-instance v8, Lws;

    .line 304
    .line 305
    invoke-direct {v8, v7}, Lws;-><init>(Ljava/lang/String;)V

    .line 306
    .line 307
    .line 308
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 309
    .line 310
    .line 311
    goto :goto_6

    .line 312
    :cond_c
    invoke-static {v1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 313
    .line 314
    .line 315
    move-result-object v1

    .line 316
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 317
    .line 318
    .line 319
    move-result-object v1

    .line 320
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 321
    .line 322
    .line 323
    move-result v1

    .line 324
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 325
    .line 326
    .line 327
    move-result v5

    .line 328
    if-ne v1, v5, :cond_14

    .line 329
    .line 330
    iget-object v1, p0, Lyt;->c:Ljava/lang/Object;

    .line 331
    .line 332
    monitor-enter v1

    .line 333
    :try_start_6
    iget-boolean v5, p0, Lyt;->d:Z

    .line 334
    .line 335
    if-nez v5, :cond_13

    .line 336
    .line 337
    new-instance v5, Lxo1;

    .line 338
    .line 339
    invoke-direct {v5}, Lxo1;-><init>()V

    .line 340
    .line 341
    .line 342
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 343
    .line 344
    .line 345
    move-result v6

    .line 346
    move v7, v2

    .line 347
    :goto_7
    if-ge v7, v6, :cond_d

    .line 348
    .line 349
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 350
    .line 351
    .line 352
    move-result-object v8

    .line 353
    add-int/lit8 v7, v7, 0x1

    .line 354
    .line 355
    check-cast v8, Ljs;

    .line 356
    .line 357
    sget-object v9, Lps;->b:Lwb;

    .line 358
    .line 359
    invoke-static {}, Liw1;->x()Lps;

    .line 360
    .line 361
    .line 362
    move-result-object v9

    .line 363
    invoke-virtual {v5, v8, v9}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 364
    .line 365
    .line 366
    goto :goto_7

    .line 367
    :cond_d
    invoke-virtual {v5}, Lxo1;->c()Lxo1;

    .line 368
    .line 369
    .line 370
    move-result-object v5

    .line 371
    new-instance v6, Ljava/util/ArrayList;

    .line 372
    .line 373
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 374
    .line 375
    .line 376
    move-result v7

    .line 377
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 378
    .line 379
    .line 380
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 381
    .line 382
    .line 383
    move-result v7

    .line 384
    move v8, v2

    .line 385
    :goto_8
    if-ge v8, v7, :cond_e

    .line 386
    .line 387
    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 388
    .line 389
    .line 390
    move-result-object v9

    .line 391
    add-int/lit8 v8, v8, 0x1

    .line 392
    .line 393
    check-cast v9, Ljs;

    .line 394
    .line 395
    iget-object v9, v9, Ljs;->a:Ljava/lang/String;

    .line 396
    .line 397
    new-instance v10, Lws;

    .line 398
    .line 399
    invoke-direct {v10, v9}, Lws;-><init>(Ljava/lang/String;)V

    .line 400
    .line 401
    .line 402
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 403
    .line 404
    .line 405
    goto :goto_8

    .line 406
    :cond_e
    invoke-static {v6}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 407
    .line 408
    .line 409
    move-result-object v6

    .line 410
    new-instance v7, Lv40;

    .line 411
    .line 412
    invoke-virtual {v5}, Lxo1;->values()Ljava/util/Collection;

    .line 413
    .line 414
    .line 415
    move-result-object v8

    .line 416
    invoke-static {v8}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 417
    .line 418
    .line 419
    move-result-object v8

    .line 420
    invoke-direct {v7, v8, v6}, Lv40;-><init>(Ljava/util/Set;Ljava/util/Set;)V

    .line 421
    .line 422
    .line 423
    new-instance v6, Ljava/util/ArrayList;

    .line 424
    .line 425
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 426
    .line 427
    .line 428
    move-result v3

    .line 429
    invoke-direct {v6, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 430
    .line 431
    .line 432
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 433
    .line 434
    .line 435
    move-result v3

    .line 436
    move v8, v2

    .line 437
    :goto_9
    if-ge v8, v3, :cond_10

    .line 438
    .line 439
    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 440
    .line 441
    .line 442
    move-result-object v9

    .line 443
    add-int/lit8 v8, v8, 0x1

    .line 444
    .line 445
    check-cast v9, Ljs;

    .line 446
    .line 447
    iput-object v7, v9, Ljs;->p:Lv40;

    .line 448
    .line 449
    invoke-virtual {v5, v9}, Lxo1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 450
    .line 451
    .line 452
    move-result-object v10

    .line 453
    if-eqz v10, :cond_f

    .line 454
    .line 455
    check-cast v10, Lps;

    .line 456
    .line 457
    invoke-virtual {p0, v9, v10}, Lyt;->c(Ljs;Lps;)Lrs;

    .line 458
    .line 459
    .line 460
    move-result-object v9

    .line 461
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 462
    .line 463
    .line 464
    goto :goto_9

    .line 465
    :cond_f
    const-string p0, "Required value was null."

    .line 466
    .line 467
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 468
    .line 469
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 470
    .line 471
    .line 472
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 473
    :cond_10
    monitor-exit v1

    .line 474
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 475
    .line 476
    .line 477
    move-result p0

    .line 478
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 479
    .line 480
    .line 481
    move-result v0

    .line 482
    if-ne p0, v0, :cond_12

    .line 483
    .line 484
    invoke-static {v4, v6}, Lp20;->b0(Ljava/lang/Iterable;Ljava/util/List;)Ljava/util/ArrayList;

    .line 485
    .line 486
    .line 487
    move-result-object p0

    .line 488
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 489
    .line 490
    .line 491
    move-result v0

    .line 492
    :goto_a
    if-ge v2, v0, :cond_11

    .line 493
    .line 494
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 495
    .line 496
    .line 497
    move-result-object v1

    .line 498
    add-int/lit8 v2, v2, 0x1

    .line 499
    .line 500
    check-cast v1, Li12;

    .line 501
    .line 502
    iget-object v3, v1, Li12;->W:Ljava/lang/Object;

    .line 503
    .line 504
    check-cast v3, Ljt;

    .line 505
    .line 506
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 507
    .line 508
    check-cast v1, Lrs;

    .line 509
    .line 510
    invoke-virtual {v3, v1}, Ljt;->u(Lrs;)V

    .line 511
    .line 512
    .line 513
    goto :goto_a

    .line 514
    :cond_11
    return-void

    .line 515
    :cond_12
    const-string p0, "Check failed."

    .line 516
    .line 517
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 518
    .line 519
    .line 520
    return-void

    .line 521
    :cond_13
    :try_start_7
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 522
    .line 523
    const-string v0, "Check failed."

    .line 524
    .line 525
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 526
    .line 527
    .line 528
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 529
    :catchall_1
    move-exception p0

    .line 530
    monitor-exit v1

    .line 531
    throw p0

    .line 532
    :cond_14
    const-string p0, "Each CameraGraph.Config must have a distinct camera id!"

    .line 533
    .line 534
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 535
    .line 536
    .line 537
    return-void

    .line 538
    :cond_15
    const-string p0, "Cannot create ConcurrentGraphConfig without 2 or more CameraGraph.Config(s)"

    .line 539
    .line 540
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 541
    .line 542
    .line 543
    return-void

    .line 544
    :cond_16
    const-string p0, "Required value was null."

    .line 545
    .line 546
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 547
    .line 548
    .line 549
    return-void

    .line 550
    :catchall_2
    move-exception p0

    .line 551
    monitor-exit v0

    .line 552
    throw p0

    .line 553
    :cond_17
    monitor-exit v0

    .line 554
    return-void

    .line 555
    :catchall_3
    move-exception p0

    .line 556
    monitor-exit v0

    .line 557
    throw p0
.end method
