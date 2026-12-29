.class public final Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;

.field private static final MAX_CACHED_PATTERNS:I = 0x40

.field private static final cache:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;

.field private static final invalid:Ljava/util/regex/Pattern;


# instance fields
.field private final caseInsensitive:Z

.field private final dotAll:Z

.field private final isDefault:Z

.field private final isDisabled:Z

.field private final pattern:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;

    .line 8
    .line 9
    const-string v0, "(?!)"

    .line 10
    .line 11
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->invalid:Ljava/util/regex/Pattern;

    .line 16
    .line 17
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;

    .line 18
    .line 19
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;-><init>()V

    .line 20
    .line 21
    .line 22
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->cache:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;

    .line 23
    .line 24
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;ZZZZ)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 8
    .line 9
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 10
    .line 11
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 12
    .line 13
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 14
    .line 15
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 16
    .line 17
    return-void
.end method

.method public static final synthetic access$getCache$cp()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->cache:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion$cache$1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getInvalid$cp()Ljava/util/regex/Pattern;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->invalid:Ljava/util/regex/Pattern;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/lang/String;ZZZZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 30
    .line 31
    :cond_4
    move p6, p4

    .line 32
    move p7, p5

    .line 33
    move p4, p2

    .line 34
    move p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->copy(Ljava/lang/String;ZZZZ)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method

.method private final getFlags()I
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    const/4 v0, 0x2

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move v0, v1

    .line 9
    :goto_0
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 10
    .line 11
    if-eqz p0, :cond_1

    .line 12
    .line 13
    const/16 v1, 0x20

    .line 14
    .line 15
    :cond_1
    or-int/2addr v0, v1

    .line 16
    return v0
.end method

.method private final isActive()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-lez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Ljava/lang/String;ZZZZ)Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;-><init>(Ljava/lang/String;ZZZZ)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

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
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 25
    .line 26
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 32
    .line 33
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 39
    .line 40
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 41
    .line 42
    if-eq v1, v3, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 46
    .line 47
    iget-boolean p1, p1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 48
    .line 49
    if-eq p0, p1, :cond_6

    .line 50
    .line 51
    return v2

    .line 52
    :cond_6
    return v0
.end method

.method public final getCaseInsensitive()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCompiled()Ljava/util/regex/Pattern;
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isActive()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 10
    .line 11
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getFlags()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {v0, v1, p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;->compiledPattern(Ljava/lang/String;I)Ljava/util/regex/Pattern;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return-object p0
.end method

.method public final getCompiledWholeSpan()Ljava/util/regex/Pattern;
    .locals 4

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isActive()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->Companion:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 10
    .line 11
    const-string v2, "\\A(?:"

    .line 12
    .line 13
    const-string v3, ")\\z"

    .line 14
    .line 15
    invoke-static {v2, v1, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getFlags()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    invoke-virtual {v0, v1, p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig$Companion;->compiledPattern(Ljava/lang/String;I)Ljava/util/regex/Pattern;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0

    .line 28
    :cond_0
    const/4 p0, 0x0

    .line 29
    return-object p0
.end method

.method public final getDotAll()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPattern()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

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
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 29
    .line 30
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public final isDefault()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isDisabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->caseInsensitive:Z

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->dotAll:Z

    .line 6
    .line 7
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled:Z

    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault:Z

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "LinkRegexConfig(pattern="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", caseInsensitive="

    .line 22
    .line 23
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", dotAll="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", isDisabled="

    .line 38
    .line 39
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", isDefault="

    .line 46
    .line 47
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string p0, ")"

    .line 54
    .line 55
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
