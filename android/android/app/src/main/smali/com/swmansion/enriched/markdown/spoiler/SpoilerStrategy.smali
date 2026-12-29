.class public interface abstract Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public abstract applyStyle(Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;)V
.end method

.method public abstract drawSegment(Landroid/graphics/Canvas;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;)V
.end method

.method public abstract pruneStaleSegments(Ljava/util/Set;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            ">;)V"
        }
    .end annotation
.end method

.method public abstract revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lsy0;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;",
            "Lsy0;",
            ")V"
        }
    .end annotation
.end method

.method public abstract stop()V
.end method
