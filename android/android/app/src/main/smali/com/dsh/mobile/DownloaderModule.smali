.class public final Lcom/dsh/mobile/DownloaderModule;
.super Lcom/dsh/mobile/specs/NativeDSHDownloaderSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DownloaderModule$Companion;,
        Lcom/dsh/mobile/DownloaderModule$Job;,
        Lcom/dsh/mobile/DownloaderModule$Options;,
        Lcom/dsh/mobile/DownloaderModule$PendingRecord;,
        Lcom/dsh/mobile/DownloaderModule$TooLarge;,
        Lcom/dsh/mobile/DownloaderModule$WriteFailed;
    }
.end annotation


# static fields
.field private static final BACKOFF_BASE_MS:J = 0xc8L

.field private static final BACKOFF_CAP_MS:J = 0x7d0L

.field private static final BUFFER_BYTES:I = 0x10000

.field public static final Companion:Lcom/dsh/mobile/DownloaderModule$Companion;

.field private static final DEFAULT_IDLE_TIMEOUT_MS:J = 0x3a98L

.field private static final DEFAULT_TOTAL_TIMEOUT_MS:J = 0x1d4c0L

.field private static final ERROR_BODY_MAX_BYTES:J = 0x10000L

.field public static final EVENT_DONE:Ljava/lang/String; = "dsh.download.done"

.field public static final EVENT_ERROR:Ljava/lang/String; = "dsh.download.error"

.field public static final EVENT_PROGRESS:Ljava/lang/String; = "dsh.download.progress"

.field public static final KEY_PENDING:Ljava/lang/String; = "pending.v1"

.field public static final PREFS:Ljava/lang/String; = "dsh_downloader"

.field private static final PROGRESS_INTERVAL_MS:J = 0xc8L

.field private static volatile active:Lcom/dsh/mobile/DownloaderModule;


# instance fields
.field private final client:Loy1;

.field private final jobs:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/DownloaderModule$Job;",
            ">;"
        }
    .end annotation
.end field

.field private final main:Landroid/os/Handler;

.field private final pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/DownloaderModule$PendingRecord;",
            ">;"
        }
    .end annotation
.end field

.field private final scheduler:Ljava/util/concurrent/ScheduledExecutorService;

