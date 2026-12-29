.class public final Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;
.super Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
        "Lcom/swmansion/gesturehandler/core/PanGestureHandler;",
        ">;"
    }
.end annotation


# instance fields
.field private final absoluteX:F

.field private final absoluteY:F

.field private final stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

.field private final translationX:F

.field private final translationY:F

.field private final velocityX:F

.field private final velocityY:F

.field private final x:F

.field private final y:F


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;-><init>(Lcom/swmansion/gesturehandler/core/GestureHandler;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionX()F

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->x:F

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionY()F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->y:F

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowX()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->absoluteX:F

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowY()F

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->absoluteY:F

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->getTranslationX()F

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->translationX:F

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->getTranslationY()F

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->translationY:F

    .line 42
    .line 43
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->getVelocityX()F

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->velocityX:F

    .line 48
    .line 49
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->getVelocityY()F

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->velocityY:F

    .line 54
    .line 55
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->getStylusData()Lcom/swmansion/gesturehandler/core/StylusData;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    iput-object p1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 60
    .line 61
    return-void
.end method


# virtual methods
.method public buildEventData(Lcom/facebook/react/bridge/WritableMap;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;->buildEventData(Lcom/facebook/react/bridge/WritableMap;)V

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->x:F

    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    float-to-double v0, v0

    .line 14
    const-string v2, "x"

    .line 15
    .line 16
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 17
    .line 18
    .line 19
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->y:F

    .line 20
    .line 21
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    float-to-double v0, v0

    .line 26
    const-string v2, "y"

    .line 27
    .line 28
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 29
    .line 30
    .line 31
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->absoluteX:F

    .line 32
    .line 33
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    float-to-double v0, v0

    .line 38
    const-string v2, "absoluteX"

    .line 39
    .line 40
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 41
    .line 42
    .line 43
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->absoluteY:F

    .line 44
    .line 45
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    float-to-double v0, v0

    .line 50
    const-string v2, "absoluteY"

    .line 51
    .line 52
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 53
    .line 54
    .line 55
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->translationX:F

    .line 56
    .line 57
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    float-to-double v0, v0

    .line 62
    const-string v2, "translationX"

    .line 63
    .line 64
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 65
    .line 66
    .line 67
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->translationY:F

    .line 68
    .line 69
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    float-to-double v0, v0

    .line 74
    const-string v2, "translationY"

    .line 75
    .line 76
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 77
    .line 78
    .line 79
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->velocityX:F

    .line 80
    .line 81
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    float-to-double v0, v0

    .line 86
    const-string v2, "velocityX"

    .line 87
    .line 88
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 89
    .line 90
    .line 91
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->velocityY:F

    .line 92
    .line 93
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 94
    .line 95
    .line 96
    move-result v0

    .line 97
    float-to-double v0, v0

    .line 98
    const-string v2, "velocityY"

    .line 99
    .line 100
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 101
    .line 102
    .line 103
    iget-object v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 104
    .line 105
    invoke-virtual {v0}, Lcom/swmansion/gesturehandler/core/StylusData;->getPressure()D

    .line 106
    .line 107
    .line 108
    move-result-wide v0

    .line 109
    const-wide/high16 v2, -0x4010000000000000L    # -1.0

    .line 110
    .line 111
    cmpg-double v0, v0, v2

    .line 112
    .line 113
    if-eqz v0, :cond_0

    .line 114
    .line 115
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/PanGestureHandlerEventDataBuilder;->stylusData:Lcom/swmansion/gesturehandler/core/StylusData;

    .line 116
    .line 117
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/StylusData;->toReadableMap()Lcom/facebook/react/bridge/ReadableMap;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    const-string v0, "stylusData"

    .line 122
    .line 123
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 124
    .line 125
    .line 126
    :cond_0
    return-void
.end method
