.class public final Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final synthetic access$isVerticallyInverted(Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;->isVerticallyInverted(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$obtainWithInvertedVerticalScroll(Landroid/view/MotionEvent;)Landroid/view/MotionEvent;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewKt;->obtainWithInvertedVerticalScroll(Landroid/view/MotionEvent;)Landroid/view/MotionEvent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final isVerticallyInverted(Landroid/view/View;)Z
    .locals 2

    .line 1
    const/4 v0, 0x2

    .line 2
    new-array v0, v0, [F

    .line 3
    .line 4
    fill-array-data v0, :array_0

    .line 5
    .line 6
    .line 7
    :goto_0
    if-eqz p0, :cond_1

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1, v0}, Landroid/graphics/Matrix;->mapVectors([F)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    instance-of v1, p0, Landroid/view/View;

    .line 21
    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    check-cast p0, Landroid/view/View;

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const/4 p0, 0x0

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    const/4 p0, 0x1

    .line 30
    aget v0, v0, p0

    .line 31
    .line 32
    const/4 v1, 0x0

    .line 33
    cmpg-float v0, v0, v1

    .line 34
    .line 35
    if-gez v0, :cond_2

    .line 36
    .line 37
    return p0

    .line 38
    :cond_2
    const/4 p0, 0x0

    .line 39
    return p0

    .line 40
    nop

    .line 41
    :array_0
    .array-data 4
        0x0
        0x3f800000    # 1.0f
    .end array-data
.end method

.method private static final obtainWithInvertedVerticalScroll(Landroid/view/MotionEvent;)Landroid/view/MotionEvent;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    new-array v8, v1, [Landroid/view/MotionEvent$PointerProperties;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    move v3, v2

    .line 11
    :goto_0
    if-ge v3, v1, :cond_0

    .line 12
    .line 13
    new-instance v4, Landroid/view/MotionEvent$PointerProperties;

    .line 14
    .line 15
    invoke-direct {v4}, Landroid/view/MotionEvent$PointerProperties;-><init>()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, v3, v4}, Landroid/view/MotionEvent;->getPointerProperties(ILandroid/view/MotionEvent$PointerProperties;)V

    .line 19
    .line 20
    .line 21
    aput-object v4, v8, v3

    .line 22
    .line 23
    add-int/lit8 v3, v3, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    new-array v9, v1, [Landroid/view/MotionEvent$PointerCoords;

    .line 31
    .line 32
    :goto_1
    if-ge v2, v1, :cond_1

    .line 33
    .line 34
    new-instance v3, Landroid/view/MotionEvent$PointerCoords;

    .line 35
    .line 36
    invoke-direct {v3}, Landroid/view/MotionEvent$PointerCoords;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v2, v3}, Landroid/view/MotionEvent;->getPointerCoords(ILandroid/view/MotionEvent$PointerCoords;)V

    .line 40
    .line 41
    .line 42
    const/16 v4, 0x9

    .line 43
    .line 44
    invoke-virtual {v3, v4}, Landroid/view/MotionEvent$PointerCoords;->getAxisValue(I)F

    .line 45
    .line 46
    .line 47
    move-result v5

    .line 48
    neg-float v5, v5

    .line 49
    invoke-virtual {v3, v4, v5}, Landroid/view/MotionEvent$PointerCoords;->setAxisValue(IF)V

    .line 50
    .line 51
    .line 52
    aput-object v3, v9, v2

    .line 53
    .line 54
    add-int/lit8 v2, v2, 0x1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getDownTime()J

    .line 58
    .line 59
    .line 60
    move-result-wide v2

    .line 61
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getEventTime()J

    .line 62
    .line 63
    .line 64
    move-result-wide v4

    .line 65
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getAction()I

    .line 66
    .line 67
    .line 68
    move-result v6

    .line 69
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 70
    .line 71
    .line 72
    move-result v7

    .line 73
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getMetaState()I

    .line 74
    .line 75
    .line 76
    move-result v10

    .line 77
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getButtonState()I

    .line 78
    .line 79
    .line 80
    move-result v11

    .line 81
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getXPrecision()F

    .line 82
    .line 83
    .line 84
    move-result v12

    .line 85
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getYPrecision()F

    .line 86
    .line 87
    .line 88
    move-result v13

    .line 89
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getDeviceId()I

    .line 90
    .line 91
    .line 92
    move-result v14

    .line 93
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getEdgeFlags()I

    .line 94
    .line 95
    .line 96
    move-result v15

    .line 97
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getSource()I

    .line 98
    .line 99
    .line 100
    move-result v16

    .line 101
    invoke-virtual {v0}, Landroid/view/MotionEvent;->getFlags()I

    .line 102
    .line 103
    .line 104
    move-result v17

    .line 105
    invoke-static/range {v2 .. v17}, Landroid/view/MotionEvent;->obtain(JJII[Landroid/view/MotionEvent$PointerProperties;[Landroid/view/MotionEvent$PointerCoords;IIFFIIII)Landroid/view/MotionEvent;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    return-object v0
.end method
