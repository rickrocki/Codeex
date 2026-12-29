.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

.field private static final QUERY:I = 0x522

.field public static final androidDownloadManagerTaskTable:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private static final downloadManagerRequests:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;",
            ">;"
        }
    .end annotation
.end field

.field private static final pool:Lh50;

.field private static final progressReport:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;",
            ">;"
        }
    .end annotation
.end field

.field public static final taskTable:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lvm;",
            ">;"
        }
    .end annotation
.end field

.field private static final uploadProgressReport:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private final callback:Lcom/facebook/react/bridge/Callback;

.field private callbackfired:Z

.field private final client:Loy1;

.field private final contentLength:J

.field private destPath:Ljava/lang/String;

.field private volatile downloadManagerId:J

.field private fileResponse:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

.field private future:Ljava/util/concurrent/Future;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/Future<",
            "*>;"
        }
    .end annotation
.end field

.field private final headers:Lcom/facebook/react/bridge/ReadableMap;

.field private keyPath:Ljava/lang/String;

.field private final mHandler:Landroid/os/Handler;

.field private final method:Ljava/lang/String;

.field private final options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

.field private final rawRequestBody:Ljava/lang/String;

.field private final rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

.field private final redirects:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private requestBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

.field private requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

.field private respInfo:Lcom/facebook/react/bridge/WritableMap;

.field private responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

.field private final responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

.field private final scheduledExecutorService:Ljava/util/concurrent/ScheduledExecutorService;

.field private final taskId:Ljava/lang/String;

.field private toDownloadsCollection:Z

.field private final url:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 8
    .line 9
    new-instance v1, Ljava/util/HashMap;

    .line 10
    .line 11
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskTable:Ljava/util/HashMap;

    .line 15
    .line 16
    new-instance v1, Ljava/util/HashMap;

    .line 17
    .line 18
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 19
    .line 20
    .line 21
    sput-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->androidDownloadManagerTaskTable:Ljava/util/HashMap;

    .line 22
    .line 23
    new-instance v1, Ljava/util/HashMap;

    .line 24
    .line 25
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 26
    .line 27
    .line 28
    invoke-static {v1}, Ljava/util/Collections;->synchronizedMap(Ljava/util/Map;)Ljava/util/Map;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    sput-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerRequests:Ljava/util/Map;

    .line 36
    .line 37
    new-instance v1, Ljava/util/HashMap;

    .line 38
    .line 39
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 40
    .line 41
    .line 42
    sput-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->progressReport:Ljava/util/HashMap;

    .line 43
    .line 44
    new-instance v1, Ljava/util/HashMap;

    .line 45
    .line 46
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 47
    .line 48
    .line 49
    sput-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->uploadProgressReport:Ljava/util/HashMap;

    .line 50
    .line 51
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->newConnectionPool$com_dsh_mobile_react_native_blob_util_release()Lh50;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->pool:Lh50;

    .line 56
    .line 57
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Loy1;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->url:Ljava/lang/String;

    .line 13
    .line 14
    iput-object p5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 15
    .line 16
    iput-object p6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p7, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

    .line 19
    .line 20
    iput-object p8, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->client:Loy1;

    .line 21
    .line 22
    iput-object p9, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->callback:Lcom/facebook/react/bridge/Callback;

    .line 23
    .line 24
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object p2, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 28
    .line 29
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-virtual {p3, p2}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 40
    .line 41
    new-instance p2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 42
    .line 43
    invoke-direct {p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 44
    .line 45
    .line 46
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 47
    .line 48
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;->Auto:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 49
    .line 50
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 51
    .line 52
    new-instance p1, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->redirects:Ljava/util/ArrayList;

    .line 58
    .line 59
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getFileCache()Ljava/lang/Boolean;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 67
    .line 68
    .line 69
    move-result p1

    .line 70
    if-nez p1, :cond_0

    .line 71
    .line 72
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPath()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    if-eqz p1, :cond_1

    .line 77
    .line 78
    :cond_0
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->shouldTransformFile()Z

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    if-nez p1, :cond_1

    .line 83
    .line 84
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;->FileStorage:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_1
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;->KeepInMemory:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 88
    .line 89
    :goto_0
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 90
    .line 91
    if-eqz p6, :cond_2

    .line 92
    .line 93
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 94
    .line 95
    goto :goto_1

    .line 96
    :cond_2
    if-eqz p7, :cond_3

    .line 97
    .line 98
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->Form:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_3
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->WithoutBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 102
    .line 103
    :goto_1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 104
    .line 105
    const/4 p1, 0x1

    .line 106
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newScheduledThreadPool(I)Ljava/util/concurrent/ScheduledExecutorService;

    .line 107
    .line 108
    .line 109
    move-result-object p1

    .line 110
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->scheduledExecutorService:Ljava/util/concurrent/ScheduledExecutorService;

    .line 114
    .line 115
    new-instance p1, Landroid/os/Handler;

    .line 116
    .line 117
    new-instance p2, Lpa2;

    .line 118
    .line 119
    invoke-direct {p2, p0}, Lpa2;-><init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 120
    .line 121
    .line 122
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Handler$Callback;)V

    .line 123
    .line 124
    .line 125
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->mHandler:Landroid/os/Handler;

    .line 126
    .line 127
    return-void
.end method

