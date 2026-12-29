.class public final Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;
    }
.end annotation


# instance fields
.field private final ranges:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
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
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit$lambda$0(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final adjustForEdit$lambda$0(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 9
    .line 10
    if-eq p0, v0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    return p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return p0
.end method

.method private final coalesceAdjacentSameTypeRanges()V
    .locals 6

    .line 1
    const/4 v0, 0x0

    .line 2
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 3
    .line 4
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-ge v0, v1, :cond_2

    .line 9
    .line 10
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 11
    .line 12
    invoke-interface {v1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 17
    .line 18
    add-int/lit8 v0, v0, 0x1

    .line 19
    .line 20
    move v2, v0

    .line 21
    :goto_0
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 22
    .line 23
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    if-ge v2, v3, :cond_0

    .line 28
    .line 29
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 30
    .line 31
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    check-cast v3, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 36
    .line 37
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-gt v3, v4, :cond_0

    .line 46
    .line 47
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 48
    .line 49
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    check-cast v3, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 54
    .line 55
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 56
    .line 57
    .line 58
    move-result-object v4

    .line 59
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    if-ne v4, v5, :cond_1

    .line 64
    .line 65
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    if-eqz v4, :cond_1

    .line 78
    .line 79
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 80
    .line 81
    .line 82
    move-result v4

    .line 83
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    invoke-static {v4, v3}, Ljava/lang/Math;->max(II)I

    .line 88
    .line 89
    .line 90
    move-result v3

    .line 91
    invoke-virtual {v1, v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->setEnd(I)V

    .line 92
    .line 93
    .line 94
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 95
    .line 96
    invoke-interface {v3, v2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    goto :goto_0

    .line 100
    :cond_1
    add-int/lit8 v2, v2, 0x1

    .line 101
    .line 102
    goto :goto_0

    .line 103
    :cond_2
    return-void
.end method


# virtual methods
.method public final addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    new-instance v2, Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 15
    .line 16
    .line 17
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 18
    .line 19
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    const/4 v4, 0x0

    .line 24
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    if-eqz v5, :cond_1

    .line 29
    .line 30
    add-int/lit8 v5, v4, 0x1

    .line 31
    .line 32
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v6

    .line 36
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 37
    .line 38
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 39
    .line 40
    .line 41
    move-result-object v7

    .line 42
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 43
    .line 44
    .line 45
    move-result-object v8

    .line 46
    if-ne v7, v8, :cond_0

    .line 47
    .line 48
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 49
    .line 50
    .line 51
    move-result v7

    .line 52
    if-gt v7, v1, :cond_0

    .line 53
    .line 54
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 55
    .line 56
    .line 57
    move-result v7

    .line 58
    if-lt v7, v0, :cond_0

    .line 59
    .line 60
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 61
    .line 62
    .line 63
    move-result v7

    .line 64
    invoke-static {v0, v7}, Ljava/lang/Math;->min(II)I

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 69
    .line 70
    .line 71
    move-result v6

    .line 72
    invoke-static {v1, v6}, Ljava/lang/Math;->max(II)I

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    invoke-interface {v2, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    :cond_0
    move v4, v5

    .line 84
    goto :goto_0

    .line 85
    :cond_1
    invoke-static {v2}, Lp20;->N(Ljava/lang/Iterable;)Ljava/util/List;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 90
    .line 91
    .line 92
    move-result-object v2

    .line 93
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 94
    .line 95
    .line 96
    move-result v3

    .line 97
    if-eqz v3, :cond_2

    .line 98
    .line 99
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v3

    .line 103
    check-cast v3, Ljava/lang/Number;

    .line 104
    .line 105
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 106
    .line 107
    .line 108
    move-result v3

    .line 109
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 110
    .line 111
    invoke-interface {v4, v3}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    goto :goto_1

    .line 115
    :cond_2
    new-instance v2, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 116
    .line 117
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 118
    .line 119
    .line 120
    move-result-object v3

    .line 121
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-direct {v2, v3, v0, v1, p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 126
    .line 127
    .line 128
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 129
    .line 130
    invoke-static {p1, v0}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustmentKt;->sortedInsertionIndex(Ljava/util/List;I)I

    .line 131
    .line 132
    .line 133
    move-result p1

    .line 134
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 135
    .line 136
    invoke-interface {p0, p1, v2}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 137
    .line 138
    .line 139
    return-void
.end method

.method public final adjustForEdit(III)V
    .locals 9

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 4
    .line 5
    new-instance v5, Lp2;

    .line 6
    .line 7
    const/16 v2, 0x13

    .line 8
    .line 9
    invoke-direct {v5, v2}, Lp2;-><init>(B)V

    .line 10
    .line 11
    .line 12
    const/16 v7, 0x20

    .line 13
    .line 14
    const/4 v8, 0x0

    .line 15
    const/4 v6, 0x0

    .line 16
    move v2, p1

    .line 17
    move v3, p2

    .line 18
    move v4, p3

    .line 19
    invoke-static/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit$default(Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;Ljava/util/List;IIILkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->coalesceAdjacentSameTypeRanges()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final clearAll()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getAllRanges()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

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

.method public final isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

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

.method public final isStyleActiveInRange(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    return v0

    .line 16
    :cond_0
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_2

    .line 25
    .line 26
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 31
    .line 32
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    if-ne v2, p1, :cond_1

    .line 37
    .line 38
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    if-ge v2, p3, :cond_1

    .line 43
    .line 44
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-le v1, p2, :cond_1

    .line 49
    .line 50
    const/4 p0, 0x1

    .line 51
    return p0

    .line 52
    :cond_2
    return v0
.end method

.method public final isToggleBlocked(Lcom/swmansion/enriched/markdown/input/model/StyleType;ILjava/util/Set;)Z
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            "I",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;)Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p3}, Ljava/util/Set;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    return v1

    .line 15
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-eqz p1, :cond_1

    .line 20
    .line 21
    return v1

    .line 22
    :cond_1
    invoke-interface {p3}, Ljava/util/Collection;->isEmpty()Z

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-eqz p1, :cond_2

    .line 27
    .line 28
    return v1

    .line 29
    :cond_2
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    :cond_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result p3

    .line 37
    if-eqz p3, :cond_4

    .line 38
    .line 39
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p3

    .line 43
    check-cast p3, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 44
    .line 45
    invoke-virtual {p0, p3, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 46
    .line 47
    .line 48
    move-result p3

    .line 49
    if-eqz p3, :cond_3

    .line 50
    .line 51
    const/4 p0, 0x1

    .line 52
    return p0

    .line 53
    :cond_4
    return v1
.end method

.method public final rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    :cond_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    move-object v1, v0

    .line 21
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 22
    .line 23
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    if-ne v2, p1, :cond_0

    .line 28
    .line 29
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-lt p2, v2, :cond_0

    .line 34
    .line 35
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-ge p2, v1, :cond_0

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    const/4 v0, 0x0

    .line 43
    :goto_0
    check-cast v0, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 44
    .line 45
    return-object v0
.end method

.method public final removeRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/List;->remove(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final removeType(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    new-instance v1, Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 12
    .line 13
    .line 14
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 15
    .line 16
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    const/4 v3, 0x0

    .line 21
    move v4, v3

    .line 22
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result v5

    .line 26
    if-eqz v5, :cond_2

    .line 27
    .line 28
    add-int/lit8 v5, v4, 0x1

    .line 29
    .line 30
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v6

    .line 34
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 35
    .line 36
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 37
    .line 38
    .line 39
    move-result-object v7

    .line 40
    if-ne v7, p1, :cond_1

    .line 41
    .line 42
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 43
    .line 44
    .line 45
    move-result v7

    .line 46
    if-le v7, p2, :cond_1

    .line 47
    .line 48
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 49
    .line 50
    .line 51
    move-result v7

    .line 52
    if-ge v7, p3, :cond_1

    .line 53
    .line 54
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    invoke-interface {v1, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 62
    .line 63
    .line 64
    move-result v4

    .line 65
    if-ge v4, p2, :cond_0

    .line 66
    .line 67
    new-instance v4, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 68
    .line 69
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 70
    .line 71
    .line 72
    move-result v7

    .line 73
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    invoke-direct {v4, p1, v7, p2, v8}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 78
    .line 79
    .line 80
    invoke-interface {v0, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    :cond_0
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    if-le v4, p3, :cond_1

    .line 88
    .line 89
    new-instance v4, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 90
    .line 91
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 92
    .line 93
    .line 94
    move-result v7

    .line 95
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v6

    .line 99
    invoke-direct {v4, p1, p3, v7, v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-interface {v0, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    :cond_1
    move v4, v5

    .line 106
    goto :goto_0

    .line 107
    :cond_2
    invoke-static {v1}, Lp20;->N(Ljava/lang/Iterable;)Ljava/util/List;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 116
    .line 117
    .line 118
    move-result p2

    .line 119
    if-eqz p2, :cond_3

    .line 120
    .line 121
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object p2

    .line 125
    check-cast p2, Ljava/lang/Number;

    .line 126
    .line 127
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 128
    .line 129
    .line 130
    move-result p2

    .line 131
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 132
    .line 133
    invoke-interface {p3, p2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    goto :goto_1

    .line 137
    :cond_3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 138
    .line 139
    .line 140
    move-result p1

    .line 141
    :goto_2
    if-ge v3, p1, :cond_4

    .line 142
    .line 143
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p2

    .line 147
    add-int/lit8 v3, v3, 0x1

    .line 148
    .line 149
    check-cast p2, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 150
    .line 151
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 152
    .line 153
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 154
    .line 155
    .line 156
    move-result v1

    .line 157
    invoke-static {p3, v1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustmentKt;->sortedInsertionIndex(Ljava/util/List;I)I

    .line 158
    .line 159
    .line 160
    move-result p3

    .line 161
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 162
    .line 163
    invoke-interface {v1, p3, p2}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    goto :goto_2

    .line 167
    :cond_4
    return-void
.end method

.method public final selectionAdjustedForAtomicLinks(II)Li12;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II)",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eq p1, p2, :cond_3

    .line 3
    .line 4
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 5
    .line 6
    invoke-virtual {p0, v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    invoke-static {p1, v2}, Ljava/lang/Math;->min(II)I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move v2, p1

    .line 22
    :goto_0
    if-lez p2, :cond_1

    .line 23
    .line 24
    add-int/lit8 v3, p2, -0x1

    .line 25
    .line 26
    invoke-virtual {p0, v1, v3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    if-eqz p0, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    invoke-static {p2, p0}, Ljava/lang/Math;->max(II)I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    goto :goto_1

    .line 41
    :cond_1
    move p0, p2

    .line 42
    :goto_1
    if-ne v2, p1, :cond_2

    .line 43
    .line 44
    if-ne p0, p2, :cond_2

    .line 45
    .line 46
    return-object v0

    .line 47
    :cond_2
    new-instance p1, Li12;

    .line 48
    .line 49
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    return-object p1

    .line 61
    :cond_3
    sget-object p2, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 62
    .line 63
    invoke-virtual {p0, p2, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    if-eqz p0, :cond_4

    .line 68
    .line 69
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 70
    .line 71
    .line 72
    move-result p2

    .line 73
    if-le p1, p2, :cond_4

    .line 74
    .line 75
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 76
    .line 77
    .line 78
    move-result p2

    .line 79
    if-ge p1, p2, :cond_4

    .line 80
    .line 81
    new-instance p1, Li12;

    .line 82
    .line 83
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 84
    .line 85
    .line 86
    move-result p2

    .line 87
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 92
    .line 93
    .line 94
    move-result p0

    .line 95
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 100
    .line 101
    .line 102
    return-object p1

    .line 103
    :cond_4
    return-object v0
.end method

.method public final setRanges(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->ranges:Ljava/util/List;

    .line 10
    .line 11
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$setRanges$$inlined$sortedBy$1;

    .line 12
    .line 13
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$setRanges$$inlined$sortedBy$1;-><init>()V

    .line 14
    .line 15
    .line 16
    invoke-static {p1, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-interface {p0, p1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final toggleStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/util/Set;)Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            "II",
            "Ljava/util/Set<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;)",
            "Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-ge p2, p3, :cond_2

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->removeType(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V

    .line 16
    .line 17
    .line 18
    goto :goto_1

    .line 19
    :cond_0
    invoke-interface {p4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object p4

    .line 23
    :goto_0
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 34
    .line 35
    invoke-virtual {p0, v1, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->removeType(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    new-instance v2, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 40
    .line 41
    const/16 v7, 0x8

    .line 42
    .line 43
    const/4 v8, 0x0

    .line 44
    const/4 v6, 0x0

    .line 45
    move-object v3, p1

    .line 46
    move v4, p2

    .line 47
    move v5, p3

    .line 48
    invoke-direct/range {v2 .. v8}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0, v2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->addRange(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 52
    .line 53
    .line 54
    :cond_2
    :goto_1
    if-eqz v0, :cond_3

    .line 55
    .line 56
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;->WAS_ACTIVE:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;

    .line 57
    .line 58
    return-object p0

    .line 59
    :cond_3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;->WAS_INACTIVE:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;

    .line 60
    .line 61
    return-object p0
.end method
