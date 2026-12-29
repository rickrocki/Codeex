.class public final synthetic Lgh0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/bridge/Promise;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lgh0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lgh0;->X:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    iput-object p2, p0, Lgh0;->Y:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p3, p0, Lgh0;->Z:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 14
    iput-byte p4, p0, Lgh0;->W:B

    iput-object p1, p0, Lgh0;->Y:Ljava/lang/String;

    iput-object p2, p0, Lgh0;->Z:Ljava/lang/String;

    iput-object p3, p0, Lgh0;->X:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lgh0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lgh0;->X:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v2, p0, Lgh0;->Z:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lgh0;->Y:Ljava/lang/String;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {v1, p0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->m(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {v1, p0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->f(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_1
    invoke-static {v1, p0, v2}, Lcom/dsh/mobile/MqttBridgeModule;->b(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_2
    invoke-static {v1, p0, v2}, Lcom/dsh/mobile/DownloaderModule;->a(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
