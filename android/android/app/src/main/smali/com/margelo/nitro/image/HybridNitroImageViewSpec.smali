.class public abstract Lcom/margelo/nitro/image/HybridNitroImageViewSpec;
.super Lt91;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/image/HybridNitroImageViewSpec$CxxPart;
    }
.end annotation


# static fields
.field public static final Companion:Lm81;

.field protected static final TAG:Ljava/lang/String; = "HybridNitroImageViewSpec"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lm81;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/image/HybridNitroImageViewSpec;->Companion:Lm81;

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
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridNitroImageViewSpec;->createCxxPart()Lcom/margelo/nitro/image/HybridNitroImageViewSpec$CxxPart;

    move-result-object p0

    return-object p0
.end method

.method public createCxxPart()Lcom/margelo/nitro/image/HybridNitroImageViewSpec$CxxPart;
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/image/HybridNitroImageViewSpec$CxxPart;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridNitroImageViewSpec$CxxPart;-><init>(Lcom/margelo/nitro/image/HybridNitroImageViewSpec;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public abstract getImage()Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;
.end method

.method public abstract getRecyclingKey()Ljava/lang/String;
.end method

.method public abstract getResizeMode()Lcom/margelo/nitro/image/ResizeMode;
.end method

.method public abstract setImage(Lcom/margelo/nitro/image/Variant_HybridImageSpec_HybridImageLoaderSpec;)V
.end method

.method public abstract setRecyclingKey(Ljava/lang/String;)V
.end method

.method public abstract setResizeMode(Lcom/margelo/nitro/image/ResizeMode;)V
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "[HybridObject NitroImageView]"

    .line 2
    .line 3
    return-object p0
.end method
