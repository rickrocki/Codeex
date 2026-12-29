.class final Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/ImageSpan;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ScaledImageDrawable"
.end annotation


# instance fields
.field private final borderRadius:I

.field private final cacheKey:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

.field private final clipPath:Landroid/graphics/Path;

.field private hasCached:Z

.field private final imageDrawable:Landroid/graphics/drawable/Drawable;

.field private final legacySizing:Z

.field private final resizeMode:Ljava/lang/String;

.field private final targetHeight:I

.field private final targetWidth:I


# direct methods
.method public constructor <init>(Landroid/graphics/drawable/Drawable;IIIZLjava/lang/String;ZLcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V
    .locals 10

    .line 1
    move/from16 v4, p7

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 13
    .line 14
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetWidth:I

    .line 15
    .line 16
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetHeight:I

    .line 17
    .line 18
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->borderRadius:I

    .line 19
    .line 20
    move-object/from16 v5, p6

    .line 21
    .line 22
    iput-object v5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->resizeMode:Ljava/lang/String;

    .line 23
    .line 24
    iput-boolean v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->legacySizing:Z

    .line 25
    .line 26
    move-object/from16 v5, p8

    .line 27
    .line 28
    iput-object v5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->cacheKey:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 29
    .line 30
    const/4 v5, 0x0

    .line 31
    invoke-virtual {p0, v5, v5, p2, p3}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 35
    .line 36
    .line 37
    move-result v6

    .line 38
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->getIntrinsicHeight()I

    .line 39
    .line 40
    .line 41
    move-result v7

    .line 42
    if-eqz p5, :cond_0

    .line 43
    .line 44
    if-nez v4, :cond_0

    .line 45
    .line 46
    const/4 v8, 0x1

    .line 47
    goto :goto_0

    .line 48
    :cond_0
    move v8, v5

    .line 49
    :goto_0
    if-lez v6, :cond_3

    .line 50
    .line 51
    if-lez v7, :cond_3

    .line 52
    .line 53
    if-nez p5, :cond_1

    .line 54
    .line 55
    int-to-float v4, p2

    .line 56
    int-to-float v6, v6

    .line 57
    div-float/2addr v4, v6

    .line 58
    int-to-float v9, p3

    .line 59
    int-to-float v7, v7

    .line 60
    div-float/2addr v9, v7

    .line 61
    invoke-static {v4, v9}, Ljava/lang/Math;->min(FF)F

    .line 62
    .line 63
    .line 64
    move-result v4

    .line 65
    mul-float/2addr v6, v4

    .line 66
    float-to-int v6, v6

    .line 67
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 68
    .line 69
    .line 70
    move-result-object v6

    .line 71
    mul-float/2addr v7, v4

    .line 72
    float-to-int v4, v7

    .line 73
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    new-instance v7, Li12;

    .line 78
    .line 79
    invoke-direct {v7, v6, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_1
    if-eqz v4, :cond_2

    .line 84
    .line 85
    int-to-float v4, p2

    .line 86
    int-to-float v6, v6

    .line 87
    div-float/2addr v4, v6

    .line 88
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 89
    .line 90
    .line 91
    move-result-object v6

    .line 92
    int-to-float v7, v7

    .line 93
    mul-float/2addr v7, v4

    .line 94
    float-to-int v4, v7

    .line 95
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 96
    .line 97
    .line 98
    move-result-object v4

    .line 99
    new-instance v7, Li12;

    .line 100
    .line 101
    invoke-direct {v7, v6, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_2
    invoke-direct {p0, v6, v7}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->resizeModeSize(II)Li12;

    .line 106
    .line 107
    .line 108
    move-result-object v7

    .line 109
    goto :goto_1

    .line 110
    :cond_3
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 111
    .line 112
    .line 113
    move-result-object v4

    .line 114
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 115
    .line 116
    .line 117
    move-result-object v6

    .line 118
    new-instance v7, Li12;

    .line 119
    .line 120
    invoke-direct {v7, v4, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    :goto_1
    iget-object v4, v7, Li12;->W:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v4, Ljava/lang/Number;

    .line 126
    .line 127
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    iget-object v6, v7, Li12;->X:Ljava/lang/Object;

    .line 132
    .line 133
    check-cast v6, Ljava/lang/Number;

    .line 134
    .line 135
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 136
    .line 137
    .line 138
    move-result v6

    .line 139
    sub-int v7, p2, v4

    .line 140
    .line 141
    div-int/lit8 v7, v7, 0x2

    .line 142
    .line 143
    sub-int v9, p3, v6

    .line 144
    .line 145
    div-int/lit8 v9, v9, 0x2

    .line 146
    .line 147
    add-int/2addr v4, v7

    .line 148
    add-int/2addr v6, v9

    .line 149
    invoke-virtual {p1, v7, v9, v4, v6}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 150
    .line 151
    .line 152
    invoke-static {v5, v7}, Ljava/lang/Math;->max(II)I

    .line 153
    .line 154
    .line 155
    move-result v0

    .line 156
    int-to-float v0, v0

    .line 157
    invoke-static {v5, v9}, Ljava/lang/Math;->max(II)I

    .line 158
    .line 159
    .line 160
    move-result v5

    .line 161
    int-to-float v5, v5

    .line 162
    invoke-static {p2, v4}, Ljava/lang/Math;->min(II)I

    .line 163
    .line 164
    .line 165
    move-result v1

    .line 166
    int-to-float v1, v1

    .line 167
    invoke-static {p3, v6}, Ljava/lang/Math;->min(II)I

    .line 168
    .line 169
    .line 170
    move-result v2

    .line 171
    int-to-float v2, v2

    .line 172
    if-lez p4, :cond_4

    .line 173
    .line 174
    new-instance v4, Landroid/graphics/Path;

    .line 175
    .line 176
    invoke-direct {v4}, Landroid/graphics/Path;-><init>()V

    .line 177
    .line 178
    .line 179
    int-to-float v6, p4

    .line 180
    int-to-float v3, p4

    .line 181
    sget-object v7, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 182
    .line 183
    move p2, v0

    .line 184
    move p4, v1

    .line 185
    move p5, v2

    .line 186
    move/from16 p7, v3

    .line 187
    .line 188
    move-object p1, v4

    .line 189
    move p3, v5

    .line 190
    move/from16 p6, v6

    .line 191
    .line 192
    move-object/from16 p8, v7

    .line 193
    .line 194
    invoke-virtual/range {p1 .. p8}, Landroid/graphics/Path;->addRoundRect(FFFFFFLandroid/graphics/Path$Direction;)V

    .line 195
    .line 196
    .line 197
    goto :goto_2

    .line 198
    :cond_4
    move v3, v2

    .line 199
    move v2, v1

    .line 200
    move v1, v5

    .line 201
    if-eqz v8, :cond_5

    .line 202
    .line 203
    new-instance v4, Landroid/graphics/Path;

    .line 204
    .line 205
    invoke-direct {v4}, Landroid/graphics/Path;-><init>()V

    .line 206
    .line 207
    .line 208
    sget-object v5, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 209
    .line 210
    move p2, v0

    .line 211
    move p3, v1

    .line 212
    move p4, v2

    .line 213
    move p5, v3

    .line 214
    move-object p1, v4

    .line 215
    move-object/from16 p6, v5

    .line 216
    .line 217
    invoke-virtual/range {p1 .. p6}, Landroid/graphics/Path;->addRect(FFFFLandroid/graphics/Path$Direction;)V

    .line 218
    .line 219
    .line 220
    goto :goto_2

    .line 221
    :cond_5
    const/4 v4, 0x0

    .line 222
    :goto_2
    iput-object v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->clipPath:Landroid/graphics/Path;

    .line 223
    .line 224
    return-void
.end method

.method public synthetic constructor <init>(Landroid/graphics/drawable/Drawable;IIIZLjava/lang/String;ZLcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 11

    move/from16 v0, p9

    and-int/lit8 v1, v0, 0x20

    if-eqz v1, :cond_0

    .line 225
    const-string v1, ""

    move-object v8, v1

    goto :goto_0

    :cond_0
    move-object/from16 v8, p6

    :goto_0
    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_1

    const/4 v1, 0x1

    move v9, v1

    goto :goto_1

    :cond_1
    move/from16 v9, p7

    :goto_1
    and-int/lit16 v0, v0, 0x80

    if-eqz v0, :cond_2

    const/4 v0, 0x0

    move-object v10, v0

    :goto_2
    move-object v2, p0

    move-object v3, p1

    move v4, p2

    move v5, p3

    move v6, p4

    move/from16 v7, p5

    goto :goto_3

    :cond_2
    move-object/from16 v10, p8

    goto :goto_2

    .line 226
    :goto_3
    invoke-direct/range {v2 .. v10}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;-><init>(Landroid/graphics/drawable/Drawable;IIIZLjava/lang/String;ZLcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V

    return-void
.end method

.method public static synthetic a(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->scheduleCacheBitmap$lambda$0(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final resizeModeSize(II)Li12;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II)",
            "Li12;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->resizeMode:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "stretch"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetWidth:I

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetHeight:I

    .line 18
    .line 19
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    new-instance p2, Li12;

    .line 24
    .line 25
    invoke-direct {p2, p1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    return-object p2

    .line 29
    :cond_0
    int-to-float v0, v1

    .line 30
    int-to-float p1, p1

    .line 31
    div-float/2addr v0, p1

    .line 32
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetHeight:I

    .line 33
    .line 34
    int-to-float v1, v1

    .line 35
    int-to-float p2, p2

    .line 36
    div-float/2addr v1, p2

    .line 37
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->resizeMode:Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    const v3, -0x514d33ab

    .line 44
    .line 45
    .line 46
    const/high16 v4, 0x3f800000    # 1.0f

    .line 47
    .line 48
    if-eq v2, v3, :cond_2

    .line 49
    .line 50
    const v3, 0x33af38

    .line 51
    .line 52
    .line 53
    if-eq v2, v3, :cond_1

    .line 54
    .line 55
    const v3, 0x38b724d4

    .line 56
    .line 57
    .line 58
    if-ne v2, v3, :cond_3

    .line 59
    .line 60
    const-string v2, "contain"

    .line 61
    .line 62
    invoke-virtual {p0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    if-eqz p0, :cond_3

    .line 67
    .line 68
    invoke-static {v0, v1}, Ljava/lang/Math;->min(FF)F

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    goto :goto_1

    .line 73
    :cond_1
    const-string v2, "none"

    .line 74
    .line 75
    invoke-virtual {p0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    if-nez p0, :cond_5

    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_2
    const-string v2, "center"

    .line 83
    .line 84
    invoke-virtual {p0, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result p0

    .line 88
    if-nez p0, :cond_4

    .line 89
    .line 90
    :cond_3
    :goto_0
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 91
    .line 92
    .line 93
    move-result v4

    .line 94
    goto :goto_1

    .line 95
    :cond_4
    invoke-static {v0, v1}, Ljava/lang/Math;->min(FF)F

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    invoke-static {v4, p0}, Ljava/lang/Math;->min(FF)F

    .line 100
    .line 101
    .line 102
    move-result v4

    .line 103
    :cond_5
    :goto_1
    mul-float/2addr p1, v4

    .line 104
    float-to-int p0, p1

    .line 105
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    mul-float/2addr p2, v4

    .line 110
    float-to-int p1, p2

    .line 111
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    new-instance p2, Li12;

    .line 116
    .line 117
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    return-object p2
.end method

.method private final scheduleCacheBitmap()V
    .locals 7

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->hasCached:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->cacheKey:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 6
    .line 7
    if-eqz v6, :cond_0

    .line 8
    .line 9
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetWidth:I

    .line 10
    .line 11
    if-lez v2, :cond_0

    .line 12
    .line 13
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetHeight:I

    .line 14
    .line 15
    if-lez v3, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->hasCached:Z

    .line 19
    .line 20
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->clipPath:Landroid/graphics/Path;

    .line 21
    .line 22
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 23
    .line 24
    invoke-static {}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->access$getCacheExecutor$cp()Ljava/util/concurrent/ExecutorService;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    new-instance v1, Lcom/swmansion/enriched/markdown/spans/a;

    .line 29
    .line 30
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/spans/a;-><init>(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V

    .line 31
    .line 32
    .line 33
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    return-void
.end method

.method private static final scheduleCacheBitmap$lambda$0(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V
    .locals 8

    .line 1
    :try_start_0
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 2
    .line 3
    invoke-static {p0, p1, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 4
    .line 5
    .line 6
    move-result-object v7

    .line 7
    new-instance v1, Landroid/graphics/Canvas;

    .line 8
    .line 9
    invoke-direct {v1, v7}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 10
    .line 11
    .line 12
    if-eqz p2, :cond_0

    .line 13
    .line 14
    invoke-virtual {v1}, Landroid/graphics/Canvas;->save()I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    invoke-virtual {v1, p2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z
    :try_end_0
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    .line 21
    :try_start_1
    invoke-virtual {p3, v1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    .line 24
    :try_start_2
    invoke-virtual {v1, v2}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :catchall_0
    move-exception v0

    .line 29
    move-object p2, v0

    .line 30
    invoke-virtual {v1, v2}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 31
    .line 32
    .line 33
    throw p2

    .line 34
    :cond_0
    invoke-virtual {p3, v1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 35
    .line 36
    .line 37
    :goto_0
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 38
    .line 39
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->getUrl()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->getWidth()I

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->getHeight()I

    .line 48
    .line 49
    .line 50
    move-result v4

    .line 51
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->getBorderRadius()I

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;->getResizeMode()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v6

    .line 59
    invoke-virtual/range {v1 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->putProcessed(Ljava/lang/String;IIILjava/lang/String;Landroid/graphics/Bitmap;)V
    :try_end_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_2 .. :try_end_2} :catch_0

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :catch_0
    new-instance p2, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    const-string p3, "OOM caching bitmap "

    .line 66
    .line 67
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string p0, "x"

    .line 74
    .line 75
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    const-string p1, "ScaledImageDrawable"

    .line 86
    .line 87
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 88
    .line 89
    .line 90
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->clipPath:Landroid/graphics/Path;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->clipPath:Landroid/graphics/Path;

    .line 13
    .line 14
    invoke-virtual {p1, v1}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 15
    .line 16
    .line 17
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 18
    .line 19
    invoke-virtual {v1, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1, v0}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    invoke-virtual {p1, v0}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 28
    .line 29
    .line 30
    throw p0

    .line 31
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    invoke-virtual {v0, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 34
    .line 35
    .line 36
    :goto_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->scheduleCacheBitmap()V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public getIntrinsicHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetHeight:I

    .line 2
    .line 3
    return p0
.end method

.method public getIntrinsicWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->targetWidth:I

    .line 2
    .line 3
    return p0
.end method

.method public getOpacity()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getOpacity()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public setAlpha(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->imageDrawable:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/graphics/drawable/Drawable;->setColorFilter(Landroid/graphics/ColorFilter;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
