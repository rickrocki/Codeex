.class public final Lcom/swmansion/gesturehandler/core/RotationGestureDetector;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;
    }
.end annotation


# instance fields
.field private anchorX:F

.field private anchorY:F

.field private currentTime:J

.field private final gestureListener:Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;

.field private isInProgress:Z

.field private isPaused:Z

.field private final pointerIds:[I

.field private previousAngle:D

.field private previousTime:J

.field private rotation:D


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->gestureListener:Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;

    .line 5
    .line 6
    const/4 p1, 0x2

    .line 7
    new-array p1, p1, [I

    .line 8
    .line 9
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 10
    .line 11
    return-void
.end method

.method private final finish()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 7
    .line 8
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 9
    .line 10
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->gestureListener:Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-interface {v0, p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;->onRotationEnd(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private final tryPause()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 8
    .line 9
    return-void
.end method

.method private final tryUnpause(D)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousAngle:D

    .line 7
    .line 8
    const/4 p1, 0x0

    .line 9
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 10
    .line 11
    return-void
.end method

.method private final updateCurrent(Landroid/view/MotionEvent;)V
    .locals 6

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->currentTime:J

    .line 2
    .line 3
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousTime:J

    .line 4
    .line 5
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getEventTime()J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->currentTime:J

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    aget v0, v0, v1

    .line 15
    .line 16
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    iget-object v1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 21
    .line 22
    const/4 v2, 0x1

    .line 23
    aget v1, v1, v2

    .line 24
    .line 25
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    const/4 v2, -0x1

    .line 30
    if-eq v0, v2, :cond_4

    .line 31
    .line 32
    if-eq v1, v2, :cond_4

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getX(I)F

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getY(I)F

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getX(I)F

    .line 43
    .line 44
    .line 45
    move-result v3

    .line 46
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getY(I)F

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    sub-float v1, v3, v2

    .line 51
    .line 52
    sub-float v4, p1, v0

    .line 53
    .line 54
    add-float/2addr v2, v3

    .line 55
    const/high16 v3, 0x3f000000    # 0.5f

    .line 56
    .line 57
    mul-float/2addr v2, v3

    .line 58
    iput v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->anchorX:F

    .line 59
    .line 60
    add-float/2addr v0, p1

    .line 61
    mul-float/2addr v0, v3

    .line 62
    iput v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->anchorY:F

    .line 63
    .line 64
    float-to-double v2, v4

    .line 65
    float-to-double v0, v1

    .line 66
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->atan2(DD)D

    .line 67
    .line 68
    .line 69
    move-result-wide v0

    .line 70
    neg-double v0, v0

    .line 71
    invoke-direct {p0, v0, v1}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->tryUnpause(D)V

    .line 72
    .line 73
    .line 74
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousAngle:D

    .line 75
    .line 76
    invoke-static {v2, v3}, Ljava/lang/Double;->isNaN(D)Z

    .line 77
    .line 78
    .line 79
    move-result p1

    .line 80
    if-eqz p1, :cond_0

    .line 81
    .line 82
    const-wide/16 v2, 0x0

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_0
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousAngle:D

    .line 86
    .line 87
    sub-double/2addr v2, v0

    .line 88
    :goto_0
    iput-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 89
    .line 90
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousAngle:D

    .line 91
    .line 92
    const-wide v0, 0x400921fb54442d18L    # Math.PI

    .line 93
    .line 94
    .line 95
    .line 96
    .line 97
    cmpl-double p1, v2, v0

    .line 98
    .line 99
    if-lez p1, :cond_1

    .line 100
    .line 101
    sub-double/2addr v2, v0

    .line 102
    iput-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_1
    const-wide v4, -0x3ff6de04abbbd2e8L    # -3.141592653589793

    .line 106
    .line 107
    .line 108
    .line 109
    .line 110
    cmpg-double p1, v2, v4

    .line 111
    .line 112
    if-gez p1, :cond_2

    .line 113
    .line 114
    add-double/2addr v2, v0

    .line 115
    iput-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 116
    .line 117
    :cond_2
    :goto_1
    const-wide v4, 0x3ff921fb54442d18L    # 1.5707963267948966

    .line 118
    .line 119
    .line 120
    .line 121
    .line 122
    cmpl-double p1, v2, v4

    .line 123
    .line 124
    if-lez p1, :cond_3

    .line 125
    .line 126
    sub-double/2addr v2, v0

    .line 127
    iput-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 128
    .line 129
    return-void

    .line 130
    :cond_3
    const-wide v4, -0x4006de04abbbd2e8L    # -1.5707963267948966

    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    cmpg-double p1, v2, v4

    .line 136
    .line 137
    if-gez p1, :cond_4

    .line 138
    .line 139
    add-double/2addr v2, v0

    .line 140
    iput-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 141
    .line 142
    :cond_4
    return-void
.end method


# virtual methods
.method public final getAnchorX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->anchorX:F

    .line 2
    .line 3
    return p0
.end method

.method public final getAnchorY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->anchorY:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRotation()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->rotation:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTimeDelta()J
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->currentTime:J

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousTime:J

    .line 4
    .line 5
    sub-long/2addr v0, v2

    .line 6
    return-wide v0
.end method

.method public final onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, -0x1

    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, 0x1

    .line 11
    if-eqz v0, :cond_6

    .line 12
    .line 13
    if-eq v0, v3, :cond_5

    .line 14
    .line 15
    const/4 v4, 0x2

    .line 16
    if-eq v0, v4, :cond_4

    .line 17
    .line 18
    const/4 v4, 0x5

    .line 19
    if-eq v0, v4, :cond_1

    .line 20
    .line 21
    const/4 v4, 0x6

    .line 22
    if-ne v0, v4, :cond_7

    .line 23
    .line 24
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 25
    .line 26
    if-eqz v0, :cond_7

    .line 27
    .line 28
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    invoke-virtual {p1, v0}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 37
    .line 38
    aget v4, v0, v2

    .line 39
    .line 40
    if-ne p1, v4, :cond_0

    .line 41
    .line 42
    aget p1, v0, v3

    .line 43
    .line 44
    aput p1, v0, v2

    .line 45
    .line 46
    aput v1, v0, v3

    .line 47
    .line 48
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->tryPause()V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    aget v2, v0, v3

    .line 53
    .line 54
    if-ne p1, v2, :cond_7

    .line 55
    .line 56
    aput v1, v0, v3

    .line 57
    .line 58
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->tryPause()V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 63
    .line 64
    if-eqz v0, :cond_2

    .line 65
    .line 66
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 67
    .line 68
    if-eqz v0, :cond_3

    .line 69
    .line 70
    :cond_2
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 71
    .line 72
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    aput v1, v0, v3

    .line 81
    .line 82
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->updateCurrent(Landroid/view/MotionEvent;)V

    .line 83
    .line 84
    .line 85
    :cond_3
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 86
    .line 87
    if-nez v0, :cond_7

    .line 88
    .line 89
    iput-boolean v3, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 90
    .line 91
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getEventTime()J

    .line 92
    .line 93
    .line 94
    move-result-wide v0

    .line 95
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousTime:J

    .line 96
    .line 97
    const-wide/high16 v0, 0x7ff8000000000000L    # Double.NaN

    .line 98
    .line 99
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->previousAngle:D

    .line 100
    .line 101
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->gestureListener:Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;

    .line 102
    .line 103
    if-eqz p1, :cond_7

    .line 104
    .line 105
    invoke-interface {p1, p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;->onRotationBegin(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)Z

    .line 106
    .line 107
    .line 108
    goto :goto_0

    .line 109
    :cond_4
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 110
    .line 111
    if-eqz v0, :cond_7

    .line 112
    .line 113
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->updateCurrent(Landroid/view/MotionEvent;)V

    .line 114
    .line 115
    .line 116
    iget-boolean p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isPaused:Z

    .line 117
    .line 118
    if-nez p1, :cond_7

    .line 119
    .line 120
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->gestureListener:Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;

    .line 121
    .line 122
    if-eqz p1, :cond_7

    .line 123
    .line 124
    invoke-interface {p1, p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;->onRotation(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)Z

    .line 125
    .line 126
    .line 127
    goto :goto_0

    .line 128
    :cond_5
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->finish()V

    .line 129
    .line 130
    .line 131
    goto :goto_0

    .line 132
    :cond_6
    iput-boolean v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->isInProgress:Z

    .line 133
    .line 134
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 135
    .line 136
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 137
    .line 138
    .line 139
    move-result v4

    .line 140
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 141
    .line 142
    .line 143
    move-result p1

    .line 144
    aput p1, v0, v2

    .line 145
    .line 146
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->pointerIds:[I

    .line 147
    .line 148
    aput v1, p0, v3

    .line 149
    .line 150
    :cond_7
    :goto_0
    return v3
.end method
