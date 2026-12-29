.class public abstract Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraDeviceSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Ly51;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraDeviceSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ly51;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;->Companion:Ly51;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/core/HybridObject;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getCompanionDeskViewCamera()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getFocalLength()Ljava/lang/Double;
.end method

.method public abstract getHasFlash()Z
.end method

.method public abstract getHasTorch()Z
.end method

.method public abstract getId()Ljava/lang/String;
.end method

.method public abstract getLensAperture()D
.end method

.method public abstract getLocalizedName()Ljava/lang/String;
.end method

.method public abstract getManufacturer()Ljava/lang/String;
.end method

.method public abstract getMaxExposureBias()D
.end method

.method public abstract getMaxTorchStrength()D
.end method

.method public abstract getMaxWhiteBalanceGain()D
.end method

.method public abstract getMaxZoom()D
.end method

.method public abstract getMediaTypes()[Lcom/margelo/nitro/camera/MediaType;
.end method

.method public abstract getMinExposureBias()D
.end method

.method public abstract getMinTorchStrength()D
.end method

.method public abstract getMinZoom()D
.end method

.method public abstract getModelID()Ljava/lang/String;
.end method

.method public abstract getPhysicalDevices()[Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getPosition()Lcom/margelo/nitro/camera/CameraPosition;
.end method

.method public abstract getSupportedFPSRanges()[Lcom/margelo/nitro/camera/Range;
.end method

.method public abstract getSupportedPixelFormats()[Lcom/margelo/nitro/camera/PixelFormat;
.end method

.method public abstract getSupportedResolutions(Lcom/margelo/nitro/camera/OutputStreamType;)[Lcom/margelo/nitro/camera/Size;
.end method

.method public abstract getSupportedVideoDynamicRanges()[Lcom/margelo/nitro/camera/DynamicRange;
.end method

.method public abstract getSupportsDistortionCorrection()Z
.end method

.method public abstract getSupportsExposureBias()Z
.end method

.method public abstract getSupportsExposureLocking()Z
.end method

.method public abstract getSupportsExposureMetering()Z
.end method

.method public abstract getSupportsFocusLocking()Z
.end method

.method public abstract getSupportsFocusMetering()Z
.end method

.method public abstract getSupportsLowLightBoost()Z
.end method

.method public abstract getSupportsPhotoHDR()Z
.end method

.method public abstract getSupportsPreviewImage()Z
.end method

.method public abstract getSupportsSmoothAutoFocus()Z
.end method

.method public abstract getSupportsSpeedQualityPrioritization()Z
.end method

.method public abstract getSupportsTorchStrength()Z
.end method

.method public abstract getSupportsWhiteBalanceLocking()Z
.end method

.method public abstract getSupportsWhiteBalanceMetering()Z
.end method

.method public abstract getType()Lcom/margelo/nitro/camera/DeviceType;
.end method

.method public abstract getZoomLensSwitchFactors()[D
.end method

.method public abstract isContinuityCamera()Z
.end method

.method public abstract isSessionConfigSupported(Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;)Z
.end method

.method public abstract isVirtualDevice()Z
.end method

.method public abstract supportsFPS(D)Z
.end method

.method public abstract supportsOutput(Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Z
.end method

.method public abstract supportsPreviewStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
.end method

.method public abstract supportsVideoStabilizationMode(Lcom/margelo/nitro/camera/TargetStabilizationMode;)Z
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraDevice]"

    .line 2
    .line 3
    return-object p0
.end method
