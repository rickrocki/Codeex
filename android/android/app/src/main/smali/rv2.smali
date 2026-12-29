.class public final synthetic Lrv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic Y:J


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;JB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lrv2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lrv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 4
    .line 5
    iput-wide p2, p0, Lrv2;->Y:J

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
    iget-byte v0, p0, Lrv2;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Lrv2;->Y:J

    .line 4
    .line 5
    iget-object p0, p0, Lrv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->y(Lcom/dsh/mobile/TaskKeepAliveService;J)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->D(Lcom/dsh/mobile/TaskKeepAliveService;J)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
