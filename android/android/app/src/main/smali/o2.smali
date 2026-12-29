.class public final synthetic Lo2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:D

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;DB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lo2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lo2;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput-wide p2, p0, Lo2;->X:D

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
    .locals 3

    .line 1
    iget-byte v0, p0, Lo2;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Lo2;->X:D

    .line 4
    .line 5
    iget-object p0, p0, Lo2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/dsh/mobile/KeyboardDockModule;

    .line 11
    .line 12
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->j(Lcom/dsh/mobile/KeyboardDockModule;D)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/FrameTraceModule;

    .line 17
    .line 18
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/FrameTraceModule;->c(Lcom/dsh/mobile/FrameTraceModule;D)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_1
    check-cast p0, Ltl0;

    .line 23
    .line 24
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ldc2;

    .line 27
    .line 28
    iput-wide v1, p0, Ldc2;->j0:D

    .line 29
    .line 30
    return-void

    .line 31
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/ActionTraceMainSampler;

    .line 32
    .line 33
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/ActionTraceMainSampler;->a(Lcom/dsh/mobile/ActionTraceMainSampler;D)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
