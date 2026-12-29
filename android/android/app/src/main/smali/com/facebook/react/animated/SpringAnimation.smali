.class public final Lcom/facebook/react/animated/SpringAnimation;
.super Lcom/facebook/react/animated/AnimationDriver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/animated/SpringAnimation$Companion;,
        Lcom/facebook/react/animated/SpringAnimation$PhysicsState;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/animated/SpringAnimation$Companion;

.field private static final MAX_DELTA_TIME_SEC:D = 0.064


# instance fields
.field private currentLoop:I

.field private final currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

.field private displacementFromRestThreshold:D

.field private endValue:D

.field private initialVelocity:D

.field private iterations:I

.field private lastTime:J

.field private originalValue:D

.field private overshootClampingEnabled:Z

.field private restSpeedThreshold:D

.field private springDamping:D

.field private springMass:D

.field private springStarted:Z

.field private springStiffness:D

.field private startValue:D

.field private timeAccumulator:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/animated/SpringAnimation$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/animated/SpringAnimation$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/animated/SpringAnimation;->Companion:Lcom/facebook/react/animated/SpringAnimation$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/animated/AnimationDriver;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 8
    .line 9
    const/4 v5, 0x3

    .line 10
    const/4 v6, 0x0

    .line 11
    const-wide/16 v1, 0x0

    .line 12
    .line 13
    const-wide/16 v3, 0x0

    .line 14
    .line 15
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;-><init>(DDILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 19
    .line 20
    const-string v1, "initialVelocity"

    .line 21
    .line 22
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 23
    .line 24
    .line 25
    move-result-wide v1

    .line 26
    invoke-virtual {v0, v1, v2}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setVelocity(D)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0, p1}, Lcom/facebook/react/animated/SpringAnimation;->resetConfig(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method private final advance(D)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/animated/SpringAnimation;->isAtRest()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_2

    .line 8
    .line 9
    const-wide v1, 0x3fb0624dd2f1a9fcL    # 0.064

    .line 10
    .line 11
    .line 12
    .line 13
    .line 14
    cmpl-double v3, p1, v1

    .line 15
    .line 16
    if-gtz v3, :cond_0

    .line 17
    .line 18
    move-wide/from16 v1, p1

    .line 19
    .line 20
    :cond_0
    iget-wide v3, v0, Lcom/facebook/react/animated/SpringAnimation;->timeAccumulator:D

    .line 21
    .line 22
    add-double/2addr v3, v1

    .line 23
    iput-wide v3, v0, Lcom/facebook/react/animated/SpringAnimation;->timeAccumulator:D

    .line 24
    .line 25
    iget-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->springDamping:D

    .line 26
    .line 27
    iget-wide v3, v0, Lcom/facebook/react/animated/SpringAnimation;->springMass:D

    .line 28
    .line 29
    iget-wide v5, v0, Lcom/facebook/react/animated/SpringAnimation;->springStiffness:D

    .line 30
    .line 31
    iget-wide v7, v0, Lcom/facebook/react/animated/SpringAnimation;->initialVelocity:D

    .line 32
    .line 33
    neg-double v7, v7

    .line 34
    mul-double v9, v5, v3

    .line 35
    .line 36
    invoke-static {v9, v10}, Ljava/lang/Math;->sqrt(D)D

    .line 37
    .line 38
    .line 39
    move-result-wide v9

    .line 40
    const-wide/high16 v11, 0x4000000000000000L    # 2.0

    .line 41
    .line 42
    mul-double/2addr v9, v11

    .line 43
    div-double/2addr v1, v9

    .line 44
    div-double/2addr v5, v3

    .line 45
    invoke-static {v5, v6}, Ljava/lang/Math;->sqrt(D)D

    .line 46
    .line 47
    .line 48
    move-result-wide v3

    .line 49
    mul-double v5, v1, v1

    .line 50
    .line 51
    const-wide/high16 v9, 0x3ff0000000000000L    # 1.0

    .line 52
    .line 53
    sub-double v5, v9, v5

    .line 54
    .line 55
    invoke-static {v5, v6}, Ljava/lang/Math;->sqrt(D)D

    .line 56
    .line 57
    .line 58
    move-result-wide v5

    .line 59
    mul-double/2addr v5, v3

    .line 60
    iget-wide v11, v0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 61
    .line 62
    iget-wide v13, v0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 63
    .line 64
    sub-double/2addr v11, v13

    .line 65
    iget-wide v13, v0, Lcom/facebook/react/animated/SpringAnimation;->timeAccumulator:D

    .line 66
    .line 67
    cmpg-double v15, v1, v9

    .line 68
    .line 69
    move-wide/from16 p1, v9

    .line 70
    .line 71
    iget-wide v9, v0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 72
    .line 73
    if-gez v15, :cond_1

    .line 74
    .line 75
    move-wide v15, v5

    .line 76
    neg-double v5, v1

    .line 77
    mul-double/2addr v5, v3

    .line 78
    mul-double/2addr v5, v13

    .line 79
    invoke-static {v5, v6}, Ljava/lang/Math;->exp(D)D

    .line 80
    .line 81
    .line 82
    move-result-wide v5

    .line 83
    mul-double/2addr v1, v3

    .line 84
    mul-double v3, v1, v11

    .line 85
    .line 86
    add-double/2addr v3, v7

    .line 87
    div-double v7, v3, v15

    .line 88
    .line 89
    mul-double/2addr v13, v15

    .line 90
    invoke-static {v13, v14}, Ljava/lang/Math;->sin(D)D

    .line 91
    .line 92
    .line 93
    move-result-wide v17

    .line 94
    mul-double v17, v17, v7

    .line 95
    .line 96
    invoke-static {v13, v14}, Ljava/lang/Math;->cos(D)D

    .line 97
    .line 98
    .line 99
    move-result-wide v7

    .line 100
    mul-double/2addr v7, v11

    .line 101
    add-double v7, v7, v17

    .line 102
    .line 103
    mul-double/2addr v7, v5

    .line 104
    sub-double/2addr v9, v7

    .line 105
    mul-double/2addr v1, v5

    .line 106
    invoke-static {v13, v14}, Ljava/lang/Math;->sin(D)D

    .line 107
    .line 108
    .line 109
    move-result-wide v7

    .line 110
    mul-double/2addr v7, v3

    .line 111
    div-double/2addr v7, v15

    .line 112
    invoke-static {v13, v14}, Ljava/lang/Math;->cos(D)D

    .line 113
    .line 114
    .line 115
    move-result-wide v17

    .line 116
    mul-double v17, v17, v11

    .line 117
    .line 118
    add-double v17, v17, v7

    .line 119
    .line 120
    mul-double v17, v17, v1

    .line 121
    .line 122
    invoke-static {v13, v14}, Ljava/lang/Math;->cos(D)D

    .line 123
    .line 124
    .line 125
    move-result-wide v1

    .line 126
    mul-double/2addr v1, v3

    .line 127
    mul-double v3, v15, v11

    .line 128
    .line 129
    invoke-static {v13, v14}, Ljava/lang/Math;->sin(D)D

    .line 130
    .line 131
    .line 132
    move-result-wide v7

    .line 133
    mul-double/2addr v7, v3

    .line 134
    sub-double/2addr v1, v7

    .line 135
    mul-double/2addr v1, v5

    .line 136
    sub-double v17, v17, v1

    .line 137
    .line 138
    :goto_0
    move-wide/from16 v1, v17

    .line 139
    .line 140
    goto :goto_1

    .line 141
    :cond_1
    neg-double v1, v3

    .line 142
    mul-double/2addr v1, v13

    .line 143
    invoke-static {v1, v2}, Ljava/lang/Math;->exp(D)D

    .line 144
    .line 145
    .line 146
    move-result-wide v1

    .line 147
    mul-double v5, v3, v11

    .line 148
    .line 149
    add-double/2addr v5, v7

    .line 150
    mul-double/2addr v5, v13

    .line 151
    add-double/2addr v5, v11

    .line 152
    mul-double/2addr v5, v1

    .line 153
    sub-double/2addr v9, v5

    .line 154
    mul-double v5, v13, v3

    .line 155
    .line 156
    sub-double v5, v5, p1

    .line 157
    .line 158
    mul-double/2addr v5, v7

    .line 159
    mul-double/2addr v13, v11

    .line 160
    mul-double/2addr v3, v3

    .line 161
    mul-double/2addr v3, v13

    .line 162
    add-double/2addr v3, v5

    .line 163
    mul-double v17, v3, v1

    .line 164
    .line 165
    goto :goto_0

    .line 166
    :goto_1
    iget-object v3, v0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 167
    .line 168
    invoke-virtual {v3, v9, v10}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setPosition(D)V

    .line 169
    .line 170
    .line 171
    iget-object v3, v0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 172
    .line 173
    invoke-virtual {v3, v1, v2}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setVelocity(D)V

    .line 174
    .line 175
    .line 176
    invoke-direct {v0}, Lcom/facebook/react/animated/SpringAnimation;->isAtRest()Z

    .line 177
    .line 178
    .line 179
    move-result v1

    .line 180
    if-nez v1, :cond_3

    .line 181
    .line 182
    iget-boolean v1, v0, Lcom/facebook/react/animated/SpringAnimation;->overshootClampingEnabled:Z

    .line 183
    .line 184
    if-eqz v1, :cond_2

    .line 185
    .line 186
    invoke-direct {v0}, Lcom/facebook/react/animated/SpringAnimation;->isOvershooting()Z

    .line 187
    .line 188
    .line 189
    move-result v1

    .line 190
    if-nez v1, :cond_3

    .line 191
    .line 192
    :cond_2
    return-void

    .line 193
    :cond_3
    iget-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->springStiffness:D

    .line 194
    .line 195
    const-wide/16 v3, 0x0

    .line 196
    .line 197
    cmpl-double v1, v1, v3

    .line 198
    .line 199
    if-lez v1, :cond_4

    .line 200
    .line 201
    iget-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 202
    .line 203
    iput-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 204
    .line 205
    iget-object v5, v0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 206
    .line 207
    invoke-virtual {v5, v1, v2}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setPosition(D)V

    .line 208
    .line 209
    .line 210
    goto :goto_2

    .line 211
    :cond_4
    iget-object v1, v0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 212
    .line 213
    invoke-virtual {v1}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 214
    .line 215
    .line 216
    move-result-wide v1

    .line 217
    iput-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 218
    .line 219
    iput-wide v1, v0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 220
    .line 221
    :goto_2
    iget-object v0, v0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 222
    .line 223
    invoke-virtual {v0, v3, v4}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setVelocity(D)V

    .line 224
    .line 225
    .line 226
    return-void
.end method

.method private final getDisplacementDistanceForState(Lcom/facebook/react/animated/SpringAnimation$PhysicsState;)D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 4
    .line 5
    .line 6
    move-result-wide p0

    .line 7
    sub-double/2addr v0, p0

    .line 8
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 9
    .line 10
    .line 11
    move-result-wide p0

    .line 12
    return-wide p0
.end method

.method private final isAtRest()Z
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getVelocity()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    iget-wide v2, p0, Lcom/facebook/react/animated/SpringAnimation;->restSpeedThreshold:D

    .line 12
    .line 13
    cmpg-double v0, v0, v2

    .line 14
    .line 15
    if-gtz v0, :cond_1

    .line 16
    .line 17
    iget-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 18
    .line 19
    invoke-direct {p0, v0}, Lcom/facebook/react/animated/SpringAnimation;->getDisplacementDistanceForState(Lcom/facebook/react/animated/SpringAnimation$PhysicsState;)D

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    iget-wide v2, p0, Lcom/facebook/react/animated/SpringAnimation;->displacementFromRestThreshold:D

    .line 24
    .line 25
    cmpg-double v0, v0, v2

    .line 26
    .line 27
    if-lez v0, :cond_0

    .line 28
    .line 29
    iget-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springStiffness:D

    .line 30
    .line 31
    const-wide/16 v2, 0x0

    .line 32
    .line 33
    cmpg-double p0, v0, v2

    .line 34
    .line 35
    if-nez p0, :cond_1

    .line 36
    .line 37
    :cond_0
    const/4 p0, 0x1

    .line 38
    return p0

    .line 39
    :cond_1
    const/4 p0, 0x0

    .line 40
    return p0
.end method

.method private final isOvershooting()Z
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springStiffness:D

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmpl-double v0, v0, v2

    .line 6
    .line 7
    if-lez v0, :cond_2

    .line 8
    .line 9
    iget-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 10
    .line 11
    iget-wide v2, p0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 12
    .line 13
    cmpg-double v0, v0, v2

    .line 14
    .line 15
    if-gez v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 18
    .line 19
    invoke-virtual {v0}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    iget-wide v2, p0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 24
    .line 25
    cmpl-double v0, v0, v2

    .line 26
    .line 27
    if-gtz v0, :cond_1

    .line 28
    .line 29
    :cond_0
    iget-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 30
    .line 31
    cmpl-double v0, v0, v2

    .line 32
    .line 33
    if-lez v0, :cond_2

    .line 34
    .line 35
    iget-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 36
    .line 37
    invoke-virtual {v0}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 38
    .line 39
    .line 40
    move-result-wide v0

    .line 41
    iget-wide v2, p0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 42
    .line 43
    cmpg-double p0, v0, v2

    .line 44
    .line 45
    if-gez p0, :cond_2

    .line 46
    .line 47
    :cond_1
    const/4 p0, 0x1

    .line 48
    return p0

    .line 49
    :cond_2
    const/4 p0, 0x0

    .line 50
    return p0
.end method


# virtual methods
.method public resetConfig(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "stiffness"

    .line 5
    .line 6
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springStiffness:D

    .line 11
    .line 12
    const-string v0, "damping"

    .line 13
    .line 14
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 15
    .line 16
    .line 17
    move-result-wide v0

    .line 18
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springDamping:D

    .line 19
    .line 20
    const-string v0, "mass"

    .line 21
    .line 22
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 23
    .line 24
    .line 25
    move-result-wide v0

    .line 26
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springMass:D

    .line 27
    .line 28
    iget-object v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 29
    .line 30
    invoke-virtual {v0}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getVelocity()D

    .line 31
    .line 32
    .line 33
    move-result-wide v0

    .line 34
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->initialVelocity:D

    .line 35
    .line 36
    const-string v0, "toValue"

    .line 37
    .line 38
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 39
    .line 40
    .line 41
    move-result-wide v0

    .line 42
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->endValue:D

    .line 43
    .line 44
    const-string v0, "restSpeedThreshold"

    .line 45
    .line 46
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 47
    .line 48
    .line 49
    move-result-wide v0

    .line 50
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->restSpeedThreshold:D

    .line 51
    .line 52
    const-string v0, "restDisplacementThreshold"

    .line 53
    .line 54
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 55
    .line 56
    .line 57
    move-result-wide v0

    .line 58
    iput-wide v0, p0, Lcom/facebook/react/animated/SpringAnimation;->displacementFromRestThreshold:D

    .line 59
    .line 60
    const-string v0, "overshootClamping"

    .line 61
    .line 62
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    iput-boolean v0, p0, Lcom/facebook/react/animated/SpringAnimation;->overshootClampingEnabled:Z

    .line 67
    .line 68
    const-string v0, "iterations"

    .line 69
    .line 70
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    const/4 v2, 0x1

    .line 75
    if-eqz v1, :cond_0

    .line 76
    .line 77
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    goto :goto_0

    .line 82
    :cond_0
    move p1, v2

    .line 83
    :goto_0
    iput p1, p0, Lcom/facebook/react/animated/SpringAnimation;->iterations:I

    .line 84
    .line 85
    const/4 v0, 0x0

    .line 86
    if-eqz p1, :cond_1

    .line 87
    .line 88
    move v2, v0

    .line 89
    :cond_1
    iput-boolean v2, p0, Lcom/facebook/react/animated/AnimationDriver;->hasFinished:Z

    .line 90
    .line 91
    iput v0, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 92
    .line 93
    const-wide/16 v1, 0x0

    .line 94
    .line 95
    iput-wide v1, p0, Lcom/facebook/react/animated/SpringAnimation;->timeAccumulator:D

    .line 96
    .line 97
    iput-boolean v0, p0, Lcom/facebook/react/animated/SpringAnimation;->springStarted:Z

    .line 98
    .line 99
    return-void
.end method

.method public runAnimationStep(J)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/animated/AnimationDriver;->animatedValue:Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 2
    .line 3
    if-eqz v0, :cond_4

    .line 4
    .line 5
    const-wide/32 v1, 0xf4240

    .line 6
    .line 7
    .line 8
    div-long/2addr p1, v1

    .line 9
    iget-boolean v1, p0, Lcom/facebook/react/animated/SpringAnimation;->springStarted:Z

    .line 10
    .line 11
    const/4 v2, 0x1

    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    iget v1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 15
    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    iget-wide v3, v0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 19
    .line 20
    iput-wide v3, p0, Lcom/facebook/react/animated/SpringAnimation;->originalValue:D

    .line 21
    .line 22
    iput v2, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 23
    .line 24
    :cond_0
    iget-object v1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 25
    .line 26
    iget-wide v3, v0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 27
    .line 28
    invoke-virtual {v1, v3, v4}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->setPosition(D)V

    .line 29
    .line 30
    .line 31
    iget-object v1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 32
    .line 33
    invoke-virtual {v1}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 34
    .line 35
    .line 36
    move-result-wide v3

    .line 37
    iput-wide v3, p0, Lcom/facebook/react/animated/SpringAnimation;->startValue:D

    .line 38
    .line 39
    iput-wide p1, p0, Lcom/facebook/react/animated/SpringAnimation;->lastTime:J

    .line 40
    .line 41
    const-wide/16 v3, 0x0

    .line 42
    .line 43
    iput-wide v3, p0, Lcom/facebook/react/animated/SpringAnimation;->timeAccumulator:D

    .line 44
    .line 45
    iput-boolean v2, p0, Lcom/facebook/react/animated/SpringAnimation;->springStarted:Z

    .line 46
    .line 47
    :cond_1
    iget-wide v3, p0, Lcom/facebook/react/animated/SpringAnimation;->lastTime:J

    .line 48
    .line 49
    sub-long v3, p1, v3

    .line 50
    .line 51
    long-to-double v3, v3

    .line 52
    const-wide v5, 0x408f400000000000L    # 1000.0

    .line 53
    .line 54
    .line 55
    .line 56
    .line 57
    div-double/2addr v3, v5

    .line 58
    invoke-direct {p0, v3, v4}, Lcom/facebook/react/animated/SpringAnimation;->advance(D)V

    .line 59
    .line 60
    .line 61
    iput-wide p1, p0, Lcom/facebook/react/animated/SpringAnimation;->lastTime:J

    .line 62
    .line 63
    iget-object p1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentState:Lcom/facebook/react/animated/SpringAnimation$PhysicsState;

    .line 64
    .line 65
    invoke-virtual {p1}, Lcom/facebook/react/animated/SpringAnimation$PhysicsState;->getPosition()D

    .line 66
    .line 67
    .line 68
    move-result-wide p1

    .line 69
    iput-wide p1, v0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 70
    .line 71
    invoke-direct {p0}, Lcom/facebook/react/animated/SpringAnimation;->isAtRest()Z

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    if-eqz p1, :cond_3

    .line 76
    .line 77
    iget p1, p0, Lcom/facebook/react/animated/SpringAnimation;->iterations:I

    .line 78
    .line 79
    const/4 p2, -0x1

    .line 80
    if-eq p1, p2, :cond_2

    .line 81
    .line 82
    iget p2, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 83
    .line 84
    if-lt p2, p1, :cond_2

    .line 85
    .line 86
    iput-boolean v2, p0, Lcom/facebook/react/animated/AnimationDriver;->hasFinished:Z

    .line 87
    .line 88
    return-void

    .line 89
    :cond_2
    const/4 p1, 0x0

    .line 90
    iput-boolean p1, p0, Lcom/facebook/react/animated/SpringAnimation;->springStarted:Z

    .line 91
    .line 92
    iget-wide p1, p0, Lcom/facebook/react/animated/SpringAnimation;->originalValue:D

    .line 93
    .line 94
    iput-wide p1, v0, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 95
    .line 96
    iget p1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 97
    .line 98
    add-int/2addr p1, v2

    .line 99
    iput p1, p0, Lcom/facebook/react/animated/SpringAnimation;->currentLoop:I

    .line 100
    .line 101
    :cond_3
    return-void

    .line 102
    :cond_4
    const-string p0, "Animated value should not be null"

    .line 103
    .line 104
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    return-void
.end method
