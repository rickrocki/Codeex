.class public abstract Ltx3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lcom/margelo/nitro/camera/CameraSessionConnection;Lu52;)Lzs;
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInput()Lcom/margelo/nitro/camera/CameraDeviceOrPosition;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    instance-of v1, v0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$First;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    check-cast v0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$First;

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$First;->a()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    instance-of v0, p1, Lsu1;

    .line 23
    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    move-object v2, p1

    .line 27
    check-cast v2, Lsu1;

    .line 28
    .line 29
    :cond_0
    if-eqz v2, :cond_1

    .line 30
    .line 31
    invoke-interface {v2}, Lsu1;->a()Lzs;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :cond_1
    new-instance p1, Ljava/lang/Error;

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CameraSessionConnection;->getInput()Lcom/margelo/nitro/camera/CameraDeviceOrPosition;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    new-instance v0, Ljava/lang/StringBuilder;

    .line 43
    .line 44
    const-string v1, "CameraDevice "

    .line 45
    .line 46
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string p0, " is not of type `NativeCameraDevice`!"

    .line 53
    .line 54
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-direct {p1, p0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    throw p1

    .line 65
    :cond_2
    instance-of p0, v0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$Second;

    .line 66
    .line 67
    if-eqz p0, :cond_3

    .line 68
    .line 69
    check-cast v0, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$Second;

    .line 70
    .line 71
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/CameraDeviceOrPosition$Second;->a()Lcom/margelo/nitro/camera/TargetCameraPosition;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {p1, p0}, Lvv3;->a(Lu52;Lcom/margelo/nitro/camera/TargetCameraPosition;)Lu3;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    :cond_3
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    throw v2
.end method

.method public static final b(Ljava/util/ArrayList;)Z
    .locals 9

    .line 1
    const-class v0, Landroidx/camera/camera2/compat/quirk/StillCaptureFlashStopRepeatingQuirk;

    .line 2
    .line 3
    invoke-static {}, Lxe0;->a()Lf82;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Landroidx/camera/camera2/compat/quirk/StillCaptureFlashStopRepeatingQuirk;

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    if-eqz v0, :cond_5

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    move v2, v1

    .line 21
    move v3, v2

    .line 22
    move v4, v3

    .line 23
    :cond_0
    :goto_0
    const/4 v5, 0x1

    .line 24
    if-ge v4, v0, :cond_4

    .line 25
    .line 26
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v6

    .line 30
    add-int/lit8 v4, v4, 0x1

    .line 31
    .line 32
    check-cast v6, Lhd2;

    .line 33
    .line 34
    iget-object v7, v6, Lhd2;->e:Lwd2;

    .line 35
    .line 36
    const/4 v8, 0x2

    .line 37
    if-eqz v7, :cond_1

    .line 38
    .line 39
    iget v7, v7, Lwd2;->a:I

    .line 40
    .line 41
    if-ne v7, v8, :cond_1

    .line 42
    .line 43
    move v2, v5

    .line 44
    :cond_1
    sget-object v7, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 45
    .line 46
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    iget-object v6, v6, Lhd2;->b:Ljava/util/Map;

    .line 50
    .line 51
    invoke-interface {v6, v7}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v6

    .line 55
    check-cast v6, Ljava/lang/Integer;

    .line 56
    .line 57
    if-eqz v6, :cond_2

    .line 58
    .line 59
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 60
    .line 61
    .line 62
    move-result v7

    .line 63
    if-eq v7, v8, :cond_3

    .line 64
    .line 65
    :cond_2
    if-eqz v6, :cond_0

    .line 66
    .line 67
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    const/4 v7, 0x3

    .line 72
    if-ne v6, v7, :cond_0

    .line 73
    .line 74
    :cond_3
    move v3, v5

    .line 75
    goto :goto_0

    .line 76
    :cond_4
    if-eqz v2, :cond_5

    .line 77
    .line 78
    if-eqz v3, :cond_5

    .line 79
    .line 80
    return v5

    .line 81
    :cond_5
    return v1
.end method
