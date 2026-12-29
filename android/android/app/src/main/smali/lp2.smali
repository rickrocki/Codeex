.class public final Llp2;
.super Lag2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic d:B

.field public final synthetic e:Lwf2;


# direct methods
.method public constructor <init>(Lorg/asyncstorage/legacy_storage/StorageDb_Impl;)V
    .locals 2

    const/4 v0, 0x1

    iput-byte v0, p0, Llp2;->d:B

    iput-object p1, p0, Llp2;->e:Lwf2;

    .line 15
    const-string p1, "b956059a88e9dfb420dc5fb101fd3156"

    const-string v0, "e973d14c97f1c647a41b0aff5c0c1a26"

    const/4 v1, 0x2

    .line 16
    invoke-direct {p0, p1, v1, v0}, Lag2;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    return-void
.end method

.method public constructor <init>(Lorg/asyncstorage/shared_storage/database/StorageDatabase_Impl;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Llp2;->d:B

    .line 3
    .line 4
    iput-object p1, p0, Llp2;->e:Lwf2;

    .line 5
    .line 6
    const-string p1, "33b0559bdc8fe1befd1a1927fc3f3caa"

    .line 7
    .line 8
    const-string v0, "6dad392c01aa8704ceba3987828bb178"

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    invoke-direct {p0, p1, v1, v0}, Lag2;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a(Lrr2;)V
    .locals 1

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    const-string v0, "CREATE TABLE IF NOT EXISTS room_master_table (id INTEGER PRIMARY KEY,identity_hash TEXT)"

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    packed-switch p0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    const-string p0, "CREATE TABLE IF NOT EXISTS `Storage` (`key` TEXT NOT NULL, `value` TEXT, PRIMARY KEY(`key`))"

    .line 12
    .line 13
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-static {p1, v0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string p0, "INSERT OR REPLACE INTO room_master_table (id,identity_hash) VALUES(42, \'b956059a88e9dfb420dc5fb101fd3156\')"

    .line 20
    .line 21
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :pswitch_0
    const-string p0, "CREATE TABLE IF NOT EXISTS `entries` (`key` TEXT NOT NULL, `value` TEXT, PRIMARY KEY(`key`))"

    .line 26
    .line 27
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-static {p1, v0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    const-string p0, "INSERT OR REPLACE INTO room_master_table (id,identity_hash) VALUES(42, \'33b0559bdc8fe1befd1a1927fc3f3caa\')"

    .line 34
    .line 35
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final b(Lrr2;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    const-string p0, "DROP TABLE IF EXISTS `Storage`"

    .line 10
    .line 11
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :pswitch_0
    const-string p0, "DROP TABLE IF EXISTS `entries`"

    .line 16
    .line 17
    invoke-static {p1, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final c(Lrr2;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Lrr2;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Llp2;->d:B

    .line 2
    .line 3
    iget-object p0, p0, Llp2;->e:Lwf2;

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p0, Lorg/asyncstorage/legacy_storage/StorageDb_Impl;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lwf2;->i(Lrr2;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :pswitch_0
    check-cast p0, Lorg/asyncstorage/shared_storage/database/StorageDatabase_Impl;

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lwf2;->i(Lrr2;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final e(Lrr2;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final f(Lrr2;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    invoke-static {p1}, Laz3;->a(Lrr2;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :pswitch_0
    invoke-static {p1}, Laz3;->a(Lrr2;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final g(Lrr2;)Lzf2;
    .locals 14

    .line 1
    iget-byte p0, p0, Llp2;->d:B

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    const/4 v1, 0x1

    .line 5
    const-string v2, "\n Found:\n"

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const-string v4, "value"

    .line 9
    .line 10
    const-string v5, "key"

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    packed-switch p0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    new-instance p0, Ljava/util/LinkedHashMap;

    .line 19
    .line 20
    invoke-direct {p0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 21
    .line 22
    .line 23
    new-instance v6, Liu2;

    .line 24
    .line 25
    const/4 v9, 0x0

    .line 26
    const/4 v11, 0x1

    .line 27
    const-string v7, "key"

    .line 28
    .line 29
    const-string v8, "TEXT"

    .line 30
    .line 31
    const/4 v10, 0x1

    .line 32
    const/4 v12, 0x1

    .line 33
    invoke-direct/range {v6 .. v12}, Liu2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IIZ)V

    .line 34
    .line 35
    .line 36
    invoke-interface {p0, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    new-instance v7, Liu2;

    .line 40
    .line 41
    const/4 v10, 0x0

    .line 42
    const-string v8, "value"

    .line 43
    .line 44
    const-string v9, "TEXT"

    .line 45
    .line 46
    const/4 v11, 0x0

    .line 47
    const/4 v13, 0x0

    .line 48
    invoke-direct/range {v7 .. v13}, Liu2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IIZ)V

    .line 49
    .line 50
    .line 51
    invoke-interface {p0, v4, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    new-instance v4, Ljava/util/LinkedHashSet;

    .line 55
    .line 56
    invoke-direct {v4}, Ljava/util/LinkedHashSet;-><init>()V

    .line 57
    .line 58
    .line 59
    new-instance v5, Ljava/util/LinkedHashSet;

    .line 60
    .line 61
    invoke-direct {v5}, Ljava/util/LinkedHashSet;-><init>()V

    .line 62
    .line 63
    .line 64
    new-instance v6, Llu2;

    .line 65
    .line 66
    const-string v7, "Storage"

    .line 67
    .line 68
    invoke-direct {v6, v7, p0, v4, v5}, Llu2;-><init>(Ljava/lang/String;Ljava/util/Map;Ljava/util/AbstractSet;Ljava/util/AbstractSet;)V

    .line 69
    .line 70
    .line 71
    invoke-static {p1, v7}, Ldy3;->b(Lrr2;Ljava/lang/String;)Llu2;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {v6, p0}, Llu2;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    if-nez p1, :cond_0

    .line 80
    .line 81
    new-instance p1, Lzf2;

    .line 82
    .line 83
    new-instance v0, Ljava/lang/StringBuilder;

    .line 84
    .line 85
    const-string v1, "Storage(org.asyncstorage.legacy_storage.Entry).\n Expected:\n"

    .line 86
    .line 87
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    invoke-direct {p1, v3, p0}, Lzf2;-><init>(ZLjava/lang/String;)V

    .line 104
    .line 105
    .line 106
    goto :goto_0

    .line 107
    :cond_0
    new-instance p1, Lzf2;

    .line 108
    .line 109
    invoke-direct {p1, v1, v0}, Lzf2;-><init>(ZLjava/lang/String;)V

    .line 110
    .line 111
    .line 112
    :goto_0
    return-object p1

    .line 113
    :pswitch_0
    new-instance p0, Ljava/util/LinkedHashMap;

    .line 114
    .line 115
    invoke-direct {p0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 116
    .line 117
    .line 118
    new-instance v6, Liu2;

    .line 119
    .line 120
    const/4 v9, 0x0

    .line 121
    const/4 v11, 0x1

    .line 122
    const-string v7, "key"

    .line 123
    .line 124
    const-string v8, "TEXT"

    .line 125
    .line 126
    const/4 v10, 0x1

    .line 127
    const/4 v12, 0x1

    .line 128
    invoke-direct/range {v6 .. v12}, Liu2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IIZ)V

    .line 129
    .line 130
    .line 131
    invoke-interface {p0, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    new-instance v7, Liu2;

    .line 135
    .line 136
    const/4 v10, 0x0

    .line 137
    const-string v8, "value"

    .line 138
    .line 139
    const-string v9, "TEXT"

    .line 140
    .line 141
    const/4 v11, 0x0

    .line 142
    const/4 v13, 0x0

    .line 143
    invoke-direct/range {v7 .. v13}, Liu2;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IIZ)V

    .line 144
    .line 145
    .line 146
    invoke-interface {p0, v4, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    new-instance v4, Ljava/util/LinkedHashSet;

    .line 150
    .line 151
    invoke-direct {v4}, Ljava/util/LinkedHashSet;-><init>()V

    .line 152
    .line 153
    .line 154
    new-instance v5, Ljava/util/LinkedHashSet;

    .line 155
    .line 156
    invoke-direct {v5}, Ljava/util/LinkedHashSet;-><init>()V

    .line 157
    .line 158
    .line 159
    new-instance v6, Llu2;

    .line 160
    .line 161
    const-string v7, "entries"

    .line 162
    .line 163
    invoke-direct {v6, v7, p0, v4, v5}, Llu2;-><init>(Ljava/lang/String;Ljava/util/Map;Ljava/util/AbstractSet;Ljava/util/AbstractSet;)V

    .line 164
    .line 165
    .line 166
    invoke-static {p1, v7}, Ldy3;->b(Lrr2;Ljava/lang/String;)Llu2;

    .line 167
    .line 168
    .line 169
    move-result-object p0

    .line 170
    invoke-virtual {v6, p0}, Llu2;->equals(Ljava/lang/Object;)Z

    .line 171
    .line 172
    .line 173
    move-result p1

    .line 174
    if-nez p1, :cond_1

    .line 175
    .line 176
    new-instance p1, Lzf2;

    .line 177
    .line 178
    new-instance v0, Ljava/lang/StringBuilder;

    .line 179
    .line 180
    const-string v1, "entries(org.asyncstorage.shared_storage.database.StorageEntry).\n Expected:\n"

    .line 181
    .line 182
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 186
    .line 187
    .line 188
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object p0

    .line 198
    invoke-direct {p1, v3, p0}, Lzf2;-><init>(ZLjava/lang/String;)V

    .line 199
    .line 200
    .line 201
    goto :goto_1

    .line 202
    :cond_1
    new-instance p1, Lzf2;

    .line 203
    .line 204
    invoke-direct {p1, v1, v0}, Lzf2;-><init>(ZLjava/lang/String;)V

    .line 205
    .line 206
    .line 207
    :goto_1
    return-object p1

    .line 208
    nop

    .line 209
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
