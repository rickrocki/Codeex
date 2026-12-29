.class public final Lw51;
.super Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsu1;


# static fields
.field public static final c0:Lxt2;


# instance fields
.field public final W:Lzs;

.field public final X:Landroid/hardware/camera2/CameraCharacteristics;

.field public final Y:Lxt2;

.field public final Z:Lxt2;

.field public final a0:Lxt2;

.field public final b0:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lz3;

    .line 2
    .line 3
    const/16 v1, 0x12

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 6
    .line 7
    .line 8
    new-instance v1, Lxt2;

    .line 9
    .line 10
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 11
    .line 12
    .line 13
    sput-object v1, Lw51;->c0:Lxt2;

    .line 14
    .line 15
    return-void
.end method

.method public constructor <init>(Lzs;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lw51;->W:Lzs;

    .line 8
    .line 9
    invoke-static {p1}, Lyj2;->a(Lzs;)Landroid/hardware/camera2/CameraCharacteristics;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    iput-object p1, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 14
    .line 15
    new-instance p1, Lu51;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-direct {p1, p0, v0}, Lu51;-><init>(Lw51;B)V

    .line 19
    .line 20
    .line 21
    new-instance v0, Lxt2;

    .line 22
    .line 23
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 24
    .line 25
    .line 26
    iput-object v0, p0, Lw51;->Y:Lxt2;

    .line 27
    .line 28
    new-instance p1, Lu51;

    .line 29
    .line 30
    const/4 v0, 0x1

    .line 31
    invoke-direct {p1, p0, v0}, Lu51;-><init>(Lw51;B)V

    .line 32
    .line 33
    .line 34
    new-instance v0, Lxt2;

    .line 35
    .line 36
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 37
    .line 38
    .line 39
    iput-object v0, p0, Lw51;->Z:Lxt2;

    .line 40
    .line 41
    new-instance p1, Lu51;

    .line 42
    .line 43
    const/4 v0, 0x2

    .line 44
    invoke-direct {p1, p0, v0}, Lu51;-><init>(Lw51;B)V

    .line 45
    .line 46
    .line 47
    new-instance v0, Lxt2;

    .line 48
    .line 49
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 50
    .line 51
    .line 52
    iput-object v0, p0, Lw51;->a0:Lxt2;

    .line 53
    .line 54
    new-instance p1, Lu51;

    .line 55
    .line 56
    const/4 v0, 0x3

    .line 57
    invoke-direct {p1, p0, v0}, Lu51;-><init>(Lw51;B)V

    .line 58
    .line 59
    .line 60
    new-instance v0, Lxt2;

    .line 61
    .line 62
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 63
    .line 64
    .line 65
    iput-object v0, p0, Lw51;->b0:Lxt2;

    .line 66
    .line 67
    return-void
.end method


# virtual methods
.method public final a()Lzs;
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCompanionDeskViewCamera()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final getFocalLength()Ljava/lang/Double;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 3
    .line 4
    if-eqz p0, :cond_1

    .line 5
    .line 6
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->LENS_INFO_AVAILABLE_FOCAL_LENGTHS:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, [F

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    array-length v1, p0

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    aget p0, p0, v1

    .line 21
    .line 22
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    move-object p0, v0

    .line 28
    :goto_0
    if-eqz p0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    float-to-double v0, p0

    .line 35
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0

    .line 40
    :cond_1
    return-object v0
.end method

.method public final getHasFlash()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->h0()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getHasTorch()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->h0()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 1

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-static {p0}, Lyj2;->b(Lzs;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    return-object v0
.end method

.method public final getLensAperture()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-static {p0}, Lqw3;->b(Landroid/hardware/camera2/CameraCharacteristics;)Ljava/lang/Double;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Double;->doubleValue()D

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    return-wide v0

    .line 16
    :cond_0
    const-wide/16 v0, 0x0

    .line 17
    .line 18
    return-wide v0
.end method

.method public final getLocalizedName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-static {p0}, Lmx3;->a(Lzs;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getManufacturer()Ljava/lang/String;
    .locals 0

    .line 1
    sget-object p0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final getMaxExposureBias()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->O()Lqn0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Lqn0;->a()Landroid/util/Range;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Ljava/lang/Number;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    int-to-double v0, p0

    .line 22
    return-wide v0
.end method

.method public final getMaxTorchStrength()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->q()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const-wide/16 v0, 0x0

    .line 10
    .line 11
    return-wide v0

    .line 12
    :cond_0
    invoke-interface {p0}, Lzs;->y0()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    int-to-double v0, p0

    .line 17
    return-wide v0
.end method

.method public final getMaxWhiteBalanceGain()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxZoom()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lgd3;

    .line 12
    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    const-wide/16 v0, 0x0

    .line 16
    .line 17
    return-wide v0

    .line 18
    :cond_0
    invoke-virtual {p0}, Lgd3;->c()F

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    float-to-double v0, p0

    .line 23
    return-wide v0
.end method

.method public final getMediaTypes()[Lcom/margelo/nitro/camera/MediaType;
    .locals 7

    .line 1
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    :goto_0
    if-eqz p0, :cond_5

    .line 16
    .line 17
    new-instance v0, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    array-length v2, v1

    .line 30
    const/4 v3, 0x0

    .line 31
    move v4, v3

    .line 32
    :goto_1
    if-ge v4, v2, :cond_2

    .line 33
    .line 34
    aget v5, v1, v4

    .line 35
    .line 36
    sget-object v6, Lc03;->a:[Ljava/lang/Integer;

    .line 37
    .line 38
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object v5

    .line 42
    invoke-static {v6, v5}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v5

    .line 46
    if-eqz v5, :cond_1

    .line 47
    .line 48
    sget-object v1, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    goto :goto_2

    .line 54
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_2
    :goto_2
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    array-length v1, p0

    .line 65
    move v2, v3

    .line 66
    :goto_3
    if-ge v2, v1, :cond_4

    .line 67
    .line 68
    aget v4, p0, v2

    .line 69
    .line 70
    sget-object v5, Lc03;->b:[Ljava/lang/Integer;

    .line 71
    .line 72
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    invoke-static {v5, v4}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    if-eqz v4, :cond_3

    .line 81
    .line 82
    sget-object p0, Lcom/margelo/nitro/camera/MediaType;->DEPTH:Lcom/margelo/nitro/camera/MediaType;

    .line 83
    .line 84
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    goto :goto_4

    .line 88
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 89
    .line 90
    goto :goto_3

    .line 91
    :cond_4
    :goto_4
    new-array p0, v3, [Lcom/margelo/nitro/camera/MediaType;

    .line 92
    .line 93
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    check-cast p0, [Lcom/margelo/nitro/camera/MediaType;

    .line 98
    .line 99
    return-object p0

    .line 100
    :cond_5
    sget-object p0, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 101
    .line 102
    filled-new-array {p0}, [Lcom/margelo/nitro/camera/MediaType;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0
.end method

.method public final getMinExposureBias()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->O()Lqn0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Lqn0;->a()Landroid/util/Range;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Ljava/lang/Number;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    int-to-double v0, p0

    .line 22
    return-wide v0
.end method

.method public final getMinTorchStrength()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->q()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    const-wide/16 v0, 0x0

    .line 10
    .line 11
    return-wide v0

    .line 12
    :cond_0
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 13
    .line 14
    return-wide v0
.end method

.method public final getMinZoom()D
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lgd3;

    .line 12
    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    const-wide/16 v0, 0x0

    .line 16
    .line 17
    return-wide v0

    .line 18
    :cond_0
    invoke-virtual {p0}, Lgd3;->d()F

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    float-to-double v0, p0

    .line 23
    return-wide v0
.end method

.method public final getModelID()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Lzs;->b0()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {p0}, Lmx3;->b(Lzs;)Lcom/margelo/nitro/camera/CameraPosition;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    const-string v1, ":"

    .line 19
    .line 20
    invoke-static {v0, v1, p0}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0
.end method

.method public final getPhysicalDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->b0:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, [Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getPosition()Lcom/margelo/nitro/camera/CameraPosition;
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-static {p0}, Lmx3;->b(Lzs;)Lcom/margelo/nitro/camera/CameraPosition;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getSupportedFPSRanges()[Lcom/margelo/nitro/camera/Range;
    .locals 9

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->X()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-interface {p0}, Ljava/util/Set;->size()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    new-array v1, v0, [Lcom/margelo/nitro/camera/Range;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    :goto_0
    if-ge v2, v0, :cond_0

    .line 18
    .line 19
    invoke-static {v2, p0}, Lp20;->w(ILjava/util/Set;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    check-cast v3, Landroid/util/Range;

    .line 24
    .line 25
    sget-object v4, Lcom/margelo/nitro/camera/Range;->Companion:Lcom/margelo/nitro/camera/Range$Companion;

    .line 26
    .line 27
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    new-instance v4, Lcom/margelo/nitro/camera/Range;

    .line 34
    .line 35
    invoke-virtual {v3}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    check-cast v5, Ljava/lang/Number;

    .line 40
    .line 41
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 42
    .line 43
    .line 44
    move-result v5

    .line 45
    int-to-double v5, v5

    .line 46
    invoke-virtual {v3}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    check-cast v3, Ljava/lang/Number;

    .line 51
    .line 52
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 53
    .line 54
    .line 55
    move-result v3

    .line 56
    int-to-double v7, v3

    .line 57
    invoke-direct {v4, v5, v6, v7, v8}, Lcom/margelo/nitro/camera/Range;-><init>(DD)V

    .line 58
    .line 59
    .line 60
    aput-object v4, v1, v2

    .line 61
    .line 62
    add-int/lit8 v2, v2, 0x1

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_0
    return-object v1
.end method

.method public final getSupportedPixelFormats()[Lcom/margelo/nitro/camera/PixelFormat;
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 3
    .line 4
    if-eqz p0, :cond_2

    .line 5
    .line 6
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 13
    .line 14
    if-nez p0, :cond_0

    .line 15
    .line 16
    new-array p0, v0, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 17
    .line 18
    goto :goto_1

    .line 19
    :cond_0
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    new-instance v1, Ljava/util/ArrayList;

    .line 27
    .line 28
    array-length v2, p0

    .line 29
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 30
    .line 31
    .line 32
    array-length v2, p0

    .line 33
    move v3, v0

    .line 34
    :goto_0
    if-ge v3, v2, :cond_1

    .line 35
    .line 36
    aget v4, p0, v3

    .line 37
    .line 38
    sget-object v5, Lcom/margelo/nitro/camera/PixelFormat;->Companion:Lu22;

    .line 39
    .line 40
    sget-object v6, Lw22;->Z:Lw22;

    .line 41
    .line 42
    invoke-static {v5, v4, v6}, Lfv3;->e(Lu22;ILw22;)Lcom/margelo/nitro/camera/PixelFormat;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    add-int/lit8 v3, v3, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_1
    invoke-static {v1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    new-array v1, v0, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 61
    .line 62
    invoke-interface {p0, v1}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    check-cast p0, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 67
    .line 68
    :goto_1
    if-eqz p0, :cond_2

    .line 69
    .line 70
    return-object p0

    .line 71
    :cond_2
    new-array p0, v0, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 72
    .line 73
    return-object p0
.end method

.method public final getSupportedResolutions(Lcom/margelo/nitro/camera/OutputStreamType;)[Lcom/margelo/nitro/camera/Size;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 6
    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    new-array p0, v0, [Lcom/margelo/nitro/camera/Size;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget-object v1, Lv51;->a:[I

    .line 13
    .line 14
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    aget v1, v1, v2

    .line 19
    .line 20
    sget-object v2, Lvk0;->W:Lvk0;

    .line 21
    .line 22
    const/4 v3, 0x1

    .line 23
    if-eq v1, v3, :cond_10

    .line 24
    .line 25
    const/4 v3, 0x2

    .line 26
    if-eq v1, v3, :cond_a

    .line 27
    .line 28
    const/4 v3, 0x3

    .line 29
    if-eq v1, v3, :cond_7

    .line 30
    .line 31
    const/4 v3, 0x4

    .line 32
    if-eq v1, v3, :cond_1

    .line 33
    .line 34
    const/4 v3, 0x5

    .line 35
    if-eq v1, v3, :cond_1

    .line 36
    .line 37
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    const/4 p0, 0x0

    .line 41
    throw p0

    .line 42
    :cond_1
    sget-object p1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 49
    .line 50
    if-nez p0, :cond_2

    .line 51
    .line 52
    new-array p0, v0, [Landroid/util/Size;

    .line 53
    .line 54
    goto/16 :goto_b

    .line 55
    .line 56
    :cond_2
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    new-instance v1, Ljava/util/ArrayList;

    .line 64
    .line 65
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 66
    .line 67
    .line 68
    array-length v3, p1

    .line 69
    move v4, v0

    .line 70
    :goto_0
    if-ge v4, v3, :cond_4

    .line 71
    .line 72
    aget v5, p1, v4

    .line 73
    .line 74
    sget-object v6, Lc03;->b:[Ljava/lang/Integer;

    .line 75
    .line 76
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object v7

    .line 80
    invoke-static {v6, v7}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result v6

    .line 84
    if-eqz v6, :cond_3

    .line 85
    .line 86
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 87
    .line 88
    .line 89
    move-result-object v5

    .line 90
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    :cond_3
    add-int/lit8 v4, v4, 0x1

    .line 94
    .line 95
    goto :goto_0

    .line 96
    :cond_4
    new-instance p1, Ljava/util/ArrayList;

    .line 97
    .line 98
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    move v4, v0

    .line 106
    :goto_1
    if-ge v4, v3, :cond_6

    .line 107
    .line 108
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v5

    .line 112
    add-int/lit8 v4, v4, 0x1

    .line 113
    .line 114
    check-cast v5, Ljava/lang/Number;

    .line 115
    .line 116
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 117
    .line 118
    .line 119
    move-result v5

    .line 120
    invoke-virtual {p0, v5}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(I)[Landroid/util/Size;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    if-eqz v5, :cond_5

    .line 125
    .line 126
    invoke-static {v5}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 127
    .line 128
    .line 129
    move-result-object v5

    .line 130
    goto :goto_2

    .line 131
    :cond_5
    move-object v5, v2

    .line 132
    :goto_2
    invoke-static {v5, p1}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 133
    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_6
    invoke-static {p1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 137
    .line 138
    .line 139
    move-result-object p0

    .line 140
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    new-array p1, v0, [Landroid/util/Size;

    .line 145
    .line 146
    invoke-interface {p0, p1}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    check-cast p0, [Landroid/util/Size;

    .line 151
    .line 152
    goto/16 :goto_b

    .line 153
    .line 154
    :cond_7
    sget-object p1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 155
    .line 156
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object p0

    .line 160
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 161
    .line 162
    if-nez p0, :cond_8

    .line 163
    .line 164
    new-array p0, v0, [Landroid/util/Size;

    .line 165
    .line 166
    goto/16 :goto_b

    .line 167
    .line 168
    :cond_8
    const-class p1, Landroid/media/ImageReader;

    .line 169
    .line 170
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(Ljava/lang/Class;)[Landroid/util/Size;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    if-eqz p0, :cond_9

    .line 175
    .line 176
    invoke-static {p0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 177
    .line 178
    .line 179
    move-result-object v2

    .line 180
    :cond_9
    invoke-static {v2}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 181
    .line 182
    .line 183
    move-result-object p0

    .line 184
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 185
    .line 186
    .line 187
    move-result-object p0

    .line 188
    new-array p1, v0, [Landroid/util/Size;

    .line 189
    .line 190
    invoke-interface {p0, p1}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    check-cast p0, [Landroid/util/Size;

    .line 195
    .line 196
    goto/16 :goto_b

    .line 197
    .line 198
    :cond_a
    sget-object p1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 199
    .line 200
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 201
    .line 202
    .line 203
    move-result-object p0

    .line 204
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 205
    .line 206
    if-nez p0, :cond_b

    .line 207
    .line 208
    new-array p0, v0, [Landroid/util/Size;

    .line 209
    .line 210
    goto/16 :goto_b

    .line 211
    .line 212
    :cond_b
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 213
    .line 214
    .line 215
    move-result-object p1

    .line 216
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 217
    .line 218
    .line 219
    new-instance v1, Ljava/util/ArrayList;

    .line 220
    .line 221
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 222
    .line 223
    .line 224
    array-length v3, p1

    .line 225
    move v4, v0

    .line 226
    :goto_3
    if-ge v4, v3, :cond_d

    .line 227
    .line 228
    aget v5, p1, v4

    .line 229
    .line 230
    sget-object v6, Lc03;->a:[Ljava/lang/Integer;

    .line 231
    .line 232
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 233
    .line 234
    .line 235
    move-result-object v7

    .line 236
    invoke-static {v6, v7}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 237
    .line 238
    .line 239
    move-result v6

    .line 240
    if-eqz v6, :cond_c

    .line 241
    .line 242
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 243
    .line 244
    .line 245
    move-result-object v5

    .line 246
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 247
    .line 248
    .line 249
    :cond_c
    add-int/lit8 v4, v4, 0x1

    .line 250
    .line 251
    goto :goto_3

    .line 252
    :cond_d
    new-instance p1, Ljava/util/ArrayList;

    .line 253
    .line 254
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 255
    .line 256
    .line 257
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 258
    .line 259
    .line 260
    move-result v3

    .line 261
    move v4, v0

    .line 262
    :goto_4
    if-ge v4, v3, :cond_f

    .line 263
    .line 264
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 265
    .line 266
    .line 267
    move-result-object v5

    .line 268
    add-int/lit8 v4, v4, 0x1

    .line 269
    .line 270
    check-cast v5, Ljava/lang/Number;

    .line 271
    .line 272
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 273
    .line 274
    .line 275
    move-result v5

    .line 276
    invoke-virtual {p0, v5}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(I)[Landroid/util/Size;

    .line 277
    .line 278
    .line 279
    move-result-object v5

    .line 280
    if-eqz v5, :cond_e

    .line 281
    .line 282
    invoke-static {v5}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 283
    .line 284
    .line 285
    move-result-object v5

    .line 286
    goto :goto_5

    .line 287
    :cond_e
    move-object v5, v2

    .line 288
    :goto_5
    invoke-static {v5, p1}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 289
    .line 290
    .line 291
    goto :goto_4

    .line 292
    :cond_f
    invoke-static {p1}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 293
    .line 294
    .line 295
    move-result-object p0

    .line 296
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 297
    .line 298
    .line 299
    move-result-object p0

    .line 300
    new-array p1, v0, [Landroid/util/Size;

    .line 301
    .line 302
    invoke-interface {p0, p1}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 303
    .line 304
    .line 305
    move-result-object p0

    .line 306
    check-cast p0, [Landroid/util/Size;

    .line 307
    .line 308
    goto/16 :goto_b

    .line 309
    .line 310
    :cond_10
    sget-object p1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 311
    .line 312
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object p0

    .line 316
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 317
    .line 318
    if-nez p0, :cond_11

    .line 319
    .line 320
    new-array p0, v0, [Landroid/util/Size;

    .line 321
    .line 322
    goto/16 :goto_b

    .line 323
    .line 324
    :cond_11
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 325
    .line 326
    .line 327
    move-result-object p1

    .line 328
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 329
    .line 330
    .line 331
    new-instance v1, Ljava/util/ArrayList;

    .line 332
    .line 333
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 334
    .line 335
    .line 336
    array-length v3, p1

    .line 337
    move v4, v0

    .line 338
    :goto_6
    if-ge v4, v3, :cond_13

    .line 339
    .line 340
    aget v5, p1, v4

    .line 341
    .line 342
    sget-object v6, Lc03;->d:[Ljava/lang/Integer;

    .line 343
    .line 344
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 345
    .line 346
    .line 347
    move-result-object v7

    .line 348
    invoke-static {v6, v7}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 349
    .line 350
    .line 351
    move-result v6

    .line 352
    if-eqz v6, :cond_12

    .line 353
    .line 354
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 355
    .line 356
    .line 357
    move-result-object v5

    .line 358
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 359
    .line 360
    .line 361
    :cond_12
    add-int/lit8 v4, v4, 0x1

    .line 362
    .line 363
    goto :goto_6

    .line 364
    :cond_13
    new-instance p1, Ljava/util/ArrayList;

    .line 365
    .line 366
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 367
    .line 368
    .line 369
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 370
    .line 371
    .line 372
    move-result v3

    .line 373
    move v4, v0

    .line 374
    :goto_7
    if-ge v4, v3, :cond_15

    .line 375
    .line 376
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 377
    .line 378
    .line 379
    move-result-object v5

    .line 380
    add-int/lit8 v4, v4, 0x1

    .line 381
    .line 382
    check-cast v5, Ljava/lang/Number;

    .line 383
    .line 384
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 385
    .line 386
    .line 387
    move-result v5

    .line 388
    invoke-virtual {p0, v5}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(I)[Landroid/util/Size;

    .line 389
    .line 390
    .line 391
    move-result-object v5

    .line 392
    if-eqz v5, :cond_14

    .line 393
    .line 394
    invoke-static {v5}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 395
    .line 396
    .line 397
    move-result-object v5

    .line 398
    goto :goto_8

    .line 399
    :cond_14
    move-object v5, v2

    .line 400
    :goto_8
    invoke-static {v5, p1}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 401
    .line 402
    .line 403
    goto :goto_7

    .line 404
    :cond_15
    new-instance v3, Ljava/util/ArrayList;

    .line 405
    .line 406
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 407
    .line 408
    .line 409
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 410
    .line 411
    .line 412
    move-result v4

    .line 413
    move v5, v0

    .line 414
    :goto_9
    if-ge v5, v4, :cond_17

    .line 415
    .line 416
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 417
    .line 418
    .line 419
    move-result-object v6

    .line 420
    add-int/lit8 v5, v5, 0x1

    .line 421
    .line 422
    check-cast v6, Ljava/lang/Number;

    .line 423
    .line 424
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 425
    .line 426
    .line 427
    move-result v6

    .line 428
    invoke-virtual {p0, v6}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getHighResolutionOutputSizes(I)[Landroid/util/Size;

    .line 429
    .line 430
    .line 431
    move-result-object v6

    .line 432
    if-eqz v6, :cond_16

    .line 433
    .line 434
    invoke-static {v6}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 435
    .line 436
    .line 437
    move-result-object v6

    .line 438
    goto :goto_a

    .line 439
    :cond_16
    move-object v6, v2

    .line 440
    :goto_a
    invoke-static {v6, v3}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 441
    .line 442
    .line 443
    goto :goto_9

    .line 444
    :cond_17
    invoke-static {p1, v3}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 445
    .line 446
    .line 447
    move-result-object p0

    .line 448
    invoke-static {p0}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 449
    .line 450
    .line 451
    move-result-object p0

    .line 452
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 453
    .line 454
    .line 455
    move-result-object p0

    .line 456
    new-array p1, v0, [Landroid/util/Size;

    .line 457
    .line 458
    invoke-interface {p0, p1}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    move-result-object p0

    .line 462
    check-cast p0, [Landroid/util/Size;

    .line 463
    .line 464
    :goto_b
    array-length p1, p0

    .line 465
    new-array v1, p1, [Lcom/margelo/nitro/camera/Size;

    .line 466
    .line 467
    :goto_c
    if-ge v0, p1, :cond_18

    .line 468
    .line 469
    aget-object v2, p0, v0

    .line 470
    .line 471
    invoke-static {v2}, Lnx3;->d(Landroid/util/Size;)Lcom/margelo/nitro/camera/Size;

    .line 472
    .line 473
    .line 474
    move-result-object v2

    .line 475
    aput-object v2, v1, v0

    .line 476
    .line 477
    add-int/lit8 v0, v0, 0x1

    .line 478
    .line 479
    goto :goto_c

    .line 480
    :cond_18
    return-object v1
.end method

.method public final getSupportedVideoDynamicRanges()[Lcom/margelo/nitro/camera/DynamicRange;
    .locals 7

    .line 1
    iget-object p0, p0, Lw51;->a0:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lc53;

    .line 8
    .line 9
    invoke-interface {p0}, Lc53;->d()Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/Set;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    new-array v1, v0, [Lcom/margelo/nitro/camera/DynamicRange;

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    :goto_0
    if-ge v2, v0, :cond_7

    .line 24
    .line 25
    invoke-static {v2, p0}, Lp20;->w(ILjava/util/Set;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    check-cast v3, Lzi0;

    .line 30
    .line 31
    sget-object v4, Lcom/margelo/nitro/camera/DynamicRange;->Companion:Lcom/margelo/nitro/camera/DynamicRange$Companion;

    .line 32
    .line 33
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    iget v4, v3, Lzi0;->b:I

    .line 40
    .line 41
    const/16 v5, 0x8

    .line 42
    .line 43
    if-eq v4, v5, :cond_1

    .line 44
    .line 45
    const/16 v5, 0xa

    .line 46
    .line 47
    if-eq v4, v5, :cond_0

    .line 48
    .line 49
    sget-object v4, Lcom/margelo/nitro/camera/DynamicRangeBitDepth;->UNKNOWN:Lcom/margelo/nitro/camera/DynamicRangeBitDepth;

    .line 50
    .line 51
    goto :goto_1

    .line 52
    :cond_0
    sget-object v4, Lcom/margelo/nitro/camera/DynamicRangeBitDepth;->HDR_10_BIT:Lcom/margelo/nitro/camera/DynamicRangeBitDepth;

    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_1
    sget-object v4, Lcom/margelo/nitro/camera/DynamicRangeBitDepth;->SDR_8_BIT:Lcom/margelo/nitro/camera/DynamicRangeBitDepth;

    .line 56
    .line 57
    :goto_1
    iget v3, v3, Lzi0;->a:I

    .line 58
    .line 59
    const/4 v5, 0x1

    .line 60
    if-eq v3, v5, :cond_6

    .line 61
    .line 62
    const/4 v5, 0x3

    .line 63
    if-eq v3, v5, :cond_5

    .line 64
    .line 65
    const/4 v5, 0x4

    .line 66
    if-eq v3, v5, :cond_4

    .line 67
    .line 68
    const/4 v5, 0x5

    .line 69
    if-eq v3, v5, :cond_3

    .line 70
    .line 71
    const/4 v5, 0x6

    .line 72
    if-eq v3, v5, :cond_2

    .line 73
    .line 74
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->UNKNOWN:Lcom/margelo/nitro/camera/ColorSpace;

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_2
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->DOLBY_VISION:Lcom/margelo/nitro/camera/ColorSpace;

    .line 78
    .line 79
    goto :goto_2

    .line 80
    :cond_3
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->HLG_BT2020:Lcom/margelo/nitro/camera/ColorSpace;

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_4
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->HLG_BT2020:Lcom/margelo/nitro/camera/ColorSpace;

    .line 84
    .line 85
    goto :goto_2

    .line 86
    :cond_5
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->HLG_BT2020:Lcom/margelo/nitro/camera/ColorSpace;

    .line 87
    .line 88
    goto :goto_2

    .line 89
    :cond_6
    sget-object v3, Lcom/margelo/nitro/camera/ColorSpace;->SRGB:Lcom/margelo/nitro/camera/ColorSpace;

    .line 90
    .line 91
    :goto_2
    sget-object v5, Lcom/margelo/nitro/camera/ColorRange;->FULL:Lcom/margelo/nitro/camera/ColorRange;

    .line 92
    .line 93
    new-instance v6, Lcom/margelo/nitro/camera/DynamicRange;

    .line 94
    .line 95
    invoke-direct {v6, v4, v3, v5}, Lcom/margelo/nitro/camera/DynamicRange;-><init>(Lcom/margelo/nitro/camera/DynamicRangeBitDepth;Lcom/margelo/nitro/camera/ColorSpace;Lcom/margelo/nitro/camera/ColorRange;)V

    .line 96
    .line 97
    .line 98
    aput-object v6, v1, v2

    .line 99
    .line 100
    add-int/lit8 v2, v2, 0x1

    .line 101
    .line 102
    goto :goto_0

    .line 103
    :cond_7
    return-object v1
.end method

.method public final getSupportsDistortionCorrection()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lw51;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 2
    .line 3
    if-eqz p0, :cond_1

    .line 4
    .line 5
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 6
    .line 7
    const/16 v1, 0x1c

    .line 8
    .line 9
    if-lt v0, v1, :cond_1

    .line 10
    .line 11
    invoke-static {}, Ljk;->i()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {p0, v0}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, [I

    .line 20
    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    const/4 v0, 0x1

    .line 24
    invoke-static {p0, v0}, Lbb;->e([II)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_0

    .line 29
    .line 30
    const/4 v1, 0x2

    .line 31
    invoke-static {p0, v1}, Lbb;->e([II)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    :cond_0
    return v0

    .line 38
    :cond_1
    const/4 p0, 0x0

    .line 39
    return p0
.end method

.method public final getSupportsExposureBias()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->O()Lqn0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    iget-boolean p0, p0, Lqn0;->a:Z

    .line 8
    .line 9
    return p0
.end method

.method public final getSupportsExposureLocking()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsExposureMetering()Z
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lwa0;->a(I)Leu0;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 7
    .line 8
    invoke-interface {p0, v0}, Lzs;->y(Leu0;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final getSupportsFocusLocking()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsFocusMetering()Z
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-static {v0}, Lwa0;->a(I)Leu0;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 7
    .line 8
    invoke-interface {p0, v0}, Lzs;->y(Leu0;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final getSupportsLowLightBoost()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->L()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getSupportsPhotoHDR()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lw51;->Z:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ltb1;

    .line 8
    .line 9
    invoke-virtual {p0}, Ltb1;->a()Ljava/util/HashSet;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    const/4 v0, 0x1

    .line 14
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-interface {p0, v0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0
.end method

.method public final getSupportsPreviewImage()Z
    .locals 1

    .line 1
    sget-object v0, Lac1;->G:Lsb1;

    .line 2
    .line 3
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 4
    .line 5
    instance-of v0, p0, Ldt;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    check-cast p0, Ldt;

    .line 10
    .line 11
    invoke-interface {p0}, Ldt;->I()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return p0
.end method

.method public final getSupportsSmoothAutoFocus()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsSpeedQualityPrioritization()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->e0()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getSupportsTorchStrength()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->q()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getSupportsWhiteBalanceLocking()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsWhiteBalanceMetering()Z
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-static {v0}, Lwa0;->a(I)Leu0;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 7
    .line 8
    invoke-interface {p0, v0}, Lzs;->y(Leu0;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public final getType()Lcom/margelo/nitro/camera/DeviceType;
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-static {p0}, Llx3;->b(Lzs;)Lcom/margelo/nitro/camera/DeviceType;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getZoomLensSwitchFactors()[D
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x0

    .line 7
    new-array p0, p0, [D

    .line 8
    .line 9
    return-object p0
.end method

.method public final isContinuityCamera()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final isSessionConfigSupported(Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lm61;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    check-cast p1, Lm61;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 p1, 0x0

    .line 12
    :goto_0
    if-eqz p1, :cond_1

    .line 13
    .line 14
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 15
    .line 16
    iget-object p1, p1, Lm61;->W:Lmk2;

    .line 17
    .line 18
    invoke-interface {p0, p1}, Lzs;->g(Lmk2;)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0

    .line 23
    :cond_1
    const-string p0, "`config` is not of type `NativeCameraSessionConfig`!"

    .line 24
    .line 25
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return p0
.end method

.method public final isVirtualDevice()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lw51;->W:Lzs;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->t()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final supportsFPS(D)Z
    .locals 8

    .line 1
    invoke-virtual {p0}, Lw51;->getSupportedFPSRanges()[Lcom/margelo/nitro/camera/Range;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    array-length v0, p0

    .line 6
    const/4 v1, 0x0

    .line 7
    move v2, v1

    .line 8
    :goto_0
    if-ge v2, v0, :cond_1

    .line 9
    .line 10
    aget-object v3, p0, v2

    .line 11
    .line 12
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Range;->getMin()D

    .line 16
    .line 17
    .line 18
    move-result-wide v4

    .line 19
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Range;->getMax()D

    .line 20
    .line 21
    .line 22
    move-result-wide v6

    .line 23
    cmpg-double v3, p1, v6

    .line 24
    .line 25
    if-gtz v3, :cond_0

    .line 26
    .line 27
    cmpg-double v3, v4, p1

    .line 28
    .line 29
    if-gtz v3, :cond_0

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    return v1
.end method

.method public final supportsOutput(Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of p0, p1, Lvu1;

    .line 5
    .line 6
    return p0
.end method

.method public final supportsPreviewStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lv51;->b:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    throw p0

    .line 20
    :pswitch_0
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :pswitch_1
    iget-object p0, p0, Lw51;->Y:Lxt2;

    .line 23
    .line 24
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    check-cast p0, Lt42;

    .line 29
    .line 30
    iget-boolean p0, p0, Lt42;->a:Z

    .line 31
    .line 32
    return p0

    .line 33
    :pswitch_2
    const/4 p0, 0x1

    .line 34
    return p0

    .line 35
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final supportsVideoStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lv51;->b:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    throw p0

    .line 20
    :pswitch_0
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :pswitch_1
    iget-object p0, p0, Lw51;->a0:Lxt2;

    .line 23
    .line 24
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    check-cast p0, Lc53;

    .line 29
    .line 30
    invoke-interface {p0}, Lc53;->a()Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    return p0

    .line 35
    :pswitch_2
    const/4 p0, 0x1

    .line 36
    return p0

    .line 37
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method
