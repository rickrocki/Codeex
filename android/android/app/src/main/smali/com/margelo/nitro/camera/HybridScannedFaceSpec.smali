.class public abstract Lcom/margelo/nitro/camera/HybridScannedFaceSpec;
.super Lcom/margelo/nitro/camera/HybridScannedObjectSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lh91;

.field protected static final TAG:Ljava/lang/String; = "HybridScannedFaceSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lh91;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/HybridScannedFaceSpec;->Companion:Lh91;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridScannedObjectSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public createCxxPart()Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/HybridScannedFaceSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/camera/HybridScannedObjectSpec$CxxPart;
    .locals 0

    .line 8
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridScannedFaceSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/HybridScannedFaceSpec;->createCxxPart()Lcom/margelo/nitro/camera/HybridScannedFaceSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract getFaceID()D
.end method

.method public abstract getHasRollAngle()Z
.end method

.method public abstract getHasYawAngle()Z
.end method

.method public abstract getRollAngle()D
.end method

.method public abstract getYawAngle()D
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject ScannedFace]"

    .line 2
    .line 3
    return-object p0
.end method
