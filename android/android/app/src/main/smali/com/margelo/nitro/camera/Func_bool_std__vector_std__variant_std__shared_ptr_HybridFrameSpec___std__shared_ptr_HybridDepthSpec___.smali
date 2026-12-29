.class public interface abstract Lcom/margelo/nitro/camera/Func_bool_std__vector_std__variant_std__shared_ptr_HybridFrameSpec___std__shared_ptr_HybridDepthSpec___;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lkotlin/jvm/functions/Function1;"
    }
.end annotation


# virtual methods
.method public abstract invoke([Lcom/margelo/nitro/camera/Variant_HybridFrameSpec_HybridDepthSpec;)Ljava/lang/Boolean;
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, [Lcom/margelo/nitro/camera/Variant_HybridFrameSpec_HybridDepthSpec;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lcom/margelo/nitro/camera/Func_bool_std__vector_std__variant_std__shared_ptr_HybridFrameSpec___std__shared_ptr_HybridDepthSpec___;->invoke([Lcom/margelo/nitro/camera/Variant_HybridFrameSpec_HybridDepthSpec;)Ljava/lang/Boolean;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
