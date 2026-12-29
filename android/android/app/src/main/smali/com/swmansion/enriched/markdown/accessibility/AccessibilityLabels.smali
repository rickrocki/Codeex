.class public final Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final blockquote:Ljava/lang/String;

.field private final bulletPoint:Ljava/lang/String;

.field private final codeBlockUnwrap:Ljava/lang/String;

.field private final codeBlockWrap:Ljava/lang/String;

.field private final mathEquation:Ljava/lang/String;

.field private final nestedBlockquote:Ljava/lang/String;

.field private final nestedBulletPoint:Ljava/lang/String;

.field private final nestedOrderedItem:Ljava/lang/String;

.field private final orderedItem:Ljava/lang/String;

.field private final rotorHeadings:Ljava/lang/String;

.field private final rotorImages:Ljava/lang/String;

.field private final rotorLinks:Ljava/lang/String;

.field private final tableRow:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 16

    .line 149
    const/16 v14, 0x1fff

    const/4 v15, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    const/4 v9, 0x0

    const/4 v10, 0x0

    const/4 v11, 0x0

    const/4 v12, 0x0

    const/4 v13, 0x0

    move-object/from16 v0, p0

    invoke-direct/range {v0 .. v15}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 135
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 136
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 137
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 138
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 139
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 140
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 141
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 142
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 143
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 144
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 145
    iput-object p10, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 146
    iput-object p11, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 147
    iput-object p12, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 148
    iput-object p13, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 13

    .line 1
    move/from16 v0, p14

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    const-string v2, ""

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object p1, v2

    .line 10
    :cond_0
    and-int/lit8 v1, v0, 0x2

    .line 11
    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    move-object v1, v2

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    move-object v1, p2

    .line 17
    :goto_0
    and-int/lit8 v3, v0, 0x4

    .line 18
    .line 19
    if-eqz v3, :cond_2

    .line 20
    .line 21
    move-object v3, v2

    .line 22
    goto :goto_1

    .line 23
    :cond_2
    move-object/from16 v3, p3

    .line 24
    .line 25
    :goto_1
    and-int/lit8 v4, v0, 0x8

    .line 26
    .line 27
    if-eqz v4, :cond_3

    .line 28
    .line 29
    move-object v4, v2

    .line 30
    goto :goto_2

    .line 31
    :cond_3
    move-object/from16 v4, p4

    .line 32
    .line 33
    :goto_2
    and-int/lit8 v5, v0, 0x10

    .line 34
    .line 35
    if-eqz v5, :cond_4

    .line 36
    .line 37
    move-object v5, v2

    .line 38
    goto :goto_3

    .line 39
    :cond_4
    move-object/from16 v5, p5

    .line 40
    .line 41
    :goto_3
    and-int/lit8 v6, v0, 0x20

    .line 42
    .line 43
    if-eqz v6, :cond_5

    .line 44
    .line 45
    move-object v6, v2

    .line 46
    goto :goto_4

    .line 47
    :cond_5
    move-object/from16 v6, p6

    .line 48
    .line 49
    :goto_4
    and-int/lit8 v7, v0, 0x40

    .line 50
    .line 51
    if-eqz v7, :cond_6

    .line 52
    .line 53
    move-object v7, v2

    .line 54
    goto :goto_5

    .line 55
    :cond_6
    move-object/from16 v7, p7

    .line 56
    .line 57
    :goto_5
    and-int/lit16 v8, v0, 0x80

    .line 58
    .line 59
    if-eqz v8, :cond_7

    .line 60
    .line 61
    move-object v8, v2

    .line 62
    goto :goto_6

    .line 63
    :cond_7
    move-object/from16 v8, p8

    .line 64
    .line 65
    :goto_6
    and-int/lit16 v9, v0, 0x100

    .line 66
    .line 67
    if-eqz v9, :cond_8

    .line 68
    .line 69
    move-object v9, v2

    .line 70
    goto :goto_7

    .line 71
    :cond_8
    move-object/from16 v9, p9

    .line 72
    .line 73
    :goto_7
    and-int/lit16 v10, v0, 0x200

    .line 74
    .line 75
    if-eqz v10, :cond_9

    .line 76
    .line 77
    move-object v10, v2

    .line 78
    goto :goto_8

    .line 79
    :cond_9
    move-object/from16 v10, p10

    .line 80
    .line 81
    :goto_8
    and-int/lit16 v11, v0, 0x400

    .line 82
    .line 83
    if-eqz v11, :cond_a

    .line 84
    .line 85
    move-object v11, v2

    .line 86
    goto :goto_9

    .line 87
    :cond_a
    move-object/from16 v11, p11

    .line 88
    .line 89
    :goto_9
    and-int/lit16 v12, v0, 0x800

    .line 90
    .line 91
    if-eqz v12, :cond_b

    .line 92
    .line 93
    move-object v12, v2

    .line 94
    goto :goto_a

    .line 95
    :cond_b
    move-object/from16 v12, p12

    .line 96
    .line 97
    :goto_a
    and-int/lit16 v0, v0, 0x1000

    .line 98
    .line 99
    if-eqz v0, :cond_c

    .line 100
    .line 101
    move-object/from16 p14, v2

    .line 102
    .line 103
    :goto_b
    move-object p2, p1

    .line 104
    move-object/from16 p3, v1

    .line 105
    .line 106
    move-object/from16 p4, v3

    .line 107
    .line 108
    move-object/from16 p5, v4

    .line 109
    .line 110
    move-object/from16 p6, v5

    .line 111
    .line 112
    move-object/from16 p7, v6

    .line 113
    .line 114
    move-object/from16 p8, v7

    .line 115
    .line 116
    move-object/from16 p9, v8

    .line 117
    .line 118
    move-object/from16 p10, v9

    .line 119
    .line 120
    move-object/from16 p11, v10

    .line 121
    .line 122
    move-object/from16 p12, v11

    .line 123
    .line 124
    move-object/from16 p13, v12

    .line 125
    .line 126
    move-object p1, p0

    .line 127
    goto :goto_c

    .line 128
    :cond_c
    move-object/from16 p14, p13

    .line 129
    .line 130
    goto :goto_b

    .line 131
    :goto_c
    invoke-direct/range {p1 .. p14}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 12

    .line 1
    move/from16 v0, p14

    and-int/lit8 v1, v0, 0x1

    if-eqz v1, :cond_0

    iget-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    :cond_0
    and-int/lit8 v1, v0, 0x2

    if-eqz v1, :cond_1

    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    goto :goto_0

    :cond_1
    move-object v1, p2

    :goto_0
    and-int/lit8 v2, v0, 0x4

    if-eqz v2, :cond_2

    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    goto :goto_1

    :cond_2
    move-object v2, p3

    :goto_1
    and-int/lit8 v3, v0, 0x8

    if-eqz v3, :cond_3

    iget-object v3, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    goto :goto_2

    :cond_3
    move-object/from16 v3, p4

    :goto_2
    and-int/lit8 v4, v0, 0x10

    if-eqz v4, :cond_4

    iget-object v4, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    goto :goto_3

    :cond_4
    move-object/from16 v4, p5

    :goto_3
    and-int/lit8 v5, v0, 0x20

    if-eqz v5, :cond_5

    iget-object v5, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    goto :goto_4

    :cond_5
    move-object/from16 v5, p6

    :goto_4
    and-int/lit8 v6, v0, 0x40

    if-eqz v6, :cond_6

    iget-object v6, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    goto :goto_5

    :cond_6
    move-object/from16 v6, p7

    :goto_5
    and-int/lit16 v7, v0, 0x80

    if-eqz v7, :cond_7

    iget-object v7, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    goto :goto_6

    :cond_7
    move-object/from16 v7, p8

    :goto_6
    and-int/lit16 v8, v0, 0x100

    if-eqz v8, :cond_8

    iget-object v8, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    goto :goto_7

    :cond_8
    move-object/from16 v8, p9

    :goto_7
    and-int/lit16 v9, v0, 0x200

    if-eqz v9, :cond_9

    iget-object v9, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    goto :goto_8

    :cond_9
    move-object/from16 v9, p10

    :goto_8
    and-int/lit16 v10, v0, 0x400

    if-eqz v10, :cond_a

    iget-object v10, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    goto :goto_9

    :cond_a
    move-object/from16 v10, p11

    :goto_9
    and-int/lit16 v11, v0, 0x800

    if-eqz v11, :cond_b

    iget-object v11, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    goto :goto_a

    :cond_b
    move-object/from16 v11, p12

    :goto_a
    and-int/lit16 v0, v0, 0x1000

    if-eqz v0, :cond_c

    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    move-object/from16 p15, v0

    :goto_b
    move-object p2, p0

    move-object p3, p1

    move-object/from16 p4, v1

    move-object/from16 p5, v2

    move-object/from16 p6, v3

    move-object/from16 p7, v4

    move-object/from16 p8, v5

    move-object/from16 p9, v6

    move-object/from16 p10, v7

    move-object/from16 p11, v8

    move-object/from16 p12, v9

    move-object/from16 p13, v10

    move-object/from16 p14, v11

    goto :goto_c

    :cond_c
    move-object/from16 p15, p13

    goto :goto_b

    :goto_c
    invoke-virtual/range {p2 .. p15}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    move-result-object p0

    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    new-instance p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 41
    .line 42
    invoke-direct/range {p0 .. p13}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-nez v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 80
    .line 81
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 82
    .line 83
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    if-nez v1, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 91
    .line 92
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 93
    .line 94
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-nez v1, :cond_9

    .line 99
    .line 100
    return v2

    .line 101
    :cond_9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 102
    .line 103
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 104
    .line 105
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    if-nez v1, :cond_a

    .line 110
    .line 111
    return v2

    .line 112
    :cond_a
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 113
    .line 114
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 115
    .line 116
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    if-nez v1, :cond_b

    .line 121
    .line 122
    return v2

    .line 123
    :cond_b
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 124
    .line 125
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 126
    .line 127
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    if-nez v1, :cond_c

    .line 132
    .line 133
    return v2

    .line 134
    :cond_c
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 135
    .line 136
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 137
    .line 138
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v1

    .line 142
    if-nez v1, :cond_d

    .line 143
    .line 144
    return v2

    .line 145
    :cond_d
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 146
    .line 147
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 148
    .line 149
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result p0

    .line 153
    if-nez p0, :cond_e

    .line 154
    .line 155
    return v2

    .line 156
    :cond_e
    return v0
