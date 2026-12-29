.class public final synthetic Lz80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/bridge/ReactApplicationContext;

.field public final synthetic Y:Lcom/facebook/react/bridge/WritableMap;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lz80;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lz80;->X:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    iput-object p2, p0, Lz80;->Y:Lcom/facebook/react/bridge/WritableMap;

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
    iget-byte v0, p0, Lz80;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lz80;->Y:Lcom/facebook/react/bridge/WritableMap;

    .line 4
    .line 5
    iget-object p0, p0, Lz80;->X:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/dsh/mobile/SystemBackModule;->b(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1}, Lcom/dsh/mobile/DSHVoiceNoteModule;->b(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V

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
