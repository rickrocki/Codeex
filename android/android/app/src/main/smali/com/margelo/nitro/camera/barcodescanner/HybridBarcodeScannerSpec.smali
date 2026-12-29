.class public abstract Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Li51;

.field protected static final TAG:Ljava/lang/String; = "HybridBarcodeScannerSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Li51;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;->Companion:Li51;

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
.method public createCxxPart()Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;->createCxxPart()Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public abstract scanCodes(Lcom/margelo/nitro/camera/HybridFrameSpec;)[Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;
.end method

.method public abstract scanCodesAsync(Lcom/margelo/nitro/camera/HybridFrameSpec;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/camera/HybridFrameSpec;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "[",
            "Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract scanCodesInImageAsync(Lcom/margelo/nitro/image/HybridImageSpec;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "[",
            "Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject BarcodeScanner]"

    .line 2
    .line 3
    return-object p0
.end method
