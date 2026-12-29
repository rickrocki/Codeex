.class public final Ld81;
.super Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lcom/margelo/nitro/camera/OrientationSource;

.field public X:Lcom/margelo/nitro/camera/CameraOrientation;

.field public final Y:Landroid/hardware/display/DisplayManager;

.field public Z:Lc81;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/camera/OrientationSource;->INTERFACE:Lcom/margelo/nitro/camera/OrientationSource;

    .line 5
    .line 6
    iput-object v0, p0, Ld81;->W:Lcom/margelo/nitro/camera/OrientationSource;

    .line 7
    .line 8
    sget-object v0, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const/4 v1, 0x0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    const-string v2, "display"

    .line 21
    .line 22
    invoke-virtual {v0, v2}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    check-cast v0, Landroid/hardware/display/DisplayManager;

    .line 30
    .line 31
    iput-object v0, p0, Ld81;->Y:Landroid/hardware/display/DisplayManager;

    .line 32
    .line 33
    invoke-virtual {v0}, Landroid/hardware/display/DisplayManager;->getDisplays()[Landroid/view/Display;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {v0}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    check-cast v0, Landroid/view/Display;

    .line 45
    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    sget-object v1, Lcom/margelo/nitro/camera/CameraOrientation;->Companion:Lqt;

    .line 53
    .line 54
    invoke-static {v1, v0}, Lpx3;->b(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iput-object v0, p0, Ld81;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 59
    .line 60
    return-void

    .line 61
    :cond_0
    iput-object v1, p0, Ld81;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    const-string p0, "No Context available!"

    .line 65
    .line 66
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    throw v1
.end method


# virtual methods
.method public final getCurrentOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Ld81;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSource()Lcom/margelo/nitro/camera/OrientationSource;
    .locals 0

    .line 1
    iget-object p0, p0, Ld81;->W:Lcom/margelo/nitro/camera/OrientationSource;

    .line 2
    .line 3
    return-object p0
.end method

.method public final startOrientationUpdates(Lkotlin/jvm/functions/Function1;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ld81;->Z:Lc81;

    .line 5
    .line 6
    iget-object v1, p0, Ld81;->Y:Landroid/hardware/display/DisplayManager;

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {v1, v0}, Landroid/hardware/display/DisplayManager;->unregisterDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-virtual {v1}, Landroid/hardware/display/DisplayManager;->getDisplays()[Landroid/view/Display;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    array-length v2, v0

    .line 21
    const/4 v3, 0x0

    .line 22
    if-nez v2, :cond_1

    .line 23
    .line 24
    move-object v0, v3

    .line 25
    goto :goto_0

    .line 26
    :cond_1
    const/4 v2, 0x0

    .line 27
    aget-object v0, v0, v2

    .line 28
    .line 29
    :goto_0
    if-eqz v0, :cond_2

    .line 30
    .line 31
    sget-object v2, Lcom/margelo/nitro/camera/CameraOrientation;->Companion:Lqt;

    .line 32
    .line 33
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    invoke-static {v2, v0}, Lpx3;->b(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    iput-object v0, p0, Ld81;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 42
    .line 43
    :cond_2
    iget-object v0, p0, Ld81;->X:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 44
    .line 45
    if-eqz v0, :cond_3

    .line 46
    .line 47
    invoke-interface {p1, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    :cond_3
    new-instance v0, Lc81;

    .line 51
    .line 52
    invoke-direct {v0, p0, p1}, Lc81;-><init>(Ld81;Lkotlin/jvm/functions/Function1;)V

    .line 53
    .line 54
    .line 55
    iput-object v0, p0, Ld81;->Z:Lc81;

    .line 56
    .line 57
    invoke-virtual {v1, v0, v3}, Landroid/hardware/display/DisplayManager;->registerDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;Landroid/os/Handler;)V

    .line 58
    .line 59
    .line 60
    return-void
.end method

.method public final stopOrientationUpdates()V
    .locals 2

    .line 1
    iget-object v0, p0, Ld81;->Z:Lc81;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-object v1, p0, Ld81;->Z:Lc81;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Ld81;->Y:Landroid/hardware/display/DisplayManager;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Landroid/hardware/display/DisplayManager;->unregisterDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method
