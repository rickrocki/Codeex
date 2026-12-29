.class public final synthetic Lwj1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:D

.field public final synthetic Y:Lcom/dsh/mobile/KeyboardDockModule;

.field public final synthetic Z:Lcom/facebook/react/bridge/ReadableMap;


# direct methods
.method public synthetic constructor <init>(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lwj1;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-wide p1, p0, Lwj1;->X:D

    .line 8
    .line 9
    iput-object p3, p0, Lwj1;->Y:Lcom/dsh/mobile/KeyboardDockModule;

    .line 10
    .line 11
    iput-object p4, p0, Lwj1;->Z:Lcom/facebook/react/bridge/ReadableMap;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/dsh/mobile/KeyboardDockModule;DLcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    .line 14
    const/4 v0, 0x0

    iput-byte v0, p0, Lwj1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lwj1;->Y:Lcom/dsh/mobile/KeyboardDockModule;

    iput-wide p2, p0, Lwj1;->X:D

    iput-object p4, p0, Lwj1;->Z:Lcom/facebook/react/bridge/ReadableMap;

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Lwj1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lwj1;->Z:Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    iget-object v2, p0, Lwj1;->Y:Lcom/dsh/mobile/KeyboardDockModule;

    .line 6
    .line 7
    iget-wide v3, p0, Lwj1;->X:D

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {v3, v4, v2, v1}, Lcom/dsh/mobile/KeyboardDockModule;->b(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {v3, v4, v2, v1}, Lcom/dsh/mobile/KeyboardDockModule;->e(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V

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
