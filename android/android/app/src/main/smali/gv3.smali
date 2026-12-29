.class public abstract Lgv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lcl1;)Lr32;
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Lcl1;

    .line 7
    .line 8
    iget-object p0, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Ll32;

    .line 11
    .line 12
    iget p0, p0, Ll32;->d:I

    .line 13
    .line 14
    new-instance v0, Ls32;

    .line 15
    .line 16
    invoke-direct {v0, p0}, Ls32;-><init>(I)V

    .line 17
    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    :goto_0
    if-ge v1, p0, :cond_0

    .line 21
    .line 22
    sget-object v2, Lxa0;->a:Lra0;

    .line 23
    .line 24
    const/16 v2, 0x4000

    .line 25
    .line 26
    invoke-static {v2}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v0, v2}, Ls32;->c(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    add-int/lit8 v1, v1, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-object v0
.end method

.method public static b(Lsc;IILjava/util/List;Landroid/util/Rational;)Lsd;
    .locals 9

    .line 1
    const-string p0, "Using default AUDIO source: 5"

    .line 2
    .line 3
    const-string v0, "AudioConfigUtil"

    .line 4
    .line 5
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const-string p0, "Using default AUDIO source format: 2"

    .line 9
    .line 10
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    new-instance p0, Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 16
    .line 17
    .line 18
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    invoke-interface {p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result p3

    .line 33
    if-eqz p3, :cond_1

    .line 34
    .line 35
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p3

    .line 39
    check-cast p3, Ljava/lang/Number;

    .line 40
    .line 41
    invoke-virtual {p3}, Ljava/lang/Number;->intValue()I

    .line 42
    .line 43
    .line 44
    move-result p3

    .line 45
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-nez v1, :cond_0

    .line 54
    .line 55
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object p3

    .line 59
    invoke-virtual {p0, p3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_1
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 64
    .line 65
    .line 66
    move-result p1

    .line 67
    const/4 p3, 0x0

    .line 68
    const/4 v1, 0x0

    .line 69
    move-object v2, p3

    .line 70
    :goto_1
    const/4 v3, -0x1

    .line 71
    if-ge v1, p1, :cond_6

    .line 72
    .line 73
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v2

    .line 77
    add-int/lit8 v1, v1, 0x1

    .line 78
    .line 79
    check-cast v2, Ljava/lang/Number;

    .line 80
    .line 81
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 82
    .line 83
    .line 84
    move-result v2

    .line 85
    if-nez p4, :cond_2

    .line 86
    .line 87
    invoke-static {v2, p2}, Lgv3;->d(II)Ljava/lang/Integer;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    if-eqz v4, :cond_4

    .line 92
    .line 93
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    move v5, v4

    .line 98
    goto :goto_3

    .line 99
    :cond_2
    invoke-static {p4}, Lxx3;->a(Landroid/util/Rational;)Z

    .line 100
    .line 101
    .line 102
    move-result v4

    .line 103
    if-eqz v4, :cond_3

    .line 104
    .line 105
    new-instance v4, Ljava/lang/StringBuilder;

    .line 106
    .line 107
    const-string v5, "Invalid capture-to-encode ratio: "

    .line 108
    .line 109
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v4, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object v4

    .line 119
    const-string v5, "CaptureEncodeRates"

    .line 120
    .line 121
    invoke-static {v5, v4}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    move v4, p2

    .line 125
    goto :goto_2

    .line 126
    :cond_3
    int-to-float v4, p2

    .line 127
    invoke-virtual {p4}, Landroid/util/Rational;->floatValue()F

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    mul-float/2addr v5, v4

    .line 132
    invoke-static {v5}, Lhj3;->b(F)I

    .line 133
    .line 134
    .line 135
    move-result v4

    .line 136
    :goto_2
    invoke-static {v2, v4}, Lgv3;->d(II)Ljava/lang/Integer;

    .line 137
    .line 138
    .line 139
    move-result-object v4

    .line 140
    if-eqz v4, :cond_4

    .line 141
    .line 142
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 143
    .line 144
    .line 145
    move-result v4

    .line 146
    invoke-static {v4, p4}, Lxx3;->c(ILandroid/util/Rational;)I

    .line 147
    .line 148
    .line 149
    move-result v5

    .line 150
    :goto_3
    const-string v6, "Hz/"

    .line 151
    .line 152
    const-string v7, "Hz, [target sample rate: "

    .line 153
    .line 154
    const-string v8, "Resolved capture/encode sample rate "

    .line 155
    .line 156
    invoke-static {v8, v6, v4, v5, v7}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    move-result-object v6

    .line 160
    const-string v7, ", channel count: "

    .line 161
    .line 162
    const-string v8, ", source format: 2, capture to encode sample rate ratio: "

    .line 163
    .line 164
    invoke-static {v6, p2, v7, v2, v8}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v6, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    const-string v7, "]"

    .line 171
    .line 172
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v6

    .line 179
    invoke-static {v0, v6}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 180
    .line 181
    .line 182
    new-instance v6, Llx;

    .line 183
    .line 184
    invoke-direct {v6, v4, v5}, Llx;-><init>(II)V

    .line 185
    .line 186
    .line 187
    goto :goto_4

    .line 188
    :cond_4
    move-object v6, p3

    .line 189
    :goto_4
    if-eqz v6, :cond_5

    .line 190
    .line 191
    move p0, v2

    .line 192
    move-object v2, v6

    .line 193
    goto :goto_5

    .line 194
    :cond_5
    move-object v2, v6

    .line 195
    goto :goto_1

    .line 196
    :cond_6
    move p0, v3

    .line 197
    :goto_5
    if-nez v2, :cond_8

    .line 198
    .line 199
    const-string p0, "No sample rate found or supported by audio source. Falling back to default channel count 1 and sample rate of 44100 Hz"

    .line 200
    .line 201
    invoke-static {v0, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    const p0, 0xac44

    .line 205
    .line 206
    .line 207
    if-nez p4, :cond_7

    .line 208
    .line 209
    move p1, p0

    .line 210
    goto :goto_6

    .line 211
    :cond_7
    invoke-static {p0, p4}, Lxx3;->c(ILandroid/util/Rational;)I

    .line 212
    .line 213
    .line 214
    move-result p1

    .line 215
    :goto_6
    new-instance v2, Llx;

    .line 216
    .line 217
    invoke-direct {v2, p0, p1}, Llx;-><init>(II)V

    .line 218
    .line 219
    .line 220
    const/4 p0, 0x1

    .line 221
    :cond_8
    sget-object p1, Lsd;->f:Ljava/util/List;

    .line 222
    .line 223
    new-instance p1, Lcd0;

    .line 224
    .line 225
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 226
    .line 227
    .line 228
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 229
    .line 230
    .line 231
    move-result-object p2

    .line 232
    iput-object p2, p1, Lcd0;->W:Ljava/lang/Object;

    .line 233
    .line 234
    iput-object p2, p1, Lcd0;->X:Ljava/lang/Object;

    .line 235
    .line 236
    iput-object p2, p1, Lcd0;->Y:Ljava/lang/Object;

    .line 237
    .line 238
    iput-object p2, p1, Lcd0;->Z:Ljava/lang/Object;

    .line 239
    .line 240
    iput-object p2, p1, Lcd0;->a0:Ljava/lang/Object;

    .line 241
    .line 242
    const/4 p2, 0x5

    .line 243
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 244
    .line 245
    .line 246
    move-result-object p2

    .line 247
    iput-object p2, p1, Lcd0;->W:Ljava/lang/Object;

    .line 248
    .line 249
    const/4 p2, 0x2

    .line 250
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 251
    .line 252
    .line 253
    move-result-object p2

    .line 254
    iput-object p2, p1, Lcd0;->a0:Ljava/lang/Object;

    .line 255
    .line 256
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    iput-object p0, p1, Lcd0;->Z:Ljava/lang/Object;

    .line 261
    .line 262
    iget p0, v2, Llx;->a:I

    .line 263
    .line 264
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 265
    .line 266
    .line 267
    move-result-object p0

    .line 268
    iput-object p0, p1, Lcd0;->X:Ljava/lang/Object;

    .line 269
    .line 270
    iget p0, v2, Llx;->b:I

    .line 271
    .line 272
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 273
    .line 274
    .line 275
    move-result-object p0

    .line 276
    iput-object p0, p1, Lcd0;->Y:Ljava/lang/Object;

    .line 277
    .line 278
    invoke-virtual {p1}, Lcd0;->a()Lsd;

    .line 279
    .line 280
    .line 281
    move-result-object p0

    .line 282
    return-object p0
.end method

.method public static c(IIIII)I
    .locals 6

    .line 1
    new-instance v0, Landroid/util/Rational;

    .line 2
    .line 3
    invoke-direct {v0, p1, p2}, Landroid/util/Rational;-><init>(II)V

    .line 4
    .line 5
    .line 6
    new-instance v1, Landroid/util/Rational;

    .line 7
    .line 8
    invoke-direct {v1, p3, p4}, Landroid/util/Rational;-><init>(II)V

    .line 9
    .line 10
    .line 11
    int-to-double v2, p0

    .line 12
    invoke-virtual {v0}, Landroid/util/Rational;->doubleValue()D

    .line 13
    .line 14
    .line 15
    move-result-wide v4

    .line 16
    mul-double/2addr v4, v2

    .line 17
    invoke-virtual {v1}, Landroid/util/Rational;->doubleValue()D

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    mul-double/2addr v0, v4

    .line 22
    double-to-int v0, v0

    .line 23
    const-string v1, "AudioConfigUtil"

    .line 24
    .line 25
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-eqz v2, :cond_0

    .line 30
    .line 31
    const-string v2, "Base Bitrate("

    .line 32
    .line 33
    const-string v3, "bps) * Channel Count Ratio("

    .line 34
    .line 35
    const-string v4, " / "

    .line 36
    .line 37
    invoke-static {v2, v3, p0, p1, v4}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    const-string p1, ") * Sample Rate Ratio("

    .line 42
    .line 43
    invoke-static {p0, p2, p1, p3, v4}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0, p4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string p1, ") = "

    .line 50
    .line 51
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    goto :goto_0

    .line 62
    :cond_0
    const-string p0, ""

    .line 63
    .line 64
    :goto_0
    invoke-static {v1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return v0
.end method

.method public static d(II)Ljava/lang/Integer;
    .locals 11

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x0

    .line 3
    move v2, p1

    .line 4
    move-object v3, v0

    .line 5
    move v4, v1

    .line 6
    :goto_0
    if-lez v2, :cond_2

    .line 7
    .line 8
    if-lez p0, :cond_2

    .line 9
    .line 10
    const/4 v5, 0x1

    .line 11
    const/16 v6, 0xc

    .line 12
    .line 13
    const/16 v7, 0x10

    .line 14
    .line 15
    if-ne p0, v5, :cond_0

    .line 16
    .line 17
    move v8, v7

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    move v8, v6

    .line 20
    :goto_1
    const/4 v9, 0x2

    .line 21
    invoke-static {v2, v8, v9}, Landroid/media/AudioRecord;->getMinBufferSize(III)I

    .line 22
    .line 23
    .line 24
    move-result v8

    .line 25
    if-lez v8, :cond_2

    .line 26
    .line 27
    :try_start_0
    new-instance v8, Landroid/media/AudioFormat$Builder;

    .line 28
    .line 29
    invoke-direct {v8}, Landroid/media/AudioFormat$Builder;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v8, v2}, Landroid/media/AudioFormat$Builder;->setSampleRate(I)Landroid/media/AudioFormat$Builder;

    .line 33
    .line 34
    .line 35
    move-result-object v8

    .line 36
    if-ne p0, v5, :cond_1

    .line 37
    .line 38
    move v6, v7

    .line 39
    :cond_1
    invoke-virtual {v8, v6}, Landroid/media/AudioFormat$Builder;->setChannelMask(I)Landroid/media/AudioFormat$Builder;

    .line 40
    .line 41
    .line 42
    move-result-object v5

    .line 43
    invoke-virtual {v5, v9}, Landroid/media/AudioFormat$Builder;->setEncoding(I)Landroid/media/AudioFormat$Builder;

    .line 44
    .line 45
    .line 46
    move-result-object v5

    .line 47
    invoke-virtual {v5}, Landroid/media/AudioFormat$Builder;->build()Landroid/media/AudioFormat;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    .line 50
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    return-object p0

    .line 55
    :catch_0
    :cond_2
    const-string v5, " Hz is not supported by audio source with channel count "

    .line 56
    .line 57
    const-string v6, " and source format 2"

    .line 58
    .line 59
    const-string v7, "Sample rate "

    .line 60
    .line 61
    invoke-static {v7, v5, v2, p0, v6}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    const-string v5, "AudioConfigUtil"

    .line 66
    .line 67
    invoke-static {v5, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    if-nez v3, :cond_3

    .line 71
    .line 72
    new-instance v2, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string v3, "Trying common sample rates in proximity order to target "

    .line 75
    .line 76
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    const-string v3, " Hz"

    .line 83
    .line 84
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    invoke-static {v5, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    new-instance v3, Ljava/util/ArrayList;

    .line 95
    .line 96
    sget-object v2, Lsd;->f:Ljava/util/List;

    .line 97
    .line 98
    invoke-direct {v3, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 99
    .line 100
    .line 101
    new-instance v2, Lzb;

    .line 102
    .line 103
    invoke-direct {v2, p1}, Lzb;-><init>(I)V

    .line 104
    .line 105
    .line 106
    new-instance v5, Lac;

    .line 107
    .line 108
    invoke-direct {v5, v2, v1}, Lac;-><init>(Ljava/lang/Object;B)V

    .line 109
    .line 110
    .line 111
    invoke-static {v3, v5}, Lu20;->n(Ljava/util/List;Ljava/util/Comparator;)V

    .line 112
    .line 113
    .line 114
    :cond_3
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 115
    .line 116
    .line 117
    move-result v2

    .line 118
    if-ge v4, v2, :cond_4

    .line 119
    .line 120
    add-int/lit8 v2, v4, 0x1

    .line 121
    .line 122
    invoke-interface {v3, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v4

    .line 126
    check-cast v4, Ljava/lang/Number;

    .line 127
    .line 128
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 129
    .line 130
    .line 131
    move-result v4

    .line 132
    move v10, v4

    .line 133
    move v4, v2

    .line 134
    move v2, v10

    .line 135
    goto/16 :goto_0

    .line 136
    .line 137
    :cond_4
    return-object v0
.end method
