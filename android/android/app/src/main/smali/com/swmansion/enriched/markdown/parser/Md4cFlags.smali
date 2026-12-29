.class public final Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

.field private static final DEFAULT:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;


# instance fields
.field private final admonitions:Z

.field private final hardSoftBreaks:Z

.field private final highlight:Z

.field private final latexMath:Z

.field private final permissiveAutolinks:Z

.field private final preserveBlankLines:Z

.field private final strikethrough:Z

.field private final subscript:Z

.field private final superscript:Z

.field private final underline:Z


# direct methods
.method static constructor <clinit>()V
    .locals 15

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->Companion:Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

    .line 8
    .line 9
    new-instance v2, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 10
    .line 11
    const/16 v13, 0x3ff

    .line 12
    .line 13
    const/4 v14, 0x0

    .line 14
    const/4 v3, 0x0

    .line 15
    const/4 v4, 0x0

    .line 16
    const/4 v5, 0x0

    .line 17
    const/4 v6, 0x0

    .line 18
    const/4 v7, 0x0

    .line 19
    const/4 v8, 0x0

    .line 20
    const/4 v9, 0x0

    .line 21
    const/4 v10, 0x0

    .line 22
    const/4 v11, 0x0

    .line 23
    const/4 v12, 0x0

    .line 24
    invoke-direct/range {v2 .. v14}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 25
    .line 26
    .line 27
    sput-object v2, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->DEFAULT:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 28
    .line 29
    return-void
.end method

.method public constructor <init>()V
    .locals 13

    .line 68
    const/16 v11, 0x3ff

    const/4 v12, 0x0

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

    move-object v0, p0

    invoke-direct/range {v0 .. v12}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZZZZZZZZZZ)V
    .locals 0

    .line 57
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 58
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 59
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 60
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 61
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 62
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 63
    iput-boolean p6, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 64
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 65
    iput-boolean p8, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 66
    iput-boolean p9, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 67
    iput-boolean p10, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    return-void
.end method

