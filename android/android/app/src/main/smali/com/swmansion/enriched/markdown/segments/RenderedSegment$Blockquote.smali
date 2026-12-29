.class public final Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;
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
    name = "Blockquote"
.end annotation


# instance fields
.field private final node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

.field private final signature:J

.field private final taskIndexOffset:I


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 10
    .line 11
    iput p4, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JIILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p5, 0x4

    if-eqz p5, :cond_0

    const/4 p4, 0x0

    .line 14
    :cond_0
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p5, p5, 0x4

    .line 14
    .line 15
    if-eqz p5, :cond_2

    .line 16
    .line 17
    iget p4, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->copy(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;JI)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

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
    iget-wide v3, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 27
    .line 28
    cmp-long v1, v3, v5

    .line 29
    .line 30
    if-eqz v1, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 34
    .line 35
    iget p1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 36
    .line 37
    if-eq p0, p1, :cond_4

    .line 38
    .line 39
    return v2

    .line 40
    :cond_4
    return v0
.end method

.method public final getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSignature()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTaskIndexOffset()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-wide v2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 17
    .line 18
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    add-int/2addr p0, v0

    .line 23
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->signature:J

    .line 4
    .line 5
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->taskIndexOffset:I

    .line 6
    .line 7
    new-instance v3, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v4, "Blockquote(node="

    .line 10
    .line 11
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", signature="

    .line 18
    .line 19
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v3, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", taskIndexOffset="

    .line 26
    .line 27
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
