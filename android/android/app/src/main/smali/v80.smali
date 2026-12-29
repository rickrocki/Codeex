.class public final synthetic Lv80;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/Promise;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lv80;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lv80;->X:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lv80;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lv80;->X:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Ljava/lang/Boolean;

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-static {p0, p1}, Lcom/dsh/mobile/KeepAliveModule;->b(Lcom/facebook/react/bridge/Promise;Z)Ln13;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0

    .line 19
    :pswitch_0
    check-cast p1, Lorg/telegram/login/LoginError;

    .line 20
    .line 21
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->a(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginError;)Ln13;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :pswitch_1
    check-cast p1, Lorg/telegram/login/LoginData;

    .line 27
    .line 28
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->b(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginData;)Ln13;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
