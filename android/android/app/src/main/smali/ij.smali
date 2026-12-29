.class public abstract Lij;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Ljava/util/Map;


# direct methods
.method static constructor <clinit>()V
    .locals 17

    .line 1
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->ARGB:Lcom/margelo/nitro/image/PixelFormat;

    .line 2
    .line 3
    new-instance v1, Lut2;

    .line 4
    .line 5
    const/4 v5, 0x0

    .line 6
    const/4 v6, 0x4

    .line 7
    const/4 v2, 0x1

    .line 8
    const/4 v3, 0x2

    .line 9
    const/4 v4, 0x3

    .line 10
    invoke-direct/range {v1 .. v6}, Lut2;-><init>(IIIII)V

    .line 11
    .line 12
    .line 13
    new-instance v2, Li12;

    .line 14
    .line 15
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->BGRA:Lcom/margelo/nitro/image/PixelFormat;

    .line 19
    .line 20
    new-instance v3, Lut2;

    .line 21
    .line 22
    const/4 v7, 0x3

    .line 23
    const/4 v8, 0x4

    .line 24
    const/4 v4, 0x2

    .line 25
    const/4 v5, 0x1

    .line 26
    const/4 v6, 0x0

    .line 27
    invoke-direct/range {v3 .. v8}, Lut2;-><init>(IIIII)V

    .line 28
    .line 29
    .line 30
    new-instance v1, Li12;

    .line 31
    .line 32
    invoke-direct {v1, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->ABGR:Lcom/margelo/nitro/image/PixelFormat;

    .line 36
    .line 37
    new-instance v3, Lut2;

    .line 38
    .line 39
    const/4 v7, 0x0

    .line 40
    const/4 v4, 0x3

    .line 41
    const/4 v5, 0x2

    .line 42
    const/4 v6, 0x1

    .line 43
    invoke-direct/range {v3 .. v8}, Lut2;-><init>(IIIII)V

    .line 44
    .line 45
    .line 46
    new-instance v4, Li12;

    .line 47
    .line 48
    invoke-direct {v4, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->RGBA:Lcom/margelo/nitro/image/PixelFormat;

    .line 52
    .line 53
    new-instance v5, Lut2;

    .line 54
    .line 55
    const/4 v9, 0x3

    .line 56
    const/4 v10, 0x4

    .line 57
    const/4 v6, 0x0

    .line 58
    const/4 v7, 0x1

    .line 59
    const/4 v8, 0x2

    .line 60
    invoke-direct/range {v5 .. v10}, Lut2;-><init>(IIIII)V

    .line 61
    .line 62
    .line 63
    new-instance v3, Li12;

    .line 64
    .line 65
    invoke-direct {v3, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->XRGB:Lcom/margelo/nitro/image/PixelFormat;

    .line 69
    .line 70
    new-instance v5, Lut2;

    .line 71
    .line 72
    const/4 v9, -0x1

    .line 73
    const/4 v6, 0x1

    .line 74
    const/4 v7, 0x2

    .line 75
    const/4 v8, 0x3

    .line 76
    invoke-direct/range {v5 .. v10}, Lut2;-><init>(IIIII)V

    .line 77
    .line 78
    .line 79
    new-instance v6, Li12;

    .line 80
    .line 81
    invoke-direct {v6, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->BGRX:Lcom/margelo/nitro/image/PixelFormat;

    .line 85
    .line 86
    new-instance v7, Lut2;

    .line 87
    .line 88
    const/4 v11, -0x1

    .line 89
    const/4 v12, 0x4

    .line 90
    const/4 v8, 0x2

    .line 91
    const/4 v9, 0x1

    .line 92
    const/4 v10, 0x0

    .line 93
    invoke-direct/range {v7 .. v12}, Lut2;-><init>(IIIII)V

    .line 94
    .line 95
    .line 96
    new-instance v5, Li12;

    .line 97
    .line 98
    invoke-direct {v5, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->XBGR:Lcom/margelo/nitro/image/PixelFormat;

    .line 102
    .line 103
    new-instance v7, Lut2;

    .line 104
    .line 105
    const/4 v8, 0x3

    .line 106
    const/4 v9, 0x2

    .line 107
    const/4 v10, 0x1

    .line 108
    invoke-direct/range {v7 .. v12}, Lut2;-><init>(IIIII)V

    .line 109
    .line 110
    .line 111
    new-instance v8, Li12;

    .line 112
    .line 113
    invoke-direct {v8, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->RGBX:Lcom/margelo/nitro/image/PixelFormat;

    .line 117
    .line 118
    new-instance v9, Lut2;

    .line 119
    .line 120
    const/4 v13, -0x1

    .line 121
    const/4 v14, 0x4

    .line 122
    const/4 v10, 0x0

    .line 123
    const/4 v11, 0x1

    .line 124
    const/4 v12, 0x2

    .line 125
    invoke-direct/range {v9 .. v14}, Lut2;-><init>(IIIII)V

    .line 126
    .line 127
    .line 128
    new-instance v7, Li12;

    .line 129
    .line 130
    invoke-direct {v7, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 131
    .line 132
    .line 133
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->RGB:Lcom/margelo/nitro/image/PixelFormat;

    .line 134
    .line 135
    new-instance v9, Lut2;

    .line 136
    .line 137
    const/4 v14, 0x3

    .line 138
    invoke-direct/range {v9 .. v14}, Lut2;-><init>(IIIII)V

    .line 139
    .line 140
    .line 141
    new-instance v10, Li12;

    .line 142
    .line 143
    invoke-direct {v10, v0, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 144
    .line 145
    .line 146
    sget-object v0, Lcom/margelo/nitro/image/PixelFormat;->BGR:Lcom/margelo/nitro/image/PixelFormat;

    .line 147
    .line 148
    new-instance v11, Lut2;

    .line 149
    .line 150
    const/4 v15, -0x1

    .line 151
    const/16 v16, 0x3

    .line 152
    .line 153
    const/4 v13, 0x1

    .line 154
    const/4 v14, 0x0

    .line 155
    invoke-direct/range {v11 .. v16}, Lut2;-><init>(IIIII)V

    .line 156
    .line 157
    .line 158
    new-instance v9, Li12;

    .line 159
    .line 160
    invoke-direct {v9, v0, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 161
    .line 162
    .line 163
    move-object v11, v9

    .line 164
    move-object v9, v7

    .line 165
    move-object v7, v5

    .line 166
    move-object v5, v3

    .line 167
    move-object v3, v1

    .line 168
    filled-new-array/range {v2 .. v11}, [Li12;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    sput-object v0, Lij;->a:Ljava/util/Map;

    .line 177
    .line 178
    return-void
.end method

.method public static final a(IIIIZ)I
    .locals 1

    .line 1
    const/16 v0, 0xff

    .line 2
    .line 3
    if-gez p3, :cond_0

    .line 4
    .line 5
    move p3, v0

    .line 6
    :cond_0
    if-nez p4, :cond_1

    .line 7
    .line 8
    if-eq p3, v0, :cond_1

    .line 9
    .line 10
    mul-int/2addr p0, p3

    .line 11
    add-int/lit8 p0, p0, 0x7f

    .line 12
    .line 13
    div-int/2addr p0, v0

    .line 14
    :cond_1
    if-nez p4, :cond_2

    .line 15
    .line 16
    if-eq p3, v0, :cond_2

    .line 17
    .line 18
    mul-int/2addr p1, p3

    .line 19
    add-int/lit8 p1, p1, 0x7f

    .line 20
    .line 21
    div-int/2addr p1, v0

    .line 22
    :cond_2
    if-nez p4, :cond_3

    .line 23
    .line 24
    if-eq p3, v0, :cond_3

    .line 25
    .line 26
    mul-int/2addr p2, p3

    .line 27
    add-int/lit8 p2, p2, 0x7f

    .line 28
    .line 29
    div-int/2addr p2, v0

    .line 30
    :cond_3
    shl-int/lit8 p3, p3, 0x18

    .line 31
    .line 32
    shl-int/lit8 p2, p2, 0x10

    .line 33
    .line 34
    or-int/2addr p3, p2

    .line 35
    shl-int/lit8 p1, p1, 0x8

    .line 36
    .line 37
    or-int/2addr p3, p1

    .line 38
    or-int/2addr p3, p0

    .line 39
    return p3
.end method
