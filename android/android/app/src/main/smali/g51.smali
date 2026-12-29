.class public final synthetic Lg51;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkz1;
.implements Lfz1;


# instance fields
.field public final synthetic W:Lh51;


# direct methods
.method public synthetic constructor <init>(Lh51;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lg51;->W:Lh51;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final d(Ljava/lang/Object;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ljava/lang/Iterable;

    .line 5
    .line 6
    new-instance v0, Ljava/util/ArrayList;

    .line 7
    .line 8
    const/16 v1, 0xa

    .line 9
    .line 10
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 15
    .line 16
    .line 17
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    check-cast v1, Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 32
    .line 33
    new-instance v2, Ld51;

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-direct {v2, v1}, Ld51;-><init>(Lcom/google/mlkit/vision/barcode/common/Barcode;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    const/4 p1, 0x0

    .line 46
    new-array p1, p1, [Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;

    .line 47
    .line 48
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    check-cast p1, [Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;

    .line 53
    .line 54
    iget-object p0, p0, Lg51;->W:Lh51;

    .line 55
    .line 56
    iget-object p0, p0, Lh51;->W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 57
    .line 58
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->getOnBarcodeScanned()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-interface {p0, p1}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;->invoke([Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;)V

    .line 63
    .line 64
    .line 65
    return-void
.end method

.method public final onFailure(Ljava/lang/Exception;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lg51;->W:Lh51;

    .line 2
    .line 3
    iget-object p0, p0, Lh51;->W:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->getOnError()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {p0, p1}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;->invoke(Ljava/lang/Throwable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
