.class public final Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final copyAsMarkdown:Z

.field private final copyAsMarkdownLabel:Ljava/lang/String;

.field private final copyImageUrl:Z

.field private final copyImageUrlLabel:Ljava/lang/String;

.field private final copyImageUrlPluralTemplates:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final copyImageUrlsLabel:Ljava/lang/String;

.field private final copyLabel:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 10

    .line 52
    const/16 v8, 0x7f

    const/4 v9, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(ZZ",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 45
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 46
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 47
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 48
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 49
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 50
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 51
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    return-void
.end method

.method public synthetic constructor <init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eqz p9, :cond_0

    .line 5
    .line 6
    move p1, v0

    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    move p2, v0

    .line 12
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 13
    .line 14
    const-string v0, ""

    .line 15
    .line 16
    if-eqz p9, :cond_2

    .line 17
    .line 18
    move-object p3, v0

    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    move-object p4, v0

    .line 24
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 25
    .line 26
    if-eqz p9, :cond_4

    .line 27
    .line 28
    move-object p5, v0

    .line 29
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 30
    .line 31
    if-eqz p9, :cond_5

    .line 32
    .line 33
    move-object p6, v0

    .line 34
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 35
    .line 36
    if-eqz p8, :cond_6

    .line 37
    .line 38
    sget-object p7, Lvk0;->W:Lvk0;

    .line 39
    .line 40
    :cond_6
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 42
    .line 43
    :cond_6
    move-object p8, p6

    .line 44
    move-object p9, p7

    .line 45
    move-object p6, p4

    .line 46
    move-object p7, p5

    .line 47
    move p4, p2

    .line 48
    move-object p5, p3

    .line 49
    move-object p2, p0

    .line 50
    move p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copy(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(ZZ",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)",
            "Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 17
    .line 18
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 19
    .line 20
    .line 21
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 21
    .line 22
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 30
    .line 31
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-nez v1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 39
    .line 40
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 50
    .line 51
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 52
    .line 53
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-nez v1, :cond_6

    .line 58
    .line 59
    return v2

    .line 60
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 61
    .line 62
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    if-nez v1, :cond_7

    .line 69
    .line 70
    return v2

    .line 71
    :cond_7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 72
    .line 73
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 74
    .line 75
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result p0

    .line 79
    if-nez p0, :cond_8

    .line 80
    .line 81
    return v2

    .line 82
    :cond_8
    return v0
.end method

.method public final getCopyAsMarkdown()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCopyAsMarkdownLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCopyImageUrl()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCopyImageUrlLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCopyImageUrlPluralTemplates()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCopyImageUrlsLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCopyLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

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
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 41
    .line 42
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    add-int/2addr p0, v0

    .line 47
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdown:Z

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrl:Z

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyLabel:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlLabel:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlsLabel:Ljava/lang/String;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->copyImageUrlPluralTemplates:Ljava/util/List;

    .line 14
    .line 15
    new-instance v6, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v7, "SelectionMenuConfig(copyAsMarkdown="

    .line 18
    .line 19
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", copyImageUrl="

    .line 26
    .line 27
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ", copyLabel="

    .line 34
    .line 35
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v0, ", copyAsMarkdownLabel="

    .line 39
    .line 40
    const-string v1, ", copyImageUrlLabel="

    .line 41
    .line 42
    invoke-static {v6, v2, v0, v3, v1}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const-string v0, ", copyImageUrlsLabel="

    .line 46
    .line 47
    const-string v1, ", copyImageUrlPluralTemplates="

    .line 48
    .line 49
    invoke-static {v6, v4, v0, v5, v1}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string p0, ")"

    .line 56
    .line 57
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0
.end method
