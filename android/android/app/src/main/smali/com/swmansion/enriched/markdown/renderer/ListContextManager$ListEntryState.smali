.class public final Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/renderer/ListContextManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "ListEntryState"
.end annotation


# instance fields
.field private final parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

.field private final previousDepth:I

.field private final previousMarkerExtra:F

.field private final previousMarkerOffset:F

.field private final wasNestedInOrderedList:Z


# direct methods
.method public constructor <init>(ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 5
    .line 6
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 7
    .line 8
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 11
    .line 12
    iput p5, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 30
    .line 31
    :cond_4
    move p6, p4

    .line 32
    move p7, p5

    .line 33
    move-object p4, p2

    .line 34
    move p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->copy(ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFF)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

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
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFF)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;-><init>(ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFF)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 28
    .line 29
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 30
    .line 31
    if-eq v1, v3, :cond_4

    .line 32
    .line 33
    return v2

    .line 34
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 35
    .line 36
    iget v3, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 37
    .line 38
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eqz v1, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 46
    .line 47
    iget p1, p1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 48
    .line 49
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    if-eqz p0, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    return v0
.end method

.method public final getParentListType()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreviousDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPreviousMarkerExtra()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPreviousMarkerOffset()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 2
    .line 3
    return p0
.end method

.method public final getWasNestedInOrderedList()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 11
    .line 12
    if-nez v2, :cond_0

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    :goto_0
    add-int/2addr v0, v2

    .line 21
    mul-int/2addr v0, v1

    .line 22
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 35
    .line 36
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    add-int/2addr p0, v0

    .line 41
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousDepth:I

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->parentListType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->wasNestedInOrderedList:Z

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerExtra:F

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->previousMarkerOffset:F

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "ListEntryState(previousDepth="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", parentListType="

    .line 22
    .line 23
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", wasNestedInOrderedList="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", previousMarkerExtra="

    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", previousMarkerOffset="

    .line 46
    .line 47
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
