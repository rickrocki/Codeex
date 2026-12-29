.class public abstract Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$First;,
        Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec$Second;
    }
.end annotation


# static fields
.field public static final a:Lcom/margelo/nitro/image/a;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/a;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;->a:Lcom/margelo/nitro/image/a;

    .line 7
    .line 8
    return-void
.end method

.method public static final create(Lcom/margelo/nitro/image/HybridImageLoaderSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;->a:Lcom/margelo/nitro/image/a;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/margelo/nitro/image/a;->create(Lcom/margelo/nitro/image/HybridImageLoaderSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/image/HybridImageSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
    .locals 1

    .line 8
    sget-object v0, Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;->a:Lcom/margelo/nitro/image/a;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/image/a;->create(Lcom/margelo/nitro/image/HybridImageSpec;)Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;

    move-result-object p0

    return-object p0
.end method
