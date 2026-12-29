.class public final Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final boldColor:Ljava/lang/Integer;

.field private final headings:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;",
            ">;"
        }
    .end annotation
.end field

.field private final italicColor:Ljava/lang/Integer;

.field private final linkBackgroundColor:I

.field private final linkColor:I

.field private final linkUnderline:Z

.field private final linkVariants:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;",
            ">;"
        }
    .end annotation
.end field

.field private final listItemSpacing:F

.field private final spoilerBackgroundColor:I

.field private final spoilerColor:I


# direct methods
.method public constructor <init>(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;F)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            "IZI",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;",
            ">;II",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;",
            ">;F)V"
        }
    .end annotation

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 34
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 35
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 36
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 37
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 38
    iput p5, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 39
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 40
    iput p7, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 41
    iput p8, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 42
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 43
    iput p10, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;FILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 12

    .line 1
    move/from16 v0, p11

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x200

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    move v11, v0

    .line 9
    :goto_0
    move-object v1, p0

    .line 10
    move-object v2, p1

    .line 11
    move-object v3, p2

    .line 12
    move v4, p3

    .line 13
    move/from16 v5, p4

    .line 14
    .line 15
    move/from16 v6, p5

    .line 16
    .line 17
    move-object/from16 v7, p6

    .line 18
    .line 19
    move/from16 v8, p7

    .line 20
    .line 21
    move/from16 v9, p8

    .line 22
    .line 23
    move-object/from16 v10, p9

    .line 24
    .line 25
    goto :goto_1

    .line 26
    :cond_0
    move/from16 v11, p10

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :goto_1
    invoke-direct/range {v1 .. v11}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;-><init>(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;F)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;FILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;
    .locals 0

    .line 1
    and-int/lit8 p12, p11, 0x1

    .line 2
    .line 3
    if-eqz p12, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p12, p11, 0x2

    .line 8
    .line 9
    if-eqz p12, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p12, p11, 0x4

    .line 14
    .line 15
    if-eqz p12, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p12, p11, 0x8

    .line 20
    .line 21
    if-eqz p12, :cond_3

    .line 22
    .line 23
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p12, p11, 0x10

    .line 26
    .line 27
    if-eqz p12, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p12, p11, 0x20

    .line 32
    .line 33
    if-eqz p12, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p12, p11, 0x40

    .line 38
    .line 39
    if-eqz p12, :cond_6

    .line 40
    .line 41
    iget p7, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p12, p11, 0x80

    .line 44
    .line 45
    if-eqz p12, :cond_7

    .line 46
    .line 47
    iget p8, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 48
    .line 49
    :cond_7
    and-int/lit16 p12, p11, 0x100

    .line 50
    .line 51
    if-eqz p12, :cond_8

    .line 52
    .line 53
    iget-object p9, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 54
    .line 55
    :cond_8
    and-int/lit16 p11, p11, 0x200

    .line 56
    .line 57
    if-eqz p11, :cond_9

    .line 58
    .line 59
    iget p10, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 60
    .line 61
    :cond_9
    move-object p11, p9

    .line 62
    move p12, p10

    .line 63
    move p9, p7

    .line 64
    move p10, p8

    .line 65
    move p7, p5

    .line 66
    move-object p8, p6

    .line 67
    move p5, p3

    .line 68
    move p6, p4

    .line 69
    move-object p3, p1

    .line 70
    move-object p4, p2

    .line 71
    move-object p2, p0

    .line 72
    invoke-virtual/range {p2 .. p12}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->copy(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;F)Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component8()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component9()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;F)Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            "IZI",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;",
            ">;II",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;",
            ">;F)",
            "Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;"
        }
    .end annotation

    .line 1
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p10}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;-><init>(Ljava/lang/Integer;Ljava/lang/Integer;IZILjava/util/List;IILjava/util/List;F)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 38
    .line 39
    if-eq v1, v3, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 43
    .line 44
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 45
    .line 46
    if-eq v1, v3, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 50
    .line 51
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 52
    .line 53
    if-eq v1, v3, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 57
    .line 58
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 68
    .line 69
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 70
    .line 71
    if-eq v1, v3, :cond_8

    .line 72
    .line 73
    return v2

    .line 74
    :cond_8
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 75
    .line 76
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 77
    .line 78
    if-eq v1, v3, :cond_9

    .line 79
    .line 80
    return v2

    .line 81
    :cond_9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 82
    .line 83
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 84
    .line 85
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v1

    .line 89
    if-nez v1, :cond_a

    .line 90
    .line 91
    return v2

    .line 92
    :cond_a
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 93
    .line 94
    iget p1, p1, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 95
    .line 96
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 97
    .line 98
    .line 99
    move-result p0

    .line 100
    if-eqz p0, :cond_b

    .line 101
    .line 102
    return v2

    .line 103
    :cond_b
    return v0
