.class public final Lv91;
.super Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lxu1;


# instance fields
.field public W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

.field public X:F

.field public Y:Z

.field public final Z:Ljava/util/LinkedHashSet;

.field public final a0:Landroid/view/ScaleGestureDetector;


# direct methods
.method public constructor <init>()V
    .locals 5

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    const/high16 v0, 0x3f800000    # 1.0f

    .line 5
    .line 6
    iput v0, p0, Lv91;->X:F

    .line 7
    .line 8
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lv91;->Z:Ljava/util/LinkedHashSet;

    .line 14
    .line 15
    new-instance v0, Landroid/view/ScaleGestureDetector;

    .line 16
    .line 17
    sget-object v1, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    new-instance v2, Lu91;

    .line 29
    .line 30
    invoke-direct {v2, p0}, Lu91;-><init>(Lv91;)V

    .line 31
    .line 32
    .line 33
    new-instance v3, Landroid/os/Handler;

    .line 34
    .line 35
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    invoke-direct {v3, v4}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 40
    .line 41
    .line 42
    invoke-direct {v0, v1, v2, v3}, Landroid/view/ScaleGestureDetector;-><init>(Landroid/content/Context;Landroid/view/ScaleGestureDetector$OnScaleGestureListener;Landroid/os/Handler;)V

    .line 43
    .line 44
    .line 45
    iput-object v0, p0, Lv91;->a0:Landroid/view/ScaleGestureDetector;

    .line 46
    .line 47
    return-void

    .line 48
    :cond_0
    const-string p0, "Context not available!"

    .line 49
    .line 50
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    const/4 p0, 0x0

    .line 54
    throw p0
.end method


# virtual methods
.method public final addOnZoomChangedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lv91;->Z:Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lr2;

    .line 12
    .line 13
    const/16 v2, 0xd

    .line 14
    .line 15
    invoke-direct {v1, p0, p1, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 19
    .line 20
    .line 21
    return-object v0
.end method

.method public final c(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lv91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_3

    .line 5
    .line 6
    iget-object v0, p0, Lv91;->a0:Landroid/view/ScaleGestureDetector;

    .line 7
    .line 8
    invoke-virtual {v0, p2}, Landroid/view/ScaleGestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 9
    .line 10
    .line 11
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/4 v2, 0x1

    .line 16
    if-eqz v0, :cond_6

    .line 17
    .line 18
    if-eq v0, v2, :cond_5

    .line 19
    .line 20
    const/4 v3, 0x2

    .line 21
    if-eq v0, v3, :cond_2

    .line 22
    .line 23
    const/4 v3, 0x3

    .line 24
    if-eq v0, v3, :cond_5

    .line 25
    .line 26
    const/4 v3, 0x5

    .line 27
    if-eq v0, v3, :cond_1

    .line 28
    .line 29
    const/4 p1, 0x6

    .line 30
    if-eq v0, p1, :cond_0

    .line 31
    .line 32
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    if-gt p1, v2, :cond_6

    .line 37
    .line 38
    iget-boolean p0, p0, Lv91;->Y:Z

    .line 39
    .line 40
    if-eqz p0, :cond_3

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    if-gt p1, v2, :cond_6

    .line 48
    .line 49
    iget-boolean p0, p0, Lv91;->Y:Z

    .line 50
    .line 51
    if-eqz p0, :cond_3

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    if-eqz p0, :cond_6

    .line 59
    .line 60
    invoke-interface {p0, v2}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 61
    .line 62
    .line 63
    return v2

    .line 64
    :cond_2
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    if-gt p2, v2, :cond_4

    .line 69
    .line 70
    iget-boolean p0, p0, Lv91;->Y:Z

    .line 71
    .line 72
    if-nez p0, :cond_4

    .line 73
    .line 74
    :cond_3
    return v1

    .line 75
    :cond_4
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    if-eqz p0, :cond_6

    .line 80
    .line 81
    invoke-interface {p0, v2}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 82
    .line 83
    .line 84
    return v2

    .line 85
    :cond_5
    iput-boolean v1, p0, Lv91;->Y:Z

    .line 86
    .line 87
    return v1

    .line 88
    :cond_6
    :goto_0
    return v2
.end method

.method public final getController()Lcom/margelo/nitro/camera/HybridCameraControllerSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lv91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setController(Lcom/margelo/nitro/camera/HybridCameraControllerSpec;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lv91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    return-void
.end method
