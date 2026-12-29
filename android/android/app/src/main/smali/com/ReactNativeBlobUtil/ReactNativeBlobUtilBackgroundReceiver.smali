.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackgroundReceiver;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackgroundReceiver;->onReceive$lambda$0(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final onReceive$lambda$0(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)Ln13;
    .locals 1

    .line 1
    :try_start_0
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;->downloadEnded(Landroid/content/Context;J)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 7
    .line 8
    .line 9
    invoke-virtual {p3}, Landroid/content/BroadcastReceiver$PendingResult;->finish()V

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0

    .line 15
    :catchall_0
    move-exception p0

    .line 16
    invoke-virtual {p3}, Landroid/content/BroadcastReceiver$PendingResult;->finish()V

    .line 17
    .line 18
    .line 19
    throw p0
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    const-string v1, "android.intent.action.DOWNLOAD_COMPLETE"

    .line 12
    .line 13
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    const-string v0, "extra_download_id"

    .line 20
    .line 21
    const-wide/16 v1, -0x1

    .line 22
    .line 23
    invoke-virtual {p2, v0, v1, v2}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    const-wide/16 v2, 0x0

    .line 28
    .line 29
    cmp-long p2, v0, v2

    .line 30
    .line 31
    if-gez p2, :cond_1

    .line 32
    .line 33
    :cond_0
    return-void

    .line 34
    :cond_1
    invoke-virtual {p0}, Landroid/content/BroadcastReceiver;->goAsync()Landroid/content/BroadcastReceiver$PendingResult;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    new-instance p2, Lha2;

    .line 43
    .line 44
    invoke-direct {p2, p1, v0, v1, p0}, Lha2;-><init>(Landroid/content/Context;JLandroid/content/BroadcastReceiver$PendingResult;)V

    .line 45
    .line 46
    .line 47
    new-instance p0, Lcx2;

    .line 48
    .line 49
    invoke-direct {p0, p2}, Lcx2;-><init>(Lha2;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0}, Ljava/lang/Thread;->start()V

    .line 53
    .line 54
    .line 55
    return-void
.end method
