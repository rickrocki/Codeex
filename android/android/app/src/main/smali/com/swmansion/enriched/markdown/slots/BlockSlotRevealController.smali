.class public final Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

.field private final shownSlotIds:Ljava/util/HashSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashSet<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lsy0;Lsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            "Lsy0;",
            ")V"
        }
    .end annotation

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
    new-instance v0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 11
    .line 12
    invoke-direct {v0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;-><init>(Lsy0;Lsy0;)V

    .line 13
    .line 14
    .line 15
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 16
    .line 17
    new-instance p1, Ljava/util/HashSet;

    .line 18
    .line 19
    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->shownSlotIds:Ljava/util/HashSet;

    .line 23
    .line 24
    return-void
.end method

.method public synthetic constructor <init>(Lsy0;Lsy0;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p3, p3, 0x1

    if-eqz p3, :cond_0

    .line 25
    new-instance p1, Lz3;

    const/4 p3, 0x3

    invoke-direct {p1, p3}, Lz3;-><init>(B)V

    .line 26
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;-><init>(Lsy0;Lsy0;)V

    return-void
.end method

.method private static final _init_$lambda$0()F
    .locals 1

    .line 1
    const/high16 v0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    return v0
.end method

.method public static synthetic a(Ljava/util/HashMap;Lnc2;Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->apply$lambda$1$0(Ljava/util/HashMap;Lnc2;Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final apply$lambda$1$0(Ljava/util/HashMap;Lnc2;Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-virtual {p0, p2}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    iget p1, p1, Lnc2;->W:I

    .line 17
    .line 18
    const/4 p2, 0x0

    .line 19
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;->setReveal(ILjava/lang/Integer;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 23
    .line 24
    return-object p0
.end method

.method public static synthetic b()F
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->_init_$lambda$0()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    return v0
.end method


# virtual methods
.method public final apply(Ljava/util/List;Ljava/util/List;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Landroid/view/View;",
            ">;",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/util/HashMap;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    move-object v2, v1

    .line 27
    check-cast v2, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 28
    .line 29
    invoke-interface {v2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;->getSlotId()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    new-instance p2, Lnc2;

    .line 38
    .line 39
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 40
    .line 41
    .line 42
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    :cond_1
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    const/4 v2, 0x0

    .line 51
    const/4 v3, 0x0

    .line 52
    if-eqz v1, :cond_5

    .line 53
    .line 54
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    check-cast v1, Landroid/view/View;

    .line 59
    .line 60
    instance-of v4, v1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 61
    .line 62
    if-eqz v4, :cond_4

    .line 63
    .line 64
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 65
    .line 66
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 67
    .line 68
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-virtual {v2, v4}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->progress(Ljava/lang/String;)F

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealKt;->blockSlotRevealEaseOut(F)F

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    invoke-virtual {v1, v4}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->setRevealFraction(F)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v4

    .line 87
    invoke-virtual {v0, v4}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    check-cast v4, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 92
    .line 93
    if-eqz v4, :cond_3

    .line 94
    .line 95
    iget v5, p2, Lnc2;->W:I

    .line 96
    .line 97
    const/high16 v6, 0x3f800000    # 1.0f

    .line 98
    .line 99
    cmpg-float v2, v2, v6

    .line 100
    .line 101
    if-gez v2, :cond_2

    .line 102
    .line 103
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getRevealedHeight()I

    .line 104
    .line 105
    .line 106
    move-result v2

    .line 107
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 108
    .line 109
    .line 110
    move-result-object v3

    .line 111
    :cond_2
    invoke-interface {v4, v5, v3}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;->setReveal(ILjava/lang/Integer;)V

    .line 112
    .line 113
    .line 114
    :cond_3
    iget v2, p2, Lnc2;->W:I

    .line 115
    .line 116
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotHeight()I

    .line 117
    .line 118
    .line 119
    move-result v3

    .line 120
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getRevealedHeight()I

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    sub-int/2addr v3, v1

    .line 125
    add-int/2addr v3, v2

    .line 126
    iput v3, p2, Lnc2;->W:I

    .line 127
    .line 128
    goto :goto_1

    .line 129
    :cond_4
    instance-of v3, v1, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 130
    .line 131
    if-eqz v3, :cond_1

    .line 132
    .line 133
    iget v3, p2, Lnc2;->W:I

    .line 134
    .line 135
    if-lez v3, :cond_1

    .line 136
    .line 137
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 138
    .line 139
    new-instance v3, Lpj;

    .line 140
    .line 141
    invoke-direct {v3, v0, p2, v2}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v1, v3}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->forEachBlockSlot$com_dsh_mobile_react_native_enriched_markdown_release(Lkotlin/jvm/functions/Function1;)V

    .line 145
    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_5
    invoke-virtual {v0}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 153
    .line 154
    .line 155
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    :goto_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 160
    .line 161
    .line 162
    move-result p1

    .line 163
    if-eqz p1, :cond_6

    .line 164
    .line 165
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    check-cast p1, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 170
    .line 171
    invoke-interface {p1, v2, v3}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;->setReveal(ILjava/lang/Integer;)V

    .line 172
    .line 173
    .line 174
    goto :goto_2

    .line 175
    :cond_6
    return-void
.end method

.method public final cancel()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->cancel()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final keepSlotIds(Ljava/util/Set;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->shownSlotIds:Ljava/util/HashSet;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ljava/util/AbstractCollection;->retainAll(Ljava/util/Collection;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final noteHeights(Ljava/util/Map;Ljava/util/List;Z)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;",
            "Ljava/util/List<",
            "+",
            "Landroid/view/View;",
            ">;Z)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    :cond_0
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_2

    .line 16
    .line 17
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    check-cast v0, Landroid/view/View;

    .line 22
    .line 23
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 24
    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    check-cast v0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 28
    .line 29
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-interface {p1, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    check-cast v1, Ljava/lang/Integer;

    .line 38
    .line 39
    if-eqz v1, :cond_1

    .line 40
    .line 41
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    const/4 v1, 0x0

    .line 47
    :goto_1
    if-lez v1, :cond_0

    .line 48
    .line 49
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->shownSlotIds:Ljava/util/HashSet;

    .line 50
    .line 51
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    invoke-virtual {v1, v2}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_0

    .line 60
    .line 61
    if-eqz p3, :cond_0

    .line 62
    .line 63
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 64
    .line 65
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getSlotId()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->start(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_2
    return-void
.end method

.method public final reset()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->animator:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->cancel()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->shownSlotIds:Ljava/util/HashSet;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/HashSet;->clear()V

    .line 9
    .line 10
    .line 11
    return-void
.end method
