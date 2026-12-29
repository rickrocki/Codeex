.class public final synthetic Lcom/dsh/mobile/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lcom/dsh/mobile/a;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lcom/dsh/mobile/a;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lcom/dsh/mobile/a;->Y:Ljava/lang/Object;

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
    iget-byte v0, p0, Lcom/dsh/mobile/a;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/a;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/a;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 11
    .line 12
    check-cast v1, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 13
    .line 14
    invoke-static {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->e(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Landroid/content/Context;

    .line 19
    .line 20
    check-cast v1, Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;

    .line 21
    .line 22
    invoke-static {p0, v1}, Lcom/dsh/mobile/ShareReceiverModule$Companion;->b(Landroid/content/Context;Lcom/dsh/mobile/ShareReceiverModule$Companion$Shared;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :pswitch_1
    check-cast p0, Lcom/dsh/mobile/NetSchedulerModule;

    .line 27
    .line 28
    check-cast v1, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 29
    .line 30
    invoke-static {p0, v1}, Lcom/dsh/mobile/NetSchedulerModule;->e(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;

    .line 35
    .line 36
    check-cast v1, Ljava/net/Socket;

    .line 37
    .line 38
    invoke-static {p0, v1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->d(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ljava/net/Socket;)V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :pswitch_3
    check-cast p0, Lcom/dsh/mobile/DownloaderModule;

    .line 43
    .line 44
    check-cast v1, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 45
    .line 46
    invoke-static {p0, v1}, Lcom/dsh/mobile/DownloaderModule;->e(Lcom/dsh/mobile/DownloaderModule;Lcom/dsh/mobile/DownloaderModule$Job;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :pswitch_4
    check-cast p0, Lcom/dsh/mobile/CadenceModule;

    .line 51
    .line 52
    check-cast v1, Lcom/dsh/mobile/CadenceModule$Job;

    .line 53
    .line 54
    invoke-static {p0, v1}, Lcom/dsh/mobile/CadenceModule;->d(Lcom/dsh/mobile/CadenceModule;Lcom/dsh/mobile/CadenceModule$Job;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :pswitch_5
    check-cast p0, Lcom/dsh/mobile/Bridge;

    .line 59
    .line 60
    check-cast v1, Ljava/net/ServerSocket;

    .line 61
    .line 62
    invoke-static {p0, v1}, Lcom/dsh/mobile/Bridge;->d(Lcom/dsh/mobile/Bridge;Ljava/net/ServerSocket;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :pswitch_6
    check-cast p0, Lcom/dsh/mobile/Bridge;

    .line 67
    .line 68
    check-cast v1, Ljava/net/Socket;

    .line 69
    .line 70
    invoke-static {p0, v1}, Lcom/dsh/mobile/Bridge;->e(Lcom/dsh/mobile/Bridge;Ljava/net/Socket;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    nop

    .line 75
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
