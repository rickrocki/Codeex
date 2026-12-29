.class public final Lcom/swmansion/enriched/markdown/styles/VideoStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;

.field private static final DEFAULT_ASPECT_RATIO:F = 1.7777778f


# instance fields
.field private final aspectRatio:F

.field private final backgroundColor:I

.field private final borderRadius:F

.field private final marginBottom:F

.field private final marginTop:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/VideoStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FFFFI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 7
    .line 8
    iput p3, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 11
    .line 12
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/VideoStyle;FFFFIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/VideoStyle;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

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
    move p3, p1

    .line 37
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->copy(FFFFI)Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FFFFI)Lcom/swmansion/enriched/markdown/styles/VideoStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;-><init>(FFFFI)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 27
    .line 28
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 38
    .line 39
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 49
    .line 50
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 58
    .line 59
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 60
    .line 61
    if-eq p0, p1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    return v0
.end method

.method public final getAspectRatio()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getResolvedAspectRatio()F
    .locals 1

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    cmpl-float v0, p0, v0

    .line 5
    .line 6
    if-lez v0, :cond_0

    .line 7
    .line 8
    return p0

    .line 9
    :cond_0
    const p0, 0x3fe38e39

    .line 10
    .line 11
    .line 12
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 29
    .line 30
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginTop:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->marginBottom:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->borderRadius:F

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->aspectRatio:F

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->backgroundColor:I

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "VideoStyle(marginTop="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", marginBottom="

    .line 22
    .line 23
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", borderRadius="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v0, ", aspectRatio="

    .line 35
    .line 36
    const-string v1, ", backgroundColor="

    .line 37
    .line 38
    invoke-static {v4, v2, v0, v3, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 39
    .line 40
    .line 41
    const-string v0, ")"

    .line 42
    .line 43
    invoke-static {v4, p0, v0}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0
.end method
