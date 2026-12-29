.class public final synthetic Lfh0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lcom/facebook/react/bridge/ReadableArray;

.field public final synthetic Z:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lfh0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lfh0;->X:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p2, p0, Lfh0;->Z:Lcom/facebook/react/bridge/Promise;

    .line 10
    .line 11
    iput-object p3, p0, Lfh0;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 14
    const/4 v0, 0x1

    iput-byte v0, p0, Lfh0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lfh0;->X:Ljava/lang/String;

    iput-object p2, p0, Lfh0;->Y:Lcom/facebook/react/bridge/ReadableArray;

    iput-object p3, p0, Lfh0;->Z:Lcom/facebook/react/bridge/Promise;

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lfh0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfh0;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v2, p0, Lfh0;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 6
    .line 7
    iget-object p0, p0, Lfh0;->X:Ljava/lang/String;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {v2, p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->l(Lcom/facebook/react/bridge/ReadableArray;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {v2, p0, v1}, Lcom/dsh/mobile/DownloaderModule;->g(Lcom/facebook/react/bridge/ReadableArray;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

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
