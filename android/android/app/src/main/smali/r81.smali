.class public final synthetic Lr81;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

.field public final synthetic Y:Lmc2;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lmc2;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lr81;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lr81;->X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 4
    .line 5
    iput-object p2, p0, Lr81;->Y:Lmc2;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lr81;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/16 v3, 0x64

    .line 7
    .line 8
    iget-object v4, p0, Lr81;->Y:Lmc2;

    .line 9
    .line 10
    iget-object p0, p0, Lr81;->X:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 11
    .line 12
    check-cast p1, Ljava/lang/Integer;

    .line 13
    .line 14
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    packed-switch v0, :pswitch_data_0

    .line 19
    .line 20
    .line 21
    if-ne p1, v3, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnDidCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 30
    .line 31
    .line 32
    :cond_0
    iput-boolean v2, v4, Lmc2;->W:Z

    .line 33
    .line 34
    :cond_1
    return-object v1

    .line 35
    :pswitch_0
    if-ne p1, v3, :cond_3

    .line 36
    .line 37
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnDidCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    if-eqz p0, :cond_2

    .line 42
    .line 43
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 44
    .line 45
    .line 46
    :cond_2
    iput-boolean v2, v4, Lmc2;->W:Z

    .line 47
    .line 48
    :cond_3
    return-object v1

    .line 49
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
