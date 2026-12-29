.class public final Lyp;
.super Lcg2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final f0:Lce;

.field public static final g0:Lce;

.field public static final h0:Lce;

.field public static final i0:Lce;

.field public static final j0:Lce;

.field public static final k0:Lce;

.field public static final l0:Lce;

.field public static final m0:Lce;

.field public static final n0:Lce;

.field public static final o0:Lce;

.field public static final p0:Lce;

.field public static final q0:Lce;

.field public static final r0:Lce;

.field public static final s0:Lce;

.field public static final t0:Lce;

.field public static final u0:Lce;


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .line 1
    sget-object v0, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    new-instance v1, Lce;

    .line 7
    .line 8
    const-string v2, "camera2.captureRequest.templateType"

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-direct {v1, v2, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 12
    .line 13
    .line 14
    sput-object v1, Lyp;->f0:Lce;

    .line 15
    .line 16
    new-instance v1, Lce;

    .line 17
    .line 18
    const-string v2, "camera2.cameraDevice.stateCallback"

    .line 19
    .line 20
    const-class v4, Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 21
    .line 22
    invoke-direct {v1, v2, v4, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 23
    .line 24
    .line 25
    sput-object v1, Lyp;->g0:Lce;

    .line 26
    .line 27
    new-instance v1, Lce;

    .line 28
    .line 29
    const-string v2, "camera2.cameraCaptureSession.stateCallback"

    .line 30
    .line 31
    const-class v4, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 32
    .line 33
    invoke-direct {v1, v2, v4, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 34
    .line 35
    .line 36
    sput-object v1, Lyp;->h0:Lce;

    .line 37
    .line 38
    new-instance v1, Lce;

    .line 39
    .line 40
    const-string v2, "camera2.cameraCaptureSession.captureCallback"

    .line 41
    .line 42
    const-class v4, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 43
    .line 44
    invoke-direct {v1, v2, v4, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 45
    .line 46
    .line 47
    sput-object v1, Lyp;->i0:Lce;

    .line 48
    .line 49
    new-instance v1, Lce;

    .line 50
    .line 51
    const-string v2, "camera2.cameraCaptureSession.repeatingCaptureCallback"

    .line 52
    .line 53
    invoke-direct {v1, v2, v4, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 54
    .line 55
    .line 56
    sput-object v1, Lyp;->j0:Lce;

    .line 57
    .line 58
    sget-object v1, Ljava/lang/Long;->TYPE:Ljava/lang/Class;

    .line 59
    .line 60
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    new-instance v2, Lce;

    .line 64
    .line 65
    const-string v5, "camera2.cameraCaptureSession.streamUseCase"

    .line 66
    .line 67
    invoke-direct {v2, v5, v1, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 68
    .line 69
    .line 70
    sput-object v2, Lyp;->k0:Lce;

    .line 71
    .line 72
    new-instance v2, Lce;

    .line 73
    .line 74
    const-string v5, "camera2.cameraCaptureSession.streamUseHint"

    .line 75
    .line 76
    invoke-direct {v2, v5, v1, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 77
    .line 78
    .line 79
    sput-object v2, Lyp;->l0:Lce;

    .line 80
    .line 81
    new-instance v2, Lce;

    .line 82
    .line 83
    const-string v5, "camera2.cameraCaptureSession.physicalCameraId"

    .line 84
    .line 85
    const-class v6, Ljava/lang/String;

    .line 86
    .line 87
    invoke-direct {v2, v5, v6, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 88
    .line 89
    .line 90
    sput-object v2, Lyp;->m0:Lce;

    .line 91
    .line 92
    new-instance v2, Lce;

    .line 93
    .line 94
    const-string v5, "camera2.cameraCaptureSession.timestampBase"

    .line 95
    .line 96
    invoke-direct {v2, v5, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 97
    .line 98
    .line 99
    sput-object v2, Lyp;->n0:Lce;

    .line 100
    .line 101
    new-instance v2, Lce;

    .line 102
    .line 103
    const-string v5, "camera2.cameraCaptureSession.dynamicRangeProfile"

    .line 104
    .line 105
    invoke-direct {v2, v5, v1, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 106
    .line 107
    .line 108
    sput-object v2, Lyp;->o0:Lce;

    .line 109
    .line 110
    new-instance v1, Lce;

    .line 111
    .line 112
    const-string v2, "camera2.cameraCaptureSession.surfaceGroupId"

    .line 113
    .line 114
    invoke-direct {v1, v2, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 115
    .line 116
    .line 117
    sput-object v1, Lyp;->p0:Lce;

    .line 118
    .line 119
    new-instance v1, Lce;

    .line 120
    .line 121
    const-string v2, "camera2.cameraCaptureSession.stillCaptureCallback"

    .line 122
    .line 123
    invoke-direct {v1, v2, v4, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 124
    .line 125
    .line 126
    sput-object v1, Lyp;->q0:Lce;

    .line 127
    .line 128
    new-instance v1, Lce;

    .line 129
    .line 130
    const-string v2, "camera2.cameraCaptureSession.colorSpace"

    .line 131
    .line 132
    invoke-direct {v1, v2, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 133
    .line 134
    .line 135
    sput-object v1, Lyp;->r0:Lce;

    .line 136
    .line 137
    new-instance v1, Lce;

    .line 138
    .line 139
    const-string v2, "camera2.cameraCaptureSession.mirrorMode"

    .line 140
    .line 141
    invoke-direct {v1, v2, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 142
    .line 143
    .line 144
    sput-object v1, Lyp;->s0:Lce;

    .line 145
    .line 146
    new-instance v1, Lce;

    .line 147
    .line 148
    const-string v2, "camera2.cameraCaptureSession.sessionType"

    .line 149
    .line 150
    invoke-direct {v1, v2, v0, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 151
    .line 152
    .line 153
    sput-object v1, Lyp;->t0:Lce;

    .line 154
    .line 155
    new-instance v0, Lce;

    .line 156
    .line 157
    const-string v1, "camera2.cameraCaptureSession.sensorPixelModesUsed"

    .line 158
    .line 159
    const-class v2, Ljava/util/Set;

    .line 160
    .line 161
    invoke-direct {v0, v1, v2, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 162
    .line 163
    .line 164
    sput-object v0, Lyp;->u0:Lce;

    .line 165
    .line 166
    return-void
.end method

.method public static V(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;
    .locals 2

    .line 1
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lb50;

    .line 4
    .line 5
    sget-object v0, Lyp;->i0:Lce;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-interface {p0, v0, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 13
    .line 14
    return-object p0
.end method

.method public static W(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;
    .locals 2

    .line 1
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lb50;

    .line 4
    .line 5
    sget-object v0, Lyp;->j0:Lce;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-interface {p0, v0, v1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 13
    .line 14
    return-object p0
.end method


# virtual methods
.method public final U(I)I
    .locals 1

    .line 1
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lb50;

    .line 4
    .line 5
    sget-object v0, Lyp;->f0:Lce;

    .line 6
    .line 7
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-interface {p0, v0, p1}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p0, Ljava/lang/Number;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    return p0
.end method
