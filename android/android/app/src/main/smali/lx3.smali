.class public abstract Llx3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Ljava/lang/String;Lmx3;[Lak2;Lkotlin/jvm/functions/Function1;)Lbk2;
    .locals 8

    .line 1
    invoke-static {p0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    sget-object v0, Lar2;->b:Lar2;

    .line 9
    .line 10
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    new-instance v7, Li10;

    .line 17
    .line 18
    invoke-direct {v7, p0}, Li10;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p3, v7}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    new-instance v2, Lbk2;

    .line 25
    .line 26
    iget-object p3, v7, Li10;->c:Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-virtual {p3}, Ljava/util/ArrayList;->size()I

    .line 29
    .line 30
    .line 31
    move-result v5

    .line 32
    invoke-static {p2}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object v6

    .line 36
    move-object v3, p0

    .line 37
    move-object v4, p1

    .line 38
    invoke-direct/range {v2 .. v7}, Lbk2;-><init>(Ljava/lang/String;Lmx3;ILjava/util/List;Li10;)V

    .line 39
    .line 40
    .line 41
    return-object v2

    .line 42
    :cond_0
    const-string p0, "For StructureKind.CLASS please use \'buildClassSerialDescriptor\' instead"

    .line 43
    .line 44
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    return-object v1

    .line 48
    :cond_1
    const-string p0, "Blank serial names are prohibited"

    .line 49
    .line 50
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-object v1
.end method

.method public static final b(Lzs;)Lcom/margelo/nitro/camera/DeviceType;
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p0, Lk22;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->UNKNOWN:Lcom/margelo/nitro/camera/DeviceType;

    .line 9
    .line 10
    return-object p0

    .line 11
    :cond_0
    invoke-interface {p0}, Lzs;->B()Ljava/util/Set;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {v0}, Ljava/util/Set;->size()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const/4 v1, 0x1

    .line 20
    if-le v0, v1, :cond_4

    .line 21
    .line 22
    invoke-interface {p0}, Lzs;->B()Ljava/util/Set;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-interface {p0}, Ljava/util/Set;->size()I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    const/4 v0, 0x2

    .line 31
    if-eq p0, v0, :cond_3

    .line 32
    .line 33
    const/4 v0, 0x3

    .line 34
    if-eq p0, v0, :cond_2

    .line 35
    .line 36
    const/4 v0, 0x4

    .line 37
    if-eq p0, v0, :cond_1

    .line 38
    .line 39
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->UNKNOWN:Lcom/margelo/nitro/camera/DeviceType;

    .line 40
    .line 41
    return-object p0

    .line 42
    :cond_1
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->QUAD:Lcom/margelo/nitro/camera/DeviceType;

    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_2
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->TRIPLE:Lcom/margelo/nitro/camera/DeviceType;

    .line 46
    .line 47
    return-object p0

    .line 48
    :cond_3
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->DUAL:Lcom/margelo/nitro/camera/DeviceType;

    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_4
    invoke-static {p0}, Lyj2;->a(Lzs;)Landroid/hardware/camera2/CameraCharacteristics;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    if-eqz v0, :cond_6

    .line 56
    .line 57
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 58
    .line 59
    invoke-virtual {v0, v1}, Landroid/hardware/camera2/CameraCharacteristics;->get(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    check-cast v0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 64
    .line 65
    if-eqz v0, :cond_6

    .line 66
    .line 67
    invoke-virtual {v0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputFormats()[I

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    array-length v1, v0

    .line 75
    const/4 v2, 0x0

    .line 76
    :goto_0
    if-ge v2, v1, :cond_5

    .line 77
    .line 78
    aget v3, v0, v2

    .line 79
    .line 80
    sget-object v4, Lc03;->b:[Ljava/lang/Integer;

    .line 81
    .line 82
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 83
    .line 84
    .line 85
    move-result-object v3

    .line 86
    invoke-static {v4, v3}, Lbb;->g([Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v3

    .line 90
    if-eqz v3, :cond_6

    .line 91
    .line 92
    add-int/lit8 v2, v2, 0x1

    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_5
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->TIME_OF_FLIGHT_DEPTH:Lcom/margelo/nitro/camera/DeviceType;

    .line 96
    .line 97
    return-object p0

    .line 98
    :cond_6
    invoke-interface {p0}, Lzs;->x0()F

    .line 99
    .line 100
    .line 101
    move-result v0

    .line 102
    const/high16 v1, 0x3f800000    # 1.0f

    .line 103
    .line 104
    cmpg-float v0, v0, v1

    .line 105
    .line 106
    if-gez v0, :cond_7

    .line 107
    .line 108
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->ULTRA_WIDE_ANGLE:Lcom/margelo/nitro/camera/DeviceType;

    .line 109
    .line 110
    return-object p0

    .line 111
    :cond_7
    invoke-interface {p0}, Lzs;->x0()F

    .line 112
    .line 113
    .line 114
    move-result p0

    .line 115
    cmpl-float p0, p0, v1

    .line 116
    .line 117
    if-lez p0, :cond_8

    .line 118
    .line 119
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->TELEPHOTO:Lcom/margelo/nitro/camera/DeviceType;

    .line 120
    .line 121
    return-object p0

    .line 122
    :cond_8
    sget-object p0, Lcom/margelo/nitro/camera/DeviceType;->WIDE_ANGLE:Lcom/margelo/nitro/camera/DeviceType;

    .line 123
    .line 124
    return-object p0
.end method
