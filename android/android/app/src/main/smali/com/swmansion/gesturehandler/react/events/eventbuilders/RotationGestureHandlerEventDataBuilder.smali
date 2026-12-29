.class public final Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;
.super Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
        "Lcom/swmansion/gesturehandler/core/RotationGestureHandler;",
        ">;"
    }
.end annotation


# instance fields
.field private final anchorX:F

.field private final anchorY:F

.field private final rotation:D

.field private final velocity:D


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/RotationGestureHandler;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;-><init>(Lcom/swmansion/gesturehandler/core/GestureHandler;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getRotation()D

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->rotation:D

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getAnchorX()F

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->anchorX:F

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getAnchorY()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->anchorY:F

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getVelocity()D

    .line 26
    .line 27
    .line 28
    move-result-wide v0

    .line 29
    iput-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->velocity:D

    .line 30
    .line 31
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
    const-string v0, "rotation"

    .line 8
    .line 9
    iget-wide v1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->rotation:D

    .line 10
    .line 11
    invoke-interface {p1, v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 12
    .line 13
    .line 14
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->anchorX:F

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
    const-string v2, "anchorX"

    .line 22
    .line 23
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 24
    .line 25
    .line 26
    iget v0, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->anchorY:F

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
    const-string v2, "anchorY"

    .line 34
    .line 35
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 36
    .line 37
    .line 38
    const-string v0, "velocity"

    .line 39
    .line 40
    iget-wide v1, p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/RotationGestureHandlerEventDataBuilder;->velocity:D

    .line 41
    .line 42
    invoke-interface {p1, v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 43
    .line 44
    .line 45
    return-void
.end method
