.class public abstract Lcom/margelo/nitro/camera/HybridCameraFactorySpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraFactorySpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lb61;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraFactorySpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lb61;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraFactorySpec;->Companion:Lb61;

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
.method public abstract createCameraSession(Z)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(Z)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraSessionSpec;",
            ">;"
        }
    .end annotation
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraFactorySpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraFactorySpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraFactorySpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraFactorySpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraFactorySpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraFactorySpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract createDepthFrameOutput(Lcom/margelo/nitro/camera/DepthFrameOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraDepthFrameOutputSpec;
.end method

.method public abstract createDeviceFactory()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraDeviceFactorySpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract createFrameOutput(Lcom/margelo/nitro/camera/FrameOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;
.end method

.method public abstract createFrameRenderer()Lcom/margelo/nitro/camera/HybridFrameRendererSpec;
.end method

.method public abstract createNormalizedMeteringPoint(DDLjava/lang/Double;)Lcom/margelo/nitro/camera/HybridMeteringPointSpec;
.end method

.method public abstract createObjectOutput(Lcom/margelo/nitro/camera/ObjectOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraObjectOutputSpec;
.end method

.method public abstract createOrientationManager(Lcom/margelo/nitro/camera/OrientationSource;)Lcom/margelo/nitro/camera/HybridOrientationManagerSpec;
.end method

.method public abstract createOutputSynchronizer([Lcom/margelo/nitro/camera/HybridCameraOutputSpec;)Lcom/margelo/nitro/camera/HybridCameraOutputSynchronizerSpec;
.end method

.method public abstract createPhotoOutput(Lcom/margelo/nitro/camera/PhotoOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraPhotoOutputSpec;
.end method

.method public abstract createPreviewOutput()Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;
.end method

.method public abstract createTapToFocusGestureController()Lcom/margelo/nitro/camera/HybridTapToFocusGestureControllerSpec;
.end method

.method public abstract createVideoOutput(Lcom/margelo/nitro/camera/VideoOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraVideoOutputSpec;
.end method

.method public abstract createZoomGestureController()Lcom/margelo/nitro/camera/HybridZoomGestureControllerSpec;
.end method

.method public abstract getCameraPermissionStatus()Lcom/margelo/nitro/camera/PermissionStatus;
.end method

.method public abstract getMicrophonePermissionStatus()Lcom/margelo/nitro/camera/PermissionStatus;
.end method

.method public abstract getSupportsMultiCamSessions()Z
.end method

.method public abstract requestCameraPermission()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end method

.method public abstract requestMicrophonePermission()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end method

.method public abstract resolveConstraints(Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;[Lcom/margelo/nitro/camera/CameraOutputConfiguration;[Lcom/margelo/nitro/camera/Constraint;Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;",
            "[",
            "Lcom/margelo/nitro/camera/CameraOutputConfiguration;",
            "[",
            "Lcom/margelo/nitro/camera/Constraint;",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraFactory]"

    .line 2
    .line 3
    return-object p0
.end method
