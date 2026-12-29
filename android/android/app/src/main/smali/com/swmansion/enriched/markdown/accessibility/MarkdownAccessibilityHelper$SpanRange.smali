.class final Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SpanRange"
.end annotation


# instance fields
.field private final end:I

.field private final imageAltText:Ljava/lang/String;

.field private final linkUrl:Ljava/lang/String;

.field private final spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

.field private final start:I


# direct methods
.method public constructor <init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;)V
    .locals 0

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    iput p1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 23
    iput p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 24
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 25
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 26
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    return-void
.end method

.method public synthetic constructor <init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p7, p6, 0x4

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p7, :cond_0

    .line 5
    .line 6
    move-object p3, v0

    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x8

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    move-object p4, v0

    .line 12
    :cond_1
    and-int/lit8 p6, p6, 0x10

    .line 13
    .line 14
    if-eqz p6, :cond_2

    .line 15
    .line 16
    move-object p5, v0

    .line 17
    :cond_2
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;-><init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 30
    .line 31
    :cond_4
    move-object p6, p4

    .line 32
    move-object p7, p5

    .line 33
    move p4, p2

    .line 34
    move-object p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->copy(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;-><init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 21
    .line 22
    iget v3, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 30
    .line 31
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-nez v1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 39
    .line 40
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-nez v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 50
    .line 51
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 52
    .line 53
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    if-nez p0, :cond_6

    .line 58
    .line 59
    return v2

    .line 60
    :cond_6
    return v0
.end method

.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getImageAltText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoken()Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    move v2, v3

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    :goto_0
    add-int/2addr v0, v2

    .line 28
    mul-int/2addr v0, v1

    .line 29
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 30
    .line 31
    if-nez v2, :cond_1

    .line 32
    .line 33
    move v2, v3

    .line 34
    goto :goto_1

    .line 35
    :cond_1
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    :goto_1
    add-int/2addr v0, v2

    .line 40
    mul-int/2addr v0, v1

    .line 41
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 42
    .line 43
    if-eqz p0, :cond_2

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    :cond_2
    add-int/2addr v0, v3

    .line 50
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->start:I

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->end:I

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->linkUrl:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->imageAltText:Ljava/lang/String;

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->spoken:Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 10
    .line 11
    const-string v4, ", end="

    .line 12
    .line 13
    const-string v5, ", linkUrl="

    .line 14
    .line 15
    const-string v6, "SpanRange(start="

    .line 16
    .line 17
    invoke-static {v6, v4, v0, v1, v5}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const-string v1, ", imageAltText="

    .line 22
    .line 23
    const-string v4, ", spoken="

    .line 24
    .line 25
    invoke-static {v0, v2, v1, v3, v4}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string p0, ")"

    .line 32
    .line 33
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method
