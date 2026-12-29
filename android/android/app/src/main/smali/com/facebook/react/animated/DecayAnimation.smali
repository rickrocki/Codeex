.class public final Lcom/facebook/react/animated/DecayAnimation;
.super Lcom/facebook/react/animated/AnimationDriver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private currentLoop:I

.field private deceleration:D

.field private fromValue:D

.field private iterations:I

.field private lastValue:D

.field private startFrameTimeMillis:J

.field private velocity:D


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/animated/AnimationDriver;-><init>()V

    .line 5
    .line 6
    .line 7
    const-wide/16 v0, -0x1

    .line 8
    .line 9
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->startFrameTimeMillis:J

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    iput v0, p0, Lcom/facebook/react/animated/DecayAnimation;->iterations:I

    .line 13
    .line 14
    iput v0, p0, Lcom/facebook/react/animated/DecayAnimation;->currentLoop:I

    .line 15
    .line 16
    invoke-virtual {p0, p1}, Lcom/facebook/react/animated/DecayAnimation;->resetConfig(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public resetConfig(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "velocity"

    .line 5
    .line 6
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->velocity:D

    .line 11
    .line 12
    const-string v0, "deceleration"

    .line 13
    .line 14
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 15
    .line 16
    .line 17
    move-result-wide v0

    .line 18
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->deceleration:D

    .line 19
    .line 20
    const-wide/16 v0, -0x1

    .line 21
    .line 22
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->startFrameTimeMillis:J

    .line 23
    .line 24
    const-wide/16 v0, 0x0

    .line 25
    .line 26
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->fromValue:D

    .line 27
    .line 28
    iput-wide v0, p0, Lcom/facebook/react/animated/DecayAnimation;->lastValue:D

    .line 29
    .line 30
    const-string v0, "iterations"

    .line 31
    .line 32
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    const/4 v2, 0x1

    .line 37
    if-eqz v1, :cond_0

    .line 38
    .line 39
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    goto :goto_0

    .line 44
    :cond_0
    move p1, v2

    .line 45
    :goto_0
    iput p1, p0, Lcom/facebook/react/animated/DecayAnimation;->iterations:I

    .line 46
    .line 47
    iput v2, p0, Lcom/facebook/react/animated/DecayAnimation;->currentLoop:I

    .line 48
    .line 49
    if-eqz p1, :cond_1

    .line 50
    .line 51
    const/4 v2, 0x0

    .line 52
    :cond_1
    iput-boolean v2, p0, Lcom/facebook/react/animated/AnimationDriver;->hasFinished:Z

    .line 53
    .line 54
    return-void
.end method

.method public runAnimationStep(J)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/facebook/react/animated/AnimationDriver;->animatedValue:Lcom/facebook/react/animated/ValueAnimatedNode;

    .line 4
    .line 5
    if-eqz v1, :cond_4

    .line 6
    .line 7
    const-wide/32 v2, 0xf4240

    .line 8
    .line 9
    .line 10
    div-long v2, p1, v2

    .line 11
    .line 12
    iget-wide v4, v0, Lcom/facebook/react/animated/DecayAnimation;->startFrameTimeMillis:J

    .line 13
    .line 14
    const-wide/16 v6, -0x1

    .line 15
    .line 16
    cmp-long v8, v4, v6

    .line 17
    .line 18
    if-nez v8, :cond_1

    .line 19
    .line 20
    const-wide/16 v4, 0x10

    .line 21
    .line 22
    sub-long v4, v2, v4

    .line 23
    .line 24
    iput-wide v4, v0, Lcom/facebook/react/animated/DecayAnimation;->startFrameTimeMillis:J

    .line 25
    .line 26
    iget-wide v8, v0, Lcom/facebook/react/animated/DecayAnimation;->fromValue:D

    .line 27
    .line 28
    iget-wide v10, v0, Lcom/facebook/react/animated/DecayAnimation;->lastValue:D

    .line 29
    .line 30
    cmpg-double v10, v8, v10

    .line 31
    .line 32
    if-nez v10, :cond_0

    .line 33
    .line 34
    iget-wide v8, v1, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 35
    .line 36
    iput-wide v8, v0, Lcom/facebook/react/animated/DecayAnimation;->fromValue:D

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    iput-wide v8, v1, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 40
    .line 41
    :goto_0
    iput-wide v8, v0, Lcom/facebook/react/animated/DecayAnimation;->lastValue:D

    .line 42
    .line 43
    :cond_1
    iget-wide v8, v0, Lcom/facebook/react/animated/DecayAnimation;->fromValue:D

    .line 44
    .line 45
    iget-wide v10, v0, Lcom/facebook/react/animated/DecayAnimation;->velocity:D

    .line 46
    .line 47
    iget-wide v12, v0, Lcom/facebook/react/animated/DecayAnimation;->deceleration:D

    .line 48
    .line 49
    const-wide/high16 v14, 0x3ff0000000000000L    # 1.0

    .line 50
    .line 51
    sub-double v16, v14, v12

    .line 52
    .line 53
    div-double v10, v10, v16

    .line 54
    .line 55
    sub-double v12, v14, v12

    .line 56
    .line 57
    neg-double v12, v12

    .line 58
    sub-long/2addr v2, v4

    .line 59
    long-to-double v2, v2

    .line 60
    mul-double/2addr v12, v2

    .line 61
    invoke-static {v12, v13}, Ljava/lang/Math;->exp(D)D

    .line 62
    .line 63
    .line 64
    move-result-wide v2

    .line 65
    sub-double/2addr v14, v2

    .line 66
    mul-double/2addr v14, v10

    .line 67
    add-double/2addr v14, v8

    .line 68
    iget-wide v2, v0, Lcom/facebook/react/animated/DecayAnimation;->lastValue:D

    .line 69
    .line 70
    sub-double/2addr v2, v14

    .line 71
    invoke-static {v2, v3}, Ljava/lang/Math;->abs(D)D

    .line 72
    .line 73
    .line 74
    move-result-wide v2

    .line 75
    const-wide v4, 0x3fb999999999999aL    # 0.1

    .line 76
    .line 77
    .line 78
    .line 79
    .line 80
    cmpg-double v2, v2, v4

    .line 81
    .line 82
    if-gez v2, :cond_3

    .line 83
    .line 84
    iget v2, v0, Lcom/facebook/react/animated/DecayAnimation;->iterations:I

    .line 85
    .line 86
    const/4 v3, -0x1

    .line 87
    const/4 v4, 0x1

    .line 88
    if-eq v2, v3, :cond_2

    .line 89
    .line 90
    iget v3, v0, Lcom/facebook/react/animated/DecayAnimation;->currentLoop:I

    .line 91
    .line 92
    if-lt v3, v2, :cond_2

    .line 93
    .line 94
    iput-boolean v4, v0, Lcom/facebook/react/animated/AnimationDriver;->hasFinished:Z

    .line 95
    .line 96
    return-void

    .line 97
    :cond_2
    iput-wide v6, v0, Lcom/facebook/react/animated/DecayAnimation;->startFrameTimeMillis:J

    .line 98
    .line 99
    iget v2, v0, Lcom/facebook/react/animated/DecayAnimation;->currentLoop:I

    .line 100
    .line 101
    add-int/2addr v2, v4

    .line 102
    iput v2, v0, Lcom/facebook/react/animated/DecayAnimation;->currentLoop:I

    .line 103
    .line 104
    :cond_3
    iput-wide v14, v0, Lcom/facebook/react/animated/DecayAnimation;->lastValue:D

    .line 105
    .line 106
    iput-wide v14, v1, Lcom/facebook/react/animated/ValueAnimatedNode;->nodeValue:D

    .line 107
    .line 108
    return-void

    .line 109
    :cond_4
    const-string v0, "Animated value should not be null"

    .line 110
    .line 111
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-void
.end method