.end method

.method public final getBoldColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeadings()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getItalicColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkVariants()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getListItemSpacing()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :goto_0
    const/16 v2, 0x1f

    .line 13
    .line 14
    mul-int/2addr v0, v2

    .line 15
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 16
    .line 17
    if-eqz v3, :cond_1

    .line 18
    .line 19
    invoke-virtual {v3}, Ljava/lang/Object;->hashCode()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    :cond_1
    add-int/2addr v0, v1

    .line 24
    mul-int/2addr v0, v2

    .line 25
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 26
    .line 27
    invoke-static {v1, v0, v2}, Lo50;->d(III)I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 32
    .line 33
    invoke-static {v0, v2, v1}, Les2;->c(IIZ)I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 38
    .line 39
    invoke-static {v1, v0, v2}, Lo50;->d(III)I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 44
    .line 45
    invoke-static {v0, v2, v1}, Lc70;->d(IILjava/util/List;)I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 50
    .line 51
    invoke-static {v1, v0, v2}, Lo50;->d(III)I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 56
    .line 57
    invoke-static {v1, v0, v2}, Lo50;->d(III)I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 62
    .line 63
    invoke-static {v0, v2, v1}, Lc70;->d(IILjava/util/List;)I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 68
    .line 69
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    add-int/2addr p0, v0

    .line 74
    return p0
.end method

.method public final headingStyle(I)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 2
    .line 3
    add-int/lit8 p1, p1, -0x1

    .line 4
    .line 5
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    add-int/lit8 v0, v0, -0x1

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-static {p1, v1, v0}, Lhw3;->c(III)I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 21
    .line 22
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->boldColor:Ljava/lang/Integer;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->italicColor:Ljava/lang/Integer;

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkColor:I

    .line 6
    .line 7
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkUnderline:Z

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkBackgroundColor:I

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->linkVariants:Ljava/util/List;

    .line 12
    .line 13
    iget v6, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerColor:I

    .line 14
    .line 15
    iget v7, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->spoilerBackgroundColor:I

    .line 16
    .line 17
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headings:Ljava/util/List;

    .line 18
    .line 19
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->listItemSpacing:F

    .line 20
    .line 21
    new-instance v9, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v10, "InputFormatterStyle(boldColor="

    .line 24
    .line 25
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", italicColor="

    .line 32
    .line 33
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", linkColor="

    .line 40
    .line 41
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", linkUnderline="

    .line 48
    .line 49
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", linkBackgroundColor="

    .line 56
    .line 57
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v9, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v0, ", linkVariants="

    .line 64
    .line 65
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v9, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string v0, ", spoilerColor="

    .line 72
    .line 73
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    const-string v0, ", spoilerBackgroundColor="

    .line 77
    .line 78
    const-string v1, ", headings="

    .line 79
    .line 80
    invoke-static {v9, v6, v0, v7, v1}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v0, ", listItemSpacing="

    .line 87
    .line 88
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v9, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string p0, ")"

    .line 95
    .line 96
    invoke-virtual {v9, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    return-object p0
.end method
