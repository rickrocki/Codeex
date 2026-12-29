.class public abstract Lcom/margelo/nitro/camera/HybridCameraControllerSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraControllerSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Ls51;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraControllerSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ls51;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraControllerSpec;->Companion:Ls51;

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

.method private final addSubjectAreaChangedListener_cxx(Lcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/HybridCameraControllerSpec;->addSubjectAreaChangedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public abstract addSubjectAreaChangedListener(Lsy0;)Lcom/margelo/nitro/camera/ListenerSubscription;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")",
            "Lcom/margelo/nitro/camera/ListenerSubscription;"
        }
    .end annotation
.end method

.method public abstract cancelZoomAnimation()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract configure(Lcom/margelo/nitro/camera/CameraControllerConfiguration;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/CameraControllerConfiguration;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract convertWhiteBalanceTemperatureAndTintValues(Lcom/margelo/nitro/camera/WhiteBalanceTemperatureAndTint;)Lcom/margelo/nitro/camera/WhiteBalanceGains;
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraControllerSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraControllerSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraControllerSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraControllerSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraControllerSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraControllerSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract enableTorchWithStrength(D)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract focusTo(Lcom/margelo/nitro/camera/HybridMeteringPointSpec;Lcom/margelo/nitro/camera/FocusOptions;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/HybridMeteringPointSpec;",
            "Lcom/margelo/nitro/camera/FocusOptions;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getDevice()Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;
.end method

.method public abstract getDisplayableZoomFactor()D
.end method

.method public abstract getExposureBias()D
.end method

.method public abstract getExposureDuration()D
.end method

.method public abstract getExposureMode()Lcom/margelo/nitro/camera/ExposureMode;
.end method

.method public abstract getFocusMode()Lcom/margelo/nitro/camera/FocusMode;
.end method

.method public abstract getIso()D
.end method

.method public abstract getLensPosition()D
.end method

.method public abstract getMaxExposureDuration()D
.end method

.method public abstract getMaxISO()D
.end method

.method public abstract getMaxZoom()D
.end method

.method public abstract getMinExposureDuration()D
.end method

.method public abstract getMinISO()D
.end method

.method public abstract getMinZoom()D
.end method

.method public abstract getTorchMode()Lcom/margelo/nitro/camera/TorchMode;
.end method

.method public abstract getTorchStrength()D
.end method

.method public abstract getWhiteBalanceGains()Lcom/margelo/nitro/camera/WhiteBalanceGains;
.end method

.method public abstract getWhiteBalanceMode()Lcom/margelo/nitro/camera/WhiteBalanceMode;
.end method

.method public abstract getZoom()D
.end method

.method public abstract isConnected()Z
.end method

.method public abstract isDistortionCorrectionEnabled()Z
.end method

.method public abstract isLowLightBoostEnabled()Z
.end method

.method public abstract isSmoothAutoFocusEnabled()Z
.end method

.method public abstract isSuspended()Z
.end method

.method public abstract isUsedByAnotherApp()Z
.end method

.method public abstract lockCurrentExposure()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract lockCurrentFocus()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract lockCurrentWhiteBalance()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract resetFocus()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setExposureBias(D)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setExposureLocked(DD)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setFocusLocked(D)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setTorchMode(Lcom/margelo/nitro/camera/TorchMode;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/TorchMode;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setWhiteBalanceLocked(Lcom/margelo/nitro/camera/WhiteBalanceGains;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/WhiteBalanceGains;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract setZoom(D)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract startZoomAnimation(DD)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraController]"

    .line 2
    .line 3
    return-object p0
.end method
