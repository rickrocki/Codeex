.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$Companion;,
        Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;
    }
.end annotation


# static fields
.field private static final ALPHA_RANGE:F = 0.2f

.field private static final ALPHA_SPEED:I = 0x5

.field private static final BASE_PARTICLE_DENSITY:F = 8.0f

.field private static final BASE_PARTICLE_SPEED:F = 20.0f

.field public static final Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$Companion;

.field private static final DOT_RADIUS:F = 3.0f

.field private static final INITIAL_CAPACITY:I = 0x40

.field private static final LIFETIME_RANGE:F = 0.3f

.field private static final PARTICLE_AGE:I = 0x8

.field private static final PARTICLE_ALPHA:I = 0x4

.field private static final PARTICLE_LIFETIME:I = 0x7

.field private static final PARTICLE_SCALE:I = 0x6

.field private static final POSITION_X:I = 0x0

.field private static final POSITION_Y:I = 0x1

.field private static final PRIMARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

.field private static final REVEAL_ALPHA_SPEED_MULTIPLIER:F = 6.0f

.field private static final REVEAL_VELOCITY_MULTIPLIER:F = 10.0f

.field private static final SCALE_RANGE:F = 0.3f

.field private static final SECONDARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

.field private static final SEED_FRAMES:I = 0x1e

.field private static final STRIDE:I = 0x9

.field private static final TWO_PI:F

.field private static final VELOCITY_RANGE:F = 0.5f

.field private static final VELOCITY_X:I = 0x2

.field private static final VELOCITY_Y:I = 0x3


# instance fields
.field private accumulatedPrimaryBirths:F

.field private accumulatedSecondaryBirths:F

.field private final colorBlue:I

.field private final colorGreen:I

.field private final colorRed:I

.field private final densityFactor:F

.field private height:F

.field private isRevealing:Z

.field private overallAlpha:F

.field private final paint:Landroid/graphics/Paint;

.field private particleCount:I

