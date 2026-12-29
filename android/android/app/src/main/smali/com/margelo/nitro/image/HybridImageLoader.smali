.class public final Lcom/margelo/nitro/image/HybridImageLoader;
.super Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final allowCaching:Z

.field private cachedResult:Lcom/margelo/nitro/image/HybridImageSpec;

.field private final loadImageFunc:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final uiScope:Lp70;


# direct methods
.method public constructor <init>(Lsy0;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            "Z)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageLoaderSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageLoader;->loadImageFunc:Lsy0;

    .line 8
    .line 9
    iput-boolean p2, p0, Lcom/margelo/nitro/image/HybridImageLoader;->allowCaching:Z

    .line 10
    .line 11
    sget-object p1, Lhg0;->a:Lec0;

    .line 12
    .line 13
    sget-object p1, Lqo1;->a:Lu21;

    .line 14
    .line 15
    iget-object p1, p1, Lu21;->a0:Lu21;

    .line 16
    .line 17
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageLoader;->uiScope:Lp70;

    .line 22
    .line 23
    return-void
.end method

.method public synthetic constructor <init>(Lsy0;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p3, p3, 0x2

    if-eqz p3, :cond_0

    const/4 p2, 0x1

    .line 24
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    return-void
.end method

.method public static synthetic l(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageView;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/margelo/nitro/image/HybridImageLoader;->requestImage$lambda$0(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageView;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final loadImage$lambda$1(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImageLoader;->cachedResult:Lcom/margelo/nitro/image/HybridImageSpec;

    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method public static synthetic m(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoader;->loadImage$lambda$1(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final requestImage$lambda$0(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageView;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p2, Lcom/margelo/nitro/image/HybridImage;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    check-cast p2, Lcom/margelo/nitro/image/HybridImage;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move-object p2, v1

    .line 13
    :goto_0
    sget-object v0, Ln13;->a:Ln13;

    .line 14
    .line 15
    if-nez p2, :cond_1

    .line 16
    .line 17
    return-object v0

    .line 18
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->uiScope:Lp70;

    .line 19
    .line 20
    new-instance v2, Llc;

    .line 21
    .line 22
    const/4 v3, 0x6

    .line 23
    invoke-direct {v2, p1, p2, v1, v3}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x3

    .line 27
    invoke-static {p0, v1, v1, v2, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    return-object v0
.end method


# virtual methods
.method public dropImage(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lcom/margelo/nitro/image/HybridImageView;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    check-cast p1, Lcom/margelo/nitro/image/HybridImageView;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move-object p1, v1

    .line 13
    :goto_0
    if-nez p1, :cond_1

    .line 14
    .line 15
    return-void

    .line 16
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->uiScope:Lp70;

    .line 17
    .line 18
    new-instance v0, Lu71;

    .line 19
    .line 20
    const/4 v2, 0x0

    .line 21
    invoke-direct {v0, p1, v1, v2}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 22
    .line 23
    .line 24
    const/4 p1, 0x3

    .line 25
    invoke-static {p0, v1, v1, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public loadImage()Lcom/margelo/nitro/core/Promise;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    iget-boolean v0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->allowCaching:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->cachedResult:Lcom/margelo/nitro/image/HybridImageSpec;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    sget-object p0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance p0, Lcom/margelo/nitro/core/Promise;

    .line 15
    .line 16
    invoke-direct {p0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, v0}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->loadImageFunc:Lsy0;

    .line 24
    .line 25
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    check-cast v0, Lcom/margelo/nitro/core/Promise;

    .line 30
    .line 31
    new-instance v1, Lj;

    .line 32
    .line 33
    const/16 v2, 0xe

    .line 34
    .line 35
    invoke-direct {v1, p0, v2}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, v1}, Lcom/margelo/nitro/core/Promise;->then(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoader;->loadImageFunc:Lsy0;

    .line 44
    .line 45
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    check-cast p0, Lcom/margelo/nitro/core/Promise;

    .line 50
    .line 51
    return-object p0
.end method

.method public requestImage(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lcom/margelo/nitro/image/HybridImageView;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    check-cast p1, Lcom/margelo/nitro/image/HybridImageView;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 p1, 0x0

    .line 12
    :goto_0
    if-nez p1, :cond_1

    .line 13
    .line 14
    return-void

    .line 15
    :cond_1
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageLoader;->loadImage()Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    new-instance v1, Lpj;

    .line 20
    .line 21
    const/16 v2, 0x9

    .line 22
    .line 23
    invoke-direct {v1, p0, p1, v2}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v0, v1}, Lcom/margelo/nitro/core/Promise;->then(Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 27
    .line 28
    .line 29
    return-void
.end method
