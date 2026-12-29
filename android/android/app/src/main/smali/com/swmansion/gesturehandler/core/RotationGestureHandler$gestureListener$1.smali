.class public final Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/gesturehandler/core/RotationGestureDetector$OnRotationGestureListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/gesturehandler/core/RotationGestureHandler;-><init>()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/RotationGestureHandler;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onRotation(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)Z
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getRotation()D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    iget-object v2, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getRotation()D

    .line 13
    .line 14
    .line 15
    move-result-wide v3

    .line 16
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->getRotation()D

    .line 17
    .line 18
    .line 19
    move-result-wide v5

    .line 20
    add-double/2addr v5, v3

    .line 21
    invoke-static {v2, v5, v6}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->access$setRotation$p(Lcom/swmansion/gesturehandler/core/RotationGestureHandler;D)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureDetector;->getTimeDelta()J

    .line 25
    .line 26
    .line 27
    move-result-wide v2

    .line 28
    const-wide/16 v4, 0x0

    .line 29
    .line 30
    cmp-long p1, v2, v4

    .line 31
    .line 32
    if-lez p1, :cond_0

    .line 33
    .line 34
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 35
    .line 36
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getRotation()D

    .line 37
    .line 38
    .line 39
    move-result-wide v4

    .line 40
    sub-double/2addr v4, v0

    .line 41
    long-to-double v0, v2

    .line 42
    div-double/2addr v4, v0

    .line 43
    invoke-static {p1, v4, v5}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->access$setVelocity$p(Lcom/swmansion/gesturehandler/core/RotationGestureHandler;D)V

    .line 44
    .line 45
    .line 46
    :cond_0
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 47
    .line 48
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/RotationGestureHandler;->getRotation()D

    .line 49
    .line 50
    .line 51
    move-result-wide v0

    .line 52
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 53
    .line 54
    .line 55
    move-result-wide v0

    .line 56
    const-wide v2, 0x3fb657184ae74487L    # 0.08726646259971647

    .line 57
    .line 58
    .line 59
    .line 60
    .line 61
    cmpl-double p1, v0, v2

    .line 62
    .line 63
    if-ltz p1, :cond_1

    .line 64
    .line 65
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 66
    .line 67
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    const/4 v0, 0x2

    .line 72
    if-ne p1, v0, :cond_1

    .line 73
    .line 74
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 75
    .line 76
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->activate()V

    .line 77
    .line 78
    .line 79
    :cond_1
    const/4 p0, 0x1

    .line 80
    return p0
.end method

.method public onRotationBegin(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public onRotationEnd(Lcom/swmansion/gesturehandler/core/RotationGestureDetector;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/RotationGestureHandler$gestureListener$1;->this$0:Lcom/swmansion/gesturehandler/core/RotationGestureHandler;

    .line 11
    .line 12
    const/4 v0, 0x4

    .line 13
    if-ne p1, v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->end()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->fail()V

    .line 20
    .line 21
    .line 22
    return-void
.end method
