.class public abstract Lnj3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Leb0;
.implements Lq40;


# direct methods
.method public static D(Ldg;Lzi0;ILjava/lang/String;Ljava/lang/String;)Lpp1;
    .locals 9

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    sget-object p0, Lpp1;->d:Lpp1;

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    const/4 v0, 0x2

    .line 7
    const/4 v1, -0x1

    .line 8
    const/4 v2, 0x0

    .line 9
    if-eq p2, v1, :cond_3

    .line 10
    .line 11
    iget v3, p0, Ldg;->b:I

    .line 12
    .line 13
    const/4 v4, 0x1

    .line 14
    if-eq v3, v4, :cond_1

    .line 15
    .line 16
    if-eq v3, v0, :cond_1

    .line 17
    .line 18
    const/16 v5, 0x9

    .line 19
    .line 20
    if-eq v3, v5, :cond_2

    .line 21
    .line 22
    move v4, v1

    .line 23
    goto :goto_0

    .line 24
    :cond_1
    const/4 v4, 0x0

    .line 25
    :cond_2
    :goto_0
    if-eq p2, v4, :cond_3

    .line 26
    .line 27
    move-object p2, v2

    .line 28
    goto :goto_1

    .line 29
    :cond_3
    move-object p2, p0

    .line 30
    :goto_1
    sget-object v3, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 31
    .line 32
    iget-object v3, p0, Ldg;->d:Ljava/util/List;

    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    sget-object v4, Lij0;->b:Ljava/util/HashMap;

    .line 44
    .line 45
    iget v5, p1, Lzi0;->a:I

    .line 46
    .line 47
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    invoke-virtual {v4, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v4

    .line 55
    check-cast v4, Ljava/util/Set;

    .line 56
    .line 57
    if-nez v4, :cond_4

    .line 58
    .line 59
    sget-object v4, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 60
    .line 61
    :cond_4
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    sget-object v5, Lij0;->a:Ljava/util/HashMap;

    .line 65
    .line 66
    iget p1, p1, Lzi0;->b:I

    .line 67
    .line 68
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    invoke-virtual {v5, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    check-cast p1, Ljava/util/Set;

    .line 77
    .line 78
    if-nez p1, :cond_5

    .line 79
    .line 80
    sget-object p1, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 81
    .line 82
    :cond_5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object v3

    .line 89
    :cond_6
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    const-string v6, "<Unspecified>"

    .line 94
    .line 95
    if-eqz v5, :cond_7

    .line 96
    .line 97
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    move-object v7, v5

    .line 102
    check-cast v7, Lje;

    .line 103
    .line 104
    iget v8, v7, Lje;->j:I

    .line 105
    .line 106
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 107
    .line 108
    .line 109
    move-result-object v8

    .line 110
    invoke-interface {v4, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v8

    .line 114
    if-eqz v8, :cond_6

    .line 115
    .line 116
    iget v8, v7, Lje;->h:I

    .line 117
    .line 118
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 119
    .line 120
    .line 121
    move-result-object v8

    .line 122
    invoke-interface {p1, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 123
    .line 124
    .line 125
    move-result v8

    .line 126
    if-eqz v8, :cond_6

    .line 127
    .line 128
    invoke-virtual {p3, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    move-result v8

    .line 132
    if-nez v8, :cond_8

    .line 133
    .line 134
    iget-object v7, v7, Lje;->b:Ljava/lang/String;

    .line 135
    .line 136
    invoke-static {v7, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v7

    .line 140
    if-eqz v7, :cond_6

    .line 141
    .line 142
    goto :goto_2

    .line 143
    :cond_7
    move-object v5, v2

    .line 144
    :cond_8
    :goto_2
    check-cast v5, Lje;

    .line 145
    .line 146
    iget-object p0, p0, Ldg;->c:Ljava/util/List;

    .line 147
    .line 148
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 152
    .line 153
    .line 154
    const-string p1, "audio/mp4a-latm"

    .line 155
    .line 156
    invoke-virtual {p4, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    move-result p1

    .line 160
    if-nez p1, :cond_9

    .line 161
    .line 162
    move v0, v1

    .line 163
    :cond_9
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    :cond_a
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 168
    .line 169
    .line 170
    move-result p1

    .line 171
    if-eqz p1, :cond_c

    .line 172
    .line 173
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    move-object p3, p1

    .line 178
    check-cast p3, Lhe;

    .line 179
    .line 180
    invoke-virtual {p4, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 181
    .line 182
    .line 183
    move-result v1

    .line 184
    if-nez v1, :cond_b

    .line 185
    .line 186
    iget-object v1, p3, Lhe;->b:Ljava/lang/String;

    .line 187
    .line 188
    invoke-static {v1, p4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    move-result v1

    .line 192
    if-eqz v1, :cond_a

    .line 193
    .line 194
    iget p3, p3, Lhe;->f:I

    .line 195
    .line 196
    if-ne p3, v0, :cond_a

    .line 197
    .line 198
    :cond_b
    move-object v2, p1

    .line 199
    :cond_c
    check-cast v2, Lhe;

    .line 200
    .line 201
    new-instance p0, Lpp1;

    .line 202
    .line 203
    invoke-direct {p0, p2, v5, v2}, Lpp1;-><init>(Ldg;Lje;Lhe;)V

    .line 204
    .line 205
    .line 206
    return-object p0
.end method

.method public static final E(Lfq1;Lzi0;Ldg;)Lqp1;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v3, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v4, "Resolving MediaInfo for MediaSpec: "

    .line 16
    .line 17
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v4, ", DynamicRange: "

    .line 24
    .line 25
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v4, ", EncoderProfiles: "

    .line 32
    .line 33
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    const-string v4, "MediaConfigUtil"

    .line 44
    .line 45
    invoke-static {v4, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    iget-object v0, v0, Lfq1;->a:Ld63;

    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    const/4 v0, -0x1

    .line 54
    const-string v3, "<Unspecified>"

    .line 55
    .line 56
    invoke-static {v2, v1, v0, v3, v3}, Lnj3;->D(Ldg;Lzi0;ILjava/lang/String;Ljava/lang/String;)Lpp1;

    .line 57
    .line 58
    .line 59
    move-result-object v5

    .line 60
    new-instance v6, Ljava/lang/StringBuilder;

    .line 61
    .line 62
    const-string v7, "Resolved CompatibleProfiles: "

    .line 63
    .line 64
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v6

    .line 74
    invoke-static {v4, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    iget-object v6, v5, Lpp1;->a:Ldg;

    .line 78
    .line 79
    const/4 v7, 0x0

    .line 80
    if-eqz v6, :cond_0

    .line 81
    .line 82
    iget-object v6, v5, Lpp1;->b:Lje;

    .line 83
    .line 84
    if-eqz v6, :cond_0

    .line 85
    .line 86
    iget-object v6, v5, Lpp1;->c:Lhe;

    .line 87
    .line 88
    if-nez v6, :cond_1

    .line 89
    .line 90
    :cond_0
    move-object v5, v7

    .line 91
    :cond_1
    const/4 v6, 0x0

    .line 92
    const/4 v8, 0x2

    .line 93
    const/4 v9, 0x1

    .line 94
    if-nez v5, :cond_2

    .line 95
    .line 96
    move-object v12, v7

    .line 97
    goto :goto_1

    .line 98
    :cond_2
    iget-object v10, v5, Lpp1;->b:Lje;

    .line 99
    .line 100
    iget-object v11, v5, Lpp1;->c:Lhe;

    .line 101
    .line 102
    iget-object v5, v5, Lpp1;->a:Ldg;

    .line 103
    .line 104
    if-eqz v5, :cond_1d

    .line 105
    .line 106
    if-eqz v10, :cond_1d

    .line 107
    .line 108
    if-eqz v11, :cond_1d

    .line 109
    .line 110
    new-instance v12, Lqp1;

    .line 111
    .line 112
    new-instance v13, Lc60;

    .line 113
    .line 114
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    iget v14, v5, Ldg;->b:I

    .line 118
    .line 119
    if-eq v14, v9, :cond_4

    .line 120
    .line 121
    if-eq v14, v8, :cond_4

    .line 122
    .line 123
    const/16 v15, 0x9

    .line 124
    .line 125
    if-eq v14, v15, :cond_3

    .line 126
    .line 127
    move v14, v0

    .line 128
    goto :goto_0

    .line 129
    :cond_3
    move v14, v9

    .line 130
    goto :goto_0

    .line 131
    :cond_4
    move v14, v6

    .line 132
    :goto_0
    invoke-direct {v13, v14, v5}, Lc60;-><init>(ILdg;)V

    .line 133
    .line 134
    .line 135
    new-instance v5, Lu53;

    .line 136
    .line 137
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    iget-object v14, v10, Lje;->b:Ljava/lang/String;

    .line 141
    .line 142
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 143
    .line 144
    .line 145
    invoke-direct {v5, v14, v10}, Lu53;-><init>(Ljava/lang/String;Lje;)V

    .line 146
    .line 147
    .line 148
    new-instance v10, Lhc;

    .line 149
    .line 150
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 151
    .line 152
    .line 153
    iget-object v14, v11, Lhe;->b:Ljava/lang/String;

    .line 154
    .line 155
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    iget v15, v11, Lhe;->f:I

    .line 159
    .line 160
    invoke-direct {v10, v14, v15, v11}, Lhc;-><init>(Ljava/lang/String;ILhe;)V

    .line 161
    .line 162
    .line 163
    invoke-direct {v12, v13, v5, v10}, Lqp1;-><init>(Lc60;Lu53;Lhc;)V

    .line 164
    .line 165
    .line 166
    new-instance v5, Ljava/lang/StringBuilder;

    .line 167
    .line 168
    const-string v10, "Resolved MediaInfo by CompatibleProfiles: "

    .line 169
    .line 170
    invoke-direct {v5, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    invoke-virtual {v5, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v5

    .line 180
    invoke-static {v4, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    :goto_1
    if-eqz v12, :cond_5

    .line 184
    .line 185
    return-object v12

    .line 186
    :cond_5
    invoke-static {}, Lh20;->c()Ljava/util/ArrayList;

    .line 187
    .line 188
    .line 189
    move-result-object v5

    .line 190
    sget-object v10, Lh20;->e:Ljava/util/ArrayList;

    .line 191
    .line 192
    if-nez v10, :cond_8

    .line 193
    .line 194
    invoke-static {}, Lh20;->b()Ljava/util/List;

    .line 195
    .line 196
    .line 197
    move-result-object v10

    .line 198
    new-instance v11, Ljava/util/ArrayList;

    .line 199
    .line 200
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 201
    .line 202
    .line 203
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 204
    .line 205
    .line 206
    move-result-object v10

    .line 207
    :cond_6
    :goto_2
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 208
    .line 209
    .line 210
    move-result v12

    .line 211
    if-eqz v12, :cond_7

    .line 212
    .line 213
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v12

    .line 217
    move-object v13, v12

    .line 218
    check-cast v13, Ljava/lang/String;

    .line 219
    .line 220
    const-string v14, "audio/"

    .line 221
    .line 222
    invoke-static {v13, v14, v6}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 223
    .line 224
    .line 225
    move-result v13

    .line 226
    if-eqz v13, :cond_6

    .line 227
    .line 228
    invoke-virtual {v11, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    goto :goto_2

    .line 232
    :cond_7
    sput-object v11, Lh20;->e:Ljava/util/ArrayList;

    .line 233
    .line 234
    move-object v10, v11

    .line 235
    :cond_8
    new-instance v11, Ljava/lang/StringBuilder;

    .line 236
    .line 237
    const-string v12, "resolveFormatCombo - supportedVideoEncoderMimes: "

    .line 238
    .line 239
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v11, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 243
    .line 244
    .line 245
    const-string v12, ", supportedAudioEncoderMimes: "

    .line 246
    .line 247
    invoke-virtual {v11, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 248
    .line 249
    .line 250
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v11

    .line 257
    invoke-static {v4, v11}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    sget-object v11, Ldj0;->e:Lxt2;

    .line 261
    .line 262
    invoke-virtual {v11}, Lxt2;->getValue()Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    move-result-object v11

    .line 266
    check-cast v11, Ljava/util/Map;

    .line 267
    .line 268
    invoke-interface {v11, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 269
    .line 270
    .line 271
    move-result-object v11

    .line 272
    check-cast v11, Lhv0;

    .line 273
    .line 274
    if-eqz v11, :cond_e

    .line 275
    .line 276
    iget-object v11, v11, Lhv0;->a:Ljava/util/LinkedHashMap;

    .line 277
    .line 278
    new-instance v12, Ljava/util/ArrayList;

    .line 279
    .line 280
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 281
    .line 282
    .line 283
    invoke-virtual {v11}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 284
    .line 285
    .line 286
    move-result-object v13

    .line 287
    invoke-interface {v13}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 288
    .line 289
    .line 290
    move-result-object v13

    .line 291
    :cond_9
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 292
    .line 293
    .line 294
    move-result v14

    .line 295
    if-eqz v14, :cond_b

    .line 296
    .line 297
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 298
    .line 299
    .line 300
    move-result-object v14

    .line 301
    check-cast v14, Ljava/lang/Number;

    .line 302
    .line 303
    invoke-virtual {v14}, Ljava/lang/Number;->intValue()I

    .line 304
    .line 305
    .line 306
    move-result v14

    .line 307
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 308
    .line 309
    .line 310
    move-result-object v14

    .line 311
    invoke-virtual {v11, v14}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 312
    .line 313
    .line 314
    move-result-object v14

    .line 315
    check-cast v14, Ljava/util/Map;

    .line 316
    .line 317
    if-eqz v14, :cond_9

    .line 318
    .line 319
    invoke-interface {v14}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 320
    .line 321
    .line 322
    move-result-object v15

    .line 323
    invoke-interface {v15}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 324
    .line 325
    .line 326
    move-result-object v15

    .line 327
    :cond_a
    :goto_3
    invoke-interface {v15}, Ljava/util/Iterator;->hasNext()Z

    .line 328
    .line 329
    .line 330
    move-result v16

    .line 331
    if-eqz v16, :cond_9

    .line 332
    .line 333
    invoke-interface {v15}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 334
    .line 335
    .line 336
    move-result-object v16

    .line 337
    move-object/from16 v0, v16

    .line 338
    .line 339
    check-cast v0, Ljava/lang/String;

    .line 340
    .line 341
    invoke-interface {v14, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    check-cast v0, Ljava/util/Set;

    .line 346
    .line 347
    if-eqz v0, :cond_a

    .line 348
    .line 349
    invoke-virtual {v12, v0}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 350
    .line 351
    .line 352
    goto :goto_3

    .line 353
    :cond_b
    new-instance v0, Ljava/util/ArrayList;

    .line 354
    .line 355
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 356
    .line 357
    .line 358
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 359
    .line 360
    .line 361
    move-result v11

    .line 362
    move v13, v6

    .line 363
    :cond_c
    :goto_4
    if-ge v13, v11, :cond_d

    .line 364
    .line 365
    invoke-virtual {v12, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 366
    .line 367
    .line 368
    move-result-object v14

    .line 369
    add-int/lit8 v13, v13, 0x1

    .line 370
    .line 371
    move-object v15, v14

    .line 372
    check-cast v15, Lgv0;

    .line 373
    .line 374
    iget-object v15, v15, Lgv0;->b:Ljava/lang/String;

    .line 375
    .line 376
    if-eqz v15, :cond_c

    .line 377
    .line 378
    invoke-virtual {v0, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 379
    .line 380
    .line 381
    goto :goto_4

    .line 382
    :cond_d
    new-instance v11, Ljava/lang/StringBuilder;

    .line 383
    .line 384
    const-string v12, "eligibleFormatCombos: "

    .line 385
    .line 386
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 387
    .line 388
    .line 389
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 390
    .line 391
    .line 392
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 393
    .line 394
    .line 395
    move-result-object v11

    .line 396
    invoke-static {v4, v11}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 397
    .line 398
    .line 399
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 400
    .line 401
    .line 402
    move-result v11

    .line 403
    if-eqz v11, :cond_f

    .line 404
    .line 405
    :cond_e
    move-object v13, v7

    .line 406
    goto :goto_7

    .line 407
    :cond_f
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 408
    .line 409
    .line 410
    move-result v11

    .line 411
    move v12, v6

    .line 412
    :cond_10
    if-ge v12, v11, :cond_11

    .line 413
    .line 414
    invoke-virtual {v0, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 415
    .line 416
    .line 417
    move-result-object v13

    .line 418
    add-int/lit8 v12, v12, 0x1

    .line 419
    .line 420
    move-object v14, v13

    .line 421
    check-cast v14, Lgv0;

    .line 422
    .line 423
    iget-object v15, v14, Lgv0;->b:Ljava/lang/String;

    .line 424
    .line 425
    invoke-static {v5, v15}, Lp20;->u(Ljava/lang/Iterable;Ljava/lang/Object;)Z

    .line 426
    .line 427
    .line 428
    move-result v15

    .line 429
    if-eqz v15, :cond_10

    .line 430
    .line 431
    iget-object v14, v14, Lgv0;->c:Ljava/lang/String;

    .line 432
    .line 433
    invoke-static {v10, v14}, Lp20;->u(Ljava/lang/Iterable;Ljava/lang/Object;)Z

    .line 434
    .line 435
    .line 436
    move-result v14

    .line 437
    if-eqz v14, :cond_10

    .line 438
    .line 439
    goto :goto_5

    .line 440
    :cond_11
    move-object v13, v7

    .line 441
    :goto_5
    check-cast v13, Lgv0;

    .line 442
    .line 443
    if-nez v13, :cond_14

    .line 444
    .line 445
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 446
    .line 447
    .line 448
    move-result v10

    .line 449
    move v11, v6

    .line 450
    :cond_12
    if-ge v11, v10, :cond_13

    .line 451
    .line 452
    invoke-virtual {v0, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 453
    .line 454
    .line 455
    move-result-object v12

    .line 456
    add-int/lit8 v11, v11, 0x1

    .line 457
    .line 458
    move-object v13, v12

    .line 459
    check-cast v13, Lgv0;

    .line 460
    .line 461
    iget-object v14, v13, Lgv0;->b:Ljava/lang/String;

    .line 462
    .line 463
    invoke-static {v5, v14}, Lp20;->u(Ljava/lang/Iterable;Ljava/lang/Object;)Z

    .line 464
    .line 465
    .line 466
    move-result v14

    .line 467
    if-eqz v14, :cond_12

    .line 468
    .line 469
    iget-object v13, v13, Lgv0;->c:Ljava/lang/String;

    .line 470
    .line 471
    if-nez v13, :cond_12

    .line 472
    .line 473
    goto :goto_6

    .line 474
    :cond_13
    move-object v12, v7

    .line 475
    :goto_6
    move-object v13, v12

    .line 476
    check-cast v13, Lgv0;

    .line 477
    .line 478
    if-nez v13, :cond_14

    .line 479
    .line 480
    invoke-static {v0}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 481
    .line 482
    .line 483
    move-result-object v0

    .line 484
    move-object v13, v0

    .line 485
    check-cast v13, Lgv0;

    .line 486
    .line 487
    :cond_14
    :goto_7
    new-instance v0, Ljava/lang/StringBuilder;

    .line 488
    .line 489
    const-string v5, "Resolved FormatCombo: "

    .line 490
    .line 491
    invoke-direct {v0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 492
    .line 493
    .line 494
    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 495
    .line 496
    .line 497
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 498
    .line 499
    .line 500
    move-result-object v0

    .line 501
    invoke-static {v4, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 502
    .line 503
    .line 504
    const-string v0, "audio/mp4a-latm"

    .line 505
    .line 506
    if-nez v13, :cond_15

    .line 507
    .line 508
    move-object v3, v7

    .line 509
    goto :goto_a

    .line 510
    :cond_15
    iget-object v5, v13, Lgv0;->b:Ljava/lang/String;

    .line 511
    .line 512
    iget-boolean v10, v13, Lgv0;->a:Z

    .line 513
    .line 514
    iget-object v11, v13, Lgv0;->c:Ljava/lang/String;

    .line 515
    .line 516
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 517
    .line 518
    .line 519
    if-eqz v11, :cond_16

    .line 520
    .line 521
    move-object v3, v11

    .line 522
    :cond_16
    invoke-static {v2, v1, v10, v5, v3}, Lnj3;->D(Ldg;Lzi0;ILjava/lang/String;Ljava/lang/String;)Lpp1;

    .line 523
    .line 524
    .line 525
    move-result-object v3

    .line 526
    new-instance v12, Lc60;

    .line 527
    .line 528
    iget-object v13, v3, Lpp1;->a:Ldg;

    .line 529
    .line 530
    invoke-direct {v12, v10, v13}, Lc60;-><init>(ILdg;)V

    .line 531
    .line 532
    .line 533
    new-instance v10, Lu53;

    .line 534
    .line 535
    iget-object v13, v3, Lpp1;->b:Lje;

    .line 536
    .line 537
    invoke-direct {v10, v5, v13}, Lu53;-><init>(Ljava/lang/String;Lje;)V

    .line 538
    .line 539
    .line 540
    if-eqz v11, :cond_18

    .line 541
    .line 542
    new-instance v5, Lhc;

    .line 543
    .line 544
    invoke-virtual {v11, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 545
    .line 546
    .line 547
    move-result v13

    .line 548
    if-eqz v13, :cond_17

    .line 549
    .line 550
    move v13, v8

    .line 551
    goto :goto_8

    .line 552
    :cond_17
    const/4 v13, -0x1

    .line 553
    :goto_8
    iget-object v3, v3, Lpp1;->c:Lhe;

    .line 554
    .line 555
    invoke-direct {v5, v11, v13, v3}, Lhc;-><init>(Ljava/lang/String;ILhe;)V

    .line 556
    .line 557
    .line 558
    goto :goto_9

    .line 559
    :cond_18
    move-object v5, v7

    .line 560
    :goto_9
    new-instance v3, Lqp1;

    .line 561
    .line 562
    invoke-direct {v3, v12, v10, v5}, Lqp1;-><init>(Lc60;Lu53;Lhc;)V

    .line 563
    .line 564
    .line 565
    new-instance v5, Ljava/lang/StringBuilder;

    .line 566
    .line 567
    const-string v10, "Resolved MediaInfo by FormatCombo: "

    .line 568
    .line 569
    invoke-direct {v5, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 570
    .line 571
    .line 572
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 573
    .line 574
    .line 575
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 576
    .line 577
    .line 578
    move-result-object v5

    .line 579
    invoke-static {v4, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 580
    .line 581
    .line 582
    :goto_a
    if-eqz v3, :cond_19

    .line 583
    .line 584
    return-object v3

    .line 585
    :cond_19
    sget-object v3, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 586
    .line 587
    iget v3, v1, Lzi0;->a:I

    .line 588
    .line 589
    const-string v5, "video/avc"

    .line 590
    .line 591
    if-eq v3, v9, :cond_1a

    .line 592
    .line 593
    const/16 v9, 0x3e9

    .line 594
    .line 595
    if-eq v3, v9, :cond_1a

    .line 596
    .line 597
    packed-switch v3, :pswitch_data_0

    .line 598
    .line 599
    .line 600
    goto :goto_b

    .line 601
    :pswitch_0
    const-string v7, "video/dolby-vision"

    .line 602
    .line 603
    goto :goto_b

    .line 604
    :pswitch_1
    const-string v7, "video/hevc"

    .line 605
    .line 606
    goto :goto_b

    .line 607
    :cond_1a
    move-object v7, v5

    .line 608
    :goto_b
    if-eqz v7, :cond_1b

    .line 609
    .line 610
    move-object v5, v7

    .line 611
    :cond_1b
    invoke-static {v2, v1, v6, v5, v0}, Lnj3;->D(Ldg;Lzi0;ILjava/lang/String;Ljava/lang/String;)Lpp1;

    .line 612
    .line 613
    .line 614
    move-result-object v1

    .line 615
    new-instance v2, Lqp1;

    .line 616
    .line 617
    new-instance v3, Lc60;

    .line 618
    .line 619
    iget-object v7, v1, Lpp1;->a:Ldg;

    .line 620
    .line 621
    invoke-direct {v3, v6, v7}, Lc60;-><init>(ILdg;)V

    .line 622
    .line 623
    .line 624
    new-instance v6, Lu53;

    .line 625
    .line 626
    iget-object v7, v1, Lpp1;->b:Lje;

    .line 627
    .line 628
    invoke-direct {v6, v5, v7}, Lu53;-><init>(Ljava/lang/String;Lje;)V

    .line 629
    .line 630
    .line 631
    new-instance v5, Lhc;

    .line 632
    .line 633
    invoke-virtual {v0, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 634
    .line 635
    .line 636
    move-result v7

    .line 637
    if-nez v7, :cond_1c

    .line 638
    .line 639
    const/4 v8, -0x1

    .line 640
    :cond_1c
    iget-object v1, v1, Lpp1;->c:Lhe;

    .line 641
    .line 642
    invoke-direct {v5, v0, v8, v1}, Lhc;-><init>(Ljava/lang/String;ILhe;)V

    .line 643
    .line 644
    .line 645
    invoke-direct {v2, v3, v6, v5}, Lqp1;-><init>(Lc60;Lu53;Lhc;)V

    .line 646
    .line 647
    .line 648
    new-instance v0, Ljava/lang/StringBuilder;

    .line 649
    .line 650
    const-string v1, "Resolved MediaInfo by Default: "

    .line 651
    .line 652
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 653
    .line 654
    .line 655
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 656
    .line 657
    .line 658
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 659
    .line 660
    .line 661
    move-result-object v0

    .line 662
    invoke-static {v4, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 663
    .line 664
    .line 665
    return-object v2

    .line 666
    :cond_1d
    const-string v0, "Check failed."

    .line 667
    .line 668
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 669
    .line 670
    .line 671
    return-object v7

    .line 672
    nop

    .line 673
    :pswitch_data_0
    .packed-switch 0x3
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method


# virtual methods
.method public A()D
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->C()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    throw p0
.end method

.method public B(Lrj1;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1, p0}, Lrj1;->deserialize(Leb0;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public final C()V
    .locals 2

    .line 1
    new-instance v0, Lfk2;

    .line 2
    .line 3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string p0, " can\'t retrieve untyped values"

    .line 20
    .line 21
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-direct {v0, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    throw v0
.end method

.method public final a(Ll52;I)Leb0;
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Lcm1;->i(I)Lak2;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p0, p1}, Lnj3;->n(Lak2;)Leb0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public b()Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->C()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    throw p0
.end method

.method public c()C
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->C()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    throw p0
.end method

.method public final d(Lak2;I)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lnj3;->z()F

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public final f(Ll52;I)C
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->c()C

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final h(Ll52;I)B
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->w()B

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final i(Lak2;I)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lnj3;->q()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public abstract j()I
.end method

.method public final k(Ll52;I)S
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->y()S

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public l(Lak2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public n(Lak2;)Leb0;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-object p0
.end method

.method public o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p3}, Lnj3;->B(Lrj1;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final p(Lak2;I)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lnj3;->j()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public q()Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->C()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    throw p0
.end method

.method public r(Lak2;)Lq40;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-object p0
.end method

.method public abstract s()J
.end method

.method public t()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final u(Ll52;I)J
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->s()J

    .line 2
    .line 3
    .line 4
    move-result-wide p0

    .line 5
    return-wide p0
.end method

.method public final v(Lak2;I)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lnj3;->b()Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public abstract w()B
.end method

.method public final x(Lak2;I)D
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lnj3;->A()D

    .line 5
    .line 6
    .line 7
    move-result-wide p0

    .line 8
    return-wide p0
.end method

.method public abstract y()S
.end method

.method public z()F
    .locals 0

    .line 1
    invoke-virtual {p0}, Lnj3;->C()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    throw p0
.end method
