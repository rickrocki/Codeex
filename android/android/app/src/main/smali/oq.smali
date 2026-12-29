.class public final synthetic Loq;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lgw;

.field public final synthetic Y:Landroid/hardware/camera2/CameraCaptureSession;

.field public final synthetic Z:Landroid/hardware/camera2/CaptureRequest;

.field public final synthetic a0:J

.field public final synthetic b0:J


# direct methods
.method public synthetic constructor <init>(Lgw;Landroid/hardware/camera2/CameraCaptureSession;Landroid/hardware/camera2/CaptureRequest;JJB)V
    .locals 0

    .line 1
    iput-byte p8, p0, Loq;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Loq;->X:Lgw;

    .line 4
    .line 5
    iput-object p2, p0, Loq;->Y:Landroid/hardware/camera2/CameraCaptureSession;

    .line 6
    .line 7
    iput-object p3, p0, Loq;->Z:Landroid/hardware/camera2/CaptureRequest;

    .line 8
    .line 9
    iput-wide p4, p0, Loq;->a0:J

    .line 10
    .line 11
    iput-wide p6, p0, Loq;->b0:J

    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Loq;->W:B

    .line 4
    .line 5
    iget-object v2, v0, Loq;->X:Lgw;

    .line 6
    .line 7
    packed-switch v1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-wide v8, v0, Loq;->b0:J

    .line 11
    .line 12
    iget-object v3, v2, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 13
    .line 14
    iget-object v4, v0, Loq;->Y:Landroid/hardware/camera2/CameraCaptureSession;

    .line 15
    .line 16
    iget-object v5, v0, Loq;->Z:Landroid/hardware/camera2/CaptureRequest;

    .line 17
    .line 18
    iget-wide v6, v0, Loq;->a0:J

    .line 19
    .line 20
    invoke-virtual/range {v3 .. v9}, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;->onCaptureStarted(Landroid/hardware/camera2/CameraCaptureSession;Landroid/hardware/camera2/CaptureRequest;JJ)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_0
    iget-wide v3, v0, Loq;->b0:J

    .line 25
    .line 26
    iget-object v10, v2, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 27
    .line 28
    iget-object v11, v0, Loq;->Y:Landroid/hardware/camera2/CameraCaptureSession;

    .line 29
    .line 30
    iget-object v12, v0, Loq;->Z:Landroid/hardware/camera2/CaptureRequest;

    .line 31
    .line 32
    iget-wide v13, v0, Loq;->a0:J

    .line 33
    .line 34
    move-wide v15, v3

    .line 35
    invoke-static/range {v10 .. v16}, Lg6;->g(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;Landroid/hardware/camera2/CameraCaptureSession;Landroid/hardware/camera2/CaptureRequest;JJ)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
