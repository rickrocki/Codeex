.class public final Lz81;
.super Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lvu1;


# instance fields
.field public final W:Lcom/margelo/nitro/camera/MediaType;

.field public X:Ls42;

.field public Y:Lr42;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 5
    .line 6
    iput-object v0, p0, Lz81;->W:Lcom/margelo/nitro/camera/MediaType;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final b()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 4

    .line 1
    iget-object p0, p0, Lz81;->X:Ls42;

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
    const/4 v1, 0x2

    .line 32
    if-ne p0, v2, :cond_1

    .line 33
    .line 34
    move p0, v1

    .line 35
    :cond_1
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    if-eqz p0, :cond_4

    .line 39
    .line 40
    const/4 v0, 0x1

    .line 41
    if-eq p0, v0, :cond_3

    .line 42
    .line 43
    if-eq p0, v1, :cond_2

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
    const/4 v1, 0x2

    .line 7
    invoke-direct {v0, v1}, Lgb1;-><init>(B)V

    .line 8
    .line 9
    .line 10
    sget-object v2, Lat1;->a:[I

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    aget v2, v2, v3

    .line 17
    .line 18
    const/4 v3, 0x1

    .line 19
    if-eq v2, v3, :cond_2

    .line 20
    .line 21
    if-eq v2, v1, :cond_1

    .line 22
    .line 23
    const/4 v4, 0x3

    .line 24
    if-ne v2, v4, :cond_0

    .line 25
    .line 26
    move p1, v1

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    const/4 p0, 0x0

    .line 32
    throw p0

    .line 33
    :cond_1
    const/4 p1, 0x0

    .line 34
    goto :goto_0

    .line 35
    :cond_2
    move p1, v3

    .line 36
    :goto_0
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 37
    .line 38
    const/16 v4, 0x21

    .line 39
    .line 40
    iget-object v5, v0, Lgb1;->X:Lcu1;

    .line 41
    .line 42
    if-lt v2, v4, :cond_3

    .line 43
    .line 44
    sget-object v2, Lrc1;->t:Lce;

    .line 45
    .line 46
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    invoke-virtual {v5, v2, p1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    :cond_3
    iget-object p1, p2, Ltu1;->b:Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 54
    .line 55
    const/4 p2, -0x1

    .line 56
    if-nez p1, :cond_4

    .line 57
    .line 58
    move p1, p2

    .line 59
    goto :goto_1

    .line 60
    :cond_4
    sget-object v2, Ly81;->a:[I

    .line 61
    .line 62
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    aget p1, v2, p1

    .line 67
    .line 68
    :goto_1
    if-eq p1, p2, :cond_6

    .line 69
    .line 70
    if-eq p1, v3, :cond_5

    .line 71
    .line 72
    if-eq p1, v1, :cond_6

    .line 73
    .line 74
    sget-object p1, Lm33;->Q:Lce;

    .line 75
    .line 76
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-virtual {v5, p1, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    goto :goto_2

    .line 84
    :cond_5
    sget-object p1, Lm33;->Q:Lce;

    .line 85
    .line 86
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 87
    .line 88
    .line 89
    move-result-object p2

    .line 90
    invoke-virtual {v5, p1, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    :cond_6
    :goto_2
    invoke-virtual {v0}, Lgb1;->d()Ls42;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    new-instance p2, Luu1;

    .line 98
    .line 99
    new-instance v0, Lr2;

    .line 100
    .line 101
    const/16 v1, 0xb

    .line 102
    .line 103
    invoke-direct {v0, p0, p1, v1}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 104
    .line 105
    .line 106
    invoke-direct {p2, p1, v0}, Luu1;-><init>(Lk23;Lsy0;)V

    .line 107
    .line 108
    .line 109
    return-object p2
.end method

.method public final getCurrentResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lz81;->X:Ls42;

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
    iget-object p0, p0, Lz81;->W:Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    sget-object p0, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setOutputOrientation(Lcom/margelo/nitro/camera/CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
