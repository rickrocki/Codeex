.class public final La71;
.super Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lvu1;


# instance fields
.field public final W:Lcom/margelo/nitro/camera/FrameOutputOptions;

.field public final X:Lcb1;

.field public final Y:Lcom/margelo/nitro/camera/MediaType;

.field public final Z:Lxt2;

.field public a0:Lcom/margelo/nitro/camera/CameraOrientation;

.field public b0:Lcom/margelo/nitro/camera/MirrorMode;

.field public c0:Ljb1;

.field public d0:Lkotlin/jvm/functions/Function1;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/FrameOutputOptions;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraFrameOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, La71;->W:Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 5
    .line 6
    new-instance p1, Lcb1;

    .line 7
    .line 8
    const-string v0, "com.margelo.camera.frame"

    .line 9
    .line 10
    invoke-direct {p1, v0}, Lcb1;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, La71;->X:Lcb1;

    .line 14
    .line 15
    sget-object p1, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 16
    .line 17
    iput-object p1, p0, La71;->Y:Lcom/margelo/nitro/camera/MediaType;

    .line 18
    .line 19
    new-instance p1, Lia;

    .line 20
    .line 21
    const/16 v0, 0x15

    .line 22
    .line 23
    invoke-direct {p1, p0, v0}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    new-instance v0, Lxt2;

    .line 27
    .line 28
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 29
    .line 30
    .line 31
    iput-object v0, p0, La71;->Z:Lxt2;

    .line 32
    .line 33
    sget-object p1, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 34
    .line 35
    iput-object p1, p0, La71;->a0:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 36
    .line 37
    sget-object p1, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 38
    .line 39
    iput-object p1, p0, La71;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 40
    .line 41
    return-void
.end method


