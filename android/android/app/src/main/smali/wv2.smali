.class public final synthetic Lwv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lwv2;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lwv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    iput-object p2, p0, Lwv2;->Y:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p3, p0, Lwv2;->Z:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 1

    .line 14
    const/4 v0, 0x0

    iput-byte v0, p0, Lwv2;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lwv2;->Y:Ljava/lang/String;

    iput-object p2, p0, Lwv2;->Z:Ljava/lang/String;

    iput-object p3, p0, Lwv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lwv2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lwv2;->Z:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lwv2;->Y:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lwv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->i(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {p0, v2, v1}, Lcom/dsh/mobile/TaskKeepAliveService;->E(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
