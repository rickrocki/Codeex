.class public final Lcom/swmansion/enriched/markdown/input/model/CaretRect;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final height:F

.field private final width:F

.field private final x:F

.field private final y:F


# direct methods
.method public constructor <init>(FFFF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 7
    .line 8
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 11
    .line 12
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/model/CaretRect;FFFFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/model/CaretRect;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->copy(FFFF)Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FFFF)Lcom/swmansion/enriched/markdown/input/model/CaretRect;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;-><init>(FFFF)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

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
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 47
    .line 48
    iget p1, p1, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 49
    .line 50
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-eqz p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final getHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 2
    .line 3
    return p0
.end method

.method public final getWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 2
    .line 3
    return p0
.end method

.method public final getX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 2
    .line 3
    return p0
.end method

.method public final getY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public final putInto(Lcom/facebook/react/bridge/WritableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 5
    .line 6
    float-to-double v0, v0

    .line 7
    const-string v2, "x"

    .line 8
    .line 9
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 10
    .line 11
    .line 12
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 13
    .line 14
    float-to-double v0, v0

    .line 15
    const-string v2, "y"

    .line 16
    .line 17
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 18
    .line 19
    .line 20
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 21
    .line 22
    float-to-double v0, v0

    .line 23
    const-string v2, "width"

    .line 24
    .line 25
    invoke-interface {p1, v2, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 26
    .line 27
    .line 28
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 29
    .line 30
    float-to-double v0, p0

    .line 31
    const-string p0, "height"

    .line 32
    .line 33
    invoke-interface {p1, p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->x:F

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->y:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->width:F

    .line 6
    .line 7
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->height:F

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "CaretRect(x="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", y="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", width="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", height="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
