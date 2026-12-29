.class public final Lx81;
.super Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsu1;


# instance fields
.field public final W:Lzs;

.field public final X:Landroid/hardware/camera2/CameraCharacteristics;

.field public final Y:[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

.field public final Z:[Lcom/margelo/nitro/camera/PixelFormat;

.field public final a0:[Lcom/margelo/nitro/camera/DynamicRange;

.field public final b0:[Lcom/margelo/nitro/camera/Range;

.field public final c0:[D

.field public final d0:[Lcom/margelo/nitro/camera/MediaType;


# direct methods
.method public constructor <init>(Lzs;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lx81;->W:Lzs;

    .line 5
    .line 6
    invoke-static {p1}, Lyj2;->a(Lzs;)Landroid/hardware/camera2/CameraCharacteristics;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iput-object p1, p0, Lx81;->X:Landroid/hardware/camera2/CameraCharacteristics;

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    new-array v0, p1, [Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 14
    .line 15
    iput-object v0, p0, Lx81;->Y:[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 16
    .line 17
    new-array v0, p1, [Lcom/margelo/nitro/camera/PixelFormat;

    .line 18
    .line 19
    iput-object v0, p0, Lx81;->Z:[Lcom/margelo/nitro/camera/PixelFormat;

    .line 20
    .line 21
    new-array v0, p1, [Lcom/margelo/nitro/camera/DynamicRange;

    .line 22
    .line 23
    iput-object v0, p0, Lx81;->a0:[Lcom/margelo/nitro/camera/DynamicRange;

    .line 24
    .line 25
    new-array v0, p1, [Lcom/margelo/nitro/camera/Range;

    .line 26
    .line 27
    iput-object v0, p0, Lx81;->b0:[Lcom/margelo/nitro/camera/Range;

    .line 28
    .line 29
    new-array v0, p1, [D

    .line 30
    .line 31
    iput-object v0, p0, Lx81;->c0:[D

    .line 32
    .line 33
    new-array p1, p1, [Lcom/margelo/nitro/camera/MediaType;

    .line 34
    .line 35
    iput-object p1, p0, Lx81;->d0:[Lcom/margelo/nitro/camera/MediaType;

    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public final a()Lzs;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->W:Lzs;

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
    iget-object p0, p0, Lx81;->X:Landroid/hardware/camera2/CameraCharacteristics;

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
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getHasTorch()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->W:Lzs;

    .line 2
    .line 3
    invoke-static {p0}, Lyj2;->b(Lzs;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    const-string p0, ""

    .line 10
    .line 11
    :cond_0
    return-object p0
.end method

.method public final getLensAperture()D
    .locals 2

    .line 1
    iget-object p0, p0, Lx81;->X:Landroid/hardware/camera2/CameraCharacteristics;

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
    iget-object p0, p0, Lx81;->W:Lzs;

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
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxTorchStrength()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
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
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMediaTypes()[Lcom/margelo/nitro/camera/MediaType;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->d0:[Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMinExposureBias()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMinTorchStrength()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMinZoom()D
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getModelID()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lx81;->W:Lzs;

    .line 2
    .line 3
    invoke-static {v0}, Lmx3;->b(Lzs;)Lcom/margelo/nitro/camera/CameraPosition;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0}, Lx81;->getId()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance v1, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v2, "physical:"

    .line 14
    .line 15
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ":"

    .line 22
    .line 23
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public final getPhysicalDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->Y:[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPosition()Lcom/margelo/nitro/camera/CameraPosition;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->W:Lzs;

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
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->b0:[Lcom/margelo/nitro/camera/Range;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSupportedPixelFormats()[Lcom/margelo/nitro/camera/PixelFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->Z:[Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSupportedResolutions(Lcom/margelo/nitro/camera/OutputStreamType;)[Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    new-array p0, p0, [Lcom/margelo/nitro/camera/Size;

    .line 6
    .line 7
    return-object p0
.end method

.method public final getSupportedVideoDynamicRanges()[Lcom/margelo/nitro/camera/DynamicRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->a0:[Lcom/margelo/nitro/camera/DynamicRange;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSupportsDistortionCorrection()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsExposureBias()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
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
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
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
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsLowLightBoost()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsPhotoHDR()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsPreviewImage()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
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
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsTorchStrength()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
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
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getType()Lcom/margelo/nitro/camera/DeviceType;
    .locals 0

    .line 1
    iget-object p0, p0, Lx81;->W:Lzs;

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
    iget-object p0, p0, Lx81;->c0:[D

    .line 2
    .line 3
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
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return p0
.end method

.method public final isVirtualDevice()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final supportsFPS(D)Z
    .locals 8

    .line 1
    iget-object p0, p0, Lx81;->b0:[Lcom/margelo/nitro/camera/Range;

    .line 2
    .line 3
    array-length v0, p0

    .line 4
    const/4 v1, 0x0

    .line 5
    move v2, v1

    .line 6
    :goto_0
    if-ge v2, v0, :cond_1

    .line 7
    .line 8
    aget-object v3, p0, v2

    .line 9
    .line 10
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Range;->getMin()D

    .line 14
    .line 15
    .line 16
    move-result-wide v4

    .line 17
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/Range;->getMax()D

    .line 18
    .line 19
    .line 20
    move-result-wide v6

    .line 21
    cmpg-double v3, p1, v6

    .line 22
    .line 23
    if-gtz v3, :cond_0

    .line 24
    .line 25
    cmpg-double v3, v4, p1

    .line 26
    .line 27
    if-gtz v3, :cond_0

    .line 28
    .line 29
    const/4 p0, 0x1

    .line 30
    return p0

    .line 31
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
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
    const/4 p0, 0x0

    .line 5
    return p0
.end method

.method public final supportsPreviewStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return p0
.end method

.method public final supportsVideoStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return p0
.end method
