.class public final Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;


# instance fields
.field private final color:I

.field private final fontFamily:Ljava/lang/String;

.field private final fontSize:F

.field private final fontWeight:Ljava/lang/String;

.field private final lineHeight:F

.field private final marginBottom:F

.field private final marginTop:F

.field private final textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ParagraphStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 18
    .line 19
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 20
    .line 21
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 22
    .line 23
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 24
    .line 25
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 26
    .line 27
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget p6, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget p7, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 48
    .line 49
    :cond_7
    move p9, p7

    .line 50
    move-object p10, p8

    .line 51
    move p7, p5

    .line 52
    move p8, p6

    .line 53
    move-object p5, p3

    .line 54
    move p6, p4

    .line 55
    move p3, p1

    .line 56
    move-object p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->copy(FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Lcom/swmansion/enriched/markdown/styles/TextAlignment;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFLcom/swmansion/enriched/markdown/styles/TextAlignment;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 54
    .line 55
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 56
    .line 57
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 65
    .line 66
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 67
    .line 68
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-eqz v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 76
    .line 77
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 78
    .line 79
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-eqz v1, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 87
    .line 88
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 89
    .line 90
    if-eq p0, p1, :cond_9

    .line 91
    .line 92
    return v2

    .line 93
    :cond_9
    return v0
.end method

.method public getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public getFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    add-int/2addr p0, v0

    .line 53
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontSize:F

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontFamily:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->fontWeight:Ljava/lang/String;

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->color:I

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginTop:F

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->marginBottom:F

    .line 12
    .line 13
    iget v6, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->lineHeight:F

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->textAlign:Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 16
    .line 17
    new-instance v7, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v8, "ParagraphStyle(fontSize="

    .line 20
    .line 21
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", fontFamily="

    .line 28
    .line 29
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", fontWeight="

    .line 36
    .line 37
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", color="

    .line 44
    .line 45
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", marginTop="

    .line 52
    .line 53
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string v0, ", marginBottom="

    .line 57
    .line 58
    const-string v1, ", lineHeight="

    .line 59
    .line 60
    invoke-static {v7, v4, v0, v5, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string v0, ", textAlign="

    .line 67
    .line 68
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    const-string p0, ")"

    .line 75
    .line 76
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    return-object p0
.end method
