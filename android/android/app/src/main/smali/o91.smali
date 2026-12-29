.class public final Lo91;
.super Lcom/margelo/nitro/camera/HybridCameraVideoOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lvu1;


# instance fields
.field public final W:Lcom/margelo/nitro/camera/VideoOutputOptions;

.field public final X:Lcom/margelo/nitro/camera/MediaType;

.field public Y:Lcom/margelo/nitro/camera/CameraOrientation;

.field public final Z:Ldc2;

.field public a0:Lj53;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/VideoOutputOptions;)V
    .locals 11

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraVideoOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lo91;->W:Lcom/margelo/nitro/camera/VideoOutputOptions;

    .line 5
    .line 6
    sget-object v0, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 7
    .line 8
    iput-object v0, p0, Lo91;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 9
    .line 10
    sget-object v0, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 11
    .line 12
    iput-object v0, p0, Lo91;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 13
    .line 14
    sget-object v4, Ldc2;->z0:Lp42;

    .line 15
    .line 16
    sget-object v6, Ldc2;->C0:Lp42;

    .line 17
    .line 18
    sget-object v7, Ldc2;->D0:Lp42;

    .line 19
    .line 20
    sget-object v8, Ldc2;->B0:Lp42;

    .line 21
    .line 22
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 23
    .line 24
    sget-object v0, Ldc2;->x0:Lfq1;

    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    sget-object v1, Ld63;->c:Ld63;

    .line 30
    .line 31
    iget-object v1, v0, Lfq1;->a:Ld63;

    .line 32
    .line 33
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    iget-object v0, v0, Lfq1;->b:Lsc;

    .line 37
    .line 38
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getTargetBitRate()Ljava/lang/Double;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    if-eqz v2, :cond_1

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getTargetBitRate()Ljava/lang/Double;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-virtual {v2}, Ljava/lang/Double;->doubleValue()D

    .line 49
    .line 50
    .line 51
    move-result-wide v2

    .line 52
    double-to-int v2, v2

    .line 53
    if-lez v2, :cond_0

    .line 54
    .line 55
    iget-object v1, v1, Ld63;->a:La82;

    .line 56
    .line 57
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    new-instance v3, Ld63;

    .line 61
    .line 62
    invoke-direct {v3, v1, v2}, Ld63;-><init>(La82;I)V

    .line 63
    .line 64
    .line 65
    move-object v1, v3

    .line 66
    goto :goto_0

    .line 67
    :cond_0
    const-string p0, "The requested target bitrate "

    .line 68
    .line 69
    const-string p1, " is not supported. Target bitrate must be greater than 0."

    .line 70
    .line 71
    invoke-static {p0, v2, p1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    const/4 p0, 0x0

    .line 79
    throw p0

    .line 80
    :cond_1
    :goto_0
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getEnableHigherResolutionCodecs()Ljava/lang/Boolean;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    sget-object v3, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 85
    .line 86
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v3

    .line 90
    const/4 v2, 0x0

    .line 91
    const/4 v5, 0x1

    .line 92
    if-eqz v3, :cond_2

    .line 93
    .line 94
    if-eq v3, v5, :cond_2

    .line 95
    .line 96
    move v5, v2

    .line 97
    :cond_2
    new-instance v9, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string v10, "Not a supported video capabilities source: "

    .line 100
    .line 101
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v9

    .line 111
    invoke-static {v9, v5}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p1}, Lcom/margelo/nitro/camera/VideoOutputOptions;->getTargetResolution()Lcom/margelo/nitro/camera/Size;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    invoke-static {p1}, Lnx3;->c(Lcom/margelo/nitro/camera/Size;)Landroid/util/Size;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-static {}, Lgf;->b()Ljava/util/ArrayList;

    .line 126
    .line 127
    .line 128
    move-result-object v5

    .line 129
    new-instance v9, Len2;

    .line 130
    .line 131
    invoke-direct {v9, p1, v2}, Len2;-><init>(Landroid/util/Size;B)V

    .line 132
    .line 133
    .line 134
    invoke-static {v5, v9}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    sget-object v2, La82;->c:La82;

    .line 139
    .line 140
    sget-object v2, Lne;->c:Lne;

    .line 141
    .line 142
    invoke-static {p1, v2}, La82;->a(Ljava/util/List;Lne;)La82;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    iget-object v2, v1, Ld63;->a:La82;

    .line 147
    .line 148
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    iget v1, v1, Ld63;->b:I

    .line 152
    .line 153
    new-instance v2, Ld63;

    .line 154
    .line 155
    invoke-direct {v2, p1, v1}, Ld63;-><init>(La82;I)V

    .line 156
    .line 157
    .line 158
    new-instance v1, Ldc2;

    .line 159
    .line 160
    move-object p1, v2

    .line 161
    new-instance v2, Lfq1;

    .line 162
    .line 163
    invoke-direct {v2, p1, v0}, Lfq1;-><init>(Ld63;Lsc;)V

    .line 164
    .line 165
    .line 166
    move-object v5, v4

    .line 167
    invoke-direct/range {v1 .. v8}, Ldc2;-><init>(Lfq1;ILp42;Lp42;Lp42;Lp42;Lp42;)V

    .line 168
    .line 169
    .line 170
    iput-object v1, p0, Lo91;->Z:Ldc2;

    .line 171
    .line 172
    return-void
