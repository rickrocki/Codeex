.class public final Lb91;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lc91;

.field public final synthetic Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;


# direct methods
.method public synthetic constructor <init>(Lc91;Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lb91;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lb91;->X:Lc91;

    .line 4
    .line 5
    iput-object p2, p0, Lb91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lb91;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lb91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 4
    .line 5
    iget-object p0, p0, Lb91;->X:Lc91;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p1, Lb91;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    invoke-direct {p1, p0, v0, p2, v1}, Lb91;-><init>(Lc91;Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p1

    .line 17
    :pswitch_0
    new-instance p1, Lb91;

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    invoke-direct {p1, p0, v0, p2, v1}, Lb91;-><init>(Lc91;Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;Lq60;B)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lb91;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lb91;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lb91;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lb91;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-object v1

    .line 22
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lb91;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Lb91;

    .line 27
    .line 28
    invoke-virtual {p0, v1}, Lb91;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    return-object v1

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lb91;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lb91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 6
    .line 7
    iget-object p0, p0, Lb91;->X:Lc91;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, v2}, Lc91;->l(Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;)V

    .line 16
    .line 17
    .line 18
    return-object v1

    .line 19
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    instance-of p1, v2, Lz81;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    if-eqz p1, :cond_0

    .line 26
    .line 27
    check-cast v2, Lz81;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    move-object v2, v0

    .line 31
    :goto_0
    if-eqz v2, :cond_1

    .line 32
    .line 33
    iget-object p0, p0, Lc91;->W:Lh52;

    .line 34
    .line 35
    invoke-virtual {p0}, Lh52;->getSurfaceProvider()Lr42;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    iget-object p1, v2, Lz81;->Y:Lr42;

    .line 43
    .line 44
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-eqz p0, :cond_2

    .line 49
    .line 50
    iput-object v0, v2, Lz81;->Y:Lr42;

    .line 51
    .line 52
    iget-object p0, v2, Lz81;->X:Ls42;

    .line 53
    .line 54
    if-eqz p0, :cond_2

    .line 55
    .line 56
    invoke-virtual {p0, v0}, Ls42;->K(Lr42;)V

    .line 57
    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_1
    const-string p0, "PreviewOutput is not of type `NativePreviewOutput`!"

    .line 61
    .line 62
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    move-object v1, v0

    .line 66
    :cond_2
    :goto_1
    return-object v1

    .line 67
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
