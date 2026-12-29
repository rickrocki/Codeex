.class public final Lcom/facebook/react/uimanager/FilterHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/FilterHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/FilterHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic createBlurEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createBlurEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createBrightnessColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 1

    .line 1
    new-instance p0, Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/ColorMatrix;-><init>()V

    .line 4
    .line 5
    .line 6
    const/high16 v0, 0x3f800000    # 1.0f

    .line 7
    .line 8
    invoke-virtual {p0, p1, p1, p1, v0}, Landroid/graphics/ColorMatrix;->setScale(FFFF)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method

.method public static synthetic createBrightnessEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createBrightnessEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    new-instance p0, Landroid/graphics/ColorMatrixColorFilter;

    .line 4
    .line 5
    invoke-direct {p0, p1}, Landroid/graphics/ColorMatrixColorFilter;-><init>(Landroid/graphics/ColorMatrix;)V

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lpe0;->h(Landroid/graphics/ColorMatrixColorFilter;)Landroid/graphics/RenderEffect;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    new-instance p0, Landroid/graphics/ColorMatrixColorFilter;

    .line 17
    .line 18
    invoke-direct {p0, p1}, Landroid/graphics/ColorMatrixColorFilter;-><init>(Landroid/graphics/ColorMatrix;)V

    .line 19
    .line 20
    .line 21
    invoke-static {p0, p2}, Lpe0;->i(Landroid/graphics/ColorMatrixColorFilter;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    return-object p0
.end method

.method public static synthetic createColorMatrixEffect$default(Lcom/facebook/react/uimanager/FilterHelper;Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createContrastColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 4

    .line 1
    const/high16 p0, 0x40000000    # 2.0f

    .line 2
    .line 3
    div-float p0, p1, p0

    .line 4
    .line 5
    neg-float p0, p0

    .line 6
    const/high16 v0, 0x3f000000    # 0.5f

    .line 7
    .line 8
    add-float/2addr p0, v0

    .line 9
    const/high16 v0, 0x437f0000    # 255.0f

    .line 10
    .line 11
    mul-float/2addr p0, v0

    .line 12
    new-instance v0, Landroid/graphics/ColorMatrix;

    .line 13
    .line 14
    const/16 v1, 0x14

    .line 15
    .line 16
    new-array v1, v1, [F

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    aput p1, v1, v2

    .line 20
    .line 21
    const/4 v2, 0x1

    .line 22
    const/4 v3, 0x0

    .line 23
    aput v3, v1, v2

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    aput v3, v1, v2

    .line 27
    .line 28
    const/4 v2, 0x3

    .line 29
    aput v3, v1, v2

    .line 30
    .line 31
    const/4 v2, 0x4

    .line 32
    aput p0, v1, v2

    .line 33
    .line 34
    const/4 v2, 0x5

    .line 35
    aput v3, v1, v2

    .line 36
    .line 37
    const/4 v2, 0x6

    .line 38
    aput p1, v1, v2

    .line 39
    .line 40
    const/4 v2, 0x7

    .line 41
    aput v3, v1, v2

    .line 42
    .line 43
    const/16 v2, 0x8

    .line 44
    .line 45
    aput v3, v1, v2

    .line 46
    .line 47
    const/16 v2, 0x9

    .line 48
    .line 49
    aput p0, v1, v2

    .line 50
    .line 51
    const/16 v2, 0xa

    .line 52
    .line 53
    aput v3, v1, v2

    .line 54
    .line 55
    const/16 v2, 0xb

    .line 56
    .line 57
    aput v3, v1, v2

    .line 58
    .line 59
    const/16 v2, 0xc

    .line 60
    .line 61
    aput p1, v1, v2

    .line 62
    .line 63
    const/16 p1, 0xd

    .line 64
    .line 65
    aput v3, v1, p1

    .line 66
    .line 67
    const/16 p1, 0xe

    .line 68
    .line 69
    aput p0, v1, p1

    .line 70
    .line 71
    const/16 p0, 0xf

    .line 72
    .line 73
    aput v3, v1, p0

    .line 74
    .line 75
    const/16 p0, 0x10

    .line 76
    .line 77
    aput v3, v1, p0

    .line 78
    .line 79
    const/16 p0, 0x11

    .line 80
    .line 81
    aput v3, v1, p0

    .line 82
    .line 83
    const/high16 p0, 0x3f800000    # 1.0f

    .line 84
    .line 85
    const/16 p1, 0x12

    .line 86
    .line 87
    aput p0, v1, p1

    .line 88
    .line 89
    const/16 p0, 0x13

    .line 90
    .line 91
    aput v3, v1, p0

    .line 92
    .line 93
    invoke-direct {v0, v1}, Landroid/graphics/ColorMatrix;-><init>([F)V

    .line 94
    .line 95
    .line 96
    return-object v0
.end method

.method public static synthetic createContrastEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createContrastEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static synthetic createDropShadowEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FFFILandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x10

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p5, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move v1, p1

    .line 8
    move v2, p2

    .line 9
    move v3, p3

    .line 10
    move v4, p4

    .line 11
    move-object v5, p5

    .line 12
    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/uimanager/FilterHelper;->createDropShadowEffect(FFFILandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final createGrayscaleColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 8

    .line 1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    sub-float p1, p0, p1

    .line 4
    .line 5
    new-instance v0, Landroid/graphics/ColorMatrix;

    .line 6
    .line 7
    const v1, 0x3f49930c    # 0.7874f

    .line 8
    .line 9
    .line 10
    mul-float/2addr v1, p1

    .line 11
    const v2, 0x3e59b3d0    # 0.2126f

    .line 12
    .line 13
    .line 14
    add-float/2addr v1, v2

    .line 15
    const v3, 0x3f371759    # 0.7152f

    .line 16
    .line 17
    .line 18
    mul-float v4, p1, v3

    .line 19
    .line 20
    sub-float v4, v3, v4

    .line 21
    .line 22
    const v5, 0x3d93dd98    # 0.0722f

    .line 23
    .line 24
    .line 25
    mul-float v6, p1, v5

    .line 26
    .line 27
    sub-float v6, v5, v6

    .line 28
    .line 29
    mul-float v7, p1, v2

    .line 30
    .line 31
    sub-float/2addr v2, v7

    .line 32
    const v7, 0x3e91d14e    # 0.2848f

    .line 33
    .line 34
    .line 35
    mul-float/2addr v7, p1

    .line 36
    add-float/2addr v7, v3

    .line 37
    const v3, 0x3f6d844d    # 0.9278f

    .line 38
    .line 39
    .line 40
    mul-float/2addr p1, v3

    .line 41
    add-float/2addr p1, v5

    .line 42
    const/16 v3, 0x14

    .line 43
    .line 44
    new-array v3, v3, [F

    .line 45
    .line 46
    const/4 v5, 0x0

    .line 47
    aput v1, v3, v5

    .line 48
    .line 49
    const/4 v1, 0x1

    .line 50
    aput v4, v3, v1

    .line 51
    .line 52
    const/4 v1, 0x2

    .line 53
    aput v6, v3, v1

    .line 54
    .line 55
    const/4 v1, 0x3

    .line 56
    const/4 v5, 0x0

    .line 57
    aput v5, v3, v1

    .line 58
    .line 59
    const/4 v1, 0x4

    .line 60
    aput v5, v3, v1

    .line 61
    .line 62
    const/4 v1, 0x5

    .line 63
    aput v2, v3, v1

    .line 64
    .line 65
    const/4 v1, 0x6

    .line 66
    aput v7, v3, v1

    .line 67
    .line 68
    const/4 v1, 0x7

    .line 69
    aput v6, v3, v1

    .line 70
    .line 71
    const/16 v1, 0x8

    .line 72
    .line 73
    aput v5, v3, v1

    .line 74
    .line 75
    const/16 v1, 0x9

    .line 76
    .line 77
    aput v5, v3, v1

    .line 78
    .line 79
    const/16 v1, 0xa

    .line 80
    .line 81
    aput v2, v3, v1

    .line 82
    .line 83
    const/16 v1, 0xb

    .line 84
    .line 85
    aput v4, v3, v1

    .line 86
    .line 87
    const/16 v1, 0xc

    .line 88
    .line 89
    aput p1, v3, v1

    .line 90
    .line 91
    const/16 p1, 0xd

    .line 92
    .line 93
    aput v5, v3, p1

    .line 94
    .line 95
    const/16 p1, 0xe

    .line 96
    .line 97
    aput v5, v3, p1

    .line 98
    .line 99
    const/16 p1, 0xf

    .line 100
    .line 101
    aput v5, v3, p1

    .line 102
    .line 103
    const/16 p1, 0x10

    .line 104
    .line 105
    aput v5, v3, p1

    .line 106
    .line 107
    const/16 p1, 0x11

    .line 108
    .line 109
    aput v5, v3, p1

    .line 110
    .line 111
    const/16 p1, 0x12

    .line 112
    .line 113
    aput p0, v3, p1

    .line 114
    .line 115
    const/16 p0, 0x13

    .line 116
    .line 117
    aput v5, v3, p0

    .line 118
    .line 119
    invoke-direct {v0, v3}, Landroid/graphics/ColorMatrix;-><init>([F)V

    .line 120
    .line 121
    .line 122
    return-object v0
.end method

.method public static synthetic createGrayscaleEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createGrayscaleEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createHueRotateColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 14

    .line 1
    float-to-double p0, p1

    .line 2
    invoke-static {p0, p1}, Ljava/lang/Math;->toRadians(D)D

    .line 3
    .line 4
    .line 5
    move-result-wide p0

    .line 6
    invoke-static {p0, p1}, Ljava/lang/Math;->cos(D)D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    double-to-float v0, v0

    .line 11
    invoke-static {p0, p1}, Ljava/lang/Math;->sin(D)D

    .line 12
    .line 13
    .line 14
    move-result-wide p0

    .line 15
    double-to-float p0, p0

    .line 16
    new-instance p1, Landroid/graphics/ColorMatrix;

    .line 17
    .line 18
    const v1, 0x3f4978d5    # 0.787f

    .line 19
    .line 20
    .line 21
    mul-float v2, v0, v1

    .line 22
    .line 23
    const v3, 0x3e5a1cac    # 0.213f

    .line 24
    .line 25
    .line 26
    add-float/2addr v2, v3

    .line 27
    mul-float v4, p0, v3

    .line 28
    .line 29
    sub-float/2addr v2, v4

    .line 30
    const v4, 0x3f370a3d    # 0.715f

    .line 31
    .line 32
    .line 33
    mul-float v5, v0, v4

    .line 34
    .line 35
    sub-float v5, v4, v5

    .line 36
    .line 37
    mul-float v6, p0, v4

    .line 38
    .line 39
    sub-float v7, v5, v6

    .line 40
    .line 41
    const v8, 0x3d9374bc    # 0.072f

    .line 42
    .line 43
    .line 44
    mul-float v9, v0, v8

    .line 45
    .line 46
    sub-float v9, v8, v9

    .line 47
    .line 48
    const v10, 0x3f6d9168    # 0.928f

    .line 49
    .line 50
    .line 51
    mul-float v11, p0, v10

    .line 52
    .line 53
    add-float/2addr v11, v9

    .line 54
    mul-float v12, v0, v3

    .line 55
    .line 56
    sub-float/2addr v3, v12

    .line 57
    const v12, 0x3e126e98    # 0.143f

    .line 58
    .line 59
    .line 60
    mul-float/2addr v12, p0

    .line 61
    add-float/2addr v12, v3

    .line 62
    const v13, 0x3e91eb85    # 0.285f

    .line 63
    .line 64
    .line 65
    mul-float/2addr v13, v0

    .line 66
    add-float/2addr v13, v4

    .line 67
    const v4, 0x3e0f5c29    # 0.14f

    .line 68
    .line 69
    .line 70
    mul-float/2addr v4, p0

    .line 71
    add-float/2addr v4, v13

    .line 72
    const v13, 0x3e90e560    # 0.283f

    .line 73
    .line 74
    .line 75
    mul-float/2addr v13, p0

    .line 76
    sub-float/2addr v9, v13

    .line 77
    mul-float/2addr v1, p0

    .line 78
    sub-float/2addr v3, v1

    .line 79
    add-float/2addr v5, v6

    .line 80
    mul-float/2addr v0, v10

    .line 81
    add-float/2addr v0, v8

    .line 82
    mul-float/2addr p0, v8

    .line 83
    add-float/2addr p0, v0

    .line 84
    const/16 v0, 0x14

    .line 85
    .line 86
    new-array v0, v0, [F

    .line 87
    .line 88
    const/4 v1, 0x0

    .line 89
    aput v2, v0, v1

    .line 90
    .line 91
    const/4 v1, 0x1

    .line 92
    aput v7, v0, v1

    .line 93
    .line 94
    const/4 v1, 0x2

    .line 95
    aput v11, v0, v1

    .line 96
    .line 97
    const/4 v1, 0x3

    .line 98
    const/4 v2, 0x0

    .line 99
    aput v2, v0, v1

    .line 100
    .line 101
    const/4 v1, 0x4

    .line 102
    aput v2, v0, v1

    .line 103
    .line 104
    const/4 v1, 0x5

    .line 105
    aput v12, v0, v1

    .line 106
    .line 107
    const/4 v1, 0x6

    .line 108
    aput v4, v0, v1

    .line 109
    .line 110
    const/4 v1, 0x7

    .line 111
    aput v9, v0, v1

    .line 112
    .line 113
    const/16 v1, 0x8

    .line 114
    .line 115
    aput v2, v0, v1

    .line 116
    .line 117
    const/16 v1, 0x9

    .line 118
    .line 119
    aput v2, v0, v1

    .line 120
    .line 121
    const/16 v1, 0xa

    .line 122
    .line 123
    aput v3, v0, v1

    .line 124
    .line 125
    const/16 v1, 0xb

    .line 126
    .line 127
    aput v5, v0, v1

    .line 128
    .line 129
    const/16 v1, 0xc

    .line 130
    .line 131
    aput p0, v0, v1

    .line 132
    .line 133
    const/16 p0, 0xd

    .line 134
    .line 135
    aput v2, v0, p0

    .line 136
    .line 137
    const/16 p0, 0xe

    .line 138
    .line 139
    aput v2, v0, p0

    .line 140
    .line 141
    const/16 p0, 0xf

    .line 142
    .line 143
    aput v2, v0, p0

    .line 144
    .line 145
    const/16 p0, 0x10

    .line 146
    .line 147
    aput v2, v0, p0

    .line 148
    .line 149
    const/16 p0, 0x11

    .line 150
    .line 151
    aput v2, v0, p0

    .line 152
    .line 153
    const/high16 p0, 0x3f800000    # 1.0f

    .line 154
    .line 155
    const/16 v1, 0x12

    .line 156
    .line 157
    aput p0, v0, v1

    .line 158
    .line 159
    const/16 p0, 0x13

    .line 160
    .line 161
    aput v2, v0, p0

    .line 162
    .line 163
    invoke-direct {p1, v0}, Landroid/graphics/ColorMatrix;-><init>([F)V

    .line 164
    .line 165
    .line 166
    return-object p1
.end method

.method public static synthetic createHueRotateEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createHueRotateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createInvertColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 5

    .line 1
    const/high16 p0, 0x40000000    # 2.0f

    .line 2
    .line 3
    mul-float/2addr p0, p1

    .line 4
    const/high16 v0, 0x3f800000    # 1.0f

    .line 5
    .line 6
    sub-float p0, v0, p0

    .line 7
    .line 8
    const/high16 v1, 0x437f0000    # 255.0f

    .line 9
    .line 10
    mul-float/2addr p1, v1

    .line 11
    new-instance v1, Landroid/graphics/ColorMatrix;

    .line 12
    .line 13
    const/16 v2, 0x14

    .line 14
    .line 15
    new-array v2, v2, [F

    .line 16
    .line 17
    const/4 v3, 0x0

    .line 18
    aput p0, v2, v3

    .line 19
    .line 20
    const/4 v3, 0x1

    .line 21
    const/4 v4, 0x0

    .line 22
    aput v4, v2, v3

    .line 23
    .line 24
    const/4 v3, 0x2

    .line 25
    aput v4, v2, v3

    .line 26
    .line 27
    const/4 v3, 0x3

    .line 28
    aput v4, v2, v3

    .line 29
    .line 30
    const/4 v3, 0x4

    .line 31
    aput p1, v2, v3

    .line 32
    .line 33
    const/4 v3, 0x5

    .line 34
    aput v4, v2, v3

    .line 35
    .line 36
    const/4 v3, 0x6

    .line 37
    aput p0, v2, v3

    .line 38
    .line 39
    const/4 v3, 0x7

    .line 40
    aput v4, v2, v3

    .line 41
    .line 42
    const/16 v3, 0x8

    .line 43
    .line 44
    aput v4, v2, v3

    .line 45
    .line 46
    const/16 v3, 0x9

    .line 47
    .line 48
    aput p1, v2, v3

    .line 49
    .line 50
    const/16 v3, 0xa

    .line 51
    .line 52
    aput v4, v2, v3

    .line 53
    .line 54
    const/16 v3, 0xb

    .line 55
    .line 56
    aput v4, v2, v3

    .line 57
    .line 58
    const/16 v3, 0xc

    .line 59
    .line 60
    aput p0, v2, v3

    .line 61
    .line 62
    const/16 p0, 0xd

    .line 63
    .line 64
    aput v4, v2, p0

    .line 65
    .line 66
    const/16 p0, 0xe

    .line 67
    .line 68
    aput p1, v2, p0

    .line 69
    .line 70
    const/16 p0, 0xf

    .line 71
    .line 72
    aput v4, v2, p0

    .line 73
    .line 74
    const/16 p0, 0x10

    .line 75
    .line 76
    aput v4, v2, p0

    .line 77
    .line 78
    const/16 p0, 0x11

    .line 79
    .line 80
    aput v4, v2, p0

    .line 81
    .line 82
    const/16 p0, 0x12

    .line 83
    .line 84
    aput v0, v2, p0

    .line 85
    .line 86
    const/16 p0, 0x13

    .line 87
    .line 88
    aput v4, v2, p0

    .line 89
    .line 90
    invoke-direct {v1, v2}, Landroid/graphics/ColorMatrix;-><init>([F)V

    .line 91
    .line 92
    .line 93
    return-object v1
.end method

.method public static synthetic createInvertEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createInvertEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static synthetic createOpacityEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createOpacityEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createSaturateColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 0

    .line 1
    new-instance p0, Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/ColorMatrix;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Landroid/graphics/ColorMatrix;->setSaturation(F)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public static synthetic createSaturateEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createSaturateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final createSepiaColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 11

    .line 1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    sub-float p1, p0, p1

    .line 4
    .line 5
    new-instance v0, Landroid/graphics/ColorMatrix;

    .line 6
    .line 7
    const v1, 0x3f1b645a    # 0.607f

    .line 8
    .line 9
    .line 10
    mul-float/2addr v1, p1

    .line 11
    const v2, 0x3ec9374c    # 0.393f

    .line 12
    .line 13
    .line 14
    add-float/2addr v1, v2

    .line 15
    const v2, 0x3f44dd2f    # 0.769f

    .line 16
    .line 17
    .line 18
    mul-float v3, p1, v2

    .line 19
    .line 20
    sub-float/2addr v2, v3

    .line 21
    const v3, 0x3e418937    # 0.189f

    .line 22
    .line 23
    .line 24
    mul-float v4, p1, v3

    .line 25
    .line 26
    sub-float/2addr v3, v4

    .line 27
    const v4, 0x3eb2b021    # 0.349f

    .line 28
    .line 29
    .line 30
    mul-float v5, p1, v4

    .line 31
    .line 32
    sub-float/2addr v4, v5

    .line 33
    const v5, 0x3ea0c49c    # 0.314f

    .line 34
    .line 35
    .line 36
    mul-float/2addr v5, p1

    .line 37
    const v6, 0x3f2f9db2    # 0.686f

    .line 38
    .line 39
    .line 40
    add-float/2addr v5, v6

    .line 41
    const v6, 0x3e2c0831    # 0.168f

    .line 42
    .line 43
    .line 44
    mul-float v7, p1, v6

    .line 45
    .line 46
    sub-float/2addr v6, v7

    .line 47
    const v7, 0x3e8b4396    # 0.272f

    .line 48
    .line 49
    .line 50
    mul-float v8, p1, v7

    .line 51
    .line 52
    sub-float/2addr v7, v8

    .line 53
    const v8, 0x3f08b439    # 0.534f

    .line 54
    .line 55
    .line 56
    mul-float v9, p1, v8

    .line 57
    .line 58
    sub-float/2addr v8, v9

    .line 59
    const v9, 0x3f5e76c9    # 0.869f

    .line 60
    .line 61
    .line 62
    mul-float/2addr p1, v9

    .line 63
    const v9, 0x3e0624dd    # 0.131f

    .line 64
    .line 65
    .line 66
    add-float/2addr p1, v9

    .line 67
    const/16 v9, 0x14

    .line 68
    .line 69
    new-array v9, v9, [F

    .line 70
    .line 71
    const/4 v10, 0x0

    .line 72
    aput v1, v9, v10

    .line 73
    .line 74
    const/4 v1, 0x1

    .line 75
    aput v2, v9, v1

    .line 76
    .line 77
    const/4 v1, 0x2

    .line 78
    aput v3, v9, v1

    .line 79
    .line 80
    const/4 v1, 0x3

    .line 81
    const/4 v2, 0x0

    .line 82
    aput v2, v9, v1

    .line 83
    .line 84
    const/4 v1, 0x4

    .line 85
    aput v2, v9, v1

    .line 86
    .line 87
    const/4 v1, 0x5

    .line 88
    aput v4, v9, v1

    .line 89
    .line 90
    const/4 v1, 0x6

    .line 91
    aput v5, v9, v1

    .line 92
    .line 93
    const/4 v1, 0x7

    .line 94
    aput v6, v9, v1

    .line 95
    .line 96
    const/16 v1, 0x8

    .line 97
    .line 98
    aput v2, v9, v1

    .line 99
    .line 100
    const/16 v1, 0x9

    .line 101
    .line 102
    aput v2, v9, v1

    .line 103
    .line 104
    const/16 v1, 0xa

    .line 105
    .line 106
    aput v7, v9, v1

    .line 107
    .line 108
    const/16 v1, 0xb

    .line 109
    .line 110
    aput v8, v9, v1

    .line 111
    .line 112
    const/16 v1, 0xc

    .line 113
    .line 114
    aput p1, v9, v1

    .line 115
    .line 116
    const/16 p1, 0xd

    .line 117
    .line 118
    aput v2, v9, p1

    .line 119
    .line 120
    const/16 p1, 0xe

    .line 121
    .line 122
    aput v2, v9, p1

    .line 123
    .line 124
    const/16 p1, 0xf

    .line 125
    .line 126
    aput v2, v9, p1

    .line 127
    .line 128
    const/16 p1, 0x10

    .line 129
    .line 130
    aput v2, v9, p1

    .line 131
    .line 132
    const/16 p1, 0x11

    .line 133
    .line 134
    aput v2, v9, p1

    .line 135
    .line 136
    const/16 p1, 0x12

    .line 137
    .line 138
    aput p0, v9, p1

    .line 139
    .line 140
    const/16 p0, 0x13

    .line 141
    .line 142
    aput v2, v9, p0

    .line 143
    .line 144
    invoke-direct {v0, v9}, Landroid/graphics/ColorMatrix;-><init>([F)V

    .line 145
    .line 146
    .line 147
    return-object v0
.end method

.method public static synthetic createSepiaEffect$default(Lcom/facebook/react/uimanager/FilterHelper;FLandroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createSepiaEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static final isOnlyColorMatrixFilters(Lcom/facebook/react/bridge/ReadableArray;)Z
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p0, :cond_3

    .line 3
    .line 4
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-eqz v1, :cond_3

    .line 9
    .line 10
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    move v2, v0

    .line 15
    :goto_0
    if-ge v2, v1, :cond_2

    .line 16
    .line 17
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    if-eqz v3, :cond_1

    .line 22
    .line 23
    invoke-interface {v3}, Lcom/facebook/react/bridge/ReadableMap;->getEntryIterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    check-cast v3, Ljava/util/Map$Entry;

    .line 32
    .line 33
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    check-cast v3, Ljava/lang/String;

    .line 38
    .line 39
    const-string v4, "blur"

    .line 40
    .line 41
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-nez v4, :cond_0

    .line 46
    .line 47
    const-string v4, "dropShadow"

    .line 48
    .line 49
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-nez v3, :cond_0

    .line 54
    .line 55
    add-int/lit8 v2, v2, 0x1

    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_0
    return v0

    .line 59
    :cond_1
    const-string p0, "Required value was null."

    .line 60
    .line 61
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return v0

    .line 65
    :cond_2
    const/4 p0, 0x1

    .line 66
    return p0

    .line 67
    :cond_3
    return v0
.end method

.method public static synthetic parseAndCreateDropShadowEffect$default(Lcom/facebook/react/uimanager/FilterHelper;Lcom/facebook/react/bridge/ReadableMap;Landroid/graphics/RenderEffect;ILjava/lang/Object;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->parseAndCreateDropShadowEffect(Lcom/facebook/react/bridge/ReadableMap;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static final parseColorMatrixFilters(Lcom/facebook/react/bridge/ReadableArray;)Landroid/graphics/ColorMatrixColorFilter;
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p0, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    new-instance v1, Landroid/graphics/ColorMatrix;

    .line 6
    .line 7
    invoke-direct {v1}, Landroid/graphics/ColorMatrix;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x0

    .line 15
    :goto_0
    if-ge v3, v2, :cond_3

    .line 16
    .line 17
    invoke-interface {p0, v3}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    if-eqz v4, :cond_2

    .line 22
    .line 23
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableMap;->getEntryIterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v4

    .line 27
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    check-cast v4, Ljava/util/Map$Entry;

    .line 32
    .line 33
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    check-cast v5, Ljava/lang/String;

    .line 38
    .line 39
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    check-cast v4, Ljava/lang/Double;

    .line 47
    .line 48
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 49
    .line 50
    .line 51
    move-result-wide v6

    .line 52
    double-to-float v4, v6

    .line 53
    invoke-virtual {v5}, Ljava/lang/String;->hashCode()I

    .line 54
    .line 55
    .line 56
    move-result v6

    .line 57
    sparse-switch v6, :sswitch_data_0

    .line 58
    .line 59
    .line 60
    goto/16 :goto_2

    .line 61
    .line 62
    :sswitch_0
    const-string v6, "hueRotate"

    .line 63
    .line 64
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v6

    .line 68
    if-eqz v6, :cond_1

    .line 69
    .line 70
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 71
    .line 72
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createHueRotateColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    goto :goto_1

    .line 77
    :sswitch_1
    const-string v6, "brightness"

    .line 78
    .line 79
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    if-eqz v6, :cond_1

    .line 84
    .line 85
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 86
    .line 87
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createBrightnessColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    goto :goto_1

    .line 92
    :sswitch_2
    const-string v6, "sepia"

    .line 93
    .line 94
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v6

    .line 98
    if-eqz v6, :cond_1

    .line 99
    .line 100
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 101
    .line 102
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createSepiaColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 103
    .line 104
    .line 105
    move-result-object v4

    .line 106
    goto :goto_1

    .line 107
    :sswitch_3
    const-string v6, "contrast"

    .line 108
    .line 109
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 110
    .line 111
    .line 112
    move-result v6

    .line 113
    if-eqz v6, :cond_1

    .line 114
    .line 115
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 116
    .line 117
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createContrastColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 118
    .line 119
    .line 120
    move-result-object v4

    .line 121
    goto :goto_1

    .line 122
    :sswitch_4
    const-string v6, "grayscale"

    .line 123
    .line 124
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    move-result v6

    .line 128
    if-eqz v6, :cond_1

    .line 129
    .line 130
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 131
    .line 132
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createGrayscaleColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    goto :goto_1

    .line 137
    :sswitch_5
    const-string v6, "invert"

    .line 138
    .line 139
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    move-result v6

    .line 143
    if-eqz v6, :cond_1

    .line 144
    .line 145
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 146
    .line 147
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createInvertColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 148
    .line 149
    .line 150
    move-result-object v4

    .line 151
    goto :goto_1

    .line 152
    :sswitch_6
    const-string v6, "opacity"

    .line 153
    .line 154
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 155
    .line 156
    .line 157
    move-result v6

    .line 158
    if-eqz v6, :cond_1

    .line 159
    .line 160
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 161
    .line 162
    invoke-virtual {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createOpacityColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 163
    .line 164
    .line 165
    move-result-object v4

    .line 166
    goto :goto_1

    .line 167
    :sswitch_7
    const-string v6, "saturate"

    .line 168
    .line 169
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    move-result v6

    .line 173
    if-eqz v6, :cond_1

    .line 174
    .line 175
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 176
    .line 177
    invoke-direct {v5, v4}, Lcom/facebook/react/uimanager/FilterHelper;->createSaturateColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 178
    .line 179
    .line 180
    move-result-object v4

    .line 181
    :goto_1
    invoke-virtual {v1, v4}, Landroid/graphics/ColorMatrix;->preConcat(Landroid/graphics/ColorMatrix;)V

    .line 182
    .line 183
    .line 184
    add-int/lit8 v3, v3, 0x1

    .line 185
    .line 186
    goto/16 :goto_0

    .line 187
    .line 188
    :cond_1
    :goto_2
    const-string p0, "Invalid color matrix filter: "

    .line 189
    .line 190
    invoke-virtual {p0, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 195
    .line 196
    .line 197
    return-object v0

    .line 198
    :cond_2
    const-string p0, "Required value was null."

    .line 199
    .line 200
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    return-object v0

    .line 204
    :cond_3
    new-instance p0, Landroid/graphics/ColorMatrixColorFilter;

    .line 205
    .line 206
    invoke-direct {p0, v1}, Landroid/graphics/ColorMatrixColorFilter;-><init>(Landroid/graphics/ColorMatrix;)V

    .line 207
    .line 208
    .line 209
    return-object p0

    .line 210
    nop

    .line 211
    :sswitch_data_0
    .sparse-switch
        -0x7e043151 -> :sswitch_7
        -0x4b8807f5 -> :sswitch_6
        -0x468de02a -> :sswitch_5
        -0x35f77b39 -> :sswitch_4
        -0x21caecfe -> :sswitch_3
        0x68429f6 -> :sswitch_2
        0x26a22c51 -> :sswitch_1
        0x26cbc473 -> :sswitch_0
    .end sparse-switch
.end method

.method public static final parseFilters(Lcom/facebook/react/bridge/ReadableArray;)Landroid/graphics/RenderEffect;
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p0, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    move-object v3, v0

    .line 11
    :goto_0
    if-ge v2, v1, :cond_3

    .line 12
    .line 13
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 14
    .line 15
    .line 16
    move-result-object v4

    .line 17
    if-eqz v4, :cond_2

    .line 18
    .line 19
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableMap;->getEntryIterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v4

    .line 27
    check-cast v4, Ljava/util/Map$Entry;

    .line 28
    .line 29
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v5

    .line 33
    check-cast v5, Ljava/lang/String;

    .line 34
    .line 35
    invoke-virtual {v5}, Ljava/lang/String;->hashCode()I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    sparse-switch v6, :sswitch_data_0

    .line 40
    .line 41
    .line 42
    goto/16 :goto_2

    .line 43
    .line 44
    :sswitch_0
    const-string v6, "dropShadow"

    .line 45
    .line 46
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v6

    .line 50
    if-eqz v6, :cond_1

    .line 51
    .line 52
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 53
    .line 54
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    check-cast v4, Lcom/facebook/react/bridge/ReadableMap;

    .line 62
    .line 63
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->parseAndCreateDropShadowEffect(Lcom/facebook/react/bridge/ReadableMap;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 64
    .line 65
    .line 66
    move-result-object v3

    .line 67
    goto/16 :goto_1

    .line 68
    .line 69
    :sswitch_1
    const-string v6, "hueRotate"

    .line 70
    .line 71
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    if-eqz v6, :cond_1

    .line 76
    .line 77
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 78
    .line 79
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v4

    .line 83
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    check-cast v4, Ljava/lang/Double;

    .line 87
    .line 88
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 89
    .line 90
    .line 91
    move-result-wide v6

    .line 92
    double-to-float v4, v6

    .line 93
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createHueRotateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 94
    .line 95
    .line 96
    move-result-object v3

    .line 97
    goto/16 :goto_1

    .line 98
    .line 99
    :sswitch_2
    const-string v6, "brightness"

    .line 100
    .line 101
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v6

    .line 105
    if-eqz v6, :cond_1

    .line 106
    .line 107
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 108
    .line 109
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v4

    .line 113
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    .line 115
    .line 116
    check-cast v4, Ljava/lang/Double;

    .line 117
    .line 118
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 119
    .line 120
    .line 121
    move-result-wide v6

    .line 122
    double-to-float v4, v6

    .line 123
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createBrightnessEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    goto/16 :goto_1

    .line 128
    .line 129
    :sswitch_3
    const-string v6, "sepia"

    .line 130
    .line 131
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result v6

    .line 135
    if-eqz v6, :cond_1

    .line 136
    .line 137
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 138
    .line 139
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    move-result-object v4

    .line 143
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    check-cast v4, Ljava/lang/Double;

    .line 147
    .line 148
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 149
    .line 150
    .line 151
    move-result-wide v6

    .line 152
    double-to-float v4, v6

    .line 153
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createSepiaEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 154
    .line 155
    .line 156
    move-result-object v3

    .line 157
    goto/16 :goto_1

    .line 158
    .line 159
    :sswitch_4
    const-string v6, "blur"

    .line 160
    .line 161
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v6

    .line 165
    if-eqz v6, :cond_1

    .line 166
    .line 167
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 168
    .line 169
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v4

    .line 173
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 174
    .line 175
    .line 176
    check-cast v4, Ljava/lang/Double;

    .line 177
    .line 178
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 179
    .line 180
    .line 181
    move-result-wide v6

    .line 182
    double-to-float v4, v6

    .line 183
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createBlurEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 184
    .line 185
    .line 186
    move-result-object v3

    .line 187
    goto/16 :goto_1

    .line 188
    .line 189
    :sswitch_5
    const-string v6, "contrast"

    .line 190
    .line 191
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v6

    .line 195
    if-eqz v6, :cond_1

    .line 196
    .line 197
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 198
    .line 199
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v4

    .line 203
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    check-cast v4, Ljava/lang/Double;

    .line 207
    .line 208
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 209
    .line 210
    .line 211
    move-result-wide v6

    .line 212
    double-to-float v4, v6

    .line 213
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createContrastEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 214
    .line 215
    .line 216
    move-result-object v3

    .line 217
    goto/16 :goto_1

    .line 218
    .line 219
    :sswitch_6
    const-string v6, "grayscale"

    .line 220
    .line 221
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    move-result v6

    .line 225
    if-eqz v6, :cond_1

    .line 226
    .line 227
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 228
    .line 229
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 230
    .line 231
    .line 232
    move-result-object v4

    .line 233
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    check-cast v4, Ljava/lang/Double;

    .line 237
    .line 238
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 239
    .line 240
    .line 241
    move-result-wide v6

    .line 242
    double-to-float v4, v6

    .line 243
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createGrayscaleEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 244
    .line 245
    .line 246
    move-result-object v3

    .line 247
    goto :goto_1

    .line 248
    :sswitch_7
    const-string v6, "invert"

    .line 249
    .line 250
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 251
    .line 252
    .line 253
    move-result v6

    .line 254
    if-eqz v6, :cond_1

    .line 255
    .line 256
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 257
    .line 258
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    move-result-object v4

    .line 262
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 263
    .line 264
    .line 265
    check-cast v4, Ljava/lang/Double;

    .line 266
    .line 267
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 268
    .line 269
    .line 270
    move-result-wide v6

    .line 271
    double-to-float v4, v6

    .line 272
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createInvertEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 273
    .line 274
    .line 275
    move-result-object v3

    .line 276
    goto :goto_1

    .line 277
    :sswitch_8
    const-string v6, "opacity"

    .line 278
    .line 279
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 280
    .line 281
    .line 282
    move-result v6

    .line 283
    if-eqz v6, :cond_1

    .line 284
    .line 285
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 286
    .line 287
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v4

    .line 291
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 292
    .line 293
    .line 294
    check-cast v4, Ljava/lang/Double;

    .line 295
    .line 296
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 297
    .line 298
    .line 299
    move-result-wide v6

    .line 300
    double-to-float v4, v6

    .line 301
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createOpacityEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 302
    .line 303
    .line 304
    move-result-object v3

    .line 305
    goto :goto_1

    .line 306
    :sswitch_9
    const-string v6, "saturate"

    .line 307
    .line 308
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 309
    .line 310
    .line 311
    move-result v6

    .line 312
    if-eqz v6, :cond_1

    .line 313
    .line 314
    sget-object v5, Lcom/facebook/react/uimanager/FilterHelper;->INSTANCE:Lcom/facebook/react/uimanager/FilterHelper;

    .line 315
    .line 316
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object v4

    .line 320
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 321
    .line 322
    .line 323
    check-cast v4, Ljava/lang/Double;

    .line 324
    .line 325
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 326
    .line 327
    .line 328
    move-result-wide v6

    .line 329
    double-to-float v4, v6

    .line 330
    invoke-virtual {v5, v4, v3}, Lcom/facebook/react/uimanager/FilterHelper;->createSaturateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 331
    .line 332
    .line 333
    move-result-object v3

    .line 334
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 335
    .line 336
    goto/16 :goto_0

    .line 337
    .line 338
    :cond_1
    :goto_2
    const-string p0, "Invalid filter name: "

    .line 339
    .line 340
    invoke-virtual {p0, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 341
    .line 342
    .line 343
    move-result-object p0

    .line 344
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 345
    .line 346
    .line 347
    return-object v0

    .line 348
    :cond_2
    const-string p0, "Required value was null."

    .line 349
    .line 350
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    return-object v0

    .line 354
    :cond_3
    return-object v3

    .line 355
    :sswitch_data_0
    .sparse-switch
        -0x7e043151 -> :sswitch_9
        -0x4b8807f5 -> :sswitch_8
        -0x468de02a -> :sswitch_7
        -0x35f77b39 -> :sswitch_6
        -0x21caecfe -> :sswitch_5
        0x2e3067 -> :sswitch_4
        0x68429f6 -> :sswitch_3
        0x26a22c51 -> :sswitch_2
        0x26cbc473 -> :sswitch_1
        0x360f64ef -> :sswitch_0
    .end sparse-switch
.end method


# virtual methods
.method public final createBlurEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 4

    .line 1
    float-to-double v0, p1

    .line 2
    const-wide/high16 v2, 0x3fe0000000000000L    # 0.5

    .line 3
    .line 4
    cmpg-double v0, v0, v2

    .line 5
    .line 6
    if-gtz v0, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    return-object p0

    .line 10
    :cond_0
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->sigmaToRadius$ReactAndroid(F)F

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    if-nez p2, :cond_1

    .line 15
    .line 16
    invoke-static {}, Lpe0;->l()Landroid/graphics/Shader$TileMode;

    .line 17
    .line 18
    .line 19
    invoke-static {p0, p0}, Lpe0;->e(FF)Landroid/graphics/RenderEffect;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_1
    invoke-static {}, Lpe0;->l()Landroid/graphics/Shader$TileMode;

    .line 25
    .line 26
    .line 27
    invoke-static {p0, p0, p2}, Lpe0;->f(FFLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0
.end method

.method public final createBrightnessEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createBrightnessColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createContrastEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createContrastColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createDropShadowEffect(FFFILandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    if-nez p5, :cond_0

    .line 2
    .line 3
    invoke-static {}, Lpe0;->d()Landroid/graphics/RenderEffect;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p1, p2}, Lpe0;->B(FF)Landroid/graphics/RenderEffect;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    invoke-static {p5}, Lpe0;->j(Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-static {p1, p2, p5}, Lpe0;->C(FFLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    :goto_0
    invoke-static {}, Lmj;->m()V

    .line 33
    .line 34
    .line 35
    sget-object p2, Landroid/graphics/BlendMode;->SRC_IN:Landroid/graphics/BlendMode;

    .line 36
    .line 37
    new-instance p5, Landroid/graphics/BlendModeColorFilter;

    .line 38
    .line 39
    invoke-direct {p5, p4, p2}, Landroid/graphics/BlendModeColorFilter;-><init>(ILandroid/graphics/BlendMode;)V

    .line 40
    .line 41
    .line 42
    invoke-static {p5, p1}, Lpe0;->g(Landroid/graphics/ColorFilter;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-static {}, Lpe0;->l()Landroid/graphics/Shader$TileMode;

    .line 50
    .line 51
    .line 52
    invoke-static {p3, p3, p1}, Lpe0;->f(FFLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    sget-object p2, Landroid/graphics/BlendMode;->SRC_OVER:Landroid/graphics/BlendMode;

    .line 60
    .line 61
    invoke-static {p1, p0}, Lpe0;->k(Landroid/graphics/RenderEffect;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    return-object p0
.end method

.method public final createGrayscaleEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createGrayscaleColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createHueRotateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createHueRotateColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createInvertEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createInvertColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createOpacityColorMatrix(F)Landroid/graphics/ColorMatrix;
    .locals 1

    .line 1
    new-instance p0, Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/ColorMatrix;-><init>()V

    .line 4
    .line 5
    .line 6
    const/high16 v0, 0x3f800000    # 1.0f

    .line 7
    .line 8
    invoke-virtual {p0, v0, v0, v0, p1}, Landroid/graphics/ColorMatrix;->setScale(FFFF)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method

.method public final createOpacityEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createOpacityColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createSaturateEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createSaturateColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final createSepiaEffect(FLandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->createSepiaColorMatrix(F)Landroid/graphics/ColorMatrix;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/FilterHelper;->createColorMatrixEffect(Landroid/graphics/ColorMatrix;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final parseAndCreateDropShadowEffect(Lcom/facebook/react/bridge/ReadableMap;Landroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 5
    .line 6
    const-string v1, "offsetX"

    .line 7
    .line 8
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 9
    .line 10
    .line 11
    move-result-wide v1

    .line 12
    invoke-virtual {v0, v1, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(D)F

    .line 13
    .line 14
    .line 15
    move-result v4

    .line 16
    const-string v1, "offsetY"

    .line 17
    .line 18
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 19
    .line 20
    .line 21
    move-result-wide v1

    .line 22
    invoke-virtual {v0, v1, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(D)F

    .line 23
    .line 24
    .line 25
    move-result v5

    .line 26
    const-string v0, "color"

    .line 27
    .line 28
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_0

    .line 33
    .line 34
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    :goto_0
    move v7, v0

    .line 39
    goto :goto_1

    .line 40
    :cond_0
    const/high16 v0, -0x1000000

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :goto_1
    const-string v0, "standardDeviation"

    .line 44
    .line 45
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-eqz v1, :cond_1

    .line 50
    .line 51
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 52
    .line 53
    .line 54
    move-result-wide v0

    .line 55
    double-to-float p1, v0

    .line 56
    invoke-virtual {p0, p1}, Lcom/facebook/react/uimanager/FilterHelper;->sigmaToRadius$ReactAndroid(F)F

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    :goto_2
    move-object v3, p0

    .line 61
    move v6, p1

    .line 62
    move-object v8, p2

    .line 63
    goto :goto_3

    .line 64
    :cond_1
    const/4 p1, 0x0

    .line 65
    goto :goto_2

    .line 66
    :goto_3
    invoke-virtual/range {v3 .. v8}, Lcom/facebook/react/uimanager/FilterHelper;->createDropShadowEffect(FFFILandroid/graphics/RenderEffect;)Landroid/graphics/RenderEffect;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    return-object p0
.end method

.method public final sigmaToRadius$ReactAndroid(F)F
    .locals 1

    .line 1
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/high16 p1, 0x3f000000    # 0.5f

    .line 6
    .line 7
    cmpl-float v0, p0, p1

    .line 8
    .line 9
    if-lez v0, :cond_0

    .line 10
    .line 11
    sub-float/2addr p0, p1

    .line 12
    const p1, 0x3f13cd36

    .line 13
    .line 14
    .line 15
    div-float/2addr p0, p1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method
