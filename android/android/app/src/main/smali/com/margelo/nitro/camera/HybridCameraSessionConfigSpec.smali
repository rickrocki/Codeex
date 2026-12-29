.class public abstract Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Ln61;

.field protected static final TAG:Ljava/lang/String; = "HybridCameraSessionConfigSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ln61;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;->Companion:Ln61;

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
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getAutoFocusSystem()Lcom/margelo/nitro/camera/AutoFocusSystem;
.end method

.method public abstract getNativePixelFormat()Lcom/margelo/nitro/camera/PixelFormat;
.end method

.method public abstract getSelectedFPS()Ljava/lang/Double;
.end method

.method public abstract getSelectedPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;
.end method

.method public abstract getSelectedVideoDynamicRange()Lcom/margelo/nitro/camera/TargetDynamicRange;
.end method

.method public abstract getSelectedVideoStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;
.end method

.method public abstract isBinned()Z
.end method

.method public abstract isPhotoHDREnabled()Z
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject CameraSessionConfig]"

    .line 2
    .line 3
    return-object p0
.end method
