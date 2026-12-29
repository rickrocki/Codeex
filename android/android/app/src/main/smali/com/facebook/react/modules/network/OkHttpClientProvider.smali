.class public final Lcom/facebook/react/modules/network/OkHttpClientProvider;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/modules/network/OkHttpClientProvider;

.field private static client:Loy1;

.field private static factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/modules/network/OkHttpClientProvider;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->INSTANCE:Lcom/facebook/react/modules/network/OkHttpClientProvider;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final createClient()Loy1;
    .locals 2

    .line 28
    sget-object v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;

    if-eqz v0, :cond_0

    invoke-interface {v0}, Lcom/facebook/react/modules/network/OkHttpClientFactory;->createNewNetworkModuleClient()Loy1;

    move-result-object v0

    if-eqz v0, :cond_0

    return-object v0

    :cond_0
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClientBuilder()Lny1;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    new-instance v1, Loy1;

    invoke-direct {v1, v0}, Loy1;-><init>(Lny1;)V

    return-object v1
.end method

.method public static final createClient(Landroid/content/Context;)Loy1;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {v0}, Lcom/facebook/react/modules/network/OkHttpClientFactory;->createNewNetworkModuleClient()Loy1;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    return-object v0

    .line 15
    :cond_0
    invoke-static {p0}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClientBuilder(Landroid/content/Context;)Lny1;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    new-instance v0, Loy1;

    .line 23
    .line 24
    invoke-direct {v0, p0}, Loy1;-><init>(Lny1;)V

    .line 25
    .line 26
    .line 27
    return-object v0
.end method

.method public static final createClientBuilder()Lny1;
    .locals 4

    .line 32
    new-instance v0, Lny1;

    invoke-direct {v0}, Lny1;-><init>()V

    const-wide/16 v1, 0x0

    .line 33
    sget-object v3, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    invoke-virtual {v0, v1, v2, v3}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 34
    invoke-virtual {v0, v1, v2, v3}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 35
    invoke-virtual {v0, v1, v2, v3}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 36
    new-instance v1, Lcom/facebook/react/modules/network/ReactCookieJarContainer;

    invoke-direct {v1}, Lcom/facebook/react/modules/network/ReactCookieJarContainer;-><init>()V

    .line 37
    iput-object v1, v0, Lny1;->j:Lz60;

    return-object v0
.end method

.method public static final createClientBuilder(Landroid/content/Context;)Lny1;
    .locals 1

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/high16 v0, 0xa00000

    .line 31
    invoke-static {p0, v0}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClientBuilder(Landroid/content/Context;I)Lny1;

    move-result-object p0

    return-object p0
.end method

.method public static final createClientBuilder(Landroid/content/Context;I)Lny1;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClientBuilder()Lny1;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    return-object v0

    .line 11
    :cond_0
    new-instance v1, Ljava/io/File;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/content/Context;->getCacheDir()Ljava/io/File;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const-string v2, "http-cache"

    .line 18
    .line 19
    invoke-direct {v1, p0, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    new-instance p0, Lnm;

    .line 23
    .line 24
    int-to-long v2, p1

    .line 25
    invoke-direct {p0, v1, v2, v3}, Lnm;-><init>(Ljava/io/File;J)V

    .line 26
    .line 27
    .line 28
    iput-object p0, v0, Lny1;->k:Lnm;

    .line 29
    .line 30
    return-object v0
.end method

.method public static final getOkHttpClient()Loy1;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->client:Loy1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClient()Loy1;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sput-object v0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->client:Loy1;

    .line 10
    .line 11
    :cond_0
    return-object v0
.end method

.method public static final setOkHttpClientFactory(Lcom/facebook/react/modules/network/OkHttpClientFactory;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;

    .line 2
    .line 3
    return-void
.end method


# virtual methods
.method public final getClient$ReactAndroid()Loy1;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->client:Loy1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFactory$ReactAndroid()Lcom/facebook/react/modules/network/OkHttpClientFactory;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/modules/network/OkHttpClientProvider;->factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setClient$ReactAndroid(Loy1;)V
    .locals 0

    .line 1
    sput-object p1, Lcom/facebook/react/modules/network/OkHttpClientProvider;->client:Loy1;

    .line 2
    .line 3
    return-void
.end method

.method public final setFactory$ReactAndroid(Lcom/facebook/react/modules/network/OkHttpClientFactory;)V
    .locals 0

    .line 1
    sput-object p1, Lcom/facebook/react/modules/network/OkHttpClientProvider;->factory:Lcom/facebook/react/modules/network/OkHttpClientFactory;

    .line 2
    .line 3
    return-void
.end method
