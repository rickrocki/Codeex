.class public abstract Lag1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:[I

.field public static final b:[Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    new-array v1, v0, [I

    .line 3
    .line 4
    sput-object v1, Lag1;->a:[I

    .line 5
    .line 6
    new-array v0, v0, [Ljava/lang/Object;

    .line 7
    .line 8
    sput-object v0, Lag1;->b:[Ljava/lang/Object;

    .line 9
    .line 10
    return-void
.end method

.method public static a(FLjava/lang/Float;)Z
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    cmpl-float p0, p1, p0

    .line 8
    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public static b(Ljava/lang/Object;Ljava/lang/Object;)Z
    .locals 0

    .line 1
    if-nez p0, :cond_1

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_1
    invoke-virtual {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public static final c(II[I)I
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    add-int/lit8 p0, p0, -0x1

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    :goto_0
    if-gt v0, p0, :cond_2

    .line 8
    .line 9
    add-int v1, v0, p0

    .line 10
    .line 11
    ushr-int/lit8 v1, v1, 0x1

    .line 12
    .line 13
    aget v2, p2, v1

    .line 14
    .line 15
    if-ge v2, p1, :cond_0

    .line 16
    .line 17
    add-int/lit8 v0, v1, 0x1

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    if-le v2, p1, :cond_1

    .line 21
    .line 22
    add-int/lit8 p0, v1, -0x1

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_1
    return v1

    .line 26
    :cond_2
    not-int p0, v0

    .line 27
    return p0
.end method

.method public static final d([JIJ)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    add-int/lit8 p1, p1, -0x1

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    :goto_0
    if-gt v0, p1, :cond_2

    .line 8
    .line 9
    add-int v1, v0, p1

    .line 10
    .line 11
    ushr-int/lit8 v1, v1, 0x1

    .line 12
    .line 13
    aget-wide v2, p0, v1

    .line 14
    .line 15
    cmp-long v2, v2, p2

    .line 16
    .line 17
    if-gez v2, :cond_0

    .line 18
    .line 19
    add-int/lit8 v0, v1, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    if-lez v2, :cond_1

    .line 23
    .line 24
    add-int/lit8 p1, v1, -0x1

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_1
    return v1

    .line 28
    :cond_2
    not-int p0, v0

    .line 29
    return p0
.end method

.method public static final e(I)I
    .locals 5

    .line 1
    const/4 v0, 0x4

    .line 2
    const/16 v1, 0x10

    .line 3
    .line 4
    if-eq p0, v0, :cond_7

    .line 5
    .line 6
    const/16 v0, 0x14

    .line 7
    .line 8
    if-eq p0, v0, :cond_7

    .line 9
    .line 10
    const/16 v0, 0x20

    .line 11
    .line 12
    if-eq p0, v0, :cond_7

    .line 13
    .line 14
    const/16 v2, 0x23

    .line 15
    .line 16
    const/16 v3, 0xc

    .line 17
    .line 18
    if-eq p0, v2, :cond_6

    .line 19
    .line 20
    const/16 v2, 0x1002

    .line 21
    .line 22
    if-eq p0, v2, :cond_5

    .line 23
    .line 24
    const v2, 0x20203859

    .line 25
    .line 26
    .line 27
    const/16 v4, 0x8

    .line 28
    .line 29
    if-eq p0, v2, :cond_4

    .line 30
    .line 31
    const v2, 0x20363159

    .line 32
    .line 33
    .line 34
    if-eq p0, v2, :cond_3

    .line 35
    .line 36
    const v2, 0x32315659

    .line 37
    .line 38
    .line 39
    if-eq p0, v2, :cond_2

    .line 40
    .line 41
    const v2, 0x44363159

    .line 42
    .line 43
    .line 44
    if-eq p0, v2, :cond_1

    .line 45
    .line 46
    if-eq p0, v1, :cond_1

    .line 47
    .line 48
    const/16 v2, 0x11

    .line 49
    .line 50
    if-eq p0, v2, :cond_0

    .line 51
    .line 52
    const/16 v2, 0x18

    .line 53
    .line 54
    packed-switch p0, :pswitch_data_0

    .line 55
    .line 56
    .line 57
    const/16 v3, 0x40

    .line 58
    .line 59
    packed-switch p0, :pswitch_data_1

    .line 60
    .line 61
    .line 62
    const/4 p0, -0x1

    .line 63
    return p0

    .line 64
    :pswitch_0
    return v0

    .line 65
    :pswitch_1
    return v3

    .line 66
    :pswitch_2
    return v0

    .line 67
    :pswitch_3
    return v1

    .line 68
    :pswitch_4
    return v4

    .line 69
    :pswitch_5
    return v2

    .line 70
    :pswitch_6
    return v4

    .line 71
    :pswitch_7
    return v3

    .line 72
    :pswitch_8
    return v0

    .line 73
    :pswitch_9
    return v1

    .line 74
    :pswitch_a
    return v0

    .line 75
    :pswitch_b
    return v2

    .line 76
    :pswitch_c
    return v1

    .line 77
    :pswitch_d
    return v3

    .line 78
    :pswitch_e
    const/16 p0, 0xa

    .line 79
    .line 80
    return p0

    .line 81
    :cond_0
    return v3

    .line 82
    :cond_1
    return v1

    .line 83
    :cond_2
    return v3

    .line 84
    :cond_3
    return v1

    .line 85
    :cond_4
    return v4

    .line 86
    :cond_5
    return v1

    .line 87
    :cond_6
    return v3

    .line 88
    :cond_7
    return v1

    .line 89
    :pswitch_data_0
    .packed-switch 0x25
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_b
        :pswitch_a
    .end packed-switch

    .line 90
    .line 91
    .line 92
    .line 93
    .line 94
    .line 95
    .line 96
    .line 97
    .line 98
    .line 99
    .line 100
    .line 101
    .line 102
    .line 103
    .line 104
    .line 105
    :pswitch_data_1
    .packed-switch 0x30
        :pswitch_9
        :pswitch_8
        :pswitch_8
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static final f(III)J
    .locals 5

    .line 1
    invoke-static {p0}, Lag1;->e(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-gtz v0, :cond_0

    .line 6
    .line 7
    const/16 v1, 0x101

    .line 8
    .line 9
    if-ne p0, v1, :cond_0

    .line 10
    .line 11
    const/16 v0, 0x10

    .line 12
    .line 13
    :cond_0
    const-wide/16 v1, 0x8

    .line 14
    .line 15
    if-gtz v0, :cond_2

    .line 16
    .line 17
    const/16 v3, 0x21

    .line 18
    .line 19
    if-eq p0, v3, :cond_1

    .line 20
    .line 21
    const/16 v3, 0x100

    .line 22
    .line 23
    if-eq p0, v3, :cond_1

    .line 24
    .line 25
    const v3, 0x48454946

    .line 26
    .line 27
    .line 28
    if-eq p0, v3, :cond_1

    .line 29
    .line 30
    const v3, 0x69656963

    .line 31
    .line 32
    .line 33
    if-eq p0, v3, :cond_1

    .line 34
    .line 35
    const/16 v3, 0x1005

    .line 36
    .line 37
    if-eq p0, v3, :cond_1

    .line 38
    .line 39
    const/16 v3, 0x1006

    .line 40
    .line 41
    if-eq p0, v3, :cond_1

    .line 42
    .line 43
    const/16 v3, 0x22

    .line 44
    .line 45
    if-ne p0, v3, :cond_2

    .line 46
    .line 47
    const/16 p0, 0x23

    .line 48
    .line 49
    invoke-static {p0}, Lag1;->e(I)I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    goto :goto_0

    .line 54
    :cond_1
    mul-int/lit8 p1, p1, 0x18

    .line 55
    .line 56
    int-to-long p0, p1

    .line 57
    int-to-long v3, p2

    .line 58
    mul-long/2addr p0, v3

    .line 59
    div-long/2addr p0, v1

    .line 60
    const-wide/16 v0, 0x4

    .line 61
    .line 62
    div-long/2addr p0, v0

    .line 63
    return-wide p0

    .line 64
    :cond_2
    :goto_0
    const/4 p0, 0x0

    .line 65
    invoke-static {v0, p0}, Ljava/lang/Math;->max(II)I

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    mul-int/2addr p0, p1

    .line 70
    int-to-long p0, p0

    .line 71
    int-to-long v3, p2

    .line 72
    mul-long/2addr p0, v3

    .line 73
    div-long/2addr p0, v1

    .line 74
    return-wide p0
.end method

.method public static g(II)I
    .locals 0

    .line 1
    if-ge p0, p1, :cond_0

    .line 2
    .line 3
    const/4 p0, -0x1

    .line 4
    return p0

    .line 5
    :cond_0
    if-ne p0, p1, :cond_1

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_1
    const/4 p0, 0x1

    .line 10
    return p0
.end method

.method public static final h(I)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, -0x3

    .line 2
    if-eq p0, v0, :cond_b

    .line 3
    .line 4
    const/4 v0, -0x2

    .line 5
    if-eq p0, v0, :cond_a

    .line 6
    .line 7
    const/4 v0, -0x1

    .line 8
    if-eq p0, v0, :cond_9

    .line 9
    .line 10
    if-eqz p0, :cond_8

    .line 11
    .line 12
    const/16 v0, 0x10

    .line 13
    .line 14
    if-eq p0, v0, :cond_7

    .line 15
    .line 16
    const/16 v1, 0x11

    .line 17
    .line 18
    if-eq p0, v1, :cond_6

    .line 19
    .line 20
    const/16 v1, 0x100

    .line 21
    .line 22
    if-eq p0, v1, :cond_5

    .line 23
    .line 24
    const/16 v1, 0x101

    .line 25
    .line 26
    if-eq p0, v1, :cond_4

    .line 27
    .line 28
    const/16 v1, 0x1002

    .line 29
    .line 30
    if-eq p0, v1, :cond_3

    .line 31
    .line 32
    const/16 v1, 0x1003

    .line 33
    .line 34
    if-eq p0, v1, :cond_2

    .line 35
    .line 36
    const/16 v1, 0x1005

    .line 37
    .line 38
    if-eq p0, v1, :cond_1

    .line 39
    .line 40
    const/16 v1, 0x1006

    .line 41
    .line 42
    if-eq p0, v1, :cond_0

    .line 43
    .line 44
    sparse-switch p0, :sswitch_data_0

    .line 45
    .line 46
    .line 47
    packed-switch p0, :pswitch_data_0

    .line 48
    .line 49
    .line 50
    packed-switch p0, :pswitch_data_1

    .line 51
    .line 52
    .line 53
    invoke-static {v0}, Lcy3;->a(I)V

    .line 54
    .line 55
    .line 56
    invoke-static {p0, v0}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    const-string v0, "UNKNOWN("

    .line 64
    .line 65
    const-string v1, ")"

    .line 66
    .line 67
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0

    .line 72
    :pswitch_0
    const-string p0, "YCBCR_P210"

    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_1
    const-string p0, "RGBA_10101010"

    .line 76
    .line 77
    return-object p0

    .line 78
    :pswitch_2
    const-string p0, "RG_1616"

    .line 79
    .line 80
    return-object p0

    .line 81
    :pswitch_3
    const-string p0, "R_16"

    .line 82
    .line 83
    return-object p0

    .line 84
    :pswitch_4
    const-string p0, "R_8"

    .line 85
    .line 86
    return-object p0

    .line 87
    :pswitch_5
    const-string p0, "HSV_888"

    .line 88
    .line 89
    return-object p0

    .line 90
    :pswitch_6
    const-string p0, "YCBCR_P010"

    .line 91
    .line 92
    return-object p0

    .line 93
    :pswitch_7
    const-string p0, "S_UI8"

    .line 94
    .line 95
    return-object p0

    .line 96
    :pswitch_8
    const-string p0, "DS_FP32UI8"

    .line 97
    .line 98
    return-object p0

    .line 99
    :pswitch_9
    const-string p0, "D_FP32"

    .line 100
    .line 101
    return-object p0

    .line 102
    :pswitch_a
    const-string p0, "DS_24UI8"

    .line 103
    .line 104
    return-object p0

    .line 105
    :pswitch_b
    const-string p0, "D_24"

    .line 106
    .line 107
    return-object p0

    .line 108
    :pswitch_c
    const-string p0, "D_16"

    .line 109
    .line 110
    return-object p0

    .line 111
    :pswitch_d
    const-string p0, "FLEX_RGBA_8888"

    .line 112
    .line 113
    return-object p0

    .line 114
    :pswitch_e
    const-string p0, "FLEX_RGB_888"

    .line 115
    .line 116
    return-object p0

    .line 117
    :pswitch_f
    const-string p0, "YUV_444_888"

    .line 118
    .line 119
    return-object p0

    .line 120
    :pswitch_10
    const-string p0, "YUV_422_888"

    .line 121
    .line 122
    return-object p0

    .line 123
    :pswitch_11
    const-string p0, "RAW12"

    .line 124
    .line 125
    return-object p0

    .line 126
    :pswitch_12
    const-string p0, "RAW10"

    .line 127
    .line 128
    return-object p0

    .line 129
    :pswitch_13
    const-string p0, "RAW_PRIVATE"

    .line 130
    .line 131
    return-object p0

    .line 132
    :pswitch_14
    const-string p0, "YUV_420_888"

    .line 133
    .line 134
    return-object p0

    .line 135
    :pswitch_15
    const-string p0, "PRIVATE"

    .line 136
    .line 137
    return-object p0

    .line 138
    :pswitch_16
    const-string p0, "BLOB"

    .line 139
    .line 140
    return-object p0

    .line 141
    :pswitch_17
    const-string p0, "RAW_SENSOR"

    .line 142
    .line 143
    return-object p0

    .line 144
    :sswitch_0
    const-string p0, "DEPTH_JPEG"

    .line 145
    .line 146
    return-object p0

    .line 147
    :sswitch_1
    const-string p0, "HEIC"

    .line 148
    .line 149
    return-object p0

    .line 150
    :sswitch_2
    const-string p0, "DEPTH16"

    .line 151
    .line 152
    return-object p0

    .line 153
    :sswitch_3
    const-string p0, "YV12"

    .line 154
    .line 155
    return-object p0

    .line 156
    :sswitch_4
    const-string p0, "Y16"

    .line 157
    .line 158
    return-object p0

    .line 159
    :sswitch_5
    const-string p0, "Y8"

    .line 160
    .line 161
    return-object p0

    .line 162
    :sswitch_6
    const-string p0, "YUY2"

    .line 163
    .line 164
    return-object p0

    .line 165
    :sswitch_7
    const-string p0, "RGB_565"

    .line 166
    .line 167
    return-object p0

    .line 168
    :cond_0
    const-string p0, "HEIC_ULTRAHDR"

    .line 169
    .line 170
    return-object p0

    .line 171
    :cond_1
    const-string p0, "JPEG_R"

    .line 172
    .line 173
    return-object p0

    .line 174
    :cond_2
    const-string p0, "RAW_DEPTH10"

    .line 175
    .line 176
    return-object p0

    .line 177
    :cond_3
    const-string p0, "RAW_DEPTH"

    .line 178
    .line 179
    return-object p0

    .line 180
    :cond_4
    const-string p0, "DEPTH_POINT_CLOUD"

    .line 181
    .line 182
    return-object p0

    .line 183
    :cond_5
    const-string p0, "JPEG"

    .line 184
    .line 185
    return-object p0

    .line 186
    :cond_6
    const-string p0, "NV21"

    .line 187
    .line 188
    return-object p0

    .line 189
    :cond_7
    const-string p0, "NV16"

    .line 190
    .line 191
    return-object p0

    .line 192
    :cond_8
    const-string p0, "UNKNOWN"

    .line 193
    .line 194
    return-object p0

    .line 195
    :cond_9
    const-string p0, "OPAQUE"

    .line 196
    .line 197
    return-object p0

    .line 198
    :cond_a
    const-string p0, "TRANSPARENT"

    .line 199
    .line 200
    return-object p0

    .line 201
    :cond_b
    const-string p0, "TRANSLUCENT"

    .line 202
    .line 203
    return-object p0

    .line 204
    nop

    .line 205
    :sswitch_data_0
    .sparse-switch
        0x4 -> :sswitch_7
        0x14 -> :sswitch_6
        0x20203859 -> :sswitch_5
        0x20363159 -> :sswitch_4
        0x32315659 -> :sswitch_3
        0x44363159 -> :sswitch_2
        0x48454946 -> :sswitch_1
        0x69656963 -> :sswitch_0
    .end sparse-switch

    .line 206
    .line 207
    .line 208
    .line 209
    .line 210
    .line 211
    .line 212
    .line 213
    .line 214
    .line 215
    .line 216
    .line 217
    .line 218
    .line 219
    .line 220
    .line 221
    .line 222
    .line 223
    .line 224
    .line 225
    .line 226
    .line 227
    .line 228
    .line 229
    .line 230
    .line 231
    .line 232
    .line 233
    .line 234
    .line 235
    .line 236
    .line 237
    .line 238
    .line 239
    :pswitch_data_0
    .packed-switch 0x20
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
    .end packed-switch

    .line 240
    .line 241
    .line 242
    .line 243
    .line 244
    .line 245
    .line 246
    .line 247
    .line 248
    .line 249
    .line 250
    .line 251
    .line 252
    .line 253
    .line 254
    .line 255
    .line 256
    .line 257
    .line 258
    .line 259
    .line 260
    .line 261
    .line 262
    .line 263
    .line 264
    .line 265
    :pswitch_data_1
    .packed-switch 0x30
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static i(Ljava/lang/RuntimeException;Ljava/lang/String;)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Throwable;->getStackTrace()[Ljava/lang/StackTraceElement;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    array-length v1, v0

    .line 6
    const/4 v2, -0x1

    .line 7
    const/4 v3, 0x0

    .line 8
    :goto_0
    if-ge v3, v1, :cond_1

    .line 9
    .line 10
    aget-object v4, v0, v3

    .line 11
    .line 12
    invoke-virtual {v4}, Ljava/lang/StackTraceElement;->getClassName()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    invoke-virtual {p1, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v4

    .line 20
    if-eqz v4, :cond_0

    .line 21
    .line 22
    move v2, v3

    .line 23
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 27
    .line 28
    invoke-static {v0, v2, v1}, Ljava/util/Arrays;->copyOfRange([Ljava/lang/Object;II)[Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    check-cast p1, [Ljava/lang/StackTraceElement;

    .line 33
    .line 34
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->setStackTrace([Ljava/lang/StackTraceElement;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public static j(Ljava/lang/String;)V
    .locals 2

    .line 1
    const-string v0, "lateinit property "

    .line 2
    .line 3
    const-string v1, " has not been initialized"

    .line 4
    .line 5
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    new-instance v0, Lqh;

    .line 10
    .line 11
    invoke-direct {v0, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-class p0, Lag1;

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-static {v0, p0}, Lag1;->i(Ljava/lang/RuntimeException;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    throw v0
.end method
