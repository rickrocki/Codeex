.class public abstract Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lw71;

.field protected static final TAG:Ljava/lang/String; = "HybridImageLoaderFactorySpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lw71;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;->Companion:Lw71;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/core/HybridObject;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;->createCxxPart()Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public createCxxPart()Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec$CxxPart;-><init>(Lcom/margelo/nitro/image/HybridImageLoaderFactorySpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public abstract createEncodedImageDataImageLoader(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.end method

.method public abstract createFileImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.end method

.method public abstract createRawPixelDataImageLoader(Lcom/margelo/nitro/image/RawPixelData;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.end method

.method public abstract createResourceImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.end method

.method public abstract createSymbolImageLoader(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageLoaderSpec;
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject ImageLoaderFactory]"

    .line 2
    .line 3
    return-object p0
.end method
