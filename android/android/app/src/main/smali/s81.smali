.class public final synthetic Ls81;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ls81;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ls81;->X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ls81;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object p0, p0, Ls81;->X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 6
    .line 7
    check-cast p1, Landroid/graphics/Bitmap;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnPreviewImageAvailable()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    new-instance v0, Lcom/margelo/nitro/image/HybridImage;

    .line 19
    .line 20
    invoke-direct {v0, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 21
    .line 22
    .line 23
    invoke-interface {p0, v0}, Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;->invoke(Lcom/margelo/nitro/image/HybridImageSpec;)V

    .line 24
    .line 25
    .line 26
    :cond_0
    return-object v1

    .line 27
    :pswitch_0
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnPreviewImageAvailable()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-eqz p0, :cond_1

    .line 32
    .line 33
    new-instance v0, Lcom/margelo/nitro/image/HybridImage;

    .line 34
    .line 35
    invoke-direct {v0, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 36
    .line 37
    .line 38
    invoke-interface {p0, v0}, Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;->invoke(Lcom/margelo/nitro/image/HybridImageSpec;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    return-object v1

    .line 42
    nop

    .line 43
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
