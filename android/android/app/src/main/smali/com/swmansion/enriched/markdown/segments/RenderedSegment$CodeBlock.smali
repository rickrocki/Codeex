.class public final Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/RenderedSegment;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/RenderedSegment;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "CodeBlock"
.end annotation


# instance fields
.field private final node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

.field private final signature:J


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x2

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->copy(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;J)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-wide v3, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 25
    .line 26
    iget-wide p0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 27
    .line 28
    cmp-long p0, v3, p0

    .line 29
    .line 30
    if-eqz p0, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    return v0
.end method

.method public final getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSignature()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 10
    .line 11
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    add-int/2addr p0, v0

    .line 16
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->signature:J

    .line 4
    .line 5
    new-instance p0, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v3, "CodeBlock(node="

    .line 8
    .line 9
    invoke-direct {p0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", signature="

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v0, ")"

    .line 24
    .line 25
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
