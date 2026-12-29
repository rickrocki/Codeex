.class public final Lmv;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lmv;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lmv;->X:Ljava/lang/Object;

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
    iget-byte v0, p0, Lmv;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lmv;

    .line 9
    .line 10
    check-cast p0, Lc91;

    .line 11
    .line 12
    const/4 v1, 0x4

    .line 13
    invoke-direct {v0, p0, p1, v1}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :pswitch_0
    new-instance v0, Lmv;

    .line 18
    .line 19
    check-cast p0, Lq61;

    .line 20
    .line 21
    const/4 v1, 0x3

    .line 22
    invoke-direct {v0, p0, p1, v1}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 23
    .line 24
    .line 25
    return-object v0

    .line 26
    :pswitch_1
    new-instance v0, Lmv;

    .line 27
    .line 28
    check-cast p0, Ll61;

    .line 29
    .line 30
    const/4 v1, 0x2

    .line 31
    invoke-direct {v0, p0, p1, v1}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 32
    .line 33
    .line 34
    return-object v0

    .line 35
    :pswitch_2
    new-instance v0, Lmv;

    .line 36
    .line 37
    check-cast p0, Lhz;

    .line 38
    .line 39
    const/4 v1, 0x1

    .line 40
    invoke-direct {v0, p0, p1, v1}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 41
    .line 42
    .line 43
    return-object v0

    .line 44
    :pswitch_3
    new-instance v0, Lmv;

    .line 45
    .line 46
    check-cast p0, Lpc2;

    .line 47
    .line 48
    const/4 v1, 0x0

    .line 49
    invoke-direct {v0, p0, p1, v1}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 50
    .line 51
    .line 52
    return-object v0

    .line 53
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
    iget-byte v0, p0, Lmv;->W:B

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
    invoke-virtual {p0, p1}, Lmv;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lmv;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lmv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lmv;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lmv;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lmv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lmv;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lmv;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lmv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    return-object v1

    .line 42
    :pswitch_2
    invoke-virtual {p0, p1}, Lmv;->create(Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Lmv;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Lmv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    return-object v1

    .line 52
    :pswitch_3
    invoke-virtual {p0, p1}, Lmv;->create(Lq60;)Lq60;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    check-cast p0, Lmv;

    .line 57
    .line 58
    invoke-virtual {p0, v1}, Lmv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0

    .line 63
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lmv;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lc91;

    .line 14
    .line 15
    iget-object p0, p0, Lc91;->W:Lh52;

    .line 16
    .line 17
    invoke-virtual {p0}, Lh52;->getBitmap()Landroid/graphics/Bitmap;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    new-instance v2, Lcom/margelo/nitro/image/HybridImage;

    .line 24
    .line 25
    invoke-direct {v2, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    const-string p0, "Cannot take snapshot - PreviewView isn\'t ready yet!"

    .line 30
    .line 31
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    :goto_0
    return-object v2

    .line 35
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast p0, Lq61;

    .line 41
    .line 42
    invoke-virtual {p0}, Lq61;->toFrame()Lcom/margelo/nitro/camera/HybridFrameSpec;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0

    .line 47
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Ll61;

    .line 53
    .line 54
    iget-object p1, p0, Ll61;->X:Lh80;

    .line 55
    .line 56
    iput-boolean v1, p1, Lh80;->Z:Z

    .line 57
    .line 58
    iget-object v0, p1, Lh80;->W:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 59
    .line 60
    invoke-virtual {v0, p1}, Lcom/facebook/react/bridge/ReactContext;->removeLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 61
    .line 62
    .line 63
    sget-object v0, Lxk1;->W:Lxk1;

    .line 64
    .line 65
    invoke-virtual {p1, v0}, Lh80;->a(Lxk1;)V

    .line 66
    .line 67
    .line 68
    iget-object p1, p0, Ll61;->Z:Lw2;

    .line 69
    .line 70
    if-eqz p1, :cond_1

    .line 71
    .line 72
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 73
    .line 74
    .line 75
    :cond_1
    iget-object p0, p0, Ll61;->W:Lu52;

    .line 76
    .line 77
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 78
    .line 79
    invoke-virtual {p0}, Lcl1;->o()V

    .line 80
    .line 81
    .line 82
    sget-object p0, Ln13;->a:Ln13;

    .line 83
    .line 84
    return-object p0

    .line 85
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast p0, Lhz;

    .line 91
    .line 92
    iget-object p0, p0, Lhz;->x:Ljava/util/concurrent/CountDownLatch;

    .line 93
    .line 94
    invoke-virtual {p0}, Ljava/util/concurrent/CountDownLatch;->await()V

    .line 95
    .line 96
    .line 97
    sget-object p0, Ln13;->a:Ln13;

    .line 98
    .line 99
    return-object p0

    .line 100
    :pswitch_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    iget-object p0, p0, Lmv;->X:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast p0, Lpc2;

    .line 106
    .line 107
    iput-object v2, p0, Lpc2;->W:Ljava/lang/Object;

    .line 108
    .line 109
    new-instance p0, Lxz1;

    .line 110
    .line 111
    new-instance p1, Lbs;

    .line 112
    .line 113
    const/16 v0, 0xd

    .line 114
    .line 115
    invoke-direct {p1, v0}, Lbs;-><init>(I)V

    .line 116
    .line 117
    .line 118
    invoke-direct {p0, v2, p1, v1}, Lxz1;-><init>(Lb5;Lbs;I)V

    .line 119
    .line 120
    .line 121
    return-object p0

    .line 122
    nop

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
