.class public final Lz51;
.super Lcom/margelo/nitro/camera/HybridCameraExtensionSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lzs;

.field public final X:Lyp0;

.field public final Y:I


# direct methods
.method public constructor <init>(Lzs;Lyp0;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraExtensionSpec;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lz51;->W:Lzs;

    .line 11
    .line 12
    iput-object p2, p0, Lz51;->X:Lyp0;

    .line 13
    .line 14
    iput p3, p0, Lz51;->Y:I

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getSupportsFrameStreaming()Z
    .locals 7

    .line 1
    iget-object v0, p0, Lz51;->X:Lyp0;

    .line 2
    .line 3
    iget-object v1, p0, Lz51;->W:Lzs;

    .line 4
    .line 5
    invoke-interface {v1}, Lzs;->j()Lyu;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget p0, p0, Lz51;->Y:I

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    if-eqz p0, :cond_2

    .line 18
    .line 19
    iget-object v2, v0, Lyp0;->a:Lxp0;

    .line 20
    .line 21
    sget-object v3, Lxp0;->W:Lxp0;

    .line 22
    .line 23
    const/4 v4, 0x0

    .line 24
    if-ne v2, v3, :cond_3

    .line 25
    .line 26
    iget-object v0, v0, Lyp0;->b:Lmj3;

    .line 27
    .line 28
    invoke-static {v1}, Lag3;->L(Lyu;)Lag3;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-static {p0}, Lmj3;->p(I)Lip0;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v3, Ljava/util/LinkedHashSet;

    .line 39
    .line 40
    invoke-virtual {v3, v2}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1}, Lag3;->G()Lyu;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    iget-object v2, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v2, Lru;

    .line 50
    .line 51
    invoke-interface {v2}, Lru;->a()Ljava/util/ArrayList;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    invoke-virtual {v1, v2}, Lyu;->a(Ljava/util/List;)Ljava/util/List;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-interface {v1}, Ljava/util/List;->isEmpty()Z

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    if-nez v2, :cond_3

    .line 64
    .line 65
    invoke-interface {v1, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    check-cast v1, Lzs;

    .line 70
    .line 71
    move-object v2, v1

    .line 72
    check-cast v2, Ldt;

    .line 73
    .line 74
    invoke-interface {v2}, Ldt;->r()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    new-instance v3, Ljava/lang/StringBuilder;

    .line 79
    .line 80
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 81
    .line 82
    .line 83
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v5, ":"

    .line 87
    .line 88
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    iget-object v3, v0, Lmj3;->X:Ljava/lang/Object;

    .line 99
    .line 100
    check-cast v3, Ljava/util/HashMap;

    .line 101
    .line 102
    monitor-enter v3

    .line 103
    :try_start_0
    iget-object v5, v0, Lmj3;->X:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast v5, Ljava/util/HashMap;

    .line 106
    .line 107
    invoke-virtual {v5, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    check-cast v5, Ls43;

    .line 112
    .line 113
    if-nez v5, :cond_1

    .line 114
    .line 115
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 116
    .line 117
    const/16 v6, 0x21

    .line 118
    .line 119
    if-lt v5, v6, :cond_0

    .line 120
    .line 121
    new-instance v5, Lwp;

    .line 122
    .line 123
    invoke-direct {v5, p0}, Lwp;-><init>(I)V

    .line 124
    .line 125
    .line 126
    goto :goto_0

    .line 127
    :cond_0
    sget-object p0, Lmj3;->c0:Lwp0;

    .line 128
    .line 129
    move-object v5, p0

    .line 130
    :goto_0
    invoke-interface {v5, v1}, Ls43;->c(Lzs;)V

    .line 131
    .line 132
    .line 133
    iget-object p0, v0, Lmj3;->X:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast p0, Ljava/util/HashMap;

    .line 136
    .line 137
    invoke-virtual {p0, v2, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    :cond_1
    monitor-exit v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 141
    invoke-interface {v5}, Ls43;->b()[Landroid/util/Size;

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    array-length p0, p0

    .line 146
    if-lez p0, :cond_3

    .line 147
    .line 148
    :cond_2
    const/4 p0, 0x1

    .line 149
    return p0

    .line 150
    :cond_3
    return v4

    .line 151
    :goto_1
    :try_start_1
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 152
    throw p0

    .line 153
    :catchall_0
    move-exception p0

    .line 154
    goto :goto_1
.end method

.method public final getType()Lcom/margelo/nitro/camera/CameraExtensionType;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CameraExtensionType;->Companion:Lfs;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    iget p0, p0, Lz51;->Y:I

    .line 8
    .line 9
    if-eq p0, v0, :cond_4

    .line 10
    .line 11
    const/4 v0, 0x2

    .line 12
    if-eq p0, v0, :cond_3

    .line 13
    .line 14
    const/4 v0, 0x3

    .line 15
    if-eq p0, v0, :cond_2

    .line 16
    .line 17
    const/4 v0, 0x4

    .line 18
    if-eq p0, v0, :cond_1

    .line 19
    .line 20
    const/4 v0, 0x5

    .line 21
    if-eq p0, v0, :cond_0

    .line 22
    .line 23
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->AUTO:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_0
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->AUTO:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->FACE_RETOUCH:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_2
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->NIGHT:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_3
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->HDR:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 36
    .line 37
    return-object p0

    .line 38
    :cond_4
    sget-object p0, Lcom/margelo/nitro/camera/CameraExtensionType;->BOKEH:Lcom/margelo/nitro/camera/CameraExtensionType;

    .line 39
    .line 40
    return-object p0
.end method
