.class public final Lcom/margelo/nitro/camera/FrameOutputOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;


# instance fields
.field private final allowDeferredStart:Z

.field private final dropFramesWhileBusy:Z

.field private final enableCameraMatrixDelivery:Z

.field private final enablePhysicalBufferRotation:Z

.field private final enablePreviewSizedOutputBuffers:Z

.field private final pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

.field private final targetResolution:Lcom/margelo/nitro/camera/Size;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/FrameOutputOptions;->Companion:Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 11
    .line 12
    iput-boolean p2, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 15
    .line 16
    iput-object p4, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 17
    .line 18
    iput-boolean p5, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 19
    .line 20
    iput-boolean p6, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 21
    .line 22
    iput-boolean p7, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 23
    .line 24
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/FrameOutputOptions;Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZILjava/lang/Object;)Lcom/margelo/nitro/camera/FrameOutputOptions;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget-boolean p5, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget-boolean p6, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget-boolean p7, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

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
    move-object p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/margelo/nitro/camera/FrameOutputOptions;->copy(Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)Lcom/margelo/nitro/camera/FrameOutputOptions;
    .locals 8

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/FrameOutputOptions;->Companion:Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move v2, p1

    .line 5
    move v3, p2

    .line 6
    move-object v4, p3

    .line 7
    move v5, p4

    .line 8
    move v6, p5

    .line 9
    move v7, p6

    .line 10
    invoke-static/range {v0 .. v7}, Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;->a(Lcom/margelo/nitro/camera/FrameOutputOptions$Companion;Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component7()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)Lcom/margelo/nitro/camera/FrameOutputOptions;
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
    new-instance p0, Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p7}, Lcom/margelo/nitro/camera/FrameOutputOptions;-><init>(Lcom/margelo/nitro/camera/Size;ZZLcom/margelo/nitro/camera/TargetVideoPixelFormat;ZZZ)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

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
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 24
    .line 25
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 30
    .line 31
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 42
    .line 43
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 48
    .line 49
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-eqz v1, :cond_2

    .line 58
    .line 59
    iget-object v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 60
    .line 61
    iget-object v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 62
    .line 63
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_2

    .line 68
    .line 69
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 70
    .line 71
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 76
    .line 77
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    if-eqz v1, :cond_2

    .line 86
    .line 87
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 88
    .line 89
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    iget-boolean v3, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 94
    .line 95
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v1

    .line 103
    if-eqz v1, :cond_2

    .line 104
    .line 105
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 106
    .line 107
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    iget-boolean p1, p1, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 112
    .line 113
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 114
    .line 115
    .line 116
    move-result-object p1

    .line 117
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result p0

    .line 121
    if-eqz p0, :cond_2

    .line 122
    .line 123
    return v0

    .line 124
    :cond_2
    return v2
.end method

.method public final getAllowDeferredStart()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getDropFramesWhileBusy()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnableCameraMatrixDelivery()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnablePhysicalBufferRotation()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnablePreviewSizedOutputBuffers()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPixelFormat()Lcom/margelo/nitro/camera/TargetVideoPixelFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTargetResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 4
    .line 5
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    iget-boolean v2, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 10
    .line 11
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-object v3, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 16
    .line 17
    iget-boolean v4, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 18
    .line 19
    invoke-static {v4}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    iget-boolean v5, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 24
    .line 25
    invoke-static {v5}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 30
    .line 31
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 32
    .line 33
    .line 34
    move-result-object v6

    .line 35
    filled-new-array/range {v0 .. v6}, [Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->targetResolution:Lcom/margelo/nitro/camera/Size;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePreviewSizedOutputBuffers:Z

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->allowDeferredStart:Z

    .line 6
    .line 7
    iget-object v3, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->pixelFormat:Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 8
    .line 9
    iget-boolean v4, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enablePhysicalBufferRotation:Z

    .line 10
    .line 11
    iget-boolean v5, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->enableCameraMatrixDelivery:Z

    .line 12
    .line 13
    iget-boolean p0, p0, Lcom/margelo/nitro/camera/FrameOutputOptions;->dropFramesWhileBusy:Z

    .line 14
    .line 15
    new-instance v6, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v7, "FrameOutputOptions(targetResolution="

    .line 18
    .line 19
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", enablePreviewSizedOutputBuffers="

    .line 26
    .line 27
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ", allowDeferredStart="

    .line 34
    .line 35
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v0, ", pixelFormat="

    .line 42
    .line 43
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, ", enablePhysicalBufferRotation="

    .line 50
    .line 51
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v0, ", enableCameraMatrixDelivery="

    .line 58
    .line 59
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v0, ", dropFramesWhileBusy="

    .line 66
    .line 67
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string p0, ")"

    .line 74
    .line 75
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0
.end method
