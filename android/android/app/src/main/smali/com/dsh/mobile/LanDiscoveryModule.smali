.class public final Lcom/dsh/mobile/LanDiscoveryModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/LifecycleEventListener;


# instance fields
.field private activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

.field private final context:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final finishTask:Ljava/lang/Runnable;

.field private foreground:Z

.field private generation:I

.field private final handler:Landroid/os/Handler;

.field private listener:Landroid/net/nsd/NsdManager$DiscoveryListener;

.field private final manager:Landroid/net/nsd/NsdManager;

.field private multicast:Landroid/net/wifi/WifiManager$MulticastLock;

.field private final pending:Ljava/util/ArrayDeque;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayDeque<",
            "Landroid/net/nsd/NsdServiceInfo;",
            ">;"
        }
    .end annotation
.end field

.field private resolving:Z

.field private final rows:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;>;"
        }
    .end annotation
.end field

.field private final seen:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final waiting:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/bridge/Promise;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance v0, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 19
    .line 20
    const-string v0, "servicediscovery"

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    check-cast v0, Landroid/net/nsd/NsdManager;

    .line 30
    .line 31
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->manager:Landroid/net/nsd/NsdManager;

    .line 32
    .line 33
    new-instance v0, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->waiting:Ljava/util/List;

    .line 39
    .line 40
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 41
    .line 42
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 43
    .line 44
    .line 45
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->rows:Ljava/util/LinkedHashMap;

    .line 46
    .line 47
    new-instance v0, Ljava/util/ArrayDeque;

    .line 48
    .line 49
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 50
    .line 51
    .line 52
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 53
    .line 54
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 55
    .line 56
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 57
    .line 58
    .line 59
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->seen:Ljava/util/Set;

    .line 60
    .line 61
    const/4 v0, 0x1

    .line 62
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->foreground:Z

    .line 63
    .line 64
    new-instance v0, Lek1;

    .line 65
    .line 66
    const/4 v1, 0x0

    .line 67
    invoke-direct {v0, p0, v1}, Lek1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 68
    .line 69
    .line 70
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->finishTask:Ljava/lang/Runnable;

    .line 71
    .line 72
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 73
    .line 74
    .line 75
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/LanDiscoveryModule;Lcom/facebook/react/bridge/Promise;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/LanDiscoveryModule;->discover$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;Lcom/facebook/react/bridge/Promise;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$finish(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getGeneration$p(Lcom/dsh/mobile/LanDiscoveryModule;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getHandler$p(Lcom/dsh/mobile/LanDiscoveryModule;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPending$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/ArrayDeque;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getRows$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/LinkedHashMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->rows:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getSeen$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->seen:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$resolveNext(Lcom/dsh/mobile/LanDiscoveryModule;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule;->resolveNext(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setActiveResolve$p(Lcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdManager$ResolveListener;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setResolving$p(Lcom/dsh/mobile/LanDiscoveryModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->invalidate$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->onHostDestroy$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->onHostResume$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final discover$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;Lcom/facebook/react/bridge/Promise;I)V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->foreground:Z

    .line 2
    .line 3
    if-eqz v0, :cond_3

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_3

    .line 12
    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->waiting:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->listener:Landroid/net/nsd/NsdManager$DiscoveryListener;

    .line 19
    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    iget p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    add-int/2addr p1, v0

    .line 27
    iput p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 28
    .line 29
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->rows:Ljava/util/LinkedHashMap;

    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->clear()V

    .line 32
    .line 33
    .line 34
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 35
    .line 36
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->clear()V

    .line 37
    .line 38
    .line 39
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->seen:Ljava/util/Set;

    .line 40
    .line 41
    invoke-interface {v1}, Ljava/util/Set;->clear()V

    .line 42
    .line 43
    .line 44
    const/4 v1, 0x0

    .line 45
    iput-boolean v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 46
    .line 47
    new-instance v2, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;

    .line 48
    .line 49
    invoke-direct {v2, p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;I)V

    .line 50
    .line 51
    .line 52
    :try_start_0
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 53
    .line 54
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    const-string v3, "wifi"

    .line 59
    .line 60
    invoke-virtual {p1, v3}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    instance-of v3, p1, Landroid/net/wifi/WifiManager;

    .line 65
    .line 66
    const/4 v4, 0x0

    .line 67
    if-eqz v3, :cond_1

    .line 68
    .line 69
    check-cast p1, Landroid/net/wifi/WifiManager;

    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    move-object p1, v4

    .line 73
    :goto_0
    if-eqz p1, :cond_2

    .line 74
    .line 75
    const-string v3, "dsh-lan-discovery"

    .line 76
    .line 77
    invoke-virtual {p1, v3}, Landroid/net/wifi/WifiManager;->createMulticastLock(Ljava/lang/String;)Landroid/net/wifi/WifiManager$MulticastLock;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    if-eqz p1, :cond_2

    .line 82
    .line 83
    invoke-virtual {p1, v1}, Landroid/net/wifi/WifiManager$MulticastLock;->setReferenceCounted(Z)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {p1}, Landroid/net/wifi/WifiManager$MulticastLock;->acquire()V

    .line 87
    .line 88
    .line 89
    move-object v4, p1

    .line 90
    :cond_2
    iput-object v4, p0, Lcom/dsh/mobile/LanDiscoveryModule;->multicast:Landroid/net/wifi/WifiManager$MulticastLock;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 91
    .line 92
    iput-object v2, p0, Lcom/dsh/mobile/LanDiscoveryModule;->listener:Landroid/net/nsd/NsdManager$DiscoveryListener;

    .line 93
    .line 94
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 95
    .line 96
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->finishTask:Ljava/lang/Runnable;

    .line 97
    .line 98
    const/16 v3, 0x1f4

    .line 99
    .line 100
    const/16 v4, 0x1770

    .line 101
    .line 102
    invoke-static {p2, v3, v4}, Lhw3;->c(III)I

    .line 103
    .line 104
    .line 105
    move-result p2

    .line 106
    int-to-long v3, p2

    .line 107
    invoke-virtual {p1, v1, v3, v4}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 108
    .line 109
    .line 110
    :try_start_1
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->manager:Landroid/net/nsd/NsdManager;

    .line 111
    .line 112
    const-string p2, "_dsh-mobile._tcp."

    .line 113
    .line 114
    invoke-virtual {p1, p2, v0, v2}, Landroid/net/nsd/NsdManager;->discoverServices(Ljava/lang/String;ILandroid/net/nsd/NsdManager$DiscoveryListener;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 115
    .line 116
    .line 117
    return-void

    .line 118
    :catch_0
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 119
    .line 120
    .line 121
    return-void

    .line 122
    :catch_1
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 123
    .line 124
    .line 125
    return-void

    .line 126
    :cond_3
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 131
    .line 132
    .line 133
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->onHostPause$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finishTask$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final finish()V
    .locals 4

    .line 1
    iget v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iput v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->finishTask:Ljava/lang/Runnable;

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->listener:Landroid/net/nsd/NsdManager$DiscoveryListener;

    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    iput-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->listener:Landroid/net/nsd/NsdManager$DiscoveryListener;

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    :try_start_0
    iget-object v2, p0, Lcom/dsh/mobile/LanDiscoveryModule;->manager:Landroid/net/nsd/NsdManager;

    .line 22
    .line 23
    invoke-virtual {v2, v0}, Landroid/net/nsd/NsdManager;->stopServiceDiscovery(Landroid/net/nsd/NsdManager$DiscoveryListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    .line 25
    .line 26
    :catch_0
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

    .line 27
    .line 28
    iput-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

    .line 29
    .line 30
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 31
    .line 32
    const/16 v3, 0x22

    .line 33
    .line 34
    if-lt v2, v3, :cond_1

    .line 35
    .line 36
    if-eqz v0, :cond_1

    .line 37
    .line 38
    :try_start_1
    iget-object v2, p0, Lcom/dsh/mobile/LanDiscoveryModule;->manager:Landroid/net/nsd/NsdManager;

    .line 39
    .line 40
    invoke-static {v2, v0}, Lg6;->j(Landroid/net/nsd/NsdManager;Landroid/net/nsd/NsdManager$ResolveListener;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 41
    .line 42
    .line 43
    :catch_1
    :cond_1
    :try_start_2
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->multicast:Landroid/net/wifi/WifiManager$MulticastLock;

    .line 44
    .line 45
    if-eqz v0, :cond_2

    .line 46
    .line 47
    invoke-virtual {v0}, Landroid/net/wifi/WifiManager$MulticastLock;->release()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 48
    .line 49
    .line 50
    :catch_2
    :cond_2
    iput-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->multicast:Landroid/net/wifi/WifiManager$MulticastLock;

    .line 51
    .line 52
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 53
    .line 54
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->clear()V

    .line 55
    .line 56
    .line 57
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->seen:Ljava/util/Set;

    .line 58
    .line 59
    invoke-interface {v0}, Ljava/util/Set;->clear()V

    .line 60
    .line 61
    .line 62
    const/4 v0, 0x0

    .line 63
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 64
    .line 65
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->rows:Ljava/util/LinkedHashMap;

    .line 66
    .line 67
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->rows:Ljava/util/LinkedHashMap;

    .line 79
    .line 80
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->clear()V

    .line 81
    .line 82
    .line 83
    iget-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->waiting:Ljava/util/List;

    .line 84
    .line 85
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 86
    .line 87
    .line 88
    move-result-object v1

    .line 89
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->waiting:Ljava/util/List;

    .line 90
    .line 91
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 92
    .line 93
    .line 94
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-eqz v1, :cond_3

    .line 103
    .line 104
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 109
    .line 110
    invoke-static {v0}, Lcom/facebook/react/bridge/Arguments;->makeNativeArray(Ljava/util/List;)Lcom/facebook/react/bridge/WritableNativeArray;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :cond_3
    return-void
.end method

.method private static final finishTask$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onHostDestroy$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->foreground:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final onHostPause$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->foreground:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/LanDiscoveryModule;->finish()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final onHostResume$lambda$0(Lcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->foreground:Z

    .line 3
    .line 4
    return-void
.end method

.method private final resolveNext(I)V
    .locals 3

    .line 1
    iget v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->generation:I

    .line 2
    .line 3
    if-ne p1, v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->pending:Ljava/util/ArrayDeque;

    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->removeFirst()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    check-cast v0, Landroid/net/nsd/NsdServiceInfo;

    .line 24
    .line 25
    const/4 v1, 0x1

    .line 26
    iput-boolean v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 27
    .line 28
    :try_start_0
    new-instance v1, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;

    .line 29
    .line 30
    invoke-direct {v1, p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule$resolveNext$resolver$1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;I)V

    .line 31
    .line 32
    .line 33
    iput-object v1, p0, Lcom/dsh/mobile/LanDiscoveryModule;->activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

    .line 34
    .line 35
    iget-object v2, p0, Lcom/dsh/mobile/LanDiscoveryModule;->manager:Landroid/net/nsd/NsdManager;

    .line 36
    .line 37
    invoke-virtual {v2, v0, v1}, Landroid/net/nsd/NsdManager;->resolveService(Landroid/net/nsd/NsdServiceInfo;Landroid/net/nsd/NsdManager$ResolveListener;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :catch_0
    const/4 v0, 0x0

    .line 42
    iput-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->activeResolve:Landroid/net/nsd/NsdManager$ResolveListener;

    .line 43
    .line 44
    const/4 v0, 0x0

    .line 45
    iput-boolean v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->resolving:Z

    .line 46
    .line 47
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule;->resolveNext(I)V

    .line 48
    .line 49
    .line 50
    :cond_0
    return-void
.end method


# virtual methods
.method public final discover(ILcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 5
    .line 6
    new-instance v1, Lkq;

    .line 7
    .line 8
    const/4 v2, 0x4

    .line 9
    invoke-direct {v1, p0, p2, p1, v2}, Lkq;-><init>(Ljava/lang/Object;Ljava/lang/Object;IB)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHLanDiscovery"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->context:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ReactContext;->removeLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 7
    .line 8
    new-instance v1, Lek1;

    .line 9
    .line 10
    const/4 v2, 0x2

    .line 11
    invoke-direct {v1, p0, v2}, Lek1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 15
    .line 16
    .line 17
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public onHostDestroy()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lek1;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v1, p0, v2}, Lek1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onHostPause()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lek1;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    invoke-direct {v1, p0, v2}, Lek1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onHostResume()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lek1;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lek1;-><init>(Lcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method
