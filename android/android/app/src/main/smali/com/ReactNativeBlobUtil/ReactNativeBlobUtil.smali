.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;
.super Lcom/facebook/fbreact/specs/NativeBlobUtilsSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/fbreact/specs/NativeBlobUtilsSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public actionViewIntent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->actionViewIntent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public addCompleteDownload(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->addCompleteDownload(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public attachBackgroundTask(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->attachBackgroundTask(Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public bundlePath(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "ENOTSUP"

    .line 5
    .line 6
    const-string p1, "ReactNativeBlobUtil.fs.bundlePath is only available on iOS"

    .line 7
    .line 8
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public cancelRequest(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->cancelRequest(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public closeStream(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->closeStream(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public copyToInternal(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->copyToInternal(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public copyToMediaStore(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->copyToMediaStore(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public cp(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->cp(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public createFile(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->createFile(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public createFileASCII(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->createFileASCII(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public createMediaFile(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->createMediaFile(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public df(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->df(Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public enableProgressReport(Ljava/lang/String;DD)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 2
    .line 3
    double-to-int p2, p2

    .line 4
    double-to-int p3, p4

    .line 5
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->enableProgressReport(Ljava/lang/String;II)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public enableUploadProgressReport(Ljava/lang/String;DD)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 2
    .line 3
    double-to-int p2, p2

    .line 4
    double-to-int p3, p4

    .line 5
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->enableUploadProgressReport(Ljava/lang/String;II)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public excludeFromBackupKey(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public exists(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->exists(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public fetchBlob(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual/range {p0 .. p7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->fetchBlob(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Lcom/facebook/react/bridge/Callback;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public fetchBlobForm(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual/range {p0 .. p7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->fetchBlobForm(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Callback;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public forgetBackgroundTask(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->forgetBackgroundTask(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public getBlob(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->getBlob(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public getExternalDirs(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->getExternalDirs(Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "ReactNativeBlobUtil"

    .line 2
    .line 3
    return-object p0
.end method

.method public getSDCardApplicationDir(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->getSDCardApplicationDir(Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public getSDCardDir(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->getSDCardDir(Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public getTypedExportedConstants()Ljava/util/Map;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getSystemfolders(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {v0, v2}, Ljava/util/HashMap;->putAll(Ljava/util/Map;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->getLegacySystemfolders(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {v0, p0}, Ljava/util/HashMap;->putAll(Ljava/util/Map;)V

    .line 34
    .line 35
    .line 36
    return-object v0
.end method

.method public hash(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->hash(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public listBackgroundTasks(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->listBackgroundTasks(Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public ls(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->ls(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public lstat(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->lstat(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public mkdir(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->mkdir(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public mv(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->mv(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public pathForAppGroup(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public pickFiles(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->pickFiles(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public presentOpenInMenu(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public presentOptionsMenu(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public presentPreview(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public readFile(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->readFile(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public readRange(Ljava/lang/String;DDLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    double-to-long p2, p2

    .line 7
    double-to-long p4, p4

    .line 8
    invoke-virtual/range {p0 .. p6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->readRange(Ljava/lang/String;JJLcom/facebook/react/bridge/Promise;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public readStream(Ljava/lang/String;Ljava/lang/String;DDLjava/lang/String;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 2
    .line 3
    double-to-int p3, p3

    .line 4
    double-to-int p4, p5

    .line 5
    move-object p5, p7

    .line 6
    invoke-virtual/range {p0 .. p5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->readStream(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public removeListeners(D)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public removeSession(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->removeSession(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public scanFile(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->scanFile(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public setAttributes(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "ENOTSUP"

    .line 5
    .line 6
    const-string p1, "ReactNativeBlobUtil.fs.setAttributes is only available on iOS"

    .line 7
    .line 8
    invoke-interface {p3, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public slice(Ljava/lang/String;Ljava/lang/String;DDLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    double-to-long p3, p3

    .line 7
    double-to-long p5, p5

    .line 8
    invoke-virtual/range {p0 .. p7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->slice(Ljava/lang/String;Ljava/lang/String;JJLcom/facebook/react/bridge/Promise;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public stat(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->stat(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public syncPathAppGroup(Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public touch(Ljava/lang/String;DDLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    double-to-long p2, p2

    .line 7
    invoke-virtual {p0, p1, p2, p3, p6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->touch(Ljava/lang/String;JLcom/facebook/react/bridge/Promise;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public unlink(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->unlink(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeArrayChunk(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeArrayChunk(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeChunk(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeChunk(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeFile(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ZZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual/range {p0 .. p6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeFile(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ZZLcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeFileArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;ZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeFileArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;ZLcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeRange(Ljava/lang/String;Ljava/lang/String;DLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    double-to-long p3, p3

    .line 7
    invoke-virtual/range {p0 .. p5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeRange(Ljava/lang/String;Ljava/lang/String;JLcom/facebook/react/bridge/Promise;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public writeStream(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeStream(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public writeToMediaFile(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtil;->delegate:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->writeToMediaFile(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method
