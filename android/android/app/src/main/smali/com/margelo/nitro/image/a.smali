.class public final Lcom/margelo/nitro/image/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final create(Lcom/margelo/nitro/image/HybridImageLoaderSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    new-instance p0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;

    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;-><init>(Lcom/margelo/nitro/image/HybridImageLoaderSpec;)V

    return-object p0
.end method

.method public final create(Lcom/margelo/nitro/image/HybridImageSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;-><init>(Lcom/margelo/nitro/image/HybridImageSpec;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method
