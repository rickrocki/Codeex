.class public final synthetic Lfy0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/bridge/Promise;

.field public final synthetic Y:D

.field public final synthetic Z:Lcom/facebook/react/bridge/ReactContextBaseJavaModule;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/RecentPhotoModule;D)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lfy0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lfy0;->X:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    iput-object p2, p0, Lfy0;->Z:Lcom/facebook/react/bridge/ReactContextBaseJavaModule;

    .line 10
    .line 11
    iput-wide p3, p0, Lfy0;->Y:D

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;DLcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 14
    iput-byte p5, p0, Lfy0;->W:B

    iput-object p1, p0, Lfy0;->Z:Lcom/facebook/react/bridge/ReactContextBaseJavaModule;

    iput-wide p2, p0, Lfy0;->Y:D

    iput-object p4, p0, Lfy0;->X:Lcom/facebook/react/bridge/Promise;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lfy0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfy0;->X:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-wide v2, p0, Lfy0;->Y:D

    .line 6
    .line 7
    iget-object p0, p0, Lfy0;->Z:Lcom/facebook/react/bridge/ReactContextBaseJavaModule;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/dsh/mobile/ThemeRevealModule;

    .line 13
    .line 14
    invoke-static {p0, v2, v3, v1}, Lcom/dsh/mobile/ThemeRevealModule;->b(Lcom/dsh/mobile/ThemeRevealModule;DLcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/RecentPhotoModule;

    .line 19
    .line 20
    invoke-static {v1, p0, v2, v3}, Lcom/dsh/mobile/RecentPhotoModule;->a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/RecentPhotoModule;D)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_1
    check-cast p0, Lcom/dsh/mobile/FrameTraceModule;

    .line 25
    .line 26
    invoke-static {p0, v2, v3, v1}, Lcom/dsh/mobile/FrameTraceModule;->d(Lcom/dsh/mobile/FrameTraceModule;DLcom/facebook/react/bridge/Promise;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    nop

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
