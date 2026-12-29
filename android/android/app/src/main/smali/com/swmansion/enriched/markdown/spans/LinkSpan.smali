.class public final Lcom/swmansion/enriched/markdown/spans/LinkSpan;
.super Landroid/text/style/ClickableSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

.field private final context:Landroid/content/Context;

.field private final keepsCodeFont:Z

.field private volatile longPressTriggered:Z

.field private final onLinkLongPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final onLinkPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final recognizedLink:Z

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;ZZ)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;",
            "Lcom/swmansion/enriched/markdown/renderer/BlockStyle;",
            "Landroid/content/Context;",
            "ZZ)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Landroid/text/style/ClickableSpan;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 23
    .line 24
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 25
    .line 26
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->context:Landroid/content/Context;

    .line 27
    .line 28
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->recognizedLink:Z

    .line 29
    .line 30
    iput-boolean p8, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->keepsCodeFont:Z

    .line 31
    .line 32
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    and-int/lit8 p10, p9, 0x40

    const/4 v0, 0x0

    if-eqz p10, :cond_0

    move p7, v0

    :cond_0
    and-int/lit16 p9, p9, 0x80

    if-eqz p9, :cond_1

    move p8, v0

    .line 33
    :cond_1
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;-><init>(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;ZZ)V

    return-void
.end method


# virtual methods
.method public final getRecognizedLink()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->recognizedLink:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public onClick(Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->longPressTriggered:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x0

    .line 9
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->longPressTriggered:Z

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 17
    .line 18
    invoke-interface {v0, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_1
    instance-of v0, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 23
    .line 24
    if-eqz v0, :cond_2

    .line 25
    .line 26
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_2
    const/4 p1, 0x0

    .line 30
    :goto_0
    if-eqz p1, :cond_3

    .line 31
    .line 32
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 33
    .line 34
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->emitOnLinkPress(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    :cond_3
    return-void
.end method

.method public final onLongClick(Landroid/view/View;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->longPressTriggered:Z

    .line 6
    .line 7
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p1, 0x0

    .line 15
    :goto_0
    if-eqz p1, :cond_1

    .line 16
    .line 17
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 18
    .line 19
    invoke-virtual {p1, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->emitOnLinkLongPress(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 23
    .line 24
    if-eqz p1, :cond_2

    .line 25
    .line 26
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 27
    .line 28
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    :cond_2
    return v0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/text/style/ClickableSpan;->updateDrawState(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->url:Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->resolvedVariantForUrl(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getFontFamily()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    if-eqz v1, :cond_1

    .line 22
    .line 23
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-gtz v2, :cond_0

    .line 28
    .line 29
    const/4 v1, 0x0

    .line 30
    :cond_0
    if-eqz v1, :cond_1

    .line 31
    .line 32
    :goto_0
    move-object v4, v1

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 35
    .line 36
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkFontFamily()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    goto :goto_0

    .line 41
    :goto_1
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    if-lez v1, :cond_2

    .line 46
    .line 47
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 48
    .line 49
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 54
    .line 55
    .line 56
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 57
    .line 58
    const/16 v7, 0xd

    .line 59
    .line 60
    const/4 v8, 0x0

    .line 61
    const/4 v3, 0x0

    .line 62
    const/4 v5, 0x0

    .line 63
    const/4 v6, 0x0

    .line 64
    invoke-static/range {v2 .. v8}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->copy$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FLjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->context:Landroid/content/Context;

    .line 69
    .line 70
    invoke-static {p1, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 71
    .line 72
    .line 73
    goto :goto_2

    .line 74
    :cond_2
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->keepsCodeFont:Z

    .line 75
    .line 76
    if-nez v1, :cond_3

    .line 77
    .line 78
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 79
    .line 80
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 81
    .line 82
    .line 83
    move-result v1

    .line 84
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 85
    .line 86
    .line 87
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 88
    .line 89
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->context:Landroid/content/Context;

    .line 90
    .line 91
    invoke-static {p1, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 92
    .line 93
    .line 94
    :cond_3
    :goto_2
    if-eqz v0, :cond_4

    .line 95
    .line 96
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getColor()I

    .line 97
    .line 98
    .line 99
    move-result v1

    .line 100
    goto :goto_3

    .line 101
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 102
    .line 103
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkColor()I

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    :goto_3
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 108
    .line 109
    .line 110
    if-eqz v0, :cond_5

    .line 111
    .line 112
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getUnderline()Z

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    goto :goto_4

    .line 117
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 118
    .line 119
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkUnderline()Z

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    :goto_4
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setUnderlineText(Z)V

    .line 124
    .line 125
    .line 126
    if-eqz v0, :cond_6

    .line 127
    .line 128
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getBackgroundColor()I

    .line 129
    .line 130
    .line 131
    move-result p0

    .line 132
    goto :goto_5

    .line 133
    :cond_6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 134
    .line 135
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkBackgroundColor()I

    .line 136
    .line 137
    .line 138
    move-result p0

    .line 139
    :goto_5
    invoke-static {p0}, Landroid/graphics/Color;->alpha(I)I

    .line 140
    .line 141
    .line 142
    move-result v0

    .line 143
    if-lez v0, :cond_7

    .line 144
    .line 145
    iput p0, p1, Landroid/text/TextPaint;->bgColor:I

    .line 146
    .line 147
    :cond_7
    return-void
.end method
