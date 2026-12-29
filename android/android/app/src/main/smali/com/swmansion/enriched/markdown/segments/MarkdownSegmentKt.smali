.class public final Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt$WhenMappings;
    }
.end annotation


# static fields
.field public static final BLOCK_SLOT_ID_ATTRIBUTE:Ljava/lang/String; = "blockSlotId"

.field public static final BLOCK_SLOT_KIND_ATTRIBUTE:Ljava/lang/String; = "blockSlotKind"


# direct methods
.method public static final splitASTIntoSegments(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/util/List;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-eqz v2, :cond_2

    .line 27
    .line 28
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    check-cast v2, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 33
    .line 34
    const-string v3, "blockSlotId"

    .line 35
    .line 36
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    if-eqz v3, :cond_0

    .line 41
    .line 42
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 43
    .line 44
    .line 45
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;

    .line 46
    .line 47
    sget-object v5, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;

    .line 48
    .line 49
    const-string v6, "blockSlotKind"

    .line 50
    .line 51
    invoke-virtual {v2, v6}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    invoke-virtual {v5, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind$Companion;->fromAttribute(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    invoke-direct {v4, v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$BlockSlot;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;)V

    .line 60
    .line 61
    .line 62
    invoke-interface {v0, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_0
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    sget-object v4, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 71
    .line 72
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    aget v3, v4, v3

    .line 77
    .line 78
    packed-switch v3, :pswitch_data_0

    .line 79
    .line 80
    .line 81
    invoke-interface {v1, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    goto :goto_0

    .line 85
    :pswitch_0
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 86
    .line 87
    .line 88
    new-instance v3, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;

    .line 89
    .line 90
    invoke-direct {v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Video;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 91
    .line 92
    .line 93
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    goto :goto_0

    .line 97
    :pswitch_1
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 98
    .line 99
    .line 100
    new-instance v3, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;

    .line 101
    .line 102
    invoke-direct {v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Blockquote;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 103
    .line 104
    .line 105
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    goto :goto_0

    .line 109
    :pswitch_2
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 110
    .line 111
    .line 112
    new-instance v3, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;

    .line 113
    .line 114
    invoke-direct {v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$CodeBlock;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 115
    .line 116
    .line 117
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    goto :goto_0

    .line 121
    :pswitch_3
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 129
    .line 130
    .line 131
    move-result v3

    .line 132
    if-nez v3, :cond_1

    .line 133
    .line 134
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 135
    .line 136
    .line 137
    move-result-object v3

    .line 138
    invoke-static {v3}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v3

    .line 142
    check-cast v3, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 143
    .line 144
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v3

    .line 148
    goto :goto_1

    .line 149
    :cond_1
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v3

    .line 153
    :goto_1
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;

    .line 154
    .line 155
    invoke-direct {v4, v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Math;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 156
    .line 157
    .line 158
    invoke-interface {v0, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 159
    .line 160
    .line 161
    goto/16 :goto_0

    .line 162
    .line 163
    :pswitch_4
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 164
    .line 165
    .line 166
    new-instance v3, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;

    .line 167
    .line 168
    invoke-direct {v3, v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Table;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 169
    .line 170
    .line 171
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    goto/16 :goto_0

    .line 175
    .line 176
    :cond_2
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V

    .line 177
    .line 178
    .line 179
    return-object v0

    .line 180
    nop

    .line 181
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private static final splitASTIntoSegments$flushTextNodes(Ljava/util/List;Ljava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/segments/MarkdownSegment;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;

    .line 8
    .line 9
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegment$Text;-><init>(Ljava/util/List;)V

    .line 14
    .line 15
    .line 16
    invoke-interface {p1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method
