.class public Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;,
        Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$SimpleOnScaleGestureListener;
    }
.end annotation


# static fields
.field private static final ANCHORED_SCALE_MODE_DOUBLE_TAP:I = 0x1

.field private static final ANCHORED_SCALE_MODE_NONE:I = 0x0

.field private static final ANCHORED_SCALE_MODE_STYLUS:I = 0x2

.field private static final SCALE_FACTOR:F = 0.5f

.field private static final TAG:Ljava/lang/String; = "ScaleGestureDetector"

.field private static final TOUCH_STABILIZE_TIME:J = 0x80L


# instance fields
.field private mAnchoredScaleMode:I

.field private mAnchoredScaleStartX:F

.field private mAnchoredScaleStartY:F

.field private final mContext:Landroid/content/Context;

.field private mCurrSpan:F

.field private mCurrSpanX:F

.field private mCurrSpanY:F

.field private mCurrTime:J

.field private mEventBeforeOrAboveStartingGestureEvent:Z

.field private mFocusX:F

.field private mFocusY:F

.field private mGestureDetector:Landroid/view/GestureDetector;

.field private final mHandler:Landroid/os/Handler;

.field private mInProgress:Z

.field private mInitialSpan:F

.field private final mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

.field private mMinSpan:I

.field private mPrevSpan:F

.field private mPrevSpanX:F

.field private mPrevSpanY:F

.field private mPrevTime:J

.field private mQuickScaleEnabled:Z

.field private mSpanSlop:I

