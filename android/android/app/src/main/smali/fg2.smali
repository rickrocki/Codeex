.class public final synthetic Lfg2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lhg2;

.field public final synthetic Y:Landroid/os/HandlerThread;


# direct methods
.method public synthetic constructor <init>(Lhg2;Landroid/os/HandlerThread;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lfg2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lfg2;->X:Lhg2;

    .line 4
    .line 5
    iput-object p2, p0, Lfg2;->Y:Landroid/os/HandlerThread;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lfg2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfg2;->Y:Landroid/os/HandlerThread;

    .line 4
    .line 5
    iget-object p0, p0, Lfg2;->X:Lhg2;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/OrientationEventListener;->disable()V

    .line 13
    .line 14
    .line 15
    :cond_0
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-virtual {v1}, Landroid/os/HandlerThread;->quitSafely()Z

    .line 18
    .line 19
    .line 20
    :cond_1
    return-void

    .line 21
    :pswitch_0
    if-eqz p0, :cond_2

    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/view/OrientationEventListener;->disable()V

    .line 24
    .line 25
    .line 26
    :cond_2
    if-eqz v1, :cond_3

    .line 27
    .line 28
    invoke-virtual {v1}, Landroid/os/HandlerThread;->quitSafely()Z

    .line 29
    .line 30
    .line 31
    :cond_3
    return-void

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