.end method


# virtual methods
.method public final b()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 4

    .line 1
    iget-object p0, p0, Lo91;->a0:Lj53;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    sget-object p0, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    sget-object v0, Lcom/margelo/nitro/camera/MirrorMode;->Companion:Lzs1;

    .line 9
    .line 10
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 11
    .line 12
    check-cast p0, Lrc1;

    .line 13
    .line 14
    sget-object v1, Lrc1;->t:Lce;

    .line 15
    .line 16
    const/4 v2, -0x1

    .line 17
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    invoke-interface {p0, v1, v3}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Ljava/lang/Integer;

    .line 26
    .line 27
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-ne p0, v2, :cond_1

    .line 32
    .line 33
    const/4 p0, 0x0

    .line 34
    :cond_1
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    if-eqz p0, :cond_4

    .line 38
    .line 39
    const/4 v0, 0x1

    .line 40
    if-eq p0, v0, :cond_3

    .line 41
    .line 42
    const/4 v0, 0x2

    .line 43
    if-eq p0, v0, :cond_2

    .line 44
    .line 45
    sget-object p0, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 46
    .line 47
    return-object p0

    .line 48
    :cond_2
    sget-object p0, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_3
    sget-object p0, Lcom/margelo/nitro/camera/MirrorMode;->ON:Lcom/margelo/nitro/camera/MirrorMode;

    .line 52
    .line 53
    return-object p0

    .line 54
    :cond_4
    sget-object p0, Lcom/margelo/nitro/camera/MirrorMode;->OFF:Lcom/margelo/nitro/camera/MirrorMode;

    .line 55
    .line 56
    return-object p0
.end method

