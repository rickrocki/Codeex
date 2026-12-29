.class public final Lio/ratex/RaTeXSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/RaTeXSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/RaTeXSpan$Companion;


# instance fields
.field private final bitmap:Landroid/graphics/Bitmap;

.field private final depthPx:F

.field private final heightPx:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/RaTeXSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/RaTeXSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/RaTeXSpan;->Companion:Lio/ratex/RaTeXSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method private constructor <init>(Landroid/graphics/Bitmap;FF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lio/ratex/RaTeXSpan;->bitmap:Landroid/graphics/Bitmap;

    .line 5
    .line 6
    iput p2, p0, Lio/ratex/RaTeXSpan;->heightPx:F

    .line 7
    .line 8
    iput p3, p0, Lio/ratex/RaTeXSpan;->depthPx:F

    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Landroid/graphics/Bitmap;FFLkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 11
    invoke-direct {p0, p1, p2, p3}, Lio/ratex/RaTeXSpan;-><init>(Landroid/graphics/Bitmap;FF)V

    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 8
    .line 9
    .line 10
    int-to-float p2, p7

    .line 11
    iget p3, p0, Lio/ratex/RaTeXSpan;->heightPx:F

    .line 12
    .line 13
    sub-float/2addr p2, p3

    .line 14
    invoke-virtual {p1, p5, p2}, Landroid/graphics/Canvas;->translate(FF)V

    .line 15
    .line 16
    .line 17
    iget-object p0, p0, Lio/ratex/RaTeXSpan;->bitmap:Landroid/graphics/Bitmap;

    .line 18
    .line 19
    const/4 p2, 0x0

    .line 20
    const/4 p3, 0x0

    .line 21
    invoke-virtual {p1, p0, p2, p2, p3}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    iget p1, p0, Lio/ratex/RaTeXSpan;->heightPx:F

    .line 7
    .line 8
    float-to-double p1, p1

    .line 9
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 10
    .line 11
    .line 12
    move-result-wide p1

    .line 13
    double-to-float p1, p1

    .line 14
    float-to-int p1, p1

    .line 15
    neg-int p1, p1

    .line 16
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 17
    .line 18
    iget p1, p0, Lio/ratex/RaTeXSpan;->depthPx:F

    .line 19
    .line 20
    float-to-double p1, p1

    .line 21
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 22
    .line 23
    .line 24
    move-result-wide p1

    .line 25
    double-to-float p1, p1

    .line 26
    float-to-int p1, p1

    .line 27
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 28
    .line 29
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 30
    .line 31
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 32
    .line 33
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 34
    .line 35
    :cond_0
    iget-object p0, p0, Lio/ratex/RaTeXSpan;->bitmap:Landroid/graphics/Bitmap;

    .line 36
    .line 37
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0
.end method
