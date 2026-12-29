.class public abstract Lcom/margelo/nitro/camera/HybridFrameSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridFrameSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Li71;

.field protected static final TAG:Ljava/lang/String; = "HybridFrameSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Li71;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridFrameSpec;->Companion:Li71;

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
.method public abstract convertCameraPointToFramePoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public abstract convertFramePointToCameraPoint(Lcom/margelo/nitro/camera/Point;)Lcom/margelo/nitro/camera/Point;
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/HybridFrameSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridFrameSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridFrameSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridFrameSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridFrameSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridFrameSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getBytesPerRow()D
.end method

.method public abstract getCameraIntrinsicMatrix()[D
.end method

.method public abstract getHasNativeBuffer()Z
.end method

.method public abstract getHasPixelBuffer()Z
.end method

.method public abstract getHeight()D
.end method

.method public abstract getNativeBuffer()Lcom/margelo/nitro/camera/NativeBuffer;
.end method

.method public abstract getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
.end method

.method public abstract getPixelBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
.end method

.method public abstract getPixelFormat()Lcom/margelo/nitro/camera/PixelFormat;
.end method

.method public abstract getPlanes()[Lcom/margelo/nitro/camera/HybridFramePlaneSpec;
.end method

.method public abstract getTimestamp()D
.end method

.method public abstract getWidth()D
.end method

.method public abstract isMirrored()Z
.end method

.method public abstract isPlanar()Z
.end method

.method public abstract isValid()Z
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject Frame]"

    .line 2
    .line 3
    return-object p0
.end method
