.class public final synthetic Lrp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/function/Function;


# instance fields
.field public final synthetic a:Ljava/lang/String;

.field public final synthetic b:Landroid/content/Context;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lrp2;->a:Ljava/lang/String;

    .line 5
    .line 6
    iput-object p2, p0, Lrp2;->b:Landroid/content/Context;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p1, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    iget-object v0, p0, Lrp2;->a:Ljava/lang/String;

    .line 7
    .line 8
    invoke-virtual {p1, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    if-nez v1, :cond_4

    .line 13
    .line 14
    iget-object p0, p0, Lrp2;->b:Landroid/content/Context;

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    new-instance v1, Lqa0;

    .line 20
    .line 21
    const-string v2, "temp"

    .line 22
    .line 23
    invoke-virtual {p0, v2}, Landroid/content/Context;->getDatabasePath(Ljava/lang/String;)Ljava/io/File;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-virtual {v2}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    const-string v3, "/"

    .line 42
    .line 43
    invoke-static {v2, v3}, Lrq2;->F(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-direct {v1, v0, v2}, Lqa0;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    sget-object v2, Lhg0;->a:Lec0;

    .line 51
    .line 52
    sget-object v2, Lac0;->Y:Lac0;

    .line 53
    .line 54
    const-string v4, "-writer"

    .line 55
    .line 56
    invoke-virtual {v0, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v4

    .line 60
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    sget-object v2, Lr13;->Y:Lr13;

    .line 64
    .line 65
    const/4 v5, 0x1

    .line 66
    invoke-virtual {v2, v5, v4}, Lr13;->T(ILjava/lang/String;)Li70;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    const/4 v4, 0x2

    .line 71
    :try_start_0
    invoke-static {}, Landroid/content/res/Resources;->getSystem()Landroid/content/res/Resources;

    .line 72
    .line 73
    .line 74
    move-result-object v5

    .line 75
    const-string v6, "db_connection_pool_size"

    .line 76
    .line 77
    const-string v7, "integer"

    .line 78
    .line 79
    const-string v8, "android"

    .line 80
    .line 81
    invoke-virtual {v5, v6, v7, v8}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    .line 82
    .line 83
    .line 84
    move-result v6

    .line 85
    if-eqz v6, :cond_0

    .line 86
    .line 87
    invoke-virtual {v5, v6}, Landroid/content/res/Resources;->getInteger(I)I

    .line 88
    .line 89
    .line 90
    move-result v5

    .line 91
    invoke-static {v4, v5}, Ljava/lang/Math;->max(II)I

    .line 92
    .line 93
    .line 94
    move-result v4
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 95
    :catch_0
    :cond_0
    const-string v5, "-reader"

    .line 96
    .line 97
    invoke-virtual {v0, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    sget-object v6, Lr13;->Y:Lr13;

    .line 102
    .line 103
    invoke-virtual {v6, v4, v5}, Lr13;->T(ILjava/lang/String;)Li70;

    .line 104
    .line 105
    .line 106
    move-result-object v4

    .line 107
    new-instance v5, Ljava/lang/StringBuilder;

    .line 108
    .line 109
    new-instance v6, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    iget-object v7, v1, Lqa0;->b:Ljava/lang/String;

    .line 112
    .line 113
    invoke-static {v7, v3}, Lrq2;->F(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v7

    .line 117
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    const-string v7, "/async-storage/databases/"

    .line 121
    .line 122
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    iget-object v7, v1, Lqa0;->a:Ljava/lang/String;

    .line 126
    .line 127
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v6

    .line 134
    invoke-static {v6, v3}, Lrq2;->F(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object v3

    .line 138
    invoke-direct {v5, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    const/16 v3, 0x2f

    .line 142
    .line 143
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    iget-object v3, v1, Lqa0;->c:Ljava/lang/String;

    .line 147
    .line 148
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v3

    .line 155
    invoke-static {v3}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 156
    .line 157
    .line 158
    move-result v5

    .line 159
    const/4 v6, 0x0

    .line 160
    if-nez v5, :cond_3

    .line 161
    .line 162
    const-string v5, ":memory:"

    .line 163
    .line 164
    invoke-virtual {v3, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v5

    .line 168
    if-nez v5, :cond_2

    .line 169
    .line 170
    new-instance v5, Luf2;

    .line 171
    .line 172
    const-class v6, Lorg/asyncstorage/shared_storage/database/StorageDatabase;

    .line 173
    .line 174
    invoke-static {v6}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 175
    .line 176
    .line 177
    move-result-object v6

    .line 178
    invoke-direct {v5, v6, v3, p0}, Luf2;-><init>(Lh10;Ljava/lang/String;Landroid/content/Context;)V

    .line 179
    .line 180
    .line 181
    new-instance p0, Ljb0;

    .line 182
    .line 183
    const/16 v3, 0x8

    .line 184
    .line 185
    invoke-direct {p0, v3}, Ljb0;-><init>(B)V

    .line 186
    .line 187
    .line 188
    iput-object p0, v5, Luf2;->o:Ljb0;

    .line 189
    .line 190
    invoke-static {v4}, Ll04;->a(Li70;)Ljava/util/concurrent/Executor;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    iput-object p0, v5, Luf2;->g:Ljava/util/concurrent/Executor;

    .line 195
    .line 196
    invoke-static {v2}, Ll04;->a(Li70;)Ljava/util/concurrent/Executor;

    .line 197
    .line 198
    .line 199
    move-result-object p0

    .line 200
    iput-object p0, v5, Luf2;->h:Ljava/util/concurrent/Executor;

    .line 201
    .line 202
    sget-object p0, Lvf2;->Y:Lvf2;

    .line 203
    .line 204
    iput-object p0, v5, Luf2;->i:Lvf2;

    .line 205
    .line 206
    invoke-virtual {v5}, Luf2;->a()Lwf2;

    .line 207
    .line 208
    .line 209
    move-result-object p0

    .line 210
    check-cast p0, Lorg/asyncstorage/shared_storage/database/StorageDatabase;

    .line 211
    .line 212
    new-instance v2, Lrl2;

    .line 213
    .line 214
    invoke-direct {v2, p0, v1}, Lrl2;-><init>(Lorg/asyncstorage/shared_storage/database/StorageDatabase;Lqa0;)V

    .line 215
    .line 216
    .line 217
    invoke-virtual {p1, v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 218
    .line 219
    .line 220
    move-result-object p0

    .line 221
    if-nez p0, :cond_1

    .line 222
    .line 223
    move-object v1, v2

    .line 224
    goto :goto_0

    .line 225
    :cond_1
    move-object v1, p0

    .line 226
    goto :goto_0

    .line 227
    :cond_2
    const-string p0, "Cannot build a database with the special name \':memory:\'. If you are trying to create an in memory database, use Room.inMemoryDatabaseBuilder()."

    .line 228
    .line 229
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 230
    .line 231
    .line 232
    return-object v6

    .line 233
    :cond_3
    const-string p0, "Cannot build a database with empty name. If you are trying to create an in memory database, use Room.inMemoryDatabaseBuilder()."

    .line 234
    .line 235
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 236
    .line 237
    .line 238
    return-object v6

    .line 239
    :cond_4
    :goto_0
    check-cast v1, Lrl2;

    .line 240
    .line 241
    new-instance p0, La92;

    .line 242
    .line 243
    invoke-direct {p0, v1, v0}, La92;-><init>(Lrl2;Ljava/lang/String;)V

    .line 244
    .line 245
    .line 246
    return-object p0
.end method
