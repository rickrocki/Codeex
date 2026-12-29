.class public final Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;
.super Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
        "Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;",
        ">;"
    }
.end annotation


# instance fields
.field private final absoluteX:F

.field private final absoluteY:F

.field private final pointerInside:Z

.field private final x:F

.field private final y:F


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;)V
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
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->isWithinBounds()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    iput-boolean v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->pointerInside:Z

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionX()F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->x:F

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionY()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->y:F

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowX()F

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->absoluteX:F

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowY()F

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    iput p1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->absoluteY:F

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
    const-string v0, "pointerInside"

    .line 8
    .line 9
    iget-boolean v1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->pointerInside:Z

    .line 10
    .line 11
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->x:F

    .line 15
    .line 16
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    float-to-double v0, v0

    .line 21
    const-string v2, "x"

    .line 22
    .line 23
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 24
    .line 25
    .line 26
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->y:F

    .line 27
    .line 28
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    float-to-double v0, v0

    .line 33
    const-string v2, "y"

    .line 34
    .line 35
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 36
    .line 37
    .line 38
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->absoluteX:F

    .line 39
    .line 40
    invoke-static {v0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    float-to-double v0, v0

    .line 45
    const-string v2, "absoluteX"

    .line 46
    .line 47
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 48
    .line 49
    .line 50
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/NativeGestureHandlerEventDataBuilder;->absoluteY:F

    .line 51
    .line 52
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    float-to-double v0, p0

    .line 57
    const-string p0, "absoluteY"

    .line 58
    .line 59
    invoke-interface {p1, p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 60
    .line 61
    .line 62
    return-void
.end method
