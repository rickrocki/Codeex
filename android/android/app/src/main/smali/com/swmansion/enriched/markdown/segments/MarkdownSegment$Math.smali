.class public final Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Math"
.end annotation


# instance fields
.field private final latex:Ljava/lang/String;

.field private final node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;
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
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 10
    .line 11
    .line 12
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 25
    .line 26
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 27
    .line 28
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-nez p0, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    return v0
.end method

.method public final getLatex()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->hashCode()I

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
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->latex:Ljava/lang/String;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;->node:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "Math(latex="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", node="

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
