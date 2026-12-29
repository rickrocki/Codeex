.class public final Lcom/facebook/react/uimanager/events/TouchesHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/events/TouchesHelper$WhenMappings;
    }
.end annotation


# static fields
.field public static final IDENTIFIER_INDEX:I = 0x7

.field public static final INSTANCE:Lcom/facebook/react/uimanager/events/TouchesHelper;

.field public static final LOCATION_X_INDEX:I = 0x2

.field public static final LOCATION_Y_INDEX:I = 0x3

.field public static final PAGE_X_INDEX:I = 0x0

.field public static final PAGE_Y_INDEX:I = 0x1

.field public static final POINTER_FIELDS:I = 0x8

.field public static final TARGET_INDEX:I = 0x5

.field public static final TARGET_SURFACE_INDEX:I = 0x4

.field public static final TIMESTAMP_INDEX:I = 0x6


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/events/TouchesHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/events/TouchesHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/events/TouchesHelper;->INSTANCE:Lcom/facebook/react/uimanager/events/TouchesHelper;

    .line 7
    .line 8
    invoke-static {}, Lcom/facebook/react/bridge/ReactNativeJNISoLoader;->staticInit()V

    .line 9
    .line 10
    .line 11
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

.method private final createPointerData(Lcom/facebook/react/uimanager/events/TouchEvent;)[D
    .locals 12

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getMotionEvent()Landroid/view/MotionEvent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    shl-int/lit8 v0, v0, 0x3

    .line 10
    .line 11
    new-array v0, v0, [D

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/MotionEvent;->getX()F

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getViewX()F

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    sub-float/2addr v1, v2

    .line 22
    invoke-virtual {p0}, Landroid/view/MotionEvent;->getY()F

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getViewY()F

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    sub-float/2addr v2, v3

    .line 31
    invoke-virtual {p0}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 32
    .line 33
    .line 34
    move-result v3

    .line 35
    const/4 v4, 0x0

    .line 36
    :goto_0
    if-ge v4, v3, :cond_0

    .line 37
    .line 38
    shl-int/lit8 v5, v4, 0x3

    .line 39
    .line 40
    sget-object v6, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 41
    .line 42
    invoke-virtual {p0, v4}, Landroid/view/MotionEvent;->getX(I)F

    .line 43
    .line 44
    .line 45
    move-result v7

    .line 46
    invoke-virtual {v6, v7}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 47
    .line 48
    .line 49
    move-result v7

    .line 50
    float-to-double v7, v7

    .line 51
    aput-wide v7, v0, v5

    .line 52
    .line 53
    add-int/lit8 v7, v5, 0x1

    .line 54
    .line 55
    invoke-virtual {p0, v4}, Landroid/view/MotionEvent;->getY(I)F

    .line 56
    .line 57
    .line 58
    move-result v8

    .line 59
    invoke-virtual {v6, v8}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 60
    .line 61
    .line 62
    move-result v8

    .line 63
    float-to-double v8, v8

    .line 64
    aput-wide v8, v0, v7

    .line 65
    .line 66
    invoke-virtual {p0, v4}, Landroid/view/MotionEvent;->getX(I)F

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    sub-float/2addr v7, v1

    .line 71
    invoke-virtual {p0, v4}, Landroid/view/MotionEvent;->getY(I)F

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    sub-float/2addr v8, v2

    .line 76
    add-int/lit8 v9, v5, 0x2

    .line 77
    .line 78
    invoke-virtual {v6, v7}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 79
    .line 80
    .line 81
    move-result v7

    .line 82
    float-to-double v10, v7

    .line 83
    aput-wide v10, v0, v9

    .line 84
    .line 85
    add-int/lit8 v7, v5, 0x3

    .line 86
    .line 87
    invoke-virtual {v6, v8}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 88
    .line 89
    .line 90
    move-result v6

    .line 91
    float-to-double v8, v6

    .line 92
    aput-wide v8, v0, v7

    .line 93
    .line 94
    add-int/lit8 v6, v5, 0x4

    .line 95
    .line 96
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/Event;->getSurfaceId()I

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    int-to-double v7, v7

    .line 101
    aput-wide v7, v0, v6

    .line 102
    .line 103
    add-int/lit8 v6, v5, 0x5

    .line 104
    .line 105
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/Event;->getViewTag()I

    .line 106
    .line 107
    .line 108
    move-result v7

    .line 109
    int-to-double v7, v7

    .line 110
    aput-wide v7, v0, v6

    .line 111
    .line 112
    add-int/lit8 v6, v5, 0x6

    .line 113
    .line 114
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/events/Event;->getTimestampMs()J

    .line 115
    .line 116
    .line 117
    move-result-wide v7

    .line 118
    long-to-double v7, v7

    .line 119
    aput-wide v7, v0, v6

    .line 120
    .line 121
    add-int/lit8 v5, v5, 0x7

    .line 122
    .line 123
    invoke-virtual {p0, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 124
    .line 125
    .line 126
    move-result v6

    .line 127
    int-to-double v6, v6

    .line 128
    aput-wide v6, v0, v5

    .line 129
    .line 130
    add-int/lit8 v4, v4, 0x1

    .line 131
    .line 132
    goto :goto_0

    .line 133
    :cond_0
    return-object v0
.end method

.method private static final native nativeCreateTouchPayload([DIII)Lcom/facebook/react/bridge/WritableNativeMap;
.end method

.method public static final sendTouchEvent(Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;Lcom/facebook/react/uimanager/events/TouchEvent;)V
    .locals 19

    .line 1
    const-string v0, "Too many pointers: "

    .line 2
    .line 3
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getEventName()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    new-instance v2, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v3, "TouchesHelper.sentTouchEventModern("

    .line 16
    .line 17
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ")"

    .line 24
    .line 25
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-static {v1}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    invoke-static {v1}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    :try_start_0
    invoke-virtual/range {p1 .. p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getMotionEvent()Landroid/view/MotionEvent;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    const/16 v3, 0x20

    .line 48
    .line 49
    if-ge v2, v3, :cond_6

    .line 50
    .line 51
    const/4 v0, 0x1

    .line 52
    shl-int v3, v0, v2

    .line 53
    .line 54
    sub-int/2addr v3, v0

    .line 55
    invoke-virtual/range {p1 .. p1}, Lcom/facebook/react/uimanager/events/TouchEvent;->getTouchEventType()Lcom/facebook/react/uimanager/events/TouchEventType;

    .line 56
    .line 57
    .line 58
    move-result-object v4

    .line 59
    sget-object v5, Lcom/facebook/react/uimanager/events/TouchesHelper$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 60
    .line 61
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 62
    .line 63
    .line 64
    move-result v4

    .line 65
    aget v4, v5, v4

    .line 66
    .line 67
    const/4 v5, 0x0

    .line 68
    if-eq v4, v0, :cond_3

    .line 69
    .line 70
    const/4 v6, 0x2

    .line 71
    if-eq v4, v6, :cond_2

    .line 72
    .line 73
    const/4 v1, 0x3

    .line 74
    if-eq v4, v1, :cond_1

    .line 75
    .line 76
    const/4 v1, 0x4

    .line 77
    if-ne v4, v1, :cond_0

    .line 78
    .line 79
    move v1, v5

    .line 80
    goto :goto_1

    .line 81
    :cond_0
    new-instance v0, Lqh;

    .line 82
    .line 83
    invoke-direct {v0}, Ljava/lang/RuntimeException;-><init>()V

    .line 84
    .line 85
    .line 86
    throw v0

    .line 87
    :cond_1
    move v1, v3

    .line 88
    goto :goto_1

    .line 89
    :cond_2
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    shl-int v1, v0, v1

    .line 94
    .line 95
    not-int v4, v1

    .line 96
    and-int/2addr v3, v4

    .line 97
    :goto_0
    move/from16 v18, v3

    .line 98
    .line 99
    move v3, v1

    .line 100
    move/from16 v1, v18

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_3
    invoke-virtual {v1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    shl-int v1, v0, v1

    .line 108
    .line 109
    goto :goto_0

    .line 110
    :goto_1
    sget-object v4, Lcom/facebook/react/uimanager/events/TouchesHelper;->INSTANCE:Lcom/facebook/react/uimanager/events/TouchesHelper;

    .line 111
    .line 112
    move-object/from16 v6, p1

    .line 113
    .line 114
    invoke-direct {v4, v6}, Lcom/facebook/react/uimanager/events/TouchesHelper;->createPointerData(Lcom/facebook/react/uimanager/events/TouchEvent;)[D

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    :goto_2
    if-ge v5, v2, :cond_5

    .line 119
    .line 120
    shl-int v7, v0, v5

    .line 121
    .line 122
    and-int/2addr v7, v3

    .line 123
    if-eqz v7, :cond_4

    .line 124
    .line 125
    invoke-static {v4, v5, v3, v1}, Lcom/facebook/react/uimanager/events/TouchesHelper;->nativeCreateTouchPayload([DIII)Lcom/facebook/react/bridge/WritableNativeMap;

    .line 126
    .line 127
    .line 128
    move-result-object v14

    .line 129
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/Event;->getSurfaceId()I

    .line 130
    .line 131
    .line 132
    move-result v9

    .line 133
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/Event;->getViewTag()I

    .line 134
    .line 135
    .line 136
    move-result v10

    .line 137
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/TouchEvent;->getEventName()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v11

    .line 141
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/TouchEvent;->canCoalesce()Z

    .line 142
    .line 143
    .line 144
    move-result v12

    .line 145
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/TouchEvent;->getEventCategory()I

    .line 146
    .line 147
    .line 148
    move-result v15

    .line 149
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/events/Event;->getTimestampMs()J

    .line 150
    .line 151
    .line 152
    move-result-wide v16

    .line 153
    const/4 v13, 0x0

    .line 154
    move-object/from16 v8, p0

    .line 155
    .line 156
    invoke-interface/range {v8 .. v17}, Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;->receiveEvent(IILjava/lang/String;ZILcom/facebook/react/bridge/WritableMap;IJ)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 157
    .line 158
    .line 159
    :cond_4
    add-int/lit8 v5, v5, 0x1

    .line 160
    .line 161
    goto :goto_2

    .line 162
    :cond_5
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 163
    .line 164
    .line 165
    return-void

    .line 166
    :cond_6
    :try_start_1
    new-instance v1, Ljava/lang/StringBuilder;

    .line 167
    .line 168
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 179
    .line 180
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 188
    :catchall_0
    move-exception v0

    .line 189
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 190
    .line 191
    .line 192
    throw v0
.end method
