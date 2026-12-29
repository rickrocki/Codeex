.class public final Lcom/swmansion/enriched/markdown/input/model/BlockRange;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;


# instance fields
.field private end:I

.field private level:I

.field private ordinal:I

.field private start:I

.field private final type:Lcom/swmansion/enriched/markdown/input/model/BlockType;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIII)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->type:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 23
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->start:I

    .line 24
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->end:I

    .line 25
    iput p4, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->level:I

    .line 26
    iput p5, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->ordinal:I

    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x8

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    move v4, p4

    .line 7
    and-int/lit8 p6, p6, 0x10

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    const/4 p5, 0x1

    .line 12
    :cond_1
    move-object v0, p0

    .line 13
    move-object v1, p1

    .line 14
    move v2, p2

    .line 15
    move v3, p3

    .line 16
    move v5, p5

    .line 17
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIII)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final copy()Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 6

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->type:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    iget v4, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->level:I

    .line 14
    .line 15
    iget v5, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->ordinal:I

    .line 16
    .line 17
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIII)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method public getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLength()I
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    sub-int/2addr v0, p0

    .line 10
    return v0
.end method

.method public final getLevel()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->level:I

    .line 2
    .line 3
    return p0
.end method

.method public final getOrdinal()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->ordinal:I

    .line 2
    .line 3
    return p0
.end method

.method public getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->type:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    return-object p0
.end method

.method public setEnd(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->end:I

    .line 2
    .line 3
    return-void
.end method

.method public final setLevel(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->level:I

    .line 2
    .line 3
    return-void
.end method

.method public final setOrdinal(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->ordinal:I

    .line 2
    .line 3
    return-void
.end method

.method public setStart(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->start:I

    .line 2
    .line 3
    return-void
.end method
