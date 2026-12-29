.class public final Lcom/margelo/nitro/camera/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final create(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)Lcom/margelo/nitro/camera/CameraDeviceOrPosition;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$First;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$First;-><init>(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/camera/TargetCameraPosition;)Lcom/margelo/nitro/camera/CameraDeviceOrPosition;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    new-instance p0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$Second;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$Second;-><init>(Lcom/margelo/nitro/camera/TargetCameraPosition;)V

    return-object p0
.end method