.method public synthetic constructor <init>(ZZZZZZZZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 2

    .line 1
    and-int/lit8 p12, p11, 0x1

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p12, :cond_0

    .line 5
    .line 6
    move p1, v0

    .line 7
    :cond_0
    and-int/lit8 p12, p11, 0x2

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    if-eqz p12, :cond_1

    .line 11
    .line 12
    move p2, v1

    .line 13
    :cond_1
    and-int/lit8 p12, p11, 0x4

    .line 14
    .line 15
    if-eqz p12, :cond_2

    .line 16
    .line 17
    move p3, v0

    .line 18
    :cond_2
    and-int/lit8 p12, p11, 0x8

    .line 19
    .line 20
    if-eqz p12, :cond_3

    .line 21
    .line 22
    move p4, v0

    .line 23
    :cond_3
    and-int/lit8 p12, p11, 0x10

    .line 24
    .line 25
    if-eqz p12, :cond_4

    .line 26
    .line 27
    move p5, v0

    .line 28
    :cond_4
    and-int/lit8 p12, p11, 0x20

    .line 29
    .line 30
    if-eqz p12, :cond_5

    .line 31
    .line 32
    move p6, v0

    .line 33
    :cond_5
    and-int/lit8 p12, p11, 0x40

    .line 34
    .line 35
    if-eqz p12, :cond_6

    .line 36
    .line 37
    move p7, v1

    .line 38
    :cond_6
    and-int/lit16 p12, p11, 0x80

    .line 39
    .line 40
    if-eqz p12, :cond_7

    .line 41
    .line 42
    move p8, v0

    .line 43
    :cond_7
    and-int/lit16 p12, p11, 0x100

    .line 44
    .line 45
    if-eqz p12, :cond_8

    .line 46
    .line 47
    move p9, v0

    .line 48
    :cond_8
    and-int/lit16 p11, p11, 0x200

    .line 49
    .line 50
    if-eqz p11, :cond_9

    .line 51
    .line 52
    move p10, v1

    .line 53
    :cond_9
    invoke-direct/range {p0 .. p10}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZ)V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method public static final synthetic access$getDEFAULT$cp()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->DEFAULT:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZZZZZZZZZZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    and-int/lit8 p12, p11, 0x1

    .line 2
    .line 3
    if-eqz p12, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p12, p11, 0x2

    .line 8
    .line 9
    if-eqz p12, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p12, p11, 0x4

    .line 14
    .line 15
    if-eqz p12, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p12, p11, 0x8

    .line 20
    .line 21
    if-eqz p12, :cond_3

    .line 22
    .line 23
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p12, p11, 0x10

    .line 26
    .line 27
    if-eqz p12, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p12, p11, 0x20

    .line 32
    .line 33
    if-eqz p12, :cond_5

    .line 34
    .line 35
    iget-boolean p6, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p12, p11, 0x40

    .line 38
    .line 39
    if-eqz p12, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p12, p11, 0x80

    .line 44
    .line 45
    if-eqz p12, :cond_7

    .line 46
    .line 47
    iget-boolean p8, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 48
    .line 49
    :cond_7
    and-int/lit16 p12, p11, 0x100

    .line 50
    .line 51
    if-eqz p12, :cond_8

    .line 52
    .line 53
    iget-boolean p9, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 54
    .line 55
    :cond_8
    and-int/lit16 p11, p11, 0x200

    .line 56
    .line 57
    if-eqz p11, :cond_9

    .line 58
    .line 59
    iget-boolean p10, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 60
    .line 61
    :cond_9
    move p11, p9

    .line 62
    move p12, p10

    .line 63
    move p9, p7

    .line 64
    move p10, p8

    .line 65
    move p7, p5

    .line 66
    move p8, p6

    .line 67
    move p5, p3

    .line 68
    move p6, p4

    .line 69
    move p3, p1

    .line 70
    move p4, p2

    .line 71
    move-object p2, p0

    .line 72
    invoke-virtual/range {p2 .. p12}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->copy(ZZZZZZZZZZ)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component10()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component9()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ZZZZZZZZZZ)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p10}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZ)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 21
    .line 22
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 28
    .line 29
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 30
    .line 31
    if-eq v1, v3, :cond_4

    .line 32
    .line 33
    return v2

    .line 34
    :cond_4
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 35
    .line 36
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 37
    .line 38
    if-eq v1, v3, :cond_5

    .line 39
    .line 40
    return v2

    .line 41
    :cond_5
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 42
    .line 43
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 44
    .line 45
    if-eq v1, v3, :cond_6

    .line 46
    .line 47
    return v2

    .line 48
    :cond_6
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 49
    .line 50
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 51
    .line 52
    if-eq v1, v3, :cond_7

    .line 53
    .line 54
    return v2

    .line 55
    :cond_7
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 56
    .line 57
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 58
    .line 59
    if-eq v1, v3, :cond_8

    .line 60
    .line 61
    return v2

    .line 62
    :cond_8
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 63
    .line 64
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 65
    .line 66
    if-eq v1, v3, :cond_9

    .line 67
    .line 68
    return v2

    .line 69
    :cond_9
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 70
    .line 71
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 72
    .line 73
    if-eq v1, v3, :cond_a

    .line 74
    .line 75
    return v2

    .line 76
    :cond_a
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 77
    .line 78
    iget-boolean p1, p1, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 79
    .line 80
    if-eq p0, p1, :cond_b

    .line 81
    .line 82
    return v2

    .line 83
    :cond_b
    return v0
.end method

.method public final getAdmonitions()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getHardSoftBreaks()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getHighlight()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLatexMath()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPermissiveAutolinks()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPreserveBlankLines()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getStrikethrough()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSubscript()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSuperscript()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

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
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 59
    .line 60
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    add-int/2addr p0, v0

    .line 65
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->underline:Z

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->latexMath:Z

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->superscript:Z

    .line 6
    .line 7
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->subscript:Z

    .line 8
    .line 9
    iget-boolean v4, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->strikethrough:Z

    .line 10
    .line 11
    iget-boolean v5, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->highlight:Z

    .line 12
    .line 13
    iget-boolean v6, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->permissiveAutolinks:Z

    .line 14
    .line 15
    iget-boolean v7, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->hardSoftBreaks:Z

    .line 16
    .line 17
    iget-boolean v8, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->preserveBlankLines:Z

    .line 18
    .line 19
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->admonitions:Z

    .line 20
    .line 21
    new-instance v9, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v10, "Md4cFlags(underline="

    .line 24
    .line 25
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", latexMath="

    .line 32
    .line 33
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", superscript="

    .line 40
    .line 41
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", subscript="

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
    const-string v0, ", strikethrough="

    .line 56
    .line 57
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v9, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v0, ", highlight="

    .line 64
    .line 65
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v9, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string v0, ", permissiveAutolinks="

    .line 72
    .line 73
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    const-string v0, ", hardSoftBreaks="

    .line 80
    .line 81
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v0, ", preserveBlankLines="

    .line 88
    .line 89
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string v0, ", admonitions="

    .line 96
    .line 97
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v9, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string p0, ")"

    .line 104
    .line 105
    invoke-virtual {v9, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    return-object p0
.end method
