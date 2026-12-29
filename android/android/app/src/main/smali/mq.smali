.class public final synthetic Lmq;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:J

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lmq;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-wide p1, p0, Lmq;->X:J

    .line 8
    .line 9
    iput-object p3, p0, Lmq;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p4, p0, Lmq;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lgw;Landroid/hardware/camera2/CameraCaptureSession;J)V
    .locals 1

    .line 14
    const/4 v0, 0x0

    iput-byte v0, p0, Lmq;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lmq;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lmq;->Z:Ljava/lang/Object;

    iput-wide p3, p0, Lmq;->X:J

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;JLjava/lang/Object;B)V
    .locals 0

    .line 15
    iput-byte p5, p0, Lmq;->W:B

    iput-object p1, p0, Lmq;->Y:Ljava/lang/Object;

    iput-wide p2, p0, Lmq;->X:J

    iput-object p4, p0, Lmq;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lmq;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lmq;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-wide v2, p0, Lmq;->X:J

    .line 6
    .line 7
    iget-object p0, p0, Lmq;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Ljava/lang/String;

    .line 13
    .line 14
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 15
    .line 16
    invoke-static {p0, v2, v3, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->d(Ljava/lang/String;JLcom/facebook/react/bridge/Promise;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_0
    check-cast p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 21
    .line 22
    check-cast v1, Landroid/text/SpannableStringBuilder;

    .line 23
    .line 24
    invoke-static {v2, v3, p0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->h(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :pswitch_1
    check-cast p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 29
    .line 30
    check-cast v1, Lsy0;

    .line 31
    .line 32
    invoke-static {p0, v2, v3, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->i(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;JLsy0;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_2
    check-cast p0, Lgw;

    .line 37
    .line 38
    check-cast v1, Landroid/hardware/camera2/CameraCaptureSession;

    .line 39
    .line 40
    iget-object p0, p0, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 41
    .line 42
    const/4 v0, -0x1

    .line 43
    invoke-virtual {p0, v1, v0, v2, v3}, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;->onCaptureSequenceCompleted(Landroid/hardware/camera2/CameraCaptureSession;IJ)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
