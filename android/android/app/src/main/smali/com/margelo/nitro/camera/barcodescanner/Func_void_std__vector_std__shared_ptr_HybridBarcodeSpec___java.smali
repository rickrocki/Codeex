.class public final Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;


# instance fields
.field private final function:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;->function:Lkotlin/jvm/functions/Function1;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 10
    check-cast p1, [Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;

    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;->invoke([Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;)V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public invoke([Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;->function:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    return-void
.end method
