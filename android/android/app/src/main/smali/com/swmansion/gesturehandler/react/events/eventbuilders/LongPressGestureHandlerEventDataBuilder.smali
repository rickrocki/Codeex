.class public final Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;
.super Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
        "Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;",
        ">;"
    }
.end annotation


# instance fields
.field private final absoluteX:F

.field private final absoluteY:F

.field private final duration:I

.field private final x:F

.field private final y:F


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;)V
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
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->x:F

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionY()F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->y:F

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowX()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->absoluteX:F

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowY()F

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->absoluteY:F

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;->getDuration()I

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    iput p1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->duration:I

    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public buildEventData(Lcom/facebook/react/bridge/WritableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;->buildEventData(Lcom/facebook/react/bridge/WritableMap;)V

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->x:F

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
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->y:F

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
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->absoluteX:F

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
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->absoluteY:F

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
    const-string v0, "duration"

    .line 56
    .line 57
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;->duration:I

    .line 58
    .line 59
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 60
    .line 61
    .line 62
    return-void
.end method
