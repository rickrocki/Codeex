.class public abstract Lox3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    rem-int/lit16 p1, p1, 0x168

    .line 5
    .line 6
    if-gez p1, :cond_0

    .line 7
    .line 8
    add-int/lit16 p1, p1, 0x168

    .line 9
    .line 10
    :cond_0
    const/16 p0, 0x2d

    .line 11
    .line 12
    if-gt p0, p1, :cond_1

    .line 13
    .line 14
    const/16 p0, 0x88

    .line 15
    .line 16
    if-ge p1, p0, :cond_1

    .line 17
    .line 18
    sget-object p0, Lcom/margelo/nitro/camera/CameraOrientation;->LEFT:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    const/16 p0, 0x87

    .line 22
    .line 23
    if-gt p0, p1, :cond_2

    .line 24
    .line 25
    const/16 p0, 0xe2

    .line 26
    .line 27
    if-ge p1, p0, :cond_2

    .line 28
    .line 29
    sget-object p0, Lcom/margelo/nitro/camera/CameraOrientation;->DOWN:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_2
    const/16 p0, 0xe1

    .line 33
    .line 34
    if-gt p0, p1, :cond_3

    .line 35
    .line 36
    const/16 p0, 0x13c

    .line 37
    .line 38
    if-ge p1, p0, :cond_3

    .line 39
    .line 40
    sget-object p0, Lcom/margelo/nitro/camera/CameraOrientation;->RIGHT:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 41
    .line 42
    return-object p0

    .line 43
    :cond_3
    sget-object p0, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 44
    .line 45
    return-object p0
.end method

.method public static final b(Lcom/margelo/nitro/camera/CameraOrientation;)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lrt;->a:[I

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    if-eq v0, v1, :cond_3

    .line 14
    .line 15
    const/4 v1, 0x2

    .line 16
    if-eq v0, v1, :cond_2

    .line 17
    .line 18
    const/4 v1, 0x3

    .line 19
    if-eq v0, v1, :cond_1

    .line 20
    .line 21
    const/4 v1, 0x4

    .line 22
    if-ne v0, v1, :cond_0

    .line 23
    .line 24
    const/16 p0, 0x5a

    .line 25
    .line 26
    return p0

    .line 27
    :cond_0
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    const/4 p0, 0x0

    .line 31
    throw p0

    .line 32
    :cond_1
    const/16 p0, 0x10e

    .line 33
    .line 34
    return p0

    .line 35
    :cond_2
    const/16 p0, 0xb4

    .line 36
    .line 37
    return p0

    .line 38
    :cond_3
    const/4 p0, 0x0

    .line 39
    return p0
.end method

.method public static final c(Landroid/util/Size;Landroid/util/Size;)D
    .locals 6

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-static {v0, v1}, Ljava/lang/Math;->max(II)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    int-to-double v0, v0

    .line 17
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    invoke-static {v2, v3}, Ljava/lang/Math;->min(II)I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    int-to-double v2, v2

    .line 30
    div-double/2addr v0, v2

    .line 31
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    invoke-static {v2, v3}, Ljava/lang/Math;->max(II)I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    int-to-double v2, v2

    .line 44
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 45
    .line 46
    .line 47
    move-result v4

    .line 48
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 49
    .line 50
    .line 51
    move-result v5

    .line 52
    invoke-static {v4, v5}, Ljava/lang/Math;->min(II)I

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    int-to-double v4, v4

    .line 57
    div-double/2addr v2, v4

    .line 58
    sub-double/2addr v2, v0

    .line 59
    invoke-static {v2, v3}, Ljava/lang/Math;->abs(D)D

    .line 60
    .line 61
    .line 62
    move-result-wide v2

    .line 63
    div-double/2addr v2, v0

    .line 64
    const-wide v0, 0x3f947ae147ae147bL    # 0.02

    .line 65
    .line 66
    .line 67
    .line 68
    .line 69
    cmpg-double v0, v2, v0

    .line 70
    .line 71
    if-gez v0, :cond_0

    .line 72
    .line 73
    const-wide/16 v0, 0x0

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_0
    const-wide/high16 v0, 0x4008000000000000L    # 3.0

    .line 77
    .line 78
    mul-double/2addr v0, v2

    .line 79
    :goto_0
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    int-to-double v2, v2

    .line 84
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    int-to-double v4, p1

    .line 89
    mul-double/2addr v2, v4

    .line 90
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 91
    .line 92
    .line 93
    move-result p1

    .line 94
    int-to-double v4, p1

    .line 95
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    int-to-double p0, p0

    .line 100
    mul-double/2addr v4, p0

    .line 101
    div-double/2addr v4, v2

    .line 102
    invoke-static {v4, v5}, Ljava/lang/Math;->log(D)D

    .line 103
    .line 104
    .line 105
    move-result-wide p0

    .line 106
    invoke-static {p0, p1}, Ljava/lang/Math;->abs(D)D

    .line 107
    .line 108
    .line 109
    move-result-wide p0

    .line 110
    add-double/2addr p0, v0

    .line 111
    return-wide p0
.end method
