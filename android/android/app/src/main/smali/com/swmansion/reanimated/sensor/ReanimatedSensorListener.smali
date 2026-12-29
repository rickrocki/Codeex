.class public final Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/hardware/SensorEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener$WhenMappings;
    }
.end annotation


# instance fields
.field private didWarnAboutMislabeledEvent:Z

.field private final display:Landroid/view/Display;

.field private final interval:D

.field private lastRead:D

.field private final orientation:[F

.field private final quaternion:[F

.field private final rotation:[F

.field private final sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

.field private final setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/nativeProxy/SensorSetter;DLandroid/view/Display;Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;

    .line 14
    .line 15
    iput-wide p2, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->interval:D

    .line 16
    .line 17
    iput-object p4, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->display:Landroid/view/Display;

    .line 18
    .line 19
    iput-object p5, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 20
    .line 21
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 22
    .line 23
    .line 24
    move-result-wide p1

    .line 25
    long-to-double p1, p1

    .line 26
    iput-wide p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->lastRead:D

    .line 27
    .line 28
    const/16 p1, 0x9

    .line 29
    .line 30
    new-array p1, p1, [F

    .line 31
    .line 32
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->rotation:[F

    .line 33
    .line 34
    const/4 p1, 0x3

    .line 35
    new-array p1, p1, [F

    .line 36
    .line 37
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->orientation:[F

    .line 38
    .line 39
    const/4 p1, 0x4

    .line 40
    new-array p1, p1, [F

    .line 41
    .line 42
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->quaternion:[F

    .line 43
    .line 44
    return-void
.end method

.method private final rotationData([F)[F
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->quaternion:[F

    .line 2
    .line 3
    invoke-static {v0, p1}, Landroid/hardware/SensorManager;->getQuaternionFromVector([F[F)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->rotation:[F

    .line 7
    .line 8
    invoke-static {v0, p1}, Landroid/hardware/SensorManager;->getRotationMatrixFromVector([F[F)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->rotation:[F

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->orientation:[F

    .line 14
    .line 15
    invoke-static {p1, v0}, Landroid/hardware/SensorManager;->getOrientation([F[F)[F

    .line 16
    .line 17
    .line 18
    iget-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->quaternion:[F

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    aget v1, p1, v0

    .line 22
    .line 23
    const/4 v2, 0x3

    .line 24
    aget v3, p1, v2

    .line 25
    .line 26
    const/4 v4, 0x2

    .line 27
    aget v5, p1, v4

    .line 28
    .line 29
    neg-float v5, v5

    .line 30
    const/4 v6, 0x0

    .line 31
    aget p1, p1, v6

    .line 32
    .line 33
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->orientation:[F

    .line 34
    .line 35
    aget v7, p0, v6

    .line 36
    .line 37
    neg-float v7, v7

    .line 38
    aget v8, p0, v0

    .line 39
    .line 40
    neg-float v8, v8

    .line 41
    aget p0, p0, v4

    .line 42
    .line 43
    const/4 v9, 0x7

    .line 44
    new-array v9, v9, [F

    .line 45
    .line 46
    aput v1, v9, v6

    .line 47
    .line 48
    aput v3, v9, v0

    .line 49
    .line 50
    aput v5, v9, v4

    .line 51
    .line 52
    aput p1, v9, v2

    .line 53
    .line 54
    const/4 p1, 0x4

    .line 55
    aput v7, v9, p1

    .line 56
    .line 57
    const/4 p1, 0x5

    .line 58
    aput v8, v9, p1

    .line 59
    .line 60
    const/4 p1, 0x6

    .line 61
    aput p0, v9, p1

    .line 62
    .line 63
    return-object v9
.end method

.method private final warnOnceAboutMislabeledEvent(Landroid/hardware/Sensor;)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->didWarnAboutMislabeledEvent:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Landroid/hardware/Sensor;->getType()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget-object v1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 10
    .line 11
    invoke-virtual {v1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;->getType()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    iput-boolean v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->didWarnAboutMislabeledEvent:Z

    .line 19
    .line 20
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;->getType()I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    invoke-virtual {p1}, Landroid/hardware/Sensor;->getName()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {p1}, Landroid/hardware/Sensor;->getType()I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    new-instance v2, Ljava/lang/StringBuilder;

    .line 35
    .line 36
    const-string v3, "Sensor "

    .line 37
    .line 38
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    const-string p0, " (type "

    .line 45
    .line 46
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string p0, ") receives events from \""

    .line 53
    .line 54
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string p0, "\" (type "

    .line 61
    .line 62
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    const-string p0, ")."

    .line 69
    .line 70
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    const-string p1, "Reanimated"

    .line 78
    .line 79
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 80
    .line 81
    .line 82
    :cond_0
    return-void
.end method


# virtual methods
.method public onAccuracyChanged(Landroid/hardware/Sensor;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onSensorChanged(Landroid/hardware/SensorEvent;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    long-to-double v0, v0

    .line 9
    iget-wide v2, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->lastRead:D

    .line 10
    .line 11
    sub-double v2, v0, v2

    .line 12
    .line 13
    iget-wide v4, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->interval:D

    .line 14
    .line 15
    cmpg-double v2, v2, v4

    .line 16
    .line 17
    if-gez v2, :cond_0

    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iput-wide v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->lastRead:D

    .line 21
    .line 22
    iget-object v0, p1, Landroid/hardware/SensorEvent;->sensor:Landroid/hardware/Sensor;

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-direct {p0, v0}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->warnOnceAboutMislabeledEvent(Landroid/hardware/Sensor;)V

    .line 28
    .line 29
    .line 30
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->display:Landroid/view/Display;

    .line 31
    .line 32
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    const/4 v1, 0x3

    .line 37
    const/4 v2, 0x0

    .line 38
    const/4 v3, 0x2

    .line 39
    const/4 v4, 0x1

    .line 40
    if-eq v0, v4, :cond_3

    .line 41
    .line 42
    if-eq v0, v3, :cond_2

    .line 43
    .line 44
    if-eq v0, v1, :cond_1

    .line 45
    .line 46
    move v0, v2

    .line 47
    goto :goto_0

    .line 48
    :cond_1
    const/16 v0, 0x10e

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_2
    const/16 v0, 0xb4

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_3
    const/16 v0, 0x5a

    .line 55
    .line 56
    :goto_0
    iget-object p1, p1, Landroid/hardware/SensorEvent;->values:[F

    .line 57
    .line 58
    iget-object v5, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 59
    .line 60
    sget-object v6, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 61
    .line 62
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 63
    .line 64
    .line 65
    move-result v7

    .line 66
    aget v6, v6, v7

    .line 67
    .line 68
    if-eq v6, v4, :cond_6

    .line 69
    .line 70
    if-eq v6, v3, :cond_5

    .line 71
    .line 72
    if-eq v6, v1, :cond_5

    .line 73
    .line 74
    const/4 v7, 0x4

    .line 75
    if-eq v6, v7, :cond_4

    .line 76
    .line 77
    const/4 v7, 0x5

    .line 78
    if-eq v6, v7, :cond_4

    .line 79
    .line 80
    invoke-static {v5}, Loy3;->c(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    const/4 p0, 0x0

    .line 84
    throw p0

    .line 85
    :cond_4
    new-array v1, v1, [F

    .line 86
    .line 87
    aget v5, p1, v2

    .line 88
    .line 89
    neg-float v5, v5

    .line 90
    aput v5, v1, v2

    .line 91
    .line 92
    aget v2, p1, v4

    .line 93
    .line 94
    neg-float v2, v2

    .line 95
    aput v2, v1, v4

    .line 96
    .line 97
    aget p1, p1, v3

    .line 98
    .line 99
    neg-float p1, p1

    .line 100
    aput p1, v1, v3

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_5
    new-array v1, v1, [F

    .line 104
    .line 105
    aget v5, p1, v2

    .line 106
    .line 107
    aput v5, v1, v2

    .line 108
    .line 109
    aget v2, p1, v4

    .line 110
    .line 111
    aput v2, v1, v4

    .line 112
    .line 113
    aget p1, p1, v3

    .line 114
    .line 115
    aput p1, v1, v3

    .line 116
    .line 117
    goto :goto_1

    .line 118
    :cond_6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    invoke-direct {p0, p1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->rotationData([F)[F

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    :goto_1
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;->setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;

    .line 126
    .line 127
    invoke-virtual {p0, v1, v0}, Lcom/swmansion/reanimated/nativeProxy/SensorSetter;->sensorSetter([FI)V

    .line 128
    .line 129
    .line 130
    return-void
.end method
