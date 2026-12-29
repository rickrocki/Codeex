.class public final Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;,
        Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$WhenMappings;
    }
.end annotation


# static fields
.field private static final BOUNDARY_COMPARATOR:Ljava/util/Comparator;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Comparator<",
            "Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;",
            ">;"
        }
    .end annotation
.end field

.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

.field private static final TAG:Ljava/lang/String; = "MarkdownSerializer"

.field private static final ZWSP:Ljava/lang/String; = "\u200b"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/a;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->BOUNDARY_COMPARATOR:Ljava/util/Comparator;

    .line 14
    .line 15
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final BOUNDARY_COMPARATOR$lambda$0(Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getPosition()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getPosition()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eq v0, v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getPosition()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getPosition()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    :goto_0
    sub-int/2addr p0, p1

    .line 20
    return p0

    .line 21
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->isOpening()Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->isOpening()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eq v0, v1, :cond_2

    .line 30
    .line 31
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->isOpening()Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    const/4 p0, 0x1

    .line 38
    return p0

    .line 39
    :cond_1
    const/4 p0, -0x1

    .line 40
    return p0

    .line 41
    :cond_2
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->isOpening()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 46
    .line 47
    if-eqz v0, :cond_3

    .line 48
    .line 49
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-direct {v1, p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->nestingPriority(Lcom/swmansion/enriched/markdown/input/model/StyleType;)I

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-direct {v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->nestingPriority(Lcom/swmansion/enriched/markdown/input/model/StyleType;)I

    .line 62
    .line 63
    .line 64
    move-result p1

    .line 65
    goto :goto_0

    .line 66
    :cond_3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-direct {v1, p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->nestingPriority(Lcom/swmansion/enriched/markdown/input/model/StyleType;)I

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-direct {v1, p0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->nestingPriority(Lcom/swmansion/enriched/markdown/input/model/StyleType;)I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    sub-int/2addr p1, p0

    .line 83
    return p1
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;)I
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->BOUNDARY_COMPARATOR$lambda$0(Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final addSegmentEvents(Ljava/util/List;Ljava/lang/String;IILcom/swmansion/enriched/markdown/input/model/FormattingRange;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;",
            ">;",
            "Ljava/lang/String;",
            "II",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ")V"
        }
    .end annotation

    .line 1
    :goto_0
    if-ge p3, p4, :cond_0

    .line 2
    .line 3
    invoke-virtual {p2, p3}, Ljava/lang/String;->charAt(I)C

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->isTrimmable(C)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    add-int/lit8 p3, p3, 0x1

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    :goto_1
    if-le p4, p3, :cond_2

    .line 17
    .line 18
    add-int/lit8 v0, p4, -0x1

    .line 19
    .line 20
    invoke-virtual {p2, v0}, Ljava/lang/String;->charAt(I)C

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->isTrimmable(C)Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    add-int/lit8 p4, p4, -0x1

    .line 31
    .line 32
    goto :goto_1

    .line 33
    :cond_1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;

    .line 34
    .line 35
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 36
    .line 37
    .line 38
    move-result-object p2

    .line 39
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const/4 v1, 0x1

    .line 44
    invoke-direct {p0, p3, v1, p2, v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;-><init>(IZLcom/swmansion/enriched/markdown/input/model/StyleType;Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-interface {p1, p0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    new-instance p0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;

    .line 51
    .line 52
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 53
    .line 54
    .line 55
    move-result-object p2

    .line 56
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p3

    .line 60
    const/4 p5, 0x0

    .line 61
    invoke-direct {p0, p4, p5, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;-><init>(IZLcom/swmansion/enriched/markdown/input/model/StyleType;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-interface {p1, p0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    :cond_2
    return-void
.end method

.method private final closingDelimiter(Lcom/swmansion/enriched/markdown/input/model/StyleType;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    aget p0, p0, v0

    .line 8
    .line 9
    packed-switch p0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    throw p0

    .line 17
    :pswitch_0
    const-string p0, "||"

    .line 18
    .line 19
    return-object p0

    .line 20
    :pswitch_1
    if-nez p2, :cond_0

    .line 21
    .line 22
    const-string p2, ""

    .line 23
    .line 24
    :cond_0
    const-string p0, "]("

    .line 25
    .line 26
    const-string p1, ")"

    .line 27
    .line 28
    invoke-static {p0, p2, p1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_2
    const-string p0, "~~"

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_3
    const-string p0, "_"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_4
    const-string p0, "*"

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_5
    const-string p0, "**"

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final isTrimmable(C)Z
    .locals 0

    .line 1
    invoke-static {p1}, Lcy3;->c(C)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-string p0, "\u200b"

    .line 8
    .line 9
    invoke-static {p0}, Lrq2;->I(Ljava/lang/String;)C

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eq p1, p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x1

    .line 18
    return p0
.end method

.method private final nestingPriority(Lcom/swmansion/enriched/markdown/input/model/StyleType;)I
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    aget p0, p0, v0

    .line 8
    .line 9
    packed-switch p0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    throw p0

    .line 17
    :pswitch_0
    const/4 p0, 0x4

    .line 18
    return p0

    .line 19
    :pswitch_1
    const/4 p0, 0x5

    .line 20
    return p0

    .line 21
    :pswitch_2
    const/4 p0, 0x3

    .line 22
    return p0

    .line 23
    :pswitch_3
    const/4 p0, 0x2

    .line 24
    return p0

    .line 25
    :pswitch_4
    const/4 p0, 0x0

    .line 26
    return p0

    .line 27
    :pswitch_5
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final openingDelimiter(Lcom/swmansion/enriched/markdown/input/model/StyleType;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    aget p0, p0, v0

    .line 8
    .line 9
    packed-switch p0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    throw p0

    .line 17
    :pswitch_0
    const-string p0, "||"

    .line 18
    .line 19
    return-object p0

    .line 20
    :pswitch_1
    const-string p0, "["

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_2
    const-string p0, "~~"

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_3
    const-string p0, "_"

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_4
    const-string p0, "*"

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_5
    const-string p0, "**"

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final serializeWithAnchors(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p0 .. p2}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->serialize(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface/range {p3 .. p3}, Ljava/util/List;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    return-object v0

    .line 12
    :cond_0
    const-string v1, "\n"

    .line 13
    .line 14
    filled-new-array {v1}, [Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    const/4 v3, 0x6

    .line 19
    move-object/from16 v4, p1

    .line 20
    .line 21
    invoke-static {v4, v2, v3}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    filled-new-array {v1}, [Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-static {v0, v1, v3}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    new-instance v3, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-direct {v3, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 36
    .line 37
    .line 38
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    if-eq v1, v4, :cond_1

    .line 47
    .line 48
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    new-instance v3, Ljava/lang/StringBuilder;

    .line 57
    .line 58
    const-string v4, "Block serialization line-count invariant violated: plain="

    .line 59
    .line 60
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string v1, " markdown="

    .line 67
    .line 68
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    const-string v2, "MarkdownSerializer"

    .line 79
    .line 80
    invoke-static {v2, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    return-object v0

    .line 84
    :cond_1
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    new-array v0, v0, [I

    .line 89
    .line 90
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 91
    .line 92
    .line 93
    move-result v1

    .line 94
    const/4 v4, 0x0

    .line 95
    move v5, v4

    .line 96
    move v6, v5

    .line 97
    :goto_0
    const/4 v7, 0x1

    .line 98
    if-ge v5, v1, :cond_2

    .line 99
    .line 100
    aput v6, v0, v5

    .line 101
    .line 102
    invoke-interface {v2, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v8

    .line 106
    check-cast v8, Ljava/lang/String;

    .line 107
    .line 108
    invoke-virtual {v8}, Ljava/lang/String;->length()I

    .line 109
    .line 110
    .line 111
    move-result v8

    .line 112
    add-int/2addr v8, v7

    .line 113
    add-int/2addr v6, v8

    .line 114
    add-int/lit8 v5, v5, 0x1

    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_2
    invoke-interface/range {p3 .. p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    :cond_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    if-eqz v5, :cond_8

    .line 126
    .line 127
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v5

    .line 131
    check-cast v5, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 132
    .line 133
    move-object/from16 v6, p4

    .line 134
    .line 135
    invoke-interface {v6, v5}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v8

    .line 139
    check-cast v8, Ljava/lang/String;

    .line 140
    .line 141
    invoke-virtual {v8}, Ljava/lang/String;->length()I

    .line 142
    .line 143
    .line 144
    move-result v9

    .line 145
    if-eqz v9, :cond_3

    .line 146
    .line 147
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLength()I

    .line 148
    .line 149
    .line 150
    move-result v9

    .line 151
    if-nez v9, :cond_4

    .line 152
    .line 153
    move v9, v7

    .line 154
    goto :goto_1

    .line 155
    :cond_4
    move v9, v4

    .line 156
    :goto_1
    sget-object v10, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 157
    .line 158
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getLIST_ITEMS()Ljava/util/Set;

    .line 159
    .line 160
    .line 161
    move-result-object v10

    .line 162
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 163
    .line 164
    .line 165
    move-result-object v11

    .line 166
    invoke-interface {v10, v11}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 167
    .line 168
    .line 169
    move-result v10

    .line 170
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 171
    .line 172
    .line 173
    move-result v11

    .line 174
    move v12, v4

    .line 175
    :goto_2
    if-ge v12, v11, :cond_3

    .line 176
    .line 177
    aget v13, v0, v12

    .line 178
    .line 179
    invoke-interface {v2, v12}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v14

    .line 183
    check-cast v14, Ljava/lang/String;

    .line 184
    .line 185
    invoke-virtual {v14}, Ljava/lang/String;->length()I

    .line 186
    .line 187
    .line 188
    move-result v14

    .line 189
    add-int/2addr v14, v13

    .line 190
    if-eqz v9, :cond_5

    .line 191
    .line 192
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 193
    .line 194
    .line 195
    move-result v14

    .line 196
    if-ne v13, v14, :cond_7

    .line 197
    .line 198
    goto :goto_3

    .line 199
    :cond_5
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 200
    .line 201
    .line 202
    move-result v15

    .line 203
    if-lt v14, v15, :cond_7

    .line 204
    .line 205
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 206
    .line 207
    .line 208
    move-result v14

    .line 209
    if-ge v13, v14, :cond_7

    .line 210
    .line 211
    :goto_3
    if-eqz v10, :cond_6

    .line 212
    .line 213
    invoke-interface {v2, v12}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v13

    .line 217
    check-cast v13, Ljava/lang/String;

    .line 218
    .line 219
    move-object/from16 v14, p0

    .line 220
    .line 221
    invoke-virtual {v14, v13}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->stripZwsp(Ljava/lang/String;)Ljava/lang/String;

    .line 222
    .line 223
    .line 224
    move-result-object v13

    .line 225
    invoke-virtual {v13}, Ljava/lang/String;->length()I

    .line 226
    .line 227
    .line 228
    move-result v13

    .line 229
    if-eqz v13, :cond_7

    .line 230
    .line 231
    :cond_6
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    move-result-object v13

    .line 235
    new-instance v15, Ljava/lang/StringBuilder;

    .line 236
    .line 237
    invoke-direct {v15, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 238
    .line 239
    .line 240
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v13

    .line 247
    invoke-virtual {v3, v12, v13}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 248
    .line 249
    .line 250
    :cond_7
    add-int/lit8 v12, v12, 0x1

    .line 251
    .line 252
    goto :goto_2

    .line 253
    :cond_8
    const/4 v7, 0x0

    .line 254
    const/16 v8, 0x3e

    .line 255
    .line 256
    const-string v4, "\n"

    .line 257
    .line 258
    const/4 v5, 0x0

    .line 259
    const/4 v6, 0x0

    .line 260
    invoke-static/range {v3 .. v8}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    return-object v0
.end method


# virtual methods
.method public final serialize(Ljava/lang/String;Ljava/util/List;)Ljava/lang/String;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;)",
            "Ljava/lang/String;"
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
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-object p1

    .line 14
    :cond_0
    new-instance v2, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    shl-int/lit8 v0, v0, 0x1

    .line 21
    .line 22
    invoke-direct {v2, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 23
    .line 24
    .line 25
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    const/4 v1, 0x0

    .line 34
    if-eqz v0, :cond_3

    .line 35
    .line 36
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    move-object v6, v0

    .line 41
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 42
    .line 43
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    invoke-static {v0, v1, v3}, Lhw3;->c(III)I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 60
    .line 61
    .line 62
    move-result v4

    .line 63
    invoke-static {v3, v1, v4}, Lhw3;->c(III)I

    .line 64
    .line 65
    .line 66
    move-result v7

    .line 67
    move v4, v0

    .line 68
    move v5, v4

    .line 69
    :goto_1
    if-ge v5, v7, :cond_2

    .line 70
    .line 71
    invoke-virtual {p1, v5}, Ljava/lang/String;->charAt(I)C

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    const/16 v1, 0xa

    .line 76
    .line 77
    if-ne v0, v1, :cond_1

    .line 78
    .line 79
    move-object v1, p0

    .line 80
    move-object v3, p1

    .line 81
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->addSegmentEvents(Ljava/util/List;Ljava/lang/String;IILcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 82
    .line 83
    .line 84
    add-int/lit8 p0, v5, 0x1

    .line 85
    .line 86
    move v4, p0

    .line 87
    goto :goto_2

    .line 88
    :cond_1
    move-object v1, p0

    .line 89
    move-object v3, p1

    .line 90
    :goto_2
    add-int/lit8 v5, v5, 0x1

    .line 91
    .line 92
    move-object p0, v1

    .line 93
    move-object p1, v3

    .line 94
    goto :goto_1

    .line 95
    :cond_2
    move-object v1, p0

    .line 96
    move-object v3, p1

    .line 97
    move v5, v7

    .line 98
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->addSegmentEvents(Ljava/util/List;Ljava/lang/String;IILcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 99
    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_3
    move-object v3, p1

    .line 103
    sget-object p1, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->BOUNDARY_COMPARATOR:Ljava/util/Comparator;

    .line 104
    .line 105
    invoke-static {v2, p1}, Lu20;->n(Ljava/util/List;Ljava/util/Comparator;)V

    .line 106
    .line 107
    .line 108
    new-instance p1, Ljava/lang/StringBuilder;

    .line 109
    .line 110
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 111
    .line 112
    .line 113
    move-result p2

    .line 114
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    shl-int/lit8 v0, v0, 0x2

    .line 119
    .line 120
    add-int/2addr p2, v0

    .line 121
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 125
    .line 126
    .line 127
    move-result-object p2

    .line 128
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    :goto_3
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 132
    .line 133
    .line 134
    move-result v0

    .line 135
    if-eqz v0, :cond_7

    .line 136
    .line 137
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    check-cast v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;

    .line 145
    .line 146
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getPosition()I

    .line 147
    .line 148
    .line 149
    move-result v2

    .line 150
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 151
    .line 152
    .line 153
    move-result v4

    .line 154
    if-le v2, v4, :cond_4

    .line 155
    .line 156
    move v2, v4

    .line 157
    :cond_4
    if-le v2, v1, :cond_5

    .line 158
    .line 159
    invoke-virtual {p1, v3, v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    move v1, v2

    .line 163
    :cond_5
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->isOpening()Z

    .line 164
    .line 165
    .line 166
    move-result v2

    .line 167
    if-eqz v2, :cond_6

    .line 168
    .line 169
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->openingDelimiter(Lcom/swmansion/enriched/markdown/input/model/StyleType;)Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 178
    .line 179
    .line 180
    goto :goto_3

    .line 181
    :cond_6
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer$BoundaryEvent;->getUrl()Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    invoke-direct {p0, v2, v0}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->closingDelimiter(Lcom/swmansion/enriched/markdown/input/model/StyleType;Ljava/lang/String;)Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 194
    .line 195
    .line 196
    goto :goto_3

    .line 197
    :cond_7
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 198
    .line 199
    .line 200
    move-result p0

    .line 201
    if-ge v1, p0, :cond_8

    .line 202
    .line 203
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 204
    .line 205
    .line 206
    move-result p0

    .line 207
    invoke-virtual {p1, v3, v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 208
    .line 209
    .line 210
    :cond_8
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object p0

    .line 214
    return-object p0
.end method

.method public final serialize(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Ljava/lang/String;"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 215
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->serializeWithAnchors(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Lkotlin/jvm/functions/Function1;)Ljava/lang/String;

    move-result-object p1

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->stripZwsp(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public final stripZwsp(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "\u200b"

    .line 5
    .line 6
    const-string v0, ""

    .line 7
    .line 8
    invoke-static {p1, p0, v0}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method
