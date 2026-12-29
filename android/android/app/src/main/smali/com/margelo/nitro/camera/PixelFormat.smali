.class public final enum Lcom/margelo/nitro/camera/PixelFormat;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/margelo/nitro/camera/PixelFormat;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/margelo/nitro/camera/PixelFormat;

.field public static final Companion:Lu22;

.field public static final enum DEPTH_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum DEPTH_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum DISPARITY_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum DISPARITY_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum PRIVATE:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum RAW_BAYER_PACKED96_12_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum RAW_BAYER_UNPACKED_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum RGB_BGRA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum RGB_RGBA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum UNKNOWN:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_420_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_420_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_420_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_420_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_422_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_422_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_422_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_422_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_444_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

.field public static final enum YUV_444_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;


# instance fields
.field private final value:I


# direct methods
.method private static final synthetic $values()[Lcom/margelo/nitro/camera/PixelFormat;
    .locals 23

    .line 1
    sget-object v1, Lcom/margelo/nitro/camera/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    sget-object v2, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 4
    .line 5
    sget-object v3, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 6
    .line 7
    sget-object v4, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 8
    .line 9
    sget-object v5, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 10
    .line 11
    sget-object v6, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 12
    .line 13
    sget-object v7, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 14
    .line 15
    sget-object v8, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 16
    .line 17
    sget-object v9, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 18
    .line 19
    sget-object v10, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 20
    .line 21
    sget-object v11, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 22
    .line 23
    sget-object v12, Lcom/margelo/nitro/camera/PixelFormat;->RGB_BGRA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 24
    .line 25
    sget-object v13, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGBA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 26
    .line 27
    sget-object v14, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 28
    .line 29
    sget-object v15, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_PACKED96_12_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 30
    .line 31
    sget-object v16, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_UNPACKED_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 32
    .line 33
    sget-object v17, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 34
    .line 35
    sget-object v18, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 36
    .line 37
    sget-object v19, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 38
    .line 39
    sget-object v20, Lcom/margelo/nitro/camera/PixelFormat;->DISPARITY_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 40
    .line 41
    sget-object v21, Lcom/margelo/nitro/camera/PixelFormat;->DISPARITY_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 42
    .line 43
    sget-object v22, Lcom/margelo/nitro/camera/PixelFormat;->PRIVATE:Lcom/margelo/nitro/camera/PixelFormat;

    .line 44
    .line 45
    filled-new-array/range {v1 .. v22}, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    const-string v1, "UNKNOWN"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/PixelFormat;

    .line 10
    .line 11
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 12
    .line 13
    const-string v1, "YUV_420_8_BIT_VIDEO"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 20
    .line 21
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 22
    .line 23
    const-string v1, "YUV_420_8_BIT_FULL"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 30
    .line 31
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 32
    .line 33
    const-string v1, "YUV_420_10_BIT_VIDEO"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 40
    .line 41
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 42
    .line 43
    const-string v1, "YUV_420_10_BIT_FULL"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 50
    .line 51
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 52
    .line 53
    const-string v1, "YUV_422_8_BIT_VIDEO"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 60
    .line 61
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 62
    .line 63
    const-string v1, "YUV_422_8_BIT_FULL"

    .line 64
    .line 65
    const/4 v2, 0x6

    .line 66
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 70
    .line 71
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 72
    .line 73
    const-string v1, "YUV_422_10_BIT_VIDEO"

    .line 74
    .line 75
    const/4 v2, 0x7

    .line 76
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 77
    .line 78
    .line 79
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 80
    .line 81
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 82
    .line 83
    const-string v1, "YUV_422_10_BIT_FULL"

    .line 84
    .line 85
    const/16 v2, 0x8

    .line 86
    .line 87
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 88
    .line 89
    .line 90
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 91
    .line 92
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 93
    .line 94
    const-string v1, "YUV_444_8_BIT_VIDEO"

    .line 95
    .line 96
    const/16 v2, 0x9

    .line 97
    .line 98
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 99
    .line 100
    .line 101
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 102
    .line 103
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 104
    .line 105
    const-string v1, "YUV_444_8_BIT_FULL"

    .line 106
    .line 107
    const/16 v2, 0xa

    .line 108
    .line 109
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 110
    .line 111
    .line 112
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 113
    .line 114
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 115
    .line 116
    const-string v1, "RGB_BGRA_8_BIT"

    .line 117
    .line 118
    const/16 v2, 0xb

    .line 119
    .line 120
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 121
    .line 122
    .line 123
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_BGRA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 124
    .line 125
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 126
    .line 127
    const-string v1, "RGB_RGBA_8_BIT"

    .line 128
    .line 129
    const/16 v2, 0xc

    .line 130
    .line 131
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 132
    .line 133
    .line 134
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGBA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 135
    .line 136
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 137
    .line 138
    const-string v1, "RGB_RGB_8_BIT"

    .line 139
    .line 140
    const/16 v2, 0xd

    .line 141
    .line 142
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 143
    .line 144
    .line 145
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 146
    .line 147
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 148
    .line 149
    const-string v1, "RAW_BAYER_PACKED96_12_BIT"

    .line 150
    .line 151
    const/16 v2, 0xe

    .line 152
    .line 153
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 154
    .line 155
    .line 156
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_PACKED96_12_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 157
    .line 158
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 159
    .line 160
    const-string v1, "RAW_BAYER_UNPACKED_16_BIT"

    .line 161
    .line 162
    const/16 v2, 0xf

    .line 163
    .line 164
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 165
    .line 166
    .line 167
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_UNPACKED_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 168
    .line 169
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 170
    .line 171
    const-string v1, "DEPTH_16_BIT"

    .line 172
    .line 173
    const/16 v2, 0x10

    .line 174
    .line 175
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 176
    .line 177
    .line 178
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 179
    .line 180
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 181
    .line 182
    const-string v1, "DEPTH_32_BIT"

    .line 183
    .line 184
    const/16 v2, 0x11

    .line 185
    .line 186
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 187
    .line 188
    .line 189
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 190
    .line 191
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 192
    .line 193
    const-string v1, "DEPTH_POINT_CLOUD_32_BIT"

    .line 194
    .line 195
    const/16 v2, 0x12

    .line 196
    .line 197
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 198
    .line 199
    .line 200
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 201
    .line 202
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 203
    .line 204
    const-string v1, "DISPARITY_16_BIT"

    .line 205
    .line 206
    const/16 v2, 0x13

    .line 207
    .line 208
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 209
    .line 210
    .line 211
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->DISPARITY_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 212
    .line 213
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 214
    .line 215
    const-string v1, "DISPARITY_32_BIT"

    .line 216
    .line 217
    const/16 v2, 0x14

    .line 218
    .line 219
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 220
    .line 221
    .line 222
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->DISPARITY_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 223
    .line 224
    new-instance v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 225
    .line 226
    const-string v1, "PRIVATE"

    .line 227
    .line 228
    const/16 v2, 0x15

    .line 229
    .line 230
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/PixelFormat;-><init>(Ljava/lang/String;II)V

    .line 231
    .line 232
    .line 233
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->PRIVATE:Lcom/margelo/nitro/camera/PixelFormat;

    .line 234
    .line 235
    invoke-static {}, Lcom/margelo/nitro/camera/PixelFormat;->$values()[Lcom/margelo/nitro/camera/PixelFormat;

    .line 236
    .line 237
    .line 238
    move-result-object v0

    .line 239
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/PixelFormat;

    .line 240
    .line 241
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 242
    .line 243
    .line 244
    move-result-object v0

    .line 245
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 246
    .line 247
    new-instance v0, Lu22;

    .line 248
    .line 249
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 250
    .line 251
    .line 252
    sput-object v0, Lcom/margelo/nitro/camera/PixelFormat;->Companion:Lu22;

    .line 253
    .line 254
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;II)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput p3, p0, Lcom/margelo/nitro/camera/PixelFormat;->value:I

    .line 5
    .line 6
    return-void
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/PixelFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/margelo/nitro/camera/PixelFormat;
    .locals 1

    .line 1
    const-class v0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/PixelFormat;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/margelo/nitro/camera/PixelFormat;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/PixelFormat;->$VALUES:[Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getValue()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/margelo/nitro/camera/PixelFormat;->value:I

    .line 2
    .line 3
    return p0
.end method
