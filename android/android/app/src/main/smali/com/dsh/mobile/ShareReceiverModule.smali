.class public final Lcom/dsh/mobile/ShareReceiverModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/ShareReceiverModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/ShareReceiverModule$Companion;

.field private static final INBOX:Ljava/lang/String; = "shared-inbox"

.field private static final INBOX_TTL_MS:J = 0x5265c00L

.field private static final MAX_INBOX_BYTES:J = 0x20000000L

.field private static final MAX_PENDING_SHARES:I = 0x40

.field private static final MAX_SHARE_FILE_BYTES:J = 0x6400000L

.field private static final PENDING:Ljava/lang/String; = "pending"

.field private static final PREFS:Ljava/lang/String; = "dsh.share.receiver"

.field private static final TAG:Ljava/lang/String; = "DSH-Share"

.field private static final io:Ljava/util/concurrent/ExecutorService;

.field private static final main:Landroid/os/Handler;

.field private static reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/ShareReceiverModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ShareReceiverModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/ShareReceiverModule;->Companion:Lcom/dsh/mobile/ShareReceiverModule$Companion;

    .line 8
    .line 9
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    sput-object v0, Lcom/dsh/mobile/ShareReceiverModule;->io:Ljava/util/concurrent/ExecutorService;

    .line 14
    .line 15
    new-instance v0, Landroid/os/Handler;

    .line 16
    .line 17
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 22
    .line 23
    .line 24
    sput-object v0, Lcom/dsh/mobile/ShareReceiverModule;->main:Landroid/os/Handler;

    .line 25
    .line 26
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sput-object p0, Lcom/dsh/mobile/ShareReceiverModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 12
    .line 13
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/ShareReceiverModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ShareReceiverModule;->getPendingShares$lambda$0(Lcom/dsh/mobile/ShareReceiverModule;Lcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getIo$cp()Ljava/util/concurrent/ExecutorService;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/ShareReceiverModule;->io:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getMain$cp()Landroid/os/Handler;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/ShareReceiverModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getReactContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/ShareReceiverModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/WritableNativeArray;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ShareReceiverModule;->getPendingShares$lambda$0$1(Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/WritableNativeArray;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final getPendingShares$lambda$0(Lcom/dsh/mobile/ShareReceiverModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-string v0, "dsh.share.receiver"

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-string v2, "pending"

    .line 16
    .line 17
    const-string v3, "[]"

    .line 18
    .line 19
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    if-nez v4, :cond_0

    .line 24
    .line 25
    move-object v4, v3

    .line 26
    :cond_0
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 35
    .line 36
    .line 37
    sget-object v0, Lcom/dsh/mobile/ShareReceiverModule;->Companion:Lcom/dsh/mobile/ShareReceiverModule$Companion;

    .line 38
    .line 39
    invoke-static {v0, p0}, Lcom/dsh/mobile/ShareReceiverModule$Companion;->access$pruneInbox(Lcom/dsh/mobile/ShareReceiverModule$Companion;Landroid/content/Context;)V

    .line 40
    .line 41
    .line 42
    new-instance p0, Lorg/json/JSONArray;

    .line 43
    .line 44
    invoke-direct {p0, v4}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    new-instance v0, Lcom/facebook/react/bridge/WritableNativeArray;

    .line 48
    .line 49
    invoke-direct {v0}, Lcom/facebook/react/bridge/WritableNativeArray;-><init>()V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0}, Lorg/json/JSONArray;->length()I

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    invoke-static {v1, v2}, Lhw3;->i(II)Lof1;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-virtual {v1}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    :cond_1
    :goto_0
    move-object v2, v1

    .line 65
    check-cast v2, Lnf1;

    .line 66
    .line 67
    iget-boolean v3, v2, Lnf1;->Y:Z

    .line 68
    .line 69
    if-eqz v3, :cond_2

    .line 70
    .line 71
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    invoke-virtual {p0, v2}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    if-eqz v2, :cond_1

    .line 80
    .line 81
    sget-object v3, Lcom/dsh/mobile/ShareReceiverModule;->Companion:Lcom/dsh/mobile/ShareReceiverModule$Companion;

    .line 82
    .line 83
    invoke-static {v3, v2}, Lcom/dsh/mobile/ShareReceiverModule$Companion;->access$pendingRecord(Lcom/dsh/mobile/ShareReceiverModule$Companion;Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    if-eqz v2, :cond_1

    .line 88
    .line 89
    invoke-virtual {v0, v2}, Lcom/facebook/react/bridge/WritableNativeArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 90
    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_2
    sget-object p0, Lcom/dsh/mobile/ShareReceiverModule;->main:Landroid/os/Handler;

    .line 94
    .line 95
    new-instance v1, Lc62;

    .line 96
    .line 97
    const/16 v2, 0x16

    .line 98
    .line 99
    invoke-direct {v1, p1, v0, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 103
    .line 104
    .line 105
    return-void
.end method

.method private static final getPendingShares$lambda$0$1(Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/WritableNativeArray;)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final ackPendingShares(Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHShareReceiver"

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingShares(Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/ShareReceiverModule;->io:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    new-instance v1, Lc62;

    .line 7
    .line 8
    const/16 v2, 0x17

    .line 9
    .line 10
    invoke-direct {v1, p0, p1, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method
