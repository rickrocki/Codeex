.class final Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SpanDescriptor"
.end annotation


# instance fields
.field private final end:I

.field private final spanClass:Ljava/lang/Class;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation
.end field

.field private final start:I

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(IILjava/lang/Class;Ljava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/lang/Class<",
            "*>;",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 10
    .line 11
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 14
    .line 15
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;IILjava/lang/Class;Ljava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->copy(IILjava/lang/Class;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(IILjava/lang/Class;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/lang/Class<",
            "*>;",
            "Ljava/lang/String;",
            ")",
            "Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;-><init>(IILjava/lang/Class;Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 21
    .line 22
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 39
    .line 40
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    if-nez p0, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    return v0
.end method

.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSpanClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    add-int/2addr v2, v0

    .line 23
    mul-int/2addr v2, v1

    .line 24
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 25
    .line 26
    if-nez p0, :cond_0

    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    :goto_0
    add-int/2addr v2, p0

    .line 35
    return v2
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->start:I

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->end:I

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->spanClass:Ljava/lang/Class;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->url:Ljava/lang/String;

    .line 8
    .line 9
    const-string v3, ", end="

    .line 10
    .line 11
    const-string v4, ", spanClass="

    .line 12
    .line 13
    const-string v5, "SpanDescriptor(start="

    .line 14
    .line 15
    invoke-static {v5, v3, v0, v1, v4}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v1, ", url="

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string p0, ")"

    .line 31
    .line 32
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0
.end method
