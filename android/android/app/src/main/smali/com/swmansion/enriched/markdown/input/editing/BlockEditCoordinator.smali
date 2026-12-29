.class public final Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;
    }
.end annotation


# instance fields
.field private final blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 8
    .line 9
    return-void
.end method

.method private final forEachLine(Ljava/lang/CharSequence;IILkotlin/jvm/functions/Function2;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/CharSequence;",
            "II",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 2
    .line 3
    .line 4
    move-result p2

    .line 5
    :goto_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-gt p2, v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-interface {p4, p2, v1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    if-ge v0, p3, :cond_0

    .line 27
    .line 28
    add-int/lit8 p2, v0, 0x1

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    return-void
.end method


# virtual methods
.method public final blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final changeDepth(Landroid/text/Editable;IIII)Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-nez v0, :cond_1

    .line 9
    .line 10
    if-lez p5, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 13
    .line 14
    .line 15
    move-result-object p5

    .line 16
    if-nez p5, :cond_0

    .line 17
    .line 18
    sget-object v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 19
    .line 20
    move-object v0, p0

    .line 21
    move-object v1, p1

    .line 22
    move v3, p2

    .line 23
    move v4, p3

    .line 24
    move v5, p4

    .line 25
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->toggleList(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z

    .line 26
    .line 27
    .line 28
    sget-object p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;->STARTED_LIST:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 29
    .line 30
    return-object p0

    .line 31
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;->NO_OP:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_1
    move-object v1, v0

    .line 35
    move-object v0, p0

    .line 36
    move-object p0, v1

    .line 37
    move-object v1, p1

    .line 38
    move v3, p2

    .line 39
    move v4, p3

    .line 40
    move v5, p4

    .line 41
    if-gez p5, :cond_2

    .line 42
    .line 43
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    if-nez p1, :cond_2

    .line 48
    .line 49
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->toggleList(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z

    .line 54
    .line 55
    .line 56
    sget-object p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;->EXITED_LIST:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 57
    .line 58
    return-object p0

    .line 59
    :cond_2
    move-object p0, v0

    .line 60
    move p1, v5

    .line 61
    invoke-virtual {p0, v1, v4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 62
    .line 63
    .line 64
    move-result p2

    .line 65
    move v3, p2

    .line 66
    :goto_0
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 67
    .line 68
    .line 69
    move-result p2

    .line 70
    if-gt v3, p2, :cond_4

    .line 71
    .line 72
    invoke-virtual {p0, v1, v3}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    invoke-virtual {p0, v3}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 77
    .line 78
    .line 79
    move-result-object p3

    .line 80
    if-eqz p3, :cond_3

    .line 81
    .line 82
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 83
    .line 84
    .line 85
    move-result p4

    .line 86
    add-int/2addr p4, p5

    .line 87
    const/4 v0, 0x0

    .line 88
    const/4 v2, 0x5

    .line 89
    invoke-static {p4, v0, v2}, Lhw3;->c(III)I

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 94
    .line 95
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 96
    .line 97
    .line 98
    move-result-object p3

    .line 99
    move v4, v3

    .line 100
    move-object v5, v1

    .line 101
    move-object v1, p3

    .line 102
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 103
    .line 104
    .line 105
    move-object v1, v5

    .line 106
    :cond_3
    if-ge p2, p1, :cond_4

    .line 107
    .line 108
    add-int/lit8 v3, p2, 0x1

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 112
    .line 113
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 114
    .line 115
    .line 116
    sget-object p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;->CHANGED:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 117
    .line 118
    return-object p0
.end method

.method public final headingLevelAtPosition(Ljava/lang/CharSequence;I)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 p1, 0x0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    return p1

    .line 12
    :cond_0
    sget-object p2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 13
    .line 14
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getHEADINGS()Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-interface {p2, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    if-eqz p2, :cond_1

    .line 27
    .line 28
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    return p0

    .line 33
    :cond_1
    return p1
.end method

.method public final lineEndOf(Ljava/lang/CharSequence;I)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {p2, p0, v0}, Lhw3;->c(III)I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    :goto_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    if-ge p0, p2, :cond_0

    .line 18
    .line 19
    invoke-interface {p1, p0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 20
    .line 21
    .line 22
    move-result p2

    .line 23
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 24
    .line 25
    .line 26
    move-result p2

    .line 27
    if-nez p2, :cond_0

    .line 28
    .line 29
    add-int/lit8 p0, p0, 0x1

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    return p0
.end method

.method public final lineStartOf(Ljava/lang/CharSequence;I)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {p2, p0, v0}, Lhw3;->c(III)I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    :goto_0
    if-lez p0, :cond_0

    .line 14
    .line 15
    add-int/lit8 p2, p0, -0x1

    .line 16
    .line 17
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineKt;->isLineBreak(C)Z

    .line 22
    .line 23
    .line 24
    move-result p2

    .line 25
    if-nez p2, :cond_0

    .line 26
    .line 27
    add-int/lit8 p0, p0, -0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    return p0
.end method

.method public final listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 p1, 0x0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 11
    .line 12
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getLIST_ITEMS()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    return-object p1
.end method

.method public final listBlockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 p1, 0x0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object p2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 12
    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getLIST_ITEMS()Ljava/util/Set;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {p2, v0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result p2

    .line 25
    if-eqz p2, :cond_0

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_0
    return-object p1
.end method

.method public final listStateAtPosition(Ljava/lang/CharSequence;ILcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/CharSequence;",
            "I",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 19
    .line 20
    new-instance p1, Li12;

    .line 21
    .line 22
    invoke-direct {p1, p0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-object p1

    .line 26
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    if-ne p1, p3, :cond_1

    .line 31
    .line 32
    sget-object p1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 33
    .line 34
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    new-instance p2, Li12;

    .line 43
    .line 44
    invoke-direct {p2, p1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return-object p2

    .line 48
    :cond_1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 49
    .line 50
    new-instance p1, Li12;

    .line 51
    .line 52
    invoke-direct {p1, p0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    return-object p1
.end method

.method public final toggleBlock(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1, p4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    if-ne v1, p2, :cond_0

    .line 18
    .line 19
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-ne v0, p3, :cond_0

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const/4 v0, 0x0

    .line 28
    :goto_0
    if-eqz v0, :cond_2

    .line 29
    .line 30
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 31
    .line 32
    invoke-virtual {p2, p4, p5, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlock(IILjava/lang/CharSequence;)V

    .line 33
    .line 34
    .line 35
    :cond_1
    move-object v6, p1

    .line 36
    goto :goto_2

    .line 37
    :cond_2
    invoke-virtual {p0, p1, p4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 38
    .line 39
    .line 40
    move-result p4

    .line 41
    move v4, p4

    .line 42
    :goto_1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 43
    .line 44
    .line 45
    move-result p4

    .line 46
    if-gt v4, p4, :cond_1

    .line 47
    .line 48
    invoke-virtual {p0, p1, v4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 49
    .line 50
    .line 51
    move-result v5

    .line 52
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 53
    .line 54
    move-object v6, p1

    .line 55
    move-object v2, p2

    .line 56
    move v3, p3

    .line 57
    invoke-virtual/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 58
    .line 59
    .line 60
    if-ge v5, p5, :cond_3

    .line 61
    .line 62
    add-int/lit8 v4, v5, 0x1

    .line 63
    .line 64
    move-object p2, v2

    .line 65
    move p3, v3

    .line 66
    move-object p1, v6

    .line 67
    goto :goto_1

    .line 68
    :cond_3
    :goto_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 69
    .line 70
    invoke-virtual {p0, v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 71
    .line 72
    .line 73
    return v0
.end method

.method public final toggleList(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1, p3}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 8
    .line 9
    .line 10
    move-result-object p3

    .line 11
    if-eqz p3, :cond_0

    .line 12
    .line 13
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 14
    .line 15
    .line 16
    move-result-object p3

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 p3, 0x0

    .line 19
    :goto_0
    const/4 v0, 0x0

    .line 20
    if-ne p3, p2, :cond_1

    .line 21
    .line 22
    const/4 p3, 0x1

    .line 23
    goto :goto_1

    .line 24
    :cond_1
    move p3, v0

    .line 25
    :goto_1
    if-eqz p3, :cond_2

    .line 26
    .line 27
    invoke-virtual {p0, p1, p4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 28
    .line 29
    .line 30
    move-result p2

    .line 31
    :goto_2
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 32
    .line 33
    .line 34
    move-result p4

    .line 35
    if-gt p2, p4, :cond_4

    .line 36
    .line 37
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 38
    .line 39
    .line 40
    move-result p4

    .line 41
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 42
    .line 43
    invoke-virtual {v0, p2, p4, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlock(IILjava/lang/CharSequence;)V

    .line 44
    .line 45
    .line 46
    if-ge p4, p5, :cond_4

    .line 47
    .line 48
    add-int/lit8 p2, p4, 0x1

    .line 49
    .line 50
    goto :goto_2

    .line 51
    :cond_2
    invoke-virtual {p0, p1, p4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 52
    .line 53
    .line 54
    move-result p4

    .line 55
    move v4, p4

    .line 56
    :goto_3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 57
    .line 58
    .line 59
    move-result p4

    .line 60
    if-gt v4, p4, :cond_4

    .line 61
    .line 62
    invoke-virtual {p0, p1, v4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 63
    .line 64
    .line 65
    move-result v5

    .line 66
    invoke-virtual {p0, v4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 67
    .line 68
    .line 69
    move-result-object p4

    .line 70
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 71
    .line 72
    if-eqz p4, :cond_3

    .line 73
    .line 74
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 75
    .line 76
    .line 77
    move-result p4

    .line 78
    move v3, p4

    .line 79
    :goto_4
    move-object v6, p1

    .line 80
    move-object v2, p2

    .line 81
    goto :goto_5

    .line 82
    :cond_3
    move v3, v0

    .line 83
    goto :goto_4

    .line 84
    :goto_5
    invoke-virtual/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V

    .line 85
    .line 86
    .line 87
    if-ge v5, p5, :cond_5

    .line 88
    .line 89
    add-int/lit8 v4, v5, 0x1

    .line 90
    .line 91
    move-object p2, v2

    .line 92
    move-object p1, v6

    .line 93
    goto :goto_3

    .line 94
    :cond_4
    move-object v6, p1

    .line 95
    :cond_5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 96
    .line 97
    invoke-virtual {p0, v6}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 98
    .line 99
    .line 100
    return p3
.end method
