.class public final Lcom/facebook/imageutils/TiffUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/imageutils/TiffUtil;

.field public static final TIFF_BYTE_ORDER_BIG_END:I = 0x4d4d002a

.field public static final TIFF_BYTE_ORDER_LITTLE_END:I = 0x49492a00

.field public static final TIFF_TAG_ORIENTATION:I = 0x112

.field public static final TIFF_TYPE_SHORT:I = 0x3


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/imageutils/TiffUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/imageutils/TiffUtil;->INSTANCE:Lcom/facebook/imageutils/TiffUtil;

    .line 7
    .line 8
    return-void
.end method

.method public static final getAutoRotateAngleFromOrientation(I)I
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p0, :cond_3

    .line 3
    .line 4
    const/4 v1, 0x1

    .line 5
    if-eq p0, v1, :cond_3

    .line 6
    .line 7
    const/4 v1, 0x3

    .line 8
    if-eq p0, v1, :cond_2

    .line 9
    .line 10
    const/4 v1, 0x6

    .line 11
    if-eq p0, v1, :cond_1

    .line 12
    .line 13
    const/16 v1, 0x8

    .line 14
    .line 15
    if-eq p0, v1, :cond_0

    .line 16
    .line 17
    return v0

    .line 18
    :cond_0
    const/16 p0, 0x10e

    .line 19
    .line 20
    return p0

    .line 21
    :cond_1
    const/16 p0, 0x5a

    .line 22
    .line 23
    return p0

    .line 24
    :cond_2
    const/16 p0, 0xb4

    .line 25
    .line 26
    return p0

    .line 27
    :cond_3
    return v0
.end method

.method public static final readOrientationFromTIFF(Ljava/io/InputStream;I)I
    .locals 9

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/imageutils/TiffUtil;->INSTANCE:Lcom/facebook/imageutils/TiffUtil;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    const/4 v1, 0x0

    .line 11
    const/4 v2, 0x4

    .line 12
    const/16 v3, 0x8

    .line 13
    .line 14
    if-gt p1, v3, :cond_0

    .line 15
    .line 16
    :goto_0
    move p1, v1

    .line 17
    move v4, p1

    .line 18
    move v6, v4

    .line 19
    goto :goto_2

    .line 20
    :cond_0
    invoke-static {p0, v2, v1}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    const-class v5, Lcom/facebook/imageutils/TiffUtil;

    .line 25
    .line 26
    const v6, 0x49492a00    # 823968.0f

    .line 27
    .line 28
    .line 29
    if-eq v4, v6, :cond_2

    .line 30
    .line 31
    const v6, 0x4d4d002a    # 2.14958752E8f

    .line 32
    .line 33
    .line 34
    if-eq v4, v6, :cond_1

    .line 35
    .line 36
    const-string p1, "Invalid TIFF header"

    .line 37
    .line 38
    invoke-static {v5, p1}, Lgq0;->e(Ljava/lang/Class;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    move v4, v1

    .line 43
    goto :goto_1

    .line 44
    :cond_2
    move v4, v0

    .line 45
    :goto_1
    invoke-static {p0, v2, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 46
    .line 47
    .line 48
    move-result v6

    .line 49
    add-int/lit8 p1, p1, -0x8

    .line 50
    .line 51
    if-lt v6, v3, :cond_3

    .line 52
    .line 53
    add-int/lit8 v7, v6, -0x8

    .line 54
    .line 55
    if-le v7, p1, :cond_4

    .line 56
    .line 57
    :cond_3
    const-string p1, "Invalid offset"

    .line 58
    .line 59
    invoke-static {v5, p1}, Lgq0;->e(Ljava/lang/Class;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    move p1, v1

    .line 63
    :cond_4
    :goto_2
    sub-int/2addr v6, v3

    .line 64
    if-eqz p1, :cond_7

    .line 65
    .line 66
    if-gt v6, p1, :cond_7

    .line 67
    .line 68
    int-to-long v7, v6

    .line 69
    invoke-virtual {p0, v7, v8}, Ljava/io/InputStream;->skip(J)J

    .line 70
    .line 71
    .line 72
    sub-int/2addr p1, v6

    .line 73
    const/16 v3, 0xe

    .line 74
    .line 75
    const/4 v5, 0x2

    .line 76
    if-lt p1, v3, :cond_5

    .line 77
    .line 78
    invoke-static {p0, v5, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 79
    .line 80
    .line 81
    move-result v3

    .line 82
    add-int/lit8 p1, p1, -0x2

    .line 83
    .line 84
    :goto_3
    add-int/lit8 v6, v3, -0x1

    .line 85
    .line 86
    if-lez v3, :cond_5

    .line 87
    .line 88
    const/16 v3, 0xc

    .line 89
    .line 90
    if-lt p1, v3, :cond_5

    .line 91
    .line 92
    invoke-static {p0, v5, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 93
    .line 94
    .line 95
    move-result v3

    .line 96
    add-int/lit8 v7, p1, -0x2

    .line 97
    .line 98
    const/16 v8, 0x112

    .line 99
    .line 100
    if-eq v3, v8, :cond_6

    .line 101
    .line 102
    const-wide/16 v7, 0xa

    .line 103
    .line 104
    invoke-virtual {p0, v7, v8}, Ljava/io/InputStream;->skip(J)J

    .line 105
    .line 106
    .line 107
    add-int/lit8 p1, p1, -0xc

    .line 108
    .line 109
    move v3, v6

    .line 110
    goto :goto_3

    .line 111
    :cond_5
    move v7, v1

    .line 112
    :cond_6
    sget-object p1, Lcom/facebook/imageutils/TiffUtil;->INSTANCE:Lcom/facebook/imageutils/TiffUtil;

    .line 113
    .line 114
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    const/16 p1, 0xa

    .line 118
    .line 119
    if-lt v7, p1, :cond_7

    .line 120
    .line 121
    invoke-static {p0, v5, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 122
    .line 123
    .line 124
    move-result p1

    .line 125
    const/4 v3, 0x3

    .line 126
    if-ne p1, v3, :cond_7

    .line 127
    .line 128
    invoke-static {p0, v2, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 129
    .line 130
    .line 131
    move-result p1

    .line 132
    if-ne p1, v0, :cond_7

    .line 133
    .line 134
    invoke-static {p0, v5, v4}, Lcom/facebook/imageutils/StreamProcessor;->readPackedInt(Ljava/io/InputStream;IZ)I

    .line 135
    .line 136
    .line 137
    move-result p0

    .line 138
    return p0

    .line 139
    :cond_7
    return v1
.end method
