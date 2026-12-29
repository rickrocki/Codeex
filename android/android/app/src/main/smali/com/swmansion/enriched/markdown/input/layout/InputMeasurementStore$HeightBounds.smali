.class final Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "HeightBounds"
.end annotation


# instance fields
.field private final laidOutHeight:Ljava/lang/Float;

.field private final maxHeight:F

.field private final measuredHeight:F


# direct methods
.method public constructor <init>(FFLjava/lang/Float;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 7
    .line 8
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(FFLjava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_0

    const/4 p3, 0x0

    .line 11
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;-><init>(FFLjava/lang/Float;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;FFLjava/lang/Float;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->copy(FFLjava/lang/Float;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(FFLjava/lang/Float;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;-><init>(FFLjava/lang/Float;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 36
    .line 37
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 38
    .line 39
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-nez p0, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    return v0
.end method

.method public final getLaidOutHeight()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaxHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMeasuredHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 17
    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    :goto_0
    add-int/2addr v0, p0

    .line 27
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->maxHeight:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->measuredHeight:F

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->laidOutHeight:Ljava/lang/Float;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "HeightBounds(maxHeight="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", measuredHeight="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", laidOutHeight="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
