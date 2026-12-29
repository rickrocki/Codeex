.class final Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/parser/Parser;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ParseKey"
.end annotation


# instance fields
.field private final activeBlockSlotIds:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final annotateImages:Z

.field private final flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

.field private final inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final isGFM:Z

.field private final linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final markdown:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/parser/Md4cFlags;",
            "Z",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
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
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 16
    .line 17
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 18
    .line 19
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 20
    .line 21
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 22
    .line 23
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 24
    .line 25
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 26
    .line 27
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;ZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 42
    .line 43
    :cond_6
    move-object p8, p6

    .line 44
    move p9, p7

    .line 45
    move-object p6, p4

    .line 46
    move-object p7, p5

    .line 47
    move-object p4, p2

    .line 48
    move p5, p3

    .line 49
    move-object p2, p0

    .line 50
    move-object p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/parser/Md4cFlags;",
            "Z",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;Z)",
            "Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;"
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
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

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
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 36
    .line 37
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 38
    .line 39
    if-eq v1, v3, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 43
    .line 44
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 45
    .line 46
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-nez v1, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 54
    .line 55
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 56
    .line 57
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-nez v1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 65
    .line 66
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 67
    .line 68
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-nez v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 76
    .line 77
    iget-boolean p1, p1, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 78
    .line 79
    if-eq p0, p1, :cond_8

    .line 80
    .line 81
    return v2

    .line 82
    :cond_8
    return v0
.end method

.method public final getActiveBlockSlotIds()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAnnotateImages()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFlags()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInlineCodeLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkdown()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 19
    .line 20
    invoke-static {v2, v1, v0}, Les2;->c(IIZ)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 25
    .line 26
    const/4 v3, 0x0

    .line 27
    if-nez v2, :cond_0

    .line 28
    .line 29
    move v2, v3

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->hashCode()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    :goto_0
    add-int/2addr v0, v2

    .line 36
    mul-int/2addr v0, v1

    .line 37
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 38
    .line 39
    if-eqz v2, :cond_1

    .line 40
    .line 41
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->hashCode()I

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    :cond_1
    add-int/2addr v0, v3

    .line 46
    mul-int/2addr v0, v1

    .line 47
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 48
    .line 49
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    add-int/2addr v2, v0

    .line 54
    mul-int/2addr v2, v1

    .line 55
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 56
    .line 57
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    add-int/2addr p0, v2

    .line 62
    return p0
.end method

.method public final isGFM()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 2
    .line 3
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->markdown:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->flags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->isGFM:Z

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->activeBlockSlotIds:Ljava/util/Set;

    .line 12
    .line 13
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;->annotateImages:Z

    .line 14
    .line 15
    new-instance v6, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v7, "ParseKey(markdown="

    .line 18
    .line 19
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", flags="

    .line 26
    .line 27
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ", isGFM="

    .line 34
    .line 35
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v0, ", linkRegex="

    .line 42
    .line 43
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, ", inlineCodeLinkRegex="

    .line 50
    .line 51
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v0, ", activeBlockSlotIds="

    .line 58
    .line 59
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v0, ", annotateImages="

    .line 66
    .line 67
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string p0, ")"

    .line 74
    .line 75
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0
.end method