.method public final createRecorder(Lcom/margelo/nitro/camera/RecorderSettings;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lap;

    .line 7
    .line 8
    const/16 v2, 0x9

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-direct {v1, p1, p0, v3, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 12
    .line 13
    .line 14
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public final f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lgb1;

    .line 5
    .line 6
    iget-object v1, p0, Lo91;->Z:Ldc2;

    .line 7
    .line 8
    invoke-direct {v0, v1}, Lgb1;-><init>(Lv53;)V

    .line 9
    .line 10
    .line 11
    sget-object v1, Lat1;->a:[I

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    aget v1, v1, v2

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    const/4 v3, 0x1

    .line 21
    const/4 v4, 0x2

    .line 22
    if-eq v1, v3, :cond_2

    .line 23
    .line 24
    if-eq v1, v4, :cond_1

    .line 25
    .line 26
    const/4 v5, 0x3

    .line 27
    if-ne v1, v5, :cond_0

    .line 28
    .line 29
    move p1, v4

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    throw v2

    .line 35
    :cond_1
    const/4 p1, 0x0

    .line 36
    goto :goto_0

    .line 37
    :cond_2
    move p1, v3

    .line 38
    :goto_0
    sget-object v1, Lrc1;->t:Lce;

    .line 39
    .line 40
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    iget-object v0, v0, Lgb1;->X:Lcu1;

    .line 45
    .line 46
    invoke-virtual {v0, v1, p1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    iget-object p1, p0, Lo91;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 50
    .line 51
    invoke-static {p1}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    sget-object v1, Lrc1;->r:Lce;

    .line 56
    .line 57
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-virtual {v0, v1, p1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    iget-object p1, p2, Ltu1;->d:Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 65
    .line 66
    if-eqz p1, :cond_3

    .line 67
    .line 68
    invoke-static {p1}, Lfy3;->b(Lcom/margelo/nitro/camera/TargetDynamicRange;)Lzi0;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    :cond_3
    if-eqz v2, :cond_4

    .line 73
    .line 74
    sget-object p1, Lpc1;->p:Lce;

    .line 75
    .line 76
    invoke-virtual {v0, p1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    :cond_4
    iget-object p1, p2, Ltu1;->c:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 80
    .line 81
    const/4 p2, -0x1

    .line 82
    if-nez p1, :cond_5

    .line 83
    .line 84
    move p1, p2

    .line 85
    goto :goto_1

    .line 86
    :cond_5
    sget-object v1, Ln91;->a:[I

    .line 87
    .line 88
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 89
    .line 90
    .line 91
    move-result p1

    .line 92
    aget p1, v1, p1

    .line 93
    .line 94
    :goto_1
    if-eq p1, p2, :cond_7

    .line 95
    .line 96
    if-eq p1, v3, :cond_6

    .line 97
    .line 98
    if-eq p1, v4, :cond_7

    .line 99
    .line 100
    sget-object p1, Lm33;->R:Lce;

    .line 101
    .line 102
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    invoke-virtual {v0, p1, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 107
    .line 108
    .line 109
    goto :goto_2

    .line 110
    :cond_6
    sget-object p1, Lm33;->R:Lce;

    .line 111
    .line 112
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 113
    .line 114
    .line 115
    move-result-object p2

    .line 116
    invoke-virtual {v0, p1, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    :cond_7
    :goto_2
    new-instance p1, Lj53;

    .line 120
    .line 121
    new-instance p2, Lk53;

    .line 122
    .line 123
    invoke-static {v0}, Li02;->d(Lb50;)Li02;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    invoke-direct {p2, v0}, Lk53;-><init>(Li02;)V

    .line 128
    .line 129
    .line 130
    invoke-direct {p1, p2}, Lj53;-><init>(Lk53;)V

    .line 131
    .line 132
    .line 133
    new-instance p2, Luu1;

    .line 134
    .line 135
    new-instance v0, Lr2;

    .line 136
    .line 137
    const/16 v1, 0xc

    .line 138
    .line 139
    invoke-direct {v0, p0, p1, v1}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 140
    .line 141
    .line 142
    invoke-direct {p2, p1, v0}, Luu1;-><init>(Lk23;Lsy0;)V

    .line 143
    .line 144
    .line 145
    return-object p2
.end method

.method public final getCurrentResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lo91;->a0:Lj53;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lj53;->k()Lnu0;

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
    iget-object p0, p0, Lo91;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lo91;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSupportedVideoCodecs()[Lcom/margelo/nitro/camera/VideoCodec;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    new-array p0, p0, [Lcom/margelo/nitro/camera/VideoCodec;

    .line 3
    .line 4
    return-object p0
.end method

.method public final setOutputOrientation(Lcom/margelo/nitro/camera/CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lo91;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 5
    .line 6
    iget-object p0, p0, Lo91;->a0:Lj53;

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
    invoke-virtual {p0}, Lj53;->R()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final setOutputSettings(Lcom/margelo/nitro/camera/VideoOutputSettings;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    invoke-direct {p0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 15
    .line 16
    .line 17
    sget-object p1, Ln13;->a:Ln13;

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-object p0
.end method
