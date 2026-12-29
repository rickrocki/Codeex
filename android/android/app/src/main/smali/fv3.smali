.class public abstract Lfv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Z)Lvb;
    .locals 1

    .line 1
    new-instance v0, Lvb;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p0, v0, Lvb;->a:I

    .line 7
    .line 8
    return-object v0
.end method

.method public static final b(I)Lwb;
    .locals 1

    .line 1
    new-instance v0, Lwb;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p0, v0, Lwb;->a:I

    .line 7
    .line 8
    return-object v0
.end method

.method public static final c()Lxb;
    .locals 3

    .line 1
    new-instance v0, Lxb;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const-wide/16 v1, 0x0

    .line 7
    .line 8
    iput-wide v1, v0, Lxb;->a:J

    .line 9
    .line 10
    return-object v0
.end method

.method public static final d(Ljava/lang/Object;)Lyb;
    .locals 1

    .line 1
    new-instance v0, Lyb;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iput-object p0, v0, Lyb;->a:Ljava/lang/Object;

    .line 7
    .line 8
    return-object v0
.end method

.method public static final e(Lu22;ILw22;)Lcom/margelo/nitro/camera/PixelFormat;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    if-eq p1, p0, :cond_e

    .line 6
    .line 7
    const/4 v0, 0x2

    .line 8
    if-eq p1, v0, :cond_d

    .line 9
    .line 10
    const/4 v0, 0x3

    .line 11
    if-eq p1, v0, :cond_c

    .line 12
    .line 13
    const/16 v0, 0x20

    .line 14
    .line 15
    if-eq p1, v0, :cond_b

    .line 16
    .line 17
    const/16 v0, 0x36

    .line 18
    .line 19
    if-eq p1, v0, :cond_9

    .line 20
    .line 21
    const/16 v0, 0x3c

    .line 22
    .line 23
    if-eq p1, v0, :cond_7

    .line 24
    .line 25
    const/16 v0, 0x101

    .line 26
    .line 27
    if-eq p1, v0, :cond_6

    .line 28
    .line 29
    const v0, 0x44363159

    .line 30
    .line 31
    .line 32
    if-eq p1, v0, :cond_5

    .line 33
    .line 34
    const/16 v0, 0x22

    .line 35
    .line 36
    if-eq p1, v0, :cond_4

    .line 37
    .line 38
    const/16 v0, 0x23

    .line 39
    .line 40
    if-eq p1, v0, :cond_2

    .line 41
    .line 42
    packed-switch p1, :pswitch_data_0

    .line 43
    .line 44
    .line 45
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/camera/PixelFormat;

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_0
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGBA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_1
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_2
    sget-object p1, Lv22;->a:[I

    .line 55
    .line 56
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    aget p1, p1, p2

    .line 61
    .line 62
    if-ne p1, p0, :cond_0

    .line 63
    .line 64
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 65
    .line 66
    return-object p0

    .line 67
    :cond_0
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_444_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 68
    .line 69
    return-object p0

    .line 70
    :pswitch_3
    sget-object p1, Lv22;->a:[I

    .line 71
    .line 72
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    aget p1, p1, p2

    .line 77
    .line 78
    if-ne p1, p0, :cond_1

    .line 79
    .line 80
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 81
    .line 82
    return-object p0

    .line 83
    :cond_1
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 84
    .line 85
    return-object p0

    .line 86
    :pswitch_4
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_PACKED96_12_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 87
    .line 88
    return-object p0

    .line 89
    :cond_2
    sget-object p1, Lv22;->a:[I

    .line 90
    .line 91
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 92
    .line 93
    .line 94
    move-result p2

    .line 95
    aget p1, p1, p2

    .line 96
    .line 97
    if-ne p1, p0, :cond_3

    .line 98
    .line 99
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 100
    .line 101
    return-object p0

    .line 102
    :cond_3
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_8_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 103
    .line 104
    return-object p0

    .line 105
    :cond_4
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->PRIVATE:Lcom/margelo/nitro/camera/PixelFormat;

    .line 106
    .line 107
    return-object p0

    .line 108
    :cond_5
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 109
    .line 110
    return-object p0

    .line 111
    :cond_6
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->DEPTH_POINT_CLOUD_32_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 112
    .line 113
    return-object p0

    .line 114
    :cond_7
    sget-object p1, Lv22;->a:[I

    .line 115
    .line 116
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 117
    .line 118
    .line 119
    move-result p2

    .line 120
    aget p1, p1, p2

    .line 121
    .line 122
    if-ne p1, p0, :cond_8

    .line 123
    .line 124
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 125
    .line 126
    return-object p0

    .line 127
    :cond_8
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_422_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 128
    .line 129
    return-object p0

    .line 130
    :cond_9
    sget-object p1, Lv22;->a:[I

    .line 131
    .line 132
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 133
    .line 134
    .line 135
    move-result p2

    .line 136
    aget p1, p1, p2

    .line 137
    .line 138
    if-ne p1, p0, :cond_a

    .line 139
    .line 140
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_VIDEO:Lcom/margelo/nitro/camera/PixelFormat;

    .line 141
    .line 142
    return-object p0

    .line 143
    :cond_a
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->YUV_420_10_BIT_FULL:Lcom/margelo/nitro/camera/PixelFormat;

    .line 144
    .line 145
    return-object p0

    .line 146
    :cond_b
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RAW_BAYER_UNPACKED_16_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 147
    .line 148
    return-object p0

    .line 149
    :cond_c
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 150
    .line 151
    return-object p0

    .line 152
    :cond_d
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGB_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 153
    .line 154
    return-object p0

    .line 155
    :cond_e
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->RGB_RGBA_8_BIT:Lcom/margelo/nitro/camera/PixelFormat;

    .line 156
    .line 157
    return-object p0

    .line 158
    nop

    .line 159
    :pswitch_data_0
    .packed-switch 0x26
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
