.class public final synthetic Lcom/swmansion/enriched/markdown/input/formatting/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;

    .line 2
    .line 3
    check-cast p2, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;

    .line 4
    .line 5
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->a(Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method
