.class public final Ly4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbr;
.implements Le23;
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Lv4;

.field public final X:Landroid/hardware/camera2/CameraExtensionSession;

.field public final Y:Lvp;

.field public final Z:Lwi;

.field public final a0:Lxb;

.field public final b0:Ljava/util/HashMap;


# direct methods
.method public constructor <init>(Lv4;Landroid/hardware/camera2/CameraExtensionSession;Lvp;Lwi;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    iput-object p1, p0, Ly4;->W:Lv4;

    .line 14
    .line 15
    iput-object p2, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;

    .line 16
    .line 17
    iput-object p3, p0, Ly4;->Y:Lvp;

    .line 18
    .line 19
    iput-object p4, p0, Ly4;->Z:Lwi;

    .line 20
    .line 21
    sget-object p1, Llt;->a:Lwb;

    .line 22
    .line 23
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    sget-object p2, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 27
    .line 28
    invoke-virtual {p2, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 29
    .line 30
    .line 31
    invoke-static {}, Lfv3;->c()Lxb;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    iput-object p1, p0, Ly4;->a0:Lxb;

    .line 36
    .line 37
    new-instance p1, Ljava/util/HashMap;

    .line 38
    .line 39
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Ly4;->b0:Ljava/util/HashMap;

    .line 43
    .line 44
    return-void
.end method


# virtual methods
.method public final A0(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ly4;->W:Lv4;

    .line 5
    .line 6
    iget-object v0, v0, Lv4;->Y:Ljava/lang/String;

    .line 7
    .line 8
    :try_start_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    iget-object v2, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    iget-object v3, p0, Ly4;->Z:Lwi;

    .line 13
    .line 14
    const/16 v4, 0x21

    .line 15
    .line 16
    if-lt v1, v4, :cond_0

    .line 17
    .line 18
    :try_start_1
    new-instance v1, Lx4;

    .line 19
    .line 20
    check-cast p2, Loo;

    .line 21
    .line 22
    invoke-direct {v1, p0, p2}, Lx4;-><init>(Ly4;Loo;)V

    .line 23
    .line 24
    .line 25
    invoke-static {v2, p1, v3, v1}, Lw4;->a(Landroid/hardware/camera2/CameraExtensionSession;Landroid/hardware/camera2/CaptureRequest;Lwi;Landroid/hardware/camera2/CameraExtensionSession$ExtensionCaptureCallback;)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    new-instance v1, Lx4;

    .line 31
    .line 32
    check-cast p2, Loo;

    .line 33
    .line 34
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 35
    .line 36
    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-direct {v1, p0, p2, v4}, Lx4;-><init>(Ly4;Loo;Ljava/util/LinkedHashMap;)V

    .line 40
    .line 41
    .line 42
    invoke-static {v2, p1, v3, v1}, Lw4;->a(Landroid/hardware/camera2/CameraExtensionSession;Landroid/hardware/camera2/CaptureRequest;Lwi;Landroid/hardware/camera2/CameraExtensionSession$ExtensionCaptureCallback;)I

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    :goto_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 50
    return-object p0

    .line 51
    :catch_0
    move-exception p1

    .line 52
    instance-of p2, p1, Landroid/hardware/camera2/CameraAccessException;

    .line 53
    .line 54
    const/4 v1, 0x0

    .line 55
    const-string v2, "CXCP"

    .line 56
    .line 57
    iget-object p0, p0, Ly4;->Y:Lvp;

    .line 58
    .line 59
    if-eqz p2, :cond_6

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    const-string v3, "Failed to execute call: Camera encountered an error: "

    .line 66
    .line 67
    invoke-static {v3, p2, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    check-cast p1, Landroid/hardware/camera2/CameraAccessException;

    .line 71
    .line 72
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    const/4 v3, 0x1

    .line 77
    const/4 v4, 0x3

    .line 78
    if-eq p2, v3, :cond_4

    .line 79
    .line 80
    const/4 v5, 0x2

    .line 81
    if-eq p2, v5, :cond_3

    .line 82
    .line 83
    if-eq p2, v4, :cond_5

    .line 84
    .line 85
    const/4 v1, 0x4

    .line 86
    if-eq p2, v1, :cond_2

    .line 87
    .line 88
    const/4 v1, 0x5

    .line 89
    if-eq p2, v1, :cond_1

    .line 90
    .line 91
    new-instance p2, Ljava/lang/StringBuilder;

    .line 92
    .line 93
    const-string v1, "Unexpected CameraAccessException: "

    .line 94
    .line 95
    invoke-direct {p2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    invoke-static {v2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 106
    .line 107
    .line 108
    const/16 v1, 0xb

    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_1
    move v1, v5

    .line 112
    goto :goto_1

    .line 113
    :cond_2
    move v1, v3

    .line 114
    goto :goto_1

    .line 115
    :cond_3
    const/4 v1, 0x6

    .line 116
    goto :goto_1

    .line 117
    :cond_4
    move v1, v4

    .line 118
    :cond_5
    :goto_1
    invoke-virtual {p0, v1, v0, v3}, Lvp;->a(ILjava/lang/String;Z)V

    .line 119
    .line 120
    .line 121
    goto :goto_2

    .line 122
    :cond_6
    instance-of p2, p1, Ljava/lang/IllegalArgumentException;

    .line 123
    .line 124
    if-nez p2, :cond_8

    .line 125
    .line 126
    instance-of p2, p1, Ljava/lang/SecurityException;

    .line 127
    .line 128
    if-nez p2, :cond_8

    .line 129
    .line 130
    instance-of p2, p1, Ljava/lang/UnsupportedOperationException;

    .line 131
    .line 132
    if-nez p2, :cond_8

    .line 133
    .line 134
    instance-of p2, p1, Ljava/lang/NullPointerException;

    .line 135
    .line 136
    if-nez p2, :cond_8

    .line 137
    .line 138
    instance-of p0, p1, Ljava/lang/IllegalStateException;

    .line 139
    .line 140
    if-eqz p0, :cond_7

    .line 141
    .line 142
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 143
    .line 144
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 145
    .line 146
    .line 147
    goto :goto_2

    .line 148
    :cond_7
    throw p1

    .line 149
    :cond_8
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object p1

    .line 153
    const-string p2, "Failed to execute call: Unexpected exception: "

    .line 154
    .line 155
    invoke-static {p2, p1, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    const/16 p1, 0x9

    .line 159
    .line 160
    invoke-virtual {p0, p1, v0, v1}, Lvp;->a(ILjava/lang/String;Z)V

    .line 161
    .line 162
    .line 163
    :goto_2
    const/4 p0, 0x0

    .line 164
    return-object p0
.end method

.method public final C(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ly4;->W:Lv4;

    .line 5
    .line 6
    iget-object v0, v0, Lv4;->Y:Ljava/lang/String;

    .line 7
    .line 8
    :try_start_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 9
    .line 10
    iget-object v2, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    iget-object v3, p0, Ly4;->Z:Lwi;

    .line 13
    .line 14
    const/16 v4, 0x21

    .line 15
    .line 16
    if-lt v1, v4, :cond_0

    .line 17
    .line 18
    :try_start_1
    new-instance v1, Lx4;

    .line 19
    .line 20
    check-cast p2, Loo;

    .line 21
    .line 22
    invoke-direct {v1, p0, p2}, Lx4;-><init>(Ly4;Loo;)V

    .line 23
    .line 24
    .line 25
    invoke-static {v2, p1, v3, v1}, Lw4;->A(Landroid/hardware/camera2/CameraExtensionSession;Landroid/hardware/camera2/CaptureRequest;Lwi;Landroid/hardware/camera2/CameraExtensionSession$ExtensionCaptureCallback;)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    new-instance v1, Lx4;

    .line 31
    .line 32
    check-cast p2, Loo;

    .line 33
    .line 34
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 35
    .line 36
    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-direct {v1, p0, p2, v4}, Lx4;-><init>(Ly4;Loo;Ljava/util/LinkedHashMap;)V

    .line 40
    .line 41
    .line 42
    invoke-static {v2, p1, v3, v1}, Lw4;->A(Landroid/hardware/camera2/CameraExtensionSession;Landroid/hardware/camera2/CaptureRequest;Lwi;Landroid/hardware/camera2/CameraExtensionSession$ExtensionCaptureCallback;)I

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    :goto_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 50
    return-object p0

    .line 51
    :catch_0
    move-exception p1

    .line 52
    instance-of p2, p1, Landroid/hardware/camera2/CameraAccessException;

    .line 53
    .line 54
    const/4 v1, 0x0

    .line 55
    const-string v2, "CXCP"

    .line 56
    .line 57
    iget-object p0, p0, Ly4;->Y:Lvp;

    .line 58
    .line 59
    if-eqz p2, :cond_6

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    const-string v3, "Failed to execute call: Camera encountered an error: "

    .line 66
    .line 67
    invoke-static {v3, p2, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    check-cast p1, Landroid/hardware/camera2/CameraAccessException;

    .line 71
    .line 72
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    const/4 v3, 0x1

    .line 77
    const/4 v4, 0x3

    .line 78
    if-eq p2, v3, :cond_4

    .line 79
    .line 80
    const/4 v5, 0x2

    .line 81
    if-eq p2, v5, :cond_3

    .line 82
    .line 83
    if-eq p2, v4, :cond_5

    .line 84
    .line 85
    const/4 v1, 0x4

    .line 86
    if-eq p2, v1, :cond_2

    .line 87
    .line 88
    const/4 v1, 0x5

    .line 89
    if-eq p2, v1, :cond_1

    .line 90
    .line 91
    new-instance p2, Ljava/lang/StringBuilder;

    .line 92
    .line 93
    const-string v1, "Unexpected CameraAccessException: "

    .line 94
    .line 95
    invoke-direct {p2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    invoke-static {v2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 106
    .line 107
    .line 108
    const/16 v1, 0xb

    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_1
    move v1, v5

    .line 112
    goto :goto_1

    .line 113
    :cond_2
    move v1, v3

    .line 114
    goto :goto_1

    .line 115
    :cond_3
    const/4 v1, 0x6

    .line 116
    goto :goto_1

    .line 117
    :cond_4
    move v1, v4

    .line 118
    :cond_5
    :goto_1
    invoke-virtual {p0, v1, v0, v3}, Lvp;->a(ILjava/lang/String;Z)V

    .line 119
    .line 120
    .line 121
    goto :goto_2

    .line 122
    :cond_6
    instance-of p2, p1, Ljava/lang/IllegalArgumentException;

    .line 123
    .line 124
    if-nez p2, :cond_8

    .line 125
    .line 126
    instance-of p2, p1, Ljava/lang/SecurityException;

    .line 127
    .line 128
    if-nez p2, :cond_8

    .line 129
    .line 130
    instance-of p2, p1, Ljava/lang/UnsupportedOperationException;

    .line 131
    .line 132
    if-nez p2, :cond_8

    .line 133
    .line 134
    instance-of p2, p1, Ljava/lang/NullPointerException;

    .line 135
    .line 136
    if-nez p2, :cond_8

    .line 137
    .line 138
    instance-of p0, p1, Ljava/lang/IllegalStateException;

    .line 139
    .line 140
    if-eqz p0, :cond_7

    .line 141
    .line 142
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 143
    .line 144
    invoke-static {v2, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 145
    .line 146
    .line 147
    goto :goto_2

    .line 148
    :cond_7
    throw p1

    .line 149
    :cond_8
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object p1

    .line 153
    const-string p2, "Failed to execute call: Unexpected exception: "

    .line 154
    .line 155
    invoke-static {p2, p1, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    const/16 p1, 0x9

    .line 159
    .line 160
    invoke-virtual {p0, p1, v0, v1}, Lvp;->a(ILjava/lang/String;Z)V

    .line 161
    .line 162
    .line 163
    :goto_2
    const/4 p0, 0x0

    .line 164
    return-object p0
.end method

.method public final D0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    :goto_0
    if-ge v1, v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    add-int/lit8 v1, v1, 0x1

    .line 16
    .line 17
    check-cast v2, Landroid/hardware/camera2/CaptureRequest;

    .line 18
    .line 19
    invoke-virtual {p0, v2, p2}, Ly4;->C(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public final Q()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final V()Lzr;
    .locals 0

    .line 1
    iget-object p0, p0, Ly4;->W:Lv4;

    .line 2
    .line 3
    return-object p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-static {}, Lw4;->C()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return-object p0
.end method

.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;

    .line 2
    .line 3
    invoke-static {p0}, Lw4;->D(Landroid/hardware/camera2/CameraExtensionSession;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getInputSurface()Landroid/view/Surface;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final i0(Ljava/util/List;)Z
    .locals 0

    .line 1
    const-string p0, "CXCP"

    .line 2
    .line 3
    const-string p1, "CameraExtensionSession does not support finalizeOutputConfigurations()"

    .line 4
    .line 5
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    return p0
.end method

.method public final l0()Z
    .locals 9

    .line 1
    iget-object v0, p0, Ly4;->W:Lv4;

    .line 2
    .line 3
    iget-object v0, v0, Lv4;->Y:Ljava/lang/String;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    :try_start_0
    iget-object v3, p0, Ly4;->X:Landroid/hardware/camera2/CameraExtensionSession;

    .line 8
    .line 9
    invoke-static {v3}, Lw4;->t(Landroid/hardware/camera2/CameraExtensionSession;)V

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    .line 14
    goto/16 :goto_2

    .line 15
    .line 16
    :catch_0
    move-exception v3

    .line 17
    instance-of v4, v3, Landroid/hardware/camera2/CameraAccessException;

    .line 18
    .line 19
    const/4 v5, 0x0

    .line 20
    const-string v6, "CXCP"

    .line 21
    .line 22
    iget-object p0, p0, Ly4;->Y:Lvp;

    .line 23
    .line 24
    if-eqz v4, :cond_5

    .line 25
    .line 26
    invoke-virtual {v3}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    const-string v7, "Failed to execute call: Camera encountered an error: "

    .line 31
    .line 32
    invoke-static {v7, v4, v6}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    check-cast v3, Landroid/hardware/camera2/CameraAccessException;

    .line 36
    .line 37
    invoke-virtual {v3}, Landroid/hardware/camera2/CameraAccessException;->getReason()I

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    const/4 v7, 0x3

    .line 42
    if-eq v4, v2, :cond_4

    .line 43
    .line 44
    const/4 v8, 0x2

    .line 45
    if-eq v4, v8, :cond_3

    .line 46
    .line 47
    if-eq v4, v7, :cond_2

    .line 48
    .line 49
    const/4 v7, 0x4

    .line 50
    if-eq v4, v7, :cond_1

    .line 51
    .line 52
    const/4 v7, 0x5

    .line 53
    if-eq v4, v7, :cond_0

    .line 54
    .line 55
    new-instance v4, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    const-string v7, "Unexpected CameraAccessException: "

    .line 58
    .line 59
    invoke-direct {v4, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    invoke-static {v6, v3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 70
    .line 71
    .line 72
    const/16 v7, 0xb

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_0
    move v7, v8

    .line 76
    goto :goto_0

    .line 77
    :cond_1
    move v7, v2

    .line 78
    goto :goto_0

    .line 79
    :cond_2
    move v7, v1

    .line 80
    goto :goto_0

    .line 81
    :cond_3
    const/4 v7, 0x6

    .line 82
    :cond_4
    :goto_0
    invoke-virtual {p0, v7, v0, v2}, Lvp;->a(ILjava/lang/String;Z)V

    .line 83
    .line 84
    .line 85
    :goto_1
    move-object p0, v5

    .line 86
    goto :goto_2

    .line 87
    :cond_5
    instance-of v4, v3, Ljava/lang/IllegalArgumentException;

    .line 88
    .line 89
    if-nez v4, :cond_7

    .line 90
    .line 91
    instance-of v4, v3, Ljava/lang/SecurityException;

    .line 92
    .line 93
    if-nez v4, :cond_7

    .line 94
    .line 95
    instance-of v4, v3, Ljava/lang/UnsupportedOperationException;

    .line 96
    .line 97
    if-nez v4, :cond_7

    .line 98
    .line 99
    instance-of v4, v3, Ljava/lang/NullPointerException;

    .line 100
    .line 101
    if-nez v4, :cond_7

    .line 102
    .line 103
    instance-of p0, v3, Ljava/lang/IllegalStateException;

    .line 104
    .line 105
    if-eqz p0, :cond_6

    .line 106
    .line 107
    const-string p0, "Failed to execute call: Camera may be closed"

    .line 108
    .line 109
    invoke-static {v6, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    goto :goto_1

    .line 113
    :cond_6
    throw v3

    .line 114
    :cond_7
    invoke-virtual {v3}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    const-string v4, "Failed to execute call: Unexpected exception: "

    .line 119
    .line 120
    invoke-static {v4, v3, v6}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    const/16 v3, 0x9

    .line 124
    .line 125
    invoke-virtual {p0, v3, v0, v1}, Lvp;->a(ILjava/lang/String;Z)V

    .line 126
    .line 127
    .line 128
    goto :goto_1

    .line 129
    :goto_2
    if-eqz p0, :cond_8

    .line 130
    .line 131
    move v1, v2

    .line 132
    :cond_8
    return v1
.end method

.method public final w0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x1

    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    invoke-static {p1}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    check-cast p1, Landroid/hardware/camera2/CaptureRequest;

    .line 16
    .line 17
    invoke-virtual {p0, p1, p2}, Ly4;->A0(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :cond_0
    const-string p0, "CameraExtensionSession does not support setRepeatingBurst for more than oneCaptureRequest"

    .line 23
    .line 24
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return-object p0
.end method
