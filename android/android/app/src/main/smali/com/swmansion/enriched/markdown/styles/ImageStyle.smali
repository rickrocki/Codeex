.class public final Lcom/swmansion/enriched/markdown/styles/ImageStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;


# instance fields
.field private final aspectRatio:F

.field private final borderRadius:F

.field private final height:F

.field private final marginBottom:F

.field private final marginTop:F

.field private final maxHeight:F

.field private final resizeMode:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ImageStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FFFLjava/lang/String;FFF)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 12
    .line 13
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 14
    .line 15
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 16
    .line 17
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 18
    .line 19
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 20
    .line 21
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/ImageStyle;FFFLjava/lang/String;FFFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/ImageStyle;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget p6, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget p7, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 42
    .line 43
    :cond_6
    move p8, p6

    .line 44
    move p9, p7

    .line 45
    move-object p6, p4

    .line 46
    move p7, p5

    .line 47
    move p4, p2

    .line 48
    move p5, p3

    .line 49
    move-object p2, p0

    .line 50
    move p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->copy(FFFLjava/lang/String;FFF)Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FFFLjava/lang/String;FFF)Lcom/swmansion/enriched/markdown/styles/ImageStyle;
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;-><init>(FFFLjava/lang/String;FFF)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 58
    .line 59
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 60
    .line 61
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 69
    .line 70
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 71
    .line 72
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-eqz v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 80
    .line 81
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 82
    .line 83
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    if-eqz p0, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    return v0
.end method

.method public final getAspectRatio()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getResizeMode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 41
    .line 42
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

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
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->height:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->maxHeight:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->aspectRatio:F

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->resizeMode:Ljava/lang/String;

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->borderRadius:F

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginTop:F

    .line 12
    .line 13
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->marginBottom:F

    .line 14
    .line 15
    new-instance v6, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v7, "ImageStyle(height="

    .line 18
    .line 19
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", maxHeight="

    .line 26
    .line 27
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ", aspectRatio="

    .line 34
    .line 35
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v0, ", resizeMode="

    .line 42
    .line 43
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, ", borderRadius="

    .line 50
    .line 51
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string v0, ", marginTop="

    .line 55
    .line 56
    const-string v1, ", marginBottom="

    .line 57
    .line 58
    invoke-static {v6, v4, v0, v5, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string p0, ")"

    .line 65
    .line 66
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    return-object p0
.end method
