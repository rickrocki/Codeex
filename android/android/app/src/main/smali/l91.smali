.class public final Ll91;
.super Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lxu1;


# instance fields
.field public W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

.field public X:Lh52;

.field public final Y:Ljava/util/LinkedHashSet;

.field public final Z:Ljava/util/LinkedHashSet;

.field public final a0:Landroid/os/Handler;

.field public b0:Z

.field public final c0:Landroid/view/GestureDetector;


# direct methods
.method public constructor <init>()V
    .locals 5

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Ll91;->Y:Ljava/util/LinkedHashSet;

    .line 10
    .line 11
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Ll91;->Z:Ljava/util/LinkedHashSet;

    .line 17
    .line 18
    new-instance v0, Landroid/os/Handler;

    .line 19
    .line 20
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Ll91;->a0:Landroid/os/Handler;

    .line 28
    .line 29
    new-instance v1, Landroid/view/GestureDetector;

    .line 30
    .line 31
    sget-object v2, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    if-eqz v2, :cond_0

    .line 41
    .line 42
    new-instance v3, Lk91;

    .line 43
    .line 44
    const/4 v4, 0x0

    .line 45
    invoke-direct {v3, p0, v4}, Lk91;-><init>(Ljava/lang/Object;B)V

    .line 46
    .line 47
    .line 48
    invoke-direct {v1, v2, v3, v0}, Landroid/view/GestureDetector;-><init>(Landroid/content/Context;Landroid/view/GestureDetector$OnGestureListener;Landroid/os/Handler;)V

    .line 49
    .line 50
    .line 51
    iput-object v1, p0, Ll91;->c0:Landroid/view/GestureDetector;

    .line 52
    .line 53
    return-void

    .line 54
    :cond_0
    const-string p0, "Context not available!"

    .line 55
    .line 56
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x0

    .line 60
    throw p0
.end method


# virtual methods
.method public final addOnFocusCompletedListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll91;->Z:Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lj91;

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    invoke-direct {v1, p0, p1, v2}, Lj91;-><init>(Ll91;Lkotlin/jvm/functions/Function1;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final addOnTapListener(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ll91;->Y:Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 10
    .line 11
    new-instance v1, Lj91;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-direct {v1, p0, p1, v2}, Lj91;-><init>(Ll91;Lkotlin/jvm/functions/Function1;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcom/margelo/nitro/camera/ListenerSubscription;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public final c(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Ll91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_2

    .line 5
    .line 6
    instance-of v0, p1, Lh52;

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const-string p0, "HybridTapToFocusGestureControllerSpec"

    .line 11
    .line 12
    const-string p1, "Received a tap on a View that is not a PreviewView! Tap To Focus cannot handle this."

    .line 13
    .line 14
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 15
    .line 16
    .line 17
    return v1

    .line 18
    :cond_0
    check-cast p1, Lh52;

    .line 19
    .line 20
    iput-object p1, p0, Ll91;->X:Lh52;

    .line 21
    .line 22
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    const/4 v0, 0x1

    .line 27
    if-le p1, v0, :cond_1

    .line 28
    .line 29
    iput-boolean v1, p0, Ll91;->b0:Z

    .line 30
    .line 31
    return v1

    .line 32
    :cond_1
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    iget-object v2, p0, Ll91;->c0:Landroid/view/GestureDetector;

    .line 37
    .line 38
    if-eqz p1, :cond_4

    .line 39
    .line 40
    if-eq p1, v0, :cond_3

    .line 41
    .line 42
    const/4 v3, 0x3

    .line 43
    if-eq p1, v3, :cond_3

    .line 44
    .line 45
    iget-boolean p0, p0, Ll91;->b0:Z

    .line 46
    .line 47
    if-eqz p0, :cond_2

    .line 48
    .line 49
    invoke-virtual {v2, p2}, Landroid/view/GestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 50
    .line 51
    .line 52
    return v0

    .line 53
    :cond_2
    return v1

    .line 54
    :cond_3
    invoke-virtual {v2, p2}, Landroid/view/GestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 55
    .line 56
    .line 57
    iput-boolean v1, p0, Ll91;->b0:Z

    .line 58
    .line 59
    return v0

    .line 60
    :cond_4
    iput-boolean v0, p0, Ll91;->b0:Z

    .line 61
    .line 62
    invoke-virtual {v2, p2}, Landroid/view/GestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 63
    .line 64
    .line 65
    return v0
.end method

.method public final getController()Lcom/margelo/nitro/camera/HybridCameraControllerSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Ll91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setController(Lcom/margelo/nitro/camera/HybridCameraControllerSpec;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ll91;->W:Lcom/margelo/nitro/camera/HybridCameraControllerSpec;

    .line 2
    .line 3
    return-void
.end method
