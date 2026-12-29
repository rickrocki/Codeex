.class public final Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$OnScaleGestureListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/gesturehandler/core/PinchGestureHandler;-><init>()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onScale(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)Z
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->getScale()D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->getScale()D

    .line 13
    .line 14
    .line 15
    move-result-wide v3

    .line 16
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->getScaleFactor()F

    .line 17
    .line 18
    .line 19
    move-result v5

    .line 20
    float-to-double v5, v5

    .line 21
    mul-double/2addr v3, v5

    .line 22
    invoke-static {v2, v3, v4}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->access$setScale$p(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;D)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->getTimeDeltaSeconds()D

    .line 26
    .line 27
    .line 28
    move-result-wide v2

    .line 29
    const-wide/16 v4, 0x0

    .line 30
    .line 31
    cmpl-double v4, v2, v4

    .line 32
    .line 33
    if-lez v4, :cond_0

    .line 34
    .line 35
    iget-object v4, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 36
    .line 37
    invoke-virtual {v4}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->getScale()D

    .line 38
    .line 39
    .line 40
    move-result-wide v5

    .line 41
    sub-double/2addr v5, v0

    .line 42
    div-double/2addr v5, v2

    .line 43
    invoke-static {v4, v5, v6}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->access$setVelocity$p(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;D)V

    .line 44
    .line 45
    .line 46
    :cond_0
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 47
    .line 48
    invoke-static {v0}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->access$getStartingSpan$p(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;)F

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->getCurrentSpan()F

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    sub-float/2addr v0, p1

    .line 57
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 62
    .line 63
    invoke-static {v0}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->access$getSpanSlop$p(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;)F

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    cmpl-float p1, p1, v0

    .line 68
    .line 69
    if-ltz p1, :cond_1

    .line 70
    .line 71
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 72
    .line 73
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    const/4 v0, 0x2

    .line 78
    if-ne p1, v0, :cond_1

    .line 79
    .line 80
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 81
    .line 82
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate()V

    .line 83
    .line 84
    .line 85
    :cond_1
    const/4 p0, 0x1

    .line 86
    return p0
.end method

.method public onScaleBegin(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/PinchGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/PinchGestureHandler;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->getCurrentSpan()F

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    invoke-static {p0, p1}, Lcom/swmansion/gesturehandler/core/PinchGestureHandler;->access$setStartingSpan$p(Lcom/swmansion/gesturehandler/core/PinchGestureHandler;F)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0
.end method

.method public onScaleEnd(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
