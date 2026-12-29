.class public final Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactory;
.super Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerFactorySpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public createBarcodeScanner(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;)Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeScannerSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Le51;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Le51;-><init>(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public createBarcodeScannerOutput(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;)Lcom/margelo/nitro/camera/HybridCameraOutputSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lh51;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lh51;-><init>(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method