.end method

.method public final getBlockquote()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBulletPoint()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBlockUnwrap()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBlockWrap()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMathEquation()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNestedBlockquote()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNestedBulletPoint()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNestedOrderedItem()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOrderedItem()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRotorHeadings()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRotorImages()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRotorLinks()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTableRow()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 59
    .line 60
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 65
    .line 66
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    add-int/2addr p0, v0

    .line 83
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 15

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->bulletPoint:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBulletPoint:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->orderedItem:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedOrderedItem:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->blockquote:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->nestedBlockquote:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->tableRow:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->mathEquation:Ljava/lang/String;

    .line 16
    .line 17
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockWrap:Ljava/lang/String;

    .line 18
    .line 19
    iget-object v9, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->codeBlockUnwrap:Ljava/lang/String;

    .line 20
    .line 21
    iget-object v10, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorHeadings:Ljava/lang/String;

    .line 22
    .line 23
    iget-object v11, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorLinks:Ljava/lang/String;

    .line 24
    .line 25
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->rotorImages:Ljava/lang/String;

    .line 26
    .line 27
    const-string v12, ", nestedBulletPoint="

    .line 28
    .line 29
    const-string v13, ", orderedItem="

    .line 30
    .line 31
    const-string v14, "AccessibilityLabels(bulletPoint="

    .line 32
    .line 33
    invoke-static {v14, v0, v12, v1, v13}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    const-string v1, ", nestedOrderedItem="

    .line 38
    .line 39
    const-string v12, ", blockquote="

    .line 40
    .line 41
    invoke-static {v0, v2, v1, v3, v12}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    const-string v1, ", nestedBlockquote="

    .line 45
    .line 46
    const-string v2, ", tableRow="

    .line 47
    .line 48
    invoke-static {v0, v4, v1, v5, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const-string v1, ", mathEquation="

    .line 52
    .line 53
    const-string v2, ", codeBlockWrap="

    .line 54
    .line 55
    invoke-static {v0, v6, v1, v7, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    const-string v1, ", codeBlockUnwrap="

    .line 59
    .line 60
    const-string v2, ", rotorHeadings="

    .line 61
    .line 62
    invoke-static {v0, v8, v1, v9, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    const-string v1, ", rotorLinks="

    .line 66
    .line 67
    const-string v2, ", rotorImages="

    .line 68
    .line 69
    invoke-static {v0, v10, v1, v11, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    const-string v1, ")"

    .line 73
    .line 74
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0
.end method
