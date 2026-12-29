.class public final Lcom/margelo/nitro/camera/CapturePhotoSettings;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;


# instance fields
.field private final enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

.field private final enableDepthData:Ljava/lang/Boolean;

.field private final enableDistortionCorrection:Ljava/lang/Boolean;

.field private final enableRedEyeReduction:Ljava/lang/Boolean;

.field private final enableShutterSound:Ljava/lang/Boolean;

.field private final enableVirtualDeviceFusion:Ljava/lang/Boolean;

.field private final flashMode:Lcom/margelo/nitro/camera/FlashMode;

.field private final location:Lcom/margelo/nitro/camera/HybridLocationSpec;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->Companion:Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 11
    .line 12
    iput-object p5, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 13
    .line 14
    iput-object p6, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 15
    .line 16
    iput-object p7, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 17
    .line 18
    iput-object p8, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 19
    .line 20
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;ILjava/lang/Object;)Lcom/margelo/nitro/camera/CapturePhotoSettings;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 48
    .line 49
    :cond_7
    move-object p9, p7

    .line 50
    move-object p10, p8

    .line 51
    move-object p7, p5

    .line 52
    move-object p8, p6

    .line 53
    move-object p5, p3

    .line 54
    move-object p6, p4

    .line 55
    move-object p3, p1

    .line 56
    move-object p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->copy(Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)Lcom/margelo/nitro/camera/CapturePhotoSettings;
    .locals 9

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->Companion:Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-object v3, p2

    .line 6
    move-object v4, p3

    .line 7
    move-object v5, p4

    .line 8
    move-object v6, p5

    .line 9
    move-object v7, p6

    .line 10
    move-object/from16 v8, p7

    .line 11
    .line 12
    invoke-static/range {v0 .. v8}, Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;->a(Lcom/margelo/nitro/camera/CapturePhotoSettings$Companion;Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/FlashMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Lcom/margelo/nitro/camera/HybridLocationSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)Lcom/margelo/nitro/camera/CapturePhotoSettings;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p8}, Lcom/margelo/nitro/camera/CapturePhotoSettings;-><init>(Lcom/margelo/nitro/camera/FlashMode;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;Lcom/margelo/nitro/camera/HybridLocationSpec;)V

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
    instance-of v1, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 26
    .line 27
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 36
    .line 37
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 44
    .line 45
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 46
    .line 47
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-eqz v1, :cond_2

    .line 52
    .line 53
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 54
    .line 55
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 56
    .line 57
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_2

    .line 62
    .line 63
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 64
    .line 65
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 66
    .line 67
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    if-eqz v1, :cond_2

    .line 72
    .line 73
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 74
    .line 75
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 76
    .line 77
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v1

    .line 81
    if-eqz v1, :cond_2

    .line 82
    .line 83
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 84
    .line 85
    iget-object p1, p1, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 86
    .line 87
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    move-result p0

    .line 91
    if-eqz p0, :cond_2

    .line 92
    .line 93
    return v0

    .line 94
    :cond_2
    return v2
.end method

.method public final getEnableCameraCalibrationDataDelivery()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableDepthData()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableDistortionCorrection()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableRedEyeReduction()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableShutterSound()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableVirtualDeviceFusion()Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFlashMode()Lcom/margelo/nitro/camera/FlashMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 16
    .line 17
    filled-new-array/range {v0 .. v7}, [Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->flashMode:Lcom/margelo/nitro/camera/FlashMode;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableShutterSound:Ljava/lang/Boolean;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDepthData:Ljava/lang/Boolean;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableRedEyeReduction:Ljava/lang/Boolean;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableCameraCalibrationDataDelivery:Ljava/lang/Boolean;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableDistortionCorrection:Ljava/lang/Boolean;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->enableVirtualDeviceFusion:Ljava/lang/Boolean;

    .line 14
    .line 15
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoSettings;->location:Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 16
    .line 17
    new-instance v7, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v8, "CapturePhotoSettings(flashMode="

    .line 20
    .line 21
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", enableShutterSound="

    .line 28
    .line 29
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", enableDepthData="

    .line 36
    .line 37
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", enableRedEyeReduction="

    .line 44
    .line 45
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", enableCameraCalibrationDataDelivery="

    .line 52
    .line 53
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", enableDistortionCorrection="

    .line 60
    .line 61
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v0, ", enableVirtualDeviceFusion="

    .line 68
    .line 69
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v0, ", location="

    .line 76
    .line 77
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string p0, ")"

    .line 84
    .line 85
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0
.end method
