.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;
    }
.end annotation


# static fields
.field public static final COMPLETED:Ljava/lang/String; = "completed"

.field private static final DIR:Ljava/lang/String; = "rnbu-background"

.field public static final FAILED:Ljava/lang/String; = "failed"

.field public static final INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

.field public static final PAUSED:Ljava/lang/String; = "paused"

.field private static final PREFS:Ljava/lang/String; = "com.ReactNativeBlobUtil.background"

.field public static final RUNNING:Ljava/lang/String; = "running"

.field private static final callbacks:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/Callback;",
            ">;"
        }
    .end annotation
.end field

.field private static final poller:Ljava/util/concurrent/ScheduledExecutorService;

.field private static final polls:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 7
    .line 8
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->callbacks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 14
    .line 15
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->polls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 21
    .line 22
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor()Ljava/util/concurrent/ScheduledExecutorService;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->poller:Ljava/util/concurrent/ScheduledExecutorService;

    .line 27
    .line 28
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

.method public static synthetic a(Landroid/content/Context;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->watch$lambda$0(Landroid/content/Context;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final declared-synchronized all(Landroid/content/Context;)Ljava/util/List;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;",
            ">;"
        }
    .end annotation

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    invoke-interface {p1}, Landroid/content/SharedPreferences;->getAll()Ljava/util/Map;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v0, Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 16
    .line 17
    .line 18
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Ljava/util/Map$Entry;

    .line 37
    .line 38
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    check-cast v2, Ljava/lang/String;

    .line 43
    .line 44
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;

    .line 49
    .line 50
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    instance-of v4, v1, Ljava/lang/String;

    .line 54
    .line 55
    if-eqz v4, :cond_1

    .line 56
    .line 57
    check-cast v1, Ljava/lang/String;

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_1
    const/4 v1, 0x0

    .line 61
    :goto_1
    invoke-virtual {v3, v2, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;->decode(Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    if-eqz v1, :cond_0

    .line 66
    .line 67
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 68
    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_2
    monitor-exit p0

    .line 72
    return-object v0

    .line 73
    :goto_2
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 74
    throw p1

    .line 75
    :catchall_0
    move-exception p1

    .line 76
    goto :goto_2
.end method

.method private final deliver(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V
    .locals 3

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->callbacks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lcom/facebook/react/bridge/Callback;

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-direct {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->stopWatching(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    invoke-direct {p0, p1, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->remove(Landroid/content/Context;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getState()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    const-string v1, "completed"

    .line 35
    .line 36
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    const/4 v1, 0x0

    .line 41
    if-eqz p1, :cond_1

    .line 42
    .line 43
    invoke-direct {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->emitProgress(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getPath()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    invoke-direct {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->info(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/facebook/react/bridge/WritableMap;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    const-string p2, "path"

    .line 55
    .line 56
    filled-new-array {v1, p2, p1, p0}, [Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-interface {v0, p0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getErrorCode()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    if-nez p1, :cond_2

    .line 69
    .line 70
    const-string p1, "EUNSPECIFIED"

    .line 71
    .line 72
    :cond_2
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getErrorMessage()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-direct {p0, p1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    invoke-direct {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->info(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/facebook/react/bridge/WritableMap;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    filled-new-array {p1, v1, v1, p0}, [Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-interface {v0, p0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    return-void
.end method

.method private final dm(Landroid/content/Context;)Landroid/app/DownloadManager;
    .locals 0

    .line 1
    const-string p0, "download"

    .line 2
    .line 3
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/app/DownloadManager;

    .line 11
    .line 12
    return-object p0
.end method

.method private final emitProgress(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V
    .locals 6

    .line 1
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getTotal()J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    const-wide/16 v2, 0x0

    .line 18
    .line 19
    cmp-long v0, v0, v2

    .line 20
    .line 21
    if-lez v0, :cond_0

    .line 22
    .line 23
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getWritten()J

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    long-to-float v0, v0

    .line 28
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getTotal()J

    .line 29
    .line 30
    .line 31
    move-result-wide v1

    .line 32
    long-to-float v1, v1

    .line 33
    div-float/2addr v0, v1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    const/4 v0, 0x0

    .line 36
    :goto_0
    invoke-virtual {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->shouldReport(F)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    if-eqz p0, :cond_1

    .line 41
    .line 42
    :try_start_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getWritten()J

    .line 49
    .line 50
    .line 51
    move-result-wide v2

    .line 52
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getTotal()J

    .line 53
    .line 54
    .line 55
    move-result-wide v4

    .line 56
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->values(Ljava/lang/String;JJ)Ljava/util/LinkedHashMap;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->toWritableMap(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 65
    .line 66
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 71
    .line 72
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    check-cast p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 77
    .line 78
    const-string v0, "ReactNativeBlobUtilProgress"

    .line 79
    .line 80
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 81
    .line 82
    .line 83
    :catch_0
    :cond_1
    return-void
.end method

.method private final error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "code"

    .line 6
    .line 7
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    if-nez p2, :cond_0

    .line 11
    .line 12
    const-string p2, ""

    .line 13
    .line 14
    :cond_0
    const-string p1, "message"

    .line 15
    .line 16
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-object p0
.end method

.method private final info(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "taskId"

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string v0, "state"

    .line 15
    .line 16
    const-string v1, "2"

    .line 17
    .line 18
    invoke-interface {p0, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getState()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    const-string v1, "completed"

    .line 26
    .line 27
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    const/4 v1, 0x0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    const/16 v0, 0xc8

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    move v0, v1

    .line 38
    :goto_0
    const-string v2, "status"

    .line 39
    .line 40
    invoke-interface {p0, v2, v0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 41
    .line 42
    .line 43
    const-string v0, "headers"

    .line 44
    .line 45
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    invoke-interface {p0, v0, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 50
    .line 51
    .line 52
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getUrl()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    const-string p1, "redirects"

    .line 64
    .line 65
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 66
    .line 67
    .line 68
    const-string p1, "respType"

    .line 69
    .line 70
    const-string v0, "blob"

    .line 71
    .line 72
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const-string p1, "timeout"

    .line 76
    .line 77
    invoke-interface {p0, p1, v1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 78
    .line 79
    .line 80
    return-object p0
.end method

.method private final moveIntoPlace(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 3

    .line 1
    if-eqz p1, :cond_3

    .line 2
    .line 3
    const-string p0, "content://"

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    if-nez p0, :cond_3

    .line 11
    .line 12
    :try_start_0
    new-instance p0, Ljava/io/File;

    .line 13
    .line 14
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    new-instance p1, Ljava/io/File;

    .line 18
    .line 19
    invoke-direct {p1, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1}, Ljava/io/File;->getAbsoluteFile()Ljava/io/File;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    .line 33
    .line 34
    .line 35
    :cond_0
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_1

    .line 40
    .line 41
    invoke-virtual {p1}, Ljava/io/File;->isDirectory()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-nez v0, :cond_1

    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/io/File;->delete()Z

    .line 48
    .line 49
    .line 50
    :cond_1
    invoke-virtual {p0, p1}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    const/4 v1, 0x0

    .line 55
    if-nez v0, :cond_2

    .line 56
    .line 57
    new-instance v0, Ljava/io/FileInputStream;

    .line 58
    .line 59
    invoke-direct {v0, p0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 60
    .line 61
    .line 62
    :try_start_1
    new-instance v2, Ljava/io/FileOutputStream;

    .line 63
    .line 64
    invoke-direct {v2, p1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 65
    .line 66
    .line 67
    const/high16 p1, 0x10000

    .line 68
    .line 69
    :try_start_2
    invoke-static {v0, v2, p1}, Lcw3;->a(Ljava/io/InputStream;Ljava/io/OutputStream;I)J
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 70
    .line 71
    .line 72
    :try_start_3
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 73
    .line 74
    .line 75
    :try_start_4
    invoke-virtual {v0}, Ljava/io/FileInputStream;->close()V

    .line 76
    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/io/File;->delete()Z
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 79
    .line 80
    .line 81
    return-object v1

    .line 82
    :catchall_0
    move-exception p0

    .line 83
    :try_start_5
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 84
    :catchall_1
    move-exception p1

    .line 85
    :try_start_6
    invoke-static {v2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 86
    .line 87
    .line 88
    throw p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 89
    :catchall_2
    move-exception p0

    .line 90
    :try_start_7
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 91
    :catchall_3
    move-exception p1

    .line 92
    :try_start_8
    invoke-static {v0, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 93
    .line 94
    .line 95
    throw p1
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_0

    .line 96
    :cond_2
    return-object v1

    .line 97
    :catch_0
    move-exception p0

    .line 98
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    const-string p1, "Could not move the download to \'"

    .line 103
    .line 104
    const-string v0, "\': "

    .line 105
    .line 106
    invoke-static {p1, p2, v0, p0}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    return-object p0

    .line 111
    :cond_3
    const-string p0, "The DownloadManager reported no file"

    .line 112
    .line 113
    return-object p0
.end method

.method private final prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;
    .locals 1

    .line 1
    const-string p0, "com.ReactNativeBlobUtil.background"

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p1, p0, v0}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private final query(Landroid/content/Context;J)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;
    .locals 8

    .line 1
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->dm(Landroid/content/Context;)Landroid/app/DownloadManager;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    new-instance p1, Landroid/app/DownloadManager$Query;

    .line 6
    .line 7
    invoke-direct {p1}, Landroid/app/DownloadManager$Query;-><init>()V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    new-array v0, v0, [J

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    aput-wide p2, v0, v1

    .line 15
    .line 16
    invoke-virtual {p1, v0}, Landroid/app/DownloadManager$Query;->setFilterById([J)Landroid/app/DownloadManager$Query;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-virtual {p0, p1}, Landroid/app/DownloadManager;->query(Landroid/app/DownloadManager$Query;)Landroid/database/Cursor;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    :try_start_0
    invoke-interface {p0}, Landroid/database/Cursor;->moveToFirst()Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    if-eqz p1, :cond_0

    .line 31
    .line 32
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 33
    .line 34
    const-string p1, "status"

    .line 35
    .line 36
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getInt(I)I

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    const-string p1, "reason"

    .line 49
    .line 50
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getInt(I)I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    const-string p1, "local_uri"

    .line 59
    .line 60
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    move-result p1

    .line 64
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    const-string p1, "bytes_so_far"

    .line 69
    .line 70
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getLong(I)J

    .line 75
    .line 76
    .line 77
    move-result-wide v4

    .line 78
    const-string p1, "total_size"

    .line 79
    .line 80
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    invoke-interface {p0, p1}, Landroid/database/Cursor;->getLong(I)J

    .line 85
    .line 86
    .line 87
    move-result-wide v6

    .line 88
    invoke-direct/range {v0 .. v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;-><init>(Ljava/lang/Integer;ILjava/lang/String;JJ)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 89
    .line 90
    .line 91
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 92
    .line 93
    .line 94
    return-object v0

    .line 95
    :cond_0
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 96
    .line 97
    .line 98
    goto :goto_0

    .line 99
    :catchall_0
    move-exception v0

    .line 100
    move-object p1, v0

    .line 101
    :try_start_1
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 102
    :catchall_1
    move-exception v0

    .line 103
    move-object p2, v0

    .line 104
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 105
    .line 106
    .line 107
    throw p2

    .line 108
    :cond_1
    :goto_0
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 109
    .line 110
    const-wide/16 v4, 0x0

    .line 111
    .line 112
    const-wide/16 v6, -0x1

    .line 113
    .line 114
    const/4 v1, 0x0

    .line 115
    const/4 v2, 0x0

    .line 116
    const/4 v3, 0x0

    .line 117
    invoke-direct/range {v0 .. v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;-><init>(Ljava/lang/Integer;ILjava/lang/String;JJ)V

    .line 118
    .line 119
    .line 120
    return-object v0
.end method

.method private final declared-synchronized read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;

    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-interface {p1, p2, v1}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {v0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;->decode(Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 14
    .line 15
    .line 16
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    monitor-exit p0

    .line 18
    return-object p1

    .line 19
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    throw p1

    .line 21
    :catchall_0
    move-exception p1

    .line 22
    goto :goto_0
.end method

.method private final declared-synchronized refresh(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
    .locals 19

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    invoke-direct {v1, v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 11
    .line 12
    .line 13
    move-result-object v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    if-nez v2, :cond_0

    .line 15
    .line 16
    monitor-exit p0

    .line 17
    return-object p2

    .line 18
    :cond_0
    :try_start_1
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 19
    .line 20
    .line 21
    move-result v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    if-eqz v3, :cond_1

    .line 23
    .line 24
    monitor-exit p0

    .line 25
    return-object v2

    .line 26
    :cond_1
    :try_start_2
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getDmId()J

    .line 27
    .line 28
    .line 29
    move-result-wide v3

    .line 30
    invoke-direct {v1, v0, v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->query(Landroid/content/Context;J)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 31
    .line 32
    .line 33
    move-result-object v3
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 34
    :try_start_3
    invoke-virtual {v1, v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->next$com_dsh_mobile_react_native_blob_util_release(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 35
    .line 36
    .line 37
    move-result-object v4

    .line 38
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getState()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    const-string v5, "completed"

    .line 43
    .line 44
    invoke-static {v2, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    if-eqz v2, :cond_2

    .line 49
    .line 50
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 51
    .line 52
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getLocalUri()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    invoke-virtual {v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadedFile$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getPath()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    invoke-direct {v1, v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->moveIntoPlace(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v16

    .line 68
    if-eqz v16, :cond_2

    .line 69
    .line 70
    const-string v10, "failed"

    .line 71
    .line 72
    const-string v15, "EUNSPECIFIED"

    .line 73
    .line 74
    const/16 v17, 0x6f

    .line 75
    .line 76
    const/16 v18, 0x0

    .line 77
    .line 78
    const/4 v5, 0x0

    .line 79
    const/4 v6, 0x0

    .line 80
    const/4 v7, 0x0

    .line 81
    const-wide/16 v8, 0x0

    .line 82
    .line 83
    const-wide/16 v11, 0x0

    .line 84
    .line 85
    const-wide/16 v13, 0x0

    .line 86
    .line 87
    invoke-static/range {v4 .. v18}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    :cond_2
    invoke-direct {v1, v0, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->write(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 95
    .line 96
    .line 97
    move-result v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 98
    if-eqz v2, :cond_3

    .line 99
    .line 100
    :try_start_4
    invoke-direct/range {p0 .. p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->dm(Landroid/content/Context;)Landroid/app/DownloadManager;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getDmId()J

    .line 105
    .line 106
    .line 107
    move-result-wide v5

    .line 108
    const/4 v3, 0x1

    .line 109
    new-array v3, v3, [J

    .line 110
    .line 111
    const/4 v7, 0x0

    .line 112
    aput-wide v5, v3, v7

    .line 113
    .line 114
    invoke-virtual {v2, v3}, Landroid/app/DownloadManager;->remove([J)I
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 115
    .line 116
    .line 117
    :catch_0
    :try_start_5
    invoke-direct {v1, v0, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->deliver(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V

    .line 118
    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_3
    invoke-direct {v1, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->emitProgress(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 122
    .line 123
    .line 124
    :goto_0
    monitor-exit p0

    .line 125
    return-object v4

    .line 126
    :catch_1
    monitor-exit p0

    .line 127
    return-object v2

    .line 128
    :goto_1
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 129
    throw v0

    .line 130
    :catchall_0
    move-exception v0

    .line 131
    goto :goto_1
.end method

.method private final declared-synchronized remove(Landroid/content/Context;Ljava/lang/String;)V
    .locals 0

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p1, p2}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->commit()Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    .line 17
    monitor-exit p0

    .line 18
    return-void

    .line 19
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    throw p1

    .line 21
    :catchall_0
    move-exception p1

    .line 22
    goto :goto_0
.end method

.method private final staging(Landroid/content/Context;Ljava/lang/String;)Ljava/io/File;
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    invoke-virtual {p1, p0}, Landroid/content/Context;->getExternalFilesDir(Ljava/lang/String;)Ljava/io/File;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    new-instance p0, Ljava/io/File;

    .line 9
    .line 10
    const-string v0, "rnbu-background/"

    .line 11
    .line 12
    invoke-static {v0, p2}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    invoke-direct {p0, p1, p2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-object p0
.end method

.method private final stopWatching(Ljava/lang/String;)V
    .locals 0

    .line 1
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->polls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/util/concurrent/ScheduledFuture;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p1, 0x0

    .line 12
    invoke-interface {p0, p1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method private final watch(Landroid/content/Context;Ljava/lang/String;)V
    .locals 7

    .line 1
    invoke-direct {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->stopWatching(Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->polls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->poller:Ljava/util/concurrent/ScheduledExecutorService;

    .line 11
    .line 12
    new-instance v1, Lc62;

    .line 13
    .line 14
    const/16 v2, 0x10

    .line 15
    .line 16
    invoke-direct {v1, p0, p2, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    const-wide/16 v4, 0x1f4

    .line 20
    .line 21
    sget-object v6, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 22
    .line 23
    const-wide/16 v2, 0xfa

    .line 24
    .line 25
    invoke-interface/range {v0 .. v6}, Ljava/util/concurrent/ScheduledExecutorService;->scheduleWithFixedDelay(Ljava/lang/Runnable;JJLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-interface {p1, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method private static final watch$lambda$0(Landroid/content/Context;Ljava/lang/String;)V
    .locals 3

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    invoke-direct {v0, p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->refresh(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-direct {v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->stopWatching(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method private final declared-synchronized write(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->encode()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    invoke-interface {p1, v0, p2}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->commit()Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    monitor-exit p0

    .line 26
    return-void

    .line 27
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 28
    throw p1

    .line 29
    :catchall_0
    move-exception p1

    .line 30
    goto :goto_0
.end method


# virtual methods
.method public final attach(Landroid/content/Context;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    const-string p1, "No background download \""

    .line 17
    .line 18
    const-string v0, "\""

    .line 19
    .line 20
    invoke-static {p1, p2, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    const-string p2, "ENOENT"

    .line 25
    .line 26
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    const/4 p1, 0x0

    .line 31
    filled-new-array {p0, p1, p1, p1}, [Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-interface {p3, p0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_0
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->callbacks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 40
    .line 41
    invoke-interface {v1, p2, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 45
    .line 46
    .line 47
    move-result p3

    .line 48
    if-nez p3, :cond_1

    .line 49
    .line 50
    invoke-direct {p0, p1, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->refresh(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    :cond_1
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 55
    .line 56
    .line 57
    move-result p3

    .line 58
    if-eqz p3, :cond_2

    .line 59
    .line 60
    invoke-direct {p0, p1, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->deliver(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_2
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->watch(Landroid/content/Context;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-void
.end method

.method public final cancel(Landroid/content/Context;Ljava/lang/String;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->forget(Landroid/content/Context;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    return p0
.end method

.method public final downloadEnded(Landroid/content/Context;J)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->all(Landroid/content/Context;)Ljava/util/List;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    move-object v2, v1

    .line 23
    check-cast v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 24
    .line 25
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getDmId()J

    .line 26
    .line 27
    .line 28
    move-result-wide v3

    .line 29
    cmp-long v3, v3, p2

    .line 30
    .line 31
    if-nez v3, :cond_0

    .line 32
    .line 33
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    if-nez v2, :cond_0

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_1
    const/4 v1, 0x0

    .line 41
    :goto_0
    check-cast v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 42
    .line 43
    if-nez v1, :cond_2

    .line 44
    .line 45
    return-void

    .line 46
    :cond_2
    invoke-direct {p0, p1, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->refresh(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public final forget(Landroid/content/Context;Ljava/lang/String;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-direct {p0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->stopWatching(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->callbacks:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {v1, p2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Lcom/facebook/react/bridge/Callback;

    .line 24
    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    const-string v2, "ECANCELED"

    .line 28
    .line 29
    const-string v3, "The background download was forgotten"

    .line 30
    .line 31
    invoke-direct {p0, v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->info(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/facebook/react/bridge/WritableMap;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    const/4 v4, 0x0

    .line 40
    filled-new-array {v2, v4, v4, v3}, [Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    :cond_1
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-nez v1, :cond_2

    .line 52
    .line 53
    :try_start_0
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->dm(Landroid/content/Context;)Landroid/app/DownloadManager;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getDmId()J

    .line 58
    .line 59
    .line 60
    move-result-wide v2

    .line 61
    const/4 v0, 0x1

    .line 62
    new-array v0, v0, [J

    .line 63
    .line 64
    const/4 v4, 0x0

    .line 65
    aput-wide v2, v0, v4

    .line 66
    .line 67
    invoke-virtual {v1, v0}, Landroid/app/DownloadManager;->remove([J)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 68
    .line 69
    .line 70
    :catch_0
    :cond_2
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->staging(Landroid/content/Context;Ljava/lang/String;)Ljava/io/File;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    if-eqz v0, :cond_3

    .line 75
    .line 76
    invoke-virtual {v0}, Ljava/io/File;->delete()Z

    .line 77
    .line 78
    .line 79
    :cond_3
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->remove(Landroid/content/Context;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-void
.end method

.method public final list(Landroid/content/Context;)Lcom/facebook/react/bridge/WritableArray;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->all(Landroid/content/Context;)Ljava/util/List;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_3

    .line 21
    .line 22
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    check-cast v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 27
    .line 28
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-nez v3, :cond_0

    .line 33
    .line 34
    invoke-direct {p0, p1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->refresh(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    const-string v4, "id"

    .line 43
    .line 44
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getId()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    invoke-interface {v3, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const-string v4, "url"

    .line 52
    .line 53
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getUrl()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v5

    .line 57
    invoke-interface {v3, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    const-string v4, "path"

    .line 61
    .line 62
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getPath()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    invoke-interface {v3, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    const-string v4, "state"

    .line 70
    .line 71
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getState()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v5

    .line 75
    invoke-interface {v3, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getWritten()J

    .line 79
    .line 80
    .line 81
    move-result-wide v4

    .line 82
    long-to-double v4, v4

    .line 83
    const-string v6, "written"

    .line 84
    .line 85
    invoke-interface {v3, v6, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getTotal()J

    .line 89
    .line 90
    .line 91
    move-result-wide v4

    .line 92
    long-to-double v4, v4

    .line 93
    const-string v6, "total"

    .line 94
    .line 95
    invoke-interface {v3, v6, v4, v5}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getErrorCode()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v4

    .line 102
    if-eqz v4, :cond_1

    .line 103
    .line 104
    const-string v5, "errorCode"

    .line 105
    .line 106
    invoke-interface {v3, v5, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    :cond_1
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getErrorMessage()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v2

    .line 113
    if-eqz v2, :cond_2

    .line 114
    .line 115
    const-string v4, "errorMessage"

    .line 116
    .line 117
    invoke-interface {v3, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    :cond_2
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_3
    return-object v0
.end method

.method public final next$com_dsh_mobile_react_native_blob_util_release(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
    .locals 18

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-object p1

    .line 14
    :cond_0
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getStatus()Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    const/16 v2, 0x8

    .line 25
    .line 26
    if-ne v1, v2, :cond_1

    .line 27
    .line 28
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getWritten()J

    .line 29
    .line 30
    .line 31
    move-result-wide v10

    .line 32
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getWritten()J

    .line 33
    .line 34
    .line 35
    move-result-wide v12

    .line 36
    const/16 v16, 0x18f

    .line 37
    .line 38
    const/16 v17, 0x0

    .line 39
    .line 40
    const/4 v4, 0x0

    .line 41
    const/4 v5, 0x0

    .line 42
    const/4 v6, 0x0

    .line 43
    const-wide/16 v7, 0x0

    .line 44
    .line 45
    const-string v9, "completed"

    .line 46
    .line 47
    const/4 v14, 0x0

    .line 48
    const/4 v15, 0x0

    .line 49
    move-object/from16 v3, p1

    .line 50
    .line 51
    invoke-static/range {v3 .. v17}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    return-object v0

    .line 56
    :cond_1
    if-nez v0, :cond_2

    .line 57
    .line 58
    const/16 v14, 0x6f

    .line 59
    .line 60
    const/4 v15, 0x0

    .line 61
    const/4 v2, 0x0

    .line 62
    const/4 v3, 0x0

    .line 63
    const/4 v4, 0x0

    .line 64
    const-wide/16 v5, 0x0

    .line 65
    .line 66
    const-string v7, "failed"

    .line 67
    .line 68
    const-wide/16 v8, 0x0

    .line 69
    .line 70
    const-wide/16 v10, 0x0

    .line 71
    .line 72
    const-string v12, "ECANCELED"

    .line 73
    .line 74
    const-string v13, "The download was removed"

    .line 75
    .line 76
    move-object/from16 v1, p1

    .line 77
    .line 78
    invoke-static/range {v1 .. v15}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    return-object v0

    .line 83
    :cond_2
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    const/16 v2, 0x10

    .line 88
    .line 89
    if-ne v1, v2, :cond_3

    .line 90
    .line 91
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getWritten()J

    .line 92
    .line 93
    .line 94
    move-result-wide v8

    .line 95
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getTotal()J

    .line 96
    .line 97
    .line 98
    move-result-wide v10

    .line 99
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 100
    .line 101
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getReason()I

    .line 102
    .line 103
    .line 104
    move-result v1

    .line 105
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerReason$com_dsh_mobile_react_native_blob_util_release(I)Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    const-string v1, "The DownloadManager could not download the file: "

    .line 110
    .line 111
    invoke-static {v1, v0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v13

    .line 115
    const/16 v14, 0xf

    .line 116
    .line 117
    const/4 v15, 0x0

    .line 118
    const/4 v2, 0x0

    .line 119
    const/4 v3, 0x0

    .line 120
    const/4 v4, 0x0

    .line 121
    const-wide/16 v5, 0x0

    .line 122
    .line 123
    const-string v7, "failed"

    .line 124
    .line 125
    const-string v12, "EUNSPECIFIED"

    .line 126
    .line 127
    move-object/from16 v1, p1

    .line 128
    .line 129
    invoke-static/range {v1 .. v15}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    return-object v0

    .line 134
    :cond_3
    const/4 v1, 0x4

    .line 135
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 136
    .line 137
    .line 138
    move-result v0

    .line 139
    if-ne v0, v1, :cond_4

    .line 140
    .line 141
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getWritten()J

    .line 142
    .line 143
    .line 144
    move-result-wide v8

    .line 145
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getTotal()J

    .line 146
    .line 147
    .line 148
    move-result-wide v10

    .line 149
    const/16 v14, 0x18f

    .line 150
    .line 151
    const/4 v15, 0x0

    .line 152
    const/4 v2, 0x0

    .line 153
    const/4 v3, 0x0

    .line 154
    const/4 v4, 0x0

    .line 155
    const-wide/16 v5, 0x0

    .line 156
    .line 157
    const-string v7, "paused"

    .line 158
    .line 159
    const/4 v12, 0x0

    .line 160
    const/4 v13, 0x0

    .line 161
    move-object/from16 v1, p1

    .line 162
    .line 163
    invoke-static/range {v1 .. v15}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    return-object v0

    .line 168
    :cond_4
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getWritten()J

    .line 169
    .line 170
    .line 171
    move-result-wide v8

    .line 172
    invoke-virtual/range {p2 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->getTotal()J

    .line 173
    .line 174
    .line 175
    move-result-wide v10

    .line 176
    const/16 v14, 0x18f

    .line 177
    .line 178
    const/4 v15, 0x0

    .line 179
    const/4 v2, 0x0

    .line 180
    const/4 v3, 0x0

    .line 181
    const/4 v4, 0x0

    .line 182
    const-wide/16 v5, 0x0

    .line 183
    .line 184
    const-string v7, "running"

    .line 185
    .line 186
    const/4 v12, 0x0

    .line 187
    const/4 v13, 0x0

    .line 188
    move-object/from16 v1, p1

    .line 189
    .line 190
    invoke-static/range {v1 .. v15}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    return-object v0
.end method

.method public final start(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V
    .locals 22

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v3, p2

    .line 4
    .line 5
    move-object/from16 v4, p3

    .line 6
    .line 7
    move-object/from16 v5, p4

    .line 8
    .line 9
    move-object/from16 v0, p5

    .line 10
    .line 11
    move-object/from16 v2, p6

    .line 12
    .line 13
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    const-string v6, "EINVAL"

    .line 23
    .line 24
    const/4 v7, 0x0

    .line 25
    if-eqz v4, :cond_9

    .line 26
    .line 27
    if-eqz v5, :cond_9

    .line 28
    .line 29
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 30
    .line 31
    .line 32
    move-result v8

    .line 33
    if-eqz v8, :cond_9

    .line 34
    .line 35
    invoke-direct/range {p0 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->read(Landroid/content/Context;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 36
    .line 37
    .line 38
    move-result-object v8

    .line 39
    if-eqz v8, :cond_0

    .line 40
    .line 41
    invoke-virtual {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->getFinished()Z

    .line 42
    .line 43
    .line 44
    move-result v8

    .line 45
    if-nez v8, :cond_0

    .line 46
    .line 47
    const-string v0, "A background download \""

    .line 48
    .line 49
    const-string v4, "\" is already running"

    .line 50
    .line 51
    invoke-static {v0, v3, v4}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    const-string v3, "EEXIST"

    .line 56
    .line 57
    invoke-direct {v1, v3, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    filled-new-array {v0, v7, v7, v7}, [Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_0
    :try_start_0
    invoke-direct/range {p0 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->staging(Landroid/content/Context;Ljava/lang/String;)Ljava/io/File;

    .line 70
    .line 71
    .line 72
    move-result-object v8

    .line 73
    if-eqz v8, :cond_7

    .line 74
    .line 75
    invoke-virtual {v8}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 76
    .line 77
    .line 78
    move-result-object v9

    .line 79
    if-eqz v9, :cond_1

    .line 80
    .line 81
    invoke-virtual {v9}, Ljava/io/File;->mkdirs()Z

    .line 82
    .line 83
    .line 84
    :cond_1
    invoke-virtual {v8}, Ljava/io/File;->exists()Z

    .line 85
    .line 86
    .line 87
    move-result v9

    .line 88
    if-eqz v9, :cond_2

    .line 89
    .line 90
    invoke-virtual {v8}, Ljava/io/File;->delete()Z

    .line 91
    .line 92
    .line 93
    :cond_2
    new-instance v9, Landroid/app/DownloadManager$Request;

    .line 94
    .line 95
    invoke-static {v4}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 96
    .line 97
    .line 98
    move-result-object v10

    .line 99
    invoke-direct {v9, v10}, Landroid/app/DownloadManager$Request;-><init>(Landroid/net/Uri;)V

    .line 100
    .line 101
    .line 102
    invoke-static {v8}, Landroid/net/Uri;->fromFile(Ljava/io/File;)Landroid/net/Uri;

    .line 103
    .line 104
    .line 105
    move-result-object v8

    .line 106
    invoke-virtual {v9, v8}, Landroid/app/DownloadManager$Request;->setDestinationUri(Landroid/net/Uri;)Landroid/app/DownloadManager$Request;

    .line 107
    .line 108
    .line 109
    const/4 v8, 0x0

    .line 110
    invoke-virtual {v9, v8}, Landroid/app/DownloadManager$Request;->setNotificationVisibility(I)Landroid/app/DownloadManager$Request;

    .line 111
    .line 112
    .line 113
    new-instance v8, Ljava/io/File;

    .line 114
    .line 115
    invoke-direct {v8, v5}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v8}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v8

    .line 122
    invoke-virtual {v9, v8}, Landroid/app/DownloadManager$Request;->setTitle(Ljava/lang/CharSequence;)Landroid/app/DownloadManager$Request;

    .line 123
    .line 124
    .line 125
    if-eqz v0, :cond_3

    .line 126
    .line 127
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 128
    .line 129
    .line 130
    move-result-object v8

    .line 131
    goto :goto_0

    .line 132
    :cond_3
    move-object v8, v7

    .line 133
    :cond_4
    :goto_0
    if-eqz v8, :cond_5

    .line 134
    .line 135
    invoke-interface {v8}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 136
    .line 137
    .line 138
    move-result v10

    .line 139
    if-eqz v10, :cond_5

    .line 140
    .line 141
    invoke-interface {v8}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v10

    .line 145
    const-string v11, "RNFB-Response"

    .line 146
    .line 147
    invoke-static {v10, v11}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 148
    .line 149
    .line 150
    move-result v11

    .line 151
    if-nez v11, :cond_4

    .line 152
    .line 153
    invoke-interface {v0, v10}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v11

    .line 157
    invoke-virtual {v9, v10, v11}, Landroid/app/DownloadManager$Request;->addRequestHeader(Ljava/lang/String;Ljava/lang/String;)Landroid/app/DownloadManager$Request;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_5

    .line 158
    .line 159
    .line 160
    goto :goto_0

    .line 161
    :cond_5
    :try_start_1
    new-instance v0, Ljava/net/URL;

    .line 162
    .line 163
    invoke-direct {v0, v4}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    .line 167
    .line 168
    .line 169
    move-result-object v8

    .line 170
    invoke-virtual {v0}, Ljava/net/URL;->getProtocol()Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v10

    .line 174
    invoke-virtual {v0}, Ljava/net/URL;->getHost()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    new-instance v11, Ljava/lang/StringBuilder;

    .line 179
    .line 180
    invoke-direct {v11}, Ljava/lang/StringBuilder;-><init>()V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    const-string v10, "://"

    .line 187
    .line 188
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object v0

    .line 198
    invoke-virtual {v8, v0}, Landroid/webkit/CookieManager;->getCookie(Ljava/lang/String;)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v0

    .line 202
    if-eqz v0, :cond_6

    .line 203
    .line 204
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 205
    .line 206
    .line 207
    move-result v8

    .line 208
    if-eqz v8, :cond_6

    .line 209
    .line 210
    const-string v8, "Cookie"

    .line 211
    .line 212
    invoke-virtual {v9, v8, v0}, Landroid/app/DownloadManager$Request;->addRequestHeader(Ljava/lang/String;Ljava/lang/String;)Landroid/app/DownloadManager$Request;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 213
    .line 214
    .line 215
    :catch_0
    :cond_6
    :try_start_2
    invoke-direct/range {p0 .. p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->dm(Landroid/content/Context;)Landroid/app/DownloadManager;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    invoke-virtual {v0, v9}, Landroid/app/DownloadManager;->enqueue(Landroid/app/DownloadManager$Request;)J

    .line 220
    .line 221
    .line 222
    move-result-wide v8
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_5

    .line 223
    :try_start_3
    new-instance v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 224
    .line 225
    move-wide/from16 v20, v8

    .line 226
    .line 227
    move-object v9, v6

    .line 228
    move-wide/from16 v6, v20

    .line 229
    .line 230
    :try_start_4
    const-string v8, "running"
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2

    .line 231
    .line 232
    const/16 v15, 0x1e0

    .line 233
    .line 234
    const/16 v16, 0x0

    .line 235
    .line 236
    move-object v11, v9

    .line 237
    const-wide/16 v9, 0x0

    .line 238
    .line 239
    move-object v13, v11

    .line 240
    const-wide/16 v11, 0x0

    .line 241
    .line 242
    move-object/from16 v17, v13

    .line 243
    .line 244
    const/4 v13, 0x0

    .line 245
    const/4 v14, 0x0

    .line 246
    move-object/from16 v19, v17

    .line 247
    .line 248
    :try_start_5
    invoke-direct/range {v2 .. v16}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 249
    .line 250
    .line 251
    move-object/from16 v0, p1

    .line 252
    .line 253
    invoke-direct {v1, v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->write(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;)V

    .line 254
    .line 255
    .line 256
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->callbacks:Ljava/util/concurrent/ConcurrentHashMap;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_1

    .line 257
    .line 258
    move-object/from16 v4, p6

    .line 259
    .line 260
    :try_start_6
    invoke-interface {v2, v3, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    invoke-direct/range {p0 .. p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->watch(Landroid/content/Context;Ljava/lang/String;)V

    .line 264
    .line 265
    .line 266
    goto :goto_4

    .line 267
    :catch_1
    move-exception v0

    .line 268
    move-object/from16 v4, p6

    .line 269
    .line 270
    goto :goto_2

    .line 271
    :catch_2
    move-exception v0

    .line 272
    move-object/from16 v4, p6

    .line 273
    .line 274
    move-object/from16 v19, v9

    .line 275
    .line 276
    goto :goto_2

    .line 277
    :catch_3
    move-exception v0

    .line 278
    move-object/from16 v4, p6

    .line 279
    .line 280
    :goto_1
    move-object/from16 v19, v6

    .line 281
    .line 282
    goto :goto_2

    .line 283
    :cond_7
    move-object v4, v2

    .line 284
    move-object/from16 v19, v6

    .line 285
    .line 286
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 287
    .line 288
    const-string v2, "External storage, where the DownloadManager writes, is not available"

    .line 289
    .line 290
    invoke-direct {v0, v2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 291
    .line 292
    .line 293
    throw v0
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_4

    .line 294
    :catch_4
    move-exception v0

    .line 295
    goto :goto_2

    .line 296
    :catch_5
    move-exception v0

    .line 297
    move-object v4, v2

    .line 298
    goto :goto_1

    .line 299
    :goto_2
    instance-of v2, v0, Ljava/lang/SecurityException;

    .line 300
    .line 301
    if-eqz v2, :cond_8

    .line 302
    .line 303
    const-string v6, "EACCES"

    .line 304
    .line 305
    goto :goto_3

    .line 306
    :cond_8
    move-object/from16 v6, v19

    .line 307
    .line 308
    :goto_3
    invoke-virtual {v0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    invoke-direct {v1, v6, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 313
    .line 314
    .line 315
    move-result-object v0

    .line 316
    const/4 v10, 0x0

    .line 317
    filled-new-array {v0, v10, v10, v10}, [Ljava/lang/Object;

    .line 318
    .line 319
    .line 320
    move-result-object v0

    .line 321
    invoke-interface {v4, v0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 322
    .line 323
    .line 324
    :goto_4
    return-void

    .line 325
    :cond_9
    move-object v4, v2

    .line 326
    move-object/from16 v19, v6

    .line 327
    .line 328
    move-object v10, v7

    .line 329
    const-string v0, "A background download needs a URL and a path"

    .line 330
    .line 331
    move-object/from16 v9, v19

    .line 332
    .line 333
    invoke-direct {v1, v9, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->error(Ljava/lang/String;Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 334
    .line 335
    .line 336
    move-result-object v0

    .line 337
    filled-new-array {v0, v10, v10, v10}, [Ljava/lang/Object;

    .line 338
    .line 339
    .line 340
    move-result-object v0

    .line 341
    invoke-interface {v4, v0}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 342
    .line 343
    .line 344
    return-void
.end method
