.class public final Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;
    }
.end annotation


# instance fields
.field private activeEnd:I

.field private activeIndicator:Ljava/lang/String;

.field private activeStart:I

.field private activeText:Ljava/lang/String;

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

.field private indicators:Ljava/util/LinkedHashSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashSet<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 8
    .line 9
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 15
    .line 16
    const/4 p1, -0x1

    .line 17
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeStart:I

    .line 18
    .line 19
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeEnd:I

    .line 20
    .line 21
    const-string p1, ""

    .line 22
    .line 23
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeText:Ljava/lang/String;

    .line 24
    .line 25
    return-void
.end method

.method public static synthetic clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 7
    .line 8
    if-eqz p3, :cond_1

    .line 9
    .line 10
    const/4 p2, 0x0

    .line 11
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear(ZLjava/lang/String;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method private final detectCandidate(Ljava/lang/String;I)Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/AbstractCollection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-nez v0, :cond_2

    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/input/detection/WordsUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/input/detection/WordsUtils;

    .line 11
    .line 12
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/input/detection/WordsUtils;->tokenStart(Ljava/lang/String;I)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p1, v0, p2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 21
    .line 22
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    :cond_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    if-eqz v3, :cond_1

    .line 31
    .line 32
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    move-object v4, v3

    .line 37
    check-cast v4, Ljava/lang/String;

    .line 38
    .line 39
    const/4 v5, 0x0

    .line 40
    invoke-static {p1, v4, v5}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 41
    .line 42
    .line 43
    move-result v4

    .line 44
    if-eqz v4, :cond_0

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    move-object v3, v1

    .line 48
    :goto_0
    check-cast v3, Ljava/lang/String;

    .line 49
    .line 50
    if-eqz v3, :cond_2

    .line 51
    .line 52
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 53
    .line 54
    sget-object v2, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 55
    .line 56
    invoke-virtual {p0, v2, v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    if-eqz p0, :cond_3

    .line 61
    .line 62
    :cond_2
    return-object v1

    .line 63
    :cond_3
    new-instance p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;

    .line 64
    .line 65
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    invoke-virtual {p1, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-direct {p0, v3, v0, p2, p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;-><init>(Ljava/lang/String;IILjava/lang/String;)V

    .line 74
    .line 75
    .line 76
    return-object p0
.end method


# virtual methods
.method public final clear(ZLjava/lang/String;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(Z",
            "Ljava/lang/String;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/editing/MentionEvent;",
            ">;"
        }
    .end annotation

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 4
    .line 5
    :cond_0
    const/4 v0, 0x0

    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 7
    .line 8
    const/4 v0, -0x1

    .line 9
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeStart:I

    .line 10
    .line 11
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeEnd:I

    .line 12
    .line 13
    const-string v0, ""

    .line 14
    .line 15
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeText:Ljava/lang/String;

    .line 16
    .line 17
    if-eqz p1, :cond_1

    .line 18
    .line 19
    if-eqz p2, :cond_1

    .line 20
    .line 21
    new-instance p0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;

    .line 22
    .line 23
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0

    .line 31
    :cond_1
    sget-object p0, Lvk0;->W:Lvk0;

    .line 32
    .line 33
    return-object p0
.end method

.method public final containsIndicator(Ljava/lang/String;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public final getCurrentEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeEnd:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCurrentIndicator()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCurrentStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeStart:I

    .line 2
    .line 3
    return p0
.end method

.method public final isActive()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public final setIndicators(Ljava/util/List;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/editing/MentionEvent;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    .line 7
    .line 8
    .line 9
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 10
    .line 11
    invoke-virtual {v0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    sget-object p0, Lvk0;->W:Lvk0;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 21
    .line 22
    new-instance p1, Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 25
    .line 26
    .line 27
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 28
    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->indicators:Ljava/util/LinkedHashSet;

    .line 32
    .line 33
    invoke-virtual {v1, v0}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-nez v1, :cond_1

    .line 38
    .line 39
    const/4 v1, 0x1

    .line 40
    const/4 v2, 0x0

    .line 41
    const/4 v3, 0x0

    .line 42
    invoke-static {p0, v3, v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-interface {p1, p0}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    .line 47
    .line 48
    .line 49
    :cond_1
    return-object p1
.end method

.method public final update(Ljava/lang/String;II)Ljava/util/List;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "II)",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/editing/MentionEvent;",
            ">;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x3

    .line 2
    const/4 v1, 0x0

    .line 3
    const/4 v2, 0x0

    .line 4
    if-eqz p1, :cond_5

    .line 5
    .line 6
    if-ne p2, p3, :cond_5

    .line 7
    .line 8
    if-ltz p2, :cond_5

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 11
    .line 12
    .line 13
    move-result p3

    .line 14
    if-gt p2, p3, :cond_5

    .line 15
    .line 16
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->detectCandidate(Ljava/lang/String;I)Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    if-nez p1, :cond_0

    .line 21
    .line 22
    invoke-static {p0, v1, v2, v0, v2}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :cond_0
    new-instance p2, Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 30
    .line 31
    .line 32
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getIndicator()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-static {p3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p3

    .line 42
    if-eqz p3, :cond_1

    .line 43
    .line 44
    iget p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeStart:I

    .line 45
    .line 46
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getStart()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eq p3, v0, :cond_3

    .line 51
    .line 52
    :cond_1
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 53
    .line 54
    if-eqz p3, :cond_2

    .line 55
    .line 56
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;

    .line 57
    .line 58
    invoke-direct {v0, p3}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-interface {p2, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getIndicator()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p3

    .line 68
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeIndicator:Ljava/lang/String;

    .line 69
    .line 70
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getStart()I

    .line 71
    .line 72
    .line 73
    move-result p3

    .line 74
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeStart:I

    .line 75
    .line 76
    new-instance p3, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Start;

    .line 77
    .line 78
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getIndicator()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    invoke-direct {p3, v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Start;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-interface {p2, p3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    :cond_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getEnd()I

    .line 89
    .line 90
    .line 91
    move-result p3

    .line 92
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeEnd:I

    .line 93
    .line 94
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeText:Ljava/lang/String;

    .line 95
    .line 96
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getText()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-static {p3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    move-result p3

    .line 104
    if-nez p3, :cond_4

    .line 105
    .line 106
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getText()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object p3

    .line 110
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->activeText:Ljava/lang/String;

    .line 111
    .line 112
    new-instance p0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;

    .line 113
    .line 114
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getIndicator()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object p3

    .line 118
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator$MentionCandidate;->getText()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    invoke-direct {p0, p3, p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    invoke-interface {p2, p0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    :cond_4
    return-object p2

    .line 129
    :cond_5
    invoke-static {p0, v1, v2, v0, v2}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    return-object p0
.end method
