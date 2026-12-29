.class public final Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;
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
    name = "BlockSlot"
.end annotation


# instance fields
.field private final kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field private final signature:J

.field private final slotId:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;J)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 13
    .line 14
    iput-wide p3, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 15
    .line 16
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;JILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p5, p5, 0x4

    .line 14
    .line 15
    if-eqz p5, :cond_2

    .line 16
    .line 17
    iget-wide p3, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;J)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;J)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;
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
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;J)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-wide v3, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 32
    .line 33
    iget-wide p0, p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 34
    .line 35
    cmp-long p0, v3, p0

    .line 36
    .line 37
    if-eqz p0, :cond_4

    .line 38
    .line 39
    return v2

    .line 40
    :cond_4
    return v0
.end method

.method public final getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSignature()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getSlotId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->hashCode()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    add-int/2addr v1, v0

    .line 16
    mul-int/lit8 v1, v1, 0x1f

    .line 17
    .line 18
    iget-wide v2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 19
    .line 20
    invoke-static {v2, v3}, Ljava/lang/Long;->hashCode(J)I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    add-int/2addr p0, v1

    .line 25
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->slotId:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->signature:J

    .line 6
    .line 7
    new-instance p0, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v4, "BlockSlot(slotId="

    .line 10
    .line 11
    invoke-direct {p0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", kind="

    .line 18
    .line 19
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", signature="

    .line 26
    .line 27
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ")"

    .line 34
    .line 35
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
