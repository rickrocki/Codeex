.class public abstract Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lf51;

.field protected static final TAG:Ljava/lang/String; = "HybridBarcodeScannerFactorySpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lf51;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;->Companion:Lf51;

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
.method public abstract createBarcodeScanner(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;)Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;
.end method

.method public abstract createBarcodeScannerOutput(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
.end method

.method public createCxxPart()Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec$CxxPart;-><init>(Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;->createCxxPart()Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject BarcodeScannerFactory]"

    .line 2
    .line 3
    return-object p0
.end method
