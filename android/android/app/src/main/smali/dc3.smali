.class public final synthetic Ldc3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/worklets/networking/WorkletsWebSocket;

.field public final synthetic Y:[B


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BB)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ldc3;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ldc3;->X:Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 4
    .line 5
    iput-object p2, p0, Ldc3;->Y:[B

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ldc3;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ldc3;->Y:[B

    .line 4
    .line 5
    iget-object p0, p0, Ldc3;->X:Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->a(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    invoke-static {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->c(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
