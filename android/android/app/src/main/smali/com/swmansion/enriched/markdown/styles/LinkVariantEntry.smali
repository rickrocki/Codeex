.class public final Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;


# instance fields
.field private final backgroundColor:I

.field private final color:I

.field private final fontFamily:Ljava/lang/String;

.field private final pattern:Ljava/lang/String;

.field private final pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

.field private final underline:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 11
    .line 12
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 15
    .line 16
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 17
    .line 18
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 21
    .line 22
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 7

    and-int/lit8 p8, p7, 0x10

    if-eqz p8, :cond_0

    .line 23
    const-string p5, ""

    :cond_0
    move-object v5, p5

    and-int/lit8 p7, p7, 0x20

    if-eqz p7, :cond_1

    const/4 p6, 0x0

    :cond_1
    move-object v0, p0

    move-object v1, p1

    move v2, p2

    move v3, p3

    move v4, p4

    move-object v6, p6

    .line 24
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;-><init>(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p8, p7, 0x8

    .line 20
    .line 21
    if-eqz p8, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p8, p7, 0x10

    .line 26
    .line 27
    if-eqz p8, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p7, p7, 0x20

    .line 32
    .line 33
    if-eqz p7, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 36
    .line 37
    :cond_5
    move-object p7, p5

    .line 38
    move-object p8, p6

    .line 39
    move p5, p3

    .line 40
    move p6, p4

    .line 41
    move-object p3, p1

    .line 42
    move p4, p2

    .line 43
    move-object p2, p0

    .line 44
    invoke-virtual/range {p2 .. p8}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->copy(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p6}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;-><init>(Ljava/lang/String;IZILjava/lang/String;Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 32
    .line 33
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 39
    .line 40
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 41
    .line 42
    if-eq v1, v3, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 46
    .line 47
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-nez v1, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 57
    .line 58
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 59
    .line 60
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    if-nez p0, :cond_7

    .line 65
    .line 66
    return v2

    .line 67
    :cond_7
    return v0
.end method

.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPattern()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPill()Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 35
    .line 36
    if-nez p0, :cond_0

    .line 37
    .line 38
    const/4 p0, 0x0

    .line 39
    goto :goto_0

    .line 40
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->hashCode()I

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    :goto_0
    add-int/2addr v0, p0

    .line 45
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->color:I

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->underline:Z

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->backgroundColor:I

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->fontFamily:Ljava/lang/String;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 12
    .line 13
    const-string v5, ", color="

    .line 14
    .line 15
    const-string v6, ", underline="

    .line 16
    .line 17
    const-string v7, "LinkVariantEntry(pattern="

    .line 18
    .line 19
    invoke-static {v7, v0, v5, v6, v1}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string v1, ", backgroundColor="

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, ", fontFamily="

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v1, ", pill="

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string p0, ")"

    .line 51
    .line 52
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0
.end method
