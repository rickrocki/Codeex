.class public final Lcom/dsh/mobile/DSHTelegramLoginModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private pending:Lcom/facebook/react/bridge/Promise;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    const-string p1, "openid"

    .line 10
    .line 11
    const-string v0, "profile"

    .line 12
    .line 13
    filled-new-array {p1, v0}, [Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-static {p1}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    const-string v0, "9008167828"

    .line 22
    .line 23
    const-string v1, "dshmobile://telegram-login"

    .line 24
    .line 25
    invoke-static {v0, v1, p1}, Lorg/telegram/login/TelegramLogin;->init(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 26
    .line 27
    .line 28
    sget-object p1, Lcom/dsh/mobile/TelegramLoginBridge;->INSTANCE:Lcom/dsh/mobile/TelegramLoginBridge;

    .line 29
    .line 30
    new-instance v0, Lj;

    .line 31
    .line 32
    const/16 v1, 0x9

    .line 33
    .line 34
    invoke-direct {v0, p0, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1, v0}, Lcom/dsh/mobile/TelegramLoginBridge;->attach(Lkotlin/jvm/functions/Function1;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/dsh/mobile/DSHTelegramLoginModule;Landroid/net/Uri;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->handleRedirect(Landroid/net/Uri;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public static synthetic a(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginError;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->handleRedirect$lambda$1(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginError;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginData;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->handleRedirect$lambda$0(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginData;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/dsh/mobile/DSHTelegramLoginModule;Landroid/net/Uri;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->_init_$lambda$0(Lcom/dsh/mobile/DSHTelegramLoginModule;Landroid/net/Uri;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final handleRedirect(Landroid/net/Uri;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    const/4 v2, 0x0

    .line 8
    iput-object v2, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 9
    .line 10
    new-instance p0, Lv80;

    .line 11
    .line 12
    invoke-direct {p0, v0, v1}, Lv80;-><init>(Lcom/facebook/react/bridge/Promise;B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lv80;

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    invoke-direct {v1, v0, v2}, Lv80;-><init>(Lcom/facebook/react/bridge/Promise;B)V

    .line 19
    .line 20
    .line 21
    invoke-static {p1, p0, v1}, Lorg/telegram/login/TelegramLogin;->handleLoginResponse(Landroid/net/Uri;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 22
    .line 23
    .line 24
    return v2
.end method

.method private static final handleRedirect$lambda$0(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginData;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    const-string v1, "idToken"

    .line 9
    .line 10
    invoke-virtual {p1}, Lorg/telegram/login/LoginData;->getIdToken()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method

.method private static final handleRedirect$lambda$1(Lcom/facebook/react/bridge/Promise;Lorg/telegram/login/LoginError;)Ln13;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "E_TG_LOGIN"

    .line 5
    .line 6
    invoke-virtual {p1}, Lorg/telegram/login/LoginError;->getMessage()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    sget-object p0, Ln13;->a:Ln13;

    .line 14
    .line 15
    return-object p0
.end method


# virtual methods
.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHTelegramLogin"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 2

    .line 1
    sget-object v0, Lcom/dsh/mobile/TelegramLoginBridge;->INSTANCE:Lcom/dsh/mobile/TelegramLoginBridge;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/TelegramLoginBridge;->attach(Lkotlin/jvm/functions/Function1;)V

    .line 5
    .line 6
    .line 7
    iput-object v1, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final signIn(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    const-string p0, "E_TG_NO_ACTIVITY"

    .line 13
    .line 14
    const-string v0, "\u6ca1\u6709\u524d\u53f0\u754c\u9762\uff0c\u7a0d\u540e\u518d\u8bd5"

    .line 15
    .line 16
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 21
    .line 22
    if-eqz v1, :cond_1

    .line 23
    .line 24
    const-string p0, "E_TG_BUSY"

    .line 25
    .line 26
    const-string v0, "\u4e0a\u4e00\u6b21\u767b\u5f55\u8fd8\u6ca1\u7ed3\u675f"

    .line 27
    .line 28
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_1
    iput-object p1, p0, Lcom/dsh/mobile/DSHTelegramLoginModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 33
    .line 34
    invoke-static {v0}, Lorg/telegram/login/TelegramLogin;->startLogin(Landroid/content/Context;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method
