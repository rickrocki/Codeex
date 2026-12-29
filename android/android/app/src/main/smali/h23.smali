.class public final synthetic Lh23;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final W:Ljy2;

.field public final X:Lzf;

.field public final Y:I

.field public final Z:Ljava/lang/Runnable;


# direct methods
.method public constructor <init>(Ljy2;Lzf;ILjava/lang/Runnable;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh23;->W:Ljy2;

    .line 5
    .line 6
    iput-object p2, p0, Lh23;->X:Lzf;

    .line 7
    .line 8
    iput p3, p0, Lh23;->Y:I

    .line 9
    .line 10
    iput-object p4, p0, Lh23;->Z:Ljava/lang/Runnable;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-object v0, p0, Lh23;->W:Ljy2;

    .line 2
    .line 3
    iget-object v1, v0, Ljy2;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lah2;

    .line 6
    .line 7
    iget-object v2, p0, Lh23;->X:Lzf;

    .line 8
    .line 9
    iget v3, p0, Lh23;->Y:I

    .line 10
    .line 11
    iget-object p0, p0, Lh23;->Z:Ljava/lang/Runnable;

    .line 12
    .line 13
    :try_start_0
    iget-object v4, v0, Ljy2;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v4, Lah2;

    .line 16
    .line 17
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    new-instance v5, Lby2;

    .line 21
    .line 22
    invoke-direct {v5, v4}, Lby2;-><init>(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v1, v5}, Lah2;->j(Lwt2;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    iget-object v4, v0, Ljy2;->W:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v4, Landroid/content/Context;

    .line 31
    .line 32
    const-string v5, "connectivity"

    .line 33
    .line 34
    invoke-virtual {v4, v5}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v4

    .line 38
    check-cast v4, Landroid/net/ConnectivityManager;

    .line 39
    .line 40
    invoke-virtual {v4}, Landroid/net/ConnectivityManager;->getActiveNetworkInfo()Landroid/net/NetworkInfo;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    if-eqz v4, :cond_0

    .line 45
    .line 46
    invoke-virtual {v4}, Landroid/net/NetworkInfo;->isConnected()Z

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-eqz v4, :cond_0

    .line 51
    .line 52
    invoke-virtual {v0, v2, v3}, Ljy2;->h(Lzf;I)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_0
    new-instance v4, Lcc;

    .line 57
    .line 58
    invoke-direct {v4, v0, v2, v3}, Lcc;-><init>(Ljy2;Lzf;I)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v1, v4}, Lah2;->j(Lwt2;)Ljava/lang/Object;
    :try_end_0
    .catch Lvt2; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :catch_0
    :try_start_1
    iget-object v0, v0, Ljy2;->Z:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast v0, Lag3;

    .line 68
    .line 69
    add-int/lit8 v3, v3, 0x1

    .line 70
    .line 71
    const/4 v1, 0x0

    .line 72
    invoke-virtual {v0, v2, v3, v1}, Lag3;->R(Lzf;IZ)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 73
    .line 74
    .line 75
    :goto_0
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :catchall_0
    move-exception v0

    .line 80
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 81
    .line 82
    .line 83
    throw v0
.end method
