.class public final Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;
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
    name = "Text"
.end annotation


# instance fields
.field private final nodes:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;Ljava/util/List;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->copy(Ljava/util/List;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/util/List;)Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;)",
            "Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;-><init>(Ljava/util/List;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 14
    .line 15
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 16
    .line 17
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-nez p0, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    return v0
.end method

.method public final getNodes()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;->nodes:Ljava/util/List;

    .line 2
    .line 3
    new-instance v0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v1, "Text(nodes="

    .line 6
    .line 7
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p0, ")"

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