.field private particleData:[F

.field private primaryBirthRate:F

.field private revealCallback:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private revealFinished:Z

.field private revealStartTime:J

.field private secondaryBirthRate:F

.field private final speedFactor:F

.field private width:F


# direct methods
.method static constructor <clinit>()V
    .locals 8

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$Companion;

    .line 8
    .line 9
    const v0, 0x40c90fdb

    .line 10
    .line 11
    .line 12
    sput v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->TWO_PI:F

    .line 13
    .line 14
    new-instance v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 15
    .line 16
    const/high16 v5, -0x41800000    # -0.25f

    .line 17
    .line 18
    const v6, 0x3c54fdf4    # 0.013f

    .line 19
    .line 20
    .line 21
    const v2, 0x3fcccccd    # 1.6f

    .line 22
    .line 23
    .line 24
    const/high16 v3, 0x41000000    # 8.0f

    .line 25
    .line 26
    const/high16 v4, 0x3e800000    # 0.25f

    .line 27
    .line 28
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;-><init>(FFFFF)V

    .line 29
    .line 30
    .line 31
    sput-object v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->PRIMARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 32
    .line 33
    new-instance v2, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 34
    .line 35
    const v6, -0x41666666    # -0.3f

    .line 36
    .line 37
    .line 38
    const v7, 0x3be56042    # 0.007f

    .line 39
    .line 40
    .line 41
    const v3, 0x3f99999a    # 1.2f

    .line 42
    .line 43
    .line 44
    const/high16 v4, 0x41400000    # 12.0f

    .line 45
    .line 46
    const v5, 0x3e3851ec    # 0.18f

    .line 47
    .line 48
    .line 49
    invoke-direct/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;-><init>(FFFFF)V

    .line 50
    .line 51
    .line 52
    sput-object v2, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->SECONDARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 53
    .line 54
    return-void
.end method

.method public constructor <init>(IFF)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x240

    .line 5
    .line 6
    new-array v0, v0, [F

    .line 7
    .line 8
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 9
    .line 10
    new-instance v0, Landroid/graphics/Paint;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->paint:Landroid/graphics/Paint;

    .line 17
    .line 18
    invoke-static {p1}, Landroid/graphics/Color;->red(I)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorRed:I

    .line 23
    .line 24
    invoke-static {p1}, Landroid/graphics/Color;->green(I)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorGreen:I

    .line 29
    .line 30
    invoke-static {p1}, Landroid/graphics/Color;->blue(I)I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorBlue:I

    .line 35
    .line 36
    const/high16 p1, 0x41000000    # 8.0f

    .line 37
    .line 38
    div-float/2addr p2, p1

    .line 39
    iput p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->densityFactor:F

    .line 40
    .line 41
    const/high16 p1, 0x41a00000    # 20.0f

    .line 42
    .line 43
    div-float/2addr p3, p1

    .line 44
    iput p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->speedFactor:F

    .line 45
    .line 46
    const-wide/16 p1, -0x1

    .line 47
    .line 48
    iput-wide p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealStartTime:J

    .line 49
    .line 50
    const/high16 p1, 0x3f800000    # 1.0f

    .line 51
    .line 52
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->overallAlpha:F

    .line 53
    .line 54
    return-void
.end method

.method private final emitParticle(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;)V
    .locals 13

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->ensureCapacity(I)V

    .line 6
    .line 7
    .line 8
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 9
    .line 10
    mul-int/lit8 v0, v0, 0x9

    .line 11
    .line 12
    sget-object v1, Ld92;->W:Lc92;

    .line 13
    .line 14
    invoke-virtual {v1}, Lc92;->a()F

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    sget v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->TWO_PI:F

    .line 19
    .line 20
    mul-float/2addr v2, v3

    .line 21
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getVelocity()F

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    iget v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->speedFactor:F

    .line 26
    .line 27
    mul-float/2addr v3, v4

    .line 28
    invoke-virtual {v1}, Lc92;->a()F

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    const/high16 v5, 0x3f000000    # 0.5f

    .line 33
    .line 34
    sub-float/2addr v4, v5

    .line 35
    mul-float/2addr v4, v5

    .line 36
    const/high16 v6, 0x40000000    # 2.0f

    .line 37
    .line 38
    mul-float/2addr v4, v6

    .line 39
    const/high16 v7, 0x3f800000    # 1.0f

    .line 40
    .line 41
    add-float/2addr v4, v7

    .line 42
    mul-float/2addr v4, v3

    .line 43
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 44
    .line 45
    invoke-virtual {v1}, Lc92;->a()F

    .line 46
    .line 47
    .line 48
    move-result v8

    .line 49
    iget v9, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->width:F

    .line 50
    .line 51
    mul-float/2addr v8, v9

    .line 52
    aput v8, v3, v0

    .line 53
    .line 54
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 55
    .line 56
    add-int/lit8 v8, v0, 0x1

    .line 57
    .line 58
    invoke-virtual {v1}, Lc92;->a()F

    .line 59
    .line 60
    .line 61
    move-result v9

    .line 62
    iget v10, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 63
    .line 64
    mul-float/2addr v9, v10

    .line 65
    aput v9, v3, v8

    .line 66
    .line 67
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 68
    .line 69
    add-int/lit8 v8, v0, 0x2

    .line 70
    .line 71
    float-to-double v9, v2

    .line 72
    invoke-static {v9, v10}, Ljava/lang/Math;->cos(D)D

    .line 73
    .line 74
    .line 75
    move-result-wide v11

    .line 76
    double-to-float v2, v11

    .line 77
    mul-float/2addr v2, v4

    .line 78
    aput v2, v3, v8

    .line 79
    .line 80
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 81
    .line 82
    add-int/lit8 v3, v0, 0x3

    .line 83
    .line 84
    invoke-static {v9, v10}, Ljava/lang/Math;->sin(D)D

    .line 85
    .line 86
    .line 87
    move-result-wide v8

    .line 88
    double-to-float v8, v8

    .line 89
    mul-float/2addr v8, v4

    .line 90
    aput v8, v2, v3

    .line 91
    .line 92
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 93
    .line 94
    add-int/lit8 v3, v0, 0x4

    .line 95
    .line 96
    invoke-virtual {v1}, Lc92;->a()F

    .line 97
    .line 98
    .line 99
    move-result v4

    .line 100
    const v8, 0x3e4ccccd    # 0.2f

    .line 101
    .line 102
    .line 103
    mul-float/2addr v4, v8

    .line 104
    mul-float/2addr v4, v6

    .line 105
    const v8, 0x3f4ccccd    # 0.8f

    .line 106
    .line 107
    .line 108
    add-float/2addr v4, v8

    .line 109
    const/4 v8, 0x0

    .line 110
    invoke-static {v4, v8, v7}, Lhw3;->b(FFF)F

    .line 111
    .line 112
    .line 113
    move-result v4

    .line 114
    aput v4, v2, v3

    .line 115
    .line 116
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 117
    .line 118
    add-int/lit8 v3, v0, 0x5

    .line 119
    .line 120
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getAlphaSpeed()F

    .line 121
    .line 122
    .line 123
    move-result v4

    .line 124
    aput v4, v2, v3

    .line 125
    .line 126
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 127
    .line 128
    add-int/lit8 v3, v0, 0x6

    .line 129
    .line 130
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getScale()F

    .line 131
    .line 132
    .line 133
    move-result v4

    .line 134
    invoke-virtual {v1}, Lc92;->a()F

    .line 135
    .line 136
    .line 137
    move-result v9

    .line 138
    sub-float/2addr v9, v5

    .line 139
    const v10, 0x3e99999a    # 0.3f

    .line 140
    .line 141
    .line 142
    mul-float/2addr v9, v10

    .line 143
    mul-float/2addr v9, v6

    .line 144
    add-float/2addr v9, v7

    .line 145
    mul-float/2addr v9, v4

    .line 146
    aput v9, v2, v3

    .line 147
    .line 148
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 149
    .line 150
    add-int/lit8 v3, v0, 0x7

    .line 151
    .line 152
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getLifetime()F

    .line 153
    .line 154
    .line 155
    move-result p1

    .line 156
    invoke-virtual {v1}, Lc92;->a()F

    .line 157
    .line 158
    .line 159
    move-result v1

    .line 160
    sub-float/2addr v1, v5

    .line 161
    mul-float/2addr v1, v10

    .line 162
    mul-float/2addr v1, v6

    .line 163
    add-float/2addr v1, v7

    .line 164
    mul-float/2addr v1, p1

    .line 165
    aput v1, v2, v3

    .line 166
    .line 167
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 168
    .line 169
    add-int/lit8 v0, v0, 0x8

    .line 170
    .line 171
    aput v8, p1, v0

    .line 172
    .line 173
    iget p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 174
    .line 175
    add-int/lit8 p1, p1, 0x1

    .line 176
    .line 177
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 178
    .line 179
    return-void
.end method

.method private final ensureCapacity(I)V
    .locals 2

    .line 1
    mul-int/lit8 p1, p1, 0x9

    .line 2
    .line 3
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 4
    .line 5
    array-length v1, v0

    .line 6
    if-gt p1, v1, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    array-length v1, v0

    .line 10
    shl-int/lit8 v1, v1, 0x1

    .line 11
    .line 12
    if-lt v1, p1, :cond_1

    .line 13
    .line 14
    move p1, v1

    .line 15
    :cond_1
    invoke-static {v0, p1}, Ljava/util/Arrays;->copyOf([FI)[F

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 20
    .line 21
    return-void
.end method

.method private final seedInitialParticles()V
    .locals 11

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    const/4 v2, 0x0

    .line 4
    const/16 v3, 0x1e

    .line 5
    .line 6
    if-ge v1, v3, :cond_1

    .line 7
    .line 8
    const v3, 0x3c83126f    # 0.016f

    .line 9
    .line 10
    .line 11
    invoke-direct {p0, v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->spawnParticles(F)V

    .line 12
    .line 13
    .line 14
    iget v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 15
    .line 16
    move v5, v0

    .line 17
    :goto_1
    if-ge v5, v4, :cond_0

    .line 18
    .line 19
    mul-int/lit8 v6, v5, 0x9

    .line 20
    .line 21
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 22
    .line 23
    add-int/lit8 v8, v6, 0x8

    .line 24
    .line 25
    aget v9, v7, v8

    .line 26
    .line 27
    add-float/2addr v9, v3

    .line 28
    aput v9, v7, v8

    .line 29
    .line 30
    aget v8, v7, v6

    .line 31
    .line 32
    add-int/lit8 v9, v6, 0x2

    .line 33
    .line 34
    aget v9, v7, v9

    .line 35
    .line 36
    mul-float/2addr v9, v3

    .line 37
    add-float/2addr v9, v8

    .line 38
    aput v9, v7, v6

    .line 39
    .line 40
    add-int/lit8 v8, v6, 0x1

    .line 41
    .line 42
    aget v9, v7, v8

    .line 43
    .line 44
    add-int/lit8 v10, v6, 0x3

    .line 45
    .line 46
    aget v10, v7, v10

    .line 47
    .line 48
    mul-float/2addr v10, v3

    .line 49
    add-float/2addr v10, v9

    .line 50
    aput v10, v7, v8

    .line 51
    .line 52
    add-int/lit8 v8, v6, 0x4

    .line 53
    .line 54
    aget v9, v7, v8

    .line 55
    .line 56
    add-int/lit8 v6, v6, 0x5

    .line 57
    .line 58
    aget v6, v7, v6

    .line 59
    .line 60
    mul-float/2addr v6, v3

    .line 61
    add-float/2addr v6, v9

    .line 62
    const/high16 v9, 0x3f800000    # 1.0f

    .line 63
    .line 64
    invoke-static {v6, v2, v9}, Lhw3;->b(FFF)F

    .line 65
    .line 66
    .line 67
    move-result v6

    .line 68
    aput v6, v7, v8

    .line 69
    .line 70
    add-int/lit8 v5, v5, 0x1

    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_1
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->updateAndCompact(F)V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method private final spawnParticles(F)V
    .locals 2

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedPrimaryBirths:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->primaryBirthRate:F

    .line 4
    .line 5
    mul-float/2addr v1, p1

    .line 6
    add-float/2addr v1, v0

    .line 7
    iput v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedPrimaryBirths:F

    .line 8
    .line 9
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedSecondaryBirths:F

    .line 10
    .line 11
    iget v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->secondaryBirthRate:F

    .line 12
    .line 13
    mul-float/2addr v1, p1

    .line 14
    add-float/2addr v1, v0

    .line 15
    iput v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedSecondaryBirths:F

    .line 16
    .line 17
    :goto_0
    iget p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedPrimaryBirths:F

    .line 18
    .line 19
    const/high16 v0, 0x3f800000    # 1.0f

    .line 20
    .line 21
    cmpl-float v1, p1, v0

    .line 22
    .line 23
    if-ltz v1, :cond_0

    .line 24
    .line 25
    sub-float/2addr p1, v0

    .line 26
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedPrimaryBirths:F

    .line 27
    .line 28
    sget-object p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->PRIMARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 29
    .line 30
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->emitParticle(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    :goto_1
    iget p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedSecondaryBirths:F

    .line 35
    .line 36
    cmpl-float v1, p1, v0

    .line 37
    .line 38
    if-ltz v1, :cond_1

    .line 39
    .line 40
    sub-float/2addr p1, v0

    .line 41
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->accumulatedSecondaryBirths:F

    .line 42
    .line 43
    sget-object p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->SECONDARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 44
    .line 45
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->emitParticle(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;)V

    .line 46
    .line 47
    .line 48
    goto :goto_1

    .line 49
    :cond_1
    return-void
.end method

.method private final updateAndCompact(F)V
    .locals 10

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    move v2, v1

    .line 5
    :goto_0
    if-ge v1, v0, :cond_2

    .line 6
    .line 7
    mul-int/lit8 v3, v1, 0x9

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 10
    .line 11
    add-int/lit8 v5, v3, 0x8

    .line 12
    .line 13
    aget v5, v4, v5

    .line 14
    .line 15
    add-float/2addr v5, p1

    .line 16
    add-int/lit8 v6, v3, 0x4

    .line 17
    .line 18
    aget v6, v4, v6

    .line 19
    .line 20
    add-int/lit8 v7, v3, 0x5

    .line 21
    .line 22
    aget v4, v4, v7

    .line 23
    .line 24
    mul-float/2addr v4, p1

    .line 25
    add-float/2addr v4, v6

    .line 26
    const/high16 v6, 0x3f800000    # 1.0f

    .line 27
    .line 28
    const/4 v7, 0x0

    .line 29
    invoke-static {v4, v7, v6}, Lhw3;->b(FFF)F

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 34
    .line 35
    add-int/lit8 v8, v3, 0x7

    .line 36
    .line 37
    aget v8, v6, v8

    .line 38
    .line 39
    cmpl-float v8, v5, v8

    .line 40
    .line 41
    if-gez v8, :cond_1

    .line 42
    .line 43
    cmpg-float v7, v4, v7

    .line 44
    .line 45
    if-lez v7, :cond_1

    .line 46
    .line 47
    mul-int/lit8 v7, v2, 0x9

    .line 48
    .line 49
    if-eq v7, v3, :cond_0

    .line 50
    .line 51
    const/16 v8, 0x9

    .line 52
    .line 53
    invoke-static {v6, v3, v6, v7, v8}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 54
    .line 55
    .line 56
    :cond_0
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 57
    .line 58
    aget v6, v3, v7

    .line 59
    .line 60
    add-int/lit8 v8, v7, 0x2

    .line 61
    .line 62
    aget v8, v3, v8

    .line 63
    .line 64
    mul-float/2addr v8, p1

    .line 65
    add-float/2addr v8, v6

    .line 66
    aput v8, v3, v7

    .line 67
    .line 68
    add-int/lit8 v6, v7, 0x1

    .line 69
    .line 70
    aget v8, v3, v6

    .line 71
    .line 72
    add-int/lit8 v9, v7, 0x3

    .line 73
    .line 74
    aget v9, v3, v9

    .line 75
    .line 76
    mul-float/2addr v9, p1

    .line 77
    add-float/2addr v9, v8

    .line 78
    aput v9, v3, v6

    .line 79
    .line 80
    add-int/lit8 v6, v7, 0x4

    .line 81
    .line 82
    aput v4, v3, v6

    .line 83
    .line 84
    add-int/lit8 v7, v7, 0x8

    .line 85
    .line 86
    aput v5, v3, v7

    .line 87
    .line 88
    add-int/lit8 v2, v2, 0x1

    .line 89
    .line 90
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_2
    iput v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 94
    .line 95
    return-void
.end method


# virtual methods
.method public final draw(Landroid/graphics/Canvas;FF)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->width:F

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    cmpg-float v0, v0, v1

    .line 8
    .line 9
    if-lez v0, :cond_2

    .line 10
    .line 11
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 12
    .line 13
    cmpg-float v0, v0, v1

    .line 14
    .line 15
    if-lez v0, :cond_2

    .line 16
    .line 17
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 18
    .line 19
    if-eqz v0, :cond_2

    .line 20
    .line 21
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 22
    .line 23
    .line 24
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->width:F

    .line 25
    .line 26
    add-float/2addr v0, p2

    .line 27
    iget v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 28
    .line 29
    add-float/2addr v1, p3

    .line 30
    invoke-virtual {p1, p2, p3, v0, v1}, Landroid/graphics/Canvas;->clipRect(FFFF)Z

    .line 31
    .line 32
    .line 33
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 34
    .line 35
    const/4 v1, 0x0

    .line 36
    move v2, v1

    .line 37
    :goto_0
    if-ge v2, v0, :cond_1

    .line 38
    .line 39
    mul-int/lit8 v3, v2, 0x9

    .line 40
    .line 41
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 42
    .line 43
    add-int/lit8 v5, v3, 0x4

    .line 44
    .line 45
    aget v4, v4, v5

    .line 46
    .line 47
    iget v5, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->overallAlpha:F

    .line 48
    .line 49
    mul-float/2addr v4, v5

    .line 50
    const/high16 v5, 0x437f0000    # 255.0f

    .line 51
    .line 52
    mul-float/2addr v4, v5

    .line 53
    float-to-int v4, v4

    .line 54
    const/16 v5, 0xff

    .line 55
    .line 56
    invoke-static {v4, v1, v5}, Lhw3;->c(III)I

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    if-lez v4, :cond_0

    .line 61
    .line 62
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->paint:Landroid/graphics/Paint;

    .line 63
    .line 64
    iget v6, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorRed:I

    .line 65
    .line 66
    iget v7, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorGreen:I

    .line 67
    .line 68
    iget v8, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->colorBlue:I

    .line 69
    .line 70
    invoke-static {v4, v6, v7, v8}, Landroid/graphics/Color;->argb(IIII)I

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    invoke-virtual {v5, v4}, Landroid/graphics/Paint;->setColor(I)V

    .line 75
    .line 76
    .line 77
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 78
    .line 79
    aget v5, v4, v3

    .line 80
    .line 81
    add-float/2addr v5, p2

    .line 82
    add-int/lit8 v6, v3, 0x1

    .line 83
    .line 84
    aget v6, v4, v6

    .line 85
    .line 86
    add-float/2addr v6, p3

    .line 87
    add-int/lit8 v3, v3, 0x6

    .line 88
    .line 89
    aget v3, v4, v3

    .line 90
    .line 91
    const/high16 v4, 0x40400000    # 3.0f

    .line 92
    .line 93
    mul-float/2addr v3, v4

    .line 94
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->paint:Landroid/graphics/Paint;

    .line 95
    .line 96
    invoke-virtual {p1, v5, v6, v3, v4}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 97
    .line 98
    .line 99
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_1
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 103
    .line 104
    .line 105
    :cond_2
    return-void
.end method

.method public final getOverallAlpha()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->overallAlpha:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRevealFinished()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealFinished:Z

    .line 2
    .line 3
    return p0
.end method

.method public final setSize(FF)V
    .locals 5

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->width:F

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    cmpg-float v2, v0, v1

    .line 5
    .line 6
    if-lez v2, :cond_0

    .line 7
    .line 8
    iget v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 9
    .line 10
    cmpg-float v2, v2, v1

    .line 11
    .line 12
    if-lez v2, :cond_0

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 v2, 0x1

    .line 17
    :goto_0
    cmpg-float v0, p1, v0

    .line 18
    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 22
    .line 23
    cmpg-float v0, p2, v0

    .line 24
    .line 25
    if-eqz v0, :cond_2

    .line 26
    .line 27
    :cond_1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->width:F

    .line 28
    .line 29
    iput p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->height:F

    .line 30
    .line 31
    mul-float v0, p1, p2

    .line 32
    .line 33
    sget-object v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->PRIMARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 34
    .line 35
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getDensityFactor()F

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    mul-float/2addr v3, v0

    .line 40
    iget v4, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->densityFactor:F

    .line 41
    .line 42
    mul-float/2addr v3, v4

    .line 43
    const/high16 v4, 0x40400000    # 3.0f

    .line 44
    .line 45
    invoke-static {v4, v3}, Ljava/lang/Math;->max(FF)F

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    iput v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->primaryBirthRate:F

    .line 50
    .line 51
    sget-object v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->SECONDARY_DOT:Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;

    .line 52
    .line 53
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable$DotType;->getDensityFactor()F

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    mul-float/2addr v0, v3

    .line 58
    iget v3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->densityFactor:F

    .line 59
    .line 60
    mul-float/2addr v0, v3

    .line 61
    const/high16 v3, 0x3fc00000    # 1.5f

    .line 62
    .line 63
    invoke-static {v3, v0}, Ljava/lang/Math;->max(FF)F

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->secondaryBirthRate:F

    .line 68
    .line 69
    if-eqz v2, :cond_2

    .line 70
    .line 71
    cmpl-float p1, p1, v1

    .line 72
    .line 73
    if-lez p1, :cond_2

    .line 74
    .line 75
    cmpl-float p1, p2, v1

    .line 76
    .line 77
    if-lez p1, :cond_2

    .line 78
    .line 79
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->isRevealing:Z

    .line 80
    .line 81
    if-nez p1, :cond_2

    .line 82
    .line 83
    iget p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 84
    .line 85
    if-nez p1, :cond_2

    .line 86
    .line 87
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->seedInitialParticles()V

    .line 88
    .line 89
    .line 90
    :cond_2
    return-void
.end method

.method public final startReveal(Lsy0;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->isRevealing:Z

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->isRevealing:Z

    .line 10
    .line 11
    const-wide/16 v0, -0x1

    .line 12
    .line 13
    iput-wide v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealStartTime:J

    .line 14
    .line 15
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealCallback:Lsy0;

    .line 16
    .line 17
    iget p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 18
    .line 19
    const/4 v0, 0x0

    .line 20
    :goto_0
    if-ge v0, p1, :cond_0

    .line 21
    .line 22
    mul-int/lit8 v1, v0, 0x9

    .line 23
    .line 24
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleData:[F

    .line 25
    .line 26
    add-int/lit8 v3, v1, 0x2

    .line 27
    .line 28
    aget v4, v2, v3

    .line 29
    .line 30
    const/high16 v5, 0x41200000    # 10.0f

    .line 31
    .line 32
    mul-float/2addr v4, v5

    .line 33
    aput v4, v2, v3

    .line 34
    .line 35
    add-int/lit8 v3, v1, 0x3

    .line 36
    .line 37
    aget v4, v2, v3

    .line 38
    .line 39
    mul-float/2addr v4, v5

    .line 40
    aput v4, v2, v3

    .line 41
    .line 42
    add-int/lit8 v1, v1, 0x5

    .line 43
    .line 44
    aget v3, v2, v1

    .line 45
    .line 46
    const/high16 v4, 0x40c00000    # 6.0f

    .line 47
    .line 48
    mul-float/2addr v3, v4

    .line 49
    aput v3, v2, v1

    .line 50
    .line 51
    add-int/lit8 v0, v0, 0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_0
    return-void
.end method

.method public final update(FJ)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealFinished:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->isRevealing:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->spawnParticles(F)V

    .line 10
    .line 11
    .line 12
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->updateAndCompact(F)V

    .line 13
    .line 14
    .line 15
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->isRevealing:Z

    .line 16
    .line 17
    if-eqz p1, :cond_3

    .line 18
    .line 19
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealStartTime:J

    .line 20
    .line 21
    const-wide/16 v2, 0x0

    .line 22
    .line 23
    cmp-long p1, v0, v2

    .line 24
    .line 25
    if-gez p1, :cond_1

    .line 26
    .line 27
    iput-wide p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealStartTime:J

    .line 28
    .line 29
    move-wide v0, p2

    .line 30
    :cond_1
    sub-long/2addr p2, v0

    .line 31
    long-to-float p1, p2

    .line 32
    const/high16 p2, 0x43e10000    # 450.0f

    .line 33
    .line 34
    div-float/2addr p1, p2

    .line 35
    const/4 p2, 0x0

    .line 36
    const/high16 p3, 0x3f800000    # 1.0f

    .line 37
    .line 38
    invoke-static {p1, p2, p3}, Lhw3;->b(FFF)F

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    sub-float p2, p3, p1

    .line 43
    .line 44
    mul-float/2addr p2, p2

    .line 45
    iput p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->overallAlpha:F

    .line 46
    .line 47
    cmpl-float p1, p1, p3

    .line 48
    .line 49
    if-ltz p1, :cond_3

    .line 50
    .line 51
    const/4 p1, 0x1

    .line 52
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealFinished:Z

    .line 53
    .line 54
    const/4 p1, 0x0

    .line 55
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->particleCount:I

    .line 56
    .line 57
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealCallback:Lsy0;

    .line 58
    .line 59
    if-eqz p1, :cond_2

    .line 60
    .line 61
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    :cond_2
    const/4 p1, 0x0

    .line 65
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->revealCallback:Lsy0;

    .line 66
    .line 67
    :cond_3
    return-void
.end method
