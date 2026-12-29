.class public final Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final ranges:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit$lambda$4(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final adjustForEdit$lambda$1(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLength()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x1

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method

.method private static final adjustForEdit$lambda$3(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method private static final adjustForEdit$lambda$4(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit$lambda$3(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit$lambda$1(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(IILcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlocksOverlapping$lambda$0(IILcom/swmansion/enriched/markdown/input/model/BlockRange;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final paragraphBounds(IILjava/lang/CharSequence;)Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/lang/CharSequence;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x0

    .line 2
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    new-instance p0, Li12;

    .line 13
    .line 14
    invoke-direct {p0, v0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-static {p1, p0, v0}, Lhw3;->c(III)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    invoke-static {p2, p0, p1}, Lhw3;->c(III)I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    :goto_0
    const/16 p2, 0xa

    .line 35
    .line 36
    if-lez p0, :cond_1

    .line 37
    .line 38
    add-int/lit8 v0, p0, -0x1

    .line 39
    .line 40
    invoke-interface {p3, v0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    if-eq v0, p2, :cond_1

    .line 45
    .line 46
    add-int/lit8 p0, p0, -0x1

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_1
    :goto_1
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-ge p1, v0, :cond_2

    .line 54
    .line 55
    invoke-interface {p3, p1}, Ljava/lang/CharSequence;->charAt(I)C

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    if-eq v0, p2, :cond_2

    .line 60
    .line 61
    add-int/lit8 p1, p1, 0x1

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_2
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    new-instance p2, Li12;

    .line 73
    .line 74
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    return-object p2
.end method

.method private final recomputeListMetadata()V
    .locals 9

    .line 1
    const/4 v0, 0x7

    .line 2
    new-array v1, v0, [I

    .line 3
    .line 4
    new-array v2, v0, [Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 7
    .line 8
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const/4 v3, -0x2

    .line 13
    const/4 v4, -0x1

    .line 14
    :cond_0
    move v5, v4

    .line 15
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v6

    .line 19
    if-eqz v6, :cond_5

    .line 20
    .line 21
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v6

    .line 25
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 26
    .line 27
    sget-object v7, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 28
    .line 29
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getLIST_ITEMS()Ljava/util/Set;

    .line 30
    .line 31
    .line 32
    move-result-object v7

    .line 33
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 34
    .line 35
    .line 36
    move-result-object v8

    .line 37
    invoke-interface {v7, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v7

    .line 41
    if-eqz v7, :cond_0

    .line 42
    .line 43
    const/4 v7, 0x0

    .line 44
    if-ltz v5, :cond_1

    .line 45
    .line 46
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 47
    .line 48
    .line 49
    move-result v8

    .line 50
    add-int/lit8 v3, v3, 0x1

    .line 51
    .line 52
    if-ne v8, v3, :cond_1

    .line 53
    .line 54
    add-int/lit8 v5, v5, 0x1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    invoke-static {v1, v7, v0, v7}, Ljava/util/Arrays;->fill([IIII)V

    .line 58
    .line 59
    .line 60
    invoke-static {v2, v7, v0}, Lbb;->p([Ljava/lang/Object;II)V

    .line 61
    .line 62
    .line 63
    move v5, v7

    .line 64
    :goto_1
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 65
    .line 66
    .line 67
    move-result v3

    .line 68
    if-le v3, v5, :cond_2

    .line 69
    .line 70
    invoke-virtual {v6, v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setLevel(I)V

    .line 71
    .line 72
    .line 73
    :cond_2
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 74
    .line 75
    .line 76
    move-result v3

    .line 77
    add-int/lit8 v5, v3, 0x1

    .line 78
    .line 79
    :goto_2
    if-ge v5, v0, :cond_3

    .line 80
    .line 81
    aput v7, v1, v5

    .line 82
    .line 83
    const/4 v8, 0x0

    .line 84
    aput-object v8, v2, v5

    .line 85
    .line 86
    add-int/lit8 v5, v5, 0x1

    .line 87
    .line 88
    goto :goto_2

    .line 89
    :cond_3
    aget-object v5, v2, v3

    .line 90
    .line 91
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 92
    .line 93
    .line 94
    move-result-object v8

    .line 95
    if-eq v5, v8, :cond_4

    .line 96
    .line 97
    aput v7, v1, v3

    .line 98
    .line 99
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 100
    .line 101
    .line 102
    move-result-object v5

    .line 103
    aput-object v5, v2, v3

    .line 104
    .line 105
    :cond_4
    aget v5, v1, v3

    .line 106
    .line 107
    add-int/lit8 v5, v5, 0x1

    .line 108
    .line 109
    aput v5, v1, v3

    .line 110
    .line 111
    invoke-virtual {v6, v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setOrdinal(I)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 115
    .line 116
    .line 117
    move-result v3

    .line 118
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 119
    .line 120
    .line 121
    move-result v5

    .line 122
    goto :goto_0

    .line 123
    :cond_5
    return-void
.end method

.method private final removeBlocksOverlapping(II)V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 2
    .line 3
    new-instance v0, Lqj;

    .line 4
    .line 5
    invoke-direct {v0, p1, p2}, Lqj;-><init>(II)V

    .line 6
    .line 7
    .line 8
    invoke-static {p0, v0}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final removeBlocksOverlapping$lambda$0(IILcom/swmansion/enriched/markdown/input/model/BlockRange;)Z
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-le v0, p0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-lt v0, p1, :cond_1

    .line 15
    .line 16
    :cond_0
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLength()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_2

    .line 21
    .line 22
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    if-gt p0, p2, :cond_2

    .line 27
    .line 28
    if-gt p2, p1, :cond_2

    .line 29
    .line 30
    :cond_1
    const/4 p0, 0x1

    .line 31
    return p0

    .line 32
    :cond_2
    const/4 p0, 0x0

    .line 33
    return p0
.end method


# virtual methods
.method public final adjustForEdit(III)V
    .locals 12

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    if-eqz p3, :cond_8

    .line 4
    .line 5
    :cond_0
    add-int v8, p1, p2

    .line 6
    .line 7
    sub-int v9, p3, p2

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 10
    .line 11
    new-instance v10, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    :cond_1
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    if-eqz v3, :cond_2

    .line 25
    .line 26
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    move-object v4, v3

    .line 31
    check-cast v4, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 32
    .line 33
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLength()I

    .line 34
    .line 35
    .line 36
    move-result v5

    .line 37
    if-nez v5, :cond_1

    .line 38
    .line 39
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 40
    .line 41
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-interface {v5, v4}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v4

    .line 53
    if-eqz v4, :cond_1

    .line 54
    .line 55
    invoke-virtual {v10, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 60
    .line 61
    new-instance v3, Lp2;

    .line 62
    .line 63
    const/4 v4, 0x1

    .line 64
    invoke-direct {v3, v4}, Lp2;-><init>(B)V

    .line 65
    .line 66
    .line 67
    invoke-static {v1, v3}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 68
    .line 69
    .line 70
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 71
    .line 72
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    :cond_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 77
    .line 78
    .line 79
    move-result v3

    .line 80
    if-eqz v3, :cond_4

    .line 81
    .line 82
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v3

    .line 86
    move-object v4, v3

    .line 87
    check-cast v4, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 88
    .line 89
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 90
    .line 91
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 92
    .line 93
    .line 94
    move-result-object v5

    .line 95
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 96
    .line 97
    .line 98
    move-result-object v6

    .line 99
    invoke-interface {v5, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v5

    .line 103
    if-eqz v5, :cond_3

    .line 104
    .line 105
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 106
    .line 107
    .line 108
    move-result v5

    .line 109
    if-lt v5, p1, :cond_3

    .line 110
    .line 111
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 112
    .line 113
    .line 114
    move-result v4

    .line 115
    if-ne v4, v8, :cond_3

    .line 116
    .line 117
    goto :goto_1

    .line 118
    :cond_4
    const/4 v3, 0x0

    .line 119
    :goto_1
    move-object v11, v3

    .line 120
    check-cast v11, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 121
    .line 122
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;

    .line 123
    .line 124
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 125
    .line 126
    new-instance v6, Lp2;

    .line 127
    .line 128
    const/4 v3, 0x2

    .line 129
    invoke-direct {v6, v3}, Lp2;-><init>(B)V

    .line 130
    .line 131
    .line 132
    new-instance v7, Lp2;

    .line 133
    .line 134
    const/4 v3, 0x3

    .line 135
    invoke-direct {v7, v3}, Lp2;-><init>(B)V

    .line 136
    .line 137
    .line 138
    move v3, p1

    .line 139
    move v4, p2

    .line 140
    move v5, p3

    .line 141
    invoke-virtual/range {v1 .. v7}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit(Ljava/util/List;IIILkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 145
    .line 146
    .line 147
    move-result v1

    .line 148
    const/4 v3, 0x0

    .line 149
    :cond_5
    :goto_2
    if-ge v3, v1, :cond_7

    .line 150
    .line 151
    invoke-virtual {v10, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v4

    .line 155
    add-int/lit8 v3, v3, 0x1

    .line 156
    .line 157
    check-cast v4, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 158
    .line 159
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 160
    .line 161
    .line 162
    move-result v5

    .line 163
    if-le v5, p1, :cond_6

    .line 164
    .line 165
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 166
    .line 167
    .line 168
    move-result v5

    .line 169
    if-lt v5, v8, :cond_5

    .line 170
    .line 171
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 172
    .line 173
    .line 174
    move-result v5

    .line 175
    add-int/2addr v5, v9

    .line 176
    invoke-virtual {v4, v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setStart(I)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 180
    .line 181
    .line 182
    move-result v5

    .line 183
    invoke-virtual {v4, v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setEnd(I)V

    .line 184
    .line 185
    .line 186
    :cond_6
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 187
    .line 188
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 189
    .line 190
    .line 191
    move-result v6

    .line 192
    invoke-static {v5, v6}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustmentKt;->sortedInsertionIndex(Ljava/util/List;I)I

    .line 193
    .line 194
    .line 195
    move-result v6

    .line 196
    invoke-interface {v5, v6, v4}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 197
    .line 198
    .line 199
    goto :goto_2

    .line 200
    :cond_7
    if-eqz v11, :cond_8

    .line 201
    .line 202
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 203
    .line 204
    invoke-interface {v1, v11}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    move-result v1

    .line 208
    if-nez v1, :cond_8

    .line 209
    .line 210
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 211
    .line 212
    invoke-static {v8, p1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustmentKt;->sortedInsertionIndex(Ljava/util/List;I)I

    .line 213
    .line 214
    .line 215
    move-result v9

    .line 216
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 217
    .line 218
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 219
    .line 220
    .line 221
    move-result-object v1

    .line 222
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 223
    .line 224
    .line 225
    move-result v4

    .line 226
    const/16 v6, 0x10

    .line 227
    .line 228
    const/4 v7, 0x0

    .line 229
    const/4 v5, 0x0

    .line 230
    move v3, p1

    .line 231
    move v2, p1

    .line 232
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 233
    .line 234
    .line 235
    invoke-interface {v8, v9, v0}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 236
    .line 237
    .line 238
    :cond_8
    return-void
.end method

.method public final blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    add-int/lit8 v0, v0, -0x1

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    :goto_0
    if-gt v1, v0, :cond_2

    .line 11
    .line 12
    add-int v2, v1, v0

    .line 13
    .line 14
    ushr-int/lit8 v2, v2, 0x1

    .line 15
    .line 16
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 17
    .line 18
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    check-cast v3, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 23
    .line 24
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    if-ge v3, p1, :cond_0

    .line 29
    .line 30
    add-int/lit8 v1, v2, 0x1

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    if-le v3, p1, :cond_1

    .line 34
    .line 35
    add-int/lit8 v0, v2, -0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 39
    .line 40
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 45
    .line 46
    return-object p0

    .line 47
    :cond_2
    const/4 p0, 0x0

    .line 48
    return-object p0
.end method

.method public final clearAll()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final clipToLine(ILjava/lang/CharSequence;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->blockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-direct {p0, p1, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->paragraphBounds(IILjava/lang/CharSequence;)Li12;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Ljava/lang/Number;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-le p1, p0, :cond_0

    .line 27
    .line 28
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setEnd(I)V

    .line 29
    .line 30
    .line 31
    :cond_0
    return-void
.end method

.method public final getAllRanges()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {p0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final normalizeToLineBounds(Ljava/lang/CharSequence;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/List;->listIterator()Ljava/util/ListIterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const/4 v1, -0x1

    .line 20
    :goto_0
    invoke-interface {v0}, Ljava/util/ListIterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    if-eqz v2, :cond_4

    .line 25
    .line 26
    invoke-interface {v0}, Ljava/util/ListIterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    check-cast v2, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 31
    .line 32
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    invoke-direct {p0, v3, v4, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->paragraphBounds(IILjava/lang/CharSequence;)Li12;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    iget-object v4, v3, Li12;->W:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast v4, Ljava/lang/Number;

    .line 47
    .line 48
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v3, Ljava/lang/Number;

    .line 55
    .line 56
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-ne v3, v4, :cond_1

    .line 61
    .line 62
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 63
    .line 64
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 69
    .line 70
    .line 71
    move-result-object v6

    .line 72
    invoke-interface {v5, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-eqz v5, :cond_2

    .line 77
    .line 78
    :cond_1
    if-gt v4, v1, :cond_3

    .line 79
    .line 80
    :cond_2
    invoke-interface {v0}, Ljava/util/ListIterator;->remove()V

    .line 81
    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_3
    invoke-virtual {v2, v4}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setStart(I)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->setEnd(I)V

    .line 88
    .line 89
    .line 90
    move v1, v3

    .line 91
    goto :goto_0

    .line 92
    :cond_4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->recomputeListMetadata()V

    .line 93
    .line 94
    .line 95
    return-void
.end method

.method public final removeBlock(IILjava/lang/CharSequence;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->paragraphBounds(IILjava/lang/CharSequence;)Li12;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    iget-object p2, p1, Li12;->W:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p2, Ljava/lang/Number;

    .line 11
    .line 12
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 13
    .line 14
    .line 15
    move-result p2

    .line 16
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p1, Ljava/lang/Number;

    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    invoke-direct {p0, p2, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlocksOverlapping(II)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final setBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIILjava/lang/CharSequence;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p3, p4, p5}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->paragraphBounds(IILjava/lang/CharSequence;)Li12;

    .line 8
    .line 9
    .line 10
    move-result-object p3

    .line 11
    iget-object p4, p3, Li12;->W:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p4, Ljava/lang/Number;

    .line 14
    .line 15
    invoke-virtual {p4}, Ljava/lang/Number;->intValue()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    iget-object p3, p3, Li12;->X:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p3, Ljava/lang/Number;

    .line 22
    .line 23
    invoke-virtual {p3}, Ljava/lang/Number;->intValue()I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    invoke-direct {p0, v2, v3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->removeBlocksOverlapping(II)V

    .line 28
    .line 29
    .line 30
    if-lt v3, v2, :cond_1

    .line 31
    .line 32
    if-ne v3, v2, :cond_0

    .line 33
    .line 34
    sget-object p3, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 35
    .line 36
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 37
    .line 38
    .line 39
    move-result-object p3

    .line 40
    invoke-interface {p3, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result p3

    .line 44
    if-eqz p3, :cond_1

    .line 45
    .line 46
    :cond_0
    new-instance v0, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 47
    .line 48
    const/16 v6, 0x10

    .line 49
    .line 50
    const/4 v7, 0x0

    .line 51
    const/4 v5, 0x0

    .line 52
    move-object v1, p1

    .line 53
    move v4, p2

    .line 54
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 55
    .line 56
    .line 57
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 58
    .line 59
    invoke-static {p0, v2}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustmentKt;->sortedInsertionIndex(Ljava/util/List;I)I

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    invoke-interface {p0, p1, v0}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    :cond_1
    return-void
.end method

.method public final setRanges(Ljava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->ranges:Ljava/util/List;

    .line 10
    .line 11
    new-instance v1, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore$setRanges$$inlined$sortedBy$1;

    .line 12
    .line 13
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore$setRanges$$inlined$sortedBy$1;-><init>()V

    .line 14
    .line 15
    .line 16
    invoke-static {p1, v1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-interface {v0, p1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->recomputeListMetadata()V

    .line 24
    .line 25
    .line 26
    return-void
.end method
