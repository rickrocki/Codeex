.class public final Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/activityresult/ReactActivityResultCaller;
.implements Lcom/facebook/react/bridge/LifecycleEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;,
        Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;
    }
.end annotation


# instance fields
.field private final entries:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry<",
            "**>;>;"
        }
    .end annotation
.end field

.field private final exceptionHandler:Landroidx/activity/result/ActivityResultCallback;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/ActivityResultCallback;"
        }
    .end annotation
.end field

.field private final registryProvider:Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;


# direct methods
.method public constructor <init>(Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;Landroidx/activity/result/ActivityResultCallback;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registryProvider:Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->exceptionHandler:Landroidx/activity/result/ActivityResultCallback;

    .line 13
    .line 14
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

    .line 20
    .line 21
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registerForActivityResult$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Landroidx/activity/result/ActivityResultCallback;Ljava/lang/RuntimeException;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->register$lambda$1(Landroidx/activity/result/ActivityResultCallback;Ljava/lang/RuntimeException;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final bindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;Landroidx/activity/result/ActivityResultRegistry;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry<",
            "**>;",
            "Landroidx/activity/result/ActivityResultRegistry;",
            ")V"
        }
    .end annotation

    .line 1
    :try_start_0
    invoke-virtual {p1, p2}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->bindTo(Landroidx/activity/result/ActivityResultRegistry;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catch_0
    move-exception p0

    .line 6
    invoke-virtual {p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->getKey()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    new-instance p2, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    const-string v0, "Failed to bind ActivityResult launcher \'"

    .line 13
    .line 14
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string p1, "\'."

    .line 21
    .line 22
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    const-string p2, "ReactNative"

    .line 30
    .line 31
    invoke-static {p2, p1, p0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public static synthetic c(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->onHostResume$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final currentRegistry()Landroidx/activity/result/ActivityResultRegistry;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registryProvider:Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;

    .line 2
    .line 3
    invoke-interface {p0}, Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;->getActivityResultRegistry()Landroidx/activity/result/ActivityResultRegistry;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic d(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->onHostDestroy$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->register$lambda$2(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registerForActivityResult$lambda$1(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic g(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->register$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final onHostDestroy$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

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
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 25
    .line 26
    invoke-direct {p0, v1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->unbindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 31
    .line 32
    return-object p0
.end method

.method private static final onHostResume$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;)Ln13;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    sget-object v1, Ln13;->a:Ln13;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return-object v1

    .line 12
    :cond_0
    invoke-direct {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->currentRegistry()Landroidx/activity/result/ActivityResultRegistry;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iget-object v2, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

    .line 17
    .line 18
    if-nez v0, :cond_2

    .line 19
    .line 20
    invoke-virtual {v2}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-eqz v2, :cond_1

    .line 36
    .line 37
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    check-cast v2, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 42
    .line 43
    invoke-direct {p0, v2}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->unbindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    return-object v1

    .line 48
    :cond_2
    invoke-virtual {v2}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    if-eqz v3, :cond_3

    .line 64
    .line 65
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    check-cast v3, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 70
    .line 71
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    invoke-direct {p0, v3, v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->bindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;Landroidx/activity/result/ActivityResultRegistry;)V

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_3
    return-object v1
.end method

.method private final register(Ljava/lang/String;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<I:",
            "Ljava/lang/Object;",
            "O:",
            "Ljava/lang/Object;",
            ">(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")",
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 2
    .line 3
    new-instance v1, Lr2;

    .line 4
    .line 5
    const/16 v2, 0x15

    .line 6
    .line 7
    invoke-direct {v1, p0, p1, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    new-instance v2, Lk92;

    .line 11
    .line 12
    const/4 v3, 0x0

    .line 13
    invoke-direct {v2, p5, v3}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 14
    .line 15
    .line 16
    invoke-direct {v0, p1, p3, v1, v2}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;-><init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Lsy0;Lkotlin/jvm/functions/Function1;)V

    .line 17
    .line 18
    .line 19
    new-instance p5, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;

    .line 20
    .line 21
    invoke-direct {p5, p1, p3, p4, v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;-><init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)V

    .line 22
    .line 23
    .line 24
    iget-object p3, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

    .line 25
    .line 26
    invoke-virtual {p3, p1, p5}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p3

    .line 30
    if-nez p3, :cond_0

    .line 31
    .line 32
    sget-object p1, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 33
    .line 34
    new-instance p2, Lcom/facebook/react/activityresult/a;

    .line 35
    .line 36
    invoke-direct {p2, p0, p5}, Lcom/facebook/react/activityresult/a;-><init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1, p2}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread(Lsy0;)V

    .line 40
    .line 41
    .line 42
    return-object v0

    .line 43
    :cond_0
    const-string p0, "A launcher is already registered for key \'"

    .line 44
    .line 45
    const-string p3, "\'. "

    .line 46
    .line 47
    invoke-static {p0, p1, p3, p2}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    const/4 p0, 0x0

    .line 55
    return-object p0
.end method

.method private static final register$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->entries:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method private static final register$lambda$1(Landroidx/activity/result/ActivityResultCallback;Ljava/lang/RuntimeException;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0, p1}, Landroidx/activity/result/ActivityResultCallback;->c(Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final register$lambda$2(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)Ln13;
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->currentRegistry()Landroidx/activity/result/ActivityResultRegistry;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->bindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;Landroidx/activity/result/ActivityResultRegistry;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method private static final registerForActivityResult$lambda$0(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->exceptionHandler:Landroidx/activity/result/ActivityResultCallback;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Landroidx/activity/result/ActivityResultCallback;->c(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final registerForActivityResult$lambda$1(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;Ljava/lang/RuntimeException;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->exceptionHandler:Landroidx/activity/result/ActivityResultCallback;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Landroidx/activity/result/ActivityResultCallback;->c(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final unbindSafely(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry<",
            "**>;)V"
        }
    .end annotation

    .line 1
    :try_start_0
    invoke-virtual {p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->getLauncher()Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->unbind()V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :catch_0
    move-exception p0

    .line 10
    invoke-virtual {p1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$Entry;->getKey()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    new-instance v0, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    const-string v1, "Failed to unbind ActivityResult launcher \'"

    .line 17
    .line 18
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string p1, "\'."

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    const-string v0, "ReactNative"

    .line 34
    .line 35
    invoke-static {v0, p1, p0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public onHostDestroy()V
    .locals 3

    .line 1
    sget-object v0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 2
    .line 3
    new-instance v1, Li92;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Li92;-><init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread(Lsy0;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onHostPause()V
    .locals 0

    .line 1
    return-void
.end method

.method public onHostResume()V
    .locals 3

    .line 1
    sget-object v0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 2
    .line 3
    new-instance v1, Li92;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Li92;-><init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread(Lsy0;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public registerForActivityResult(Ljava/lang/Object;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<I:",
            "Ljava/lang/Object;",
            "O:",
            "Ljava/lang/Object;",
            ">(",
            "Ljava/lang/Object;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")",
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    new-instance v0, Lj92;

    const/4 v1, 0x1

    invoke-direct {v0, p0, v1}, Lj92;-><init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;B)V

    invoke-virtual {p0, p1, p2, p3, v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registerForActivityResult(Ljava/lang/Object;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;

    move-result-object p0

    return-object p0
.end method

.method public registerForActivityResult(Ljava/lang/Object;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<I:",
            "Ljava/lang/Object;",
            "O:",
            "Ljava/lang/Object;",
            ">(",
            "Ljava/lang/Object;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")",
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/Class;->isAnonymousClass()Z

    move-result v0

    if-nez v0, :cond_0

    .line 67
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    move-result-object v0

    const-string v1, ":"

    .line 68
    invoke-static {p1, v1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    .line 69
    const-string v4, "Register once and reuse the launcher, or pass a distinct key per launcher: registerForActivityResult(owner, \"someName\", contract, callback)."

    move-object v2, p0

    move-object v5, p2

    move-object v6, p3

    move-object v7, p4

    .line 70
    invoke-direct/range {v2 .. v7}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->register(Ljava/lang/String;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;

    move-result-object p0

    return-object p0

    .line 71
    :cond_0
    const-string p0, "ActivityResult owner must be a named class, but got an anonymous class. Pass an instance of a named class instead."

    .line 72
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    const/4 p0, 0x0

    return-object p0
.end method

.method public registerForActivityResult(Ljava/lang/Object;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<I:",
            "Ljava/lang/Object;",
            "O:",
            "Ljava/lang/Object;",
            ">(",
            "Ljava/lang/Object;",
            "Ljava/lang/String;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")",
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    new-instance v5, Lj92;

    const/4 v0, 0x0

    invoke-direct {v5, p0, v0}, Lj92;-><init>(Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;B)V

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move-object v3, p3

    move-object v4, p4

    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->registerForActivityResult(Ljava/lang/Object;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;

    move-result-object p0

    return-object p0
.end method

.method public registerForActivityResult(Ljava/lang/Object;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<I:",
            "Ljava/lang/Object;",
            "O:",
            "Ljava/lang/Object;",
            ">(",
            "Ljava/lang/Object;",
            "Ljava/lang/String;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Landroidx/activity/result/ActivityResultCallback;",
            "Landroidx/activity/result/ActivityResultCallback;",
            ")",
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation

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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/Class;->isAnonymousClass()Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-nez v0, :cond_0

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    const-string v1, ":"

    .line 43
    .line 44
    invoke-static {p1, v1, v0, v1, p2}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    const-string v4, "Pass a key that is unique among this owner\'s launchers of this contract."

    .line 49
    .line 50
    move-object v2, p0

    .line 51
    move-object v5, p3

    .line 52
    move-object v6, p4

    .line 53
    move-object v7, p5

    .line 54
    invoke-direct/range {v2 .. v7}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl;->register(Ljava/lang/String;Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Landroidx/activity/result/ActivityResultCallback;Landroidx/activity/result/ActivityResultCallback;)Landroidx/activity/result/ActivityResultLauncher;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    return-object p0

    .line 59
    :cond_0
    const-string p0, "ActivityResult owner must be a named class, but got an anonymous class. Pass an instance of a named class instead."

    .line 60
    .line 61
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    const/4 p0, 0x0

    .line 65
    return-object p0
.end method
