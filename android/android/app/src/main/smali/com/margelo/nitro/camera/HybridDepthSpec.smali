.class public abstract Lcom/margelo/nitro/camera/HybridDepthSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridDepthSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lu61;

.field protected static final TAG:Ljava/lang/String; = "HybridDepthSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lu61;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridDepthSpec;->Companion:Lu61;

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
.method public abstract convert(Lcom/margelo/nitro/camera/DepthPixelFormat;)Lcom/margelo/nitro/camera/HybridDepthSpec;
.end method

.method public abstract convertAsync(Lcom/margelo/nitro/camera/DepthPixelFormat;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/DepthPixelFormat;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridDepthSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract convertCameraPointToDepthPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public abstract convertDepthPointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridDepthSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridDepthSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridDepthSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridDepthSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridDepthSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridDepthSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getAvailableDepthPixelFormats()[Lcom/margelo/nitro/camera/DepthPixelFormat;
.end method

.method public abstract getBytesPerRow()D
.end method

.method public abstract getCameraCalibrationData()Lcom/margelo/nitro/camera/HybridCameraCalibrationDataSpec;
.end method

.method public abstract getDepthData()Lcom/margelo/nitro/core/ArrayBuffer;
.end method

.method public abstract getDepthDataAccuracy()Lcom/margelo/nitro/camera/DepthDataAccuracy;
.end method

.method public abstract getDepthDataQuality()Lcom/margelo/nitro/camera/DepthDataQuality;
.end method

.method public abstract getHeight()D
.end method

.method public abstract getNativeBuffer()Lcom/margelo/nitro/camera/NativeBuffer;
.end method

.method public abstract getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
.end method

.method public abstract getPixelFormat()Lcom/margelo/nitro/camera/DepthPixelFormat;
.end method

.method public abstract getTimestamp()D
.end method

.method public abstract getWidth()D
.end method

.method public abstract isDepthDataFiltered()Z
.end method

.method public abstract isMirrored()Z
.end method

.method public abstract isValid()Z
.end method

.method public abstract rotate(Lcom/margelo/nitro/camera/CameraOrientation;Z)Lcom/margelo/nitro/camera/HybridDepthSpec;
.end method

.method public abstract rotateAsync(Lcom/margelo/nitro/camera/CameraOrientation;Z)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/CameraOrientation;",
            "Z)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridDepthSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract toFrame()Lcom/margelo/nitro/camera/HybridFrameSpec;
.end method

.method public abstract toFrameAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/camera/HybridFrameSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject Depth]"

    .line 2
    .line 3
    return-object p0
.end method
