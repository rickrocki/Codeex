.class final Lio/ratex/RaTeXSpan$Companion$create$2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lio/ratex/RaTeXSpan$Companion;->create(Landroid/content/Context;Ljava/lang/String;FIZLq60;)Ljava/lang/Object;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "io.ratex.RaTeXSpan$Companion$create$2"
    f = "RaTeXSpan.kt"
    l = {
        0x40
    }
    m = "invokeSuspend"
.end annotation


# instance fields
.field final synthetic $color:I

.field final synthetic $context:Landroid/content/Context;

.field final synthetic $displayMode:Z

.field final synthetic $fontSize:F

.field final synthetic $latex:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Landroid/content/Context;Ljava/lang/String;ZIFLq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "ZIF",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$context:Landroid/content/Context;

    .line 2
    .line 3
    iput-object p2, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$latex:Ljava/lang/String;

    .line 4
    .line 5
    iput-boolean p3, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$displayMode:Z

    .line 6
    .line 7
    iput p4, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$color:I

    .line 8
    .line 9
    iput p5, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$fontSize:F

    .line 10
    .line 11
    const/4 p1, 0x2

    .line 12
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance v0, Lio/ratex/RaTeXSpan$Companion$create$2;

    .line 2
    .line 3
    iget-object v1, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$context:Landroid/content/Context;

    .line 4
    .line 5
    iget-object v2, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$latex:Ljava/lang/String;

    .line 6
    .line 7
    iget-boolean v3, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$displayMode:Z

    .line 8
    .line 9
    iget v4, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$color:I

    .line 10
    .line 11
    iget v5, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$fontSize:F

    .line 12
    .line 13
    move-object v6, p2

    .line 14
    invoke-direct/range {v0 .. v6}, Lio/ratex/RaTeXSpan$Companion$create$2;-><init>(Landroid/content/Context;Ljava/lang/String;ZIFLq60;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXSpan$Companion$create$2;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXSpan$Companion$create$2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lio/ratex/RaTeXSpan$Companion$create$2;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lio/ratex/RaTeXSpan$Companion$create$2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget v0, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->label:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    if-ne v0, v2, :cond_0

    .line 8
    .line 9
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 14
    .line 15
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-object v1

    .line 19
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$context:Landroid/content/Context;

    .line 23
    .line 24
    const/4 v0, 0x2

    .line 25
    invoke-static {p1, v1, v0, v1}, Lio/ratex/RaTeXFontLoader;->ensureLoaded$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I

    .line 26
    .line 27
    .line 28
    sget-object p1, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 29
    .line 30
    iget-object v0, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$latex:Ljava/lang/String;

    .line 31
    .line 32
    iget-boolean v3, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$displayMode:Z

    .line 33
    .line 34
    iget v4, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$color:I

    .line 35
    .line 36
    iput v2, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->label:I

    .line 37
    .line 38
    invoke-virtual {p1, v0, v3, v4, p0}, Lio/ratex/RaTeXEngine;->parse(Ljava/lang/String;ZILq60;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    sget-object v0, Lq70;->W:Lq70;

    .line 43
    .line 44
    if-ne p1, v0, :cond_2

    .line 45
    .line 46
    return-object v0

    .line 47
    :cond_2
    :goto_0
    check-cast p1, Lio/ratex/DisplayList;

    .line 48
    .line 49
    iget v0, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$fontSize:F

    .line 50
    .line 51
    iget-object p0, p0, Lio/ratex/RaTeXSpan$Companion$create$2;->$context:Landroid/content/Context;

    .line 52
    .line 53
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    iget p0, p0, Landroid/util/DisplayMetrics;->density:F

    .line 62
    .line 63
    mul-float/2addr v0, p0

    .line 64
    new-instance p0, Lio/ratex/RaTeXRenderer;

    .line 65
    .line 66
    sget-object v3, Lio/ratex/RaTeXSpan$Companion$create$2$renderer$1;->INSTANCE:Lio/ratex/RaTeXSpan$Companion$create$2$renderer$1;

    .line 67
    .line 68
    invoke-direct {p0, p1, v0, v3}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getWidthPx()F

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    float-to-double v3, p1

    .line 76
    invoke-static {v3, v4}, Ljava/lang/Math;->ceil(D)D

    .line 77
    .line 78
    .line 79
    move-result-wide v3

    .line 80
    double-to-float p1, v3

    .line 81
    float-to-int p1, p1

    .line 82
    if-ge p1, v2, :cond_3

    .line 83
    .line 84
    move p1, v2

    .line 85
    :cond_3
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getTotalHeightPx()F

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    float-to-double v3, v0

    .line 90
    invoke-static {v3, v4}, Ljava/lang/Math;->ceil(D)D

    .line 91
    .line 92
    .line 93
    move-result-wide v3

    .line 94
    double-to-float v0, v3

    .line 95
    float-to-int v0, v0

    .line 96
    if-lt v0, v2, :cond_4

    .line 97
    .line 98
    move v2, v0

    .line 99
    :cond_4
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 100
    .line 101
    invoke-static {p1, v2, v0}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    new-instance v0, Landroid/graphics/Canvas;

    .line 109
    .line 110
    invoke-direct {v0, p1}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {p0, v0}, Lio/ratex/RaTeXRenderer;->draw(Landroid/graphics/Canvas;)V

    .line 114
    .line 115
    .line 116
    new-instance v0, Lio/ratex/RaTeXSpan;

    .line 117
    .line 118
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getHeightPx()F

    .line 119
    .line 120
    .line 121
    move-result v2

    .line 122
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getDepthPx()F

    .line 123
    .line 124
    .line 125
    move-result p0

    .line 126
    invoke-direct {v0, p1, v2, p0, v1}, Lio/ratex/RaTeXSpan;-><init>(Landroid/graphics/Bitmap;FFLkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 127
    .line 128
    .line 129
    return-object v0
.end method
