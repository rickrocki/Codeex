.class public final Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;

.field private static final MAX_CONCURRENT_REQUESTS:I = 0x20

.field private static final httpClient:Loy1;

.field private static final websocketClient:Loy1;


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;->INSTANCE:Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;

    .line 7
    .line 8
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->getOkHttpClient()Loy1;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Loy1;->a()Lny1;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    new-instance v1, Lfg0;

    .line 17
    .line 18
    invoke-direct {v1}, Lfg0;-><init>()V

    .line 19
    .line 20
    .line 21
    const/16 v2, 0x20

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Lfg0;->e(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, v2}, Lfg0;->f(I)V

    .line 27
    .line 28
    .line 29
    iput-object v1, v0, Lny1;->a:Lfg0;

    .line 30
    .line 31
    new-instance v1, Lh50;

    .line 32
    .line 33
    invoke-direct {v1}, Lh50;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v1, v0, Lny1;->b:Lh50;

    .line 37
    .line 38
    const-wide/16 v1, 0x5

    .line 39
    .line 40
    sget-object v3, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 41
    .line 42
    invoke-virtual {v0, v1, v2, v3}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 43
    .line 44
    .line 45
    sget-object v1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 46
    .line 47
    const-wide/16 v4, 0x0

    .line 48
    .line 49
    invoke-virtual {v0, v4, v5, v1}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 50
    .line 51
    .line 52
    sget-object v1, Ljava/util/concurrent/TimeUnit;->MINUTES:Ljava/util/concurrent/TimeUnit;

    .line 53
    .line 54
    invoke-virtual {v0, v4, v5, v1}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 55
    .line 56
    .line 57
    new-instance v1, Loy1;

    .line 58
    .line 59
    invoke-direct {v1, v0}, Loy1;-><init>(Lny1;)V

    .line 60
    .line 61
    .line 62
    sput-object v1, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;->httpClient:Loy1;

    .line 63
    .line 64
    invoke-virtual {v1}, Loy1;->a()Lny1;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    const-wide/16 v1, 0xa

    .line 69
    .line 70
    invoke-virtual {v0, v1, v2, v3}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v0, v1, v2, v3}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 74
    .line 75
    .line 76
    new-instance v1, Loy1;

    .line 77
    .line 78
    invoke-direct {v1, v0}, Loy1;-><init>(Lny1;)V

    .line 79
    .line 80
    .line 81
    sput-object v1, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;->websocketClient:Loy1;

    .line 82
    .line 83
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


# virtual methods
.method public final getHttpClient$ReactAndroid()Loy1;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;->httpClient:Loy1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWebsocketClient$ReactAndroid()Loy1;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/devsupport/inspector/DevSupportHttpClient;->websocketClient:Loy1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final httpScheme$ReactAndroid(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, ":443"

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, p0, v0}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-string p0, "https"

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const-string p0, "http"

    .line 17
    .line 18
    return-object p0
.end method

.method public final wsScheme$ReactAndroid(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, ":443"

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, p0, v0}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-string p0, "wss"

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const-string p0, "ws"

    .line 17
    .line 18
    return-object p0
.end method
