.class public abstract Lcom/margelo/nitro/camera/Variant_NullType_Double;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/Variant_NullType_Double$First;,
        Lcom/margelo/nitro/camera/Variant_NullType_Double$Second;
    }
.end annotation


# static fields
.field public static final a:Lcom/margelo/nitro/camera/e;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/e;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/Variant_NullType_Double;->a:Lcom/margelo/nitro/camera/e;

    .line 7
    .line 8
    return-void
.end method

.method public static final create(D)Lcom/margelo/nitro/camera/Variant_NullType_Double;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/Variant_NullType_Double;->a:Lcom/margelo/nitro/camera/e;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/margelo/nitro/camera/e;->create(D)Lcom/margelo/nitro/camera/Variant_NullType_Double;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final create(Lcom/margelo/nitro/core/NullType;)Lcom/margelo/nitro/camera/Variant_NullType_Double;
    .locals 1

    .line 8
    sget-object v0, Lcom/margelo/nitro/camera/Variant_NullType_Double;->a:Lcom/margelo/nitro/camera/e;

    invoke-virtual {v0, p0}, Lcom/margelo/nitro/camera/e;->create(Lcom/margelo/nitro/core/NullType;)Lcom/margelo/nitro/camera/Variant_NullType_Double;

    move-result-object p0

    return-object p0
.end method
