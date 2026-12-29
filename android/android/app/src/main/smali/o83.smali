.class public final Lo83;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lcom/margelo/nitro/camera/VisionCamera;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lo83;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lo83;->Y:Lcom/margelo/nitro/camera/VisionCamera;

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lo83;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lo83;->Y:Lcom/margelo/nitro/camera/VisionCamera;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lo83;

    .line 9
    .line 10
    const/4 v1, 0x3

    .line 11
    invoke-direct {v0, p0, p1, v1}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object v0

    .line 15
    :pswitch_0
    new-instance v0, Lo83;

    .line 16
    .line 17
    const/4 v1, 0x2

    .line 18
    invoke-direct {v0, p0, p1, v1}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    :pswitch_1
    new-instance v0, Lo83;

    .line 23
    .line 24
    const/4 v1, 0x1

    .line 25
    invoke-direct {v0, p0, p1, v1}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object v0

    .line 29
    :pswitch_2
    new-instance v0, Lo83;

    .line 30
    .line 31
    const/4 v1, 0x0

    .line 32
    invoke-direct {v0, p0, p1, v1}, Lo83;-><init>(Lcom/margelo/nitro/camera/VisionCamera;Lq60;B)V

    .line 33
    .line 34
    .line 35
    return-object v0

    .line 36
    nop

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lo83;->W:B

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
    invoke-virtual {p0, p1}, Lo83;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lo83;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lo83;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lo83;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lo83;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lo83;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lo83;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lo83;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lo83;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Lo83;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lo83;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lo83;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    nop

    .line 55
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-byte v0, p0, Lo83;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lo83;->Y:Lcom/margelo/nitro/camera/VisionCamera;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 7
    .line 8
    sget-object v4, Lq70;->W:Lq70;

    .line 9
    .line 10
    const/4 v5, 0x1

    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    iget-boolean v0, p0, Lo83;->X:Z

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    if-eq v0, v5, :cond_1

    .line 22
    .line 23
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    move-object p1, v2

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    iput-boolean v5, p0, Lo83;->X:Z

    .line 33
    .line 34
    const-string v0, "android.permission.RECORD_AUDIO"

    .line 35
    .line 36
    invoke-static {p1, v0, p0}, Liw3;->c(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lht2;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    if-ne p1, v4, :cond_1

    .line 41
    .line 42
    move-object p1, v4

    .line 43
    :cond_1
    :goto_0
    return-object p1

    .line 44
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    iget-boolean v0, p0, Lo83;->X:Z

    .line 48
    .line 49
    if-eqz v0, :cond_2

    .line 50
    .line 51
    if-eq v0, v5, :cond_3

    .line 52
    .line 53
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    move-object p1, v2

    .line 57
    goto :goto_1

    .line 58
    :cond_2
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VisionCamera;->getContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    iput-boolean v5, p0, Lo83;->X:Z

    .line 63
    .line 64
    const-string v0, "android.permission.CAMERA"

    .line 65
    .line 66
    invoke-static {p1, v0, p0}, Liw3;->c(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lht2;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    if-ne p1, v4, :cond_3

    .line 71
    .line 72
    move-object p1, v4

    .line 73
    :cond_3
    :goto_1
    return-object p1

    .line 74
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    iget-boolean v0, p0, Lo83;->X:Z

    .line 78
    .line 79
    if-eqz v0, :cond_4

    .line 80
    .line 81
    if-eq v0, v5, :cond_5

    .line 82
    .line 83
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    goto :goto_2

    .line 87
    :cond_4
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VisionCamera;->getCameraProviderFuture()Lom1;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    iput-boolean v5, p0, Lo83;->X:Z

    .line 92
    .line 93
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    if-ne p1, v4, :cond_5

    .line 98
    .line 99
    move-object v2, v4

    .line 100
    goto :goto_2

    .line 101
    :cond_5
    check-cast p1, Lu52;

    .line 102
    .line 103
    new-instance v2, Lcom/margelo/nitro/camera/c;

    .line 104
    .line 105
    invoke-direct {v2, p1}, Lcom/margelo/nitro/camera/c;-><init>(Lu52;)V

    .line 106
    .line 107
    .line 108
    :goto_2
    return-object v2

    .line 109
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    iget-boolean v0, p0, Lo83;->X:Z

    .line 113
    .line 114
    if-eqz v0, :cond_6

    .line 115
    .line 116
    if-eq v0, v5, :cond_7

    .line 117
    .line 118
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    goto :goto_3

    .line 122
    :cond_6
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VisionCamera;->getCameraProviderFuture()Lom1;

    .line 123
    .line 124
    .line 125
    move-result-object p1

    .line 126
    iput-boolean v5, p0, Lo83;->X:Z

    .line 127
    .line 128
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    if-ne p1, v4, :cond_7

    .line 133
    .line 134
    move-object v2, v4

    .line 135
    goto :goto_3

    .line 136
    :cond_7
    check-cast p1, Lu52;

    .line 137
    .line 138
    new-instance v2, Ll61;

    .line 139
    .line 140
    invoke-direct {v2, p1}, Ll61;-><init>(Lu52;)V

    .line 141
    .line 142
    .line 143
    :goto_3
    return-object v2

    .line 144
    nop

    .line 145
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
