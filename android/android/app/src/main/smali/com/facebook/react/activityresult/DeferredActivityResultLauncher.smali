.class public final Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;
.super Landroidx/activity/result/ActivityResultLauncher;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<I:",
        "Ljava/lang/Object;",
        ">",
        "Landroidx/activity/result/ActivityResultLauncher;"
    }
.end annotation


# instance fields
.field private boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

.field private final contract:Landroidx/activity/result/contract/ActivityResultContract;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/contract/ActivityResultContract;"
        }
    .end annotation
.end field

.field private delegate:Landroidx/activity/result/ActivityResultLauncher;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroidx/activity/result/ActivityResultLauncher;"
        }
    .end annotation
.end field

.field private final key:Ljava/lang/String;

.field private final onLaunchFailure:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final onUnregister:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch<",
            "TI;>;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Lsy0;Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Landroidx/activity/result/contract/ActivityResultContract;",
            "Lsy0;",
            "Lkotlin/jvm/functions/Function1;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->contract:Landroidx/activity/result/contract/ActivityResultContract;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->onUnregister:Lsy0;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->onLaunchFailure:Lkotlin/jvm/functions/Function1;

    .line 23
    .line 24
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Lsy0;Lkotlin/jvm/functions/Function1;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p5, 0x8

    if-eqz p5, :cond_0

    .line 25
    new-instance p4, Lp2;

    const/16 p5, 0xd

    invoke-direct {p4, p5}, Lp2;-><init>(B)V

    .line 26
    :cond_0
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;-><init>(Ljava/lang/String;Landroidx/activity/result/contract/ActivityResultContract;Lsy0;Lkotlin/jvm/functions/Function1;)V

    return-void
.end method

