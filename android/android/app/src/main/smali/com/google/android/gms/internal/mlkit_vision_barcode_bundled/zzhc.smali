.class final Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhc;
.super Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhb;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhb;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final zza(I[BII)I
    .locals 10

    .line 1
    const/16 p0, -0x13

    .line 2
    .line 3
    const/16 v0, -0x10

    .line 4
    .line 5
    const/16 v1, -0x3e

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    const/16 v3, -0x60

    .line 9
    .line 10
    const/16 v4, -0x20

    .line 11
    .line 12
    const/16 v5, -0x41

    .line 13
    .line 14
    const/4 v6, -0x1

    .line 15
    if-eqz p1, :cond_f

    .line 16
    .line 17
    if-lt p3, p4, :cond_0

    .line 18
    .line 19
    return p1

    .line 20
    :cond_0
    int-to-byte v7, p1

    .line 21
    if-ge v7, v4, :cond_2

    .line 22
    .line 23
    if-lt v7, v1, :cond_1

    .line 24
    .line 25
    add-int/lit8 p1, p3, 0x1

    .line 26
    .line 27
    aget-byte p3, p2, p3

    .line 28
    .line 29
    if-le p3, v5, :cond_d

    .line 30
    .line 31
    :cond_1
    return v6

    .line 32
    :cond_2
    shr-int/lit8 v8, p1, 0x8

    .line 33
    .line 34
    not-int v8, v8

    .line 35
    if-ge v7, v0, :cond_8

    .line 36
    .line 37
    int-to-byte p1, v8

    .line 38
    if-nez p1, :cond_4

    .line 39
    .line 40
    add-int/lit8 p1, p3, 0x1

    .line 41
    .line 42
    aget-byte p3, p2, p3

    .line 43
    .line 44
    if-ge p1, p4, :cond_3

    .line 45
    .line 46
    move v9, p3

    .line 47
    move p3, p1

    .line 48
    move p1, v9

    .line 49
    goto :goto_0

    .line 50
    :cond_3
    invoke-static {v7, p3}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhe;->zza(II)I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    return p0

    .line 55
    :cond_4
    :goto_0
    if-gt p1, v5, :cond_7

    .line 56
    .line 57
    if-ne v7, v4, :cond_5

    .line 58
    .line 59
    if-lt p1, v3, :cond_7

    .line 60
    .line 61
    :cond_5
    if-ne v7, p0, :cond_6

    .line 62
    .line 63
    if-ge p1, v3, :cond_7

    .line 64
    .line 65
    :cond_6
    add-int/lit8 p1, p3, 0x1

    .line 66
    .line 67
    aget-byte p3, p2, p3

    .line 68
    .line 69
    if-le p3, v5, :cond_d

    .line 70
    .line 71
    :cond_7
    return v6

    .line 72
    :cond_8
    int-to-byte v8, v8

    .line 73
    if-nez v8, :cond_a

    .line 74
    .line 75
    add-int/lit8 p1, p3, 0x1

    .line 76
    .line 77
    aget-byte v8, p2, p3

    .line 78
    .line 79
    if-ge p1, p4, :cond_9

    .line 80
    .line 81
    move p3, p1

    .line 82
    move p1, v2

    .line 83
    goto :goto_1

    .line 84
    :cond_9
    invoke-static {v7, v8}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhe;->zza(II)I

    .line 85
    .line 86
    .line 87
    move-result p0

    .line 88
    return p0

    .line 89
    :cond_a
    shr-int/lit8 p1, p1, 0x10

    .line 90
    .line 91
    :goto_1
    if-nez p1, :cond_c

    .line 92
    .line 93
    add-int/lit8 p1, p3, 0x1

    .line 94
    .line 95
    aget-byte p3, p2, p3

    .line 96
    .line 97
    if-ge p1, p4, :cond_b

    .line 98
    .line 99
    move v9, p3

    .line 100
    move p3, p1

    .line 101
    move p1, v9

    .line 102
    goto :goto_2

    .line 103
    :cond_b
    invoke-static {v7, v8, p3}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhe;->zzb(III)I

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    return p0

    .line 108
    :cond_c
    :goto_2
    if-gt v8, v5, :cond_e

    .line 109
    .line 110
    shl-int/lit8 v7, v7, 0x1c

    .line 111
    .line 112
    add-int/lit8 v8, v8, 0x70

    .line 113
    .line 114
    add-int/2addr v8, v7

    .line 115
    shr-int/lit8 v8, v8, 0x1e

    .line 116
    .line 117
    if-nez v8, :cond_e

    .line 118
    .line 119
    if-gt p1, v5, :cond_e

    .line 120
    .line 121
    add-int/lit8 p1, p3, 0x1

    .line 122
    .line 123
    aget-byte p3, p2, p3

    .line 124
    .line 125
    if-gt p3, v5, :cond_e

    .line 126
    .line 127
    :cond_d
    move p3, p1

    .line 128
    goto :goto_3

    .line 129
    :cond_e
    return v6

    .line 130
    :cond_f
    :goto_3
    if-ge p3, p4, :cond_1d

    .line 131
    .line 132
    aget-byte p1, p2, p3

    .line 133
    .line 134
    if-ltz p1, :cond_10

    .line 135
    .line 136
    add-int/lit8 p3, p3, 0x1

    .line 137
    .line 138
    goto :goto_3

    .line 139
    :cond_10
    :goto_4
    if-lt p3, p4, :cond_11

    .line 140
    .line 141
    return v2

    .line 142
    :cond_11
    add-int/lit8 p1, p3, 0x1

    .line 143
    .line 144
    aget-byte v7, p2, p3

    .line 145
    .line 146
    if-gez v7, :cond_1c

    .line 147
    .line 148
    if-ge v7, v4, :cond_14

    .line 149
    .line 150
    if-lt p1, p4, :cond_12

    .line 151
    .line 152
    return v7

    .line 153
    :cond_12
    if-lt v7, v1, :cond_13

    .line 154
    .line 155
    add-int/lit8 p3, p3, 0x2

    .line 156
    .line 157
    aget-byte p1, p2, p1

    .line 158
    .line 159
    if-le p1, v5, :cond_10

    .line 160
    .line 161
    :cond_13
    return v6

    .line 162
    :cond_14
    if-ge v7, v0, :cond_19

    .line 163
    .line 164
    add-int/lit8 v8, p4, -0x1

    .line 165
    .line 166
    if-lt p1, v8, :cond_15

    .line 167
    .line 168
    invoke-static {p2, p1, p4}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhe;->zzc([BII)I

    .line 169
    .line 170
    .line 171
    move-result p0

    .line 172
    return p0

    .line 173
    :cond_15
    add-int/lit8 v8, p3, 0x2

    .line 174
    .line 175
    aget-byte p1, p2, p1

    .line 176
    .line 177
    if-gt p1, v5, :cond_18

    .line 178
    .line 179
    if-ne v7, v4, :cond_16

    .line 180
    .line 181
    if-ge p1, v3, :cond_16

    .line 182
    .line 183
    return v6

    .line 184
    :cond_16
    if-ne v7, p0, :cond_17

    .line 185
    .line 186
    if-lt p1, v3, :cond_17

    .line 187
    .line 188
    return v6

    .line 189
    :cond_17
    add-int/lit8 p3, p3, 0x3

    .line 190
    .line 191
    aget-byte p1, p2, v8

    .line 192
    .line 193
    if-le p1, v5, :cond_10

    .line 194
    .line 195
    :cond_18
    return v6

    .line 196
    :cond_19
    add-int/lit8 v8, p4, -0x2

    .line 197
    .line 198
    if-lt p1, v8, :cond_1a

    .line 199
    .line 200
    invoke-static {p2, p1, p4}, Lcom/google/android/gms/internal/mlkit_vision_barcode_bundled/zzhe;->zzc([BII)I

    .line 201
    .line 202
    .line 203
    move-result p0

    .line 204
    return p0

    .line 205
    :cond_1a
    add-int/lit8 v8, p3, 0x2

    .line 206
    .line 207
    aget-byte p1, p2, p1

    .line 208
    .line 209
    if-gt p1, v5, :cond_1b

    .line 210
    .line 211
    shl-int/lit8 v7, v7, 0x1c

    .line 212
    .line 213
    add-int/lit8 p1, p1, 0x70

    .line 214
    .line 215
    add-int/2addr p1, v7

    .line 216
    shr-int/lit8 p1, p1, 0x1e

    .line 217
    .line 218
    if-nez p1, :cond_1b

    .line 219
    .line 220
    add-int/lit8 p1, p3, 0x3

    .line 221
    .line 222
    aget-byte v7, p2, v8

    .line 223
    .line 224
    if-gt v7, v5, :cond_1b

    .line 225
    .line 226
    add-int/lit8 p3, p3, 0x4

    .line 227
    .line 228
    aget-byte p1, p2, p1

    .line 229
    .line 230
    if-le p1, v5, :cond_10

    .line 231
    .line 232
    :cond_1b
    return v6

    .line 233
    :cond_1c
    move p3, p1

    .line 234
    goto :goto_4

    .line 235
    :cond_1d
    return v2
.end method
