.class public final Lw61;
.super Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lcom/margelo/nitro/camera/OrientationSource;

.field public X:Lcom/margelo/nitro/camera/CameraOrientation;

.field public Y:Lv61;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/camera/OrientationSource;->DEVICE:Lcom/margelo/nitro/camera/OrientationSource;

    .line 5
    .line 6
    iput-object v0, p0, Lw61;->W:Lcom/margelo/nitro/camera/OrientationSource;

    .line 7
    .line 8
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    const/16 v1, 0x1e

    .line 11
    .line 12
    if-lt v0, v1, :cond_1

    .line 13
    .line 14
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-static {v0}, Lx0;->l(Landroid/app/Activity;)Landroid/view/Display;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    sget-object v1, Lcom/margelo/nitro/camera/CameraOrientation;->Companion:Lqt;

    .line 40
    .line 41
    invoke-static {v1, v0}, Lpx3;->b(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    iput-object v0, p0, Lw61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 46
    .line 47
    return-void

    .line 48
    :cond_0
    const-string p0, "No Context available!"

    .line 49
    .line 50
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    const/4 p0, 0x0

    .line 54
    throw p0

    .line 55
    :cond_1
    return-void
.end method


# virtual methods
.method public final getCurrentOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lw61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSource()Lcom/margelo/nitro/camera/OrientationSource;
    .locals 0

    .line 1
    iget-object p0, p0, Lw61;->W:Lcom/margelo/nitro/camera/OrientationSource;

    .line 2
    .line 3
    return-object p0
.end method

.method public final startOrientationUpdates(Lkotlin/jvm/functions/Function1;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lw61;->Y:Lv61;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/OrientationEventListener;->disable()V

    .line 9
    .line 10
    .line 11
    :cond_0
    iget-object v0, p0, Lw61;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    invoke-interface {p1, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    :cond_1
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    new-instance v1, Lv61;

    .line 30
    .line 31
    invoke-direct {v1, p0, p1, v0}, Lv61;-><init>(Lw61;Lkotlin/jvm/functions/Function1;Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 32
    .line 33
    .line 34
    iput-object v1, p0, Lw61;->Y:Lv61;

    .line 35
    .line 36
    invoke-virtual {v1}, Landroid/view/OrientationEventListener;->enable()V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :cond_2
    const-string p0, "No Context available!"

    .line 41
    .line 42
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final stopOrientationUpdates()V
    .locals 2

    .line 1
    iget-object v0, p0, Lw61;->Y:Lv61;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-object v1, p0, Lw61;->Y:Lv61;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/OrientationEventListener;->disable()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method
