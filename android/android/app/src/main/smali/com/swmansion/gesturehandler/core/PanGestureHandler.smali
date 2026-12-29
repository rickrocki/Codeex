.class public final Lcom/swmansion/gesturehandler/core/PanGestureHandler;
.super Lcom/swmansion/gesturehandler/core/GestureHandler;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;,
        Lcom/swmansion/gesturehandler/core/PanGestureHandler$Factory;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;

.field private static final DEFAULT_ACTIVATE_AFTER_LONG_PRESS:J = 0x0L

.field private static final DEFAULT_ACTIVE_OFFSET_X_END:F = 1.4E-45f

.field private static final DEFAULT_ACTIVE_OFFSET_X_START:F = 3.4028235E38f

.field private static final DEFAULT_ACTIVE_OFFSET_Y_END:F = 1.4E-45f

.field private static final DEFAULT_ACTIVE_OFFSET_Y_START:F = 3.4028235E38f

.field private static final DEFAULT_AVERAGE_TOUCHES:Z = false

.field private static final DEFAULT_FAIL_OFFSET_X_END:F = 3.4028235E38f

.field private static final DEFAULT_FAIL_OFFSET_X_START:F = 1.4E-45f

.field private static final DEFAULT_FAIL_OFFSET_Y_END:F = 3.4028235E38f

.field private static final DEFAULT_FAIL_OFFSET_Y_START:F = 1.4E-45f

.field private static final DEFAULT_MAX_POINTERS:I = 0xa

.field private static final DEFAULT_MIN_POINTERS:I = 0x1

.field private static final DEFAULT_MIN_VELOCITY:F = 3.4028235E38f

.field private static final DEFAULT_MIN_VELOCITY_X:F = 3.4028235E38f

.field private static final DEFAULT_MIN_VELOCITY_Y:F = 3.4028235E38f

.field private static final MAX_VALUE_IGNORE:F = 1.4E-45f

.field private static final MIN_VALUE_IGNORE:F = 3.4028235E38f


# instance fields
.field private activateAfterLongPress:J

.field private final activateDelayed:Ljava/lang/Runnable;

.field private activeOffsetXEnd:F

.field private activeOffsetXStart:F

.field private activeOffsetYEnd:F

.field private activeOffsetYStart:F

.field private averageTouches:Z

.field private final defaultMinDist:F

.field private failOffsetXEnd:F

.field private failOffsetXStart:F

.field private failOffsetYEnd:F

.field private failOffsetYStart:F

.field private final handler:Landroid/os/Handler;

.field private hasCustomActivationCriteria:Z

.field private hasExplicitMinDist:Z

.field private final isContinuous:Z

.field private lastX:F

.field private lastY:F

.field private maxPointers:I

.field private minDist:F

.field private minPointers:I

.field private minVelocity:F

.field private minVelocityX:F

.field private minVelocityY:F

.field private offsetX:F

.field private offsetY:F

.field private startX:F

.field private startY:F

.field private stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

.field private velocityTracker:Landroid/view/VelocityTracker;

.field private velocityX:F

