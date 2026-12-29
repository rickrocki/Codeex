.class public final Lfx;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/LinkedHashMap;

.field public final b:Ljava/util/TreeMap;

.field public final c:Ldg;

.field public final d:Ldg;


# direct methods
.method public constructor <init>(Lej0;I)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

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
    iput-object v1, v0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    new-instance v1, Ljava/util/TreeMap;

    .line 14
    .line 15
    new-instance v2, Lo30;

    .line 16
    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-direct {v2, v3}, Lo30;-><init>(Z)V

    .line 19
    .line 20
    .line 21
    invoke-direct {v1, v2}, Ljava/util/TreeMap;-><init>(Ljava/util/Comparator;)V

    .line 22
    .line 23
    .line 24
    iput-object v1, v0, Lfx;->b:Ljava/util/TreeMap;

    .line 25
    .line 26
    invoke-static {}, Lgf;->b()Ljava/util/ArrayList;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    move v4, v3

    .line 35
    :cond_0
    :goto_0
    const/4 v5, 0x0

    .line 36
    const-string v6, "CapabilitiesByQuality"

    .line 37
    .line 38
    if-ge v4, v2, :cond_4

    .line 39
    .line 40
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v7

    .line 44
    add-int/lit8 v4, v4, 0x1

    .line 45
    .line 46
    check-cast v7, Lgf;

    .line 47
    .line 48
    instance-of v8, v7, Lgf;

    .line 49
    .line 50
    const-string v9, "Currently only support ConstantQuality"

    .line 51
    .line 52
    invoke-static {v9, v8}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 53
    .line 54
    .line 55
    move/from16 v8, p2

    .line 56
    .line 57
    invoke-virtual {v7, v8}, Lgf;->a(I)I

    .line 58
    .line 59
    .line 60
    move-result v9

    .line 61
    move-object/from16 v10, p1

    .line 62
    .line 63
    invoke-virtual {v10, v9}, Lej0;->c(I)Lfm0;

    .line 64
    .line 65
    .line 66
    move-result-object v9

    .line 67
    if-eqz v9, :cond_0

    .line 68
    .line 69
    new-instance v11, Ljava/lang/StringBuilder;

    .line 70
    .line 71
    const-string v12, "profiles = "

    .line 72
    .line 73
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v11, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v11

    .line 83
    invoke-static {v6, v11}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-interface {v9}, Lfm0;->d()Ljava/util/List;

    .line 87
    .line 88
    .line 89
    move-result-object v11

    .line 90
    invoke-interface {v11}, Ljava/util/List;->isEmpty()Z

    .line 91
    .line 92
    .line 93
    move-result v11

    .line 94
    if-nez v11, :cond_2

    .line 95
    .line 96
    invoke-interface {v9}, Lfm0;->a()I

    .line 97
    .line 98
    .line 99
    move-result v13

    .line 100
    invoke-interface {v9}, Lfm0;->b()I

    .line 101
    .line 102
    .line 103
    move-result v14

    .line 104
    invoke-interface {v9}, Lfm0;->c()Ljava/util/List;

    .line 105
    .line 106
    .line 107
    move-result-object v11

    .line 108
    invoke-interface {v9}, Lfm0;->d()Ljava/util/List;

    .line 109
    .line 110
    .line 111
    move-result-object v9

    .line 112
    invoke-interface {v9}, Ljava/util/List;->isEmpty()Z

    .line 113
    .line 114
    .line 115
    move-result v12

    .line 116
    xor-int/lit8 v12, v12, 0x1

    .line 117
    .line 118
    const-string v15, "Should contain at least one VideoProfile."

    .line 119
    .line 120
    invoke-static {v15, v12}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 121
    .line 122
    .line 123
    invoke-interface {v9, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v12

    .line 127
    move-object/from16 v18, v12

    .line 128
    .line 129
    check-cast v18, Lje;

    .line 130
    .line 131
    invoke-interface {v11}, Ljava/util/List;->isEmpty()Z

    .line 132
    .line 133
    .line 134
    move-result v12

    .line 135
    if-nez v12, :cond_1

    .line 136
    .line 137
    invoke-interface {v11, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v5

    .line 141
    check-cast v5, Lhe;

    .line 142
    .line 143
    :cond_1
    move-object/from16 v17, v5

    .line 144
    .line 145
    new-instance v12, Ldg;

    .line 146
    .line 147
    new-instance v5, Ljava/util/ArrayList;

    .line 148
    .line 149
    invoke-direct {v5, v11}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 150
    .line 151
    .line 152
    invoke-static {v5}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 153
    .line 154
    .line 155
    move-result-object v15

    .line 156
    new-instance v5, Ljava/util/ArrayList;

    .line 157
    .line 158
    invoke-direct {v5, v9}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 159
    .line 160
    .line 161
    invoke-static {v5}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 162
    .line 163
    .line 164
    move-result-object v16

    .line 165
    invoke-direct/range {v12 .. v18}, Ldg;-><init>(IILjava/util/List;Ljava/util/List;Lhe;Lje;)V

    .line 166
    .line 167
    .line 168
    move-object v5, v12

    .line 169
    :cond_2
    if-nez v5, :cond_3

    .line 170
    .line 171
    new-instance v5, Ljava/lang/StringBuilder;

    .line 172
    .line 173
    const-string v9, "EncoderProfiles of quality "

    .line 174
    .line 175
    invoke-direct {v5, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 176
    .line 177
    .line 178
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    const-string v7, " has no video validated profiles."

    .line 182
    .line 183
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v5

    .line 190
    invoke-static {v6, v5}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 191
    .line 192
    .line 193
    goto/16 :goto_0

    .line 194
    .line 195
    :cond_3
    iget-object v6, v5, Ldg;->f:Lje;

    .line 196
    .line 197
    iget-object v9, v0, Lfx;->b:Ljava/util/TreeMap;

    .line 198
    .line 199
    invoke-virtual {v6}, Lje;->a()Landroid/util/Size;

    .line 200
    .line 201
    .line 202
    move-result-object v6

    .line 203
    invoke-virtual {v9, v6, v7}, Ljava/util/TreeMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    iget-object v6, v0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 207
    .line 208
    invoke-interface {v6, v7, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    goto/16 :goto_0

    .line 212
    .line 213
    :cond_4
    iget-object v1, v0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 214
    .line 215
    invoke-interface {v1}, Ljava/util/Map;->isEmpty()Z

    .line 216
    .line 217
    .line 218
    move-result v1

    .line 219
    if-eqz v1, :cond_5

    .line 220
    .line 221
    const-string v1, "No supported EncoderProfiles"

    .line 222
    .line 223
    invoke-static {v6, v1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    iput-object v5, v0, Lfx;->d:Ldg;

    .line 227
    .line 228
    iput-object v5, v0, Lfx;->c:Ldg;

    .line 229
    .line 230
    return-void

    .line 231
    :cond_5
    new-instance v1, Ljava/util/ArrayDeque;

    .line 232
    .line 233
    iget-object v2, v0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 234
    .line 235
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 236
    .line 237
    .line 238
    move-result-object v2

    .line 239
    invoke-direct {v1, v2}, Ljava/util/ArrayDeque;-><init>(Ljava/util/Collection;)V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->peekFirst()Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    move-result-object v2

    .line 246
    check-cast v2, Ldg;

    .line 247
    .line 248
    iput-object v2, v0, Lfx;->c:Ldg;

    .line 249
    .line 250
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->peekLast()Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object v1

    .line 254
    check-cast v1, Ldg;

    .line 255
    .line 256
    iput-object v1, v0, Lfx;->d:Ldg;

    .line 257
    .line 258
    return-void
.end method


# virtual methods
.method public final a(Landroid/util/Size;)Ldg;
    .locals 4

    .line 1
    sget-object v0, Ldn2;->a:Landroid/util/Size;

    .line 2
    .line 3
    iget-object v0, p0, Lfx;->b:Ljava/util/TreeMap;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Ljava/util/TreeMap;->ceilingEntry(Ljava/lang/Object;)Ljava/util/Map$Entry;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    invoke-virtual {v0, p1}, Ljava/util/TreeMap;->floorEntry(Ljava/lang/Object;)Ljava/util/Map$Entry;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move-object v0, v2

    .line 29
    :goto_0
    check-cast v0, Lgf;

    .line 30
    .line 31
    if-nez v0, :cond_2

    .line 32
    .line 33
    sget-object v0, Lgf;->l:Lgf;

    .line 34
    .line 35
    :cond_2
    new-instance v1, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v3, "Using supported quality of "

    .line 38
    .line 39
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v3, " for size "

    .line 46
    .line 47
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    const-string v1, "CapabilitiesByQuality"

    .line 58
    .line 59
    invoke-static {v1, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    sget-object p1, Lgf;->l:Lgf;

    .line 63
    .line 64
    if-eq v0, p1, :cond_4

    .line 65
    .line 66
    invoke-virtual {p0, v0}, Lfx;->b(Lgf;)Ldg;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    if-eqz p0, :cond_3

    .line 71
    .line 72
    return-object p0

    .line 73
    :cond_3
    const-string p0, "Camera advertised available quality but did not produce EncoderProfiles for advertised quality."

    .line 74
    .line 75
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    :cond_4
    return-object v2
.end method

.method public final b(Lgf;)Ldg;
    .locals 3

    .line 1
    sget-object v0, Lgf;->n:Ljava/util/Set;

    .line 2
    .line 3
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    new-instance v1, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v2, "Unknown quality: "

    .line 10
    .line 11
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 22
    .line 23
    .line 24
    sget-object v0, Lgf;->k:Lgf;

    .line 25
    .line 26
    if-ne p1, v0, :cond_0

    .line 27
    .line 28
    iget-object p0, p0, Lfx;->c:Ldg;

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_0
    sget-object v0, Lgf;->j:Lgf;

    .line 32
    .line 33
    if-ne p1, v0, :cond_1

    .line 34
    .line 35
    iget-object p0, p0, Lfx;->d:Ldg;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_1
    iget-object p0, p0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 39
    .line 40
    invoke-virtual {p0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    check-cast p0, Ldg;

    .line 45
    .line 46
    return-object p0
.end method
