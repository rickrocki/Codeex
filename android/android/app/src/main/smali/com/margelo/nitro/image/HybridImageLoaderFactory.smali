.class public final Lcom/margelo/nitro/image/HybridImageLoaderFactory;
.super Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final factory:Lcom/margelo/nitro/image/HybridImageFactory;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageFactory;

    .line 5
    .line 6
    invoke-direct {v0}, Lcom/margelo/nitro/image/HybridImageFactory;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 10
    .line 11
    return-void
.end method

.method private static final createEncodedImageDataImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromEncodedImageDataAsync(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private static final createFileImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromFileAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private static final createRawPixelDataImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 2
    .line 3
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 4
    .line 5
    invoke-virtual {p0, p1, v0}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromRawPixelDataAsync(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method private static final createResourceImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromResourcesAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private static final createSymbolImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->factory:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromSymbol(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p1, Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    invoke-direct {p1}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1, p0}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    return-object p1
.end method

.method public static synthetic l(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->createRawPixelDataImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic m(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->createFileImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic n(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->createResourceImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic p(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->createSymbolImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic q(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->createEncodedImageDataImageLoader$lambda$0(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public createEncodedImageDataImageLoader(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 5
    .line 6
    new-instance v1, Lr2;

    .line 7
    .line 8
    const/16 v2, 0xa

    .line 9
    .line 10
    invoke-direct {v1, p0, p1, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    invoke-direct {v0, v1, p0}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public createFileImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 5
    .line 6
    new-instance v1, Lv71;

    .line 7
    .line 8
    const/4 v2, 0x2

    .line 9
    invoke-direct {v1, p0, p1, v2}, Lv71;-><init>(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;B)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    invoke-direct {v0, v1, p0}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method public createRawPixelDataImageLoader(Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 5
    .line 6
    new-instance v1, Lr2;

    .line 7
    .line 8
    const/16 v2, 0x9

    .line 9
    .line 10
    invoke-direct {v1, p0, p1, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    invoke-direct {v0, v1, p0}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public createResourceImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 5
    .line 6
    new-instance v1, Lv71;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p0, p1, v2}, Lv71;-><init>(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;B)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    invoke-direct {v0, v1, p0}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method public createSymbolImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 5
    .line 6
    new-instance v1, Lv71;

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    invoke-direct {v1, p0, p1, v2}, Lv71;-><init>(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;B)V

    .line 10
    .line 11
    .line 12
    invoke-direct {v0, v1, v2}, Lcom/margelo/nitro/image/HybridImageLoader;-><init>(Lsy0;Z)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method
