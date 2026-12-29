.class public abstract Lcom/margelo/nitro/image/HybridImageFactorySpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/HybridImageFactorySpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lt71;

.field protected static final TAG:Ljava/lang/String; = "HybridImageFactorySpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lt71;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/HybridImageFactorySpec;->Companion:Lt71;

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
.method public abstract createBlankImage(DDZLcom/margelo/nitro/image/Color;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract createBlankImageAsync(DDZLcom/margelo/nitro/image/Color;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDZ",
            "Lcom/margelo/nitro/image/Color;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public bridge synthetic createCxxPart()Lcom/margelo/nitro/core/HybridObject$CxxPart;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageFactorySpec;->createCxxPart()Lcom/margelo/nitro/image/HybridImageFactorySpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public createCxxPart()Lcom/margelo/nitro/image/HybridImageFactorySpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/HybridImageFactorySpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridImageFactorySpec$CxxPart;-><init>(Lcom/margelo/nitro/image/HybridImageFactorySpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public abstract loadFromEncodedImageData(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromEncodedImageDataAsync(Lcom/margelo/nitro/image/EncodedImageData;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/EncodedImageData;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract loadFromFile(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromFileAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract loadFromRawPixelData(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromRawPixelDataAsync(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/RawPixelData;",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract loadFromResources(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromResourcesAsync(Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract loadFromSymbol(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromThumbHash(Lcom/margelo/nitro/core/ArrayBuffer;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract loadFromThumbHashAsync(Lcom/margelo/nitro/core/ArrayBuffer;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/core/ArrayBuffer;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject ImageFactory]"

    .line 2
    .line 3
    return-object p0
.end method
