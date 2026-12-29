.class public final Lcom/swmansion/gesturehandler/core/StylusData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/StylusData$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/StylusData$Companion;


# instance fields
.field private final altitudeAngle:D

.field private final azimuthAngle:D

.field private final pressure:D

.field private final tiltX:D

.field private final tiltY:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/StylusData$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/StylusData$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/StylusData;->Companion:Lcom/swmansion/gesturehandler/core/StylusData$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 13

    .line 39
    const/16 v11, 0x1f

    const/4 v12, 0x0

    const-wide/16 v1, 0x0

    const-wide/16 v3, 0x0

    const-wide/16 v5, 0x0

    const-wide/16 v7, 0x0

    const-wide/16 v9, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v12}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDDILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(DDDDD)V
    .locals 0

    .line 33
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 34
    iput-wide p1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 35
    iput-wide p3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 36
    iput-wide p5, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 37
    iput-wide p7, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 38
    iput-wide p9, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    return-void
.end method

.method public synthetic constructor <init>(DDDDDILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 2

    .line 1
    and-int/lit8 p12, p11, 0x1

    .line 2
    .line 3
    const-wide/16 v0, 0x0

    .line 4
    .line 5
    if-eqz p12, :cond_0

    .line 6
    .line 7
    move-wide p1, v0

    .line 8
    :cond_0
    and-int/lit8 p12, p11, 0x2

    .line 9
    .line 10
    if-eqz p12, :cond_1

    .line 11
    .line 12
    move-wide p3, v0

    .line 13
    :cond_1
    and-int/lit8 p12, p11, 0x4

    .line 14
    .line 15
    if-eqz p12, :cond_2

    .line 16
    .line 17
    move-wide p5, v0

    .line 18
    :cond_2
    and-int/lit8 p12, p11, 0x8

    .line 19
    .line 20
    if-eqz p12, :cond_3

    .line 21
    .line 22
    move-wide p7, v0

    .line 23
    :cond_3
    and-int/lit8 p11, p11, 0x10

    .line 24
    .line 25
    if-eqz p11, :cond_4

    .line 26
    .line 27
    const-wide/high16 p9, -0x4010000000000000L    # -1.0

    .line 28
    .line 29
    :cond_4
    invoke-direct/range {p0 .. p10}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDD)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/gesturehandler/core/StylusData;DDDDDILjava/lang/Object;)Lcom/swmansion/gesturehandler/core/StylusData;
    .locals 11

    .line 1
    and-int/lit8 v0, p11, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p11, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p11, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 20
    .line 21
    move-wide v5, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_2
    move-wide/from16 v5, p5

    .line 24
    .line 25
    :goto_0
    and-int/lit8 p1, p11, 0x8

    .line 26
    .line 27
    if-eqz p1, :cond_3

    .line 28
    .line 29
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 30
    .line 31
    move-wide v7, p1

    .line 32
    goto :goto_1

    .line 33
    :cond_3
    move-wide/from16 v7, p7

    .line 34
    .line 35
    :goto_1
    and-int/lit8 p1, p11, 0x10

    .line 36
    .line 37
    if-eqz p1, :cond_4

    .line 38
    .line 39
    iget-wide p1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 40
    .line 41
    move-wide v9, p1

    .line 42
    :goto_2
    move-object v0, p0

    .line 43
    goto :goto_3

    .line 44
    :cond_4
    move-wide/from16 v9, p9

    .line 45
    .line 46
    goto :goto_2

    .line 47
    :goto_3
    invoke-virtual/range {v0 .. v10}, Lcom/swmansion/gesturehandler/core/StylusData;->copy(DDDDD)Lcom/swmansion/gesturehandler/core/StylusData;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DDDDD)Lcom/swmansion/gesturehandler/core/StylusData;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/StylusData;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p10}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDD)V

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
    instance-of v1, p1, Lcom/swmansion/gesturehandler/core/StylusData;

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
    check-cast p1, Lcom/swmansion/gesturehandler/core/StylusData;

    .line 12
    .line 13
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 14
    .line 15
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 36
    .line 37
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 47
    .line 48
    iget-wide v5, p1, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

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
    iget-wide v3, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 58
    .line 59
    iget-wide p0, p1, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 60
    .line 61
    invoke-static {v3, v4, p0, p1}, Ljava/lang/Double;->compare(DD)I

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-eqz p0, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    return v0
.end method

.method public final getAltitudeAngle()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getAzimuthAngle()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getPressure()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTiltX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTiltY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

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
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-wide v1, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 29
    .line 30
    invoke-static {v1, v2}, Ljava/lang/Double;->hashCode(D)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public final toReadableMap()Lcom/facebook/react/bridge/ReadableMap;
    .locals 4

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "tiltX"

    .line 6
    .line 7
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 8
    .line 9
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 10
    .line 11
    .line 12
    const-string v1, "tiltY"

    .line 13
    .line 14
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 15
    .line 16
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 17
    .line 18
    .line 19
    const-string v1, "altitudeAngle"

    .line 20
    .line 21
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 22
    .line 23
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 24
    .line 25
    .line 26
    const-string v1, "azimuthAngle"

    .line 27
    .line 28
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 29
    .line 30
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 31
    .line 32
    .line 33
    const-string v1, "pressure"

    .line 34
    .line 35
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 36
    .line 37
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 38
    .line 39
    .line 40
    return-object v0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget-wide v0, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltX:D

    .line 2
    .line 3
    iget-wide v2, p0, Lcom/swmansion/gesturehandler/core/StylusData;->tiltY:D

    .line 4
    .line 5
    iget-wide v4, p0, Lcom/swmansion/gesturehandler/core/StylusData;->altitudeAngle:D

    .line 6
    .line 7
    iget-wide v6, p0, Lcom/swmansion/gesturehandler/core/StylusData;->azimuthAngle:D

    .line 8
    .line 9
    iget-wide v8, p0, Lcom/swmansion/gesturehandler/core/StylusData;->pressure:D

    .line 10
    .line 11
    const-string p0, "StylusData(tiltX="

    .line 12
    .line 13
    const-string v10, ", tiltY="

    .line 14
    .line 15
    invoke-static {v0, v1, p0, v10}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v0, ", altitudeAngle="

    .line 23
    .line 24
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v0, ", azimuthAngle="

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v0, ", pressure="

    .line 39
    .line 40
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, v8, v9}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    const-string v0, ")"

    .line 47
    .line 48
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method