# virtual methods
.method public final b()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 0

    .line 1
    iget-object p0, p0, La71;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final dispose()V
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, La71;->c0:Ljb1;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Ljb1;->J()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public final f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;
    .locals 8

    .line 1
    const/4 p2, 0x1

    .line 2
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    sget-object v1, Lgw1;->Y:Lgw1;

    .line 10
    .line 11
    new-instance v2, Lb70;

    .line 12
    .line 13
    const/16 v3, 0xc

    .line 14
    .line 15
    invoke-direct {v2, p0, v3}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    new-instance v3, Lde2;

    .line 19
    .line 20
    const/4 v4, 0x0

    .line 21
    const/4 v5, 0x0

    .line 22
    invoke-direct {v3, v1, v4, v2, v5}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 23
    .line 24
    .line 25
    new-instance v1, Lgb1;

    .line 26
    .line 27
    invoke-direct {v1, v5}, Lgb1;-><init>(B)V

    .line 28
    .line 29
    .line 30
    sget-object v2, Lrc1;->y:Lce;

    .line 31
    .line 32
    iget-object v6, v1, Lgb1;->X:Lcu1;

    .line 33
    .line 34
    invoke-virtual {v6, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    iget-object v2, p0, La71;->W:Lcom/margelo/nitro/camera/FrameOutputOptions;

    .line 38
    .line 39
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/FrameOutputOptions;->getDropFramesWhileBusy()Z

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    if-eqz v3, :cond_0

    .line 44
    .line 45
    sget-object v3, Lnb1;->X:Lce;

    .line 46
    .line 47
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    invoke-virtual {v6, v3, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    sget-object v3, Lnb1;->X:Lce;

    .line 56
    .line 57
    invoke-virtual {v6, v3, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    :goto_0
    iget-object v3, p0, La71;->a0:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 61
    .line 62
    invoke-static {v3}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 63
    .line 64
    .line 65
    move-result v3

    .line 66
    sget-object v5, Lrc1;->r:Lce;

    .line 67
    .line 68
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    invoke-virtual {v6, v5, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/FrameOutputOptions;->getEnablePhysicalBufferRotation()Z

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    sget-object v5, Lnb1;->c0:Lce;

    .line 80
    .line 81
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    invoke-virtual {v6, v5, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/FrameOutputOptions;->getPixelFormat()Lcom/margelo/nitro/camera/TargetVideoPixelFormat;

    .line 89
    .line 90
    .line 91
    move-result-object v3

    .line 92
    sget-object v5, Lz61;->a:[I

    .line 93
    .line 94
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 95
    .line 96
    .line 97
    move-result v7

    .line 98
    aget v5, v5, v7

    .line 99
    .line 100
    if-eq v5, p2, :cond_4

    .line 101
    .line 102
    const/4 v0, 0x2

    .line 103
    if-eq v5, v0, :cond_3

    .line 104
    .line 105
    const/4 v0, 0x3

    .line 106
    if-ne v5, v0, :cond_2

    .line 107
    .line 108
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/FrameOutputOptions;->getEnablePhysicalBufferRotation()Z

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    if-nez v0, :cond_1

    .line 113
    .line 114
    sget-object v0, Lnb1;->a0:Lce;

    .line 115
    .line 116
    const/4 v2, 0x4

    .line 117
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 118
    .line 119
    .line 120
    move-result-object v2

    .line 121
    invoke-virtual {v6, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_1
    const-string p0, "Cannot enable physical buffer rotation when `enableGpuBuffers` is set to true! Set `enablePhysicalBufferRotation={false}` to use GPU buffers, or disable GPU buffers if physical buffer rotation is necessary."

    .line 126
    .line 127
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    return-object v4

    .line 131
    :cond_2
    invoke-static {v3}, Loy3;->c(Ljava/lang/Object;)V

    .line 132
    .line 133
    .line 134
    throw v4

    .line 135
    :cond_3
    sget-object v2, Lnb1;->a0:Lce;

    .line 136
    .line 137
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    invoke-virtual {v6, v2, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_4
    sget-object v2, Lnb1;->a0:Lce;

    .line 146
    .line 147
    invoke-virtual {v6, v2, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 148
    .line 149
    .line 150
    :goto_1
    invoke-virtual {v1}, Lgb1;->a()Ljb1;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    new-instance v1, Luu1;

    .line 155
    .line 156
    new-instance v2, Ls61;

    .line 157
    .line 158
    invoke-direct {v2, p0, v0, p1, p2}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 159
    .line 160
    .line 161
    invoke-direct {v1, v0, v2}, Luu1;-><init>(Lk23;Lsy0;)V

    .line 162
    .line 163
    .line 164
    return-object v1
.end method

.method public final getCurrentResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, La71;->c0:Ljb1;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lk23;->k()Lnu0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    iget-object p0, p0, Lkf;->a:Landroid/util/Size;

    .line 16
    .line 17
    invoke-static {p0}, Lnx3;->d(Landroid/util/Size;)Lcom/margelo/nitro/camera/Size;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return-object p0
.end method

.method public final getMediaType()Lcom/margelo/nitro/camera/MediaType;
    .locals 0

    .line 1
    iget-object p0, p0, La71;->Y:Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, La71;->a0:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getThread()Lcom/margelo/nitro/camera/HybridNativeThreadSpec;
    .locals 0

    .line 1
    iget-object p0, p0, La71;->Z:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/HybridNativeThreadSpec;

    .line 8
    .line 9
    return-object p0
.end method

.method public final setOnFrameCallback(Lkotlin/jvm/functions/Function1;)V
    .locals 4

    .line 1
    iget-object v0, p0, La71;->X:Lcb1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    iget-object v2, v0, Lcb1;->W:Ljava/util/concurrent/atomic/AtomicReference;

    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_2

    .line 21
    .line 22
    iput-object p1, p0, La71;->d0:Lkotlin/jvm/functions/Function1;

    .line 23
    .line 24
    iget-object v1, p0, La71;->c0:Ljb1;

    .line 25
    .line 26
    if-nez v1, :cond_0

    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    if-eqz p1, :cond_1

    .line 30
    .line 31
    new-instance v2, Lql;

    .line 32
    .line 33
    const/4 v3, 0x7

    .line 34
    invoke-direct {v2, p0, p1, v3}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v1, v0, v2}, Ljb1;->N(Ljava/util/concurrent/Executor;Leb1;)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_1
    invoke-virtual {v1}, Ljb1;->J()V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_2
    const-string p0, "setOnFrameCallback(...) must be called on the DepthFrameOutput\'s `thread`!"

    .line 46
    .line 47
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void
.end method

.method public final setOnFrameDroppedCallback(Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final setOutputOrientation(Lcom/margelo/nitro/camera/CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, La71;->a0:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 5
    .line 6
    iget-object p0, p0, La71;->c0:Ljb1;

    .line 7
    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-virtual {p0, p1}, Lk23;->E(I)Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0}, Ljb1;->O()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method
