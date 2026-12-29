.class public Lcom/reactnativecommunity/netinfo/NetInfoModule;
.super Lcom/reactnativecommunity/netinfo/NativeRNCNetInfoSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private implementation:Lnv1;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Lcom/reactnativecommunity/netinfo/NativeRNCNetInfoSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lnv1;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lnv1;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public addListener(Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 2
    .line 3
    iget p1, p0, Lnv1;->c:I

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    add-int/2addr p1, v0

    .line 7
    iput p1, p0, Lnv1;->c:I

    .line 8
    .line 9
    iget-object p0, p0, Lnv1;->a:Lsv1;

    .line 10
    .line 11
    iput-boolean v0, p0, Lp50;->e:Z

    .line 12
    .line 13
    return-void
.end method

.method public configure(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public getCurrentState(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 2
    .line 3
    iget-object p0, p0, Lnv1;->a:Lsv1;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lp50;->a(Ljava/lang/String;)Lcom/facebook/react/bridge/WritableMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "RNCNetInfo"

    .line 2
    .line 3
    return-object p0
.end method

.method public initialize()V
    .locals 6

    .line 1
    iget-object p0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 2
    .line 3
    iget-object v0, p0, Lnv1;->a:Lsv1;

    .line 4
    .line 5
    iget-object v1, v0, Lp50;->a:Landroid/net/ConnectivityManager;

    .line 6
    .line 7
    :try_start_0
    invoke-virtual {v1}, Landroid/net/ConnectivityManager;->getActiveNetwork()Landroid/net/Network;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iput-object v2, v0, Lsv1;->k:Landroid/net/Network;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-virtual {v0, v2}, Lsv1;->d(I)V

    .line 15
    .line 16
    .line 17
    iget-object v0, v0, Lsv1;->j:Lrv1;

    .line 18
    .line 19
    invoke-virtual {v1, v0}, Landroid/net/ConnectivityManager;->registerDefaultNetworkCallback(Landroid/net/ConnectivityManager$NetworkCallback;)V
    :try_end_0
    .catch Ljava/lang/SecurityException; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    .line 21
    .line 22
    :catch_0
    iget-object p0, p0, Lnv1;->b:Lp4;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-static {}, Lp4;->c()Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    iget-object v0, p0, Lp4;->X:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v0, Lo4;

    .line 36
    .line 37
    iget-boolean v1, v0, Lo4;->a:Z

    .line 38
    .line 39
    const/4 v2, 0x1

    .line 40
    if-nez v1, :cond_1

    .line 41
    .line 42
    new-instance v1, Landroid/content/IntentFilter;

    .line 43
    .line 44
    invoke-direct {v1}, Landroid/content/IntentFilter;-><init>()V

    .line 45
    .line 46
    .line 47
    const-string v3, "com.amazon.tv.networkmonitor.INTERNET_DOWN"

    .line 48
    .line 49
    invoke-virtual {v1, v3}, Landroid/content/IntentFilter;->addAction(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const-string v3, "com.amazon.tv.networkmonitor.INTERNET_UP"

    .line 53
    .line 54
    invoke-virtual {v1, v3}, Landroid/content/IntentFilter;->addAction(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    iget-object v3, p0, Lp4;->Y:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast v3, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 60
    .line 61
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 62
    .line 63
    const/16 v5, 0x22

    .line 64
    .line 65
    if-lt v4, v5, :cond_0

    .line 66
    .line 67
    invoke-virtual {v3}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 68
    .line 69
    .line 70
    move-result-object v4

    .line 71
    iget v4, v4, Landroid/content/pm/ApplicationInfo;->targetSdkVersion:I

    .line 72
    .line 73
    if-lt v4, v5, :cond_0

    .line 74
    .line 75
    const/4 v4, 0x4

    .line 76
    invoke-static {v3, v0, v1, v4}, Lk90;->w(Lcom/facebook/react/bridge/ReactApplicationContext;Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;I)V

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_0
    invoke-virtual {v3, v0, v1}, Landroid/content/Context;->registerReceiver(Landroid/content/BroadcastReceiver;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 81
    .line 82
    .line 83
    :goto_0
    iput-boolean v2, v0, Lo4;->a:Z

    .line 84
    .line 85
    :cond_1
    iget-boolean v0, p0, Lp4;->W:Z

    .line 86
    .line 87
    if-nez v0, :cond_2

    .line 88
    .line 89
    new-instance v0, Landroid/os/Handler;

    .line 90
    .line 91
    invoke-direct {v0}, Landroid/os/Handler;-><init>()V

    .line 92
    .line 93
    .line 94
    iput-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 95
    .line 96
    iput-boolean v2, p0, Lp4;->W:Z

    .line 97
    .line 98
    iget-object p0, p0, Lp4;->a0:Ljava/lang/Object;

    .line 99
    .line 100
    check-cast p0, Ln4;

    .line 101
    .line 102
    invoke-virtual {v0, p0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 103
    .line 104
    .line 105
    :cond_2
    return-void
.end method

.method public onCatalystInstanceDestroy()V
    .locals 4

    .line 1
    iget-object p0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 2
    .line 3
    iget-object v0, p0, Lnv1;->a:Lsv1;

    .line 4
    .line 5
    iget-object p0, p0, Lnv1;->b:Lp4;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lp4;->c()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    const/4 v2, 0x0

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    iget-boolean v1, p0, Lp4;->W:Z

    .line 18
    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    iput-boolean v2, p0, Lp4;->W:Z

    .line 22
    .line 23
    iget-object v1, p0, Lp4;->b0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v1, Landroid/os/Handler;

    .line 26
    .line 27
    const/4 v3, 0x0

    .line 28
    invoke-virtual {v1, v3}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    iput-object v3, p0, Lp4;->b0:Ljava/lang/Object;

    .line 32
    .line 33
    :cond_0
    iget-object v1, p0, Lp4;->X:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v1, Lo4;

    .line 36
    .line 37
    iget-boolean v3, v1, Lo4;->a:Z

    .line 38
    .line 39
    if-eqz v3, :cond_1

    .line 40
    .line 41
    iget-object p0, p0, Lp4;->Y:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 44
    .line 45
    invoke-virtual {p0, v1}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V

    .line 46
    .line 47
    .line 48
    iput-boolean v2, v1, Lo4;->a:Z

    .line 49
    .line 50
    :cond_1
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    :try_start_0
    iget-object p0, v0, Lp50;->a:Landroid/net/ConnectivityManager;

    .line 54
    .line 55
    iget-object v1, v0, Lsv1;->j:Lrv1;

    .line 56
    .line 57
    invoke-virtual {p0, v1}, Landroid/net/ConnectivityManager;->unregisterNetworkCallback(Landroid/net/ConnectivityManager$NetworkCallback;)V
    :try_end_0
    .catch Ljava/lang/SecurityException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 58
    .line 59
    .line 60
    :catch_0
    iput-boolean v2, v0, Lp50;->e:Z

    .line 61
    .line 62
    return-void
.end method

.method public removeListeners(D)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/reactnativecommunity/netinfo/NetInfoModule;->implementation:Lnv1;

    .line 2
    .line 3
    iget v0, p0, Lnv1;->c:I

    .line 4
    .line 5
    int-to-double v0, v0

    .line 6
    sub-double/2addr v0, p1

    .line 7
    double-to-int p1, v0

    .line 8
    iput p1, p0, Lnv1;->c:I

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    iget-object p0, p0, Lnv1;->a:Lsv1;

    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    iput-boolean p1, p0, Lp50;->e:Z

    .line 16
    .line 17
    :cond_0
    return-void
.end method