.field private final worker:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/DownloaderModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/DownloaderModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/DownloaderModule;->Companion:Lcom/dsh/mobile/DownloaderModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/specs/NativeDSHDownloaderSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 13
    .line 14
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 20
    .line 21
    invoke-static {}, Ljava/util/concurrent/Executors;->newCachedThreadPool()Ljava/util/concurrent/ExecutorService;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 26
    .line 27
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor()Ljava/util/concurrent/ScheduledExecutorService;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 35
    .line 36
    new-instance p1, Landroid/os/Handler;

    .line 37
    .line 38
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 43
    .line 44
    .line 45
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->main:Landroid/os/Handler;

    .line 46
    .line 47
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule;->loadPending()V

    .line 48
    .line 49
    .line 50
    sput-object p0, Lcom/dsh/mobile/DownloaderModule;->active:Lcom/dsh/mobile/DownloaderModule;

    .line 51
    .line 52
    new-instance p1, Lny1;

    .line 53
    .line 54
    invoke-direct {p1}, Lny1;-><init>()V

    .line 55
    .line 56
    .line 57
    const-wide/16 v0, 0x14

    .line 58
    .line 59
    sget-object v2, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 60
    .line 61
    invoke-virtual {p1, v0, v1, v2}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 62
    .line 63
    .line 64
    const-wide/16 v3, 0x0

    .line 65
    .line 66
    sget-object v5, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 67
    .line 68
    invoke-virtual {p1, v3, v4, v5}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p1, v0, v1, v2}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 72
    .line 73
    .line 74
    const/4 v0, 0x0

    .line 75
    iput-boolean v0, p1, Lny1;->f:Z

    .line 76
    .line 77
    new-instance v0, Loy1;

    .line 78
    .line 79
    invoke-direct {v0, p1}, Loy1;-><init>(Lny1;)V

    .line 80
    .line 81
    .line 82
    iput-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->client:Loy1;

    .line 83
    .line 84
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/bridge/Promise;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1, p2, p0}, Lcom/dsh/mobile/DownloaderModule;->copyFile$lambda$0(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final abortAllForQuotaInternal()V
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    move-object v3, v1

    .line 32
    check-cast v3, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 33
    .line 34
    const/4 v6, 0x0

    .line 35
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 36
    .line 37
    .line 38
    move-result-wide v7

    .line 39
    const-string v4, "timeout"

    .line 40
    .line 41
    const-string v5, "\u7cfb\u7edf\u6536\u56de\u4e86\u540e\u53f0\u4f20\u8f93\u989d\u5ea6"

    .line 42
    .line 43
    move-object v2, p0

    .line 44
    invoke-direct/range {v2 .. v8}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    return-void
.end method

.method public static final synthetic access$abortAllForQuotaInternal(Lcom/dsh/mobile/DownloaderModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule;->abortAllForQuotaInternal()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getActive$cp()Lcom/dsh/mobile/DownloaderModule;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/DownloaderModule;->active:Lcom/dsh/mobile/DownloaderModule;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic b(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/DownloaderModule;->scheduleTotalTimeout$lambda$0(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final backoffFor(I)J
    .locals 6

    .line 1
    const-wide/16 v0, 0xc8

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    move v2, p0

    .line 5
    :goto_0
    const-wide/16 v3, 0x7d0

    .line 6
    .line 7
    if-ge v2, p1, :cond_0

    .line 8
    .line 9
    cmp-long v5, v0, v3

    .line 10
    .line 11
    if-gez v5, :cond_0

    .line 12
    .line 13
    shl-long/2addr v0, p0

    .line 14
    add-int/lit8 v2, v2, 0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    invoke-static {v0, v1, v3, v4}, Ljava/lang/Math;->min(JJ)J

    .line 18
    .line 19
    .line 20
    move-result-wide p0

    .line 21
    return-wide p0
.end method

.method private final buildRequest(Lcom/dsh/mobile/DownloaderModule$Job;ZJ)Lgd2;
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    new-instance p1, Led2;

    .line 6
    .line 7
    invoke-direct {p1}, Led2;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getUrl()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p1, v0}, Led2;->g(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getHeaders()Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_0

    .line 30
    .line 31
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Li12;

    .line 36
    .line 37
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast v2, Ljava/lang/String;

    .line 40
    .line 41
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v1, Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {p1, v2, v1}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_0
    if-eqz p2, :cond_1

    .line 50
    .line 51
    const-string p2, "bytes="

    .line 52
    .line 53
    const-string v0, "-"

    .line 54
    .line 55
    invoke-static {p2, p3, p4, v0}, Lc70;->j(Ljava/lang/String;JLjava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    const-string p3, "Range"

    .line 60
    .line 61
    invoke-virtual {p1, p3, p2}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    :cond_1
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getMethod()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    const-string p3, "GET"

    .line 69
    .line 70
    invoke-static {p2, p3}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 71
    .line 72
    .line 73
    move-result p2

    .line 74
    const/4 p4, 0x0

    .line 75
    if-eqz p2, :cond_2

    .line 76
    .line 77
    invoke-virtual {p1, p3, p4}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 78
    .line 79
    .line 80
    goto :goto_1

    .line 81
    :cond_2
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getMethod()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object p2

    .line 85
    sget-object p3, Lld2;->Companion:Lkd2;

    .line 86
    .line 87
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getBody()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    sget-object v0, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 92
    .line 93
    const-string v0, "application/json"

    .line 94
    .line 95
    :try_start_0
    invoke-static {v0}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 96
    .line 97
    .line 98
    move-result-object p4
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 99
    :catch_0
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 100
    .line 101
    .line 102
    invoke-static {p0, p4}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    invoke-virtual {p1, p2, p0}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 107
    .line 108
    .line 109
    :goto_1
    invoke-virtual {p1}, Led2;->b()Lgd2;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    return-object p0
.end method

.method public static synthetic c(Ljava/util/concurrent/atomic/AtomicBoolean;Ljb2;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->runDownload$lambda$0(Ljava/util/concurrent/atomic/AtomicBoolean;Lvm;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final classify(Ljava/lang/Throwable;)Ljava/lang/String;
    .locals 1

    .line 1
    instance-of p0, p1, Lcom/dsh/mobile/DownloaderModule$WriteFailed;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const-string p0, "write-failed"

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    instance-of p0, p1, Lcom/dsh/mobile/DownloaderModule$TooLarge;

    .line 9
    .line 10
    if-eqz p0, :cond_1

    .line 11
    .line 12
    const-string p0, "too-large"

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_1
    instance-of p0, p1, Ljava/net/SocketTimeoutException;

    .line 16
    .line 17
    const-string v0, "timeout"

    .line 18
    .line 19
    if-eqz p0, :cond_2

    .line 20
    .line 21
    return-object v0

    .line 22
    :cond_2
    instance-of p0, p1, Ljava/io/InterruptedIOException;

    .line 23
    .line 24
    if-eqz p0, :cond_3

    .line 25
    .line 26
    return-object v0

    .line 27
    :cond_3
    const-string p0, "network"

    .line 28
    .line 29
    return-object p0
.end method

.method private final cleanup(Lcom/dsh/mobile/DownloaderModule$Job;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getTotalTimer()Ljava/util/concurrent/ScheduledFuture;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    invoke-interface {v0, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 18
    .line 19
    .line 20
    :cond_0
    const/4 v0, 0x0

    .line 21
    invoke-virtual {p1, v0}, Lcom/dsh/mobile/DownloaderModule$Job;->setTotalTimer(Ljava/util/concurrent/ScheduledFuture;)V

    .line 22
    .line 23
    .line 24
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 25
    .line 26
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-virtual {v0, p0, p1}, Lcom/dsh/mobile/DSHUploadService$Companion;->releaseDownloadLease$com_dsh_mobile_app_directRelease(Landroid/content/Context;Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private static final concatParts$lambda$0(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 9

    .line 1
    :try_start_0
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/io/File;->mkdirs()Z

    .line 13
    .line 14
    .line 15
    :cond_0
    const/high16 p0, 0x10000

    .line 16
    .line 17
    new-array p0, p0, [B

    .line 18
    .line 19
    new-instance v1, Ljava/io/FileOutputStream;

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    invoke-direct {v1, v0, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    .line 24
    .line 25
    :try_start_1
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    const-wide/16 v3, 0x0

    .line 30
    .line 31
    move v5, v2

    .line 32
    :goto_0
    if-ge v5, v0, :cond_4

    .line 33
    .line 34
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v6

    .line 38
    if-nez v6, :cond_1

    .line 39
    .line 40
    const-string v6, ""

    .line 41
    .line 42
    :cond_1
    new-instance v7, Ljava/io/File;

    .line 43
    .line 44
    invoke-direct {v7, v6}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v7}, Ljava/io/File;->exists()Z

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    if-eqz v8, :cond_3

    .line 52
    .line 53
    new-instance v6, Ljava/io/FileInputStream;

    .line 54
    .line 55
    invoke-direct {v6, v7}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 56
    .line 57
    .line 58
    :goto_1
    :try_start_2
    invoke-virtual {v6, p0}, Ljava/io/FileInputStream;->read([B)I

    .line 59
    .line 60
    .line 61
    move-result v7

    .line 62
    if-lez v7, :cond_2

    .line 63
    .line 64
    invoke-virtual {v1, p0, v2, v7}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 65
    .line 66
    .line 67
    int-to-long v7, v7

    .line 68
    add-long/2addr v3, v7

    .line 69
    goto :goto_1

    .line 70
    :cond_2
    :try_start_3
    invoke-interface {v6}, Ljava/io/Closeable;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 71
    .line 72
    .line 73
    add-int/lit8 v5, v5, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :catchall_0
    move-exception p0

    .line 77
    :try_start_4
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 78
    :catchall_1
    move-exception p2

    .line 79
    :try_start_5
    invoke-static {v6, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 80
    .line 81
    .line 82
    throw p2

    .line 83
    :cond_3
    new-instance p0, Ljava/io/FileNotFoundException;

    .line 84
    .line 85
    new-instance p2, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 88
    .line 89
    .line 90
    const-string v0, "no such part: "

    .line 91
    .line 92
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {p2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p2

    .line 102
    invoke-direct {p0, p2}, Ljava/io/FileNotFoundException;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    throw p0

    .line 106
    :cond_4
    invoke-virtual {v1}, Ljava/io/OutputStream;->flush()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 107
    .line 108
    .line 109
    :try_start_6
    invoke-interface {v1}, Ljava/io/Closeable;->close()V

    .line 110
    .line 111
    .line 112
    long-to-double v0, v3

    .line 113
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0

    .line 118
    .line 119
    .line 120
    return-void

    .line 121
    :catchall_2
    move-exception p0

    .line 122
    :try_start_7
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 123
    :catchall_3
    move-exception p2

    .line 124
    :try_start_8
    invoke-static {v1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 125
    .line 126
    .line 127
    throw p2
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_0

    .line 128
    :catch_0
    move-exception p0

    .line 129
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object p2

    .line 133
    if-nez p2, :cond_5

    .line 134
    .line 135
    const-string p2, "concat failed"

    .line 136
    .line 137
    :cond_5
    const-string v0, "concat-failed"

    .line 138
    .line 139
    invoke-interface {p1, v0, p2, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 140
    .line 141
    .line 142
    return-void
.end method

.method private final copyBody(Lcom/dsh/mobile/DownloaderModule$Job;Lqe2;Ljava/io/File;ZJ)V
    .locals 19

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    move-object/from16 v0, p2

    .line 4
    .line 5
    move-wide/from16 v6, p5

    .line 6
    .line 7
    invoke-virtual {v1, v6, v7}, Lcom/dsh/mobile/DownloaderModule$Job;->setWritten(J)V

    .line 8
    .line 9
    .line 10
    iget v2, v0, Lqe2;->a0:I

    .line 11
    .line 12
    iget-object v0, v0, Lqe2;->d0:Lte2;

    .line 13
    .line 14
    const/16 v3, 0xc8

    .line 15
    .line 16
    if-gt v3, v2, :cond_0

    .line 17
    .line 18
    const/16 v3, 0x12c

    .line 19
    .line 20
    if-ge v2, v3, :cond_0

    .line 21
    .line 22
    const/4 v2, 0x1

    .line 23
    move v9, v2

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 v9, 0x0

    .line 26
    :goto_0
    if-eqz v9, :cond_1

    .line 27
    .line 28
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Options;->getMaxBytes()J

    .line 33
    .line 34
    .line 35
    move-result-wide v2

    .line 36
    :goto_1
    move-wide v10, v2

    .line 37
    goto :goto_2

    .line 38
    :cond_1
    const-wide/32 v2, 0x10000

    .line 39
    .line 40
    .line 41
    goto :goto_1

    .line 42
    :goto_2
    if-eqz v0, :cond_2

    .line 43
    .line 44
    invoke-virtual {v0}, Lte2;->contentLength()J

    .line 45
    .line 46
    .line 47
    move-result-wide v2

    .line 48
    goto :goto_3

    .line 49
    :cond_2
    const-wide/16 v2, -0x1

    .line 50
    .line 51
    :goto_3
    const-wide/16 v4, 0x0

    .line 52
    .line 53
    cmp-long v12, v10, v4

    .line 54
    .line 55
    const-string v13, "\u9519\u8bef\u54cd\u5e94\u8d85\u8fc7 64KiB \u4e0a\u9650"

    .line 56
    .line 57
    if-lez v12, :cond_5

    .line 58
    .line 59
    cmp-long v14, v6, v10

    .line 60
    .line 61
    if-gtz v14, :cond_3

    .line 62
    .line 63
    sub-long v14, v10, v6

    .line 64
    .line 65
    cmp-long v2, v2, v14

    .line 66
    .line 67
    if-lez v2, :cond_5

    .line 68
    .line 69
    :cond_3
    if-nez v9, :cond_4

    .line 70
    .line 71
    invoke-static {v13}, Lkk;->r(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_4
    new-instance v0, Lcom/dsh/mobile/DownloaderModule$TooLarge;

    .line 76
    .line 77
    invoke-direct {v0}, Lcom/dsh/mobile/DownloaderModule$TooLarge;-><init>()V

    .line 78
    .line 79
    .line 80
    throw v0

    .line 81
    :cond_5
    if-eqz v0, :cond_6

    .line 82
    .line 83
    invoke-virtual {v0}, Lte2;->source()Ltl;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    :goto_4
    move-object v14, v0

    .line 88
    goto :goto_5

    .line 89
    :cond_6
    const/4 v0, 0x0

    .line 90
    goto :goto_4

    .line 91
    :goto_5
    if-nez v14, :cond_7

    .line 92
    .line 93
    invoke-virtual {v1, v6, v7}, Lcom/dsh/mobile/DownloaderModule$Job;->setWritten(J)V

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :cond_7
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    invoke-virtual {v0}, Lcom/dsh/mobile/DownloaderModule$Options;->getIdleTimeoutMs()J

    .line 102
    .line 103
    .line 104
    move-result-wide v2

    .line 105
    cmp-long v0, v2, v4

    .line 106
    .line 107
    if-lez v0, :cond_8

    .line 108
    .line 109
    invoke-interface {v14}, Lsn2;->timeout()Llx2;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Options;->getIdleTimeoutMs()J

    .line 118
    .line 119
    .line 120
    move-result-wide v2

    .line 121
    sget-object v4, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 122
    .line 123
    invoke-virtual {v0, v2, v3, v4}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 124
    .line 125
    .line 126
    :cond_8
    invoke-virtual/range {p3 .. p3}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    if-eqz v0, :cond_9

    .line 131
    .line 132
    invoke-virtual {v0}, Ljava/io/File;->mkdirs()Z

    .line 133
    .line 134
    .line 135
    :cond_9
    :try_start_0
    new-instance v15, Ljava/io/FileOutputStream;

    .line 136
    .line 137
    move-object/from16 v0, p3

    .line 138
    .line 139
    move/from16 v2, p4

    .line 140
    .line 141
    invoke-direct {v15, v0, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_2

    .line 142
    .line 143
    .line 144
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 145
    .line 146
    .line 147
    move-result-wide v2

    .line 148
    invoke-virtual {v1, v6, v7}, Lcom/dsh/mobile/DownloaderModule$Job;->setWritten(J)V

    .line 149
    .line 150
    .line 151
    const/high16 v0, 0x10000

    .line 152
    .line 153
    :try_start_1
    new-array v0, v0, [B

    .line 154
    .line 155
    move-wide v4, v6

    .line 156
    :goto_6
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 157
    .line 158
    .line 159
    move-result-object v16

    .line 160
    invoke-virtual/range {v16 .. v16}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 161
    .line 162
    .line 163
    move-result v16

    .line 164
    if-nez v16, :cond_e

    .line 165
    .line 166
    invoke-interface {v14, v0}, Ltl;->read([B)I

    .line 167
    .line 168
    .line 169
    move-result v8

    .line 170
    move-wide/from16 p3, v2

    .line 171
    .line 172
    const/4 v2, -0x1

    .line 173
    if-eq v8, v2, :cond_d

    .line 174
    .line 175
    if-lez v8, :cond_c

    .line 176
    .line 177
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 182
    .line 183
    .line 184
    move-result v2

    .line 185
    if-nez v2, :cond_e

    .line 186
    .line 187
    if-lez v12, :cond_b

    .line 188
    .line 189
    int-to-long v2, v8

    .line 190
    sub-long v16, v10, v4

    .line 191
    .line 192
    cmp-long v2, v2, v16

    .line 193
    .line 194
    if-lez v2, :cond_b

    .line 195
    .line 196
    if-eqz v9, :cond_a

    .line 197
    .line 198
    new-instance v0, Lcom/dsh/mobile/DownloaderModule$TooLarge;

    .line 199
    .line 200
    invoke-direct {v0}, Lcom/dsh/mobile/DownloaderModule$TooLarge;-><init>()V

    .line 201
    .line 202
    .line 203
    throw v0

    .line 204
    :cond_a
    new-instance v0, Ljava/io/IOException;

    .line 205
    .line 206
    invoke-direct {v0, v13}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 210
    :cond_b
    const/4 v2, 0x0

    .line 211
    :try_start_2
    invoke-virtual {v15, v0, v2, v8}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 212
    .line 213
    .line 214
    int-to-long v2, v8

    .line 215
    add-long/2addr v2, v4

    .line 216
    :try_start_3
    invoke-virtual {v1, v2, v3}, Lcom/dsh/mobile/DownloaderModule$Job;->setWritten(J)V

    .line 217
    .line 218
    .line 219
    move-object/from16 v4, p0

    .line 220
    .line 221
    invoke-direct {v4, v1, v2, v3}, Lcom/dsh/mobile/DownloaderModule;->emitProgress(Lcom/dsh/mobile/DownloaderModule$Job;J)V

    .line 222
    .line 223
    .line 224
    sub-long v4, v2, v6

    .line 225
    .line 226
    move-object v8, v0

    .line 227
    move-wide/from16 v16, v2

    .line 228
    .line 229
    move-object/from16 v0, p0

    .line 230
    .line 231
    move-wide/from16 v2, p3

    .line 232
    .line 233
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/DownloaderModule;->pace(Lcom/dsh/mobile/DownloaderModule$Job;JJ)Z

    .line 234
    .line 235
    .line 236
    move-result v4

    .line 237
    if-eqz v4, :cond_e

    .line 238
    .line 239
    move-object/from16 v1, p1

    .line 240
    .line 241
    move-object v0, v8

    .line 242
    move-wide/from16 v4, v16

    .line 243
    .line 244
    goto :goto_6

    .line 245
    :catch_0
    move-exception v0

    .line 246
    new-instance v1, Lcom/dsh/mobile/DownloaderModule$WriteFailed;

    .line 247
    .line 248
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule$WriteFailed;-><init>(Ljava/lang/Throwable;)V

    .line 249
    .line 250
    .line 251
    throw v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 252
    :cond_c
    move-object/from16 v1, p1

    .line 253
    .line 254
    move-wide/from16 v2, p3

    .line 255
    .line 256
    goto :goto_6

    .line 257
    :cond_d
    :try_start_4
    invoke-virtual {v15}, Ljava/io/OutputStream;->flush()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 258
    .line 259
    .line 260
    :cond_e
    invoke-virtual {v15}, Ljava/io/FileOutputStream;->close()V

    .line 261
    .line 262
    .line 263
    return-void

    .line 264
    :catch_1
    move-exception v0

    .line 265
    :try_start_5
    new-instance v1, Lcom/dsh/mobile/DownloaderModule$WriteFailed;

    .line 266
    .line 267
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule$WriteFailed;-><init>(Ljava/lang/Throwable;)V

    .line 268
    .line 269
    .line 270
    throw v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 271
    :catchall_0
    move-exception v0

    .line 272
    move-object v1, v0

    .line 273
    :try_start_6
    throw v1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 274
    :catchall_1
    move-exception v0

    .line 275
    invoke-static {v15, v1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 276
    .line 277
    .line 278
    throw v0

    .line 279
    :catch_2
    move-exception v0

    .line 280
    new-instance v1, Lcom/dsh/mobile/DownloaderModule$WriteFailed;

    .line 281
    .line 282
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule$WriteFailed;-><init>(Ljava/lang/Throwable;)V

    .line 283
    .line 284
    .line 285
    throw v1
.end method

.method private final copyBytes(Lcom/facebook/react/bridge/ArrayBuffer;)[B
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ArrayBuffer;->getSize()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    new-array v0, p0, [B

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/facebook/react/bridge/ArrayBuffer;->getBytes()Ljava/nio/ByteBuffer;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-virtual {p1, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1, p0}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 23
    .line 24
    .line 25
    return-object v0
.end method

.method private static final copyFile$lambda$0(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 7

    .line 1
    const-string v0, "no such file: "

    .line 2
    .line 3
    :try_start_0
    new-instance v1, Ljava/io/File;

    .line 4
    .line 5
    invoke-direct {v1, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    if-eqz v2, :cond_2

    .line 13
    .line 14
    new-instance p0, Ljava/io/File;

    .line 15
    .line 16
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Ljava/io/File;->mkdirs()Z

    .line 26
    .line 27
    .line 28
    :cond_0
    const/high16 p1, 0x10000

    .line 29
    .line 30
    new-array p1, p1, [B

    .line 31
    .line 32
    new-instance v0, Ljava/io/FileInputStream;

    .line 33
    .line 34
    invoke-direct {v0, v1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 35
    .line 36
    .line 37
    :try_start_1
    new-instance v1, Ljava/io/FileOutputStream;

    .line 38
    .line 39
    const/4 v2, 0x0

    .line 40
    invoke-direct {v1, p0, v2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 41
    .line 42
    .line 43
    const-wide/16 v3, 0x0

    .line 44
    .line 45
    :goto_0
    :try_start_2
    invoke-virtual {v0, p1}, Ljava/io/FileInputStream;->read([B)I

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-lez p0, :cond_1

    .line 50
    .line 51
    invoke-virtual {v1, p1, v2, p0}, Ljava/io/FileOutputStream;->write([BII)V

    .line 52
    .line 53
    .line 54
    int-to-long v5, p0

    .line 55
    add-long/2addr v3, v5

    .line 56
    goto :goto_0

    .line 57
    :cond_1
    invoke-virtual {v1}, Ljava/io/OutputStream;->flush()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 58
    .line 59
    .line 60
    :try_start_3
    invoke-interface {v1}, Ljava/io/Closeable;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 61
    .line 62
    .line 63
    :try_start_4
    invoke-interface {v0}, Ljava/io/Closeable;->close()V

    .line 64
    .line 65
    .line 66
    long-to-double p0, v3

    .line 67
    invoke-static {p0, p1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :catchall_0
    move-exception p0

    .line 76
    :try_start_5
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 77
    :catchall_1
    move-exception p1

    .line 78
    :try_start_6
    invoke-static {v1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 79
    .line 80
    .line 81
    throw p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 82
    :catchall_2
    move-exception p0

    .line 83
    :try_start_7
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 84
    :catchall_3
    move-exception p1

    .line 85
    :try_start_8
    invoke-static {v0, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 86
    .line 87
    .line 88
    throw p1

    .line 89
    :cond_2
    new-instance p1, Ljava/io/FileNotFoundException;

    .line 90
    .line 91
    new-instance v1, Ljava/lang/StringBuilder;

    .line 92
    .line 93
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    invoke-direct {p1, p0}, Ljava/io/FileNotFoundException;-><init>(Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    throw p1
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_0

    .line 107
    :catch_0
    move-exception p0

    .line 108
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    if-nez p1, :cond_3

    .line 113
    .line 114
    const-string p1, "copy failed"

    .line 115
    .line 116
    :cond_3
    const-string v0, "copy-failed"

    .line 117
    .line 118
    invoke-interface {p2, v0, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 119
    .line 120
    .line 121
    return-void
.end method

.method public static synthetic d(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/DownloaderModule;->emit$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/DownloaderModule;Lcom/dsh/mobile/DownloaderModule$Job;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->start$lambda$1(Lcom/dsh/mobile/DownloaderModule;Lcom/dsh/mobile/DownloaderModule$Job;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule;->main:Landroid/os/Handler;

    .line 16
    .line 17
    new-instance v1, Ljc;

    .line 18
    .line 19
    const/4 v2, 0x2

    .line 20
    invoke-direct {v1, v0, p1, p2, v2}, Ljc;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private static final emit$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 15
    .line 16
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private final emitProgress(Lcom/dsh/mobile/DownloaderModule$Job;J)V
    .locals 6

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getLastProgressAt()J

    .line 6
    .line 7
    .line 8
    move-result-wide v2

    .line 9
    sub-long v2, v0, v2

    .line 10
    .line 11
    const-wide/16 v4, 0xc8

    .line 12
    .line 13
    cmp-long v2, v2, v4

    .line 14
    .line 15
    if-gez v2, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-virtual {p1, v0, v1}, Lcom/dsh/mobile/DownloaderModule$Job;->setLastProgressAt(J)V

    .line 19
    .line 20
    .line 21
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    const-string v1, "downloadId"

    .line 26
    .line 27
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const-string p1, "bytes"

    .line 35
    .line 36
    long-to-double p2, p2

    .line 37
    invoke-interface {v0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 38
    .line 39
    .line 40
    const-string p1, "dsh.download.progress"

    .line 41
    .line 42
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/DownloaderModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public static synthetic f(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;[B)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/DownloaderModule;->writeBytes$lambda$0(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;[B)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final finishDone(Lcom/dsh/mobile/DownloaderModule$Job;ILqe2;J)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    iget-object v1, p3, Lqe2;->c0:Lh31;

    .line 19
    .line 20
    invoke-virtual {v1}, Lh31;->d()Ljava/util/Set;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eqz v3, :cond_2

    .line 33
    .line 34
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Ljava/lang/String;

    .line 39
    .line 40
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 41
    .line 42
    invoke-virtual {v3, v4}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    iget-object v5, p3, Lqe2;->c0:Lh31;

    .line 50
    .line 51
    invoke-virtual {v5, v3}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    invoke-static {v3}, Lp20;->H(Ljava/util/List;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    check-cast v3, Ljava/lang/String;

    .line 60
    .line 61
    if-nez v3, :cond_1

    .line 62
    .line 63
    const-string v3, ""

    .line 64
    .line 65
    :cond_1
    invoke-interface {v0, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->cleanup(Lcom/dsh/mobile/DownloaderModule$Job;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p3

    .line 76
    invoke-direct {p0, p3, v2}, Lcom/dsh/mobile/DownloaderModule;->forgetPending(Ljava/lang/String;Z)V

    .line 77
    .line 78
    .line 79
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 80
    .line 81
    .line 82
    move-result-object p3

    .line 83
    const-string v1, "downloadId"

    .line 84
    .line 85
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    invoke-interface {p3, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    const-string p1, "status"

    .line 93
    .line 94
    invoke-interface {p3, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 95
    .line 96
    .line 97
    const-string p1, "headers"

    .line 98
    .line 99
    invoke-interface {p3, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 100
    .line 101
    .line 102
    const-string p1, "bytes"

    .line 103
    .line 104
    long-to-double p4, p4

    .line 105
    invoke-interface {p3, p1, p4, p5}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 106
    .line 107
    .line 108
    const-string p1, "dsh.download.done"

    .line 109
    .line 110
    invoke-direct {p0, p1, p3}, Lcom/dsh/mobile/DownloaderModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 111
    .line 112
    .line 113
    return-void
.end method

.method private final finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->cleanup(Lcom/dsh/mobile/DownloaderModule$Job;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Options;->getKeepPartialOnError()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    xor-int/2addr v1, v2

    .line 30
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/DownloaderModule;->forgetPending(Ljava/lang/String;Z)V

    .line 31
    .line 32
    .line 33
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    const-string v1, "downloadId"

    .line 38
    .line 39
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    const-string v1, "code"

    .line 47
    .line 48
    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const-string p2, "message"

    .line 52
    .line 53
    invoke-interface {v0, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    if-nez p4, :cond_1

    .line 57
    .line 58
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getStatus()I

    .line 59
    .line 60
    .line 61
    move-result p4

    .line 62
    :cond_1
    const-string p2, "status"

    .line 63
    .line 64
    invoke-interface {v0, p2, p4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 65
    .line 66
    .line 67
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 68
    .line 69
    .line 70
    move-result-object p2

    .line 71
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getResponseHeaders()Ljava/util/Map;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 84
    .line 85
    .line 86
    move-result p3

    .line 87
    if-eqz p3, :cond_2

    .line 88
    .line 89
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p3

    .line 93
    check-cast p3, Ljava/util/Map$Entry;

    .line 94
    .line 95
    invoke-interface {p3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p4

    .line 99
    check-cast p4, Ljava/lang/String;

    .line 100
    .line 101
    invoke-interface {p3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p3

    .line 105
    check-cast p3, Ljava/lang/String;

    .line 106
    .line 107
    invoke-interface {p2, p4, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_2
    const-string p1, "headers"

    .line 112
    .line 113
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 114
    .line 115
    .line 116
    const-string p1, "bytes"

    .line 117
    .line 118
    long-to-double p2, p5

    .line 119
    invoke-interface {v0, p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 120
    .line 121
    .line 122
    const-string p1, "dsh.download.error"

    .line 123
    .line 124
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/DownloaderModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 125
    .line 126
    .line 127
    return-void
.end method

.method private final forgetPending(Ljava/lang/String;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p1, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule;->persistPending()V

    .line 12
    .line 13
    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    :try_start_0
    new-instance p0, Ljava/io/File;

    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getTempPath()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/io/File;->delete()Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    :catch_0
    :cond_0
    return-void
.end method

.method public static synthetic g(Lcom/facebook/react/bridge/ReadableArray;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p1, p2, p0}, Lcom/dsh/mobile/DownloaderModule;->concatParts$lambda$0(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final isBridgeTempName(Ljava/lang/String;)Z
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    const/4 v1, 0x6

    .line 7
    if-le p0, v1, :cond_2

    .line 8
    .line 9
    const-string p0, "."

    .line 10
    .line 11
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eqz p0, :cond_2

    .line 16
    .line 17
    const-string p0, ".part"

    .line 18
    .line 19
    invoke-static {p1, p0, v0}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-eqz p0, :cond_2

    .line 24
    .line 25
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    add-int/lit8 p0, p0, -0x5

    .line 30
    .line 31
    const/4 v2, 0x1

    .line 32
    invoke-virtual {p1, v2, p0}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    const/16 p1, 0x2e

    .line 37
    .line 38
    invoke-static {p0, p1, v0, v1}, Lrq2;->z(Ljava/lang/CharSequence;CII)I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    if-lez p1, :cond_2

    .line 43
    .line 44
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    sub-int/2addr v1, v2

    .line 49
    if-eq p1, v1, :cond_2

    .line 50
    .line 51
    invoke-virtual {p0, v0, p1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    add-int/2addr p1, v2

    .line 56
    invoke-virtual {p0, p1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    move p1, v0

    .line 61
    :goto_0
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    const/16 v4, 0x5c

    .line 66
    .line 67
    const/16 v5, 0x2f

    .line 68
    .line 69
    if-ge p1, v3, :cond_0

    .line 70
    .line 71
    invoke-virtual {v1, p1}, Ljava/lang/String;->charAt(I)C

    .line 72
    .line 73
    .line 74
    move-result v3

    .line 75
    if-eq v3, v5, :cond_2

    .line 76
    .line 77
    if-eq v3, v4, :cond_2

    .line 78
    .line 79
    add-int/lit8 p1, p1, 0x1

    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_0
    move p1, v0

    .line 83
    :goto_1
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    if-ge p1, v1, :cond_1

    .line 88
    .line 89
    invoke-virtual {p0, p1}, Ljava/lang/String;->charAt(I)C

    .line 90
    .line 91
    .line 92
    move-result v1

    .line 93
    if-eq v1, v5, :cond_2

    .line 94
    .line 95
    if-eq v1, v4, :cond_2

    .line 96
    .line 97
    add-int/lit8 p1, p1, 0x1

    .line 98
    .line 99
    goto :goto_1

    .line 100
    :cond_1
    return v2

    .line 101
    :cond_2
    return v0
.end method

.method private final loadPending()V
    .locals 13

    .line 1
    :try_start_0
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "dsh_downloader"

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    invoke-virtual {v0, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    const-string v1, "pending.v1"

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-interface {v0, v1, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_3

    .line 20
    .line 21
    new-instance v1, Lorg/json/JSONArray;

    .line 22
    .line 23
    invoke-direct {v1, v0}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Lorg/json/JSONArray;->length()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    :goto_0
    if-ge v2, v0, :cond_3

    .line 31
    .line 32
    invoke-virtual {v1, v2}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    if-eqz v3, :cond_2

    .line 37
    .line 38
    const-string v4, "id"

    .line 39
    .line 40
    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v6

    .line 44
    const-string v4, "destPath"

    .line 45
    .line 46
    invoke-virtual {v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v7

    .line 50
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 54
    .line 55
    .line 56
    move-result v4

    .line 57
    if-eqz v4, :cond_2

    .line 58
    .line 59
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 63
    .line 64
    .line 65
    move-result v4

    .line 66
    if-eqz v4, :cond_2

    .line 67
    .line 68
    iget-object v4, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 69
    .line 70
    const-string v5, "tempPath"

    .line 71
    .line 72
    invoke-virtual {v3, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 77
    .line 78
    .line 79
    move-result v8

    .line 80
    if-nez v8, :cond_0

    .line 81
    .line 82
    invoke-direct {p0, v6, v7}, Lcom/dsh/mobile/DownloaderModule;->tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v5

    .line 86
    :cond_0
    move-object v8, v5

    .line 87
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    const-string v5, "expectedBytes"

    .line 91
    .line 92
    const-wide/16 v9, 0x0

    .line 93
    .line 94
    invoke-virtual {v3, v5, v9, v10}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 95
    .line 96
    .line 97
    move-result-wide v11

    .line 98
    cmp-long v3, v11, v9

    .line 99
    .line 100
    if-ltz v3, :cond_1

    .line 101
    .line 102
    move-wide v9, v11

    .line 103
    :cond_1
    new-instance v5, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 104
    .line 105
    invoke-direct/range {v5 .. v10}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V

    .line 106
    .line 107
    .line 108
    invoke-interface {v4, v6, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 109
    .line 110
    .line 111
    :cond_2
    add-int/lit8 v2, v2, 0x1

    .line 112
    .line 113
    goto :goto_0

    .line 114
    :catchall_0
    :cond_3
    return-void
.end method

.method private final messageOf(Ljava/lang/Throwable;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    if-nez p0, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :cond_0
    return-object p0

    .line 30
    :cond_1
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    if-nez p0, :cond_2

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :cond_2
    return-object p0
.end method

.method private final pace(Lcom/dsh/mobile/DownloaderModule$Job;JJ)Z
    .locals 8

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Options;->getBytesPerSecond()D

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    const-wide/16 v2, 0x0

    .line 10
    .line 11
    cmpg-double p0, v0, v2

    .line 12
    .line 13
    if-gtz p0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    :goto_0
    xor-int/lit8 p0, p0, 0x1

    .line 24
    .line 25
    return p0

    .line 26
    :cond_0
    long-to-double p4, p4

    .line 27
    const-wide v4, 0x408f400000000000L    # 1000.0

    .line 28
    .line 29
    .line 30
    .line 31
    .line 32
    mul-double/2addr p4, v4

    .line 33
    div-double/2addr p4, v0

    .line 34
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 35
    .line 36
    .line 37
    move-result-wide v0

    .line 38
    sub-long/2addr v0, p2

    .line 39
    long-to-double p2, v0

    .line 40
    const-wide v0, 0x412e848000000000L    # 1000000.0

    .line 41
    .line 42
    .line 43
    .line 44
    .line 45
    div-double/2addr p2, v0

    .line 46
    sub-double/2addr p4, p2

    .line 47
    :goto_1
    cmpl-double p0, p4, v2

    .line 48
    .line 49
    if-lez p0, :cond_3

    .line 50
    .line 51
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    const/4 p2, 0x0

    .line 60
    if-eqz p0, :cond_1

    .line 61
    .line 62
    return p2

    .line 63
    :cond_1
    const-wide/high16 v0, 0x4069000000000000L    # 200.0

    .line 64
    .line 65
    invoke-static {p4, p5, v0, v1}, Ljava/lang/Math;->min(DD)D

    .line 66
    .line 67
    .line 68
    move-result-wide v0

    .line 69
    double-to-long v4, v0

    .line 70
    const-wide/16 v6, 0x1

    .line 71
    .line 72
    cmp-long p0, v4, v6

    .line 73
    .line 74
    if-gez p0, :cond_2

    .line 75
    .line 76
    move-wide v4, v6

    .line 77
    :cond_2
    :try_start_0
    invoke-static {v4, v5}, Ljava/lang/Thread;->sleep(J)V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    .line 79
    .line 80
    sub-double/2addr p4, v0

    .line 81
    goto :goto_1

    .line 82
    :catch_0
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 87
    .line 88
    .line 89
    return p2

    .line 90
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 95
    .line 96
    .line 97
    move-result p0

    .line 98
    goto :goto_0
.end method

.method private final parseOptions(Ljava/lang/String;)Lcom/dsh/mobile/DownloaderModule$Options;
    .locals 22

    .line 1
    new-instance v0, Lorg/json/JSONObject;

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    new-instance v5, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    const-string v1, "headers"

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const-string v2, ""

    .line 20
    .line 21
    if-eqz v1, :cond_4

    .line 22
    .line 23
    invoke-virtual {v1}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    :cond_0
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    if-eqz v4, :cond_4

    .line 32
    .line 33
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    check-cast v4, Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {v1, v4, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v6

    .line 43
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 47
    .line 48
    .line 49
    move-result v7

    .line 50
    if-eqz v7, :cond_0

    .line 51
    .line 52
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    sget-object v7, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 56
    .line 57
    invoke-virtual {v4, v7}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v7}, Ljava/lang/String;->hashCode()I

    .line 65
    .line 66
    .line 67
    move-result v8

    .line 68
    const v9, -0x4384d946

    .line 69
    .line 70
    .line 71
    if-eq v8, v9, :cond_2

    .line 72
    .line 73
    const v9, -0x2e3b8122

    .line 74
    .line 75
    .line 76
    if-eq v8, v9, :cond_1

    .line 77
    .line 78
    const v9, 0x30f5a8

    .line 79
    .line 80
    .line 81
    if-ne v8, v9, :cond_3

    .line 82
    .line 83
    const-string v8, "host"

    .line 84
    .line 85
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v7

    .line 89
    if-nez v7, :cond_0

    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_1
    const-string v8, "connection"

    .line 93
    .line 94
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v7

    .line 98
    if-nez v7, :cond_0

    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_2
    const-string v8, "content-length"

    .line 102
    .line 103
    invoke-virtual {v7, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v7

    .line 107
    if-nez v7, :cond_0

    .line 108
    .line 109
    :cond_3
    :goto_1
    new-instance v7, Li12;

    .line 110
    .line 111
    invoke-direct {v7, v4, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :cond_4
    const-string v1, "maxBytes"

    .line 119
    .line 120
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    const-wide/16 v3, 0x0

    .line 125
    .line 126
    const-wide/16 v6, 0x0

    .line 127
    .line 128
    if-eqz v1, :cond_7

    .line 129
    .line 130
    sget-object v8, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 131
    .line 132
    invoke-virtual {v1, v8}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 133
    .line 134
    .line 135
    move-result v8

    .line 136
    if-nez v8, :cond_7

    .line 137
    .line 138
    instance-of v8, v1, Ljava/lang/Number;

    .line 139
    .line 140
    const/4 v9, 0x0

    .line 141
    const-string v10, "maxBytes \u5fc5\u987b\u662f\u6b63\u6574\u6570"

    .line 142
    .line 143
    if-eqz v8, :cond_6

    .line 144
    .line 145
    check-cast v1, Ljava/lang/Number;

    .line 146
    .line 147
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 148
    .line 149
    .line 150
    move-result-wide v11

    .line 151
    invoke-static {v11, v12}, Ljava/lang/Math;->abs(D)D

    .line 152
    .line 153
    .line 154
    move-result-wide v13

    .line 155
    const-wide v15, 0x7fefffffffffffffL    # Double.MAX_VALUE

    .line 156
    .line 157
    .line 158
    .line 159
    .line 160
    cmpg-double v1, v13, v15

    .line 161
    .line 162
    if-gtz v1, :cond_5

    .line 163
    .line 164
    cmpl-double v1, v11, v3

    .line 165
    .line 166
    if-lez v1, :cond_5

    .line 167
    .line 168
    const-wide v13, 0x433fffffffffffffL    # 9.007199254740991E15

    .line 169
    .line 170
    .line 171
    .line 172
    .line 173
    cmpg-double v1, v11, v13

    .line 174
    .line 175
    if-gtz v1, :cond_5

    .line 176
    .line 177
    double-to-long v13, v11

    .line 178
    long-to-double v13, v13

    .line 179
    cmpg-double v1, v13, v11

    .line 180
    .line 181
    if-nez v1, :cond_5

    .line 182
    .line 183
    double-to-long v8, v11

    .line 184
    move-wide v15, v8

    .line 185
    goto :goto_2

    .line 186
    :cond_5
    invoke-static {v10}, Lkk;->h(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    return-object v9

    .line 190
    :cond_6
    invoke-static {v10}, Lkk;->h(Ljava/lang/String;)V

    .line 191
    .line 192
    .line 193
    return-object v9

    .line 194
    :cond_7
    move-wide v15, v6

    .line 195
    :goto_2
    const-string v1, "downloadId"

    .line 196
    .line 197
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 202
    .line 203
    .line 204
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 205
    .line 206
    .line 207
    move-result-object v1

    .line 208
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v1

    .line 212
    const-string v8, "url"

    .line 213
    .line 214
    invoke-virtual {v0, v8, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v8

    .line 218
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 219
    .line 220
    .line 221
    const-string v9, "destPath"

    .line 222
    .line 223
    invoke-virtual {v0, v9, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object v9

    .line 227
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 228
    .line 229
    .line 230
    const-string v10, "body"

    .line 231
    .line 232
    invoke-virtual {v0, v10, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 233
    .line 234
    .line 235
    move-result-object v2

    .line 236
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 237
    .line 238
    .line 239
    const-string v10, "method"

    .line 240
    .line 241
    const-string v11, "POST"

    .line 242
    .line 243
    invoke-virtual {v0, v10, v11}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v10

    .line 247
    invoke-static {v10}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 248
    .line 249
    .line 250
    move-result v12

    .line 251
    if-nez v12, :cond_8

    .line 252
    .line 253
    move-object v11, v10

    .line 254
    :cond_8
    const-string v10, "idleTimeoutMs"

    .line 255
    .line 256
    const-wide/16 v12, 0x3a98

    .line 257
    .line 258
    invoke-virtual {v0, v10, v12, v13}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 259
    .line 260
    .line 261
    move-result-wide v12

    .line 262
    cmp-long v10, v12, v6

    .line 263
    .line 264
    if-gez v10, :cond_9

    .line 265
    .line 266
    move-wide v12, v6

    .line 267
    :cond_9
    const-string v10, "totalTimeoutMs"

    .line 268
    .line 269
    move-wide/from16 p0, v6

    .line 270
    .line 271
    const-wide/32 v6, 0x1d4c0

    .line 272
    .line 273
    .line 274
    invoke-virtual {v0, v10, v6, v7}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 275
    .line 276
    .line 277
    move-result-wide v6

    .line 278
    cmp-long v10, v6, p0

    .line 279
    .line 280
    if-gez v10, :cond_a

    .line 281
    .line 282
    move-wide/from16 v6, p0

    .line 283
    .line 284
    :cond_a
    const-string v10, "maxAttempts"

    .line 285
    .line 286
    const/4 v14, 0x1

    .line 287
    invoke-virtual {v0, v10, v14}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 288
    .line 289
    .line 290
    move-result v10

    .line 291
    if-lt v10, v14, :cond_b

    .line 292
    .line 293
    move v14, v10

    .line 294
    :cond_b
    const-string v10, "rangeResume"

    .line 295
    .line 296
    const/4 v3, 0x0

    .line 297
    invoke-virtual {v0, v10, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 298
    .line 299
    .line 300
    move-result v4

    .line 301
    const-string v10, "keepPartialOnError"

    .line 302
    .line 303
    invoke-virtual {v0, v10, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 304
    .line 305
    .line 306
    move-result v3

    .line 307
    const-string v10, "bytesPerSecond"

    .line 308
    .line 309
    move-object/from16 v17, v1

    .line 310
    .line 311
    move-object/from16 v18, v2

    .line 312
    .line 313
    const-wide/16 v1, 0x0

    .line 314
    .line 315
    invoke-virtual {v0, v10, v1, v2}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D

    .line 316
    .line 317
    .line 318
    move-result-wide v0

    .line 319
    move-wide/from16 v19, v6

    .line 320
    .line 321
    move-object v7, v11

    .line 322
    move-wide/from16 v10, v19

    .line 323
    .line 324
    move-object/from16 v2, v17

    .line 325
    .line 326
    move-object/from16 v6, v18

    .line 327
    .line 328
    move-wide/from16 v17, v0

    .line 329
    .line 330
    new-instance v1, Lcom/dsh/mobile/DownloaderModule$Options;

    .line 331
    .line 332
    move/from16 v19, v14

    .line 333
    .line 334
    move v14, v3

    .line 335
    move-object v3, v8

    .line 336
    move-wide/from16 v20, v12

    .line 337
    .line 338
    move v13, v4

    .line 339
    move-object v4, v9

    .line 340
    move-wide/from16 v8, v20

    .line 341
    .line 342
    move/from16 v12, v19

    .line 343
    .line 344
    invoke-direct/range {v1 .. v18}, Lcom/dsh/mobile/DownloaderModule$Options;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;JJIZZJD)V

    .line 345
    .line 346
    .line 347
    return-object v1
.end method

.method private final persistPending()V
    .locals 7

    .line 1
    :try_start_0
    new-instance v0, Lorg/json/JSONArray;

    .line 2
    .line 3
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-interface {v1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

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
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    check-cast v2, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 30
    .line 31
    new-instance v3, Lorg/json/JSONObject;

    .line 32
    .line 33
    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    .line 34
    .line 35
    .line 36
    const-string v4, "id"

    .line 37
    .line 38
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getId()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v5

    .line 42
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    const-string v4, "destPath"

    .line 47
    .line 48
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getDestPath()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v5

    .line 52
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    const-string v4, "tempPath"

    .line 57
    .line 58
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getTempPath()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    const-string v4, "expectedBytes"

    .line 67
    .line 68
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getExpectedBytes()J

    .line 69
    .line 70
    .line 71
    move-result-wide v5

    .line 72
    invoke-virtual {v3, v4, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v0, v2}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_0
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    const-string v1, "dsh_downloader"

    .line 85
    .line 86
    const/4 v2, 0x0

    .line 87
    invoke-virtual {p0, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    const-string v1, "pending.v1"

    .line 96
    .line 97
    invoke-virtual {v0}, Lorg/json/JSONArray;->toString()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    invoke-interface {p0, v1, v0}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 106
    .line 107
    .line 108
    :catchall_0
    return-void
.end method

.method private final promoteTemp(Ljava/io/File;Ljava/io/File;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/io/File;->isFile()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/io/File;->mkdirs()Z

    .line 14
    .line 15
    .line 16
    :cond_0
    invoke-virtual {p2}, Ljava/io/File;->exists()Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-eqz p0, :cond_1

    .line 21
    .line 22
    invoke-virtual {p2}, Ljava/io/File;->delete()Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-nez p0, :cond_1

    .line 27
    .line 28
    const-string p0, "\u6b63\u5f0f\u76ee\u6807\u65e0\u6cd5\u8986\u76d6"

    .line 29
    .line 30
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    invoke-virtual {p1, p2}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    if-nez p0, :cond_2

    .line 39
    .line 40
    new-instance p0, Ljava/io/FileInputStream;

    .line 41
    .line 42
    invoke-direct {p0, p1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 43
    .line 44
    .line 45
    :try_start_0
    new-instance v0, Ljava/io/FileOutputStream;

    .line 46
    .line 47
    const/4 v1, 0x0

    .line 48
    invoke-direct {v0, p2, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 49
    .line 50
    .line 51
    const/16 p2, 0x2000

    .line 52
    .line 53
    :try_start_1
    invoke-static {p0, v0, p2}, Lcw3;->a(Ljava/io/InputStream;Ljava/io/OutputStream;I)J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    .line 55
    .line 56
    :try_start_2
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 57
    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/io/FileInputStream;->close()V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1}, Ljava/io/File;->delete()Z

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :catchall_0
    move-exception p1

    .line 67
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 68
    :catchall_1
    move-exception p2

    .line 69
    :try_start_4
    invoke-static {v0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 70
    .line 71
    .line 72
    throw p2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 73
    :catchall_2
    move-exception p1

    .line 74
    :try_start_5
    throw p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 75
    :catchall_3
    move-exception p2

    .line 76
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 77
    .line 78
    .line 79
    throw p2

    .line 80
    :cond_2
    return-void

    .line 81
    :cond_3
    const-string p0, "\u4e0b\u8f7d\u4e34\u65f6\u6587\u4ef6\u4e22\u5931"

    .line 82
    .line 83
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    return-void
.end method

.method private final runDownload(Lcom/dsh/mobile/DownloaderModule$Job;)V
    .locals 26

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 6
    .line 7
    .line 8
    move-result-object v8

    .line 9
    new-instance v9, Ljava/io/File;

    .line 10
    .line 11
    invoke-virtual {v8}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-direct {v9, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    new-instance v4, Ljava/io/File;

    .line 19
    .line 20
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {v8}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-direct {v1, v0, v3}, Lcom/dsh/mobile/DownloaderModule;->tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-direct {v4, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v8}, Lcom/dsh/mobile/DownloaderModule$Options;->getRangeResume()Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    const/4 v10, 0x1

    .line 40
    move v11, v0

    .line 41
    move v12, v10

    .line 42
    :goto_0
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-nez v0, :cond_13

    .line 51
    .line 52
    const-wide/16 v5, 0x0

    .line 53
    .line 54
    if-eqz v11, :cond_0

    .line 55
    .line 56
    if-le v12, v10, :cond_0

    .line 57
    .line 58
    invoke-virtual {v4}, Ljava/io/File;->isFile()Z

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-eqz v0, :cond_0

    .line 63
    .line 64
    invoke-virtual {v4}, Ljava/io/File;->length()J

    .line 65
    .line 66
    .line 67
    move-result-wide v13

    .line 68
    goto :goto_1

    .line 69
    :cond_0
    move-wide v13, v5

    .line 70
    :goto_1
    cmp-long v0, v13, v5

    .line 71
    .line 72
    const/4 v15, 0x0

    .line 73
    if-lez v0, :cond_1

    .line 74
    .line 75
    move v0, v10

    .line 76
    goto :goto_2

    .line 77
    :cond_1
    move v0, v15

    .line 78
    :goto_2
    invoke-virtual {v2, v15}, Lcom/dsh/mobile/DownloaderModule$Job;->setStatus(I)V

    .line 79
    .line 80
    .line 81
    sget-object v3, Lwk0;->W:Lwk0;

    .line 82
    .line 83
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/DownloaderModule$Job;->setResponseHeaders(Ljava/util/Map;)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v2, v13, v14}, Lcom/dsh/mobile/DownloaderModule$Job;->setWritten(J)V

    .line 87
    .line 88
    .line 89
    iget-object v3, v1, Lcom/dsh/mobile/DownloaderModule;->client:Loy1;

    .line 90
    .line 91
    invoke-direct {v1, v2, v0, v13, v14}, Lcom/dsh/mobile/DownloaderModule;->buildRequest(Lcom/dsh/mobile/DownloaderModule$Job;ZJ)Lgd2;

    .line 92
    .line 93
    .line 94
    move-result-object v7

    .line 95
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    new-instance v10, Ljb2;

    .line 102
    .line 103
    invoke-direct {v10, v3, v7, v15}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v2, v10}, Lcom/dsh/mobile/DownloaderModule$Job;->setCall(Lvm;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 110
    .line 111
    .line 112
    move-result-object v3

    .line 113
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v3, :cond_2

    .line 118
    .line 119
    invoke-virtual {v10}, Ljb2;->c()V

    .line 120
    .line 121
    .line 122
    return-void

    .line 123
    :cond_2
    new-instance v3, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 124
    .line 125
    const/4 v7, 0x1

    .line 126
    invoke-direct {v3, v7}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 127
    .line 128
    .line 129
    move-wide/from16 v16, v5

    .line 130
    .line 131
    iget-object v5, v1, Lcom/dsh/mobile/DownloaderModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 132
    .line 133
    new-instance v6, Lv5;

    .line 134
    .line 135
    const/16 v7, 0x19

    .line 136
    .line 137
    invoke-direct {v6, v3, v10, v7}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 138
    .line 139
    .line 140
    move-object/from16 v18, v8

    .line 141
    .line 142
    const-wide/16 v7, 0x78

    .line 143
    .line 144
    sget-object v15, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 145
    .line 146
    invoke-interface {v5, v6, v7, v8, v15}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 147
    .line 148
    .line 149
    move-result-object v8

    .line 150
    :try_start_0
    invoke-virtual {v10}, Ljb2;->e()Lqe2;

    .line 151
    .line 152
    .line 153
    move-result-object v5
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_f

    .line 154
    const/4 v6, 0x0

    .line 155
    :try_start_1
    invoke-virtual {v3, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 156
    .line 157
    .line 158
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 159
    .line 160
    .line 161
    iget v6, v5, Lqe2;->a0:I

    .line 162
    .line 163
    invoke-virtual {v2, v6}, Lcom/dsh/mobile/DownloaderModule$Job;->setStatus(I)V

    .line 164
    .line 165
    .line 166
    iget-object v7, v5, Lqe2;->c0:Lh31;

    .line 167
    .line 168
    invoke-virtual {v7}, Lh31;->d()Ljava/util/Set;

    .line 169
    .line 170
    .line 171
    move-result-object v7

    .line 172
    const/16 v15, 0xa

    .line 173
    .line 174
    invoke-static {v7, v15}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 175
    .line 176
    .line 177
    move-result v15

    .line 178
    invoke-static {v15}, Lfp1;->d(I)I

    .line 179
    .line 180
    .line 181
    move-result v15

    .line 182
    move/from16 v19, v0

    .line 183
    .line 184
    const/16 v0, 0x10

    .line 185
    .line 186
    if-ge v15, v0, :cond_3

    .line 187
    .line 188
    move v15, v0

    .line 189
    :cond_3
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 190
    .line 191
    invoke-direct {v0, v15}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 192
    .line 193
    .line 194
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 195
    .line 196
    .line 197
    move-result-object v7

    .line 198
    :goto_3
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 199
    .line 200
    .line 201
    move-result v15
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_c

    .line 202
    if-eqz v15, :cond_5

    .line 203
    .line 204
    :try_start_2
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object v15

    .line 208
    check-cast v15, Ljava/lang/String;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 209
    .line 210
    move-object/from16 v20, v3

    .line 211
    .line 212
    :try_start_3
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 213
    .line 214
    invoke-virtual {v15, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v3

    .line 218
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 219
    .line 220
    .line 221
    move-object/from16 v21, v4

    .line 222
    .line 223
    :try_start_4
    iget-object v4, v5, Lqe2;->c0:Lh31;

    .line 224
    .line 225
    invoke-virtual {v4, v15}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 226
    .line 227
    .line 228
    move-result-object v4

    .line 229
    invoke-static {v4}, Lp20;->H(Ljava/util/List;)Ljava/lang/Object;

    .line 230
    .line 231
    .line 232
    move-result-object v4

    .line 233
    check-cast v4, Ljava/lang/String;

    .line 234
    .line 235
    if-nez v4, :cond_4

    .line 236
    .line 237
    const-string v4, ""

    .line 238
    .line 239
    :cond_4
    invoke-interface {v0, v3, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 240
    .line 241
    .line 242
    move-object/from16 v3, v20

    .line 243
    .line 244
    move-object/from16 v4, v21

    .line 245
    .line 246
    goto :goto_3

    .line 247
    :catchall_0
    move-exception v0

    .line 248
    :goto_4
    move-object/from16 v21, v4

    .line 249
    .line 250
    :goto_5
    move-object v3, v0

    .line 251
    move-object v14, v5

    .line 252
    move-object/from16 v13, v20

    .line 253
    .line 254
    move-object/from16 v15, v21

    .line 255
    .line 256
    const/16 v16, 0x1

    .line 257
    .line 258
    goto/16 :goto_f

    .line 259
    .line 260
    :catchall_1
    move-exception v0

    .line 261
    move-object/from16 v20, v3

    .line 262
    .line 263
    goto :goto_4

    .line 264
    :cond_5
    move-object/from16 v20, v3

    .line 265
    .line 266
    move-object/from16 v21, v4

    .line 267
    .line 268
    :try_start_5
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/DownloaderModule$Job;->setResponseHeaders(Ljava/util/Map;)V

    .line 269
    .line 270
    .line 271
    iget-object v0, v5, Lqe2;->d0:Lte2;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_b

    .line 272
    .line 273
    if-eqz v0, :cond_6

    .line 274
    .line 275
    :try_start_6
    invoke-virtual {v0}, Lte2;->contentLength()J

    .line 276
    .line 277
    .line 278
    move-result-wide v3

    .line 279
    goto :goto_6

    .line 280
    :cond_6
    const-wide/16 v3, -0x1

    .line 281
    .line 282
    :goto_6
    cmp-long v0, v3, v16

    .line 283
    .line 284
    if-lez v0, :cond_8

    .line 285
    .line 286
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getExpectedBytes()J

    .line 287
    .line 288
    .line 289
    move-result-wide v22

    .line 290
    cmp-long v0, v3, v22

    .line 291
    .line 292
    if-eqz v0, :cond_8

    .line 293
    .line 294
    invoke-virtual {v2, v3, v4}, Lcom/dsh/mobile/DownloaderModule$Job;->setExpectedBytes(J)V

    .line 295
    .line 296
    .line 297
    iget-object v0, v1, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 298
    .line 299
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v7

    .line 303
    invoke-virtual {v0, v7}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object v0

    .line 307
    check-cast v0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 308
    .line 309
    if-eqz v0, :cond_7

    .line 310
    .line 311
    invoke-virtual {v0, v3, v4}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->setExpectedBytes(J)V

    .line 312
    .line 313
    .line 314
    :cond_7
    invoke-direct {v1}, Lcom/dsh/mobile/DownloaderModule;->persistPending()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 315
    .line 316
    .line 317
    goto :goto_7

    .line 318
    :catchall_2
    move-exception v0

    .line 319
    goto :goto_5

    .line 320
    :cond_8
    :goto_7
    const/16 v0, 0xc8

    .line 321
    .line 322
    if-lt v6, v0, :cond_d

    .line 323
    .line 324
    const/16 v0, 0x12c

    .line 325
    .line 326
    if-ge v6, v0, :cond_d

    .line 327
    .line 328
    const/16 v0, 0xce

    .line 329
    .line 330
    if-eqz v19, :cond_9

    .line 331
    .line 332
    if-ne v6, v0, :cond_9

    .line 333
    .line 334
    move-object v3, v5

    .line 335
    const/4 v5, 0x1

    .line 336
    goto :goto_8

    .line 337
    :cond_9
    move-object v3, v5

    .line 338
    const/4 v5, 0x0

    .line 339
    :goto_8
    if-eqz v19, :cond_a

    .line 340
    .line 341
    if-eq v6, v0, :cond_a

    .line 342
    .line 343
    const/4 v11, 0x0

    .line 344
    :cond_a
    if-eqz v5, :cond_b

    .line 345
    .line 346
    move-wide/from16 v24, v13

    .line 347
    .line 348
    move v14, v6

    .line 349
    move-wide/from16 v6, v24

    .line 350
    .line 351
    :goto_9
    move-object/from16 v13, v20

    .line 352
    .line 353
    move-object/from16 v4, v21

    .line 354
    .line 355
    const/16 v16, 0x1

    .line 356
    .line 357
    goto :goto_a

    .line 358
    :cond_b
    move v14, v6

    .line 359
    move-wide/from16 v6, v16

    .line 360
    .line 361
    goto :goto_9

    .line 362
    :goto_a
    :try_start_7
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/DownloaderModule;->copyBody(Lcom/dsh/mobile/DownloaderModule$Job;Lqe2;Ljava/io/File;ZJ)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_6

    .line 363
    .line 364
    .line 365
    move-object v15, v4

    .line 366
    :try_start_8
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 367
    .line 368
    .line 369
    move-result-object v0

    .line 370
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 371
    .line 372
    .line 373
    move-result v0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_5

    .line 374
    if-eqz v0, :cond_c

    .line 375
    .line 376
    :try_start_9
    invoke-virtual {v3}, Lqe2;->close()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_e

    .line 377
    .line 378
    .line 379
    const/4 v6, 0x0

    .line 380
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 381
    .line 382
    .line 383
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 384
    .line 385
    .line 386
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 387
    .line 388
    .line 389
    move-result-object v0

    .line 390
    if-ne v0, v10, :cond_13

    .line 391
    .line 392
    goto/16 :goto_11

    .line 393
    .line 394
    :cond_c
    :try_start_a
    invoke-direct {v1, v15, v9}, Lcom/dsh/mobile/DownloaderModule;->promoteTemp(Ljava/io/File;Ljava/io/File;)V

    .line 395
    .line 396
    .line 397
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 398
    .line 399
    .line 400
    move-result-wide v5
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_5

    .line 401
    move-object v4, v3

    .line 402
    move v3, v14

    .line 403
    :try_start_b
    invoke-direct/range {v1 .. v6}, Lcom/dsh/mobile/DownloaderModule;->finishDone(Lcom/dsh/mobile/DownloaderModule$Job;ILqe2;J)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 404
    .line 405
    .line 406
    move-object v3, v4

    .line 407
    :try_start_c
    invoke-virtual {v3}, Lqe2;->close()V
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 408
    .line 409
    .line 410
    const/4 v6, 0x0

    .line 411
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 412
    .line 413
    .line 414
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 415
    .line 416
    .line 417
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 418
    .line 419
    .line 420
    move-result-object v0

    .line 421
    if-ne v0, v10, :cond_13

    .line 422
    .line 423
    goto/16 :goto_11

    .line 424
    .line 425
    :catchall_3
    move-exception v0

    .line 426
    move-object/from16 v1, p0

    .line 427
    .line 428
    goto/16 :goto_10

    .line 429
    .line 430
    :catchall_4
    move-exception v0

    .line 431
    move-object v3, v4

    .line 432
    :goto_b
    move-object/from16 v1, p0

    .line 433
    .line 434
    :goto_c
    move-object v14, v3

    .line 435
    :goto_d
    move-object v3, v0

    .line 436
    goto/16 :goto_f

    .line 437
    .line 438
    :catchall_5
    move-exception v0

    .line 439
    goto :goto_b

    .line 440
    :catchall_6
    move-exception v0

    .line 441
    move-object v15, v4

    .line 442
    goto :goto_b

    .line 443
    :cond_d
    move-object v3, v5

    .line 444
    move v14, v6

    .line 445
    move-object/from16 v13, v20

    .line 446
    .line 447
    move-object/from16 v15, v21

    .line 448
    .line 449
    const/16 v16, 0x1

    .line 450
    .line 451
    const/4 v5, 0x0

    .line 452
    const-wide/16 v6, 0x0

    .line 453
    .line 454
    move-object/from16 v1, p0

    .line 455
    .line 456
    move-object v4, v9

    .line 457
    :try_start_d
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/DownloaderModule;->copyBody(Lcom/dsh/mobile/DownloaderModule$Job;Lqe2;Ljava/io/File;ZJ)V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_9

    .line 458
    .line 459
    .line 460
    :try_start_e
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 461
    .line 462
    .line 463
    move-result-wide v5
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_8

    .line 464
    move-object/from16 v1, p0

    .line 465
    .line 466
    move-object/from16 v2, p1

    .line 467
    .line 468
    move-object v4, v3

    .line 469
    move v3, v14

    .line 470
    :try_start_f
    invoke-direct/range {v1 .. v6}, Lcom/dsh/mobile/DownloaderModule;->finishDone(Lcom/dsh/mobile/DownloaderModule$Job;ILqe2;J)V
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_7

    .line 471
    .line 472
    .line 473
    move-object v14, v4

    .line 474
    :try_start_10
    invoke-virtual {v14}, Lqe2;->close()V
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_e

    .line 475
    .line 476
    .line 477
    const/4 v6, 0x0

    .line 478
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 479
    .line 480
    .line 481
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 482
    .line 483
    .line 484
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 485
    .line 486
    .line 487
    move-result-object v0

    .line 488
    if-ne v0, v10, :cond_13

    .line 489
    .line 490
    goto/16 :goto_11

    .line 491
    .line 492
    :catchall_7
    move-exception v0

    .line 493
    move-object v14, v4

    .line 494
    goto :goto_d

    .line 495
    :catchall_8
    move-exception v0

    .line 496
    move-object/from16 v1, p0

    .line 497
    .line 498
    move-object/from16 v2, p1

    .line 499
    .line 500
    goto :goto_c

    .line 501
    :catchall_9
    move-exception v0

    .line 502
    move v9, v14

    .line 503
    move-object v14, v3

    .line 504
    move v3, v9

    .line 505
    move-object v9, v4

    .line 506
    :try_start_11
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 507
    .line 508
    .line 509
    move-result-object v4

    .line 510
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 511
    .line 512
    .line 513
    move-result v4
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_a

    .line 514
    if-eqz v4, :cond_e

    .line 515
    .line 516
    :try_start_12
    invoke-virtual {v14}, Lqe2;->close()V
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_e

    .line 517
    .line 518
    .line 519
    const/4 v6, 0x0

    .line 520
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 521
    .line 522
    .line 523
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 524
    .line 525
    .line 526
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 527
    .line 528
    .line 529
    move-result-object v0

    .line 530
    if-ne v0, v10, :cond_13

    .line 531
    .line 532
    goto/16 :goto_11

    .line 533
    .line 534
    :cond_e
    move v5, v3

    .line 535
    :try_start_13
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule;->classify(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 536
    .line 537
    .line 538
    move-result-object v3

    .line 539
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule;->messageOf(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 540
    .line 541
    .line 542
    move-result-object v4

    .line 543
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 544
    .line 545
    .line 546
    move-result-wide v6

    .line 547
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V
    :try_end_13
    .catchall {:try_start_13 .. :try_end_13} :catchall_a

    .line 548
    .line 549
    .line 550
    :try_start_14
    invoke-virtual {v14}, Lqe2;->close()V
    :try_end_14
    .catchall {:try_start_14 .. :try_end_14} :catchall_e

    .line 551
    .line 552
    .line 553
    const/4 v6, 0x0

    .line 554
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 555
    .line 556
    .line 557
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 558
    .line 559
    .line 560
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 561
    .line 562
    .line 563
    move-result-object v0

    .line 564
    if-ne v0, v10, :cond_13

    .line 565
    .line 566
    goto/16 :goto_11

    .line 567
    .line 568
    :catchall_a
    move-exception v0

    .line 569
    goto/16 :goto_d

    .line 570
    .line 571
    :catchall_b
    move-exception v0

    .line 572
    move-object v14, v5

    .line 573
    move-object/from16 v13, v20

    .line 574
    .line 575
    move-object/from16 v15, v21

    .line 576
    .line 577
    :goto_e
    const/16 v16, 0x1

    .line 578
    .line 579
    goto/16 :goto_d

    .line 580
    .line 581
    :catchall_c
    move-exception v0

    .line 582
    move-object v13, v3

    .line 583
    move-object v15, v4

    .line 584
    move-object v14, v5

    .line 585
    goto :goto_e

    .line 586
    :goto_f
    :try_start_15
    throw v3
    :try_end_15
    .catchall {:try_start_15 .. :try_end_15} :catchall_d

    .line 587
    :catchall_d
    move-exception v0

    .line 588
    :try_start_16
    invoke-static {v14, v3}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 589
    .line 590
    .line 591
    throw v0
    :try_end_16
    .catchall {:try_start_16 .. :try_end_16} :catchall_e

    .line 592
    :catchall_e
    move-exception v0

    .line 593
    goto :goto_10

    .line 594
    :catchall_f
    move-exception v0

    .line 595
    move-object v13, v3

    .line 596
    move-object v15, v4

    .line 597
    const/16 v16, 0x1

    .line 598
    .line 599
    :goto_10
    :try_start_17
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 600
    .line 601
    .line 602
    move-result-object v3

    .line 603
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 604
    .line 605
    .line 606
    move-result v3
    :try_end_17
    .catchall {:try_start_17 .. :try_end_17} :catchall_10

    .line 607
    if-eqz v3, :cond_f

    .line 608
    .line 609
    const/4 v6, 0x0

    .line 610
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 611
    .line 612
    .line 613
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 614
    .line 615
    .line 616
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 617
    .line 618
    .line 619
    move-result-object v0

    .line 620
    if-ne v0, v10, :cond_13

    .line 621
    .line 622
    goto :goto_11

    .line 623
    :cond_f
    :try_start_18
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule;->classify(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 624
    .line 625
    .line 626
    move-result-object v3

    .line 627
    const-string v4, "write-failed"

    .line 628
    .line 629
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 630
    .line 631
    .line 632
    move-result v4

    .line 633
    if-nez v4, :cond_12

    .line 634
    .line 635
    const-string v4, "too-large"

    .line 636
    .line 637
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 638
    .line 639
    .line 640
    move-result v4

    .line 641
    if-nez v4, :cond_12

    .line 642
    .line 643
    invoke-virtual/range {v18 .. v18}, Lcom/dsh/mobile/DownloaderModule$Options;->getMaxAttempts()I

    .line 644
    .line 645
    .line 646
    move-result v4

    .line 647
    if-ge v12, v4, :cond_12

    .line 648
    .line 649
    invoke-direct {v1, v12}, Lcom/dsh/mobile/DownloaderModule;->backoffFor(I)J

    .line 650
    .line 651
    .line 652
    move-result-wide v3

    .line 653
    invoke-direct {v1, v2, v3, v4}, Lcom/dsh/mobile/DownloaderModule;->sleepUnlessClosed(Lcom/dsh/mobile/DownloaderModule$Job;J)Z

    .line 654
    .line 655
    .line 656
    move-result v0
    :try_end_18
    .catchall {:try_start_18 .. :try_end_18} :catchall_10

    .line 657
    if-nez v0, :cond_10

    .line 658
    .line 659
    const/4 v6, 0x0

    .line 660
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 661
    .line 662
    .line 663
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 664
    .line 665
    .line 666
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 667
    .line 668
    .line 669
    move-result-object v0

    .line 670
    if-ne v0, v10, :cond_13

    .line 671
    .line 672
    const/4 v3, 0x0

    .line 673
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/DownloaderModule$Job;->setCall(Lvm;)V

    .line 674
    .line 675
    .line 676
    goto :goto_12

    .line 677
    :cond_10
    const/4 v3, 0x0

    .line 678
    const/4 v6, 0x0

    .line 679
    add-int/lit8 v12, v12, 0x1

    .line 680
    .line 681
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 682
    .line 683
    .line 684
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 685
    .line 686
    .line 687
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 688
    .line 689
    .line 690
    move-result-object v0

    .line 691
    if-ne v0, v10, :cond_11

    .line 692
    .line 693
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/DownloaderModule$Job;->setCall(Lvm;)V

    .line 694
    .line 695
    .line 696
    :cond_11
    move-object v4, v15

    .line 697
    move/from16 v10, v16

    .line 698
    .line 699
    move-object/from16 v8, v18

    .line 700
    .line 701
    goto/16 :goto_0

    .line 702
    .line 703
    :cond_12
    :try_start_19
    invoke-direct {v1, v0}, Lcom/dsh/mobile/DownloaderModule;->messageOf(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 704
    .line 705
    .line 706
    move-result-object v4

    .line 707
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 708
    .line 709
    .line 710
    move-result-wide v6

    .line 711
    const/4 v5, 0x0

    .line 712
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V
    :try_end_19
    .catchall {:try_start_19 .. :try_end_19} :catchall_10

    .line 713
    .line 714
    .line 715
    const/4 v6, 0x0

    .line 716
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 717
    .line 718
    .line 719
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 720
    .line 721
    .line 722
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 723
    .line 724
    .line 725
    move-result-object v0

    .line 726
    if-ne v0, v10, :cond_13

    .line 727
    .line 728
    :goto_11
    const/4 v1, 0x0

    .line 729
    invoke-virtual {v2, v1}, Lcom/dsh/mobile/DownloaderModule$Job;->setCall(Lvm;)V

    .line 730
    .line 731
    .line 732
    :cond_13
    :goto_12
    return-void

    .line 733
    :catchall_10
    move-exception v0

    .line 734
    const/4 v6, 0x0

    .line 735
    invoke-virtual {v13, v6}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 736
    .line 737
    .line 738
    invoke-interface {v8, v6}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 739
    .line 740
    .line 741
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 742
    .line 743
    .line 744
    move-result-object v1

    .line 745
    if-ne v1, v10, :cond_14

    .line 746
    .line 747
    const/4 v1, 0x0

    .line 748
    invoke-virtual {v2, v1}, Lcom/dsh/mobile/DownloaderModule$Job;->setCall(Lvm;)V

    .line 749
    .line 750
    .line 751
    :cond_14
    throw v0
.end method

.method private static final runDownload$lambda$0(Ljava/util/concurrent/atomic/AtomicBoolean;Lvm;)V
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    const/4 v1, 0x0

    .line 3
    invoke-virtual {p0, v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    check-cast p1, Ljb2;

    .line 10
    .line 11
    invoke-virtual {p1}, Ljb2;->c()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method private final scheduleTotalTimeout(Lcom/dsh/mobile/DownloaderModule$Job;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Lcom/dsh/mobile/DownloaderModule$Options;->getTotalTimeoutMs()J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    const-wide/16 v2, 0x0

    .line 10
    .line 11
    cmp-long v2, v0, v2

    .line 12
    .line 13
    if-gtz v2, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    new-instance v2, Lcom/dsh/mobile/d;

    .line 17
    .line 18
    invoke-direct {v2, p1, p0, v0, v1}, Lcom/dsh/mobile/d;-><init>(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V

    .line 19
    .line 20
    .line 21
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 22
    .line 23
    sget-object v3, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 24
    .line 25
    invoke-interface {p0, v2, v0, v1, v3}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/DownloaderModule$Job;->setTotalTimer(Ljava/util/concurrent/ScheduledFuture;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method private static final scheduleTotalTimeout$lambda$0(Lcom/dsh/mobile/DownloaderModule$Job;Lcom/dsh/mobile/DownloaderModule;J)V
    .locals 10

    .line 1
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "\u603b\u65f6\u9650 "

    .line 6
    .line 7
    const-string v2, "ms \u7528\u5b8c"

    .line 8
    .line 9
    invoke-static {v1, p2, p3, v2}, Lc70;->j(Ljava/lang/String;JLjava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v6

    .line 13
    const/4 v7, 0x0

    .line 14
    invoke-virtual {p0}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 15
    .line 16
    .line 17
    move-result-wide v8

    .line 18
    const-string v5, "timeout"

    .line 19
    .line 20
    move-object v4, p0

    .line 21
    move-object v3, p1

    .line 22
    invoke-direct/range {v3 .. v9}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V

    .line 23
    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    check-cast v0, Ljb2;

    .line 28
    .line 29
    invoke-virtual {v0}, Ljb2;->c()V

    .line 30
    .line 31
    .line 32
    :cond_0
    return-void
.end method

.method private final sleepUnlessClosed(Lcom/dsh/mobile/DownloaderModule$Job;J)Z
    .locals 3

    .line 1
    :goto_0
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long p0, p2, v0

    .line 4
    .line 5
    if-lez p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    const/4 v0, 0x0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    return v0

    .line 19
    :cond_0
    const-wide/16 v1, 0x64

    .line 20
    .line 21
    invoke-static {p2, p3, v1, v2}, Ljava/lang/Math;->min(JJ)J

    .line 22
    .line 23
    .line 24
    move-result-wide v1

    .line 25
    :try_start_0
    invoke-static {v1, v2}, Ljava/lang/Thread;->sleep(J)V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    sub-long/2addr p2, v1

    .line 29
    goto :goto_0

    .line 30
    :catch_0
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 35
    .line 36
    .line 37
    return v0

    .line 38
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    xor-int/lit8 p0, p0, 0x1

    .line 47
    .line 48
    return p0
.end method

.method private static final start$lambda$1(Lcom/dsh/mobile/DownloaderModule;Lcom/dsh/mobile/DownloaderModule$Job;)V
    .locals 9

    .line 1
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->runDownload(Lcom/dsh/mobile/DownloaderModule$Job;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catchall_0
    move-exception v0

    .line 6
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    :cond_0
    move-object v5, v1

    .line 17
    const/4 v6, 0x0

    .line 18
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 19
    .line 20
    .line 21
    move-result-wide v7

    .line 22
    const-string v4, "network"

    .line 23
    .line 24
    move-object v2, p0

    .line 25
    move-object v3, p1

    .line 26
    invoke-direct/range {v2 .. v8}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private final sweepOrphanTemps()V
    .locals 6

    .line 1
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/content/Context;->getCacheDir()Ljava/io/File;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v0, v2}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {v0, v2}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    const/4 v2, 0x0

    .line 28
    :try_start_0
    invoke-virtual {v1, v2}, Landroid/content/Context;->getExternalFilesDir(Ljava/lang/String;)Ljava/io/File;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    if-eqz v1, :cond_0

    .line 33
    .line 34
    invoke-virtual {v0, v1}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    .line 36
    .line 37
    :catchall_0
    :cond_0
    new-instance v1, Ljava/util/HashSet;

    .line 38
    .line 39
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 40
    .line 41
    .line 42
    iget-object v2, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 43
    .line 44
    invoke-virtual {v2}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    :cond_1
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v3

    .line 56
    if-eqz v3, :cond_2

    .line 57
    .line 58
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    check-cast v3, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 66
    .line 67
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getTempPath()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v4

    .line 71
    invoke-virtual {v1, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getId()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getDestPath()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v5

    .line 82
    invoke-direct {p0, v4, v5}, Lcom/dsh/mobile/DownloaderModule;->tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    invoke-virtual {v1, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    new-instance v4, Ljava/io/File;

    .line 90
    .line 91
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getDestPath()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    invoke-direct {v4, v3}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v4}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    if-eqz v3, :cond_1

    .line 103
    .line 104
    invoke-virtual {v0, v3}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_2
    iget-object v2, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 109
    .line 110
    invoke-virtual {v2}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 115
    .line 116
    .line 117
    move-result-object v2

    .line 118
    :cond_3
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 119
    .line 120
    .line 121
    move-result v3

    .line 122
    if-eqz v3, :cond_4

    .line 123
    .line 124
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    check-cast v3, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 132
    .line 133
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 138
    .line 139
    .line 140
    move-result-object v5

    .line 141
    invoke-virtual {v5}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v5

    .line 145
    invoke-direct {p0, v4, v5}, Lcom/dsh/mobile/DownloaderModule;->tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v4

    .line 149
    invoke-virtual {v1, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    new-instance v4, Ljava/io/File;

    .line 153
    .line 154
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$Job;->getOptions()Lcom/dsh/mobile/DownloaderModule$Options;

    .line 155
    .line 156
    .line 157
    move-result-object v3

    .line 158
    invoke-virtual {v3}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v3

    .line 162
    invoke-direct {v4, v3}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-virtual {v4}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 166
    .line 167
    .line 168
    move-result-object v3

    .line 169
    if-eqz v3, :cond_3

    .line 170
    .line 171
    invoke-virtual {v0, v3}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    goto :goto_1

    .line 175
    :cond_4
    new-instance v2, Ljava/util/HashSet;

    .line 176
    .line 177
    invoke-direct {v2}, Ljava/util/HashSet;-><init>()V

    .line 178
    .line 179
    .line 180
    invoke-virtual {v0}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 188
    .line 189
    .line 190
    move-result v3

    .line 191
    if-eqz v3, :cond_5

    .line 192
    .line 193
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    move-result-object v3

    .line 197
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 198
    .line 199
    .line 200
    check-cast v3, Ljava/io/File;

    .line 201
    .line 202
    const/4 v4, 0x0

    .line 203
    invoke-direct {p0, v3, v4, v1, v2}, Lcom/dsh/mobile/DownloaderModule;->sweepTempDir(Ljava/io/File;ILjava/util/Set;Ljava/util/Set;)V

    .line 204
    .line 205
    .line 206
    goto :goto_2

    .line 207
    :cond_5
    return-void
.end method

.method private final sweepTempDir(Ljava/io/File;ILjava/util/Set;Ljava/util/Set;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            "I",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    const/4 v0, 0x3

    .line 2
    if-gt p2, v0, :cond_2

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/io/File;->isDirectory()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    :try_start_0
    invoke-virtual {p1}, Ljava/io/File;->listFiles()[Ljava/io/File;

    .line 11
    .line 12
    .line 13
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    goto :goto_0

    .line 15
    :catchall_0
    const/4 p1, 0x0

    .line 16
    :goto_0
    if-eqz p1, :cond_2

    .line 17
    .line 18
    array-length v0, p1

    .line 19
    const/4 v1, 0x0

    .line 20
    :goto_1
    if-ge v1, v0, :cond_2

    .line 21
    .line 22
    aget-object v2, p1, v1

    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/io/File;->isDirectory()Z

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    if-eqz v3, :cond_0

    .line 29
    .line 30
    add-int/lit8 v3, p2, 0x1

    .line 31
    .line 32
    invoke-direct {p0, v2, v3, p3, p4}, Lcom/dsh/mobile/DownloaderModule;->sweepTempDir(Ljava/io/File;ILjava/util/Set;Ljava/util/Set;)V

    .line 33
    .line 34
    .line 35
    goto :goto_2

    .line 36
    :cond_0
    invoke-virtual {v2}, Ljava/io/File;->isFile()Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-eqz v3, :cond_1

    .line 41
    .line 42
    invoke-virtual {v2}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-direct {p0, v3}, Lcom/dsh/mobile/DownloaderModule;->isBridgeTempName(Ljava/lang/String;)Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-eqz v3, :cond_1

    .line 54
    .line 55
    invoke-virtual {v2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    invoke-interface {p3, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result v4

    .line 63
    if-nez v4, :cond_1

    .line 64
    .line 65
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    invoke-interface {p4, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v3

    .line 72
    if-eqz v3, :cond_1

    .line 73
    .line 74
    :try_start_1
    invoke-virtual {v2}, Ljava/io/File;->delete()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 75
    .line 76
    .line 77
    :catchall_1
    :cond_1
    :goto_2
    add-int/lit8 v1, v1, 0x1

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_2
    return-void
.end method

.method private final tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    new-instance p0, Ljava/io/File;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    const-string v0, ".part"

    .line 11
    .line 12
    const-string v1, "."

    .line 13
    .line 14
    invoke-static {v1, p2, v1, p1, v0}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    new-instance p2, Ljava/io/File;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-nez p0, :cond_0

    .line 25
    .line 26
    new-instance p0, Ljava/io/File;

    .line 27
    .line 28
    invoke-direct {p0, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    :cond_0
    invoke-direct {p2, p0, p1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p2}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    return-object p0
.end method

.method private static final writeBytes$lambda$0(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;[B)V
    .locals 2

    .line 1
    :try_start_0
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/io/File;->mkdirs()Z

    .line 13
    .line 14
    .line 15
    :cond_0
    new-instance p0, Ljava/io/FileOutputStream;

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    invoke-direct {p0, v0, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    .line 21
    :try_start_1
    invoke-virtual {p0, p2}, Ljava/io/FileOutputStream;->write([B)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    .line 24
    :try_start_2
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 25
    .line 26
    .line 27
    array-length p0, p2

    .line 28
    int-to-double v0, p0

    .line 29
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p2

    .line 38
    :try_start_3
    throw p2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 39
    :catchall_1
    move-exception v0

    .line 40
    :try_start_4
    invoke-static {p0, p2}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 41
    .line 42
    .line 43
    throw v0
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 44
    :catch_0
    move-exception p0

    .line 45
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    if-nez p2, :cond_1

    .line 50
    .line 51
    const-string p2, "write failed"

    .line 52
    .line 53
    :cond_1
    const-string v0, "write-failed"

    .line 54
    .line 55
    invoke-interface {p1, v0, p2, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 56
    .line 57
    .line 58
    return-void
.end method


# virtual methods
.method public addListener(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public cancel(Ljava/lang/String;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    move-object v1, p1

    .line 11
    check-cast v1, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    const/4 v4, 0x0

    .line 20
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getWritten()J

    .line 21
    .line 22
    .line 23
    move-result-wide v5

    .line 24
    const-string v2, "cancelled"

    .line 25
    .line 26
    const-string v3, "\u4e0b\u8f7d\u88ab\u53d6\u6d88"

    .line 27
    .line 28
    move-object v0, p0

    .line 29
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/DownloaderModule;->finishError(Lcom/dsh/mobile/DownloaderModule$Job;Ljava/lang/String;Ljava/lang/String;IJ)V

    .line 30
    .line 31
    .line 32
    if-eqz p1, :cond_0

    .line 33
    .line 34
    check-cast p1, Ljb2;

    .line 35
    .line 36
    invoke-virtual {p1}, Ljb2;->c()V

    .line 37
    .line 38
    .line 39
    :cond_0
    return-void
.end method

.method public concatParts(Lcom/facebook/react/bridge/ReadableArray;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    :cond_0
    const-string p0, "bad-request"

    .line 23
    .line 24
    const-string p1, "concatParts needs { parts, destPath }"

    .line 25
    .line 26
    invoke-interface {p3, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 31
    .line 32
    new-instance v0, Lfh0;

    .line 33
    .line 34
    invoke-direct {v0, p2, p3, p1}, Lfh0;-><init>(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 35
    .line 36
    .line 37
    invoke-interface {p0, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public copyFile(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    :cond_0
    const-string p0, "bad-request"

    .line 23
    .line 24
    const-string p1, "copyFile needs { from, to }"

    .line 25
    .line 26
    invoke-interface {p3, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 31
    .line 32
    new-instance v0, Lgh0;

    .line 33
    .line 34
    const/4 v1, 0x0

    .line 35
    invoke-direct {v0, p1, p2, p3, v1}, Lgh0;-><init>(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;B)V

    .line 36
    .line 37
    .line 38
    invoke-interface {p0, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public invalidate()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_2

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    check-cast v1, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 25
    .line 26
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    const/4 v3, 0x1

    .line 31
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getCall()Lvm;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    if-eqz v2, :cond_0

    .line 39
    .line 40
    check-cast v2, Ljb2;

    .line 41
    .line 42
    invoke-virtual {v2}, Ljb2;->c()V

    .line 43
    .line 44
    .line 45
    :cond_0
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getTotalTimer()Ljava/util/concurrent/ScheduledFuture;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    if-eqz v2, :cond_1

    .line 50
    .line 51
    const/4 v3, 0x0

    .line 52
    invoke-interface {v2, v3}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 53
    .line 54
    .line 55
    :cond_1
    sget-object v2, Lcom/dsh/mobile/DSHUploadService;->Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 56
    .line 57
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-virtual {v2, v3, v1}, Lcom/dsh/mobile/DSHUploadService$Companion;->releaseDownloadLease$com_dsh_mobile_app_directRelease(Landroid/content/Context;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_2
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 73
    .line 74
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 75
    .line 76
    .line 77
    sget-object v0, Lcom/dsh/mobile/DownloaderModule;->active:Lcom/dsh/mobile/DownloaderModule;

    .line 78
    .line 79
    if-ne v0, p0, :cond_3

    .line 80
    .line 81
    const/4 v0, 0x0

    .line 82
    sput-object v0, Lcom/dsh/mobile/DownloaderModule;->active:Lcom/dsh/mobile/DownloaderModule;

    .line 83
    .line 84
    :cond_3
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 85
    .line 86
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 87
    .line 88
    .line 89
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 90
    .line 91
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 92
    .line 93
    .line 94
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 95
    .line 96
    .line 97
    return-void
.end method

.method public listPending(Lcom/facebook/react/bridge/Promise;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lorg/json/JSONArray;

    .line 5
    .line 6
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 7
    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-interface {v1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    check-cast v2, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 33
    .line 34
    new-instance v3, Lorg/json/JSONObject;

    .line 35
    .line 36
    invoke-direct {v3}, Lorg/json/JSONObject;-><init>()V

    .line 37
    .line 38
    .line 39
    const-string v4, "id"

    .line 40
    .line 41
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getId()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    const-string v4, "destPath"

    .line 50
    .line 51
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getDestPath()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    const-string v4, "tempPath"

    .line 60
    .line 61
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getTempPath()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    invoke-virtual {v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    const-string v4, "expectedBytes"

    .line 70
    .line 71
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getExpectedBytes()J

    .line 72
    .line 73
    .line 74
    move-result-wide v5

    .line 75
    invoke-virtual {v3, v4, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 76
    .line 77
    .line 78
    move-result-object v3

    .line 79
    new-instance v4, Ljava/io/File;

    .line 80
    .line 81
    invoke-virtual {v2}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->getTempPath()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-direct {v4, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v4}, Ljava/io/File;->isFile()Z

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    if-eqz v2, :cond_0

    .line 93
    .line 94
    invoke-virtual {v4}, Ljava/io/File;->length()J

    .line 95
    .line 96
    .line 97
    move-result-wide v4

    .line 98
    goto :goto_1

    .line 99
    :cond_0
    const-wide/16 v4, 0x0

    .line 100
    .line 101
    :goto_1
    const-string v2, "landedBytes"

    .line 102
    .line 103
    invoke-virtual {v3, v2, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    invoke-virtual {v0, v2}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule;->sweepOrphanTemps()V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v0}, Lorg/json/JSONArray;->toString()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    return-void
.end method

.method public readSliceBytes(Ljava/lang/String;DD)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/io/File;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/io/File;->exists()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_2

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/io/File;->length()J

    .line 16
    .line 17
    .line 18
    move-result-wide v5

    .line 19
    double-to-long v1, p2

    .line 20
    const-wide/16 v3, 0x0

    .line 21
    .line 22
    invoke-static/range {v1 .. v6}, Lhw3;->d(JJJ)J

    .line 23
    .line 24
    .line 25
    move-result-wide p1

    .line 26
    double-to-long p3, p4

    .line 27
    const-wide/16 v0, 0x0

    .line 28
    .line 29
    cmp-long p5, p3, v0

    .line 30
    .line 31
    if-gez p5, :cond_0

    .line 32
    .line 33
    move-wide p3, v0

    .line 34
    :cond_0
    add-long/2addr p3, p1

    .line 35
    invoke-static {v5, v6, p3, p4}, Ljava/lang/Math;->min(JJ)J

    .line 36
    .line 37
    .line 38
    move-result-wide p3

    .line 39
    sub-long/2addr p3, p1

    .line 40
    long-to-int p3, p3

    .line 41
    if-gtz p3, :cond_1

    .line 42
    .line 43
    sget-object p0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 44
    .line 45
    const/4 p1, 0x0

    .line 46
    new-array p1, p1, [B

    .line 47
    .line 48
    invoke-virtual {p0, p1}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithCopiedBytes([B)Lcom/facebook/react/bridge/ArrayBuffer;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :cond_1
    new-array p3, p3, [B

    .line 54
    .line 55
    new-instance p4, Ljava/io/RandomAccessFile;

    .line 56
    .line 57
    const-string p5, "r"

    .line 58
    .line 59
    invoke-direct {p4, p0, p5}, Ljava/io/RandomAccessFile;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    :try_start_0
    invoke-virtual {p4, p1, p2}, Ljava/io/RandomAccessFile;->seek(J)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p4, p3}, Ljava/io/RandomAccessFile;->readFully([B)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 66
    .line 67
    .line 68
    invoke-interface {p4}, Ljava/io/Closeable;->close()V

    .line 69
    .line 70
    .line 71
    sget-object p0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 72
    .line 73
    invoke-virtual {p0, p3}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithCopiedBytes([B)Lcom/facebook/react/bridge/ArrayBuffer;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0

    .line 78
    :catchall_0
    move-exception v0

    .line 79
    move-object p0, v0

    .line 80
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 81
    :catchall_1
    move-exception v0

    .line 82
    move-object p1, v0

    .line 83
    invoke-static {p4, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 84
    .line 85
    .line 86
    throw p1

    .line 87
    :cond_2
    new-instance p0, Ljava/io/FileNotFoundException;

    .line 88
    .line 89
    const-string p2, "no such file: "

    .line 90
    .line 91
    invoke-virtual {p2, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p1

    .line 95
    invoke-direct {p0, p1}, Ljava/io/FileNotFoundException;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    throw p0
.end method

.method public removeListeners(D)V
    .locals 0

    .line 1
    return-void
.end method

.method public start(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 9

    .line 1
    const-string v1, "bad-request"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->parseOptions(Ljava/lang/String;)Lcom/dsh/mobile/DownloaderModule$Options;

    .line 10
    .line 11
    .line 12
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getUrl()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-nez v0, :cond_2

    .line 22
    .line 23
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-nez v0, :cond_2

    .line 32
    .line 33
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getDownloadId()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    if-nez v2, :cond_0

    .line 42
    .line 43
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    new-instance v2, Ljava/lang/StringBuilder;

    .line 48
    .line 49
    const-string v3, "dl-"

    .line 50
    .line 51
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    :cond_0
    iget-object v2, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 62
    .line 63
    invoke-virtual {v2, v0}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-eqz v2, :cond_1

    .line 68
    .line 69
    const-string p0, "downloadId \u5df2\u7ecf\u5728\u98de\uff1a"

    .line 70
    .line 71
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-interface {p2, v1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :cond_1
    new-instance v1, Lcom/dsh/mobile/DownloaderModule$Job;

    .line 80
    .line 81
    invoke-direct {v1, v0, p1}, Lcom/dsh/mobile/DownloaderModule$Job;-><init>(Ljava/lang/String;Lcom/dsh/mobile/DownloaderModule$Options;)V

    .line 82
    .line 83
    .line 84
    iget-object v2, p0, Lcom/dsh/mobile/DownloaderModule;->jobs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 85
    .line 86
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    invoke-interface {v2, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v2

    .line 97
    invoke-direct {p0, v0, v2}, Lcom/dsh/mobile/DownloaderModule;->tempPathOf(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v6

    .line 101
    iget-object v0, p0, Lcom/dsh/mobile/DownloaderModule;->pendingRecords:Ljava/util/concurrent/ConcurrentHashMap;

    .line 102
    .line 103
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    new-instance v3, Lcom/dsh/mobile/DownloaderModule$PendingRecord;

    .line 108
    .line 109
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v4

    .line 113
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v5

    .line 117
    const-wide/16 v7, 0x0

    .line 118
    .line 119
    invoke-direct/range {v3 .. v8}, Lcom/dsh/mobile/DownloaderModule$PendingRecord;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V

    .line 120
    .line 121
    .line 122
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    invoke-direct {p0}, Lcom/dsh/mobile/DownloaderModule;->persistPending()V

    .line 126
    .line 127
    .line 128
    sget-object v0, Lcom/dsh/mobile/DSHUploadService;->Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 129
    .line 130
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 135
    .line 136
    .line 137
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v3

    .line 141
    new-instance v4, Ljava/io/File;

    .line 142
    .line 143
    invoke-virtual {p1}, Lcom/dsh/mobile/DownloaderModule$Options;->getDestPath()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    invoke-direct {v4, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    invoke-virtual {v4}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object p1

    .line 154
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v0, v2, v3, p1}, Lcom/dsh/mobile/DSHUploadService$Companion;->acquireDownloadLease$com_dsh_mobile_app_directRelease(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    invoke-direct {p0, v1}, Lcom/dsh/mobile/DownloaderModule;->scheduleTotalTimeout(Lcom/dsh/mobile/DownloaderModule$Job;)V

    .line 161
    .line 162
    .line 163
    iget-object p1, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 164
    .line 165
    new-instance v0, Lcom/dsh/mobile/a;

    .line 166
    .line 167
    const/4 v2, 0x3

    .line 168
    invoke-direct {v0, p0, v1, v2}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 169
    .line 170
    .line 171
    invoke-interface {p1, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 172
    .line 173
    .line 174
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 175
    .line 176
    .line 177
    move-result-object p0

    .line 178
    const-string p1, "downloadId"

    .line 179
    .line 180
    invoke-virtual {v1}, Lcom/dsh/mobile/DownloaderModule$Job;->getId()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    return-void

    .line 191
    :cond_2
    const-string p0, "start \u9700\u8981 { url, destPath }"

    .line 192
    .line 193
    invoke-interface {p2, v1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    return-void

    .line 197
    :catchall_0
    move-exception v0

    .line 198
    move-object p0, v0

    .line 199
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object p1

    .line 203
    if-nez p1, :cond_3

    .line 204
    .line 205
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    .line 207
    .line 208
    move-result-object p0

    .line 209
    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 210
    .line 211
    .line 212
    move-result-object p1

    .line 213
    :cond_3
    const-string p0, "\u53c2\u6570\u4e0d\u6210\u7acb\uff1a"

    .line 214
    .line 215
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object p0

    .line 219
    invoke-interface {p2, v1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    return-void
.end method

.method public writeBytes(Lcom/facebook/react/bridge/ArrayBuffer;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    const-string p0, "bad-request"

    .line 17
    .line 18
    const-string p1, "writeBytes needs { data, toPath }"

    .line 19
    .line 20
    invoke-interface {p3, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    :try_start_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DownloaderModule;->copyBytes(Lcom/facebook/react/bridge/ArrayBuffer;)[B

    .line 25
    .line 26
    .line 27
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 29
    .line 30
    new-instance v0, Lh;

    .line 31
    .line 32
    const/16 v1, 0xe

    .line 33
    .line 34
    invoke-direct {v0, p2, p3, p1, v1}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    invoke-interface {p0, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :catchall_0
    move-exception p0

    .line 42
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    if-nez p1, :cond_1

    .line 47
    .line 48
    const-string p1, "write failed"

    .line 49
    .line 50
    :cond_1
    const-string p2, "write-failed"

    .line 51
    .line 52
    invoke-interface {p3, p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    return-void
.end method
