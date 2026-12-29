.class public final Lcom/swmansion/reanimated/sensor/ReanimatedSensor;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/sensor/ReanimatedSensor$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/reanimated/sensor/ReanimatedSensor$Companion;

.field private static final DEFAULT_INTERVAL:I = 0x8


# instance fields
.field private final interval:I

.field private listener:Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

.field private final listenerInterval:I

.field private final reactContext:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;"
        }
    .end annotation
.end field

.field private sensor:Landroid/hardware/Sensor;

.field private final sensorManager:Landroid/hardware/SensorManager;

.field private final sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

.field private final setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/reanimated/sensor/ReanimatedSensor$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->Companion:Lcom/swmansion/reanimated/sensor/ReanimatedSensor$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/ref/WeakReference;Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;ILcom/swmansion/reanimated/nativeProxy/SensorSetter;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/ref/WeakReference<",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ">;",
            "Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;",
            "I",
            "Lcom/swmansion/reanimated/nativeProxy/SensorSetter;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->reactContext:Ljava/lang/ref/WeakReference;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 16
    .line 17
    iput p3, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listenerInterval:I

    .line 18
    .line 19
    iput-object p4, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;

    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    check-cast p1, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 29
    .line 30
    const-string p2, "sensor"

    .line 31
    .line 32
    invoke-virtual {p1, p2}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    check-cast p1, Landroid/hardware/SensorManager;

    .line 40
    .line 41
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorManager:Landroid/hardware/SensorManager;

    .line 42
    .line 43
    const/4 p1, -0x1

    .line 44
    if-ne p3, p1, :cond_0

    .line 45
    .line 46
    const/16 p3, 0x8

    .line 47
    .line 48
    :cond_0
    iput p3, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->interval:I

    .line 49
    .line 50
    return-void
.end method


# virtual methods
.method public final cancel()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorManager:Landroid/hardware/SensorManager;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listener:Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensor:Landroid/hardware/Sensor;

    .line 6
    .line 7
    invoke-virtual {v0, v1, p0}, Landroid/hardware/SensorManager;->unregisterListener(Landroid/hardware/SensorEventListener;Landroid/hardware/Sensor;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final getInterval()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->interval:I

    .line 2
    .line 3
    return p0
.end method

.method public final getListener()Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listener:Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSensor()Landroid/hardware/Sensor;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensor:Landroid/hardware/Sensor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSensorManager()Landroid/hardware/SensorManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorManager:Landroid/hardware/SensorManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSensorType()Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final initialize()Z
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->reactContext:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    const-string v1, "display"

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    check-cast v0, Landroid/hardware/display/DisplayManager;

    .line 22
    .line 23
    const/4 v1, 0x0

    .line 24
    invoke-virtual {v0, v1}, Landroid/hardware/display/DisplayManager;->getDisplay(I)Landroid/view/Display;

    .line 25
    .line 26
    .line 27
    move-result-object v6

    .line 28
    if-nez v6, :cond_0

    .line 29
    .line 30
    return v1

    .line 31
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorManager:Landroid/hardware/SensorManager;

    .line 32
    .line 33
    iget-object v2, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 34
    .line 35
    invoke-virtual {v2}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;->getType()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    invoke-virtual {v0, v2}, Landroid/hardware/SensorManager;->getDefaultSensor(I)Landroid/hardware/Sensor;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    if-nez v0, :cond_1

    .line 44
    .line 45
    return v1

    .line 46
    :cond_1
    iput-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensor:Landroid/hardware/Sensor;

    .line 47
    .line 48
    new-instance v2, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

    .line 49
    .line 50
    iget-object v3, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->setter:Lcom/swmansion/reanimated/nativeProxy/SensorSetter;

    .line 51
    .line 52
    iget v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listenerInterval:I

    .line 53
    .line 54
    int-to-double v4, v0

    .line 55
    iget-object v7, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorType:Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;

    .line 56
    .line 57
    invoke-direct/range {v2 .. v7}, Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;-><init>(Lcom/swmansion/reanimated/nativeProxy/SensorSetter;DLandroid/view/Display;Lcom/swmansion/reanimated/sensor/ReanimatedSensorType;)V

    .line 58
    .line 59
    .line 60
    iput-object v2, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listener:Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

    .line 61
    .line 62
    iget-object v0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensorManager:Landroid/hardware/SensorManager;

    .line 63
    .line 64
    iget-object v1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensor:Landroid/hardware/Sensor;

    .line 65
    .line 66
    iget p0, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->interval:I

    .line 67
    .line 68
    mul-int/lit16 p0, p0, 0x3e8

    .line 69
    .line 70
    invoke-virtual {v0, v2, v1, p0}, Landroid/hardware/SensorManager;->registerListener(Landroid/hardware/SensorEventListener;Landroid/hardware/Sensor;I)Z

    .line 71
    .line 72
    .line 73
    const/4 p0, 0x1

    .line 74
    return p0
.end method

.method public final setListener(Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->listener:Lcom/swmansion/reanimated/sensor/ReanimatedSensorListener;

    .line 2
    .line 3
    return-void
.end method

.method public final setSensor(Landroid/hardware/Sensor;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/sensor/ReanimatedSensor;->sensor:Landroid/hardware/Sensor;

    .line 2
    .line 3
    return-void
.end method
