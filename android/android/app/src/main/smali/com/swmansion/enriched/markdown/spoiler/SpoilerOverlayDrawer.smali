.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;


# instance fields
.field private final activeKeys:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            ">;"
        }
    .end annotation
.end field

.field private final animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

.field private cachedStyle:Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

.field private currentMode:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field private strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

.field private final textViewReference:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/widget/TextView;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 13
    .line 14
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 15
    .line 16
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;-><init>(Landroid/widget/TextView;)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 20
    .line 21
    sget-object p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 22
    .line 23
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->createStrategy(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 28
    .line 29
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->currentMode:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 30
    .line 31
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->activeKeys:Ljava/util/Set;

    .line 37
    .line 38
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final buildContext()Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;
    .locals 9

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    move-object v1, p0

    .line 8
    check-cast v1, Landroid/widget/TextView;

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    invoke-virtual {v1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    instance-of v3, v0, Landroid/text/Spanned;

    .line 24
    .line 25
    if-eqz v3, :cond_0

    .line 26
    .line 27
    check-cast v0, Landroid/text/Spanned;

    .line 28
    .line 29
    move-object v3, v0

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    move-object v3, p0

    .line 32
    :goto_0
    if-eqz v3, :cond_1

    .line 33
    .line 34
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    const-class v4, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 39
    .line 40
    const/4 v5, 0x0

    .line 41
    invoke-interface {v3, v5, v0, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    move-object v4, v0

    .line 46
    check-cast v4, [Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 47
    .line 48
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    array-length v0, v4

    .line 52
    if-nez v0, :cond_2

    .line 53
    .line 54
    :cond_1
    return-object p0

    .line 55
    :cond_2
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;

    .line 56
    .line 57
    invoke-virtual {v1}, Landroid/widget/TextView;->getTotalPaddingLeft()I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    int-to-float v5, p0

    .line 62
    invoke-virtual {v1}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    int-to-float v6, p0

    .line 67
    invoke-virtual {v2}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    invoke-virtual {p0}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 72
    .line 73
    .line 74
    move-result-object v7

    .line 75
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    sget-object p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;

    .line 79
    .line 80
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext$Companion;->resolveBackgroundColor(Landroid/widget/TextView;)I

    .line 81
    .line 82
    .line 83
    move-result v8

    .line 84
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;-><init>(Landroid/widget/TextView;Landroid/text/Layout;Landroid/text/Spanned;[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;FFLandroid/graphics/Paint$FontMetrics;I)V

    .line 85
    .line 86
    .line 87
    return-object v0
.end method

.method private final createStrategy(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->getCreateStrategy$com_dsh_mobile_react_native_enriched_markdown_release()Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 6
    .line 7
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 12
    .line 13
    return-object p0
.end method

.method private static final revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->markRevealed()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Landroid/widget/TextView;

    .line 11
    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method


# virtual methods
.method public final draw(Landroid/graphics/Canvas;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->buildContext()Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->activeKeys:Ljava/util/Set;

    .line 14
    .line 15
    invoke-interface {v2}, Ljava/util/Set;->clear()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getSpans()[Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    array-length v3, v2

    .line 23
    const/4 v4, 0x0

    .line 24
    :goto_0
    if-ge v4, v3, :cond_3

    .line 25
    .line 26
    aget-object v5, v2, v4

    .line 27
    .line 28
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getRevealed()Z

    .line 29
    .line 30
    .line 31
    move-result v6

    .line 32
    if-nez v6, :cond_2

    .line 33
    .line 34
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getText()Landroid/text/Spanned;

    .line 35
    .line 36
    .line 37
    move-result-object v6

    .line 38
    invoke-interface {v6, v5}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getText()Landroid/text/Spanned;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    invoke-interface {v7, v5}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 47
    .line 48
    .line 49
    move-result v7

    .line 50
    if-ltz v6, :cond_2

    .line 51
    .line 52
    if-ltz v7, :cond_2

    .line 53
    .line 54
    if-ge v6, v7, :cond_2

    .line 55
    .line 56
    invoke-static {v5}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getLayout()Landroid/text/Layout;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    invoke-virtual {v8, v6}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 65
    .line 66
    .line 67
    move-result v8

    .line 68
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getLayout()Landroid/text/Layout;

    .line 69
    .line 70
    .line 71
    move-result-object v9

    .line 72
    invoke-virtual {v9, v7}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 73
    .line 74
    .line 75
    move-result v9

    .line 76
    if-gt v8, v9, :cond_2

    .line 77
    .line 78
    move v11, v8

    .line 79
    :goto_1
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getLayout()Landroid/text/Layout;

    .line 80
    .line 81
    .line 82
    move-result-object v8

    .line 83
    invoke-virtual {v8, v11}, Landroid/text/Layout;->getLineStart(I)I

    .line 84
    .line 85
    .line 86
    move-result v8

    .line 87
    invoke-static {v6, v8}, Ljava/lang/Math;->max(II)I

    .line 88
    .line 89
    .line 90
    move-result v12

    .line 91
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getLayout()Landroid/text/Layout;

    .line 92
    .line 93
    .line 94
    move-result-object v8

    .line 95
    invoke-virtual {v8, v11}, Landroid/text/Layout;->getLineEnd(I)I

    .line 96
    .line 97
    .line 98
    move-result v8

    .line 99
    invoke-static {v7, v8}, Ljava/lang/Math;->min(II)I

    .line 100
    .line 101
    .line 102
    move-result v13

    .line 103
    if-ge v12, v13, :cond_1

    .line 104
    .line 105
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getLayout()Landroid/text/Layout;

    .line 106
    .line 107
    .line 108
    move-result-object v10

    .line 109
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 110
    .line 111
    .line 112
    move-result-object v14

    .line 113
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getPaddingLeft()F

    .line 114
    .line 115
    .line 116
    move-result v15

    .line 117
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getPaddingTop()F

    .line 118
    .line 119
    .line 120
    move-result v16

    .line 121
    invoke-static/range {v10 .. v16}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawUtilsKt;->computeSegmentRect(Landroid/text/Layout;IIILandroid/graphics/Paint$FontMetrics;FF)Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;

    .line 122
    .line 123
    .line 124
    move-result-object v8

    .line 125
    if-eqz v8, :cond_1

    .line 126
    .line 127
    new-instance v10, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 128
    .line 129
    invoke-direct {v10, v5, v11}, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;-><init>(II)V

    .line 130
    .line 131
    .line 132
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->activeKeys:Ljava/util/Set;

    .line 133
    .line 134
    invoke-interface {v12, v10}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 138
    .line 139
    move-object/from16 v13, p1

    .line 140
    .line 141
    invoke-interface {v12, v13, v1, v10, v8}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->drawSegment(Landroid/graphics/Canvas;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;)V

    .line 142
    .line 143
    .line 144
    :cond_1
    if-eq v11, v9, :cond_2

    .line 145
    .line 146
    add-int/lit8 v11, v11, 0x1

    .line 147
    .line 148
    goto :goto_1

    .line 149
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 150
    .line 151
    goto :goto_0

    .line 152
    :cond_3
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 153
    .line 154
    iget-object v0, v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->activeKeys:Ljava/util/Set;

    .line 155
    .line 156
    invoke-interface {v1, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->pruneStaleSegments(Ljava/util/Set;)V

    .line 157
    .line 158
    .line 159
    return-void
.end method

.method public final getAnimator()Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoilerOverlay()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->currentMode:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    return-object p0
.end method

.method public final registerSpans([Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    array-length v0, p1

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    aget-object p1, p1, v0

    .line 10
    .line 11
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSpoilerColor()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSpoilerParticleDensity()F

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSpoilerParticleSpeed()F

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getSpoilerSolidBorderRadius()F

    .line 42
    .line 43
    .line 44
    move-result p1

    .line 45
    invoke-direct {v0, v1, v2, v3, p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;-><init>(IFFF)V

    .line 46
    .line 47
    .line 48
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->cachedStyle:Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 49
    .line 50
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 51
    .line 52
    invoke-interface {p0, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->applyStyle(Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;)V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public final revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lsy0;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->buildContext()Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->markRevealed()V

    .line 14
    .line 15
    .line 16
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->markRevealing()V

    .line 21
    .line 22
    .line 23
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getTextView()Landroid/widget/TextView;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getText()Landroid/text/Spanned;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-interface {v3, p1}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getText()Landroid/text/Spanned;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    invoke-interface {v4, p1}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    invoke-virtual {v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;->redraw(Landroid/widget/TextView;II)V

    .line 46
    .line 47
    .line 48
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 49
    .line 50
    new-instance v2, Ls61;

    .line 51
    .line 52
    const/4 v3, 0x3

    .line 53
    invoke-direct {v2, p1, p0, p2, v3}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 54
    .line 55
    .line 56
    invoke-interface {v1, p1, v0, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lsy0;)V

    .line 57
    .line 58
    .line 59
    return-void
.end method

.method public final setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->currentMode:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 5
    .line 6
    if-eq v0, p1, :cond_1

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 9
    .line 10
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->stop()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->currentMode:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 14
    .line 15
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->createStrategy(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->cachedStyle:Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    invoke-interface {p1, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->applyStyle(Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    check-cast p0, Landroid/widget/TextView;

    .line 35
    .line 36
    if-eqz p0, :cond_1

    .line 37
    .line 38
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 39
    .line 40
    .line 41
    :cond_1
    return-void
.end method

.method public final stop()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->stop()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->strategy:Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 7
    .line 8
    invoke-interface {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;->stop()V

    .line 9
    .line 10
    .line 11
    return-void
.end method
