.class public final Lcom/swmansion/enriched/markdown/input/model/FormattingRange;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;


# instance fields
.field private end:I

.field private start:I

.field private final type:Lcom/swmansion/enriched/markdown/input/model/StyleType;

.field private url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->type:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->start:I

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->end:I

    .line 12
    .line 13
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->url:Ljava/lang/String;

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p5, 0x8

    if-eqz p5, :cond_0

    const/4 p4, 0x0

    .line 16
    :cond_0
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    return-void
.end method


# virtual methods
.method public getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLength()I
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    sub-int/2addr v0, p0

    .line 10
    return v0
.end method

.method public getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->type:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public setEnd(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->end:I

    .line 2
    .line 3
    return-void
.end method

.method public setStart(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->start:I

    .line 2
    .line 3
    return-void
.end method

.method public final setUrl(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method
