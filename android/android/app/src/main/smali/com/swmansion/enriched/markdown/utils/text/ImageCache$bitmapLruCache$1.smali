.class public final Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;
.super Landroid/util/LruCache;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->bitmapLruCache$com_dsh_mobile_react_native_enriched_markdown_release(II)Landroid/util/LruCache;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Landroid/util/LruCache<",
        "Ljava/lang/String;",
        "Landroid/graphics/Bitmap;",
        ">;"
    }
.end annotation


# instance fields
.field final synthetic $maxEntries:I

.field final synthetic $maxSize:I


# direct methods
.method public constructor <init>(II)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;->$maxSize:I

    .line 2
    .line 3
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;->$maxEntries:I

    .line 4
    .line 5
    invoke-direct {p0, p1}, Landroid/util/LruCache;-><init>(I)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public bridge synthetic sizeOf(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 0

    .line 28
    check-cast p1, Ljava/lang/String;

    check-cast p2, Landroid/graphics/Bitmap;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;->sizeOf(Ljava/lang/String;Landroid/graphics/Bitmap;)I

    move-result p0

    return p0
.end method

.method public sizeOf(Ljava/lang/String;Landroid/graphics/Bitmap;)I
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getAllocationByteCount()I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;->$maxSize:I

    .line 12
    .line 13
    int-to-long v0, p2

    .line 14
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache$bitmapLruCache$1;->$maxEntries:I

    .line 15
    .line 16
    int-to-long v2, p0

    .line 17
    add-long/2addr v0, v2

    .line 18
    const-wide/16 v2, 0x1

    .line 19
    .line 20
    sub-long/2addr v0, v2

    .line 21
    int-to-long v2, p0

    .line 22
    div-long/2addr v0, v2

    .line 23
    long-to-int p0, v0

    .line 24
    if-ge p1, p0, :cond_0

    .line 25
    .line 26
    return p0

    .line 27
    :cond_0
    return p1
.end method
