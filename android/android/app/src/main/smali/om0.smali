.class public final synthetic Lom0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Z

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;ZLv81;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lom0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lom0;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    iput-boolean p2, p0, Lom0;->X:Z

    .line 10
    .line 11
    iput-object p3, p0, Lom0;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)V
    .locals 1

    .line 14
    const/4 v0, 0x0

    iput-byte v0, p0, Lom0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lom0;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lom0;->Z:Ljava/lang/Object;

    iput-boolean p3, p0, Lom0;->X:Z

    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lom0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lom0;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-boolean v2, p0, Lom0;->X:Z

    .line 6
    .line 7
    iget-object p0, p0, Lom0;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 13
    .line 14
    check-cast v1, Lv81;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnWillBeginCapture()Lcom/margelo/nitro/camera/Func_void;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-interface {v0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 23
    .line 24
    .line 25
    :cond_0
    if-eqz v2, :cond_1

    .line 26
    .line 27
    iget-object v0, v1, Lv81;->a0:Landroid/media/MediaActionSound;

    .line 28
    .line 29
    const/4 v1, 0x0

    .line 30
    invoke-virtual {v0, v1}, Landroid/media/MediaActionSound;->play(I)V

    .line 31
    .line 32
    .line 33
    :cond_1
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnWillCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    if-eqz p0, :cond_2

    .line 38
    .line 39
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 40
    .line 41
    .line 42
    :cond_2
    sget-object p0, Ln13;->a:Ln13;

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_0
    check-cast p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 46
    .line 47
    check-cast v1, Ljava/util/List;

    .line 48
    .line 49
    invoke-static {p0, v1, v2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->d(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)Ln13;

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
        :pswitch_0
    .end packed-switch
.end method
