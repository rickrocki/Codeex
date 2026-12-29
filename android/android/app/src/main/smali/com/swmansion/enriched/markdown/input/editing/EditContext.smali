.class public final Lcom/swmansion/enriched/markdown/input/editing/EditContext;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final deletedLength:I

.field private final editStart:I

.field private final insertedLength:I

.field private final pendingStyleRemovals:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation
.end field

.field private final pendingStyles:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation
.end field

.field private final preEditSelectionEnd:I

.field private final preEditSelectionStart:I

.field private final preEditText:Ljava/lang/String;


# direct methods
.method public constructor <init>(IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(III",
            "Ljava/lang/String;",
            "II",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 14
    .line 15
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 16
    .line 17
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 18
    .line 19
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 20
    .line 21
    iput p5, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 22
    .line 23
    iput p6, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 24
    .line 25
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 26
    .line 27
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/editing/EditContext;IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/editing/EditContext;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget p6, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 48
    .line 49
    :cond_7
    move-object p9, p7

    .line 50
    move-object p10, p8

    .line 51
    move p7, p5

    .line 52
    move p8, p6

    .line 53
    move p5, p3

    .line 54
    move-object p6, p4

    .line 55
    move p3, p1

    .line 56
    move p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->copy(IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;)Lcom/swmansion/enriched/markdown/input/editing/EditContext;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;)Lcom/swmansion/enriched/markdown/input/editing/EditContext;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(III",
            "Ljava/lang/String;",
            "II",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;)",
            "Lcom/swmansion/enriched/markdown/input/editing/EditContext;"
        }
    .end annotation

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;-><init>(IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 21
    .line 22
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 28
    .line 29
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 30
    .line 31
    if-eq v1, v3, :cond_4

    .line 32
    .line 33
    return v2

    .line 34
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 35
    .line 36
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 37
    .line 38
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-nez v1, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 46
    .line 47
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 48
    .line 49
    if-eq v1, v3, :cond_6

    .line 50
    .line 51
    return v2

    .line 52
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 53
    .line 54
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 55
    .line 56
    if-eq v1, v3, :cond_7

    .line 57
    .line 58
    return v2

    .line 59
    :cond_7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 60
    .line 61
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 62
    .line 63
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-nez v1, :cond_8

    .line 68
    .line 69
    return v2

    .line 70
    :cond_8
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 71
    .line 72
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 73
    .line 74
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result p0

    .line 78
    if-nez p0, :cond_9

    .line 79
    .line 80
    return v2

    .line 81
    :cond_9
    return v0
.end method

.method public final getDeletedLength()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 2
    .line 3
    return p0
.end method

.method public final getEditStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 2
    .line 3
    return p0
.end method

.method public final getInsertedLength()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPendingStyleRemovals()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingStyles()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreEditSelectionEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPreEditSelectionStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPreEditText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 35
    .line 36
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 41
    .line 42
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    add-int/2addr v2, v0

    .line 47
    mul-int/2addr v2, v1

    .line 48
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 49
    .line 50
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    add-int/2addr p0, v2

    .line 55
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 10

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->editStart:I

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->deletedLength:I

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->insertedLength:I

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditText:Ljava/lang/String;

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionStart:I

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->preEditSelectionEnd:I

    .line 12
    .line 13
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyles:Ljava/util/Set;

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;->pendingStyleRemovals:Ljava/util/Set;

    .line 16
    .line 17
    const-string v7, ", deletedLength="

    .line 18
    .line 19
    const-string v8, ", insertedLength="

    .line 20
    .line 21
    const-string v9, "EditContext(editStart="

    .line 22
    .line 23
    invoke-static {v9, v7, v0, v1, v8}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v1, ", preEditText="

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v1, ", preEditSelectionStart="

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, ", preEditSelectionEnd="

    .line 44
    .line 45
    const-string v2, ", pendingStyles="

    .line 46
    .line 47
    invoke-static {v0, v4, v1, v5, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, ", pendingStyleRemovals="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string p0, ")"

    .line 62
    .line 63
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    return-object p0
.end method