.method public static synthetic a(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;Lob2;)Lqe2;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->run$lambda$2(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;Lsf1;)Lqe2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$codeFor(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Ljava/io/IOException;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->codeFor(Ljava/io/IOException;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$done(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->done(Lqe2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$downloadManagerCancelled(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerCancelled()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$fail(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getContentLength$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->contentLength:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getDestPath$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getDownloadManagerRequests$cp()Ljava/util/Map;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerRequests:Ljava/util/Map;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getOptions$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPool$cp()Lh50;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->pool:Lh50;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getProgressReport$cp()Ljava/util/HashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->progressReport:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getRespInfo$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Lcom/facebook/react/bridge/WritableMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->respInfo:Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getTaskId$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getUploadProgressReport$cp()Ljava/util/HashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->uploadProgressReport:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$releaseTaskResource(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setRespInfo$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->respInfo:Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    return-void
.end method

.method public static final applyTimeouts$com_dsh_mobile_react_native_blob_util_release(Lny1;JZ)Lny1;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->applyTimeouts$com_dsh_mobile_react_native_blob_util_release(Lny1;JZ)Lny1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic b(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Landroid/os/Message;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->mHandler$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Landroid/os/Message;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lob2;)Lqe2;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->run$lambda$1(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lsf1;)Lqe2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final cancelTask(Ljava/lang/String;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->cancelTask(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final codeFor(Ljava/io/IOException;)Ljava/lang/String;
    .locals 0

    .line 1
    instance-of p0, p1, Ljava/net/SocketTimeoutException;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const-string p0, "ETIMEDOUT"

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    instance-of p0, p1, Ljava/io/FileNotFoundException;

    .line 9
    .line 10
    if-eqz p0, :cond_1

    .line 11
    .line 12
    const-string p0, "ENOENT"

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_1
    instance-of p0, p1, Ljava/net/UnknownHostException;

    .line 16
    .line 17
    if-eqz p0, :cond_2

    .line 18
    .line 19
    const-string p0, "ENOTFOUND"

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_2
    instance-of p0, p1, Ljava/net/ConnectException;

    .line 23
    .line 24
    if-eqz p0, :cond_3

    .line 25
    .line 26
    const-string p0, "ECONNREFUSED"

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_3
    instance-of p0, p1, Ljavax/net/ssl/SSLException;

    .line 30
    .line 31
    if-eqz p0, :cond_4

    .line 32
    .line 33
    const-string p0, "ESSL"

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_4
    instance-of p0, p1, Ljava/net/SocketException;

    .line 37
    .line 38
    if-eqz p0, :cond_5

    .line 39
    .line 40
    const-string p0, "ECONNRESET"

    .line 41
    .line 42
    return-object p0

    .line 43
    :cond_5
    const-string p0, "EUNSPECIFIED"

    .line 44
    .line 45
    return-object p0
.end method

.method public static final completedDownload$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->completedDownload$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic d(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)Lqe2;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->wrapResponseBody$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)Lqe2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final done(Lqe2;)V
    .locals 14

    .line 1
    const-string v0, "utf8"

    .line 2
    .line 3
    const-string v1, "Error from file transformer:"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->isBlobResponse(Lqe2;)Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    invoke-direct {p0, p1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getResponseInfo(Lqe2;Z)Lcom/facebook/react/bridge/WritableMap;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 14
    .line 15
    .line 16
    move-result-object v4

    .line 17
    invoke-direct {p0, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->emitStateEvent(Lcom/facebook/react/bridge/WritableMap;)V

    .line 18
    .line 19
    .line 20
    iget-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 21
    .line 22
    sget-object v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$WhenMappings;->$EnumSwitchMapping$1:[I

    .line 23
    .line 24
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    aget v5, v5, v6

    .line 29
    .line 30
    const-string v6, ""

    .line 31
    .line 32
    const-string v7, "?append=true"

    .line 33
    .line 34
    const/4 v8, -0x1

    .line 35
    const/4 v9, 0x0

    .line 36
    const-string v10, "path"

    .line 37
    .line 38
    const/4 v11, 0x2

    .line 39
    const/4 v12, 0x0

    .line 40
    const/4 v13, 0x1

    .line 41
    if-eq v5, v13, :cond_9

    .line 42
    .line 43
    if-ne v5, v11, :cond_8

    .line 44
    .line 45
    iget-object v0, p1, Lqe2;->d0:Lte2;

    .line 46
    .line 47
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Lte2;->byteStream()Ljava/io/InputStream;

    .line 51
    .line 52
    .line 53
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 54
    const/high16 v2, 0x10000

    .line 55
    .line 56
    :try_start_1
    new-array v2, v2, [B

    .line 57
    .line 58
    :cond_0
    invoke-virtual {v1, v2}, Ljava/io/InputStream;->read([B)I

    .line 59
    .line 60
    .line 61
    move-result v4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    if-ne v4, v8, :cond_0

    .line 63
    .line 64
    :try_start_2
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :catchall_0
    move-exception v2

    .line 69
    :try_start_3
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0

    .line 70
    .line 71
    .line 72
    :catch_0
    :try_start_4
    throw v2
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1

    .line 73
    :catch_1
    :goto_0
    :try_start_5
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fileResponse:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 74
    .line 75
    if-nez v1, :cond_1

    .line 76
    .line 77
    move-object v1, v0

    .line 78
    check-cast v1, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;
    :try_end_5
    .catch Ljava/lang/ClassCastException; {:try_start_5 .. :try_end_5} :catch_2

    .line 79
    .line 80
    :cond_1
    if-eqz v1, :cond_2

    .line 81
    .line 82
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->isDownloadComplete()Z

    .line 83
    .line 84
    .line 85
    move-result v0

    .line 86
    if-nez v0, :cond_2

    .line 87
    .line 88
    const-string v0, "Download interrupted."

    .line 89
    .line 90
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    filled-new-array {v0, v1}, [Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    goto/16 :goto_5

    .line 102
    .line 103
    :cond_2
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 104
    .line 105
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    invoke-static {v0, v7, v6}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 113
    .line 114
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->keyPath:Ljava/lang/String;

    .line 115
    .line 116
    if-eqz v1, :cond_3

    .line 117
    .line 118
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 119
    .line 120
    new-instance v1, Ljava/io/File;

    .line 121
    .line 122
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 123
    .line 124
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 125
    .line 126
    .line 127
    invoke-direct {v1, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->keyPath:Ljava/lang/String;

    .line 131
    .line 132
    iget v4, p1, Lqe2;->a0:I

    .line 133
    .line 134
    invoke-virtual {v0, v1, v2, v4, v13}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->keptForKey$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Ljava/lang/String;IZ)Ljava/io/File;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    invoke-virtual {v0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 143
    .line 144
    :cond_3
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 145
    .line 146
    .line 147
    move-result-object v1

    .line 148
    filled-new-array {v12, v10, v0, v1}, [Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 153
    .line 154
    .line 155
    goto/16 :goto_5

    .line 156
    .line 157
    :catch_2
    if-eqz v0, :cond_7

    .line 158
    .line 159
    :try_start_6
    invoke-virtual {v0}, Lte2;->source()Ltl;

    .line 160
    .line 161
    .line 162
    move-result-object p1

    .line 163
    invoke-interface {p1}, Ltl;->f()Luk;

    .line 164
    .line 165
    .line 166
    move-result-object p1

    .line 167
    iget-wide v1, p1, Luk;->X:J

    .line 168
    .line 169
    const-wide/16 v4, 0x0

    .line 170
    .line 171
    cmp-long p1, v1, v4

    .line 172
    .line 173
    if-lez p1, :cond_4

    .line 174
    .line 175
    move p1, v13

    .line 176
    goto :goto_1

    .line 177
    :cond_4
    move p1, v9

    .line 178
    :goto_1
    invoke-virtual {v0}, Lte2;->contentLength()J

    .line 179
    .line 180
    .line 181
    move-result-wide v1

    .line 182
    cmp-long v1, v1, v4

    .line 183
    .line 184
    if-lez v1, :cond_5

    .line 185
    .line 186
    move v9, v13

    .line 187
    :cond_5
    if-eqz p1, :cond_6

    .line 188
    .line 189
    if-eqz v9, :cond_6

    .line 190
    .line 191
    invoke-virtual {v0}, Lte2;->string()Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v12
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_3

    .line 195
    goto :goto_2

    .line 196
    :catch_3
    move-exception p1

    .line 197
    invoke-virtual {p1}, Ljava/lang/Throwable;->printStackTrace()V

    .line 198
    .line 199
    .line 200
    :cond_6
    :goto_2
    const-string p1, "Unexpected FileStorage response file: "

    .line 201
    .line 202
    invoke-static {p1, v12}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 203
    .line 204
    .line 205
    move-result-object p1

    .line 206
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 207
    .line 208
    .line 209
    move-result-object v0

    .line 210
    filled-new-array {p1, v0}, [Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object p1

    .line 214
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 215
    .line 216
    .line 217
    goto/16 :goto_4

    .line 218
    .line 219
    :cond_7
    const-string p1, "Unexpected FileStorage response with no file."

    .line 220
    .line 221
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    filled-new-array {p1, v0}, [Ljava/lang/Object;

    .line 226
    .line 227
    .line 228
    move-result-object p1

    .line 229
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 230
    .line 231
    .line 232
    goto/16 :goto_4

    .line 233
    .line 234
    :cond_8
    invoke-static {v4}, Loy3;->c(Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    throw v12

    .line 238
    :cond_9
    if-eqz v2, :cond_b

    .line 239
    .line 240
    :try_start_7
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 241
    .line 242
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAuto()Ljava/lang/Boolean;

    .line 243
    .line 244
    .line 245
    move-result-object v2

    .line 246
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 247
    .line 248
    .line 249
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 250
    .line 251
    .line 252
    move-result v2

    .line 253
    if-eqz v2, :cond_b

    .line 254
    .line 255
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 256
    .line 257
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 258
    .line 259
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getTmpPath(Ljava/lang/String;)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    iget-object v1, p1, Lqe2;->d0:Lte2;

    .line 264
    .line 265
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 266
    .line 267
    .line 268
    invoke-virtual {v1}, Lte2;->byteStream()Ljava/io/InputStream;

    .line 269
    .line 270
    .line 271
    move-result-object v1

    .line 272
    new-instance v2, Ljava/io/FileOutputStream;

    .line 273
    .line 274
    new-instance v4, Ljava/io/File;

    .line 275
    .line 276
    invoke-direct {v4, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 277
    .line 278
    .line 279
    invoke-direct {v2, v4}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    .line 280
    .line 281
    .line 282
    const/16 v4, 0x2800

    .line 283
    .line 284
    new-array v4, v4, [B

    .line 285
    .line 286
    :goto_3
    invoke-virtual {v1, v4}, Ljava/io/InputStream;->read([B)I

    .line 287
    .line 288
    .line 289
    move-result v5

    .line 290
    if-eq v5, v8, :cond_a

    .line 291
    .line 292
    invoke-virtual {v2, v4, v9, v5}, Ljava/io/FileOutputStream;->write([BII)V

    .line 293
    .line 294
    .line 295
    goto :goto_3

    .line 296
    :cond_a
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V

    .line 297
    .line 298
    .line 299
    invoke-virtual {v2}, Ljava/io/OutputStream;->flush()V

    .line 300
    .line 301
    .line 302
    invoke-virtual {v2}, Ljava/io/FileOutputStream;->close()V

    .line 303
    .line 304
    .line 305
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 306
    .line 307
    .line 308
    move-result-object v1

    .line 309
    filled-new-array {v12, v10, v0, v1}, [Ljava/lang/Object;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 314
    .line 315
    .line 316
    goto/16 :goto_5

    .line 317
    .line 318
    :cond_b
    iget-object v2, p1, Lqe2;->d0:Lte2;

    .line 319
    .line 320
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 321
    .line 322
    .line 323
    invoke-virtual {v2}, Lte2;->bytes()[B

    .line 324
    .line 325
    .line 326
    move-result-object v2

    .line 327
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->shouldTransformFile()Z

    .line 328
    .line 329
    .line 330
    move-result v4

    .line 331
    if-eqz v4, :cond_f

    .line 332
    .line 333
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFileTransformer;->sharedFileTransformer:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFileTransformer$FileTransformer;

    .line 334
    .line 335
    if-eqz v0, :cond_e

    .line 336
    .line 337
    iget-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 338
    .line 339
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 340
    .line 341
    .line 342
    invoke-static {v4, v7, v6}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 343
    .line 344
    .line 345
    move-result-object v4

    .line 346
    iput-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 347
    .line 348
    new-instance v4, Ljava/io/File;

    .line 349
    .line 350
    iget-object v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 351
    .line 352
    invoke-direct {v4, v5}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 353
    .line 354
    .line 355
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    .line 356
    .line 357
    .line 358
    move-result v5

    .line 359
    if-nez v5, :cond_c

    .line 360
    .line 361
    invoke-virtual {v4}, Ljava/io/File;->createNewFile()Z
    :try_end_7
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_6

    .line 362
    .line 363
    .line 364
    :cond_c
    :try_start_8
    new-instance v5, Ljava/io/FileOutputStream;

    .line 365
    .line 366
    invoke-direct {v5, v4}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_4

    .line 367
    .line 368
    .line 369
    :try_start_9
    invoke-interface {v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFileTransformer$FileTransformer;->onWriteFile([B)[B

    .line 370
    .line 371
    .line 372
    move-result-object v0

    .line 373
    invoke-virtual {v5, v0}, Ljava/io/FileOutputStream;->write([B)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 374
    .line 375
    .line 376
    :try_start_a
    invoke-virtual {v5}, Ljava/io/FileOutputStream;->close()V
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_4

    .line 377
    .line 378
    .line 379
    :try_start_b
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->keyPath:Ljava/lang/String;

    .line 380
    .line 381
    if-eqz v0, :cond_d

    .line 382
    .line 383
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 384
    .line 385
    iget v2, p1, Lqe2;->a0:I

    .line 386
    .line 387
    invoke-virtual {v1, v4, v0, v2, v13}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->keptForKey$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Ljava/lang/String;IZ)Ljava/io/File;

    .line 388
    .line 389
    .line 390
    move-result-object v0

    .line 391
    invoke-virtual {v0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 392
    .line 393
    .line 394
    move-result-object v0

    .line 395
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 396
    .line 397
    :cond_d
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 398
    .line 399
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 400
    .line 401
    .line 402
    move-result-object v1

    .line 403
    filled-new-array {v12, v10, v0, v1}, [Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object v0

    .line 407
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V
    :try_end_b
    .catch Ljava/io/IOException; {:try_start_b .. :try_end_b} :catch_6

    .line 408
    .line 409
    .line 410
    return-void

    .line 411
    :catchall_1
    move-exception v0

    .line 412
    :try_start_c
    throw v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_2

    .line 413
    :catchall_2
    move-exception v2

    .line 414
    :try_start_d
    invoke-static {v5, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 415
    .line 416
    .line 417
    throw v2
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_d .. :try_end_d} :catch_4

    .line 418
    :catch_4
    move-exception v0

    .line 419
    :try_start_e
    invoke-virtual {v0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 420
    .line 421
    .line 422
    move-result-object v0

    .line 423
    new-instance v2, Ljava/lang/StringBuilder;

    .line 424
    .line 425
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 426
    .line 427
    .line 428
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 429
    .line 430
    .line 431
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 432
    .line 433
    .line 434
    move-result-object v0

    .line 435
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 436
    .line 437
    .line 438
    move-result-object v1

    .line 439
    filled-new-array {v0, v1}, [Ljava/lang/Object;

    .line 440
    .line 441
    .line 442
    move-result-object v0

    .line 443
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 444
    .line 445
    .line 446
    :goto_4
    return-void

    .line 447
    :cond_e
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 448
    .line 449
    const-string v1, "Write file with transform was specified but the shared file transformer is not set"

    .line 450
    .line 451
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 452
    .line 453
    .line 454
    throw v0

    .line 455
    :cond_f
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 456
    .line 457
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;->BASE64:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;
    :try_end_e
    .catch Ljava/io/IOException; {:try_start_e .. :try_end_e} :catch_6

    .line 458
    .line 459
    const-string v5, "base64"

    .line 460
    .line 461
    if-ne v1, v4, :cond_10

    .line 462
    .line 463
    :try_start_f
    invoke-static {v2, v11}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 464
    .line 465
    .line 466
    move-result-object v0

    .line 467
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 468
    .line 469
    .line 470
    move-result-object v1

    .line 471
    filled-new-array {v12, v5, v0, v1}, [Ljava/lang/Object;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V
    :try_end_f
    .catch Ljava/io/IOException; {:try_start_f .. :try_end_f} :catch_6

    .line 476
    .line 477
    .line 478
    return-void

    .line 479
    :cond_10
    :try_start_10
    const-string v1, "UTF-8"

    .line 480
    .line 481
    invoke-static {v1}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 482
    .line 483
    .line 484
    move-result-object v1

    .line 485
    invoke-virtual {v1}, Ljava/nio/charset/Charset;->newDecoder()Ljava/nio/charset/CharsetDecoder;

    .line 486
    .line 487
    .line 488
    move-result-object v4

    .line 489
    invoke-static {v2}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 490
    .line 491
    .line 492
    move-result-object v6

    .line 493
    invoke-virtual {v4, v6}, Ljava/nio/charset/CharsetDecoder;->decode(Ljava/nio/ByteBuffer;)Ljava/nio/CharBuffer;

    .line 494
    .line 495
    .line 496
    new-instance v4, Ljava/lang/String;

    .line 497
    .line 498
    invoke-direct {v4, v2, v1}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 499
    .line 500
    .line 501
    filled-new-array {v12, v0, v4}, [Ljava/lang/Object;

    .line 502
    .line 503
    .line 504
    move-result-object v1

    .line 505
    invoke-direct {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V
    :try_end_10
    .catch Ljava/nio/charset/CharacterCodingException; {:try_start_10 .. :try_end_10} :catch_5
    .catch Ljava/io/IOException; {:try_start_10 .. :try_end_10} :catch_6

    .line 506
    .line 507
    .line 508
    goto :goto_5

    .line 509
    :catch_5
    :try_start_11
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 510
    .line 511
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;->UTF8:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 512
    .line 513
    if-ne v1, v4, :cond_11

    .line 514
    .line 515
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 516
    .line 517
    .line 518
    move-result-object v1

    .line 519
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 520
    .line 521
    .line 522
    new-instance v4, Ljava/lang/String;

    .line 523
    .line 524
    invoke-direct {v4, v2, v1}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 525
    .line 526
    .line 527
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 528
    .line 529
    .line 530
    move-result-object v1

    .line 531
    filled-new-array {v12, v0, v4, v1}, [Ljava/lang/Object;

    .line 532
    .line 533
    .line 534
    move-result-object v0

    .line 535
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 536
    .line 537
    .line 538
    goto :goto_5

    .line 539
    :cond_11
    invoke-static {v2, v11}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 540
    .line 541
    .line 542
    move-result-object v0

    .line 543
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 544
    .line 545
    .line 546
    move-result-object v1

    .line 547
    filled-new-array {v12, v5, v0, v1}, [Ljava/lang/Object;

    .line 548
    .line 549
    .line 550
    move-result-object v0

    .line 551
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V
    :try_end_11
    .catch Ljava/io/IOException; {:try_start_11 .. :try_end_11} :catch_6

    .line 552
    .line 553
    .line 554
    goto :goto_5

    .line 555
    :catch_6
    const-string v0, "ReactNativeBlobUtil failed to encode response data to BASE64 string."

    .line 556
    .line 557
    invoke-interface {v3}, Lcom/facebook/react/bridge/WritableMap;->copy()Lcom/facebook/react/bridge/WritableMap;

    .line 558
    .line 559
    .line 560
    move-result-object v1

    .line 561
    filled-new-array {v0, v1}, [Ljava/lang/Object;

    .line 562
    .line 563
    .line 564
    move-result-object v0

    .line 565
    invoke-direct {p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 566
    .line 567
    .line 568
    :goto_5
    iget-object p1, p1, Lqe2;->d0:Lte2;

    .line 569
    .line 570
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 571
    .line 572
    .line 573
    invoke-virtual {p1}, Lte2;->close()V

    .line 574
    .line 575
    .line 576
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 577
    .line 578
    .line 579
    return-void
.end method

.method public static final downloadDestination$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadDestination$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final downloadManagerCancelled()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->endDownloadManager()V

    .line 2
    .line 3
    .line 4
    const-string v0, "ECANCELED"

    .line 5
    .line 6
    const-string v1, "The download was cancelled"

    .line 7
    .line 8
    invoke-direct {p0, v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public static final downloadManagerEnded$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerEnded$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final downloadManagerOutcome$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;ILjava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerOutcome$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;ILjava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final downloadManagerReason$com_dsh_mobile_react_native_blob_util_release(I)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerReason$com_dsh_mobile_react_native_blob_util_release(I)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final downloadedFile$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadedFile$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic e(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->startDownloadManager$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emitStateEvent(Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 14
    .line 15
    const-string v0, "ReactNativeBlobUtilState"

    .line 16
    .line 17
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public static final enableTls12OnPreLollipop(Lny1;)Lny1;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->enableTls12OnPreLollipop(Lny1;)Lny1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final endDownloadManager()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->future:Ljava/util/concurrent/Future;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    invoke-interface {v0, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 7
    .line 8
    .line 9
    :cond_0
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->scheduledExecutorService:Ljava/util/concurrent/ScheduledExecutorService;

    .line 10
    .line 11
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerRequests:Ljava/util/Map;

    .line 15
    .line 16
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 17
    .line 18
    invoke-interface {v0, v1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    :try_start_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v0, p0}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    .line 33
    .line 34
    :catch_0
    return-void
.end method

.method private final fail(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "code"

    .line 6
    .line 7
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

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
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const/4 p1, 0x0

    .line 20
    filled-new-array {v0, p1, p1}, [Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method private final getHeaderIgnoreCases(Lh31;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 33
    invoke-virtual {p1, p2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    if-eqz p0, :cond_0

    return-object p0

    .line 34
    :cond_0
    sget-object p0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2, p0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object p0

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1, p0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p0

    if-nez p0, :cond_1

    const-string p0, ""

    :cond_1
    return-object p0
.end method

.method private final getHeaderIgnoreCases(Ljava/util/HashMap;Ljava/lang/String;)Ljava/lang/String;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            ")",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1, p2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Ljava/lang/String;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-object p0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p2, p0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1, p0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Ljava/lang/String;

    .line 27
    .line 28
    if-nez p0, :cond_1

    .line 29
    .line 30
    const-string p0, ""

    .line 31
    .line 32
    :cond_1
    return-object p0
.end method

.method private static synthetic getMHandler$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method public static final getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final getReportUploadProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportUploadProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final getResponseInfo(Lqe2;Z)Lcom/facebook/react/bridge/WritableMap;
    .locals 6

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "status"

    .line 6
    .line 7
    iget v2, p1, Lqe2;->a0:I

    .line 8
    .line 9
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 10
    .line 11
    .line 12
    const-string v1, "state"

    .line 13
    .line 14
    const-string v2, "2"

    .line 15
    .line 16
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v1, "taskId"

    .line 20
    .line 21
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 22
    .line 23
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const-string v1, "timeout"

    .line 27
    .line 28
    const/4 v2, 0x0

    .line 29
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 37
    .line 38
    iget-object p1, p1, Lqe2;->c0:Lh31;

    .line 39
    .line 40
    invoke-virtual {v3, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->headerFields$com_dsh_mobile_react_native_blob_util_release(Lh31;)Ljava/util/Map;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    invoke-interface {v3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    if-eqz v4, :cond_0

    .line 57
    .line 58
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    check-cast v4, Ljava/util/Map$Entry;

    .line 63
    .line 64
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    check-cast v5, Ljava/lang/String;

    .line 69
    .line 70
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v4

    .line 74
    check-cast v4, Ljava/lang/String;

    .line 75
    .line 76
    invoke-interface {v1, v5, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 81
    .line 82
    .line 83
    move-result-object v3

    .line 84
    iget-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->redirects:Ljava/util/ArrayList;

    .line 85
    .line 86
    invoke-virtual {v4}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 87
    .line 88
    .line 89
    move-result-object v4

    .line 90
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 94
    .line 95
    .line 96
    move-result v5

    .line 97
    if-eqz v5, :cond_1

    .line 98
    .line 99
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v5

    .line 103
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    check-cast v5, Ljava/lang/String;

    .line 107
    .line 108
    invoke-interface {v3, v5}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_1
    const-string v4, "redirects"

    .line 113
    .line 114
    invoke-interface {v0, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 115
    .line 116
    .line 117
    const-string v3, "headers"

    .line 118
    .line 119
    invoke-interface {v0, v3, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 120
    .line 121
    .line 122
    const-string v1, "content-type"

    .line 123
    .line 124
    invoke-direct {p0, p1, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getHeaderIgnoreCases(Lh31;Ljava/lang/String;)Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    sget-object p1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 129
    .line 130
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    invoke-virtual {p0, p1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    const-string p1, "blob"

    .line 141
    .line 142
    if-nez p2, :cond_4

    .line 143
    .line 144
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 145
    .line 146
    .line 147
    move-result p2

    .line 148
    const-string v1, "text"

    .line 149
    .line 150
    if-eqz p2, :cond_2

    .line 151
    .line 152
    const-string p2, "text/"

    .line 153
    .line 154
    invoke-static {p0, p2, v2}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 155
    .line 156
    .line 157
    move-result p2

    .line 158
    if-eqz p2, :cond_3

    .line 159
    .line 160
    :cond_2
    move-object p1, v1

    .line 161
    goto :goto_2

    .line 162
    :cond_3
    const-string p2, "application/json"

    .line 163
    .line 164
    invoke-static {p0, p2, v2}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 165
    .line 166
    .line 167
    move-result p0

    .line 168
    if-eqz p0, :cond_4

    .line 169
    .line 170
    const-string p1, "json"

    .line 171
    .line 172
    :cond_4
    :goto_2
    const-string p0, "respType"

    .line 173
    .line 174
    invoke-interface {v0, p0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    return-object v0
.end method

.method public static final headerFields$com_dsh_mobile_react_native_blob_util_release(Lh31;)Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lh31;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->headerFields$com_dsh_mobile_react_native_blob_util_release(Lh31;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final varargs declared-synchronized invokeCallback([Ljava/lang/Object;)V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->callbackfired:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    :try_start_1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->callback:Lcom/facebook/react/bridge/Callback;

    .line 9
    .line 10
    array-length v1, p1

    .line 11
    invoke-static {p1, v1}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/Callback;->invoke([Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    const/4 p1, 0x1

    .line 19
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->callbackfired:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    monitor-exit p0

    .line 22
    return-void

    .line 23
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 24
    throw p1

    .line 25
    :catchall_0
    move-exception p1

    .line 26
    goto :goto_0
.end method

.method public static final isBinaryContentType$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->isBinaryContentType$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method private final isBlobResponse(Lqe2;)Z
    .locals 2

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    iget-object p1, p1, Lqe2;->c0:Lh31;

    .line 4
    .line 5
    const-string v1, "Content-Type"

    .line 6
    .line 7
    invoke-direct {p0, p1, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getHeaderIgnoreCases(Lh31;Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getBinaryContentTypes()Lcom/facebook/react/bridge/ReadableArray;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {v0, p1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->isBinaryContentType$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0
.end method

.method private final isValidWifiNetwork(Landroid/net/ConnectivityManager;Landroid/net/Network;)Z
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Landroid/net/ConnectivityManager;->getNetworkInfo(Landroid/net/Network;)Landroid/net/NetworkInfo;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p1, p2}, Landroid/net/ConnectivityManager;->getNetworkCapabilities(Landroid/net/Network;)Landroid/net/NetworkCapabilities;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    const/4 p2, 0x0

    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/net/NetworkInfo;->isConnected()Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    return p2

    .line 21
    :cond_0
    const/4 p0, 0x1

    .line 22
    invoke-virtual {p1, p0}, Landroid/net/NetworkCapabilities;->hasTransport(I)Z

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    return p0

    .line 27
    :cond_1
    return p2
.end method

.method public static final keptForKey$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Ljava/lang/String;IZ)Ljava/io/File;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->keptForKey$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Ljava/lang/String;IZ)Ljava/io/File;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private static final mHandler$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Landroid/os/Message;)Z
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p1, Landroid/os/Message;->what:I

    .line 5
    .line 6
    const/16 v1, 0x522

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    if-ne v0, v1, :cond_3

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/os/Message;->getData()Landroid/os/Bundle;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const-string v0, "downloadManagerId"

    .line 16
    .line 17
    invoke-virtual {p1, v0}, Landroid/os/BaseBundle;->getLong(Ljava/lang/String;)J

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 22
    .line 23
    cmp-long p1, v0, v3

    .line 24
    .line 25
    if-nez p1, :cond_3

    .line 26
    .line 27
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    const-string v1, "download"

    .line 38
    .line 39
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    check-cast v0, Landroid/app/DownloadManager;

    .line 47
    .line 48
    new-instance v1, Landroid/app/DownloadManager$Query;

    .line 49
    .line 50
    invoke-direct {v1}, Landroid/app/DownloadManager$Query;-><init>()V

    .line 51
    .line 52
    .line 53
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 54
    .line 55
    new-array v5, v2, [J

    .line 56
    .line 57
    const/4 v6, 0x0

    .line 58
    aput-wide v3, v5, v6

    .line 59
    .line 60
    invoke-virtual {v1, v5}, Landroid/app/DownloadManager$Query;->setFilterById([J)Landroid/app/DownloadManager$Query;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v1}, Landroid/app/DownloadManager;->query(Landroid/app/DownloadManager$Query;)Landroid/database/Cursor;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    if-eqz v0, :cond_3

    .line 68
    .line 69
    invoke-interface {v0}, Landroid/database/Cursor;->moveToFirst()Z

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    if-nez v1, :cond_0

    .line 74
    .line 75
    invoke-interface {v0}, Landroid/database/Cursor;->close()V

    .line 76
    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_0
    const-string v1, "bytes_so_far"

    .line 80
    .line 81
    invoke-interface {v0, v1}, Landroid/database/Cursor;->getColumnIndex(Ljava/lang/String;)I

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    invoke-interface {v0, v1}, Landroid/database/Cursor;->getLong(I)J

    .line 86
    .line 87
    .line 88
    move-result-wide v3

    .line 89
    const-string v1, "total_size"

    .line 90
    .line 91
    invoke-interface {v0, v1}, Landroid/database/Cursor;->getColumnIndex(Ljava/lang/String;)I

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    invoke-interface {v0, v1}, Landroid/database/Cursor;->getLong(I)J

    .line 96
    .line 97
    .line 98
    move-result-wide v5

    .line 99
    invoke-interface {v0}, Landroid/database/Cursor;->close()V

    .line 100
    .line 101
    .line 102
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 103
    .line 104
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 105
    .line 106
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 107
    .line 108
    .line 109
    move-result-object v0

    .line 110
    const-wide/16 v7, 0x0

    .line 111
    .line 112
    cmp-long v1, v5, v7

    .line 113
    .line 114
    if-lez v1, :cond_1

    .line 115
    .line 116
    long-to-float v1, v3

    .line 117
    long-to-float v7, v5

    .line 118
    div-float/2addr v1, v7

    .line 119
    goto :goto_0

    .line 120
    :cond_1
    const/4 v1, 0x0

    .line 121
    :goto_0
    if-eqz v0, :cond_2

    .line 122
    .line 123
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->shouldReport(F)Z

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    if-eqz v0, :cond_2

    .line 128
    .line 129
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 134
    .line 135
    invoke-static {v1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v1

    .line 139
    const-string v7, "taskId"

    .line 140
    .line 141
    invoke-interface {v0, v7, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    const-string v1, "written"

    .line 145
    .line 146
    long-to-double v7, v3

    .line 147
    invoke-interface {v0, v1, v7, v8}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 148
    .line 149
    .line 150
    const-string v1, "total"

    .line 151
    .line 152
    long-to-double v7, v5

    .line 153
    invoke-interface {v0, v1, v7, v8}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 154
    .line 155
    .line 156
    const-string v1, "chunk"

    .line 157
    .line 158
    const-string v7, ""

    .line 159
    .line 160
    invoke-interface {v0, v1, v7}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 164
    .line 165
    .line 166
    move-result-object p1

    .line 167
    const-class v1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 168
    .line 169
    invoke-virtual {p1, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 170
    .line 171
    .line 172
    move-result-object p1

    .line 173
    check-cast p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 174
    .line 175
    const-string v1, "ReactNativeBlobUtilProgress"

    .line 176
    .line 177
    invoke-interface {p1, v1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 178
    .line 179
    .line 180
    :cond_2
    cmp-long p1, v5, v3

    .line 181
    .line 182
    if-nez p1, :cond_3

    .line 183
    .line 184
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->future:Ljava/util/concurrent/Future;

    .line 185
    .line 186
    if-eqz p0, :cond_3

    .line 187
    .line 188
    invoke-interface {p0, v2}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 189
    .line 190
    .line 191
    :cond_3
    :goto_1
    return v2
.end method

.method public static final mayResend$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->mayResend$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method private final networkMatchesTargetIp(Landroid/net/ConnectivityManager;Landroid/net/Network;Ljava/lang/String;Ljava/net/InetAddress;)Z
    .locals 0

    .line 1
    invoke-virtual {p1, p2}, Landroid/net/ConnectivityManager;->getLinkProperties(Landroid/net/Network;)Landroid/net/LinkProperties;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_3

    .line 6
    .line 7
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 8
    .line 9
    const/16 p2, 0x1e

    .line 10
    .line 11
    if-lt p1, p2, :cond_0

    .line 12
    .line 13
    invoke-static {p0}, Lx0;->r(Landroid/net/LinkProperties;)Ljava/net/Inet4Address;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/net/Inet4Address;->getHostAddress()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-static {p1, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    if-nez p1, :cond_2

    .line 28
    .line 29
    :cond_0
    if-eqz p4, :cond_3

    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/net/LinkProperties;->getRoutes()Ljava/util/List;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    if-eqz p1, :cond_3

    .line 44
    .line 45
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    check-cast p1, Landroid/net/RouteInfo;

    .line 50
    .line 51
    invoke-virtual {p1}, Landroid/net/RouteInfo;->isDefaultRoute()Z

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    if-nez p2, :cond_1

    .line 56
    .line 57
    invoke-virtual {p1, p4}, Landroid/net/RouteInfo;->matches(Ljava/net/InetAddress;)Z

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    if-eqz p1, :cond_1

    .line 62
    .line 63
    :cond_2
    const/4 p0, 0x1

    .line 64
    return p0

    .line 65
    :cond_3
    const/4 p0, 0x0

    .line 66
    return p0
.end method

.method public static final newConnectionPool$com_dsh_mobile_react_native_blob_util_release()Lh50;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->newConnectionPool$com_dsh_mobile_react_native_blob_util_release()Lh50;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method

.method public static final prepareDownloadTarget$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Z)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->prepareDownloadTarget$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Z)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final proceedOnce$com_dsh_mobile_react_native_blob_util_release(Lsf1;Lgd2;Lkotlin/jvm/functions/Function1;)Lqe2;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsf1;",
            "Lgd2;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lqe2;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->proceedOnce$com_dsh_mobile_react_native_blob_util_release(Lsf1;Lgd2;Lkotlin/jvm/functions/Function1;)Lqe2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final releaseTaskResource()V
    .locals 2

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskTable:Ljava/util/HashMap;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    :cond_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->androidDownloadManagerTaskTable:Ljava/util/HashMap;

    .line 17
    .line 18
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    :cond_1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->uploadProgressReport:Ljava/util/HashMap;

    .line 32
    .line 33
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 42
    .line 43
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    :cond_2
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->progressReport:Ljava/util/HashMap;

    .line 47
    .line 48
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_3

    .line 55
    .line 56
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 57
    .line 58
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    :cond_3
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 62
    .line 63
    if-eqz p0, :cond_4

    .line 64
    .line 65
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->clearRequestBody()Z

    .line 66
    .line 67
    .line 68
    :cond_4
    return-void
.end method

.method private static final run$lambda$1(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lsf1;)Lqe2;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->redirects:Ljava/util/ArrayList;

    .line 5
    .line 6
    check-cast p1, Lob2;

    .line 7
    .line 8
    iget-object v0, p1, Lob2;->f:Lgd2;

    .line 9
    .line 10
    iget-object v1, v0, Lgd2;->b:Ly41;

    .line 11
    .line 12
    iget-object v1, v1, Ly41;->i:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 18
    .line 19
    invoke-virtual {p1, v0}, Lob2;->b(Lgd2;)Lqe2;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->withoutRetryAfter$com_dsh_mobile_react_native_blob_util_release(Lqe2;)Lqe2;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0
.end method

.method private static final run$lambda$2(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;Lsf1;)Lqe2;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->wrapResponseBody(Lsf1;Lgd2;)Lqe2;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private final shouldTransformFile()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getTransformFile()Ljava/lang/Boolean;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getFileCache()Ljava/lang/Boolean;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-nez v0, :cond_0

    .line 30
    .line 31
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 32
    .line 33
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPath()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    if-eqz p0, :cond_1

    .line 38
    .line 39
    :cond_0
    const/4 p0, 0x1

    .line 40
    return p0

    .line 41
    :cond_1
    const/4 p0, 0x0

    .line 42
    return p0
.end method

.method private final startDownloadManager(Landroid/content/Context;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 12

    .line 1
    const-string v0, "mediaScannable"

    .line 2
    .line 3
    const-string v1, "mime"

    .line 4
    .line 5
    const-string v2, "path"

    .line 6
    .line 7
    const-string v3, "storeLocal"

    .line 8
    .line 9
    const-string v4, "storeInDownloads"

    .line 10
    .line 11
    const-string v5, "description"

    .line 12
    .line 13
    const-string v6, "notification"

    .line 14
    .line 15
    const-string v7, "title"

    .line 16
    .line 17
    :try_start_0
    new-instance v8, Landroid/app/DownloadManager$Request;

    .line 18
    .line 19
    iget-object v9, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->url:Ljava/lang/String;

    .line 20
    .line 21
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-static {v9}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 25
    .line 26
    .line 27
    move-result-object v9

    .line 28
    invoke-direct {v8, v9}, Landroid/app/DownloadManager$Request;-><init>(Landroid/net/Uri;)V

    .line 29
    .line 30
    .line 31
    invoke-interface {p2, v6}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 32
    .line 33
    .line 34
    move-result v9

    .line 35
    const/4 v10, 0x1

    .line 36
    if-eqz v9, :cond_0

    .line 37
    .line 38
    invoke-interface {p2, v6}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    if-eqz v6, :cond_0

    .line 43
    .line 44
    invoke-virtual {v8, v10}, Landroid/app/DownloadManager$Request;->setNotificationVisibility(I)Landroid/app/DownloadManager$Request;

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    const/4 v6, 0x2

    .line 49
    invoke-virtual {v8, v6}, Landroid/app/DownloadManager$Request;->setNotificationVisibility(I)Landroid/app/DownloadManager$Request;

    .line 50
    .line 51
    .line 52
    :goto_0
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 53
    .line 54
    .line 55
    move-result v6

    .line 56
    const/4 v9, 0x0

    .line 57
    if-eqz v6, :cond_1

    .line 58
    .line 59
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v6

    .line 63
    goto :goto_1

    .line 64
    :cond_1
    move-object v6, v9

    .line 65
    :goto_1
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 66
    .line 67
    .line 68
    move-result v7

    .line 69
    if-eqz v7, :cond_2

    .line 70
    .line 71
    invoke-virtual {v8, v6}, Landroid/app/DownloadManager$Request;->setTitle(Ljava/lang/CharSequence;)Landroid/app/DownloadManager$Request;

    .line 72
    .line 73
    .line 74
    :cond_2
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 75
    .line 76
    .line 77
    move-result v7

    .line 78
    if-eqz v7, :cond_3

    .line 79
    .line 80
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v5

    .line 84
    invoke-virtual {v8, v5}, Landroid/app/DownloadManager$Request;->setDescription(Ljava/lang/CharSequence;)Landroid/app/DownloadManager$Request;

    .line 85
    .line 86
    .line 87
    :cond_3
    sget v5, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 88
    .line 89
    const/16 v7, 0x1d

    .line 90
    .line 91
    const/4 v11, 0x0

    .line 92
    if-lt v5, v7, :cond_4

    .line 93
    .line 94
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 95
    .line 96
    .line 97
    move-result v5

    .line 98
    if-eqz v5, :cond_4

    .line 99
    .line 100
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    if-eqz v4, :cond_4

    .line 105
    .line 106
    move v4, v10

    .line 107
    goto :goto_2

    .line 108
    :cond_4
    move v4, v11

    .line 109
    :goto_2
    iput-boolean v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->toDownloadsCollection:Z

    .line 110
    .line 111
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 112
    .line 113
    .line 114
    move-result v4

    .line 115
    if-eqz v4, :cond_5

    .line 116
    .line 117
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 118
    .line 119
    .line 120
    move-result v3

    .line 121
    if-eqz v3, :cond_5

    .line 122
    .line 123
    move v11, v10

    .line 124
    :cond_5
    iget-boolean v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->toDownloadsCollection:Z

    .line 125
    .line 126
    if-nez v3, :cond_8

    .line 127
    .line 128
    if-eqz v11, :cond_7

    .line 129
    .line 130
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 131
    .line 132
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 133
    .line 134
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 135
    .line 136
    .line 137
    move-result-object v3

    .line 138
    invoke-virtual {v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getSystemfolders(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 139
    .line 140
    .line 141
    move-result-object v2

    .line 142
    const-string v3, "DownloadDir"

    .line 143
    .line 144
    invoke-interface {v2, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    check-cast v2, Ljava/lang/String;

    .line 149
    .line 150
    if-eqz v2, :cond_6

    .line 151
    .line 152
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 153
    .line 154
    .line 155
    move-result v3

    .line 156
    if-eqz v3, :cond_6

    .line 157
    .line 158
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 159
    .line 160
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 161
    .line 162
    .line 163
    move-result-object v4

    .line 164
    invoke-virtual {v4}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v4

    .line 168
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v3, v2, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->storeLocalPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v9

    .line 175
    goto :goto_3

    .line 176
    :cond_6
    const-string p1, "ENOENT"

    .line 177
    .line 178
    const-string p2, "The app\'s download directory is not available"

    .line 179
    .line 180
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 184
    .line 185
    .line 186
    return-void

    .line 187
    :cond_7
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 188
    .line 189
    .line 190
    move-result v3

    .line 191
    if-eqz v3, :cond_8

    .line 192
    .line 193
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 194
    .line 195
    .line 196
    move-result-object v9

    .line 197
    :cond_8
    :goto_3
    if-eqz v9, :cond_a

    .line 198
    .line 199
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 200
    .line 201
    new-instance v3, Ljava/io/File;

    .line 202
    .line 203
    invoke-direct {v3, v9}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 204
    .line 205
    .line 206
    iget-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 207
    .line 208
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getOverwrite()Ljava/lang/Boolean;

    .line 209
    .line 210
    .line 211
    move-result-object v4

    .line 212
    sget-object v5, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 213
    .line 214
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 215
    .line 216
    .line 217
    move-result v4

    .line 218
    xor-int/2addr v4, v10

    .line 219
    invoke-virtual {v2, v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->prepareDownloadTarget$com_dsh_mobile_react_native_blob_util_release(Ljava/io/File;Z)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object v3

    .line 223
    if-eqz v3, :cond_9

    .line 224
    .line 225
    const-string p1, "ENOTDIR"

    .line 226
    .line 227
    invoke-direct {p0, p1, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 228
    .line 229
    .line 230
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 231
    .line 232
    .line 233
    return-void

    .line 234
    :cond_9
    invoke-virtual {v2, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadDestination$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    invoke-static {v2}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 239
    .line 240
    .line 241
    move-result-object v2

    .line 242
    invoke-virtual {v8, v2}, Landroid/app/DownloadManager$Request;->setDestinationUri(Landroid/net/Uri;)Landroid/app/DownloadManager$Request;

    .line 243
    .line 244
    .line 245
    :cond_a
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 246
    .line 247
    .line 248
    move-result v2

    .line 249
    if-eqz v2, :cond_b

    .line 250
    .line 251
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v1

    .line 255
    invoke-virtual {v8, v1}, Landroid/app/DownloadManager$Request;->setMimeType(Ljava/lang/String;)Landroid/app/DownloadManager$Request;

    .line 256
    .line 257
    .line 258
    :cond_b
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 259
    .line 260
    .line 261
    move-result v1

    .line 262
    if-eqz v1, :cond_c

    .line 263
    .line 264
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 265
    .line 266
    .line 267
    move-result p2

    .line 268
    if-eqz p2, :cond_c

    .line 269
    .line 270
    invoke-virtual {v8}, Landroid/app/DownloadManager$Request;->allowScanningByMediaScanner()V

    .line 271
    .line 272
    .line 273
    :cond_c
    iget-boolean p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->toDownloadsCollection:Z

    .line 274
    .line 275
    if-eqz p2, :cond_10

    .line 276
    .line 277
    if-eqz v6, :cond_d

    .line 278
    .line 279
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 280
    .line 281
    .line 282
    move-result p2

    .line 283
    if-nez p2, :cond_e

    .line 284
    .line 285
    :cond_d
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 286
    .line 287
    .line 288
    move-result-object p2

    .line 289
    invoke-virtual {p2}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 290
    .line 291
    .line 292
    move-result-object v6

    .line 293
    :cond_e
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 294
    .line 295
    .line 296
    iget-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 297
    .line 298
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAppendExt()Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object p2

    .line 302
    if-eqz p2, :cond_f

    .line 303
    .line 304
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 305
    .line 306
    .line 307
    move-result v0

    .line 308
    if-eqz v0, :cond_f

    .line 309
    .line 310
    new-instance v0, Ljava/lang/StringBuilder;

    .line 311
    .line 312
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 313
    .line 314
    .line 315
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 316
    .line 317
    .line 318
    const-string v1, "."

    .line 319
    .line 320
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 321
    .line 322
    .line 323
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v6

    .line 330
    :cond_f
    sget-object p2, Landroid/os/Environment;->DIRECTORY_DOWNLOADS:Ljava/lang/String;

    .line 331
    .line 332
    invoke-virtual {v8, p2, v6}, Landroid/app/DownloadManager$Request;->setDestinationInExternalPublicDir(Ljava/lang/String;Ljava/lang/String;)Landroid/app/DownloadManager$Request;

    .line 333
    .line 334
    .line 335
    :cond_10
    iget-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 336
    .line 337
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 338
    .line 339
    .line 340
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 341
    .line 342
    .line 343
    move-result-object p2

    .line 344
    :goto_4
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 345
    .line 346
    .line 347
    move-result v0

    .line 348
    if-eqz v0, :cond_11

    .line 349
    .line 350
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 355
    .line 356
    invoke-interface {v1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 357
    .line 358
    .line 359
    move-result-object v1

    .line 360
    invoke-virtual {v8, v0, v1}, Landroid/app/DownloadManager$Request;->addRequestHeader(Ljava/lang/String;Ljava/lang/String;)Landroid/app/DownloadManager$Request;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 361
    .line 362
    .line 363
    goto :goto_4

    .line 364
    :cond_11
    :try_start_1
    new-instance p2, Ljava/net/URL;

    .line 365
    .line 366
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->url:Ljava/lang/String;

    .line 367
    .line 368
    invoke-direct {p2, v0}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    .line 372
    .line 373
    .line 374
    move-result-object v0

    .line 375
    invoke-virtual {p2}, Ljava/net/URL;->getProtocol()Ljava/lang/String;

    .line 376
    .line 377
    .line 378
    move-result-object v1

    .line 379
    invoke-virtual {p2}, Ljava/net/URL;->getHost()Ljava/lang/String;

    .line 380
    .line 381
    .line 382
    move-result-object p2

    .line 383
    new-instance v2, Ljava/lang/StringBuilder;

    .line 384
    .line 385
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 386
    .line 387
    .line 388
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 389
    .line 390
    .line 391
    const-string v1, "://"

    .line 392
    .line 393
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 394
    .line 395
    .line 396
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 397
    .line 398
    .line 399
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 400
    .line 401
    .line 402
    move-result-object p2

    .line 403
    invoke-virtual {v0, p2}, Landroid/webkit/CookieManager;->getCookie(Ljava/lang/String;)Ljava/lang/String;

    .line 404
    .line 405
    .line 406
    move-result-object p2

    .line 407
    if-eqz p2, :cond_12

    .line 408
    .line 409
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 410
    .line 411
    .line 412
    move-result v0

    .line 413
    if-eqz v0, :cond_12

    .line 414
    .line 415
    const-string v0, "Cookie"

    .line 416
    .line 417
    invoke-virtual {v8, v0, p2}, Landroid/app/DownloadManager$Request;->addRequestHeader(Ljava/lang/String;Ljava/lang/String;)Landroid/app/DownloadManager$Request;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 418
    .line 419
    .line 420
    :catch_0
    :cond_12
    :try_start_2
    const-string p2, "download"

    .line 421
    .line 422
    invoke-virtual {p1, p2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 423
    .line 424
    .line 425
    move-result-object p2

    .line 426
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 427
    .line 428
    .line 429
    check-cast p2, Landroid/app/DownloadManager;

    .line 430
    .line 431
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 432
    .line 433
    const/16 v1, 0x22

    .line 434
    .line 435
    const-string v2, "android.intent.action.DOWNLOAD_COMPLETE"

    .line 436
    .line 437
    if-lt v0, v1, :cond_13

    .line 438
    .line 439
    :try_start_3
    new-instance v0, Landroid/content/IntentFilter;

    .line 440
    .line 441
    invoke-direct {v0, v2}, Landroid/content/IntentFilter;-><init>(Ljava/lang/String;)V

    .line 442
    .line 443
    .line 444
    invoke-static {p1, p0, v0}, Lk90;->o(Landroid/content/Context;Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Landroid/content/IntentFilter;)V

    .line 445
    .line 446
    .line 447
    goto :goto_5

    .line 448
    :cond_13
    new-instance v0, Landroid/content/IntentFilter;

    .line 449
    .line 450
    invoke-direct {v0, v2}, Landroid/content/IntentFilter;-><init>(Ljava/lang/String;)V

    .line 451
    .line 452
    .line 453
    invoke-virtual {p1, p0, v0}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 454
    .line 455
    .line 456
    :goto_5
    invoke-virtual {p2, v8}, Landroid/app/DownloadManager;->enqueue(Landroid/app/DownloadManager$Request;)J

    .line 457
    .line 458
    .line 459
    move-result-wide p1

    .line 460
    iput-wide p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 461
    .line 462
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->androidDownloadManagerTaskTable:Ljava/util/HashMap;

    .line 463
    .line 464
    iget-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 465
    .line 466
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 467
    .line 468
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 469
    .line 470
    .line 471
    move-result-object v0

    .line 472
    invoke-interface {p1, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 473
    .line 474
    .line 475
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerRequests:Ljava/util/Map;

    .line 476
    .line 477
    iget-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 478
    .line 479
    invoke-interface {p1, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 480
    .line 481
    .line 482
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->scheduledExecutorService:Ljava/util/concurrent/ScheduledExecutorService;

    .line 483
    .line 484
    new-instance v1, Ljw0;

    .line 485
    .line 486
    const/16 p1, 0x15

    .line 487
    .line 488
    invoke-direct {v1, p0, p1}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 489
    .line 490
    .line 491
    sget-object v6, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 492
    .line 493
    const-wide/16 v2, 0x0

    .line 494
    .line 495
    const-wide/16 v4, 0x64

    .line 496
    .line 497
    invoke-interface/range {v0 .. v6}, Ljava/util/concurrent/ScheduledExecutorService;->scheduleAtFixedRate(Ljava/lang/Runnable;JJLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 498
    .line 499
    .line 500
    move-result-object p1

    .line 501
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->future:Ljava/util/concurrent/Future;
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 502
    .line 503
    goto :goto_7

    .line 504
    :catch_1
    move-exception v0

    .line 505
    move-object p1, v0

    .line 506
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->endDownloadManager()V

    .line 507
    .line 508
    .line 509
    instance-of p2, p1, Ljava/lang/SecurityException;

    .line 510
    .line 511
    if-eqz p2, :cond_14

    .line 512
    .line 513
    const-string p2, "EACCES"

    .line 514
    .line 515
    goto :goto_6

    .line 516
    :cond_14
    const-string p2, "EINVAL"

    .line 517
    .line 518
    :goto_6
    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 519
    .line 520
    .line 521
    move-result-object p1

    .line 522
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 523
    .line 524
    .line 525
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 526
    .line 527
    .line 528
    :goto_7
    return-void
.end method

.method private static final startDownloadManager$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->mHandler:Landroid/os/Handler;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/os/Handler;->obtainMessage()Landroid/os/Message;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v1, Landroid/os/Bundle;

    .line 11
    .line 12
    invoke-direct {v1}, Landroid/os/Bundle;-><init>()V

    .line 13
    .line 14
    .line 15
    const-string v2, "downloadManagerId"

    .line 16
    .line 17
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 18
    .line 19
    invoke-virtual {v1, v2, v3, v4}, Landroid/os/BaseBundle;->putLong(Ljava/lang/String;J)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, v1}, Landroid/os/Message;->setData(Landroid/os/Bundle;)V

    .line 23
    .line 24
    .line 25
    const/16 v1, 0x522

    .line 26
    .line 27
    iput v1, v0, Landroid/os/Message;->what:I

    .line 28
    .line 29
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->mHandler:Landroid/os/Handler;

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public static final storeLocalPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->storeLocalPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final withoutRetryAfter$com_dsh_mobile_react_native_blob_util_release(Lqe2;)Lqe2;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->withoutRetryAfter$com_dsh_mobile_react_native_blob_util_release(Lqe2;)Lqe2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final wrapResponseBody(Lsf1;Lgd2;)Lqe2;
    .locals 3

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    new-instance v1, Lk92;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    invoke-direct {v1, p0, v2}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, p1, p2, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->proceedOnce$com_dsh_mobile_react_native_blob_util_release(Lsf1;Lgd2;Lkotlin/jvm/functions/Function1;)Lqe2;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method private static final wrapResponseBody$lambda$0(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)Lqe2;
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v3, p1, Lqe2;->d0:Lte2;

    .line 5
    .line 6
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 7
    .line 8
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$WhenMappings;->$EnumSwitchMapping$1:[I

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    aget v1, v1, v2

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    if-eq v1, v2, :cond_2

    .line 18
    .line 19
    const/4 v2, 0x2

    .line 20
    const/4 v4, 0x0

    .line 21
    if-ne v1, v2, :cond_1

    .line 22
    .line 23
    new-instance v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 24
    .line 25
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 32
    .line 33
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    move-object v5, v4

    .line 37
    iget-object v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 38
    .line 39
    iget-object v6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 40
    .line 41
    invoke-virtual {v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getOverwrite()Ljava/lang/Boolean;

    .line 42
    .line 43
    .line 44
    move-result-object v6

    .line 45
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 49
    .line 50
    .line 51
    move-result v6

    .line 52
    sget-object v7, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 53
    .line 54
    iget-object v8, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 55
    .line 56
    invoke-virtual {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getRangeFrom()J

    .line 57
    .line 58
    .line 59
    move-result-wide v8

    .line 60
    iget v10, p1, Lqe2;->a0:I

    .line 61
    .line 62
    const-string v11, "Content-Range"

    .line 63
    .line 64
    iget-object v12, p1, Lqe2;->c0:Lh31;

    .line 65
    .line 66
    invoke-virtual {v12, v11}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v11

    .line 70
    if-eqz v11, :cond_0

    .line 71
    .line 72
    move-object v5, v11

    .line 73
    :cond_0
    invoke-virtual {v7, v8, v9, v10, v5}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->rangeMode(JILjava/lang/String;)J

    .line 74
    .line 75
    .line 76
    move-result-wide v7

    .line 77
    move v5, v6

    .line 78
    move-wide v6, v7

    .line 79
    invoke-direct/range {v0 .. v7}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Ljava/lang/String;ZJ)V

    .line 80
    .line 81
    .line 82
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fileResponse:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_1
    move-object v5, v4

    .line 86
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    throw v5

    .line 90
    :cond_2
    new-instance v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 91
    .line 92
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 93
    .line 94
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 99
    .line 100
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 104
    .line 105
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getIncrement()Ljava/lang/Boolean;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 113
    .line 114
    .line 115
    move-result p0

    .line 116
    invoke-direct {v0, v1, v2, v3, p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Z)V

    .line 117
    .line 118
    .line 119
    :goto_0
    invoke-virtual {p1}, Lqe2;->h()Lpe2;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    iput-object v0, p0, Lpe2;->g:Lte2;

    .line 124
    .line 125
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    return-object p0
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string p1, "android.intent.action.DOWNLOAD_COMPLETE"

    .line 8
    .line 9
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-eqz p1, :cond_4

    .line 18
    .line 19
    const-string p1, "extra_download_id"

    .line 20
    .line 21
    const-wide/16 v0, -0x1

    .line 22
    .line 23
    invoke-virtual {p2, p1, v0, v1}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    .line 24
    .line 25
    .line 26
    move-result-wide p1

    .line 27
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->downloadManagerId:J

    .line 28
    .line 29
    cmp-long v0, p1, v0

    .line 30
    .line 31
    if-nez v0, :cond_4

    .line 32
    .line 33
    :try_start_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 34
    .line 35
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-string v1, "download"

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    check-cast v0, Landroid/app/DownloadManager;

    .line 53
    .line 54
    new-instance v1, Landroid/app/DownloadManager$Query;

    .line 55
    .line 56
    invoke-direct {v1}, Landroid/app/DownloadManager$Query;-><init>()V

    .line 57
    .line 58
    .line 59
    const/4 v2, 0x1

    .line 60
    new-array v2, v2, [J

    .line 61
    .line 62
    const/4 v3, 0x0

    .line 63
    aput-wide p1, v2, v3

    .line 64
    .line 65
    invoke-virtual {v1, v2}, Landroid/app/DownloadManager$Query;->setFilterById([J)Landroid/app/DownloadManager$Query;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    invoke-virtual {v0, v1}, Landroid/app/DownloadManager;->query(Landroid/app/DownloadManager$Query;)Landroid/database/Cursor;

    .line 70
    .line 71
    .line 72
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 73
    const/4 v2, 0x0

    .line 74
    if-eqz v1, :cond_1

    .line 75
    .line 76
    :try_start_1
    invoke-interface {v1}, Landroid/database/Cursor;->moveToFirst()Z

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    if-eqz v4, :cond_0

    .line 81
    .line 82
    const-string v3, "status"

    .line 83
    .line 84
    invoke-interface {v1, v3}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 85
    .line 86
    .line 87
    move-result v3

    .line 88
    invoke-interface {v1, v3}, Landroid/database/Cursor;->getInt(I)I

    .line 89
    .line 90
    .line 91
    move-result v3

    .line 92
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    const-string v4, "reason"

    .line 97
    .line 98
    invoke-interface {v1, v4}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 99
    .line 100
    .line 101
    move-result v4

    .line 102
    invoke-interface {v1, v4}, Landroid/database/Cursor;->getInt(I)I

    .line 103
    .line 104
    .line 105
    move-result v4

    .line 106
    const-string v5, "local_uri"

    .line 107
    .line 108
    invoke-interface {v1, v5}, Landroid/database/Cursor;->getColumnIndexOrThrow(Ljava/lang/String;)I

    .line 109
    .line 110
    .line 111
    move-result v5

    .line 112
    invoke-interface {v1, v5}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v5
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 116
    goto :goto_0

    .line 117
    :cond_0
    move-object v5, v2

    .line 118
    move v4, v3

    .line 119
    move-object v3, v5

    .line 120
    :goto_0
    :try_start_2
    invoke-interface {v1}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 121
    .line 122
    .line 123
    goto :goto_1

    .line 124
    :catchall_0
    move-exception p1

    .line 125
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 126
    :catchall_1
    move-exception p2

    .line 127
    :try_start_4
    invoke-static {v1, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 128
    .line 129
    .line 130
    throw p2

    .line 131
    :cond_1
    move-object v5, v2

    .line 132
    move v4, v3

    .line 133
    move-object v3, v5

    .line 134
    :goto_1
    iget-boolean v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->toDownloadsCollection:Z

    .line 135
    .line 136
    if-eqz v1, :cond_3

    .line 137
    .line 138
    if-eqz v3, :cond_3

    .line 139
    .line 140
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 141
    .line 142
    .line 143
    move-result v1

    .line 144
    const/16 v6, 0x8

    .line 145
    .line 146
    if-ne v1, v6, :cond_3

    .line 147
    .line 148
    invoke-virtual {v0, p1, p2}, Landroid/app/DownloadManager;->getUriForDownloadedFile(J)Landroid/net/Uri;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    if-eqz p1, :cond_2

    .line 153
    .line 154
    invoke-virtual {p1}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p1
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 158
    move-object v5, p1

    .line 159
    goto :goto_2

    .line 160
    :cond_2
    move-object v5, v2

    .line 161
    :cond_3
    :goto_2
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 162
    .line 163
    invoke-virtual {p1, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerEnded$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;)Z

    .line 164
    .line 165
    .line 166
    move-result p2

    .line 167
    if-nez p2, :cond_5

    .line 168
    .line 169
    :cond_4
    return-void

    .line 170
    :cond_5
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->endDownloadManager()V

    .line 171
    .line 172
    .line 173
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 174
    .line 175
    .line 176
    invoke-virtual {p1, v3, v4, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->downloadManagerOutcome$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/Integer;ILjava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;

    .line 177
    .line 178
    .line 179
    move-result-object p1

    .line 180
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;->getCode()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object p2

    .line 184
    if-eqz p2, :cond_6

    .line 185
    .line 186
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;->getCode()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object p2

    .line 190
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;->getMessage()Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object p1

    .line 194
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 195
    .line 196
    .line 197
    return-void

    .line 198
    :cond_6
    const-string p2, "path"

    .line 199
    .line 200
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$DownloadManagerOutcome;->getResult()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object p1

    .line 204
    filled-new-array {v2, p2, p1}, [Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    invoke-direct {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 209
    .line 210
    .line 211
    return-void

    .line 212
    :catch_0
    move-exception p1

    .line 213
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->endDownloadManager()V

    .line 214
    .line 215
    .line 216
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 217
    .line 218
    .line 219
    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    const-string p2, "The DownloadManager could not report on the download: "

    .line 224
    .line 225
    invoke-static {p2, p1}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object p1

    .line 229
    const-string p2, "EUNSPECIFIED"

    .line 230
    .line 231
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 232
    .line 233
    .line 234
    return-void
.end method

.method public run()V
    .locals 21

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v0, ";base64"

    .line 4
    .line 5
    const-string v2, "Content-Type"

    .line 6
    .line 7
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 8
    .line 9
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    invoke-virtual {v4}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 14
    .line 15
    .line 16
    move-result-object v6

    .line 17
    sget-object v7, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 18
    .line 19
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 20
    .line 21
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAppendExt()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {v7, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isSafeExtension(Ljava/lang/String;)Z

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    const-string v5, "EINVAL"

    .line 30
    .line 31
    if-nez v4, :cond_0

    .line 32
    .line 33
    const-string v0, "appendExt must be a file extension, without path separators"

    .line 34
    .line 35
    invoke-direct {v1, v5, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-direct {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 39
    .line 40
    .line 41
    return-void

    .line 42
    :cond_0
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 43
    .line 44
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getBackground()Z

    .line 45
    .line 46
    .line 47
    move-result v4

    .line 48
    if-eqz v4, :cond_1

    .line 49
    .line 50
    sget-object v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 51
    .line 52
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 56
    .line 57
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    iget-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->url:Ljava/lang/String;

    .line 61
    .line 62
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 63
    .line 64
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPath()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    iget-object v10, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 69
    .line 70
    iget-object v11, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->callback:Lcom/facebook/react/bridge/Callback;

    .line 71
    .line 72
    invoke-virtual/range {v5 .. v11}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->start(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :cond_1
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 77
    .line 78
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAddAndroidDownloads()Lcom/facebook/react/bridge/ReadableMap;

    .line 79
    .line 80
    .line 81
    move-result-object v4

    .line 82
    if-eqz v4, :cond_2

    .line 83
    .line 84
    const-string v8, "useDownloadManager"

    .line 85
    .line 86
    invoke-interface {v4, v8}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 87
    .line 88
    .line 89
    move-result v9

    .line 90
    if-eqz v9, :cond_2

    .line 91
    .line 92
    invoke-interface {v4, v8}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 93
    .line 94
    .line 95
    move-result v8

    .line 96
    if-eqz v8, :cond_2

    .line 97
    .line 98
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    invoke-direct {v1, v6, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->startDownloadManager(Landroid/content/Context;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 102
    .line 103
    .line 104
    return-void

    .line 105
    :cond_2
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 106
    .line 107
    iget-object v6, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 108
    .line 109
    invoke-virtual {v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAppendExt()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object v6

    .line 113
    const-string v13, ""

    .line 114
    .line 115
    if-eqz v6, :cond_3

    .line 116
    .line 117
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 118
    .line 119
    .line 120
    move-result v8

    .line 121
    if-eqz v8, :cond_3

    .line 122
    .line 123
    const-string v8, "."

    .line 124
    .line 125
    invoke-virtual {v8, v6}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object v6

    .line 129
    goto :goto_0

    .line 130
    :cond_3
    move-object v6, v13

    .line 131
    :goto_0
    iget-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 132
    .line 133
    invoke-virtual {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getKey()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v8

    .line 137
    const/4 v14, 0x0

    .line 138
    if-eqz v8, :cond_5

    .line 139
    .line 140
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 141
    .line 142
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getKey()Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object v4

    .line 146
    invoke-virtual {v7, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getMD5(Ljava/lang/String;)Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object v4

    .line 150
    if-nez v4, :cond_4

    .line 151
    .line 152
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 153
    .line 154
    :cond_4
    new-instance v8, Ljava/io/File;

    .line 155
    .line 156
    sget-object v9, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 157
    .line 158
    invoke-virtual {v9, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getTmpPath(Ljava/lang/String;)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v9

    .line 162
    invoke-static {v9, v6}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object v9

    .line 166
    invoke-direct {v8, v9}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v8}, Ljava/io/File;->exists()Z

    .line 170
    .line 171
    .line 172
    move-result v9

    .line 173
    if-eqz v9, :cond_5

    .line 174
    .line 175
    const-string v0, "path"

    .line 176
    .line 177
    invoke-virtual {v8}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    filled-new-array {v14, v0, v2}, [Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    invoke-direct {v1, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->invokeCallback([Ljava/lang/Object;)V

    .line 186
    .line 187
    .line 188
    return-void

    .line 189
    :cond_5
    iget-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 190
    .line 191
    invoke-virtual {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPath()Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v8

    .line 195
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 196
    .line 197
    if-eqz v8, :cond_6

    .line 198
    .line 199
    invoke-virtual {v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPath()Ljava/lang/String;

    .line 200
    .line 201
    .line 202
    move-result-object v4

    .line 203
    iput-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 204
    .line 205
    goto :goto_1

    .line 206
    :cond_6
    invoke-virtual {v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getFileCache()Ljava/lang/Boolean;

    .line 207
    .line 208
    .line 209
    move-result-object v8

    .line 210
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v8}, Ljava/lang/Boolean;->booleanValue()Z

    .line 214
    .line 215
    .line 216
    move-result v8

    .line 217
    if-eqz v8, :cond_7

    .line 218
    .line 219
    sget-object v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 220
    .line 221
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 222
    .line 223
    invoke-virtual {v8, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getTmpPath(Ljava/lang/String;)Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object v9

    .line 227
    invoke-static {v9, v6}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 228
    .line 229
    .line 230
    move-result-object v9

    .line 231
    iput-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->destPath:Ljava/lang/String;

    .line 232
    .line 233
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 234
    .line 235
    invoke-virtual {v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getKey()Ljava/lang/String;

    .line 236
    .line 237
    .line 238
    move-result-object v9

    .line 239
    if-eqz v9, :cond_7

    .line 240
    .line 241
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 242
    .line 243
    invoke-static {v4, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 244
    .line 245
    .line 246
    move-result v9

    .line 247
    if-nez v9, :cond_7

    .line 248
    .line 249
    invoke-virtual {v8, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getTmpPath(Ljava/lang/String;)Ljava/lang/String;

    .line 250
    .line 251
    .line 252
    move-result-object v4

    .line 253
    invoke-static {v4, v6}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v4

    .line 257
    iput-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->keyPath:Ljava/lang/String;

    .line 258
    .line 259
    :cond_7
    :goto_1
    :try_start_0
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 260
    .line 261
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getTrusty()Ljava/lang/Boolean;

    .line 262
    .line 263
    .line 264
    move-result-object v4

    .line 265
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 266
    .line 267
    .line 268
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 269
    .line 270
    .line 271
    move-result v4

    .line 272
    if-eqz v4, :cond_8

    .line 273
    .line 274
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->client:Loy1;

    .line 275
    .line 276
    invoke-virtual {v7, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getUnsafeOkHttpClient(Loy1;)Lny1;

    .line 277
    .line 278
    .line 279
    move-result-object v3

    .line 280
    goto :goto_2

    .line 281
    :cond_8
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 282
    .line 283
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getCustomCACerts()Ljava/util/List;

    .line 284
    .line 285
    .line 286
    move-result-object v4

    .line 287
    if-eqz v4, :cond_9

    .line 288
    .line 289
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 290
    .line 291
    .line 292
    move-result v4

    .line 293
    if-nez v4, :cond_9

    .line 294
    .line 295
    iget-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->client:Loy1;

    .line 296
    .line 297
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 298
    .line 299
    .line 300
    move-result-object v9

    .line 301
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 302
    .line 303
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getCustomCACerts()Ljava/util/List;

    .line 304
    .line 305
    .line 306
    move-result-object v10

    .line 307
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 308
    .line 309
    .line 310
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 311
    .line 312
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getTrustSystemCerts()Ljava/lang/Boolean;

    .line 313
    .line 314
    .line 315
    move-result-object v3

    .line 316
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 320
    .line 321
    .line 322
    move-result v11

    .line 323
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 324
    .line 325
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getPinnedHosts()Ljava/util/List;

    .line 326
    .line 327
    .line 328
    move-result-object v12

    .line 329
    invoke-virtual/range {v7 .. v12}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->getCustomCACertOkHttpClient(Loy1;Landroid/content/Context;Ljava/util/List;ZLjava/util/List;)Lny1;

    .line 330
    .line 331
    .line 332
    move-result-object v3

    .line 333
    goto :goto_2

    .line 334
    :cond_9
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->client:Loy1;

    .line 335
    .line 336
    invoke-virtual {v3}, Loy1;->a()Lny1;

    .line 337
    .line 338
    .line 339
    move-result-object v3

    .line 340
    :goto_2
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 341
    .line 342
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getTargetHostIp()Ljava/lang/String;

    .line 343
    .line 344
    .line 345
    move-result-object v4

    .line 346
    if-eqz v4, :cond_a

    .line 347
    .line 348
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 349
    .line 350
    .line 351
    move-result v8

    .line 352
    if-eqz v8, :cond_a

    .line 353
    .line 354
    const/4 v8, 0x1

    .line 355
    goto :goto_3

    .line 356
    :cond_a
    const/4 v8, 0x0

    .line 357
    :goto_3
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 358
    .line 359
    invoke-virtual {v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getWifiOnly()Ljava/lang/Boolean;

    .line 360
    .line 361
    .line 362
    move-result-object v9

    .line 363
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 364
    .line 365
    .line 366
    invoke-virtual {v9}, Ljava/lang/Boolean;->booleanValue()Z

    .line 367
    .line 368
    .line 369
    move-result v9
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_5

    .line 370
    if-eqz v9, :cond_12

    .line 371
    .line 372
    if-eqz v8, :cond_b

    .line 373
    .line 374
    :try_start_1
    invoke-static {v4}, Ljava/net/InetAddress;->getByName(Ljava/lang/String;)Ljava/net/InetAddress;

    .line 375
    .line 376
    .line 377
    move-result-object v9
    :try_end_1
    .catch Ljava/net/UnknownHostException; {:try_start_1 .. :try_end_1} :catch_0
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_5

    .line 378
    goto :goto_4

    .line 379
    :catch_0
    :cond_b
    move-object v9, v14

    .line 380
    :goto_4
    :try_start_2
    sget-object v10, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 381
    .line 382
    invoke-virtual {v10}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 383
    .line 384
    .line 385
    move-result-object v10

    .line 386
    const-string v11, "connectivity"

    .line 387
    .line 388
    invoke-virtual {v10, v11}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 389
    .line 390
    .line 391
    move-result-object v10

    .line 392
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 393
    .line 394
    .line 395
    check-cast v10, Landroid/net/ConnectivityManager;

    .line 396
    .line 397
    invoke-virtual {v10}, Landroid/net/ConnectivityManager;->getAllNetworks()[Landroid/net/Network;

    .line 398
    .line 399
    .line 400
    move-result-object v11

    .line 401
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 402
    .line 403
    .line 404
    array-length v12, v11

    .line 405
    const/4 v15, 0x0

    .line 406
    const/16 v16, 0x0

    .line 407
    .line 408
    :goto_5
    if-ge v15, v12, :cond_11

    .line 409
    .line 410
    aget-object v7, v11, v15

    .line 411
    .line 412
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 413
    .line 414
    .line 415
    invoke-direct {v1, v10, v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->isValidWifiNetwork(Landroid/net/ConnectivityManager;Landroid/net/Network;)Z

    .line 416
    .line 417
    .line 418
    move-result v17

    .line 419
    if-eqz v17, :cond_10

    .line 420
    .line 421
    if-eqz v8, :cond_d

    .line 422
    .line 423
    invoke-direct {v1, v10, v7, v4, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->networkMatchesTargetIp(Landroid/net/ConnectivityManager;Landroid/net/Network;Ljava/lang/String;Ljava/net/InetAddress;)Z

    .line 424
    .line 425
    .line 426
    move-result v17

    .line 427
    if-eqz v17, :cond_d

    .line 428
    .line 429
    sget-object v4, Ljava/net/Proxy;->NO_PROXY:Ljava/net/Proxy;

    .line 430
    .line 431
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 432
    .line 433
    .line 434
    iget-object v8, v3, Lny1;->m:Ljava/net/Proxy;

    .line 435
    .line 436
    invoke-static {v4, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 437
    .line 438
    .line 439
    move-result v8

    .line 440
    if-nez v8, :cond_c

    .line 441
    .line 442
    iput-object v14, v3, Lny1;->D:La93;

    .line 443
    .line 444
    :cond_c
    iput-object v4, v3, Lny1;->m:Ljava/net/Proxy;

    .line 445
    .line 446
    invoke-virtual {v7}, Landroid/net/Network;->getSocketFactory()Ljavax/net/SocketFactory;

    .line 447
    .line 448
    .line 449
    move-result-object v4

    .line 450
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 451
    .line 452
    .line 453
    invoke-virtual {v3, v4}, Lny1;->d(Ljavax/net/SocketFactory;)V

    .line 454
    .line 455
    .line 456
    goto :goto_6

    .line 457
    :cond_d
    if-nez v16, :cond_10

    .line 458
    .line 459
    sget-object v6, Ljava/net/Proxy;->NO_PROXY:Ljava/net/Proxy;

    .line 460
    .line 461
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 462
    .line 463
    .line 464
    iget-object v14, v3, Lny1;->m:Ljava/net/Proxy;

    .line 465
    .line 466
    invoke-static {v6, v14}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 467
    .line 468
    .line 469
    move-result v14

    .line 470
    if-nez v14, :cond_e

    .line 471
    .line 472
    const/4 v14, 0x0

    .line 473
    iput-object v14, v3, Lny1;->D:La93;

    .line 474
    .line 475
    :cond_e
    iput-object v6, v3, Lny1;->m:Ljava/net/Proxy;

    .line 476
    .line 477
    invoke-virtual {v7}, Landroid/net/Network;->getSocketFactory()Ljavax/net/SocketFactory;

    .line 478
    .line 479
    .line 480
    move-result-object v6

    .line 481
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 482
    .line 483
    .line 484
    invoke-virtual {v3, v6}, Lny1;->d(Ljavax/net/SocketFactory;)V

    .line 485
    .line 486
    .line 487
    if-nez v8, :cond_f

    .line 488
    .line 489
    :goto_6
    const/16 v16, 0x1

    .line 490
    .line 491
    goto :goto_7

    .line 492
    :cond_f
    const/16 v16, 0x1

    .line 493
    .line 494
    :cond_10
    add-int/lit8 v15, v15, 0x1

    .line 495
    .line 496
    const/4 v14, 0x0

    .line 497
    goto :goto_5

    .line 498
    :cond_11
    :goto_7
    if-nez v16, :cond_12

    .line 499
    .line 500
    const-string v0, "ENETUNREACH"

    .line 501
    .line 502
    const-string v2, "No available WiFi connections."

    .line 503
    .line 504
    invoke-direct {v1, v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 505
    .line 506
    .line 507
    invoke-direct {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 508
    .line 509
    .line 510
    goto/16 :goto_18

    .line 511
    .line 512
    :cond_12
    new-instance v4, Led2;

    .line 513
    .line 514
    invoke-direct {v4}, Led2;-><init>()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_5

    .line 515
    .line 516
    .line 517
    :try_start_3
    new-instance v6, Ljava/net/URL;

    .line 518
    .line 519
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->url:Ljava/lang/String;

    .line 520
    .line 521
    invoke-direct {v6, v7}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    .line 522
    .line 523
    .line 524
    invoke-virtual {v6}, Ljava/net/URL;->toString()Ljava/lang/String;

    .line 525
    .line 526
    .line 527
    move-result-object v6

    .line 528
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 529
    .line 530
    .line 531
    new-instance v7, Lx41;

    .line 532
    .line 533
    invoke-direct {v7}, Lx41;-><init>()V

    .line 534
    .line 535
    .line 536
    const/4 v14, 0x0

    .line 537
    invoke-virtual {v7, v14, v6}, Lx41;->d(Ly41;Ljava/lang/String;)V

    .line 538
    .line 539
    .line 540
    invoke-virtual {v7}, Lx41;->a()Ly41;

    .line 541
    .line 542
    .line 543
    move-result-object v6

    .line 544
    iput-object v6, v4, Led2;->a:Ly41;
    :try_end_3
    .catch Ljava/net/MalformedURLException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_5

    .line 545
    .line 546
    goto :goto_9

    .line 547
    :goto_8
    move-object/from16 v16, v5

    .line 548
    .line 549
    goto/16 :goto_16

    .line 550
    .line 551
    :catch_1
    :goto_9
    :try_start_4
    new-instance v6, Ljava/util/HashMap;

    .line 552
    .line 553
    invoke-direct {v6}, Ljava/util/HashMap;-><init>()V

    .line 554
    .line 555
    .line 556
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 557
    .line 558
    if-eqz v7, :cond_16

    .line 559
    .line 560
    invoke-interface {v7}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 561
    .line 562
    .line 563
    move-result-object v7

    .line 564
    :cond_13
    :goto_a
    invoke-interface {v7}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 565
    .line 566
    .line 567
    move-result v8

    .line 568
    if-eqz v8, :cond_16

    .line 569
    .line 570
    invoke-interface {v7}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 571
    .line 572
    .line 573
    move-result-object v8

    .line 574
    iget-object v9, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->headers:Lcom/facebook/react/bridge/ReadableMap;

    .line 575
    .line 576
    invoke-interface {v9, v8}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 577
    .line 578
    .line 579
    move-result-object v9

    .line 580
    const-string v10, "RNFB-Response"

    .line 581
    .line 582
    invoke-static {v8, v10}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 583
    .line 584
    .line 585
    move-result v10

    .line 586
    if-eqz v10, :cond_15

    .line 587
    .line 588
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 589
    .line 590
    .line 591
    const-string v8, "base64"

    .line 592
    .line 593
    invoke-virtual {v9, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 594
    .line 595
    .line 596
    move-result v8

    .line 597
    if-eqz v8, :cond_14

    .line 598
    .line 599
    sget-object v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;->BASE64:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 600
    .line 601
    iput-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 602
    .line 603
    goto :goto_a

    .line 604
    :cond_14
    const-string v8, "utf8"

    .line 605
    .line 606
    invoke-virtual {v9, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 607
    .line 608
    .line 609
    move-result v8

    .line 610
    if-eqz v8, :cond_13

    .line 611
    .line 612
    sget-object v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;->UTF8:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 613
    .line 614
    iput-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseFormat:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseFormat;

    .line 615
    .line 616
    goto :goto_a

    .line 617
    :cond_15
    sget-object v10, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 618
    .line 619
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 620
    .line 621
    .line 622
    invoke-virtual {v8, v10}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 623
    .line 624
    .line 625
    move-result-object v11

    .line 626
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 627
    .line 628
    .line 629
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 630
    .line 631
    .line 632
    invoke-virtual {v4, v11, v9}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 633
    .line 634
    .line 635
    invoke-virtual {v8, v10}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 636
    .line 637
    .line 638
    move-result-object v8

    .line 639
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 640
    .line 641
    .line 642
    invoke-virtual {v6, v8, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 643
    .line 644
    .line 645
    goto :goto_a

    .line 646
    :cond_16
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 647
    .line 648
    invoke-virtual {v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getRangeFrom()J

    .line 649
    .line 650
    .line 651
    move-result-wide v7

    .line 652
    const-wide/16 v9, 0x0

    .line 653
    .line 654
    cmp-long v7, v7, v9

    .line 655
    .line 656
    if-ltz v7, :cond_17

    .line 657
    .line 658
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 659
    .line 660
    sget-object v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;->FileStorage:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 661
    .line 662
    if-ne v7, v8, :cond_17

    .line 663
    .line 664
    const-string v7, "range"

    .line 665
    .line 666
    iget-object v8, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 667
    .line 668
    invoke-virtual {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getRangeFrom()J

    .line 669
    .line 670
    .line 671
    move-result-wide v8

    .line 672
    new-instance v10, Ljava/lang/StringBuilder;

    .line 673
    .line 674
    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 675
    .line 676
    .line 677
    const-string v11, "bytes="

    .line 678
    .line 679
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 680
    .line 681
    .line 682
    invoke-virtual {v10, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 683
    .line 684
    .line 685
    const-string v8, "-"

    .line 686
    .line 687
    invoke-virtual {v10, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 688
    .line 689
    .line 690
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 691
    .line 692
    .line 693
    move-result-object v8

    .line 694
    invoke-virtual {v4, v7, v8}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 695
    .line 696
    .line 697
    const-string v7, "accept-encoding"

    .line 698
    .line 699
    const-string v8, "identity"

    .line 700
    .line 701
    invoke-virtual {v4, v7, v8}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 702
    .line 703
    .line 704
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 705
    .line 706
    invoke-virtual {v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getRangeIfRange()Ljava/lang/String;

    .line 707
    .line 708
    .line 709
    move-result-object v7

    .line 710
    if-eqz v7, :cond_17

    .line 711
    .line 712
    const-string v8, "if-range"

    .line 713
    .line 714
    invoke-virtual {v4, v8, v7}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 715
    .line 716
    .line 717
    :cond_17
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 718
    .line 719
    const-string v8, "get"

    .line 720
    .line 721
    invoke-static {v7, v8}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 722
    .line 723
    .line 724
    move-result v7
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_5

    .line 725
    const-string v8, "patch"

    .line 726
    .line 727
    const-string v9, "put"

    .line 728
    .line 729
    const-string v10, "post"

    .line 730
    .line 731
    if-nez v7, :cond_19

    .line 732
    .line 733
    :try_start_5
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 734
    .line 735
    const-string v11, "head"

    .line 736
    .line 737
    invoke-static {v7, v11}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 738
    .line 739
    .line 740
    move-result v7

    .line 741
    if-nez v7, :cond_19

    .line 742
    .line 743
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 744
    .line 745
    if-nez v7, :cond_18

    .line 746
    .line 747
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

    .line 748
    .line 749
    if-nez v7, :cond_18

    .line 750
    .line 751
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 752
    .line 753
    invoke-static {v7, v10}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 754
    .line 755
    .line 756
    move-result v7

    .line 757
    if-nez v7, :cond_18

    .line 758
    .line 759
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 760
    .line 761
    invoke-static {v7, v9}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 762
    .line 763
    .line 764
    move-result v7

    .line 765
    if-nez v7, :cond_18

    .line 766
    .line 767
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 768
    .line 769
    invoke-static {v7, v8}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 770
    .line 771
    .line 772
    move-result v7

    .line 773
    if-eqz v7, :cond_19

    .line 774
    .line 775
    :cond_18
    const/4 v7, 0x1

    .line 776
    goto :goto_b

    .line 777
    :cond_19
    const/4 v7, 0x0

    .line 778
    :goto_b
    iget-object v11, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 779
    .line 780
    invoke-virtual {v11}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getBodyType()Ljava/lang/String;

    .line 781
    .line 782
    .line 783
    move-result-object v11
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_5

    .line 784
    const-string v12, "ReactNativeBlobUtil-file://"

    .line 785
    .line 786
    const-string v14, "content-type"

    .line 787
    .line 788
    if-eqz v7, :cond_1b

    .line 789
    .line 790
    :try_start_6
    iget-object v15, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

    .line 791
    .line 792
    if-nez v15, :cond_1b

    .line 793
    .line 794
    iget-object v15, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 795
    .line 796
    if-eqz v15, :cond_1b

    .line 797
    .line 798
    if-eqz v11, :cond_1b

    .line 799
    .line 800
    const-string v0, "text"

    .line 801
    .line 802
    invoke-virtual {v11, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 803
    .line 804
    .line 805
    move-result v0

    .line 806
    if-eqz v0, :cond_1a

    .line 807
    .line 808
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->AsIs:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 809
    .line 810
    goto :goto_c

    .line 811
    :cond_1a
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 812
    .line 813
    :goto_c
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 814
    .line 815
    move-object/from16 v19, v3

    .line 816
    .line 817
    move-object/from16 v20, v4

    .line 818
    .line 819
    move-object/from16 v16, v5

    .line 820
    .line 821
    goto/16 :goto_e

    .line 822
    .line 823
    :cond_1b
    if-eqz v7, :cond_24

    .line 824
    .line 825
    invoke-direct {v1, v6, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getHeaderIgnoreCases(Ljava/util/HashMap;Ljava/lang/String;)Ljava/lang/String;

    .line 826
    .line 827
    .line 828
    move-result-object v7

    .line 829
    sget-object v15, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 830
    .line 831
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 832
    .line 833
    .line 834
    invoke-virtual {v7, v15}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 835
    .line 836
    .line 837
    move-result-object v7

    .line 838
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_5

    .line 839
    .line 840
    .line 841
    move-object/from16 v16, v5

    .line 842
    .line 843
    :try_start_7
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

    .line 844
    .line 845
    if-eqz v5, :cond_1c

    .line 846
    .line 847
    sget-object v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->Form:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 848
    .line 849
    iput-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 850
    .line 851
    goto :goto_d

    .line 852
    :cond_1c
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 853
    .line 854
    .line 855
    move-result v5

    .line 856
    if-nez v5, :cond_1d

    .line 857
    .line 858
    sget-object v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 859
    .line 860
    iput-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 861
    .line 862
    :cond_1d
    :goto_d
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 863
    .line 864
    if-eqz v5, :cond_23

    .line 865
    .line 866
    move-object/from16 v19, v3

    .line 867
    .line 868
    const/4 v3, 0x0

    .line 869
    invoke-static {v5, v12, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 870
    .line 871
    .line 872
    move-result v5

    .line 873
    if-nez v5, :cond_21

    .line 874
    .line 875
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 876
    .line 877
    move-object/from16 v20, v4

    .line 878
    .line 879
    const-string v4, "ReactNativeBlobUtil-content://"

    .line 880
    .line 881
    invoke-static {v5, v4, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 882
    .line 883
    .line 884
    move-result v4

    .line 885
    if-nez v4, :cond_22

    .line 886
    .line 887
    invoke-virtual {v7, v15}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 888
    .line 889
    .line 890
    move-result-object v4

    .line 891
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 892
    .line 893
    .line 894
    invoke-static {v4, v0, v3}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 895
    .line 896
    .line 897
    move-result v4

    .line 898
    if-nez v4, :cond_1e

    .line 899
    .line 900
    invoke-virtual {v7, v15}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 901
    .line 902
    .line 903
    move-result-object v4

    .line 904
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 905
    .line 906
    .line 907
    const-string v5, "application/octet"

    .line 908
    .line 909
    invoke-static {v4, v5, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 910
    .line 911
    .line 912
    move-result v4

    .line 913
    if-nez v4, :cond_1e

    .line 914
    .line 915
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->AsIs:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 916
    .line 917
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 918
    .line 919
    goto :goto_e

    .line 920
    :cond_1e
    invoke-static {v7, v0, v13}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 921
    .line 922
    .line 923
    move-result-object v0

    .line 924
    const-string v3, ";BASE64"

    .line 925
    .line 926
    invoke-static {v0, v3, v13}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 927
    .line 928
    .line 929
    move-result-object v0

    .line 930
    invoke-virtual {v6, v14}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 931
    .line 932
    .line 933
    move-result v3

    .line 934
    if-eqz v3, :cond_1f

    .line 935
    .line 936
    invoke-virtual {v6, v14, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 937
    .line 938
    .line 939
    :cond_1f
    invoke-virtual {v6, v2}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 940
    .line 941
    .line 942
    move-result v3

    .line 943
    if-eqz v3, :cond_20

    .line 944
    .line 945
    invoke-virtual {v6, v2, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 946
    .line 947
    .line 948
    :cond_20
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 949
    .line 950
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 951
    .line 952
    goto :goto_e

    .line 953
    :cond_21
    move-object/from16 v20, v4

    .line 954
    .line 955
    :cond_22
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 956
    .line 957
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 958
    .line 959
    goto :goto_e

    .line 960
    :cond_23
    move-object/from16 v19, v3

    .line 961
    .line 962
    move-object/from16 v20, v4

    .line 963
    .line 964
    goto :goto_e

    .line 965
    :cond_24
    move-object/from16 v19, v3

    .line 966
    .line 967
    move-object/from16 v20, v4

    .line 968
    .line 969
    move-object/from16 v16, v5

    .line 970
    .line 971
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->WithoutBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 972
    .line 973
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 974
    .line 975
    :goto_e
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 976
    .line 977
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->SingleFile:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 978
    .line 979
    if-ne v0, v2, :cond_26

    .line 980
    .line 981
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 982
    .line 983
    if-eqz v0, :cond_26

    .line 984
    .line 985
    const/4 v3, 0x0

    .line 986
    invoke-static {v0, v12, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 987
    .line 988
    .line 989
    move-result v0

    .line 990
    if-eqz v0, :cond_26

    .line 991
    .line 992
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 993
    .line 994
    iget-object v2, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 995
    .line 996
    invoke-virtual {v0, v11, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->namesASource(Ljava/lang/String;Ljava/lang/String;)Z

    .line 997
    .line 998
    .line 999
    move-result v2

    .line 1000
    if-eqz v2, :cond_26

    .line 1001
    .line 1002
    iget-object v2, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 1003
    .line 1004
    const/16 v3, 0x1b

    .line 1005
    .line 1006
    invoke-virtual {v2, v3}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 1007
    .line 1008
    .line 1009
    move-result-object v2

    .line 1010
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 1011
    .line 1012
    invoke-virtual {v3, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 1013
    .line 1014
    .line 1015
    move-result-object v4

    .line 1016
    sget-object v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;

    .line 1017
    .line 1018
    invoke-virtual {v5, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->isContent(Ljava/lang/String;)Z

    .line 1019
    .line 1020
    .line 1021
    move-result v5

    .line 1022
    if-nez v5, :cond_26

    .line 1023
    .line 1024
    invoke-virtual {v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isAsset(Ljava/lang/String;)Z

    .line 1025
    .line 1026
    .line 1027
    move-result v5

    .line 1028
    if-nez v5, :cond_26

    .line 1029
    .line 1030
    invoke-virtual {v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isResource(Ljava/lang/String;)Z

    .line 1031
    .line 1032
    .line 1033
    move-result v3

    .line 1034
    if-nez v3, :cond_26

    .line 1035
    .line 1036
    if-nez v4, :cond_25

    .line 1037
    .line 1038
    new-instance v0, Ljava/lang/StringBuilder;

    .line 1039
    .line 1040
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 1041
    .line 1042
    .line 1043
    const-string v3, "No such file \'"

    .line 1044
    .line 1045
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1046
    .line 1047
    .line 1048
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1049
    .line 1050
    .line 1051
    const-string v2, "\'"

    .line 1052
    .line 1053
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1054
    .line 1055
    .line 1056
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1057
    .line 1058
    .line 1059
    move-result-object v0

    .line 1060
    const-string v2, "ENOENT"

    .line 1061
    .line 1062
    new-instance v3, Li12;

    .line 1063
    .line 1064
    invoke-direct {v3, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 1065
    .line 1066
    .line 1067
    goto :goto_f

    .line 1068
    :cond_25
    new-instance v2, Ljava/io/File;

    .line 1069
    .line 1070
    invoke-direct {v2, v4}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 1071
    .line 1072
    .line 1073
    invoke-virtual {v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->fileSourceError(Ljava/io/File;)Li12;

    .line 1074
    .line 1075
    .line 1076
    move-result-object v3

    .line 1077
    :goto_f
    if-eqz v3, :cond_26

    .line 1078
    .line 1079
    iget-object v0, v3, Li12;->W:Ljava/lang/Object;

    .line 1080
    .line 1081
    check-cast v0, Ljava/lang/String;

    .line 1082
    .line 1083
    iget-object v2, v3, Li12;->X:Ljava/lang/Object;

    .line 1084
    .line 1085
    check-cast v2, Ljava/lang/String;

    .line 1086
    .line 1087
    invoke-direct {v1, v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 1088
    .line 1089
    .line 1090
    invoke-direct {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 1091
    .line 1092
    .line 1093
    goto/16 :goto_18

    .line 1094
    .line 1095
    :cond_26
    const-string v0, "Transfer-Encoding"

    .line 1096
    .line 1097
    invoke-direct {v1, v6, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getHeaderIgnoreCases(Ljava/util/HashMap;Ljava/lang/String;)Ljava/lang/String;

    .line 1098
    .line 1099
    .line 1100
    move-result-object v0

    .line 1101
    const-string v2, "chunked"

    .line 1102
    .line 1103
    invoke-static {v0, v2}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 1104
    .line 1105
    .line 1106
    move-result v0

    .line 1107
    iget-object v2, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 1108
    .line 1109
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 1110
    .line 1111
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 1112
    .line 1113
    .line 1114
    move-result v4

    .line 1115
    aget v3, v3, v4

    .line 1116
    .line 1117
    const/4 v4, 0x1

    .line 1118
    if-eq v3, v4, :cond_2b

    .line 1119
    .line 1120
    const/4 v5, 0x2

    .line 1121
    if-eq v3, v5, :cond_2b

    .line 1122
    .line 1123
    const/4 v5, 0x3

    .line 1124
    if-eq v3, v5, :cond_2a

    .line 1125
    .line 1126
    const/4 v0, 0x4

    .line 1127
    if-eq v3, v0, :cond_28

    .line 1128
    .line 1129
    const/4 v0, 0x5

    .line 1130
    if-ne v3, v0, :cond_27

    .line 1131
    .line 1132
    move-object/from16 v2, v20

    .line 1133
    .line 1134
    :goto_10
    const/4 v8, 0x0

    .line 1135
    goto/16 :goto_13

    .line 1136
    .line 1137
    :cond_27
    invoke-static {v2}, Loy3;->c(Ljava/lang/Object;)V

    .line 1138
    .line 1139
    .line 1140
    const/16 v18, 0x0

    .line 1141
    .line 1142
    throw v18

    .line 1143
    :cond_28
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1144
    .line 1145
    invoke-static {v0, v10}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 1146
    .line 1147
    .line 1148
    move-result v0

    .line 1149
    if-nez v0, :cond_29

    .line 1150
    .line 1151
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1152
    .line 1153
    invoke-static {v0, v9}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 1154
    .line 1155
    .line 1156
    move-result v0

    .line 1157
    if-nez v0, :cond_29

    .line 1158
    .line 1159
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1160
    .line 1161
    invoke-static {v0, v8}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 1162
    .line 1163
    .line 1164
    move-result v0

    .line 1165
    if-nez v0, :cond_29

    .line 1166
    .line 1167
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1168
    .line 1169
    move-object/from16 v2, v20

    .line 1170
    .line 1171
    const/4 v14, 0x0

    .line 1172
    invoke-virtual {v2, v0, v14}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 1173
    .line 1174
    .line 1175
    goto :goto_10

    .line 1176
    :cond_29
    move-object/from16 v2, v20

    .line 1177
    .line 1178
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1179
    .line 1180
    sget-object v3, Lld2;->Companion:Lkd2;

    .line 1181
    .line 1182
    const/4 v5, 0x0

    .line 1183
    new-array v6, v5, [B

    .line 1184
    .line 1185
    const/4 v7, 0x6

    .line 1186
    const/4 v8, 0x0

    .line 1187
    invoke-static {v3, v6, v8, v5, v7}, Lkd2;->d(Lkd2;[BLhq1;II)Ljd2;

    .line 1188
    .line 1189
    .line 1190
    move-result-object v3

    .line 1191
    invoke-virtual {v2, v0, v3}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 1192
    .line 1193
    .line 1194
    goto/16 :goto_13

    .line 1195
    .line 1196
    :cond_2a
    move-object/from16 v2, v20

    .line 1197
    .line 1198
    const/4 v8, 0x0

    .line 1199
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 1200
    .line 1201
    new-instance v5, Ljava/lang/StringBuilder;

    .line 1202
    .line 1203
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 1204
    .line 1205
    .line 1206
    const-string v6, "ReactNativeBlobUtil-"

    .line 1207
    .line 1208
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1209
    .line 1210
    .line 1211
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1212
    .line 1213
    .line 1214
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1215
    .line 1216
    .line 1217
    move-result-object v3

    .line 1218
    new-instance v5, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1219
    .line 1220
    iget-object v6, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 1221
    .line 1222
    invoke-direct {v5, v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;-><init>(Ljava/lang/String;)V

    .line 1223
    .line 1224
    .line 1225
    invoke-virtual {v5, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->chunkedEncoding(Z)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1226
    .line 1227
    .line 1228
    move-result-object v0

    .line 1229
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 1230
    .line 1231
    invoke-virtual {v0, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setRequestType(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1232
    .line 1233
    .line 1234
    move-result-object v0

    .line 1235
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBodyArray:Lcom/facebook/react/bridge/ReadableArray;

    .line 1236
    .line 1237
    invoke-virtual {v0, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setBody(Lcom/facebook/react/bridge/ReadableArray;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1238
    .line 1239
    .line 1240
    move-result-object v0

    .line 1241
    sget-object v5, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 1242
    .line 1243
    new-instance v5, Ljava/lang/StringBuilder;

    .line 1244
    .line 1245
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 1246
    .line 1247
    .line 1248
    const-string v6, "multipart/form-data; boundary="

    .line 1249
    .line 1250
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1251
    .line 1252
    .line 1253
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1254
    .line 1255
    .line 1256
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1257
    .line 1258
    .line 1259
    move-result-object v3
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_4

    .line 1260
    :try_start_8
    invoke-static {v3}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 1261
    .line 1262
    .line 1263
    move-result-object v14
    :try_end_8
    .catch Ljava/lang/IllegalArgumentException; {:try_start_8 .. :try_end_8} :catch_2
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_4

    .line 1264
    goto :goto_11

    .line 1265
    :catch_2
    move-object v14, v8

    .line 1266
    :goto_11
    :try_start_9
    invoke-virtual {v0, v14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setMIME(Lhq1;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1267
    .line 1268
    .line 1269
    move-result-object v0

    .line 1270
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1271
    .line 1272
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1273
    .line 1274
    invoke-virtual {v2, v3, v0}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 1275
    .line 1276
    .line 1277
    goto :goto_13

    .line 1278
    :cond_2b
    move-object/from16 v2, v20

    .line 1279
    .line 1280
    const/4 v8, 0x0

    .line 1281
    new-instance v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1282
    .line 1283
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 1284
    .line 1285
    invoke-direct {v3, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;-><init>(Ljava/lang/String;)V

    .line 1286
    .line 1287
    .line 1288
    invoke-virtual {v3, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->chunkedEncoding(Z)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1289
    .line 1290
    .line 1291
    move-result-object v0

    .line 1292
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 1293
    .line 1294
    invoke-virtual {v0, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setRequestType(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1295
    .line 1296
    .line 1297
    move-result-object v0

    .line 1298
    invoke-virtual {v0, v11}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setBodyType(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1299
    .line 1300
    .line 1301
    move-result-object v0

    .line 1302
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->rawRequestBody:Ljava/lang/String;

    .line 1303
    .line 1304
    invoke-virtual {v0, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setBody(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1305
    .line 1306
    .line 1307
    move-result-object v0

    .line 1308
    sget-object v3, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 1309
    .line 1310
    invoke-direct {v1, v6, v14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->getHeaderIgnoreCases(Ljava/util/HashMap;Ljava/lang/String;)Ljava/lang/String;

    .line 1311
    .line 1312
    .line 1313
    move-result-object v3

    .line 1314
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_4

    .line 1315
    .line 1316
    .line 1317
    :try_start_a
    invoke-static {v3}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 1318
    .line 1319
    .line 1320
    move-result-object v14
    :try_end_a
    .catch Ljava/lang/IllegalArgumentException; {:try_start_a .. :try_end_a} :catch_3
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_4

    .line 1321
    goto :goto_12

    .line 1322
    :catch_3
    move-object v14, v8

    .line 1323
    :goto_12
    :try_start_b
    invoke-virtual {v0, v14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->setMIME(Lhq1;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1324
    .line 1325
    .line 1326
    move-result-object v0

    .line 1327
    iput-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1328
    .line 1329
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1330
    .line 1331
    invoke-virtual {v2, v3, v0}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 1332
    .line 1333
    .line 1334
    :goto_13
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->requestBody:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;

    .line 1335
    .line 1336
    if-eqz v0, :cond_2c

    .line 1337
    .line 1338
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->getBuildError()Li12;

    .line 1339
    .line 1340
    .line 1341
    move-result-object v14

    .line 1342
    goto :goto_14

    .line 1343
    :cond_2c
    move-object v14, v8

    .line 1344
    :goto_14
    if-eqz v14, :cond_2d

    .line 1345
    .line 1346
    iget-object v0, v14, Li12;->W:Ljava/lang/Object;

    .line 1347
    .line 1348
    check-cast v0, Ljava/lang/String;

    .line 1349
    .line 1350
    iget-object v2, v14, Li12;->X:Ljava/lang/Object;

    .line 1351
    .line 1352
    check-cast v2, Ljava/lang/String;

    .line 1353
    .line 1354
    invoke-direct {v1, v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 1355
    .line 1356
    .line 1357
    invoke-direct {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 1358
    .line 1359
    .line 1360
    goto/16 :goto_18

    .line 1361
    .line 1362
    :cond_2d
    invoke-virtual {v2}, Led2;->b()Lgd2;

    .line 1363
    .line 1364
    .line 1365
    move-result-object v0

    .line 1366
    new-instance v2, Lna2;

    .line 1367
    .line 1368
    invoke-direct {v2, v1}, Lna2;-><init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 1369
    .line 1370
    .line 1371
    invoke-virtual/range {v19 .. v19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1372
    .line 1373
    .line 1374
    move-object/from16 v3, v19

    .line 1375
    .line 1376
    iget-object v5, v3, Lny1;->d:Ljava/util/ArrayList;

    .line 1377
    .line 1378
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1379
    .line 1380
    .line 1381
    new-instance v2, Loa2;

    .line 1382
    .line 1383
    invoke-direct {v2, v1, v0}, Loa2;-><init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;)V

    .line 1384
    .line 1385
    .line 1386
    iget-object v5, v3, Lny1;->c:Ljava/util/ArrayList;

    .line 1387
    .line 1388
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1389
    .line 1390
    .line 1391
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 1392
    .line 1393
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 1394
    .line 1395
    invoke-virtual {v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getTimeout()J

    .line 1396
    .line 1397
    .line 1398
    move-result-wide v5

    .line 1399
    iget-object v7, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->responseType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 1400
    .line 1401
    sget-object v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;->FileStorage:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$ResponseType;

    .line 1402
    .line 1403
    if-ne v7, v8, :cond_2e

    .line 1404
    .line 1405
    move v7, v4

    .line 1406
    goto :goto_15

    .line 1407
    :cond_2e
    const/4 v7, 0x0

    .line 1408
    :goto_15
    invoke-virtual {v2, v3, v5, v6, v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->applyTimeouts$com_dsh_mobile_react_native_blob_util_release(Lny1;JZ)Lny1;

    .line 1409
    .line 1410
    .line 1411
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->pool:Lh50;

    .line 1412
    .line 1413
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1414
    .line 1415
    .line 1416
    iput-object v4, v3, Lny1;->b:Lh50;

    .line 1417
    .line 1418
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 1419
    .line 1420
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getFollowRedirect()Ljava/lang/Boolean;

    .line 1421
    .line 1422
    .line 1423
    move-result-object v4

    .line 1424
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1425
    .line 1426
    .line 1427
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1428
    .line 1429
    .line 1430
    move-result v4

    .line 1431
    iput-boolean v4, v3, Lny1;->h:Z

    .line 1432
    .line 1433
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->options:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 1434
    .line 1435
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getFollowRedirect()Ljava/lang/Boolean;

    .line 1436
    .line 1437
    .line 1438
    move-result-object v4

    .line 1439
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1440
    .line 1441
    .line 1442
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1443
    .line 1444
    .line 1445
    move-result v4

    .line 1446
    iput-boolean v4, v3, Lny1;->i:Z

    .line 1447
    .line 1448
    iget-object v4, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->method:Ljava/lang/String;

    .line 1449
    .line 1450
    invoke-virtual {v2, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->mayResend$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Z

    .line 1451
    .line 1452
    .line 1453
    move-result v4

    .line 1454
    iput-boolean v4, v3, Lny1;->f:Z

    .line 1455
    .line 1456
    invoke-virtual {v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->enableTls12OnPreLollipop(Lny1;)Lny1;

    .line 1457
    .line 1458
    .line 1459
    move-result-object v2

    .line 1460
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1461
    .line 1462
    .line 1463
    new-instance v3, Loy1;

    .line 1464
    .line 1465
    invoke-direct {v3, v2}, Loy1;-><init>(Lny1;)V

    .line 1466
    .line 1467
    .line 1468
    new-instance v2, Ljb2;

    .line 1469
    .line 1470
    const/4 v5, 0x0

    .line 1471
    invoke-direct {v2, v3, v0, v5}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 1472
    .line 1473
    .line 1474
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskTable:Ljava/util/HashMap;

    .line 1475
    .line 1476
    iget-object v3, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->taskId:Ljava/lang/String;

    .line 1477
    .line 1478
    invoke-interface {v0, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1479
    .line 1480
    .line 1481
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;

    .line 1482
    .line 1483
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;-><init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 1484
    .line 1485
    .line 1486
    invoke-virtual {v2, v0}, Ljb2;->d(Lzm;)V
    :try_end_b
    .catch Ljava/lang/Exception; {:try_start_b .. :try_end_b} :catch_4

    .line 1487
    .line 1488
    .line 1489
    goto :goto_18

    .line 1490
    :catch_4
    move-exception v0

    .line 1491
    goto :goto_16

    .line 1492
    :catch_5
    move-exception v0

    .line 1493
    goto/16 :goto_8

    .line 1494
    .line 1495
    :goto_16
    invoke-direct {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->releaseTaskResource()V

    .line 1496
    .line 1497
    .line 1498
    instance-of v2, v0, Ljava/lang/IllegalArgumentException;

    .line 1499
    .line 1500
    if-eqz v2, :cond_2f

    .line 1501
    .line 1502
    move-object/from16 v5, v16

    .line 1503
    .line 1504
    goto :goto_17

    .line 1505
    :cond_2f
    const-string v5, "EUNSPECIFIED"

    .line 1506
    .line 1507
    :goto_17
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 1508
    .line 1509
    .line 1510
    move-result-object v2

    .line 1511
    invoke-virtual {v0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 1512
    .line 1513
    .line 1514
    move-result-object v0

    .line 1515
    new-instance v3, Ljava/lang/StringBuilder;

    .line 1516
    .line 1517
    const-string v4, "ReactNativeBlobUtil request error: "

    .line 1518
    .line 1519
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1520
    .line 1521
    .line 1522
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1523
    .line 1524
    .line 1525
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1526
    .line 1527
    .line 1528
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1529
    .line 1530
    .line 1531
    move-result-object v0

    .line 1532
    invoke-direct {v1, v5, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->fail(Ljava/lang/String;Ljava/lang/String;)V

    .line 1533
    .line 1534
    .line 1535
    :goto_18
    return-void
.end method
