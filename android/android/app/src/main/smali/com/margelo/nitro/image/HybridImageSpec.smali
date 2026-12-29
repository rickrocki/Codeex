.class public abstract Lcom/margelo/nitro/image/HybridImageSpec;
.super Lcom/margelo/nitro/core/HybridObject;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/HybridImageSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Ly71;

.field protected static final TAG:Ljava/lang/String; = "HybridImageSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ly71;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/HybridImageSpec;->Companion:Ly71;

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
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageSpec;->createCxxPart()Lcom/margelo/nitro/image/HybridImageSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public createCxxPart()Lcom/margelo/nitro/image/HybridImageSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/HybridImageSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridImageSpec$CxxPart;-><init>(Lcom/margelo/nitro/image/HybridImageSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public abstract crop(DDDD)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract cropAsync(DDDD)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDDD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getHeight()D
.end method

.method public abstract getWidth()D
.end method

.method public abstract mirrorHorizontally()Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract mirrorHorizontallyAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract renderInto(Lcom/margelo/nitro/image/HybridImageSpec;DDDD)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract renderIntoAsync(Lcom/margelo/nitro/image/HybridImageSpec;DDDD)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            "DDDD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract resize(DD)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract resizeAsync(DD)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract rotate(DLjava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;
.end method

.method public abstract rotateAsync(DLjava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation
.end method

.method public abstract saveToFileAsync(Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation
.end method

.method public abstract saveToTemporaryFileAsync(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end method

.method public abstract toEncodedImageData(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/image/EncodedImageData;
.end method

.method public abstract toEncodedImageDataAsync(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/EncodedImageData;",
            ">;"
        }
    .end annotation
.end method

.method public abstract toRawPixelData(Ljava/lang/Boolean;)Lcom/margelo/nitro/image/RawPixelData;
.end method

.method public abstract toRawPixelDataAsync(Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/RawPixelData;",
            ">;"
        }
    .end annotation
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject Image]"

    .line 2
    .line 3
    return-object p0
.end method

.method public abstract toThumbHash()Lcom/margelo/nitro/core/ArrayBuffer;
.end method

.method public abstract toThumbHashAsync()Lcom/margelo/nitro/core/Promise;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/core/ArrayBuffer;",
            ">;"
        }
    .end annotation
.end method
