.class public abstract Lcom/margelo/nitro/camera/HybridPhotoSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridPhotoSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lw81;

.field protected static final TAG:Ljava/lang/String; = "HybridPhotoSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lw81;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridPhotoSpec;->Companion:Lw81;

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
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridPhotoSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridPhotoSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridPhotoSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridPhotoSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridPhotoSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridPhotoSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getCalibrationData()Lcom/margelo/nitro/camera/HybridCameraCalibrationDataSpec;
.end method

.method public abstract getContainerFormat()Lcom/margelo/nitro/camera/PhotoContainerFormat;
.end method

.method public abstract getDepth()Lcom/margelo/nitro/camera/HybridDepthSpec;
.end method

.method public abstract getFileData()Lcom/margelo/nitro/core/ArrayBuffer;
.end method

.method public abstract getFileDataAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/core/ArrayBuffer;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getHasPixelBuffer()Z
.end method

.method public abstract getHeight()D
.end method

.method public abstract getOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
.end method

.method public abstract getPixelBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
.end method

.method public abstract getTimestamp()D
.end method

.method public abstract getWidth()D
.end method

.method public abstract isMirrored()Z
.end method

.method public abstract isRawPhoto()Z
.end method

.method public abstract saveToFileAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract saveToTemporaryFileAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end method

.method public abstract toImage()Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract toImageAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject Photo]"

    .line 2
    .line 3
    return-object p0
.end method
