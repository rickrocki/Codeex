.class public final synthetic Lfn0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Z

.field public final synthetic Y:Ljava/io/Serializable;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)V
    .locals 1

    .line 16
    const/4 v0, 0x0

    iput-byte v0, p0, Lfn0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lfn0;->Y:Ljava/io/Serializable;

    iput-object p2, p0, Lfn0;->Z:Ljava/lang/Object;

    iput-object p3, p0, Lfn0;->a0:Ljava/lang/Object;

    iput-boolean p4, p0, Lfn0;->X:Z

    return-void
.end method

.method public synthetic constructor <init>(Lpc2;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;ZLv81;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lfn0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lfn0;->Y:Ljava/io/Serializable;

    .line 8
    .line 9
    iput-object p2, p0, Lfn0;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    iput-boolean p3, p0, Lfn0;->X:Z

    .line 12
    .line 13
    iput-object p4, p0, Lfn0;->a0:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Lfn0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfn0;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-boolean v2, p0, Lfn0;->X:Z

    .line 6
    .line 7
    iget-object v3, p0, Lfn0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object p0, p0, Lfn0;->Y:Ljava/io/Serializable;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    check-cast p0, Lpc2;

    .line 15
    .line 16
    check-cast v3, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 17
    .line 18
    check-cast v1, Lv81;

    .line 19
    .line 20
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 21
    .line 22
    .line 23
    move-result-wide v4

    .line 24
    long-to-double v4, v4

    .line 25
    const-wide v6, 0x41cdcd6500000000L    # 1.0E9

    .line 26
    .line 27
    .line 28
    .line 29
    .line 30
    div-double/2addr v4, v6

    .line 31
    invoke-static {v4, v5}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    iput-object v0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 36
    .line 37
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnWillBeginCapture()Lcom/margelo/nitro/camera/Func_void;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    if-eqz p0, :cond_0

    .line 42
    .line 43
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 44
    .line 45
    .line 46
    :cond_0
    if-eqz v2, :cond_1

    .line 47
    .line 48
    iget-object p0, v1, Lv81;->a0:Landroid/media/MediaActionSound;

    .line 49
    .line 50
    const/4 v0, 0x0

    .line 51
    invoke-virtual {p0, v0}, Landroid/media/MediaActionSound;->play(I)V

    .line 52
    .line 53
    .line 54
    :cond_1
    invoke-virtual {v3}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnWillCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    if-eqz p0, :cond_2

    .line 59
    .line 60
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 61
    .line 62
    .line 63
    :cond_2
    sget-object p0, Ln13;->a:Ln13;

    .line 64
    .line 65
    return-object p0

    .line 66
    :pswitch_0
    check-cast p0, Ljava/lang/Integer;

    .line 67
    .line 68
    check-cast v3, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 69
    .line 70
    check-cast v1, Landroid/text/Editable;

    .line 71
    .line 72
    invoke-static {p0, v3, v1, v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->j(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)Z

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
