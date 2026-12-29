.class public final Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;


# instance fields
.field private final animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

.field private final backgroundPaint:Landroid/graphics/Paint;

.field private particleColor:I

.field private particleDensity:F

.field private particleSpeed:F

.field private final segments:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 8
    .line 9
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 15
    .line 16
    new-instance p1, Landroid/graphics/Paint;

    .line 17
    .line 18
    invoke-direct {p1}, Landroid/graphics/Paint;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->backgroundPaint:Landroid/graphics/Paint;

    .line 22
    .line 23
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->revealSpan$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Ljava/util/List;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Ljava/util/List;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Ljava/util/List;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 19
    .line 20
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 21
    .line 22
    invoke-interface {v1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 27
    .line 28
    if-eqz v0, :cond_0

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 31
    .line 32
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->unregister(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 37
    .line 38
    return-object p0
.end method

.method private static final revealSpan$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 8
    .line 9
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->startReveal(Lsy0;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method


# virtual methods
.method public applyStyle(Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getColor()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleColor:I

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getParticleDensity()F

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleDensity:F

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getParticleSpeed()F

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleSpeed:F

    .line 21
    .line 22
    return-void
.end method

.method public drawSegment(Landroid/graphics/Canvas;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 14
    .line 15
    invoke-interface {v0, p3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    new-instance v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 22
    .line 23
    iget v2, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleColor:I

    .line 24
    .line 25
    iget v3, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleDensity:F

    .line 26
    .line 27
    iget v4, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->particleSpeed:F

    .line 28
    .line 29
    invoke-direct {v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;-><init>(IFF)V

    .line 30
    .line 31
    .line 32
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 33
    .line 34
    invoke-virtual {v2, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->register(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V

    .line 35
    .line 36
    .line 37
    invoke-interface {v0, p3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    :cond_0
    check-cast v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 41
    .line 42
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getWidth()F

    .line 43
    .line 44
    .line 45
    move-result p3

    .line 46
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getHeight()F

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    invoke-virtual {v1, p3, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->setSize(FF)V

    .line 51
    .line 52
    .line 53
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->backgroundPaint:Landroid/graphics/Paint;

    .line 54
    .line 55
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getBackgroundColor()I

    .line 56
    .line 57
    .line 58
    move-result p2

    .line 59
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->getOverallAlpha()F

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    invoke-static {p2, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawUtilsKt;->colorWithAlpha(IF)I

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    invoke-virtual {p3, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getLeft()F

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getTop()F

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getLeft()F

    .line 79
    .line 80
    .line 81
    move-result p2

    .line 82
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getWidth()F

    .line 83
    .line 84
    .line 85
    move-result p3

    .line 86
    add-float v5, p3, p2

    .line 87
    .line 88
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getTop()F

    .line 89
    .line 90
    .line 91
    move-result p2

    .line 92
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getHeight()F

    .line 93
    .line 94
    .line 95
    move-result p3

    .line 96
    add-float v6, p3, p2

    .line 97
    .line 98
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->backgroundPaint:Landroid/graphics/Paint;

    .line 99
    .line 100
    move-object v2, p1

    .line 101
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getLeft()F

    .line 105
    .line 106
    .line 107
    move-result p0

    .line 108
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getTop()F

    .line 109
    .line 110
    .line 111
    move-result p1

    .line 112
    invoke-virtual {v1, v2, p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->draw(Landroid/graphics/Canvas;FF)V

    .line 113
    .line 114
    .line 115
    return-void
.end method

.method public pruneStaleSegments(Ljava/util/Set;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0, p1}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 31
    .line 32
    invoke-interface {v1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 37
    .line 38
    if-eqz v0, :cond_0

    .line 39
    .line 40
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 41
    .line 42
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->unregister(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    return-void
.end method

.method public revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lsy0;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 11
    .line 12
    invoke-interface {p2}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    new-instance v0, Lj;

    .line 17
    .line 18
    const/16 v1, 0x1a

    .line 19
    .line 20
    invoke-direct {v0, p0, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    new-instance v1, Lzh;

    .line 24
    .line 25
    const/4 v2, 0x3

    .line 26
    invoke-direct {v1, p0, v2}, Lzh;-><init>(Ljava/lang/Object;B)V

    .line 27
    .line 28
    .line 29
    invoke-static {p1, p2, p3, v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategyKt;->revealSegments(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Ljava/util/Set;Lsy0;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function2;)V

    .line 30
    .line 31
    .line 32
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 33
    .line 34
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->ensureRunning()V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public stop()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    check-cast v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 22
    .line 23
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->animator:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 24
    .line 25
    invoke-virtual {v2, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->unregister(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->segments:Ljava/util/Map;

    .line 30
    .line 31
    invoke-interface {p0}, Ljava/util/Map;->clear()V

    .line 32
    .line 33
    .line 34
    return-void
.end method
