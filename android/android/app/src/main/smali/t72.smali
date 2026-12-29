.class public final synthetic Lt72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lt72;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lt72;->Y:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iput-object p2, p0, Lt72;->X:Ljava/lang/String;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 11
    iput-byte p3, p0, Lt72;->W:B

    iput-object p1, p0, Lt72;->X:Ljava/lang/String;

    iput-object p2, p0, Lt72;->Y:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lt72;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lt72;->X:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lt72;->Y:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/dsh/mobile/SettledLogStore;->b(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->e(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_1
    invoke-static {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->q(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_2
    invoke-static {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->r(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :pswitch_3
    invoke-static {p0, v1}, Lcom/dsh/mobile/QrEncodeModule;->b(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    nop

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
