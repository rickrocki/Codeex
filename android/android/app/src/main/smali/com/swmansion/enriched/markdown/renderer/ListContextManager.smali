.class public final Lcom/swmansion/enriched/markdown/renderer/ListContextManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;,
        Lcom/swmansion/enriched/markdown/renderer/ListContextManager$WhenMappings;
    }
.end annotation


# instance fields
.field private final context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic enterList$default(Lcom/swmansion/enriched/markdown/renderer/ListContextManager;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Lcom/swmansion/enriched/markdown/styles/ListStyle;IFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x4

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x1

    .line 6
    :cond_0
    and-int/lit8 p5, p5, 0x8

    .line 7
    .line 8
    if-eqz p5, :cond_1

    .line 9
    .line 10
    const/4 p4, 0x0

    .line 11
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->enterList(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Lcom/swmansion/enriched/markdown/styles/ListStyle;IF)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method


# virtual methods
.method public final enterList(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Lcom/swmansion/enriched/markdown/styles/ListStyle;IF)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListDepth()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/4 v0, 0x0

    .line 14
    const/4 v1, 0x1

    .line 15
    if-lez v2, :cond_0

    .line 16
    .line 17
    move v3, v1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move v3, v0

    .line 20
    :goto_0
    const/4 v4, 0x0

    .line 21
    if-eqz v3, :cond_1

    .line 22
    .line 23
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 24
    .line 25
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListType()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    goto :goto_1

    .line 30
    :cond_1
    move-object v5, v4

    .line 31
    :goto_1
    sget-object v6, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->ORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 32
    .line 33
    if-ne v5, v6, :cond_2

    .line 34
    .line 35
    move v6, v1

    .line 36
    goto :goto_2

    .line 37
    :cond_2
    move v6, v0

    .line 38
    :goto_2
    if-eqz v3, :cond_3

    .line 39
    .line 40
    if-eqz v6, :cond_3

    .line 41
    .line 42
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 43
    .line 44
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushOrderedListItemNumber()V

    .line 45
    .line 46
    .line 47
    :cond_3
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 48
    .line 49
    add-int/lit8 v8, v2, 0x1

    .line 50
    .line 51
    invoke-virtual {v7, v8}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListDepth(I)V

    .line 52
    .line 53
    .line 54
    sget-object v7, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 57
    .line 58
    .line 59
    move-result v8

    .line 60
    aget v7, v7, v8

    .line 61
    .line 62
    if-eq v7, v1, :cond_5

    .line 63
    .line 64
    const/4 v8, 0x2

    .line 65
    if-ne v7, v8, :cond_4

    .line 66
    .line 67
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 68
    .line 69
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setUnorderedListStyle(Lcom/swmansion/enriched/markdown/styles/ListStyle;)V

    .line 70
    .line 71
    .line 72
    goto :goto_3

    .line 73
    :cond_4
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    throw v4

    .line 77
    :cond_5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 78
    .line 79
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setOrderedListStyle(Lcom/swmansion/enriched/markdown/styles/ListStyle;)V

    .line 80
    .line 81
    .line 82
    :goto_3
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 83
    .line 84
    invoke-virtual {p1, p3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->resetListItemNumber(I)V

    .line 85
    .line 86
    .line 87
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 88
    .line 89
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListMarkerExtra()F

    .line 90
    .line 91
    .line 92
    move-result p1

    .line 93
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 94
    .line 95
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAncestorMarkerOffset()F

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    if-eqz v3, :cond_6

    .line 100
    .line 101
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 102
    .line 103
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAncestorMarkerOffset()F

    .line 104
    .line 105
    .line 106
    move-result v4

    .line 107
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 108
    .line 109
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerExtra()F

    .line 110
    .line 111
    .line 112
    move-result v7

    .line 113
    add-float/2addr v7, v4

    .line 114
    invoke-virtual {p3, v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setAncestorMarkerOffset(F)V

    .line 115
    .line 116
    .line 117
    :cond_6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 118
    .line 119
    invoke-virtual {p0, p4}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListMarkerExtra(F)V

    .line 120
    .line 121
    .line 122
    move p0, v1

    .line 123
    new-instance v1, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

    .line 124
    .line 125
    if-eqz v3, :cond_7

    .line 126
    .line 127
    if-eqz v6, :cond_7

    .line 128
    .line 129
    move v4, p0

    .line 130
    :goto_4
    move v6, p2

    .line 131
    move-object v3, v5

    .line 132
    move v5, p1

    .line 133
    goto :goto_5

    .line 134
    :cond_7
    move v4, v0

    .line 135
    goto :goto_4

    .line 136
    :goto_5
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;-><init>(ILcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;ZFF)V

    .line 137
    .line 138
    .line 139
    return-object v1
.end method

.method public final exitList(Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListDepth(I)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->clearListStyle()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getWasNestedInOrderedList()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 25
    .line 26
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popOrderedListItemNumber()V

    .line 27
    .line 28
    .line 29
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-lez v0, :cond_1

    .line 34
    .line 35
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getParentListType()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListType(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;)V

    .line 42
    .line 43
    .line 44
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 45
    .line 46
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousMarkerExtra()F

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListMarkerExtra(F)V

    .line 51
    .line 52
    .line 53
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->context:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 54
    .line 55
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousMarkerOffset()F

    .line 56
    .line 57
    .line 58
    move-result p1

    .line 59
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setAncestorMarkerOffset(F)V

    .line 60
    .line 61
    .line 62
    return-void
.end method