.field private velocityY:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/gesturehandler/core/GestureHandler;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    iput-boolean v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->isContinuous:Z

    .line 8
    .line 9
    const/4 v2, 0x1

    .line 10
    iput v2, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minDist:F

    .line 11
    .line 12
    const v3, 0x7f7fffff    # Float.MAX_VALUE

    .line 13
    .line 14
    .line 15
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXStart:F

    .line 16
    .line 17
    iput v2, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXEnd:F

    .line 18
    .line 19
    iput v2, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXStart:F

    .line 20
    .line 21
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXEnd:F

    .line 22
    .line 23
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYStart:F

    .line 24
    .line 25
    iput v2, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYEnd:F

    .line 26
    .line 27
    iput v2, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYStart:F

    .line 28
    .line 29
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYEnd:F

    .line 30
    .line 31
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityX:F

    .line 32
    .line 33
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityY:F

    .line 34
    .line 35
    iput v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocity:F

    .line 36
    .line 37
    iput v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minPointers:I

    .line 38
    .line 39
    const/16 v1, 0xa

    .line 40
    .line 41
    iput v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->maxPointers:I

    .line 42
    .line 43
    new-instance v1, Ljw0;

    .line 44
    .line 45
    const/16 v2, 0xb

    .line 46
    .line 47
    invoke-direct {v1, v0, v2}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 48
    .line 49
    .line 50
    iput-object v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateDelayed:Ljava/lang/Runnable;

    .line 51
    .line 52
    new-instance v1, Landroid/os/Handler;

    .line 53
    .line 54
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    invoke-direct {v1, v2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 59
    .line 60
    .line 61
    iput-object v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->handler:Landroid/os/Handler;

    .line 62
    .line 63
    new-instance v3, Lcom/swmansion/gesturehandler/core/StylusData;

    .line 64
    .line 65
    const/16 v14, 0x1f

    .line 66
    .line 67
    const/4 v15, 0x0

    .line 68
    const-wide/16 v4, 0x0

    .line 69
    .line 70
    const-wide/16 v6, 0x0

    .line 71
    .line 72
    const-wide/16 v8, 0x0

    .line 73
    .line 74
    const-wide/16 v10, 0x0

    .line 75
    .line 76
    const-wide/16 v12, 0x0

    .line 77
    .line 78
    invoke-direct/range {v3 .. v15}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDDILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 79
    .line 80
    .line 81
    iput-object v3, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 82
    .line 83
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    invoke-static/range {p1 .. p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 87
    .line 88
    .line 89
    move-result-object v1

    .line 90
    invoke-virtual {v1}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 91
    .line 92
    .line 93
    move-result v1

    .line 94
    int-to-float v1, v1

    .line 95
    iput v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->defaultMinDist:F

    .line 96
    .line 97
    iput v1, v0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minDist:F

    .line 98
    .line 99
    return-void
.end method

.method public static final synthetic access$getHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasCustomActivationCriteria:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getHasExplicitMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasExplicitMinDist:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$setActivateAfterLongPress$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateAfterLongPress:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setActiveOffsetXEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXEnd:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setActiveOffsetXStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXStart:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setActiveOffsetYEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYEnd:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setActiveOffsetYStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYStart:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setAverageTouches$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFailOffsetXEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXEnd:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFailOffsetXStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXStart:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFailOffsetYEnd$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYEnd:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setFailOffsetYStart$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYStart:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setHasCustomActivationCriteria$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasCustomActivationCriteria:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setHasExplicitMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasExplicitMinDist:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMaxPointers$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->maxPointers:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMinDist$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minDist:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMinPointers$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minPointers:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMinVelocity$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocity:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMinVelocityX$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityX:F

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMinVelocityY$p(Lcom/swmansion/gesturehandler/core/PanGestureHandler;F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityY:F

    .line 2
    .line 3
    return-void
.end method

.method private static final activateDelayed$lambda$0(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateDelayed$lambda$0(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final shouldActivate()Z
    .locals 7

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 4
    .line 5
    sub-float/2addr v0, v1

    .line 6
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 7
    .line 8
    add-float/2addr v0, v1

    .line 9
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXStart:F

    .line 10
    .line 11
    const v2, 0x7f7fffff    # Float.MAX_VALUE

    .line 12
    .line 13
    .line 14
    cmpg-float v3, v1, v2

    .line 15
    .line 16
    const/4 v4, 0x1

    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    cmpg-float v1, v0, v1

    .line 20
    .line 21
    if-gez v1, :cond_0

    .line 22
    .line 23
    return v4

    .line 24
    :cond_0
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXEnd:F

    .line 25
    .line 26
    const/4 v3, 0x1

    .line 27
    cmpg-float v5, v1, v3

    .line 28
    .line 29
    if-eqz v5, :cond_1

    .line 30
    .line 31
    cmpl-float v1, v0, v1

    .line 32
    .line 33
    if-lez v1, :cond_1

    .line 34
    .line 35
    return v4

    .line 36
    :cond_1
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 37
    .line 38
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 39
    .line 40
    sub-float/2addr v1, v5

    .line 41
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 42
    .line 43
    add-float/2addr v1, v5

    .line 44
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYStart:F

    .line 45
    .line 46
    cmpg-float v6, v5, v2

    .line 47
    .line 48
    if-eqz v6, :cond_2

    .line 49
    .line 50
    cmpg-float v5, v1, v5

    .line 51
    .line 52
    if-gez v5, :cond_2

    .line 53
    .line 54
    return v4

    .line 55
    :cond_2
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYEnd:F

    .line 56
    .line 57
    cmpg-float v3, v5, v3

    .line 58
    .line 59
    if-eqz v3, :cond_3

    .line 60
    .line 61
    cmpl-float v3, v1, v5

    .line 62
    .line 63
    if-lez v3, :cond_3

    .line 64
    .line 65
    return v4

    .line 66
    :cond_3
    mul-float/2addr v0, v0

    .line 67
    mul-float/2addr v1, v1

    .line 68
    add-float/2addr v1, v0

    .line 69
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minDist:F

    .line 70
    .line 71
    cmpg-float v3, v0, v2

    .line 72
    .line 73
    if-eqz v3, :cond_4

    .line 74
    .line 75
    mul-float/2addr v0, v0

    .line 76
    cmpl-float v0, v1, v0

    .line 77
    .line 78
    if-ltz v0, :cond_4

    .line 79
    .line 80
    return v4

    .line 81
    :cond_4
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityX:F

    .line 82
    .line 83
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityX:F

    .line 84
    .line 85
    cmpg-float v1, v1, v2

    .line 86
    .line 87
    if-eqz v1, :cond_5

    .line 88
    .line 89
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    iget v3, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityX:F

    .line 94
    .line 95
    invoke-static {v3}, Ljava/lang/Math;->abs(F)F

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    cmpl-float v1, v1, v3

    .line 100
    .line 101
    if-ltz v1, :cond_5

    .line 102
    .line 103
    return v4

    .line 104
    :cond_5
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityY:F

    .line 105
    .line 106
    iget v3, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityY:F

    .line 107
    .line 108
    cmpg-float v3, v3, v2

    .line 109
    .line 110
    if-eqz v3, :cond_6

    .line 111
    .line 112
    invoke-static {v1}, Ljava/lang/Math;->abs(F)F

    .line 113
    .line 114
    .line 115
    move-result v3

    .line 116
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityY:F

    .line 117
    .line 118
    invoke-static {v5}, Ljava/lang/Math;->abs(F)F

    .line 119
    .line 120
    .line 121
    move-result v5

    .line 122
    cmpl-float v3, v3, v5

    .line 123
    .line 124
    if-ltz v3, :cond_6

    .line 125
    .line 126
    return v4

    .line 127
    :cond_6
    mul-float/2addr v0, v0

    .line 128
    mul-float/2addr v1, v1

    .line 129
    add-float/2addr v1, v0

    .line 130
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocity:F

    .line 131
    .line 132
    cmpg-float v0, p0, v2

    .line 133
    .line 134
    if-eqz v0, :cond_7

    .line 135
    .line 136
    mul-float/2addr p0, p0

    .line 137
    cmpl-float p0, v1, p0

    .line 138
    .line 139
    if-ltz p0, :cond_7

    .line 140
    .line 141
    return v4

    .line 142
    :cond_7
    const/4 p0, 0x0

    .line 143
    return p0
.end method

.method private final shouldFail()Z
    .locals 7

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 4
    .line 5
    sub-float/2addr v0, v1

    .line 6
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 7
    .line 8
    add-float/2addr v0, v1

    .line 9
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 10
    .line 11
    iget v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 12
    .line 13
    sub-float/2addr v1, v2

    .line 14
    iget v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 15
    .line 16
    add-float/2addr v1, v2

    .line 17
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateAfterLongPress:J

    .line 18
    .line 19
    const-wide/16 v4, 0x0

    .line 20
    .line 21
    cmp-long v2, v2, v4

    .line 22
    .line 23
    const/4 v3, 0x1

    .line 24
    if-lez v2, :cond_0

    .line 25
    .line 26
    mul-float v2, v0, v0

    .line 27
    .line 28
    mul-float v4, v1, v1

    .line 29
    .line 30
    add-float/2addr v4, v2

    .line 31
    iget v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->defaultMinDist:F

    .line 32
    .line 33
    mul-float/2addr v2, v2

    .line 34
    cmpl-float v2, v4, v2

    .line 35
    .line 36
    if-lez v2, :cond_0

    .line 37
    .line 38
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->handler:Landroid/os/Handler;

    .line 39
    .line 40
    const/4 v0, 0x0

    .line 41
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    return v3

    .line 45
    :cond_0
    iget v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXStart:F

    .line 46
    .line 47
    const/4 v4, 0x1

    .line 48
    cmpg-float v5, v2, v4

    .line 49
    .line 50
    if-eqz v5, :cond_1

    .line 51
    .line 52
    cmpg-float v2, v0, v2

    .line 53
    .line 54
    if-gez v2, :cond_1

    .line 55
    .line 56
    return v3

    .line 57
    :cond_1
    iget v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXEnd:F

    .line 58
    .line 59
    const v5, 0x7f7fffff    # Float.MAX_VALUE

    .line 60
    .line 61
    .line 62
    cmpg-float v6, v2, v5

    .line 63
    .line 64
    if-eqz v6, :cond_2

    .line 65
    .line 66
    cmpl-float v0, v0, v2

    .line 67
    .line 68
    if-lez v0, :cond_2

    .line 69
    .line 70
    return v3

    .line 71
    :cond_2
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYStart:F

    .line 72
    .line 73
    cmpg-float v2, v0, v4

    .line 74
    .line 75
    if-eqz v2, :cond_3

    .line 76
    .line 77
    cmpg-float v0, v1, v0

    .line 78
    .line 79
    if-gez v0, :cond_3

    .line 80
    .line 81
    return v3

    .line 82
    :cond_3
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYEnd:F

    .line 83
    .line 84
    cmpg-float v0, p0, v5

    .line 85
    .line 86
    if-eqz v0, :cond_4

    .line 87
    .line 88
    cmpl-float p0, v1, p0

    .line 89
    .line 90
    if-lez p0, :cond_4

    .line 91
    .line 92
    return v3

    .line 93
    :cond_4
    const/4 p0, 0x0

    .line 94
    return p0
.end method


# virtual methods
.method public activate(Z)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x4

    .line 6
    if-eq v0, v1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->resetProgress()V

    .line 9
    .line 10
    .line 11
    :cond_0
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate(Z)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final getStylusData()Lcom/swmansion/gesturehandler/core/StylusData;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTranslationX()F
    .locals 2

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 4
    .line 5
    sub-float/2addr v0, v1

    .line 6
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 7
    .line 8
    add-float/2addr v0, p0

    .line 9
    return v0
.end method

.method public final getTranslationY()F
    .locals 2

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 4
    .line 5
    sub-float/2addr v0, v1

    .line 6
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 7
    .line 8
    add-float/2addr v0, p0

    .line 9
    return v0
.end method

.method public final getVelocityX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityX:F

    .line 2
    .line 3
    return p0
.end method

.method public final getVelocityY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityY:F

    .line 2
    .line 3
    return p0
.end method

.method public initialize(Landroid/view/MotionEvent;Landroid/view/MotionEvent;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->resetProgress()V

    .line 8
    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 14
    .line 15
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityX:F

    .line 16
    .line 17
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityY:F

    .line 18
    .line 19
    invoke-static {}, Landroid/view/VelocityTracker;->obtain()Landroid/view/VelocityTracker;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 24
    .line 25
    return-void
.end method

.method public isContinuous()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->isContinuous:Z

    .line 2
    .line 3
    return p0
.end method

.method public onCancel()V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onHandle(Landroid/view/MotionEvent;Landroid/view/MotionEvent;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->shouldSkipEvent(Landroid/view/MotionEvent;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_9

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getForceReinitializeDuringOnHandle()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/4 v1, 0x0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->setForceReinitializeDuringOnHandle(Z)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->initialize(Landroid/view/MotionEvent;Landroid/view/MotionEvent;)V

    .line 24
    .line 25
    .line 26
    :cond_0
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getToolType(I)I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    const/4 v1, 0x2

    .line 31
    if-ne v0, v1, :cond_1

    .line 32
    .line 33
    sget-object v0, Lcom/swmansion/gesturehandler/core/StylusData;->Companion:Lcom/swmansion/gesturehandler/core/StylusData$Companion;

    .line 34
    .line 35
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/StylusData$Companion;->fromEvent(Landroid/view/MotionEvent;)Lcom/swmansion/gesturehandler/core/StylusData;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 40
    .line 41
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    const/4 v3, 0x6

    .line 50
    const/4 v4, 0x5

    .line 51
    if-eq v2, v4, :cond_2

    .line 52
    .line 53
    if-eq v2, v3, :cond_2

    .line 54
    .line 55
    sget-object v5, Lcom/swmansion/gesturehandler/core/GestureUtils;->INSTANCE:Lcom/swmansion/gesturehandler/core/GestureUtils;

    .line 56
    .line 57
    iget-boolean v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 58
    .line 59
    invoke-virtual {v5, p2, v6}, Lcom/swmansion/gesturehandler/core/GestureUtils;->getLastPointerX(Landroid/view/MotionEvent;Z)F

    .line 60
    .line 61
    .line 62
    move-result v6

    .line 63
    iput v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 64
    .line 65
    iget-boolean v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 66
    .line 67
    invoke-virtual {v5, p2, v6}, Lcom/swmansion/gesturehandler/core/GestureUtils;->getLastPointerY(Landroid/view/MotionEvent;Z)F

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    iput v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 75
    .line 76
    iget v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 77
    .line 78
    iget v7, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 79
    .line 80
    sub-float/2addr v6, v7

    .line 81
    add-float/2addr v6, v5

    .line 82
    iput v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetX:F

    .line 83
    .line 84
    iget v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 85
    .line 86
    iget v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 87
    .line 88
    iget v7, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 89
    .line 90
    sub-float/2addr v6, v7

    .line 91
    add-float/2addr v6, v5

    .line 92
    iput v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->offsetY:F

    .line 93
    .line 94
    sget-object v5, Lcom/swmansion/gesturehandler/core/GestureUtils;->INSTANCE:Lcom/swmansion/gesturehandler/core/GestureUtils;

    .line 95
    .line 96
    iget-boolean v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 97
    .line 98
    invoke-virtual {v5, p2, v6}, Lcom/swmansion/gesturehandler/core/GestureUtils;->getLastPointerX(Landroid/view/MotionEvent;Z)F

    .line 99
    .line 100
    .line 101
    move-result v6

    .line 102
    iput v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 103
    .line 104
    iget-boolean v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 105
    .line 106
    invoke-virtual {v5, p2, v6}, Lcom/swmansion/gesturehandler/core/GestureUtils;->getLastPointerY(Landroid/view/MotionEvent;Z)F

    .line 107
    .line 108
    .line 109
    move-result v5

    .line 110
    iput v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 111
    .line 112
    iget v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 113
    .line 114
    iput v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 115
    .line 116
    iput v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 117
    .line 118
    :goto_0
    if-nez v0, :cond_3

    .line 119
    .line 120
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 121
    .line 122
    .line 123
    move-result v5

    .line 124
    iget v6, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minPointers:I

    .line 125
    .line 126
    if-lt v5, v6, :cond_3

    .line 127
    .line 128
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->initialize(Landroid/view/MotionEvent;Landroid/view/MotionEvent;)V

    .line 129
    .line 130
    .line 131
    sget-object p1, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;

    .line 132
    .line 133
    iget-object v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 134
    .line 135
    invoke-static {p1, v5, p2}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;->access$addVelocityMovement(Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;Landroid/view/VelocityTracker;Landroid/view/MotionEvent;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->begin()V

    .line 139
    .line 140
    .line 141
    iget-wide v5, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateAfterLongPress:J

    .line 142
    .line 143
    const-wide/16 v7, 0x0

    .line 144
    .line 145
    cmp-long p1, v5, v7

    .line 146
    .line 147
    if-lez p1, :cond_4

    .line 148
    .line 149
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->handler:Landroid/os/Handler;

    .line 150
    .line 151
    iget-object v7, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateDelayed:Ljava/lang/Runnable;

    .line 152
    .line 153
    invoke-virtual {p1, v7, v5, v6}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 154
    .line 155
    .line 156
    goto :goto_1

    .line 157
    :cond_3
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 158
    .line 159
    if-eqz p1, :cond_4

    .line 160
    .line 161
    sget-object v5, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;

    .line 162
    .line 163
    invoke-static {v5, p1, p2}, Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;->access$addVelocityMovement(Lcom/swmansion/gesturehandler/core/PanGestureHandler$Companion;Landroid/view/VelocityTracker;Landroid/view/MotionEvent;)V

    .line 164
    .line 165
    .line 166
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 167
    .line 168
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 169
    .line 170
    .line 171
    const/16 v5, 0x3e8

    .line 172
    .line 173
    invoke-virtual {p1, v5}, Landroid/view/VelocityTracker;->computeCurrentVelocity(I)V

    .line 174
    .line 175
    .line 176
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 177
    .line 178
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 179
    .line 180
    .line 181
    invoke-virtual {p1}, Landroid/view/VelocityTracker;->getXVelocity()F

    .line 182
    .line 183
    .line 184
    move-result p1

    .line 185
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityX:F

    .line 186
    .line 187
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 188
    .line 189
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 190
    .line 191
    .line 192
    invoke-virtual {p1}, Landroid/view/VelocityTracker;->getYVelocity()F

    .line 193
    .line 194
    .line 195
    move-result p1

    .line 196
    iput p1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityY:F

    .line 197
    .line 198
    :cond_4
    :goto_1
    const/4 p1, 0x1

    .line 199
    const/4 v5, 0x4

    .line 200
    if-eq v2, p1, :cond_a

    .line 201
    .line 202
    const/16 p1, 0xc

    .line 203
    .line 204
    if-eq v2, p1, :cond_a

    .line 205
    .line 206
    if-ne v2, v4, :cond_6

    .line 207
    .line 208
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 209
    .line 210
    .line 211
    move-result p1

    .line 212
    iget v4, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->maxPointers:I

    .line 213
    .line 214
    if-le p1, v4, :cond_6

    .line 215
    .line 216
    if-ne v0, v5, :cond_5

    .line 217
    .line 218
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->cancel()V

    .line 219
    .line 220
    .line 221
    return-void

    .line 222
    :cond_5
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->fail()V

    .line 223
    .line 224
    .line 225
    return-void

    .line 226
    :cond_6
    if-ne v2, v3, :cond_7

    .line 227
    .line 228
    if-ne v0, v5, :cond_7

    .line 229
    .line 230
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 231
    .line 232
    .line 233
    move-result p1

    .line 234
    iget p2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minPointers:I

    .line 235
    .line 236
    if-ge p1, p2, :cond_7

    .line 237
    .line 238
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->fail()V

    .line 239
    .line 240
    .line 241
    return-void

    .line 242
    :cond_7
    if-ne v0, v1, :cond_9

    .line 243
    .line 244
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->shouldFail()Z

    .line 245
    .line 246
    .line 247
    move-result p1

    .line 248
    if-eqz p1, :cond_8

    .line 249
    .line 250
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->fail()V

    .line 251
    .line 252
    .line 253
    return-void

    .line 254
    :cond_8
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->shouldActivate()Z

    .line 255
    .line 256
    .line 257
    move-result p1

    .line 258
    if-eqz p1, :cond_9

    .line 259
    .line 260
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate()V

    .line 261
    .line 262
    .line 263
    :cond_9
    return-void

    .line 264
    :cond_a
    if-ne v0, v5, :cond_b

    .line 265
    .line 266
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->end()V

    .line 267
    .line 268
    .line 269
    return-void

    .line 270
    :cond_b
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->fail()V

    .line 271
    .line 272
    .line 273
    return-void
.end method

.method public onReset()V
    .locals 15

    .line 1
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/VelocityTracker;->recycle()V

    .line 12
    .line 13
    .line 14
    iput-object v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->velocityTracker:Landroid/view/VelocityTracker;

    .line 15
    .line 16
    :cond_0
    new-instance v2, Lcom/swmansion/gesturehandler/core/StylusData;

    .line 17
    .line 18
    const/16 v13, 0x1f

    .line 19
    .line 20
    const/4 v14, 0x0

    .line 21
    const-wide/16 v3, 0x0

    .line 22
    .line 23
    const-wide/16 v5, 0x0

    .line 24
    .line 25
    const-wide/16 v7, 0x0

    .line 26
    .line 27
    const-wide/16 v9, 0x0

    .line 28
    .line 29
    const-wide/16 v11, 0x0

    .line 30
    .line 31
    invoke-direct/range {v2 .. v14}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDDILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 32
    .line 33
    .line 34
    iput-object v2, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 35
    .line 36
    return-void
.end method

.method public resetConfig()V
    .locals 3

    .line 1
    invoke-super {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->resetConfig()V

    .line 2
    .line 3
    .line 4
    const v0, 0x7f7fffff    # Float.MAX_VALUE

    .line 5
    .line 6
    .line 7
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXStart:F

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetXEnd:F

    .line 11
    .line 12
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXStart:F

    .line 13
    .line 14
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetXEnd:F

    .line 15
    .line 16
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYStart:F

    .line 17
    .line 18
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activeOffsetYEnd:F

    .line 19
    .line 20
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYStart:F

    .line 21
    .line 22
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->failOffsetYEnd:F

    .line 23
    .line 24
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityX:F

    .line 25
    .line 26
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocityY:F

    .line 27
    .line 28
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minVelocity:F

    .line 29
    .line 30
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->defaultMinDist:F

    .line 31
    .line 32
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minDist:F

    .line 33
    .line 34
    const/4 v0, 0x0

    .line 35
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasCustomActivationCriteria:Z

    .line 36
    .line 37
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->hasExplicitMinDist:Z

    .line 38
    .line 39
    const/4 v1, 0x1

    .line 40
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->minPointers:I

    .line 41
    .line 42
    const/16 v1, 0xa

    .line 43
    .line 44
    iput v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->maxPointers:I

    .line 45
    .line 46
    const-wide/16 v1, 0x0

    .line 47
    .line 48
    iput-wide v1, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->activateAfterLongPress:J

    .line 49
    .line 50
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->averageTouches:Z

    .line 51
    .line 52
    return-void
.end method

.method public resetProgress()V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastX:F

    .line 2
    .line 3
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startX:F

    .line 4
    .line 5
    iget v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->lastY:F

    .line 6
    .line 7
    iput v0, p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->startY:F

    .line 8
    .line 9
    return-void
.end method
