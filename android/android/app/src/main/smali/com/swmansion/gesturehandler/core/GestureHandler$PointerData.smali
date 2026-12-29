.class final Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/GestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "PointerData"
.end annotation


# instance fields
.field private absoluteX:F

.field private absoluteY:F

.field private final pointerId:I

.field private x:F

.field private y:F


# direct methods
.method public constructor <init>(IFFFF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 7
    .line 8
    iput p3, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 9
    .line 10
    iput p4, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 11
    .line 12
    iput p5, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;IFFFFILjava/lang/Object;)Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p6, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p6, p6, 0x10

    .line 26
    .line 27
    if-eqz p6, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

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
    invoke-virtual/range {p2 .. p7}, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->copy(IFFFF)Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(IFFFF)Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;-><init>(IFFFF)V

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
    instance-of v1, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;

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
    check-cast p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 21
    .line 22
    iget v3, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 23
    .line 24
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-eqz v1, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 32
    .line 33
    iget v3, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 34
    .line 35
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget v1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 43
    .line 44
    iget v3, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 45
    .line 46
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-eqz v1, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 54
    .line 55
    iget p1, p1, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 56
    .line 57
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    if-eqz p0, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    return v0
.end method

.method public final getAbsoluteX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 2
    .line 3
    return p0
.end method

.method public final getAbsoluteY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPointerId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 2
    .line 3
    return p0
.end method

.method public final getX()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 2
    .line 3
    return p0
.end method

.method public final getY()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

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
    iget v2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 29
    .line 30
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public final setAbsoluteX(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 2
    .line 3
    return-void
.end method

.method public final setAbsoluteY(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 2
    .line 3
    return-void
.end method

.method public final setX(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 2
    .line 3
    return-void
.end method

.method public final setY(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 2
    .line 3
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget v0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->pointerId:I

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->x:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->y:F

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteX:F

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/gesturehandler/core/GestureHandler$PointerData;->absoluteY:F

    .line 10
    .line 11
    new-instance v4, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v5, "PointerData(pointerId="

    .line 14
    .line 15
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", x="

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
    const-string v0, ", y="

    .line 30
    .line 31
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v0, ", absoluteX="

    .line 35
    .line 36
    const-string v1, ", absoluteY="

    .line 37
    .line 38
    invoke-static {v4, v2, v0, v3, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    const-string p0, ")"

    .line 45
    .line 46
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0
.end method
