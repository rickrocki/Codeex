.class public final Llv;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Llv;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Llv;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Llv;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Llv;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 10

    .line 1
    iget-byte v0, p0, Llv;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Llv;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Llv;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Llv;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    new-instance v3, Llv;

    .line 13
    .line 14
    move-object v4, p0

    .line 15
    check-cast v4, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 16
    .line 17
    move-object v5, v2

    .line 18
    check-cast v5, [Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 19
    .line 20
    move-object v6, v1

    .line 21
    check-cast v6, [Lcom/margelo/nitro/camera/Constraint;

    .line 22
    .line 23
    const/4 v8, 0x4

    .line 24
    move-object v7, p1

    .line 25
    invoke-direct/range {v3 .. v8}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object v3

    .line 29
    :pswitch_0
    move-object v8, p1

    .line 30
    new-instance v4, Llv;

    .line 31
    .line 32
    move-object v5, p0

    .line 33
    check-cast v5, Lr12;

    .line 34
    .line 35
    move-object v6, v2

    .line 36
    check-cast v6, Ljava/lang/String;

    .line 37
    .line 38
    move-object v7, v1

    .line 39
    check-cast v7, Lkotlin/jvm/functions/Function1;

    .line 40
    .line 41
    const/4 v9, 0x3

    .line 42
    invoke-direct/range {v4 .. v9}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 43
    .line 44
    .line 45
    return-object v4

    .line 46
    :pswitch_1
    move-object v8, p1

    .line 47
    new-instance v4, Llv;

    .line 48
    .line 49
    move-object v5, p0

    .line 50
    check-cast v5, Lcom/margelo/nitro/image/HybridImageFactory;

    .line 51
    .line 52
    move-object v6, v2

    .line 53
    check-cast v6, Lcom/margelo/nitro/image/RawPixelData;

    .line 54
    .line 55
    move-object v7, v1

    .line 56
    check-cast v7, Ljava/lang/Boolean;

    .line 57
    .line 58
    const/4 v9, 0x2

    .line 59
    invoke-direct/range {v4 .. v9}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 60
    .line 61
    .line 62
    return-object v4

    .line 63
    :pswitch_2
    move-object v8, p1

    .line 64
    new-instance v4, Llv;

    .line 65
    .line 66
    move-object v5, p0

    .line 67
    check-cast v5, Lcom/margelo/nitro/image/HybridImage;

    .line 68
    .line 69
    move-object v6, v2

    .line 70
    check-cast v6, Lcom/margelo/nitro/image/ImageFormat;

    .line 71
    .line 72
    move-object v7, v1

    .line 73
    check-cast v7, Ljava/lang/Double;

    .line 74
    .line 75
    const/4 v9, 0x1

    .line 76
    invoke-direct/range {v4 .. v9}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 77
    .line 78
    .line 79
    return-object v4

    .line 80
    :pswitch_3
    move-object v8, p1

    .line 81
    new-instance v4, Llv;

    .line 82
    .line 83
    move-object v5, p0

    .line 84
    check-cast v5, Lpc2;

    .line 85
    .line 86
    move-object v6, v2

    .line 87
    check-cast v6, Lpc2;

    .line 88
    .line 89
    move-object v7, v1

    .line 90
    check-cast v7, Lb5;

    .line 91
    .line 92
    const/4 v9, 0x0

    .line 93
    invoke-direct/range {v4 .. v9}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 94
    .line 95
    .line 96
    return-object v4

    .line 97
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Llv;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Llv;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Llv;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Llv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Llv;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Llv;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Llv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Llv;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Llv;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Llv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Llv;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Llv;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Llv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    :pswitch_3
    invoke-virtual {p0, p1}, Llv;->create(Lq60;)Lq60;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Llv;

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Llv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-byte v0, p0, Llv;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object v2, p0, Llv;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iget-object v3, p0, Llv;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    iget-object p0, p0, Llv;->X:Ljava/lang/Object;

    .line 9
    .line 10
    packed-switch v0, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    check-cast p0, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 17
    .line 18
    instance-of p1, p0, Lsu1;

    .line 19
    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    check-cast p0, Lsu1;

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    move-object p0, v1

    .line 26
    :goto_0
    if-eqz p0, :cond_1

    .line 27
    .line 28
    invoke-interface {p0}, Lsu1;->a()Lzs;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast v3, [Lcom/margelo/nitro/camera/CameraOutputConfiguration;

    .line 33
    .line 34
    check-cast v2, [Lcom/margelo/nitro/camera/Constraint;

    .line 35
    .line 36
    invoke-static {p0, v3, v2}, Lly3;->b(Lzs;[Lcom/margelo/nitro/camera/CameraOutputConfiguration;[Lcom/margelo/nitro/camera/Constraint;)Lzu;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    new-instance v1, Lm61;

    .line 41
    .line 42
    iget-object p1, p0, Lzu;->a:Lmk2;

    .line 43
    .line 44
    iget-object p0, p0, Lzu;->c:Ltu1;

    .line 45
    .line 46
    invoke-direct {v1, p1, p0}, Lm61;-><init>(Lmk2;Ltu1;)V

    .line 47
    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_1
    const-string p0, "The given `device` was not of type `NativeCameraDevice`!"

    .line 51
    .line 52
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    :goto_1
    return-object v1

    .line 56
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    check-cast p0, Lr12;

    .line 60
    .line 61
    iget-object p0, p0, Lr12;->b:Lrr2;

    .line 62
    .line 63
    check-cast v3, Ljava/lang/String;

    .line 64
    .line 65
    invoke-virtual {p0, v3}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    check-cast v2, Lkotlin/jvm/functions/Function1;

    .line 70
    .line 71
    :try_start_0
    invoke-interface {v2, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 75
    invoke-static {p0, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 76
    .line 77
    .line 78
    return-object p1

    .line 79
    :catchall_0
    move-exception p1

    .line 80
    :try_start_1
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 81
    :catchall_1
    move-exception v0

    .line 82
    invoke-static {p0, p1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 83
    .line 84
    .line 85
    throw v0

    .line 86
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    check-cast p0, Lcom/margelo/nitro/image/HybridImageFactory;

    .line 90
    .line 91
    check-cast v3, Lcom/margelo/nitro/image/RawPixelData;

    .line 92
    .line 93
    check-cast v2, Ljava/lang/Boolean;

    .line 94
    .line 95
    invoke-virtual {p0, v3, v2}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromRawPixelData(Lcom/margelo/nitro/image/RawPixelData;Ljava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    return-object p0

    .line 100
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    check-cast p0, Lcom/margelo/nitro/image/HybridImage;

    .line 104
    .line 105
    check-cast v3, Lcom/margelo/nitro/image/ImageFormat;

    .line 106
    .line 107
    check-cast v2, Ljava/lang/Double;

    .line 108
    .line 109
    invoke-virtual {p0, v3, v2}, Lcom/margelo/nitro/image/HybridImage;->toEncodedImageData(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/image/EncodedImageData;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    return-object p0

    .line 114
    :pswitch_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    check-cast p0, Lpc2;

    .line 118
    .line 119
    iput-object v1, p0, Lpc2;->W:Ljava/lang/Object;

    .line 120
    .line 121
    check-cast v3, Lpc2;

    .line 122
    .line 123
    iget-object p0, v3, Lpc2;->W:Ljava/lang/Object;

    .line 124
    .line 125
    if-eqz p0, :cond_2

    .line 126
    .line 127
    check-cast v2, Lb5;

    .line 128
    .line 129
    invoke-virtual {v2}, Lb5;->b()V

    .line 130
    .line 131
    .line 132
    new-instance p0, Lxz1;

    .line 133
    .line 134
    new-instance p1, Lbs;

    .line 135
    .line 136
    const/16 v0, 0xd

    .line 137
    .line 138
    invoke-direct {p1, v0}, Lbs;-><init>(I)V

    .line 139
    .line 140
    .line 141
    const/4 v0, 0x1

    .line 142
    invoke-direct {p0, v1, p1, v0}, Lxz1;-><init>(Lb5;Lbs;I)V

    .line 143
    .line 144
    .line 145
    move-object v1, p0

    .line 146
    :cond_2
    return-object v1

    .line 147
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