.method private static final _init_$lambda$0(Ljava/lang/RuntimeException;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method public static synthetic a(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;Ljava/lang/Object;)Ln13;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {p0, p1, v0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->launch$lambda$0(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;Ljava/lang/Object;Lb3;)Ln13;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->unregister$lambda$0(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Ljava/lang/RuntimeException;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->_init_$lambda$0(Ljava/lang/RuntimeException;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final launch$lambda$0(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;Ljava/lang/Object;Lb3;)Ln13;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0, v0, p1, p2}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->launchSafely(Landroidx/activity/result/ActivityResultLauncher;Ljava/lang/Object;Lb3;)V

    .line 6
    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 14
    .line 15
    new-instance v1, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v2, "Launcher for \'"

    .line 18
    .line 19
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, "\' was launched again before an Activity was available; replacing the previously queued launch."

    .line 26
    .line 27
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const-string v1, "ReactNative"

    .line 35
    .line 36
    invoke-static {v1, v0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    :cond_1
    new-instance v0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 40
    .line 41
    invoke-direct {v0, p1, p2}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;-><init>(Ljava/lang/Object;Lb3;)V

    .line 42
    .line 43
    .line 44
    iput-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 45
    .line 46
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 47
    .line 48
    return-object p0
.end method

.method private final launchSafely(Landroidx/activity/result/ActivityResultLauncher;Ljava/lang/Object;Lb3;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroidx/activity/result/ActivityResultLauncher;",
            "TI;",
            "Lb3;",
            ")V"
        }
    .end annotation

    .line 1
    :try_start_0
    invoke-virtual {p1, p2, p3}, Landroidx/activity/result/ActivityResultLauncher;->launch(Ljava/lang/Object;Lb3;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catch_0
    move-exception p1

    .line 6
    iget-object p2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 7
    .line 8
    new-instance p3, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    const-string v0, "Failed to launch ActivityResult launcher \'"

    .line 11
    .line 12
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string p2, "\'."

    .line 19
    .line 20
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    const-string p3, "ReactNative"

    .line 28
    .line 29
    invoke-static {p3, p2, p1}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    :try_start_1
    iget-object p2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->onLaunchFailure:Lkotlin/jvm/functions/Function1;

    .line 33
    .line 34
    invoke-interface {p2, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :catch_1
    move-exception p1

    .line 39
    iget-object p0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 40
    .line 41
    new-instance p2, Ljava/lang/StringBuilder;

    .line 42
    .line 43
    const-string v0, "Failure handler for ActivityResult launcher \'"

    .line 44
    .line 45
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string p0, "\' threw."

    .line 52
    .line 53
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-static {p3, p0, p1}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    :goto_0
    return-void
.end method

.method private static final unregister$lambda$0(Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;)Ln13;
    .locals 6

    .line 1
    const-string v0, "Failed to unregister ActivityResult launcher \'"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    iget-object v2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 5
    .line 6
    if-eqz v2, :cond_0

    .line 7
    .line 8
    invoke-virtual {v2}, Landroidx/activity/result/ActivityResultLauncher;->unregister()V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :catch_0
    move-exception v2

    .line 13
    :try_start_1
    const-string v3, "ReactNative"

    .line 14
    .line 15
    iget-object v4, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 16
    .line 17
    new-instance v5, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, "\'."

    .line 26
    .line 27
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-static {v3, v0, v2}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 35
    .line 36
    .line 37
    :cond_0
    :goto_0
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 38
    .line 39
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 40
    .line 41
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 42
    .line 43
    sget-object p0, Ln13;->a:Ln13;

    .line 44
    .line 45
    return-object p0

    .line 46
    :catchall_0
    move-exception v0

    .line 47
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 48
    .line 49
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 50
    .line 51
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 52
    .line 53
    throw v0
.end method


# virtual methods
.method public final bind(Landroidx/activity/result/ActivityResultRegistry;Landroidx/activity/result/ActivityResultLauncher;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroidx/activity/result/ActivityResultRegistry;",
            "Landroidx/activity/result/ActivityResultLauncher;",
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
    iput-object p2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 10
    .line 11
    iget-object p1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 12
    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    iput-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->pendingLaunch:Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;

    .line 17
    .line 18
    invoke-virtual {p1}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;->getInput()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-virtual {p1}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher$PendingLaunch;->getOptions()Lb3;

    .line 23
    .line 24
    .line 25
    invoke-direct {p0, p2, v1, v0}, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->launchSafely(Landroidx/activity/result/ActivityResultLauncher;Ljava/lang/Object;Lb3;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method

.method public getContract()Landroidx/activity/result/contract/ActivityResultContract;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Landroidx/activity/result/contract/ActivityResultContract;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->contract:Landroidx/activity/result/contract/ActivityResultContract;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isBoundTo(Landroidx/activity/result/ActivityResultRegistry;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 5
    .line 6
    if-ne p0, p1, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public launch(Ljava/lang/Object;Lb3;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TI;",
            "Lb3;",
            ")V"
        }
    .end annotation

    .line 1
    sget-object p2, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 2
    .line 3
    new-instance v0, Lr2;

    .line 4
    .line 5
    const/4 v1, 0x4

    .line 6
    invoke-direct {v0, p0, p1, v1}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p2, v0}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread(Lsy0;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final unbind()V
    .locals 6

    .line 1
    const-string v0, "Failed to unbind ActivityResult launcher \'"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    iget-object v2, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 5
    .line 6
    if-eqz v2, :cond_0

    .line 7
    .line 8
    invoke-virtual {v2}, Landroidx/activity/result/ActivityResultLauncher;->unregister()V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :catch_0
    move-exception v2

    .line 13
    :try_start_1
    const-string v3, "ReactNative"

    .line 14
    .line 15
    iget-object v4, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->key:Ljava/lang/String;

    .line 16
    .line 17
    new-instance v5, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, "\'."

    .line 26
    .line 27
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-static {v3, v0, v2}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 35
    .line 36
    .line 37
    :cond_0
    :goto_0
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 38
    .line 39
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 40
    .line 41
    return-void

    .line 42
    :catchall_0
    move-exception v0

    .line 43
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->delegate:Landroidx/activity/result/ActivityResultLauncher;

    .line 44
    .line 45
    iput-object v1, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->boundRegistry:Landroidx/activity/result/ActivityResultRegistry;

    .line 46
    .line 47
    throw v0
.end method

.method public unregister()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/activityresult/DeferredActivityResultLauncher;->onUnregister:Lsy0;

    .line 2
    .line 3
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->INSTANCE:Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;

    .line 7
    .line 8
    new-instance v1, Lia;

    .line 9
    .line 10
    const/16 v2, 0xb

    .line 11
    .line 12
    invoke-direct {v1, p0, v2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Lcom/facebook/react/activityresult/ReactActivityResultCallerImpl$UiThread;->onUiThread(Lsy0;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method
