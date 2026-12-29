.class public final Lcom/facebook/react/modules/fresco/FrescoModule$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/modules/fresco/FrescoModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/modules/fresco/FrescoModule$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getDefaultConfig(Lcom/facebook/react/modules/fresco/FrescoModule$Companion;Lcom/facebook/react/bridge/ReactContext;)Lvc1;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/modules/fresco/FrescoModule$Companion;->getDefaultConfig(Lcom/facebook/react/bridge/ReactContext;)Lvc1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final getDefaultConfig(Lcom/facebook/react/bridge/ReactContext;)Lvc1;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/facebook/react/modules/fresco/FrescoModule$Companion;->getDefaultConfigBuilder(Lcom/facebook/react/bridge/ReactContext;)Luc1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    new-instance p1, Lvc1;

    .line 9
    .line 10
    invoke-direct {p1, p0}, Lvc1;-><init>(Luc1;)V

    .line 11
    .line 12
    .line 13
    return-object p1
.end method


# virtual methods
.method public final getDefaultConfigBuilder(Lcom/facebook/react/bridge/ReactContext;)Luc1;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/util/HashSet;

    .line 5
    .line 6
    invoke-direct {p0}, Ljava/util/HashSet;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v0, Lcom/facebook/react/modules/fresco/SystraceRequestListener;

    .line 10
    .line 11
    invoke-direct {v0}, Lcom/facebook/react/modules/fresco/SystraceRequestListener;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, v0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClient()Loy1;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    iget-object v1, v0, Loy1;->f0:Lz60;

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    check-cast v1, Lcom/facebook/react/modules/network/CookieJarContainer;

    .line 27
    .line 28
    new-instance v2, Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 29
    .line 30
    invoke-direct {v2}, Lcom/facebook/react/modules/network/ForwardingCookieHandler;-><init>()V

    .line 31
    .line 32
    .line 33
    new-instance v3, Leo2;

    .line 34
    .line 35
    invoke-direct {v3, v2}, Leo2;-><init>(Ljava/net/CookieHandler;)V

    .line 36
    .line 37
    .line 38
    invoke-interface {v1, v3}, Lcom/facebook/react/modules/network/CookieJarContainer;->setCookieJar(Lz60;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    new-instance v1, Luc1;

    .line 49
    .line 50
    invoke-direct {v1, p1}, Luc1;-><init>(Landroid/content/Context;)V

    .line 51
    .line 52
    .line 53
    new-instance p1, Lry1;

    .line 54
    .line 55
    invoke-direct {p1, v0}, Lry1;-><init>(Loy1;)V

    .line 56
    .line 57
    .line 58
    iput-object p1, v1, Luc1;->b:Lry1;

    .line 59
    .line 60
    new-instance p1, Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher;

    .line 61
    .line 62
    invoke-direct {p1, v0}, Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher;-><init>(Loy1;)V

    .line 63
    .line 64
    .line 65
    iput-object p1, v1, Luc1;->b:Lry1;

    .line 66
    .line 67
    iput-object p0, v1, Luc1;->c:Ljava/util/HashSet;

    .line 68
    .line 69
    iget-object p0, v1, Luc1;->d:Lsf0;

    .line 70
    .line 71
    const/4 p1, 0x1

    .line 72
    iput-boolean p1, p0, Lsf0;->a:Z

    .line 73
    .line 74
    return-object v1
.end method

.method public final hasBeenInitialized()Z
    .locals 0

    .line 1
    invoke-static {}, Lcom/facebook/react/modules/fresco/FrescoModule;->access$getHasBeenInitialized$cp()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method
