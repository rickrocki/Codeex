.class public final synthetic Lxv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lxv2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lxv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 4
    .line 5
    iput-object p2, p0, Lxv2;->Y:Ljava/lang/String;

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
    iget-byte v0, p0, Lxv2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lxv2;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lxv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->k(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->l(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V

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
