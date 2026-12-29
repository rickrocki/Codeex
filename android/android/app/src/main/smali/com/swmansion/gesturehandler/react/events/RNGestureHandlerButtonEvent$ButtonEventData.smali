.class final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ButtonEventData"
.end annotation


# instance fields
.field private final absoluteX:D

.field private final absoluteY:D

.field private final numberOfPointers:I

.field private final pointerInside:Z

.field private final pointerType:I

.field private final x:D

.field private final y:D


# direct methods
.method public constructor <init>(DDDDIIZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 5
    .line 6
    iput-wide p3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 7
    .line 8
    iput-wide p5, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 9
    .line 10
    iput-wide p7, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 11
    .line 12
    iput p9, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 13
    .line 14
    iput p10, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 15
    .line 16
    iput-boolean p11, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 17
    .line 18
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;DDDDIIZILjava/lang/Object;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;
    .locals 12

    .line 1
    and-int/lit8 v0, p12, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p12, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 13
    .line 14
    move-wide v3, p1

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    move-wide v3, p3

    .line 17
    :goto_0
    and-int/lit8 p1, p12, 0x4

    .line 18
    .line 19
    if-eqz p1, :cond_2

    .line 20
    .line 21
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 22
    .line 23
    move-wide v5, p1

    .line 24
    goto :goto_1

    .line 25
    :cond_2
    move-wide/from16 v5, p5

    .line 26
    .line 27
    :goto_1
    and-int/lit8 p1, p12, 0x8

    .line 28
    .line 29
    if-eqz p1, :cond_3

    .line 30
    .line 31
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 32
    .line 33
    move-wide v7, p1

    .line 34
    goto :goto_2

    .line 35
    :cond_3
    move-wide/from16 v7, p7

    .line 36
    .line 37
    :goto_2
    and-int/lit8 p1, p12, 0x10

    .line 38
    .line 39
    if-eqz p1, :cond_4

    .line 40
    .line 41
    iget p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 42
    .line 43
    move v9, p1

    .line 44
    goto :goto_3

    .line 45
    :cond_4
    move/from16 v9, p9

    .line 46
    .line 47
    :goto_3
    and-int/lit8 p1, p12, 0x20

    .line 48
    .line 49
    if-eqz p1, :cond_5

    .line 50
    .line 51
    iget p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 52
    .line 53
    move v10, p1

    .line 54
    goto :goto_4

    .line 55
    :cond_5
    move/from16 v10, p10

    .line 56
    .line 57
    :goto_4
    and-int/lit8 p1, p12, 0x40

    .line 58
    .line 59
    if-eqz p1, :cond_6

    .line 60
    .line 61
    iget-boolean p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 62
    .line 63
    move v11, p1

    .line 64
    :goto_5
    move-object v0, p0

    .line 65
    goto :goto_6

    .line 66
    :cond_6
    move/from16 v11, p11

    .line 67
    .line 68
    goto :goto_5

    .line 69
    :goto_6
    invoke-virtual/range {v0 .. v11}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->copy(DDDDIIZ)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(DDDDIIZ)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p11}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;-><init>(DDDDIIZ)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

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
    check-cast p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 12
    .line 13
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 16
    .line 17
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 27
    .line 28
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 36
    .line 37
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 38
    .line 39
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 47
    .line 48
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 49
    .line 50
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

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
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 58
    .line 59
    iget v3, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 60
    .line 61
    if-eq v1, v3, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 65
    .line 66
    iget v3, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 67
    .line 68
    if-eq v1, v3, :cond_7

    .line 69
    .line 70
    return v2

    .line 71
    :cond_7
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 72
    .line 73
    iget-boolean p1, p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 74
    .line 75
    if-eq p0, p1, :cond_8

    .line 76
    .line 77
    return v2

    .line 78
    :cond_8
    return v0
.end method

.method public final getAbsoluteX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getAbsoluteY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getNumberOfPointers()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPointerInside()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPointerType()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 2
    .line 3
    return p0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->hashCode(D)I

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
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 35
    .line 36
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 41
    .line 42
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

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
    .locals 12

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 4
    .line 5
    iget-wide v4, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 6
    .line 7
    iget-wide v6, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 8
    .line 9
    iget v8, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 10
    .line 11
    iget v9, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 12
    .line 13
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 14
    .line 15
    const-string v10, "ButtonEventData(x="

    .line 16
    .line 17
    const-string v11, ", y="

    .line 18
    .line 19
    invoke-static {v0, v1, v10, v11}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string v1, ", absoluteX="

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, ", absoluteY="

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v1, ", numberOfPointers="

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string v1, ", pointerType="

    .line 51
    .line 52
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    const-string v1, ", pointerInside="

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string p0, ")"

    .line 67
    .line 68
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    return-object p0
.end method

.method public final toWritableMap()Lcom/facebook/react/bridge/WritableMap;
    .locals 4

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "x"

    .line 6
    .line 7
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->x:D

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 10
    .line 11
    .line 12
    const-string v1, "y"

    .line 13
    .line 14
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->y:D

    .line 15
    .line 16
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 17
    .line 18
    .line 19
    const-string v1, "absoluteX"

    .line 20
    .line 21
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteX:D

    .line 22
    .line 23
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 24
    .line 25
    .line 26
    const-string v1, "absoluteY"

    .line 27
    .line 28
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->absoluteY:D

    .line 29
    .line 30
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 31
    .line 32
    .line 33
    const-string v1, "numberOfPointers"

    .line 34
    .line 35
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->numberOfPointers:I

    .line 36
    .line 37
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 38
    .line 39
    .line 40
    const-string v1, "pointerType"

    .line 41
    .line 42
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerType:I

    .line 43
    .line 44
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 45
    .line 46
    .line 47
    const-string v1, "pointerInside"

    .line 48
    .line 49
    iget-boolean p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->pointerInside:Z

    .line 50
    .line 51
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 52
    .line 53
    .line 54
    return-object v0
.end method
