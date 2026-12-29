.class public final Lm61;
.super Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lmk2;

.field public final X:Ltu1;


# direct methods
.method public constructor <init>(Lmk2;Ltu1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraSessionConfigSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lm61;->W:Lmk2;

    .line 5
    .line 6
    iput-object p2, p0, Lm61;->X:Ltu1;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getAutoFocusSystem()Lcom/margelo/nitro/camera/AutoFocusSystem;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/AutoFocusSystem;->PHASE_DETECTION:Lcom/margelo/nitro/camera/AutoFocusSystem;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNativePixelFormat()Lcom/margelo/nitro/camera/PixelFormat;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/PixelFormat;->PRIVATE:Lcom/margelo/nitro/camera/PixelFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectedFPS()Ljava/lang/Double;
    .locals 2

    .line 1
    iget-object p0, p0, Lm61;->X:Ltu1;

    .line 2
    .line 3
    iget-object p0, p0, Ltu1;->a:Landroid/util/Range;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Ljava/lang/Integer;

    .line 12
    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    int-to-double v0, p0

    .line 20
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public final getSelectedPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lm61;->X:Ltu1;

    .line 2
    .line 3
    iget-object p0, p0, Ltu1;->b:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 4
    .line 5
    return-object p0
.end method

.method public final getSelectedVideoDynamicRange()Lcom/margelo/nitro/camera/TargetDynamicRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lm61;->X:Ltu1;

    .line 2
    .line 3
    iget-object p0, p0, Ltu1;->d:Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 4
    .line 5
    return-object p0
.end method

.method public final getSelectedVideoStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lm61;->X:Ltu1;

    .line 2
    .line 3
    iget-object p0, p0, Ltu1;->c:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 4
    .line 5
    return-object p0
.end method

.method public final isBinned()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final isPhotoHDREnabled()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lm61;->X:Ltu1;

    .line 2
    .line 3
    iget-object p0, p0, Ltu1;->e:Ljava/lang/Boolean;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 8

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "config: "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lm61;->W:Lmk2;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {p0}, Lm61;->getSelectedFPS()Ljava/lang/Double;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    new-instance v1, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v3, "selectedFPS: "

    .line 24
    .line 25
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    iget-object v0, p0, Lm61;->X:Ltu1;

    .line 36
    .line 37
    iget-object v1, v0, Ltu1;->c:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 38
    .line 39
    new-instance v4, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    const-string v5, "selectedVideoStabilizationMode: "

    .line 42
    .line 43
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    iget-object v1, v0, Ltu1;->b:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 54
    .line 55
    new-instance v5, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    const-string v6, "selectedPreviewStabilizationMode: "

    .line 58
    .line 59
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v5

    .line 69
    iget-object v0, v0, Ltu1;->d:Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 70
    .line 71
    new-instance v1, Ljava/lang/StringBuilder;

    .line 72
    .line 73
    const-string v6, "selectedVideoDynamicRange: "

    .line 74
    .line 75
    invoke-direct {v1, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    invoke-virtual {p0}, Lm61;->isPhotoHDREnabled()Z

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    new-instance v0, Ljava/lang/StringBuilder;

    .line 90
    .line 91
    const-string v1, "isPhotoHDREnabled: "

    .line 92
    .line 93
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v7

    .line 103
    filled-new-array/range {v2 .. v7}, [Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    const/4 v0, 0x0

    .line 108
    const/16 v1, 0x3e

    .line 109
    .line 110
    const-string v2, ", "

    .line 111
    .line 112
    invoke-static {p0, v2, v0, v1}, Lbb;->x([Ljava/lang/Object;Ljava/lang/String;Lp2;I)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    const-string v0, "CameraSessionConfig("

    .line 117
    .line 118
    const-string v1, ")"

    .line 119
    .line 120
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    return-object p0
.end method
