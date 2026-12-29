.class public final Le11;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/os/Handler$Callback;


# static fields
.field public static final p:Lcom/google/android/gms/common/api/Status;

.field public static final q:Lcom/google/android/gms/common/api/Status;

.field public static final r:Ljava/lang/Object;

.field public static s:Le11;


# instance fields
.field public a:I

.field public b:Z

.field public c:Lfw2;

.field public d:Lbf3;

.field public final e:Landroid/content/Context;

.field public final f:La11;

.field public final g:Ls53;

.field public final h:Ljava/util/concurrent/atomic/AtomicInteger;

.field public final i:Ljava/util/concurrent/atomic/AtomicInteger;

.field public final j:Ljava/util/concurrent/ConcurrentHashMap;

.field public k:Lsd3;

.field public final l:Lab;

.field public final m:Lab;

.field public final n:Lhf3;

.field public volatile o:Z


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    const-string v2, "Sign-out occurred while this API call was in progress."

    .line 5
    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v0, v1, v2, v3, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 8
    .line 9
    .line 10
    sput-object v0, Le11;->p:Lcom/google/android/gms/common/api/Status;

    .line 11
    .line 12
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 13
    .line 14
    const-string v2, "The user must be signed in to make this API call."

    .line 15
    .line 16
    invoke-direct {v0, v1, v2, v3, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Le11;->q:Lcom/google/android/gms/common/api/Status;

    .line 20
    .line 21
    new-instance v0, Ljava/lang/Object;

    .line 22
    .line 23
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    sput-object v0, Le11;->r:Ljava/lang/Object;

    .line 27
    .line 28
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/os/Looper;)V
    .locals 6

    .line 1
    sget-object v0, La11;->d:La11;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const/16 v1, 0x2710

    .line 7
    .line 8
    iput v1, p0, Le11;->a:I

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    iput-boolean v1, p0, Le11;->b:Z

    .line 12
    .line 13
    new-instance v2, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    invoke-direct {v2, v3}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 17
    .line 18
    .line 19
    iput-object v2, p0, Le11;->h:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 20
    .line 21
    new-instance v2, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 22
    .line 23
    invoke-direct {v2, v1}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 24
    .line 25
    .line 26
    iput-object v2, p0, Le11;->i:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 27
    .line 28
    new-instance v2, Ljava/util/concurrent/ConcurrentHashMap;

    .line 29
    .line 30
    const/4 v4, 0x5

    .line 31
    const/high16 v5, 0x3f400000    # 0.75f

    .line 32
    .line 33
    invoke-direct {v2, v4, v5, v3}, Ljava/util/concurrent/ConcurrentHashMap;-><init>(IFI)V

    .line 34
    .line 35
    .line 36
    iput-object v2, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    iput-object v2, p0, Le11;->k:Lsd3;

    .line 40
    .line 41
    new-instance v2, Lab;

    .line 42
    .line 43
    invoke-direct {v2, v1}, Lab;-><init>(I)V

    .line 44
    .line 45
    .line 46
    iput-object v2, p0, Le11;->l:Lab;

    .line 47
    .line 48
    new-instance v2, Lab;

    .line 49
    .line 50
    invoke-direct {v2, v1}, Lab;-><init>(I)V

    .line 51
    .line 52
    .line 53
    iput-object v2, p0, Le11;->m:Lab;

    .line 54
    .line 55
    iput-boolean v3, p0, Le11;->o:Z

    .line 56
    .line 57
    iput-object p1, p0, Le11;->e:Landroid/content/Context;

    .line 58
    .line 59
    new-instance v2, Lhf3;

    .line 60
    .line 61
    invoke-direct {v2, p2, p0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;Landroid/os/Handler$Callback;)V

    .line 62
    .line 63
    .line 64
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 65
    .line 66
    .line 67
    iput-object v2, p0, Le11;->n:Lhf3;

    .line 68
    .line 69
    iput-object v0, p0, Le11;->f:La11;

    .line 70
    .line 71
    new-instance p2, Ls53;

    .line 72
    .line 73
    const/4 v0, 0x3

    .line 74
    invoke-direct {p2, v0}, Ls53;-><init>(B)V

    .line 75
    .line 76
    .line 77
    iput-object p2, p0, Le11;->g:Ls53;

    .line 78
    .line 79
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    sget-object p2, Liz3;->d:Ljava/lang/Boolean;

    .line 84
    .line 85
    if-nez p2, :cond_2

    .line 86
    .line 87
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 88
    .line 89
    const/16 v0, 0x1a

    .line 90
    .line 91
    if-lt p2, v0, :cond_0

    .line 92
    .line 93
    const-string p2, "android.hardware.type.automotive"

    .line 94
    .line 95
    invoke-virtual {p1, p2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    move-result p1

    .line 99
    if-nez p1, :cond_1

    .line 100
    .line 101
    :cond_0
    move v3, v1

    .line 102
    :cond_1
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    sput-object p2, Liz3;->d:Ljava/lang/Boolean;

    .line 107
    .line 108
    :cond_2
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 109
    .line 110
    .line 111
    move-result p1

    .line 112
    if-eqz p1, :cond_3

    .line 113
    .line 114
    iput-boolean v1, p0, Le11;->o:Z

    .line 115
    .line 116
    :cond_3
    const/4 p0, 0x6

    .line 117
    invoke-virtual {v2, p0}, Landroid/os/Handler;->obtainMessage(I)Landroid/os/Message;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    invoke-virtual {v2, p0}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 122
    .line 123
    .line 124
    return-void
.end method

.method public static d(Lh7;Li50;)Lcom/google/android/gms/common/api/Status;
    .locals 4

    .line 1
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 2
    .line 3
    iget-object p0, p0, Lh7;->b:Lmj3;

    .line 4
    .line 5
    iget-object p0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljava/lang/String;

    .line 8
    .line 9
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    const-string v2, "API: "

    .line 14
    .line 15
    const-string v3, " is not available on this device. Connection failed with: "

    .line 16
    .line 17
    invoke-static {v2, p0, v3, v1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const/16 v1, 0x11

    .line 22
    .line 23
    iget-object v2, p1, Li50;->Y:Landroid/app/PendingIntent;

    .line 24
    .line 25
    invoke-direct {v0, v1, p0, v2, p1}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 26
    .line 27
    .line 28
    return-object v0
.end method

.method public static f(Landroid/content/Context;)Le11;
    .locals 5

    .line 1
    sget-object v0, Le11;->r:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Le11;->s:Le11;

    .line 5
    .line 6
    if-nez v1, :cond_1

    .line 7
    .line 8
    sget-object v1, Lr14;->g:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 11
    :try_start_1
    sget-object v2, Lr14;->i:Landroid/os/HandlerThread;

    .line 12
    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    monitor-exit v1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    new-instance v2, Landroid/os/HandlerThread;

    .line 18
    .line 19
    const-string v3, "GoogleApiHandler"

    .line 20
    .line 21
    const/16 v4, 0x9

    .line 22
    .line 23
    invoke-direct {v2, v3, v4}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;I)V

    .line 24
    .line 25
    .line 26
    sput-object v2, Lr14;->i:Landroid/os/HandlerThread;

    .line 27
    .line 28
    invoke-virtual {v2}, Ljava/lang/Thread;->start()V

    .line 29
    .line 30
    .line 31
    sget-object v2, Lr14;->i:Landroid/os/HandlerThread;

    .line 32
    .line 33
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    :goto_0
    :try_start_2
    invoke-virtual {v2}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    new-instance v2, Le11;

    .line 39
    .line 40
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    sget-object v3, La11;->c:Ljava/lang/Object;

    .line 45
    .line 46
    invoke-direct {v2, p0, v1}, Le11;-><init>(Landroid/content/Context;Landroid/os/Looper;)V

    .line 47
    .line 48
    .line 49
    sput-object v2, Le11;->s:Le11;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 50
    .line 51
    move-object v1, v2

    .line 52
    goto :goto_2

    .line 53
    :goto_1
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 54
    :try_start_4
    throw p0

    .line 55
    :catchall_0
    move-exception p0

    .line 56
    goto :goto_1

    .line 57
    :cond_1
    :goto_2
    monitor-exit v0

    .line 58
    return-object v1

    .line 59
    :goto_3
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 60
    throw p0

    .line 61
    :catchall_1
    move-exception p0

    .line 62
    goto :goto_3
.end method


# virtual methods
.method public final a(Lsd3;)V
    .locals 2

    .line 1
    sget-object v0, Le11;->r:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Le11;->k:Lsd3;

    .line 5
    .line 6
    if-eq v1, p1, :cond_0

    .line 7
    .line 8
    iput-object p1, p0, Le11;->k:Lsd3;

    .line 9
    .line 10
    iget-object v1, p0, Le11;->l:Lab;

    .line 11
    .line 12
    invoke-virtual {v1}, Lab;->clear()V

    .line 13
    .line 14
    .line 15
    :cond_0
    iget-object p0, p0, Le11;->l:Lab;

    .line 16
    .line 17
    iget-object p1, p1, Lsd3;->b0:Lab;

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lab;->addAll(Ljava/util/Collection;)Z

    .line 20
    .line 21
    .line 22
    monitor-exit v0

    .line 23
    return-void

    .line 24
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    throw p0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    goto :goto_0
.end method

.method public final b()Z
    .locals 2

    .line 1
    iget-boolean v0, p0, Le11;->b:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    invoke-static {}, Lcg2;->H()Lcg2;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object v0, v0, Lcg2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Ldg2;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    iget-boolean v0, v0, Ldg2;->X:Z

    .line 16
    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    :cond_0
    iget-object p0, p0, Le11;->g:Ls53;

    .line 20
    .line 21
    iget-object p0, p0, Ls53;->X:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast p0, Landroid/util/SparseIntArray;

    .line 24
    .line 25
    const v0, 0xc1fa340

    .line 26
    .line 27
    .line 28
    const/4 v1, -0x1

    .line 29
    invoke-virtual {p0, v0, v1}, Landroid/util/SparseIntArray;->get(II)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    if-eq p0, v1, :cond_2

    .line 34
    .line 35
    if-eqz p0, :cond_2

    .line 36
    .line 37
    :cond_1
    const/4 p0, 0x0

    .line 38
    return p0

    .line 39
    :cond_2
    const/4 p0, 0x1

    .line 40
    return p0
.end method

.method public final c(Li50;I)Z
    .locals 8

    .line 1
    iget-object v0, p0, Le11;->f:La11;

    .line 2
    .line 3
    iget-object p0, p0, Le11;->e:Landroid/content/Context;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-class v1, Lif1;

    .line 9
    .line 10
    monitor-enter v1

    .line 11
    :try_start_0
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    sget-object v3, Lif1;->a:Landroid/content/Context;

    .line 16
    .line 17
    const/4 v4, 0x1

    .line 18
    const/4 v5, 0x0

    .line 19
    const/4 v6, 0x0

    .line 20
    if-eqz v3, :cond_0

    .line 21
    .line 22
    sget-object v7, Lif1;->b:Ljava/lang/Boolean;

    .line 23
    .line 24
    if-eqz v7, :cond_0

    .line 25
    .line 26
    if-ne v3, v2, :cond_0

    .line 27
    .line 28
    invoke-virtual {v7}, Ljava/lang/Boolean;->booleanValue()Z

    .line 29
    .line 30
    .line 31
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    monitor-exit v1

    .line 33
    goto :goto_2

    .line 34
    :cond_0
    :try_start_1
    sput-object v6, Lif1;->b:Ljava/lang/Boolean;

    .line 35
    .line 36
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 37
    .line 38
    const/16 v7, 0x1a

    .line 39
    .line 40
    if-lt v3, v7, :cond_1

    .line 41
    .line 42
    move v3, v4

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    move v3, v5

    .line 45
    :goto_0
    if-eqz v3, :cond_2

    .line 46
    .line 47
    invoke-virtual {v2}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    invoke-static {v3}, Lk90;->D(Landroid/content/pm/PackageManager;)Z

    .line 52
    .line 53
    .line 54
    move-result v3

    .line 55
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    sput-object v3, Lif1;->b:Ljava/lang/Boolean;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_2
    :try_start_2
    invoke-virtual {p0}, Landroid/content/Context;->getClassLoader()Ljava/lang/ClassLoader;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    const-string v7, "com.google.android.instantapps.supervisor.InstantAppsRuntime"

    .line 67
    .line 68
    invoke-virtual {v3, v7}, Ljava/lang/ClassLoader;->loadClass(Ljava/lang/String;)Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    sget-object v3, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 72
    .line 73
    sput-object v3, Lif1;->b:Ljava/lang/Boolean;
    :try_end_2
    .catch Ljava/lang/ClassNotFoundException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 74
    .line 75
    goto :goto_1

    .line 76
    :catch_0
    :try_start_3
    sget-object v3, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 77
    .line 78
    sput-object v3, Lif1;->b:Ljava/lang/Boolean;

    .line 79
    .line 80
    :goto_1
    sput-object v2, Lif1;->a:Landroid/content/Context;

    .line 81
    .line 82
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 83
    .line 84
    .line 85
    move-result v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 86
    monitor-exit v1

    .line 87
    :goto_2
    if-nez v2, :cond_6

    .line 88
    .line 89
    iget v1, p1, Li50;->X:I

    .line 90
    .line 91
    if-eqz v1, :cond_3

    .line 92
    .line 93
    iget-object v2, p1, Li50;->Y:Landroid/app/PendingIntent;

    .line 94
    .line 95
    if-nez v2, :cond_5

    .line 96
    .line 97
    :cond_3
    invoke-virtual {v0, p0, v6, v1}, La11;->a(Landroid/content/Context;Ljava/lang/String;I)Landroid/content/Intent;

    .line 98
    .line 99
    .line 100
    move-result-object v1

    .line 101
    if-eqz v1, :cond_4

    .line 102
    .line 103
    const/high16 v2, 0xc000000

    .line 104
    .line 105
    invoke-static {p0, v5, v1, v2}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 106
    .line 107
    .line 108
    move-result-object v6

    .line 109
    :cond_4
    move-object v2, v6

    .line 110
    :cond_5
    if-eqz v2, :cond_6

    .line 111
    .line 112
    iget p1, p1, Li50;->X:I

    .line 113
    .line 114
    sget v1, Lcom/google/android/gms/common/api/GoogleApiActivity;->X:I

    .line 115
    .line 116
    const-class v1, Lcom/google/android/gms/common/api/GoogleApiActivity;

    .line 117
    .line 118
    new-instance v3, Landroid/content/Intent;

    .line 119
    .line 120
    invoke-direct {v3, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 121
    .line 122
    .line 123
    const-string v1, "pending_intent"

    .line 124
    .line 125
    invoke-virtual {v3, v1, v2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;

    .line 126
    .line 127
    .line 128
    const-string v1, "failing_client_id"

    .line 129
    .line 130
    invoke-virtual {v3, v1, p2}, Landroid/content/Intent;->putExtra(Ljava/lang/String;I)Landroid/content/Intent;

    .line 131
    .line 132
    .line 133
    const-string p2, "notify_manager"

    .line 134
    .line 135
    invoke-virtual {v3, p2, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 136
    .line 137
    .line 138
    sget p2, Ldf3;->a:I

    .line 139
    .line 140
    const/high16 v1, 0x8000000

    .line 141
    .line 142
    or-int/2addr p2, v1

    .line 143
    invoke-static {p0, v5, v3, p2}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    .line 144
    .line 145
    .line 146
    move-result-object p2

    .line 147
    invoke-virtual {v0, p0, p1, p2}, La11;->f(Landroid/content/Context;ILandroid/app/PendingIntent;)V

    .line 148
    .line 149
    .line 150
    goto :goto_3

    .line 151
    :cond_6
    move v4, v5

    .line 152
    :goto_3
    return v4

    .line 153
    :goto_4
    :try_start_4
    monitor-exit v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 154
    throw p0

    .line 155
    :catchall_0
    move-exception p0

    .line 156
    goto :goto_4
.end method

.method public final e(Lz01;)Lwd3;
    .locals 3

    .line 1
    iget-object v0, p1, Lz01;->e:Lh7;

    .line 2
    .line 3
    iget-object v1, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 4
    .line 5
    invoke-virtual {v1, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    check-cast v2, Lwd3;

    .line 10
    .line 11
    if-nez v2, :cond_0

    .line 12
    .line 13
    new-instance v2, Lwd3;

    .line 14
    .line 15
    invoke-direct {v2, p0, p1}, Lwd3;-><init>(Le11;Lz01;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-object p1, v2, Lwd3;->e:Lw6;

    .line 22
    .line 23
    invoke-interface {p1}, Lw6;->l()Z

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    if-eqz p1, :cond_1

    .line 28
    .line 29
    iget-object p0, p0, Le11;->m:Lab;

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Lab;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    :cond_1
    invoke-virtual {v2}, Lwd3;->l()V

    .line 35
    .line 36
    .line 37
    return-object v2
.end method

.method public final g(Li50;I)V
    .locals 2

    .line 1
    invoke-virtual {p0, p1, p2}, Le11;->c(Li50;I)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x5

    .line 8
    const/4 v1, 0x0

    .line 9
    iget-object p0, p0, Le11;->n:Lhf3;

    .line 10
    .line 11
    invoke-virtual {p0, v0, p2, v1, p1}, Landroid/os/Handler;->obtainMessage(IIILjava/lang/Object;)Landroid/os/Message;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p0, p1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final handleMessage(Landroid/os/Message;)Z
    .locals 11

    .line 1
    iget v0, p1, Landroid/os/Message;->what:I

    .line 2
    .line 3
    const/16 v1, 0x11

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x0

    .line 7
    const/4 v4, 0x1

    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    new-instance p0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string p1, "Unknown message id: "

    .line 14
    .line 15
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const-string p1, "GoogleApiManager"

    .line 26
    .line 27
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    return v2

    .line 31
    :pswitch_0
    iput-boolean v2, p0, Le11;->b:Z

    .line 32
    .line 33
    return v4

    .line 34
    :pswitch_1
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast p1, Lee3;

    .line 37
    .line 38
    iget-wide v5, p1, Lee3;->c:J

    .line 39
    .line 40
    const-wide/16 v7, 0x0

    .line 41
    .line 42
    cmp-long v0, v5, v7

    .line 43
    .line 44
    if-nez v0, :cond_1

    .line 45
    .line 46
    new-instance v0, Lfw2;

    .line 47
    .line 48
    iget v1, p1, Lee3;->b:I

    .line 49
    .line 50
    iget-object p1, p1, Lee3;->a:Lts1;

    .line 51
    .line 52
    filled-new-array {p1}, [Lts1;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-static {p1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-direct {v0, v1, p1}, Lfw2;-><init>(ILjava/util/List;)V

    .line 61
    .line 62
    .line 63
    iget-object p1, p0, Le11;->d:Lbf3;

    .line 64
    .line 65
    if-nez p1, :cond_0

    .line 66
    .line 67
    iget-object v6, p0, Le11;->e:Landroid/content/Context;

    .line 68
    .line 69
    sget-object v9, Lhw2;->X:Lhw2;

    .line 70
    .line 71
    new-instance v5, Lbf3;

    .line 72
    .line 73
    sget-object v8, Lbf3;->k:Lmj3;

    .line 74
    .line 75
    sget-object v10, Ly01;->c:Ly01;

    .line 76
    .line 77
    const/4 v7, 0x0

    .line 78
    invoke-direct/range {v5 .. v10}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 79
    .line 80
    .line 81
    iput-object v5, p0, Le11;->d:Lbf3;

    .line 82
    .line 83
    move-object p1, v5

    .line 84
    :cond_0
    invoke-virtual {p1, v0}, Lbf3;->e(Lfw2;)Lf24;

    .line 85
    .line 86
    .line 87
    return v4

    .line 88
    :cond_1
    iget-object v0, p0, Le11;->c:Lfw2;

    .line 89
    .line 90
    if-eqz v0, :cond_8

    .line 91
    .line 92
    iget-object v2, v0, Lfw2;->X:Ljava/util/List;

    .line 93
    .line 94
    iget v0, v0, Lfw2;->W:I

    .line 95
    .line 96
    iget v5, p1, Lee3;->b:I

    .line 97
    .line 98
    if-ne v0, v5, :cond_4

    .line 99
    .line 100
    if-eqz v2, :cond_2

    .line 101
    .line 102
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    iget v2, p1, Lee3;->d:I

    .line 107
    .line 108
    if-ge v0, v2, :cond_4

    .line 109
    .line 110
    :cond_2
    iget-object v0, p0, Le11;->c:Lfw2;

    .line 111
    .line 112
    iget-object v2, p1, Lee3;->a:Lts1;

    .line 113
    .line 114
    iget-object v3, v0, Lfw2;->X:Ljava/util/List;

    .line 115
    .line 116
    if-nez v3, :cond_3

    .line 117
    .line 118
    new-instance v3, Ljava/util/ArrayList;

    .line 119
    .line 120
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 121
    .line 122
    .line 123
    iput-object v3, v0, Lfw2;->X:Ljava/util/List;

    .line 124
    .line 125
    :cond_3
    iget-object v0, v0, Lfw2;->X:Ljava/util/List;

    .line 126
    .line 127
    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    goto :goto_0

    .line 131
    :cond_4
    iget-object v0, p0, Le11;->n:Lhf3;

    .line 132
    .line 133
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeMessages(I)V

    .line 134
    .line 135
    .line 136
    iget-object v0, p0, Le11;->c:Lfw2;

    .line 137
    .line 138
    if-eqz v0, :cond_8

    .line 139
    .line 140
    iget v2, v0, Lfw2;->W:I

    .line 141
    .line 142
    if-gtz v2, :cond_5

    .line 143
    .line 144
    invoke-virtual {p0}, Le11;->b()Z

    .line 145
    .line 146
    .line 147
    move-result v2

    .line 148
    if-eqz v2, :cond_7

    .line 149
    .line 150
    :cond_5
    iget-object v2, p0, Le11;->d:Lbf3;

    .line 151
    .line 152
    if-nez v2, :cond_6

    .line 153
    .line 154
    iget-object v6, p0, Le11;->e:Landroid/content/Context;

    .line 155
    .line 156
    sget-object v9, Lhw2;->X:Lhw2;

    .line 157
    .line 158
    new-instance v5, Lbf3;

    .line 159
    .line 160
    sget-object v8, Lbf3;->k:Lmj3;

    .line 161
    .line 162
    sget-object v10, Ly01;->c:Ly01;

    .line 163
    .line 164
    const/4 v7, 0x0

    .line 165
    invoke-direct/range {v5 .. v10}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 166
    .line 167
    .line 168
    iput-object v5, p0, Le11;->d:Lbf3;

    .line 169
    .line 170
    move-object v2, v5

    .line 171
    :cond_6
    invoke-virtual {v2, v0}, Lbf3;->e(Lfw2;)Lf24;

    .line 172
    .line 173
    .line 174
    :cond_7
    iput-object v3, p0, Le11;->c:Lfw2;

    .line 175
    .line 176
    :cond_8
    :goto_0
    iget-object v0, p0, Le11;->c:Lfw2;

    .line 177
    .line 178
    if-nez v0, :cond_23

    .line 179
    .line 180
    new-instance v0, Ljava/util/ArrayList;

    .line 181
    .line 182
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 183
    .line 184
    .line 185
    iget-object v2, p1, Lee3;->a:Lts1;

    .line 186
    .line 187
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    new-instance v2, Lfw2;

    .line 191
    .line 192
    iget v3, p1, Lee3;->b:I

    .line 193
    .line 194
    invoke-direct {v2, v3, v0}, Lfw2;-><init>(ILjava/util/List;)V

    .line 195
    .line 196
    .line 197
    iput-object v2, p0, Le11;->c:Lfw2;

    .line 198
    .line 199
    iget-object p0, p0, Le11;->n:Lhf3;

    .line 200
    .line 201
    invoke-virtual {p0, v1}, Landroid/os/Handler;->obtainMessage(I)Landroid/os/Message;

    .line 202
    .line 203
    .line 204
    move-result-object v0

    .line 205
    iget-wide v1, p1, Lee3;->c:J

    .line 206
    .line 207
    invoke-virtual {p0, v0, v1, v2}, Landroid/os/Handler;->sendMessageDelayed(Landroid/os/Message;J)Z

    .line 208
    .line 209
    .line 210
    return v4

    .line 211
    :pswitch_2
    iget-object p1, p0, Le11;->c:Lfw2;

    .line 212
    .line 213
    if-eqz p1, :cond_23

    .line 214
    .line 215
    iget v0, p1, Lfw2;->W:I

    .line 216
    .line 217
    if-gtz v0, :cond_9

    .line 218
    .line 219
    invoke-virtual {p0}, Le11;->b()Z

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    if-eqz v0, :cond_b

    .line 224
    .line 225
    :cond_9
    iget-object v0, p0, Le11;->d:Lbf3;

    .line 226
    .line 227
    if-nez v0, :cond_a

    .line 228
    .line 229
    iget-object v6, p0, Le11;->e:Landroid/content/Context;

    .line 230
    .line 231
    sget-object v9, Lhw2;->X:Lhw2;

    .line 232
    .line 233
    new-instance v5, Lbf3;

    .line 234
    .line 235
    sget-object v8, Lbf3;->k:Lmj3;

    .line 236
    .line 237
    sget-object v10, Ly01;->c:Ly01;

    .line 238
    .line 239
    const/4 v7, 0x0

    .line 240
    invoke-direct/range {v5 .. v10}, Lz01;-><init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V

    .line 241
    .line 242
    .line 243
    iput-object v5, p0, Le11;->d:Lbf3;

    .line 244
    .line 245
    move-object v0, v5

    .line 246
    :cond_a
    invoke-virtual {v0, p1}, Lbf3;->e(Lfw2;)Lf24;

    .line 247
    .line 248
    .line 249
    :cond_b
    iput-object v3, p0, Le11;->c:Lfw2;

    .line 250
    .line 251
    return v4

    .line 252
    :pswitch_3
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 253
    .line 254
    check-cast p1, Lxd3;

    .line 255
    .line 256
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 257
    .line 258
    iget-object v1, p1, Lxd3;->a:Lh7;

    .line 259
    .line 260
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 261
    .line 262
    .line 263
    move-result v0

    .line 264
    if-eqz v0, :cond_23

    .line 265
    .line 266
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 267
    .line 268
    iget-object v0, p1, Lxd3;->a:Lh7;

    .line 269
    .line 270
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 271
    .line 272
    .line 273
    move-result-object p0

    .line 274
    check-cast p0, Lwd3;

    .line 275
    .line 276
    iget-object v0, p0, Lwd3;->m:Ljava/util/ArrayList;

    .line 277
    .line 278
    iget-object v1, p0, Lwd3;->p:Le11;

    .line 279
    .line 280
    iget-object v3, p0, Lwd3;->d:Ljava/util/LinkedList;

    .line 281
    .line 282
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 283
    .line 284
    .line 285
    move-result v0

    .line 286
    if-eqz v0, :cond_23

    .line 287
    .line 288
    iget-object v0, v1, Le11;->n:Lhf3;

    .line 289
    .line 290
    const/16 v5, 0xf

    .line 291
    .line 292
    invoke-virtual {v0, v5, p1}, Landroid/os/Handler;->removeMessages(ILjava/lang/Object;)V

    .line 293
    .line 294
    .line 295
    iget-object v0, v1, Le11;->n:Lhf3;

    .line 296
    .line 297
    const/16 v1, 0x10

    .line 298
    .line 299
    invoke-virtual {v0, v1, p1}, Landroid/os/Handler;->removeMessages(ILjava/lang/Object;)V

    .line 300
    .line 301
    .line 302
    iget-object p1, p1, Lxd3;->b:Lrq0;

    .line 303
    .line 304
    new-instance v0, Ljava/util/ArrayList;

    .line 305
    .line 306
    invoke-virtual {v3}, Ljava/util/LinkedList;->size()I

    .line 307
    .line 308
    .line 309
    move-result v1

    .line 310
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 311
    .line 312
    .line 313
    invoke-interface {v3}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 314
    .line 315
    .line 316
    move-result-object v1

    .line 317
    :cond_c
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 318
    .line 319
    .line 320
    move-result v5

    .line 321
    if-eqz v5, :cond_e

    .line 322
    .line 323
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 324
    .line 325
    .line 326
    move-result-object v5

    .line 327
    check-cast v5, Lxe3;

    .line 328
    .line 329
    instance-of v6, v5, Lae3;

    .line 330
    .line 331
    if-eqz v6, :cond_c

    .line 332
    .line 333
    move-object v6, v5

    .line 334
    check-cast v6, Lae3;

    .line 335
    .line 336
    invoke-virtual {v6, p0}, Lae3;->g(Lwd3;)[Lrq0;

    .line 337
    .line 338
    .line 339
    move-result-object v6

    .line 340
    if-eqz v6, :cond_c

    .line 341
    .line 342
    array-length v7, v6

    .line 343
    move v8, v2

    .line 344
    :goto_2
    if-ge v8, v7, :cond_c

    .line 345
    .line 346
    aget-object v9, v6, v8

    .line 347
    .line 348
    invoke-static {v9, p1}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 349
    .line 350
    .line 351
    move-result v9

    .line 352
    if-eqz v9, :cond_d

    .line 353
    .line 354
    if-ltz v8, :cond_c

    .line 355
    .line 356
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 357
    .line 358
    .line 359
    goto :goto_1

    .line 360
    :cond_d
    add-int/lit8 v8, v8, 0x1

    .line 361
    .line 362
    goto :goto_2

    .line 363
    :cond_e
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 364
    .line 365
    .line 366
    move-result p0

    .line 367
    :goto_3
    if-ge v2, p0, :cond_23

    .line 368
    .line 369
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 370
    .line 371
    .line 372
    move-result-object v1

    .line 373
    check-cast v1, Lxe3;

    .line 374
    .line 375
    invoke-virtual {v3, v1}, Ljava/util/LinkedList;->remove(Ljava/lang/Object;)Z

    .line 376
    .line 377
    .line 378
    new-instance v5, Lf23;

    .line 379
    .line 380
    invoke-direct {v5, p1}, Lf23;-><init>(Lrq0;)V

    .line 381
    .line 382
    .line 383
    invoke-virtual {v1, v5}, Lxe3;->b(Ljava/lang/RuntimeException;)V

    .line 384
    .line 385
    .line 386
    add-int/lit8 v2, v2, 0x1

    .line 387
    .line 388
    goto :goto_3

    .line 389
    :pswitch_4
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 390
    .line 391
    check-cast p1, Lxd3;

    .line 392
    .line 393
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 394
    .line 395
    iget-object v1, p1, Lxd3;->a:Lh7;

    .line 396
    .line 397
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 398
    .line 399
    .line 400
    move-result v0

    .line 401
    if-eqz v0, :cond_23

    .line 402
    .line 403
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 404
    .line 405
    iget-object v0, p1, Lxd3;->a:Lh7;

    .line 406
    .line 407
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 408
    .line 409
    .line 410
    move-result-object p0

    .line 411
    check-cast p0, Lwd3;

    .line 412
    .line 413
    iget-object v0, p0, Lwd3;->m:Ljava/util/ArrayList;

    .line 414
    .line 415
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 416
    .line 417
    .line 418
    move-result p1

    .line 419
    if-eqz p1, :cond_23

    .line 420
    .line 421
    iget-boolean p1, p0, Lwd3;->l:Z

    .line 422
    .line 423
    if-nez p1, :cond_23

    .line 424
    .line 425
    iget-object p1, p0, Lwd3;->e:Lw6;

    .line 426
    .line 427
    invoke-interface {p1}, Lw6;->f()Z

    .line 428
    .line 429
    .line 430
    move-result p1

    .line 431
    if-nez p1, :cond_f

    .line 432
    .line 433
    invoke-virtual {p0}, Lwd3;->l()V

    .line 434
    .line 435
    .line 436
    return v4

    .line 437
    :cond_f
    invoke-virtual {p0}, Lwd3;->f()V

    .line 438
    .line 439
    .line 440
    return v4

    .line 441
    :pswitch_5
    iget-object p0, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 442
    .line 443
    invoke-static {p0}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    .line 444
    .line 445
    .line 446
    move-result-object p0

    .line 447
    throw p0

    .line 448
    :pswitch_6
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 449
    .line 450
    iget-object v1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 451
    .line 452
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 453
    .line 454
    .line 455
    move-result v0

    .line 456
    if-eqz v0, :cond_23

    .line 457
    .line 458
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 459
    .line 460
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 461
    .line 462
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 463
    .line 464
    .line 465
    move-result-object p0

    .line 466
    check-cast p0, Lwd3;

    .line 467
    .line 468
    iget-object p1, p0, Lwd3;->p:Le11;

    .line 469
    .line 470
    iget-object p1, p1, Le11;->n:Lhf3;

    .line 471
    .line 472
    invoke-static {p1}, Lmv3;->b(Landroid/os/Handler;)V

    .line 473
    .line 474
    .line 475
    iget-object p1, p0, Lwd3;->e:Lw6;

    .line 476
    .line 477
    invoke-interface {p1}, Lw6;->f()Z

    .line 478
    .line 479
    .line 480
    move-result v0

    .line 481
    if-eqz v0, :cond_11

    .line 482
    .line 483
    iget-object v0, p0, Lwd3;->i:Ljava/util/HashMap;

    .line 484
    .line 485
    invoke-virtual {v0}, Ljava/util/HashMap;->isEmpty()Z

    .line 486
    .line 487
    .line 488
    move-result v0

    .line 489
    if-eqz v0, :cond_11

    .line 490
    .line 491
    iget-object v0, p0, Lwd3;->g:Ltk2;

    .line 492
    .line 493
    iget-object v1, v0, Ltk2;->X:Ljava/lang/Object;

    .line 494
    .line 495
    check-cast v1, Ljava/util/Map;

    .line 496
    .line 497
    invoke-interface {v1}, Ljava/util/Map;->isEmpty()Z

    .line 498
    .line 499
    .line 500
    move-result v1

    .line 501
    if-eqz v1, :cond_10

    .line 502
    .line 503
    iget-object v0, v0, Ltk2;->Y:Ljava/lang/Object;

    .line 504
    .line 505
    check-cast v0, Ljava/util/Map;

    .line 506
    .line 507
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 508
    .line 509
    .line 510
    move-result v0

    .line 511
    if-eqz v0, :cond_10

    .line 512
    .line 513
    const-string p0, "Timing out service connection."

    .line 514
    .line 515
    invoke-interface {p1, p0}, Lw6;->b(Ljava/lang/String;)V

    .line 516
    .line 517
    .line 518
    return v4

    .line 519
    :cond_10
    invoke-virtual {p0}, Lwd3;->i()V

    .line 520
    .line 521
    .line 522
    :cond_11
    return v4

    .line 523
    :pswitch_7
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 524
    .line 525
    iget-object v1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 526
    .line 527
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 528
    .line 529
    .line 530
    move-result v0

    .line 531
    if-eqz v0, :cond_23

    .line 532
    .line 533
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 534
    .line 535
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 536
    .line 537
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 538
    .line 539
    .line 540
    move-result-object p0

    .line 541
    check-cast p0, Lwd3;

    .line 542
    .line 543
    iget-object p1, p0, Lwd3;->p:Le11;

    .line 544
    .line 545
    iget-object v0, p1, Le11;->n:Lhf3;

    .line 546
    .line 547
    invoke-static {v0}, Lmv3;->b(Landroid/os/Handler;)V

    .line 548
    .line 549
    .line 550
    iget-boolean v0, p0, Lwd3;->l:Z

    .line 551
    .line 552
    if-eqz v0, :cond_23

    .line 553
    .line 554
    iget-object v1, p0, Lwd3;->f:Lh7;

    .line 555
    .line 556
    iget-object v5, p0, Lwd3;->p:Le11;

    .line 557
    .line 558
    iget-object v5, v5, Le11;->n:Lhf3;

    .line 559
    .line 560
    if-eqz v0, :cond_12

    .line 561
    .line 562
    const/16 v0, 0xb

    .line 563
    .line 564
    invoke-virtual {v5, v0, v1}, Landroid/os/Handler;->removeMessages(ILjava/lang/Object;)V

    .line 565
    .line 566
    .line 567
    const/16 v0, 0x9

    .line 568
    .line 569
    invoke-virtual {v5, v0, v1}, Landroid/os/Handler;->removeMessages(ILjava/lang/Object;)V

    .line 570
    .line 571
    .line 572
    iput-boolean v2, p0, Lwd3;->l:Z

    .line 573
    .line 574
    :cond_12
    iget-object v0, p1, Le11;->f:La11;

    .line 575
    .line 576
    iget-object p1, p1, Le11;->e:Landroid/content/Context;

    .line 577
    .line 578
    sget v1, Lb11;->a:I

    .line 579
    .line 580
    invoke-virtual {v0, p1, v1}, Lb11;->b(Landroid/content/Context;I)I

    .line 581
    .line 582
    .line 583
    move-result p1

    .line 584
    const/16 v0, 0x12

    .line 585
    .line 586
    if-ne p1, v0, :cond_13

    .line 587
    .line 588
    const-string p1, "Connection timed out waiting for Google Play services update to complete."

    .line 589
    .line 590
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 591
    .line 592
    const/16 v1, 0x15

    .line 593
    .line 594
    invoke-direct {v0, v1, p1, v3, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 595
    .line 596
    .line 597
    goto :goto_4

    .line 598
    :cond_13
    const-string p1, "API failed to connect while resuming due to an unknown error."

    .line 599
    .line 600
    new-instance v0, Lcom/google/android/gms/common/api/Status;

    .line 601
    .line 602
    const/16 v1, 0x16

    .line 603
    .line 604
    invoke-direct {v0, v1, p1, v3, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 605
    .line 606
    .line 607
    :goto_4
    invoke-virtual {p0, v0}, Lwd3;->d(Lcom/google/android/gms/common/api/Status;)V

    .line 608
    .line 609
    .line 610
    iget-object p0, p0, Lwd3;->e:Lw6;

    .line 611
    .line 612
    const-string p1, "Timing out connection while resuming."

    .line 613
    .line 614
    invoke-interface {p0, p1}, Lw6;->b(Ljava/lang/String;)V

    .line 615
    .line 616
    .line 617
    return v4

    .line 618
    :pswitch_8
    iget-object p1, p0, Le11;->m:Lab;

    .line 619
    .line 620
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 621
    .line 622
    .line 623
    new-instance v0, Lua;

    .line 624
    .line 625
    invoke-direct {v0, p1}, Lua;-><init>(Lab;)V

    .line 626
    .line 627
    .line 628
    :cond_14
    :goto_5
    invoke-virtual {v0}, Lua;->hasNext()Z

    .line 629
    .line 630
    .line 631
    move-result p1

    .line 632
    if-eqz p1, :cond_15

    .line 633
    .line 634
    invoke-virtual {v0}, Lua;->next()Ljava/lang/Object;

    .line 635
    .line 636
    .line 637
    move-result-object p1

    .line 638
    check-cast p1, Lh7;

    .line 639
    .line 640
    iget-object v1, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 641
    .line 642
    invoke-virtual {v1, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 643
    .line 644
    .line 645
    move-result-object p1

    .line 646
    check-cast p1, Lwd3;

    .line 647
    .line 648
    if-eqz p1, :cond_14

    .line 649
    .line 650
    invoke-virtual {p1}, Lwd3;->p()V

    .line 651
    .line 652
    .line 653
    goto :goto_5

    .line 654
    :cond_15
    iget-object p0, p0, Le11;->m:Lab;

    .line 655
    .line 656
    invoke-virtual {p0}, Lab;->clear()V

    .line 657
    .line 658
    .line 659
    return v4

    .line 660
    :pswitch_9
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 661
    .line 662
    iget-object v1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 663
    .line 664
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 665
    .line 666
    .line 667
    move-result v0

    .line 668
    if-eqz v0, :cond_23

    .line 669
    .line 670
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 671
    .line 672
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 673
    .line 674
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object p0

    .line 678
    check-cast p0, Lwd3;

    .line 679
    .line 680
    iget-object p1, p0, Lwd3;->p:Le11;

    .line 681
    .line 682
    iget-object p1, p1, Le11;->n:Lhf3;

    .line 683
    .line 684
    invoke-static {p1}, Lmv3;->b(Landroid/os/Handler;)V

    .line 685
    .line 686
    .line 687
    iget-boolean p1, p0, Lwd3;->l:Z

    .line 688
    .line 689
    if-eqz p1, :cond_23

    .line 690
    .line 691
    invoke-virtual {p0}, Lwd3;->l()V

    .line 692
    .line 693
    .line 694
    return v4

    .line 695
    :pswitch_a
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 696
    .line 697
    check-cast p1, Lz01;

    .line 698
    .line 699
    invoke-virtual {p0, p1}, Le11;->e(Lz01;)Lwd3;

    .line 700
    .line 701
    .line 702
    return v4

    .line 703
    :pswitch_b
    iget-object p1, p0, Le11;->e:Landroid/content/Context;

    .line 704
    .line 705
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 706
    .line 707
    .line 708
    move-result-object p1

    .line 709
    instance-of p1, p1, Landroid/app/Application;

    .line 710
    .line 711
    if-eqz p1, :cond_23

    .line 712
    .line 713
    iget-object p1, p0, Le11;->e:Landroid/content/Context;

    .line 714
    .line 715
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 716
    .line 717
    .line 718
    move-result-object p1

    .line 719
    check-cast p1, Landroid/app/Application;

    .line 720
    .line 721
    sget-object v1, Lmg;->a0:Lmg;

    .line 722
    .line 723
    monitor-enter v1

    .line 724
    :try_start_0
    iget-boolean v0, v1, Lmg;->Z:Z

    .line 725
    .line 726
    if-nez v0, :cond_16

    .line 727
    .line 728
    invoke-virtual {p1, v1}, Landroid/app/Application;->registerActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 729
    .line 730
    .line 731
    invoke-virtual {p1, v1}, Landroid/app/Application;->registerComponentCallbacks(Landroid/content/ComponentCallbacks;)V

    .line 732
    .line 733
    .line 734
    iput-boolean v4, v1, Lmg;->Z:Z

    .line 735
    .line 736
    :cond_16
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 737
    new-instance p1, Lud3;

    .line 738
    .line 739
    invoke-direct {p1, p0}, Lud3;-><init>(Le11;)V

    .line 740
    .line 741
    .line 742
    monitor-enter v1

    .line 743
    :try_start_1
    iget-object v0, v1, Lmg;->Y:Ljava/util/ArrayList;

    .line 744
    .line 745
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 746
    .line 747
    .line 748
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 749
    iget-object p1, v1, Lmg;->W:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 750
    .line 751
    iget-object v0, v1, Lmg;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 752
    .line 753
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 754
    .line 755
    .line 756
    move-result v1

    .line 757
    if-nez v1, :cond_1b

    .line 758
    .line 759
    sget-object v1, Lwv3;->a:Ljava/lang/Boolean;

    .line 760
    .line 761
    if-nez v1, :cond_19

    .line 762
    .line 763
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 764
    .line 765
    const/16 v5, 0x1c

    .line 766
    .line 767
    if-lt v1, v5, :cond_17

    .line 768
    .line 769
    invoke-static {}, Ljk;->v()Z

    .line 770
    .line 771
    .line 772
    move-result v1

    .line 773
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 774
    .line 775
    .line 776
    move-result-object v1

    .line 777
    goto :goto_6

    .line 778
    :cond_17
    :try_start_2
    const-class v1, Landroid/os/Process;

    .line 779
    .line 780
    const-string v5, "isIsolated"

    .line 781
    .line 782
    invoke-virtual {v1, v5, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 783
    .line 784
    .line 785
    move-result-object v1

    .line 786
    invoke-virtual {v1, v3, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 787
    .line 788
    .line 789
    move-result-object v1

    .line 790
    new-array v2, v2, [Ljava/lang/Object;

    .line 791
    .line 792
    if-eqz v1, :cond_18

    .line 793
    .line 794
    check-cast v1, Ljava/lang/Boolean;

    .line 795
    .line 796
    goto :goto_6

    .line 797
    :cond_18
    new-instance v1, Lqh;

    .line 798
    .line 799
    invoke-static {v2}, Le04;->g([Ljava/lang/Object;)Ljava/lang/String;

    .line 800
    .line 801
    .line 802
    move-result-object v2

    .line 803
    invoke-direct {v1, v2}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 804
    .line 805
    .line 806
    throw v1
    :try_end_2
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 807
    :catch_0
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 808
    .line 809
    :goto_6
    sput-object v1, Lwv3;->a:Ljava/lang/Boolean;

    .line 810
    .line 811
    :cond_19
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 812
    .line 813
    .line 814
    move-result v1

    .line 815
    if-nez v1, :cond_1a

    .line 816
    .line 817
    new-instance v1, Landroid/app/ActivityManager$RunningAppProcessInfo;

    .line 818
    .line 819
    invoke-direct {v1}, Landroid/app/ActivityManager$RunningAppProcessInfo;-><init>()V

    .line 820
    .line 821
    .line 822
    invoke-static {v1}, Landroid/app/ActivityManager;->getMyMemoryState(Landroid/app/ActivityManager$RunningAppProcessInfo;)V

    .line 823
    .line 824
    .line 825
    invoke-virtual {v0, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 826
    .line 827
    .line 828
    move-result v0

    .line 829
    if-nez v0, :cond_1b

    .line 830
    .line 831
    iget v0, v1, Landroid/app/ActivityManager$RunningAppProcessInfo;->importance:I

    .line 832
    .line 833
    const/16 v1, 0x64

    .line 834
    .line 835
    if-le v0, v1, :cond_1b

    .line 836
    .line 837
    invoke-virtual {p1, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 838
    .line 839
    .line 840
    goto :goto_7

    .line 841
    :cond_1a
    move p1, v4

    .line 842
    goto :goto_8

    .line 843
    :cond_1b
    :goto_7
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 844
    .line 845
    .line 846
    move-result p1

    .line 847
    :goto_8
    if-nez p1, :cond_23

    .line 848
    .line 849
    const p1, 0x493e0

    .line 850
    .line 851
    .line 852
    iput p1, p0, Le11;->a:I

    .line 853
    .line 854
    goto/16 :goto_f

    .line 855
    .line 856
    :goto_9
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 857
    throw p0

    .line 858
    :catchall_0
    move-exception v0

    .line 859
    move-object p0, v0

    .line 860
    goto :goto_9

    .line 861
    :goto_a
    :try_start_4
    monitor-exit v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 862
    throw p0

    .line 863
    :catchall_1
    move-exception v0

    .line 864
    move-object p0, v0

    .line 865
    goto :goto_a

    .line 866
    :pswitch_c
    iget v0, p1, Landroid/os/Message;->arg1:I

    .line 867
    .line 868
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 869
    .line 870
    check-cast p1, Li50;

    .line 871
    .line 872
    iget-object v2, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 873
    .line 874
    invoke-virtual {v2}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 875
    .line 876
    .line 877
    move-result-object v2

    .line 878
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 879
    .line 880
    .line 881
    move-result-object v2

    .line 882
    :cond_1c
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 883
    .line 884
    .line 885
    move-result v5

    .line 886
    if-eqz v5, :cond_1d

    .line 887
    .line 888
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 889
    .line 890
    .line 891
    move-result-object v5

    .line 892
    check-cast v5, Lwd3;

    .line 893
    .line 894
    iget v6, v5, Lwd3;->j:I

    .line 895
    .line 896
    if-ne v6, v0, :cond_1c

    .line 897
    .line 898
    goto :goto_b

    .line 899
    :cond_1d
    move-object v5, v3

    .line 900
    :goto_b
    if-eqz v5, :cond_1f

    .line 901
    .line 902
    iget v0, p1, Li50;->X:I

    .line 903
    .line 904
    const/16 v2, 0xd

    .line 905
    .line 906
    if-ne v0, v2, :cond_1e

    .line 907
    .line 908
    iget-object p0, p0, Le11;->f:La11;

    .line 909
    .line 910
    new-instance v2, Lcom/google/android/gms/common/api/Status;

    .line 911
    .line 912
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 913
    .line 914
    .line 915
    sget p0, Lj11;->e:I

    .line 916
    .line 917
    invoke-static {v0}, Li50;->c(I)Ljava/lang/String;

    .line 918
    .line 919
    .line 920
    move-result-object p0

    .line 921
    iget-object p1, p1, Li50;->Z:Ljava/lang/String;

    .line 922
    .line 923
    const-string v0, "Error resolution was canceled by the user, original error message: "

    .line 924
    .line 925
    const-string v6, ": "

    .line 926
    .line 927
    invoke-static {v0, p0, v6, p1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 928
    .line 929
    .line 930
    move-result-object p0

    .line 931
    invoke-direct {v2, v1, p0, v3, v3}, Lcom/google/android/gms/common/api/Status;-><init>(ILjava/lang/String;Landroid/app/PendingIntent;Li50;)V

    .line 932
    .line 933
    .line 934
    invoke-virtual {v5, v2}, Lwd3;->d(Lcom/google/android/gms/common/api/Status;)V

    .line 935
    .line 936
    .line 937
    return v4

    .line 938
    :cond_1e
    iget-object p0, v5, Lwd3;->f:Lh7;

    .line 939
    .line 940
    invoke-static {p0, p1}, Le11;->d(Lh7;Li50;)Lcom/google/android/gms/common/api/Status;

    .line 941
    .line 942
    .line 943
    move-result-object p0

    .line 944
    invoke-virtual {v5, p0}, Lwd3;->d(Lcom/google/android/gms/common/api/Status;)V

    .line 945
    .line 946
    .line 947
    return v4

    .line 948
    :cond_1f
    const-string p0, "Could not find API instance "

    .line 949
    .line 950
    const-string p1, " while trying to fail enqueued calls."

    .line 951
    .line 952
    invoke-static {p0, v0, p1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 953
    .line 954
    .line 955
    move-result-object p0

    .line 956
    new-instance p1, Ljava/lang/Exception;

    .line 957
    .line 958
    invoke-direct {p1}, Ljava/lang/Exception;-><init>()V

    .line 959
    .line 960
    .line 961
    const-string v0, "GoogleApiManager"

    .line 962
    .line 963
    invoke-static {v0, p0, p1}, Landroid/util/Log;->wtf(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 964
    .line 965
    .line 966
    return v4

    .line 967
    :pswitch_d
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 968
    .line 969
    check-cast p1, Lfe3;

    .line 970
    .line 971
    iget-object v0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 972
    .line 973
    iget-object v1, p1, Lfe3;->c:Lz01;

    .line 974
    .line 975
    iget-object v1, v1, Lz01;->e:Lh7;

    .line 976
    .line 977
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 978
    .line 979
    .line 980
    move-result-object v0

    .line 981
    check-cast v0, Lwd3;

    .line 982
    .line 983
    if-nez v0, :cond_20

    .line 984
    .line 985
    iget-object v0, p1, Lfe3;->c:Lz01;

    .line 986
    .line 987
    invoke-virtual {p0, v0}, Le11;->e(Lz01;)Lwd3;

    .line 988
    .line 989
    .line 990
    move-result-object v0

    .line 991
    :cond_20
    iget-object v1, v0, Lwd3;->e:Lw6;

    .line 992
    .line 993
    invoke-interface {v1}, Lw6;->l()Z

    .line 994
    .line 995
    .line 996
    move-result v1

    .line 997
    if-eqz v1, :cond_21

    .line 998
    .line 999
    iget-object p0, p0, Le11;->i:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 1000
    .line 1001
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 1002
    .line 1003
    .line 1004
    move-result p0

    .line 1005
    iget v1, p1, Lfe3;->b:I

    .line 1006
    .line 1007
    if-eq p0, v1, :cond_21

    .line 1008
    .line 1009
    iget-object p0, p1, Lfe3;->a:Lxe3;

    .line 1010
    .line 1011
    sget-object p1, Le11;->p:Lcom/google/android/gms/common/api/Status;

    .line 1012
    .line 1013
    invoke-virtual {p0, p1}, Lxe3;->a(Lcom/google/android/gms/common/api/Status;)V

    .line 1014
    .line 1015
    .line 1016
    invoke-virtual {v0}, Lwd3;->p()V

    .line 1017
    .line 1018
    .line 1019
    return v4

    .line 1020
    :cond_21
    iget-object p0, p1, Lfe3;->a:Lxe3;

    .line 1021
    .line 1022
    invoke-virtual {v0, p0}, Lwd3;->m(Lxe3;)V

    .line 1023
    .line 1024
    .line 1025
    return v4

    .line 1026
    :pswitch_e
    iget-object p0, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 1027
    .line 1028
    invoke-virtual {p0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 1029
    .line 1030
    .line 1031
    move-result-object p0

    .line 1032
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 1033
    .line 1034
    .line 1035
    move-result-object p0

    .line 1036
    :goto_c
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 1037
    .line 1038
    .line 1039
    move-result p1

    .line 1040
    if-eqz p1, :cond_23

    .line 1041
    .line 1042
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1043
    .line 1044
    .line 1045
    move-result-object p1

    .line 1046
    check-cast p1, Lwd3;

    .line 1047
    .line 1048
    iget-object v0, p1, Lwd3;->p:Le11;

    .line 1049
    .line 1050
    iget-object v0, v0, Le11;->n:Lhf3;

    .line 1051
    .line 1052
    invoke-static {v0}, Lmv3;->b(Landroid/os/Handler;)V

    .line 1053
    .line 1054
    .line 1055
    iput-object v3, p1, Lwd3;->n:Li50;

    .line 1056
    .line 1057
    invoke-virtual {p1}, Lwd3;->l()V

    .line 1058
    .line 1059
    .line 1060
    goto :goto_c

    .line 1061
    :pswitch_f
    iget-object p0, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 1062
    .line 1063
    invoke-static {p0}, Lc70;->e(Ljava/lang/Object;)Ljava/lang/ClassCastException;

    .line 1064
    .line 1065
    .line 1066
    move-result-object p0

    .line 1067
    throw p0

    .line 1068
    :pswitch_10
    iget-object p1, p1, Landroid/os/Message;->obj:Ljava/lang/Object;

    .line 1069
    .line 1070
    check-cast p1, Ljava/lang/Boolean;

    .line 1071
    .line 1072
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1073
    .line 1074
    .line 1075
    move-result p1

    .line 1076
    if-eq v4, p1, :cond_22

    .line 1077
    .line 1078
    const-wide/32 v0, 0x493e0

    .line 1079
    .line 1080
    .line 1081
    goto :goto_d

    .line 1082
    :cond_22
    const-wide/16 v0, 0x2710

    .line 1083
    .line 1084
    :goto_d
    long-to-int p1, v0

    .line 1085
    iput p1, p0, Le11;->a:I

    .line 1086
    .line 1087
    iget-object p1, p0, Le11;->n:Lhf3;

    .line 1088
    .line 1089
    const/16 v0, 0xc

    .line 1090
    .line 1091
    invoke-virtual {p1, v0}, Landroid/os/Handler;->removeMessages(I)V

    .line 1092
    .line 1093
    .line 1094
    iget-object p1, p0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 1095
    .line 1096
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap;->keySet()Ljava/util/Set;

    .line 1097
    .line 1098
    .line 1099
    move-result-object p1

    .line 1100
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 1101
    .line 1102
    .line 1103
    move-result-object p1

    .line 1104
    :goto_e
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 1105
    .line 1106
    .line 1107
    move-result v1

    .line 1108
    if-eqz v1, :cond_23

    .line 1109
    .line 1110
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1111
    .line 1112
    .line 1113
    move-result-object v1

    .line 1114
    check-cast v1, Lh7;

    .line 1115
    .line 1116
    iget-object v2, p0, Le11;->n:Lhf3;

    .line 1117
    .line 1118
    invoke-virtual {v2, v0, v1}, Landroid/os/Handler;->obtainMessage(ILjava/lang/Object;)Landroid/os/Message;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v1

    .line 1122
    iget v3, p0, Le11;->a:I

    .line 1123
    .line 1124
    int-to-long v5, v3

    .line 1125
    invoke-virtual {v2, v1, v5, v6}, Landroid/os/Handler;->sendMessageDelayed(Landroid/os/Message;J)Z

    .line 1126
    .line 1127
    .line 1128
    goto :goto_e

    .line 1129
    :cond_23
    :goto_f
    return v4

    .line 1130
    nop

    .line 1131
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_d
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_d
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