.field private mStylusScaleEnabled:Z


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;)V
    .locals 1

    const/4 v0, 0x0

    .line 48
    invoke-direct {p0, p1, p2, v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;-><init>(Landroid/content/Context;Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;Landroid/os/Handler;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;Landroid/os/Handler;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mContext:Landroid/content/Context;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

    .line 10
    .line 11
    invoke-static {p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    invoke-virtual {p2}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 16
    .line 17
    .line 18
    move-result p2

    .line 19
    const/4 v1, 0x1

    .line 20
    shl-int/2addr p2, v1

    .line 21
    iput p2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mSpanSlop:I

    .line 22
    .line 23
    iput v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mMinSpan:I

    .line 24
    .line 25
    iput-object p3, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mHandler:Landroid/os/Handler;

    .line 26
    .line 27
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    iget p1, p1, Landroid/content/pm/ApplicationInfo;->targetSdkVersion:I

    .line 32
    .line 33
    const/16 p2, 0x12

    .line 34
    .line 35
    if-le p1, p2, :cond_0

    .line 36
    .line 37
    invoke-virtual {p0, v1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->setQuickScaleEnabled(Z)V

    .line 38
    .line 39
    .line 40
    :cond_0
    const/16 p2, 0x16

    .line 41
    .line 42
    if-le p1, p2, :cond_1

    .line 43
    .line 44
    invoke-virtual {p0, v1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->setStylusScaleEnabled(Z)V

    .line 45
    .line 46
    .line 47
    :cond_1
    return-void
.end method

.method public static bridge synthetic a(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 3
    .line 4
    return-void
.end method

.method public static bridge synthetic b(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartX:F

    .line 2
    .line 3
    return-void
.end method

.method public static bridge synthetic c(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartY:F

    .line 2
    .line 3
    return-void
.end method

.method private inAnchoredScaleMode()Z
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method


# virtual methods
.method public getCurrentSpan()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 2
    .line 3
    return p0
.end method

.method public getCurrentSpanX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanX:F

    .line 2
    .line 3
    return p0
.end method

.method public getCurrentSpanY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanY:F

    .line 2
    .line 3
    return p0
.end method

.method public getEventTime()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrTime:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public getFocusX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mFocusX:F

    .line 2
    .line 3
    return p0
.end method

.method public getFocusY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mFocusY:F

    .line 2
    .line 3
    return p0
.end method

.method public getPreviousSpan()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 2
    .line 3
    return p0
.end method

.method public getPreviousSpanX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanX:F

    .line 2
    .line 3
    return p0
.end method

.method public getPreviousSpanY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanY:F

    .line 2
    .line 3
    return p0
.end method

.method public getScaleFactor()F
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/high16 v1, 0x3f800000    # 1.0f

    .line 6
    .line 7
    if-eqz v0, :cond_5

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mEventBeforeOrAboveStartingGestureEvent:Z

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget v2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 14
    .line 15
    iget v3, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 16
    .line 17
    cmpg-float v2, v2, v3

    .line 18
    .line 19
    if-ltz v2, :cond_1

    .line 20
    .line 21
    :cond_0
    if-nez v0, :cond_2

    .line 22
    .line 23
    iget v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 24
    .line 25
    iget v2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 26
    .line 27
    cmpl-float v0, v0, v2

    .line 28
    .line 29
    if-lez v0, :cond_2

    .line 30
    .line 31
    :cond_1
    const/4 v0, 0x1

    .line 32
    goto :goto_0

    .line 33
    :cond_2
    const/4 v0, 0x0

    .line 34
    :goto_0
    iget v2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 35
    .line 36
    iget v3, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 37
    .line 38
    div-float/2addr v2, v3

    .line 39
    sub-float v2, v1, v2

    .line 40
    .line 41
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    const/high16 v3, 0x3f000000    # 0.5f

    .line 46
    .line 47
    mul-float/2addr v2, v3

    .line 48
    iget v3, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 49
    .line 50
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mSpanSlop:I

    .line 51
    .line 52
    int-to-float p0, p0

    .line 53
    cmpg-float p0, v3, p0

    .line 54
    .line 55
    if-gtz p0, :cond_3

    .line 56
    .line 57
    return v1

    .line 58
    :cond_3
    if-eqz v0, :cond_4

    .line 59
    .line 60
    add-float/2addr v2, v1

    .line 61
    return v2

    .line 62
    :cond_4
    sub-float/2addr v1, v2

    .line 63
    return v1

    .line 64
    :cond_5
    iget v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 65
    .line 66
    const/4 v2, 0x0

    .line 67
    cmpl-float v2, v0, v2

    .line 68
    .line 69
    if-lez v2, :cond_6

    .line 70
    .line 71
    iget p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 72
    .line 73
    div-float/2addr p0, v0

    .line 74
    return p0

    .line 75
    :cond_6
    return v1
.end method

.method public getTimeDelta()J
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrTime:J

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevTime:J

    .line 4
    .line 5
    sub-long/2addr v0, v2

    .line 6
    return-wide v0
.end method

.method public getTimeDeltaSeconds()D
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->getTimeDelta()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    long-to-double v0, v0

    .line 6
    const-wide v2, 0x408f400000000000L    # 1000.0

    .line 7
    .line 8
    .line 9
    .line 10
    .line 11
    div-double/2addr v0, v2

    .line 12
    return-wide v0
.end method

.method public isInProgress()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 2
    .line 3
    return p0
.end method

.method public isQuickScaleEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mQuickScaleEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public isStylusScaleEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mStylusScaleEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getEventTime()J

    .line 6
    .line 7
    .line 8
    move-result-wide v2

    .line 9
    iput-wide v2, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrTime:J

    .line 10
    .line 11
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    iget-boolean v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mQuickScaleEnabled:Z

    .line 16
    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    iget-object v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mGestureDetector:Landroid/view/GestureDetector;

    .line 20
    .line 21
    invoke-virtual {v3, v1}, Landroid/view/GestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 22
    .line 23
    .line 24
    :cond_0
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getButtonState()I

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    and-int/lit8 v4, v4, 0x20

    .line 33
    .line 34
    const/4 v5, 0x0

    .line 35
    const/4 v6, 0x1

    .line 36
    if-eqz v4, :cond_1

    .line 37
    .line 38
    move v4, v6

    .line 39
    goto :goto_0

    .line 40
    :cond_1
    move v4, v5

    .line 41
    :goto_0
    iget v7, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 42
    .line 43
    const/4 v8, 0x2

    .line 44
    if-ne v7, v8, :cond_2

    .line 45
    .line 46
    if-nez v4, :cond_2

    .line 47
    .line 48
    move v7, v6

    .line 49
    goto :goto_1

    .line 50
    :cond_2
    move v7, v5

    .line 51
    :goto_1
    if-eq v2, v6, :cond_3

    .line 52
    .line 53
    const/4 v9, 0x3

    .line 54
    if-eq v2, v9, :cond_3

    .line 55
    .line 56
    if-nez v7, :cond_3

    .line 57
    .line 58
    move v9, v5

    .line 59
    goto :goto_2

    .line 60
    :cond_3
    move v9, v6

    .line 61
    :goto_2
    const/4 v10, 0x0

    .line 62
    if-eqz v2, :cond_4

    .line 63
    .line 64
    if-eqz v9, :cond_7

    .line 65
    .line 66
    :cond_4
    iget-boolean v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 67
    .line 68
    if-eqz v11, :cond_5

    .line 69
    .line 70
    iget-object v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

    .line 71
    .line 72
    invoke-interface {v11, v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;->onScaleEnd(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V

    .line 73
    .line 74
    .line 75
    iput-boolean v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 76
    .line 77
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 78
    .line 79
    iput v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 80
    .line 81
    goto :goto_3

    .line 82
    :cond_5
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 83
    .line 84
    .line 85
    move-result v11

    .line 86
    if-eqz v11, :cond_6

    .line 87
    .line 88
    if-eqz v9, :cond_6

    .line 89
    .line 90
    iput-boolean v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 91
    .line 92
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 93
    .line 94
    iput v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 95
    .line 96
    :cond_6
    :goto_3
    if-eqz v9, :cond_7

    .line 97
    .line 98
    return v6

    .line 99
    :cond_7
    iget-boolean v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 100
    .line 101
    if-nez v11, :cond_8

    .line 102
    .line 103
    iget-boolean v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mStylusScaleEnabled:Z

    .line 104
    .line 105
    if-eqz v11, :cond_8

    .line 106
    .line 107
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 108
    .line 109
    .line 110
    move-result v11

    .line 111
    if-nez v11, :cond_8

    .line 112
    .line 113
    if-nez v9, :cond_8

    .line 114
    .line 115
    if-eqz v4, :cond_8

    .line 116
    .line 117
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getX()F

    .line 118
    .line 119
    .line 120
    move-result v4

    .line 121
    iput v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartX:F

    .line 122
    .line 123
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getY()F

    .line 124
    .line 125
    .line 126
    move-result v4

    .line 127
    iput v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartY:F

    .line 128
    .line 129
    iput v8, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleMode:I

    .line 130
    .line 131
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 132
    .line 133
    :cond_8
    const/4 v4, 0x6

    .line 134
    if-eqz v2, :cond_9

    .line 135
    .line 136
    if-eq v2, v4, :cond_9

    .line 137
    .line 138
    const/4 v9, 0x5

    .line 139
    if-eq v2, v9, :cond_9

    .line 140
    .line 141
    if-nez v7, :cond_9

    .line 142
    .line 143
    move v7, v5

    .line 144
    goto :goto_4

    .line 145
    :cond_9
    move v7, v6

    .line 146
    :goto_4
    if-ne v2, v4, :cond_a

    .line 147
    .line 148
    move v4, v6

    .line 149
    goto :goto_5

    .line 150
    :cond_a
    move v4, v5

    .line 151
    :goto_5
    if-eqz v4, :cond_b

    .line 152
    .line 153
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 154
    .line 155
    .line 156
    move-result v9

    .line 157
    goto :goto_6

    .line 158
    :cond_b
    const/4 v9, -0x1

    .line 159
    :goto_6
    if-eqz v4, :cond_c

    .line 160
    .line 161
    add-int/lit8 v4, v3, -0x1

    .line 162
    .line 163
    goto :goto_7

    .line 164
    :cond_c
    move v4, v3

    .line 165
    :goto_7
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 166
    .line 167
    .line 168
    move-result v11

    .line 169
    if-eqz v11, :cond_e

    .line 170
    .line 171
    iget v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartX:F

    .line 172
    .line 173
    iget v12, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mAnchoredScaleStartY:F

    .line 174
    .line 175
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getY()F

    .line 176
    .line 177
    .line 178
    move-result v13

    .line 179
    cmpg-float v13, v13, v12

    .line 180
    .line 181
    if-gez v13, :cond_d

    .line 182
    .line 183
    iput-boolean v6, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mEventBeforeOrAboveStartingGestureEvent:Z

    .line 184
    .line 185
    goto :goto_9

    .line 186
    :cond_d
    iput-boolean v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mEventBeforeOrAboveStartingGestureEvent:Z

    .line 187
    .line 188
    goto :goto_9

    .line 189
    :cond_e
    move v11, v5

    .line 190
    move v12, v10

    .line 191
    move v13, v12

    .line 192
    :goto_8
    if-ge v11, v3, :cond_10

    .line 193
    .line 194
    if-eq v9, v11, :cond_f

    .line 195
    .line 196
    invoke-virtual {v1, v11}, Landroid/view/MotionEvent;->getX(I)F

    .line 197
    .line 198
    .line 199
    move-result v14

    .line 200
    add-float/2addr v12, v14

    .line 201
    invoke-virtual {v1, v11}, Landroid/view/MotionEvent;->getY(I)F

    .line 202
    .line 203
    .line 204
    move-result v14

    .line 205
    add-float/2addr v13, v14

    .line 206
    :cond_f
    add-int/lit8 v11, v11, 0x1

    .line 207
    .line 208
    goto :goto_8

    .line 209
    :cond_10
    int-to-float v11, v4

    .line 210
    div-float/2addr v12, v11

    .line 211
    div-float v11, v13, v11

    .line 212
    .line 213
    move/from16 v16, v12

    .line 214
    .line 215
    move v12, v11

    .line 216
    move/from16 v11, v16

    .line 217
    .line 218
    :goto_9
    move v14, v5

    .line 219
    move v13, v10

    .line 220
    :goto_a
    if-ge v14, v3, :cond_12

    .line 221
    .line 222
    if-eq v9, v14, :cond_11

    .line 223
    .line 224
    invoke-virtual {v1, v14}, Landroid/view/MotionEvent;->getX(I)F

    .line 225
    .line 226
    .line 227
    move-result v15

    .line 228
    sub-float/2addr v15, v11

    .line 229
    invoke-static {v15}, Ljava/lang/Math;->abs(F)F

    .line 230
    .line 231
    .line 232
    move-result v15

    .line 233
    add-float/2addr v15, v10

    .line 234
    invoke-virtual {v1, v14}, Landroid/view/MotionEvent;->getY(I)F

    .line 235
    .line 236
    .line 237
    move-result v10

    .line 238
    sub-float/2addr v10, v12

    .line 239
    invoke-static {v10}, Ljava/lang/Math;->abs(F)F

    .line 240
    .line 241
    .line 242
    move-result v10

    .line 243
    add-float/2addr v10, v13

    .line 244
    move v13, v10

    .line 245
    move v10, v15

    .line 246
    :cond_11
    add-int/lit8 v14, v14, 0x1

    .line 247
    .line 248
    goto :goto_a

    .line 249
    :cond_12
    int-to-float v1, v4

    .line 250
    div-float/2addr v10, v1

    .line 251
    div-float/2addr v13, v1

    .line 252
    const/high16 v1, 0x40000000    # 2.0f

    .line 253
    .line 254
    mul-float/2addr v10, v1

    .line 255
    mul-float/2addr v13, v1

    .line 256
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 257
    .line 258
    .line 259
    move-result v1

    .line 260
    if-eqz v1, :cond_13

    .line 261
    .line 262
    move v1, v13

    .line 263
    goto :goto_b

    .line 264
    :cond_13
    float-to-double v3, v10

    .line 265
    float-to-double v14, v13

    .line 266
    invoke-static {v3, v4, v14, v15}, Ljava/lang/Math;->hypot(DD)D

    .line 267
    .line 268
    .line 269
    move-result-wide v3

    .line 270
    double-to-float v1, v3

    .line 271
    :goto_b
    iget-boolean v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 272
    .line 273
    iput v11, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mFocusX:F

    .line 274
    .line 275
    iput v12, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mFocusY:F

    .line 276
    .line 277
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 278
    .line 279
    .line 280
    move-result v4

    .line 281
    if-nez v4, :cond_15

    .line 282
    .line 283
    iget-boolean v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 284
    .line 285
    if-eqz v4, :cond_15

    .line 286
    .line 287
    iget v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mMinSpan:I

    .line 288
    .line 289
    int-to-float v4, v4

    .line 290
    cmpg-float v4, v1, v4

    .line 291
    .line 292
    if-ltz v4, :cond_14

    .line 293
    .line 294
    if-eqz v7, :cond_15

    .line 295
    .line 296
    :cond_14
    iget-object v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

    .line 297
    .line 298
    invoke-interface {v4, v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;->onScaleEnd(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V

    .line 299
    .line 300
    .line 301
    iput-boolean v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 302
    .line 303
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 304
    .line 305
    :cond_15
    if-eqz v7, :cond_16

    .line 306
    .line 307
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanX:F

    .line 308
    .line 309
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanX:F

    .line 310
    .line 311
    iput v13, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanY:F

    .line 312
    .line 313
    iput v13, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanY:F

    .line 314
    .line 315
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 316
    .line 317
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 318
    .line 319
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 320
    .line 321
    :cond_16
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->inAnchoredScaleMode()Z

    .line 322
    .line 323
    .line 324
    move-result v4

    .line 325
    if-eqz v4, :cond_17

    .line 326
    .line 327
    iget v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mSpanSlop:I

    .line 328
    .line 329
    goto :goto_c

    .line 330
    :cond_17
    iget v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mMinSpan:I

    .line 331
    .line 332
    :goto_c
    iget-boolean v5, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 333
    .line 334
    if-nez v5, :cond_19

    .line 335
    .line 336
    int-to-float v4, v4

    .line 337
    cmpl-float v4, v1, v4

    .line 338
    .line 339
    if-ltz v4, :cond_19

    .line 340
    .line 341
    if-nez v3, :cond_18

    .line 342
    .line 343
    iget v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInitialSpan:F

    .line 344
    .line 345
    sub-float v3, v1, v3

    .line 346
    .line 347
    invoke-static {v3}, Ljava/lang/Math;->abs(F)F

    .line 348
    .line 349
    .line 350
    move-result v3

    .line 351
    iget v4, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mSpanSlop:I

    .line 352
    .line 353
    int-to-float v4, v4

    .line 354
    cmpl-float v3, v3, v4

    .line 355
    .line 356
    if-lez v3, :cond_19

    .line 357
    .line 358
    :cond_18
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanX:F

    .line 359
    .line 360
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanX:F

    .line 361
    .line 362
    iput v13, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanY:F

    .line 363
    .line 364
    iput v13, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanY:F

    .line 365
    .line 366
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 367
    .line 368
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 369
    .line 370
    iget-wide v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrTime:J

    .line 371
    .line 372
    iput-wide v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevTime:J

    .line 373
    .line 374
    iget-object v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

    .line 375
    .line 376
    invoke-interface {v3, v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;->onScaleBegin(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)Z

    .line 377
    .line 378
    .line 379
    move-result v3

    .line 380
    iput-boolean v3, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 381
    .line 382
    :cond_19
    if-ne v2, v8, :cond_1b

    .line 383
    .line 384
    iput v10, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanX:F

    .line 385
    .line 386
    iput v13, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanY:F

    .line 387
    .line 388
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 389
    .line 390
    iget-boolean v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mInProgress:Z

    .line 391
    .line 392
    if-eqz v1, :cond_1a

    .line 393
    .line 394
    iget-object v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mListener:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;

    .line 395
    .line 396
    invoke-interface {v1, v0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;->onScale(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)Z

    .line 397
    .line 398
    .line 399
    move-result v1

    .line 400
    goto :goto_d

    .line 401
    :cond_1a
    move v1, v6

    .line 402
    :goto_d
    if-eqz v1, :cond_1b

    .line 403
    .line 404
    iget v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanX:F

    .line 405
    .line 406
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanX:F

    .line 407
    .line 408
    iget v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpanY:F

    .line 409
    .line 410
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpanY:F

    .line 411
    .line 412
    iget v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrSpan:F

    .line 413
    .line 414
    iput v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevSpan:F

    .line 415
    .line 416
    iget-wide v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mCurrTime:J

    .line 417
    .line 418
    iput-wide v1, v0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mPrevTime:J

    .line 419
    .line 420
    :cond_1b
    return v6
.end method

.method public setQuickScaleEnabled(Z)V
    .locals 3

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mQuickScaleEnabled:Z

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mGestureDetector:Landroid/view/GestureDetector;

    .line 6
    .line 7
    if-nez p1, :cond_0

    .line 8
    .line 9
    new-instance p1, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;

    .line 10
    .line 11
    invoke-direct {p1, p0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;-><init>(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V

    .line 12
    .line 13
    .line 14
    new-instance v0, Landroid/view/GestureDetector;

    .line 15
    .line 16
    iget-object v1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mContext:Landroid/content/Context;

    .line 17
    .line 18
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mHandler:Landroid/os/Handler;

    .line 19
    .line 20
    invoke-direct {v0, v1, p1, v2}, Landroid/view/GestureDetector;-><init>(Landroid/content/Context;Landroid/view/GestureDetector$OnGestureListener;Landroid/os/Handler;)V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mGestureDetector:Landroid/view/GestureDetector;

    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method public setStylusScaleEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->mStylusScaleEnabled:Z

    .line 2
    .line 3
    return-void
.end method
