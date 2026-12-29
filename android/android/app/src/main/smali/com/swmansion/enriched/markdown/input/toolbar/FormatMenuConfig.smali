.class public final Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final bold:Z

.field private final boldLabel:Ljava/lang/String;

.field private final italic:Z

.field private final italicLabel:Ljava/lang/String;

.field private final link:Z

.field private final linkLabel:Ljava/lang/String;

.field private final spoiler:Z

.field private final spoilerLabel:Ljava/lang/String;

.field private final strikethrough:Z

.field private final strikethroughLabel:Ljava/lang/String;

.field private final underline:Z

.field private final underlineLabel:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 15

    .line 137
    const/16 v13, 0xfff

    const/4 v14, 0x0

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

    move-object v0, p0

    invoke-direct/range {v0 .. v14}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 124
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 125
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 126
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 127
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 128
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 129
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 130
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 131
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 132
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 133
    iput-boolean p9, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 134
    iput-object p10, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 135
    iput-boolean p11, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 136
    iput-object p12, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    return-void
.end method

.method public synthetic constructor <init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 13

    .line 1
    move/from16 v0, p13

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    move p1, v2

    .line 9
    :cond_0
    and-int/lit8 v1, v0, 0x2

    .line 10
    .line 11
    const-string v3, ""

    .line 12
    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    move-object v1, v3

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    move-object v1, p2

    .line 18
    :goto_0
    and-int/lit8 v4, v0, 0x4

    .line 19
    .line 20
    if-eqz v4, :cond_2

    .line 21
    .line 22
    move v4, v2

    .line 23
    goto :goto_1

    .line 24
    :cond_2
    move/from16 v4, p3

    .line 25
    .line 26
    :goto_1
    and-int/lit8 v5, v0, 0x8

    .line 27
    .line 28
    if-eqz v5, :cond_3

    .line 29
    .line 30
    move-object v5, v3

    .line 31
    goto :goto_2

    .line 32
    :cond_3
    move-object/from16 v5, p4

    .line 33
    .line 34
    :goto_2
    and-int/lit8 v6, v0, 0x10

    .line 35
    .line 36
    if-eqz v6, :cond_4

    .line 37
    .line 38
    move v6, v2

    .line 39
    goto :goto_3

    .line 40
    :cond_4
    move/from16 v6, p5

    .line 41
    .line 42
    :goto_3
    and-int/lit8 v7, v0, 0x20

    .line 43
    .line 44
    if-eqz v7, :cond_5

    .line 45
    .line 46
    move-object v7, v3

    .line 47
    goto :goto_4

    .line 48
    :cond_5
    move-object/from16 v7, p6

    .line 49
    .line 50
    :goto_4
    and-int/lit8 v8, v0, 0x40

    .line 51
    .line 52
    if-eqz v8, :cond_6

    .line 53
    .line 54
    move v8, v2

    .line 55
    goto :goto_5

    .line 56
    :cond_6
    move/from16 v8, p7

    .line 57
    .line 58
    :goto_5
    and-int/lit16 v9, v0, 0x80

    .line 59
    .line 60
    if-eqz v9, :cond_7

    .line 61
    .line 62
    move-object v9, v3

    .line 63
    goto :goto_6

    .line 64
    :cond_7
    move-object/from16 v9, p8

    .line 65
    .line 66
    :goto_6
    and-int/lit16 v10, v0, 0x100

    .line 67
    .line 68
    if-eqz v10, :cond_8

    .line 69
    .line 70
    move v10, v2

    .line 71
    goto :goto_7

    .line 72
    :cond_8
    move/from16 v10, p9

    .line 73
    .line 74
    :goto_7
    and-int/lit16 v11, v0, 0x200

    .line 75
    .line 76
    if-eqz v11, :cond_9

    .line 77
    .line 78
    move-object v11, v3

    .line 79
    goto :goto_8

    .line 80
    :cond_9
    move-object/from16 v11, p10

    .line 81
    .line 82
    :goto_8
    and-int/lit16 v12, v0, 0x400

    .line 83
    .line 84
    if-nez v12, :cond_a

    .line 85
    .line 86
    move/from16 v2, p11

    .line 87
    .line 88
    :cond_a
    and-int/lit16 v0, v0, 0x800

    .line 89
    .line 90
    if-eqz v0, :cond_b

    .line 91
    .line 92
    move-object/from16 p13, v3

    .line 93
    .line 94
    :goto_9
    move p2, p1

    .line 95
    move-object/from16 p3, v1

    .line 96
    .line 97
    move/from16 p12, v2

    .line 98
    .line 99
    move/from16 p4, v4

    .line 100
    .line 101
    move-object/from16 p5, v5

    .line 102
    .line 103
    move/from16 p6, v6

    .line 104
    .line 105
    move-object/from16 p7, v7

    .line 106
    .line 107
    move/from16 p8, v8

    .line 108
    .line 109
    move-object/from16 p9, v9

    .line 110
    .line 111
    move/from16 p10, v10

    .line 112
    .line 113
    move-object/from16 p11, v11

    .line 114
    .line 115
    move-object p1, p0

    .line 116
    goto :goto_a

    .line 117
    :cond_b
    move-object/from16 p13, p12

    .line 118
    .line 119
    goto :goto_9

    .line 120
    :goto_a
    invoke-direct/range {p1 .. p13}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)V

    .line 121
    .line 122
    .line 123
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;
    .locals 0

    .line 1
    and-int/lit8 p14, p13, 0x1

    .line 2
    .line 3
    if-eqz p14, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p14, p13, 0x2

    .line 8
    .line 9
    if-eqz p14, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p14, p13, 0x4

    .line 14
    .line 15
    if-eqz p14, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p14, p13, 0x8

    .line 20
    .line 21
    if-eqz p14, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p14, p13, 0x10

    .line 26
    .line 27
    if-eqz p14, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p14, p13, 0x20

    .line 32
    .line 33
    if-eqz p14, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p14, p13, 0x40

    .line 38
    .line 39
    if-eqz p14, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p14, p13, 0x80

    .line 44
    .line 45
    if-eqz p14, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 48
    .line 49
    :cond_7
    and-int/lit16 p14, p13, 0x100

    .line 50
    .line 51
    if-eqz p14, :cond_8

    .line 52
    .line 53
    iget-boolean p9, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 54
    .line 55
    :cond_8
    and-int/lit16 p14, p13, 0x200

    .line 56
    .line 57
    if-eqz p14, :cond_9

    .line 58
    .line 59
    iget-object p10, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 60
    .line 61
    :cond_9
    and-int/lit16 p14, p13, 0x400

    .line 62
    .line 63
    if-eqz p14, :cond_a

    .line 64
    .line 65
    iget-boolean p11, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 66
    .line 67
    :cond_a
    and-int/lit16 p13, p13, 0x800

    .line 68
    .line 69
    if-eqz p13, :cond_b

    .line 70
    .line 71
    iget-object p12, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 72
    .line 73
    :cond_b
    move p13, p11

    .line 74
    move-object p14, p12

    .line 75
    move p11, p9

    .line 76
    move-object p12, p10

    .line 77
    move p9, p7

    .line 78
    move-object p10, p8

    .line 79
    move p7, p5

    .line 80
    move-object p8, p6

    .line 81
    move p5, p3

    .line 82
    move-object p6, p4

    .line 83
    move p3, p1

    .line 84
    move-object p4, p2

    .line 85
    move-object p2, p0

    .line 86
    invoke-virtual/range {p2 .. p14}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->copy(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component10()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component12()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    new-instance p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 20
    .line 21
    invoke-direct/range {p0 .. p12}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)V

    .line 22
    .line 23
    .line 24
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 32
    .line 33
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 39
    .line 40
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-nez v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 50
    .line 51
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 52
    .line 53
    if-eq v1, v3, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 57
    .line 58
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 59
    .line 60
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    if-nez v1, :cond_7

    .line 65
    .line 66
    return v2

    .line 67
    :cond_7
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 68
    .line 69
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 70
    .line 71
    if-eq v1, v3, :cond_8

    .line 72
    .line 73
    return v2

    .line 74
    :cond_8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 75
    .line 76
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 77
    .line 78
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-nez v1, :cond_9

    .line 83
    .line 84
    return v2

    .line 85
    :cond_9
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 86
    .line 87
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 88
    .line 89
    if-eq v1, v3, :cond_a

    .line 90
    .line 91
    return v2

    .line 92
    :cond_a
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 93
    .line 94
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v1

    .line 100
    if-nez v1, :cond_b

    .line 101
    .line 102
    return v2

    .line 103
    :cond_b
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 104
    .line 105
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 106
    .line 107
    if-eq v1, v3, :cond_c

    .line 108
    .line 109
    return v2

    .line 110
    :cond_c
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 111
    .line 112
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 113
    .line 114
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result p0

    .line 118
    if-nez p0, :cond_d

    .line 119
    .line 120
    return v2

    .line 121
    :cond_d
    return v0
