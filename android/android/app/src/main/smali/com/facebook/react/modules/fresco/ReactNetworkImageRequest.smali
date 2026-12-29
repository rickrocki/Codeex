.class public final Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;
.super Lld1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;


# instance fields
.field private final cacheControl:Lcom/facebook/react/modules/fresco/ImageCacheControl;

.field private final headers:Lcom/facebook/react/bridge/ReadableMap;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    .line 8
    .line 9
    return-void
.end method

.method private constructor <init>(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lld1;-><init>(Lmd1;)V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 5
    .line 6
    iput-object p3, p0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->cacheControl:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 7
    .line 8
    return-void
.end method

.method public synthetic constructor <init>(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 9
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;-><init>(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)V

    return-void
.end method

.method public static final fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;->fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;
    .locals 1

    .line 8
    sget-object v0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->Companion:Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;

    invoke-virtual {v0, p0, p1, p2}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest$Companion;->fromBuilderWithHeaders(Lmd1;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/modules/fresco/ImageCacheControl;)Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    move-result-object p0

    return-object p0
.end method


# virtual methods
.method public final getCacheControl$ReactAndroid()Lcom/facebook/react/modules/fresco/ImageCacheControl;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->cacheControl:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeaders$ReactAndroid()Lcom/facebook/react/bridge/ReadableMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    return-object p0
.end method