.end method

.method public final getBold()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getBoldLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getItalic()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getItalicLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLink()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoiler()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStrikethrough()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getStrikethroughLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getUnderlineLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 59
    .line 60
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 65
    .line 66
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 71
    .line 72
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    add-int/2addr p0, v0

    .line 77
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 13

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->bold:Z

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->boldLabel:Ljava/lang/String;

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italic:Z

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->italicLabel:Ljava/lang/String;

    .line 8
    .line 9
    iget-boolean v4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underline:Z

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->underlineLabel:Ljava/lang/String;

    .line 12
    .line 13
    iget-boolean v6, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethrough:Z

    .line 14
    .line 15
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->strikethroughLabel:Ljava/lang/String;

    .line 16
    .line 17
    iget-boolean v8, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoiler:Z

    .line 18
    .line 19
    iget-object v9, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->spoilerLabel:Ljava/lang/String;

    .line 20
    .line 21
    iget-boolean v10, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->link:Z

    .line 22
    .line 23
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;->linkLabel:Ljava/lang/String;

    .line 24
    .line 25
    new-instance v11, Ljava/lang/StringBuilder;

    .line 26
    .line 27
    const-string v12, "FormatMenuConfig(bold="

    .line 28
    .line 29
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", boldLabel="

    .line 36
    .line 37
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", italic="

    .line 44
    .line 45
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v11, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", italicLabel="

    .line 52
    .line 53
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", underline="

    .line 60
    .line 61
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v0, ", underlineLabel="

    .line 68
    .line 69
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v11, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v0, ", strikethrough="

    .line 76
    .line 77
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v11, v6}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string v0, ", strikethroughLabel="

    .line 84
    .line 85
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v11, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    const-string v0, ", spoiler="

    .line 92
    .line 93
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v11, v8}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    const-string v0, ", spoilerLabel="

    .line 100
    .line 101
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    invoke-virtual {v11, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string v0, ", link="

    .line 108
    .line 109
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    const-string v0, ", linkLabel="

    .line 116
    .line 117
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    invoke-virtual {v11, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    const-string p0, ")"

    .line 124
    .line 125
    invoke-virtual {v11, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    return-object p0
.end method
