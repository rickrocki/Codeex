.class public final synthetic Lnl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/concurrent/Callable;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;

.field public final synthetic c:Ljava/lang/Object;

.field public final synthetic d:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lnl;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lnl;->b:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lnl;->c:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Lnl;->d:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final call()Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lnl;->a:B

    .line 2
    .line 3
    iget-object v1, p0, Lnl;->d:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lnl;->c:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Lnl;->b:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 13
    .line 14
    check-cast v2, Ljava/lang/String;

    .line 15
    .line 16
    check-cast v1, Ljava/lang/Exception;

    .line 17
    .line 18
    invoke-static {p0, v2, v1}, Lcom/facebook/react/runtime/ReactHostImpl;->f(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Ljava/lang/Exception;)Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    check-cast p0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 24
    .line 25
    check-cast v2, Lrl;

    .line 26
    .line 27
    check-cast v1, Ltm2;

    .line 28
    .line 29
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    if-nez p0, :cond_4

    .line 34
    .line 35
    iget-object p0, v2, Lrl;->g:Leo2;

    .line 36
    .line 37
    iget-object v0, v2, Lrl;->f:Lgw1;

    .line 38
    .line 39
    invoke-virtual {p0, v1}, Leo2;->m(Ltm2;)Ldl0;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    iget-object v3, v1, Ltm2;->a:Ljava/lang/String;

    .line 44
    .line 45
    const-class v4, Lrl;

    .line 46
    .line 47
    if-eqz p0, :cond_0

    .line 48
    .line 49
    const-string v1, "Found image for %s in staging area"

    .line 50
    .line 51
    invoke-static {v1, v3, v4}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_0
    const-string p0, "Did not find image for %s in staging area"

    .line 59
    .line 60
    invoke-static {p0, v3, v4}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    :try_start_0
    invoke-virtual {v2, v1}, Lrl;->c(Ltm2;)Lnu0;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    if-eqz p0, :cond_2

    .line 71
    .line 72
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast p0, Lpq1;

    .line 75
    .line 76
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 81
    .line 82
    .line 83
    :try_start_1
    new-instance v0, Ldl0;

    .line 84
    .line 85
    invoke-direct {v0, p0}, Ldl0;-><init>(Lx10;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 86
    .line 87
    .line 88
    :try_start_2
    invoke-virtual {p0}, Lx10;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 89
    .line 90
    .line 91
    move-object p0, v0

    .line 92
    :goto_0
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_3

    .line 97
    .line 98
    sget-object v0, Lgq0;->a:Lgw1;

    .line 99
    .line 100
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    const/4 v0, 0x2

    .line 104
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 105
    .line 106
    .line 107
    move-result v1

    .line 108
    if-eqz v1, :cond_1

    .line 109
    .line 110
    invoke-virtual {v4}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v1

    .line 114
    const-string v2, "Host thread was interrupted, decreasing reference count"

    .line 115
    .line 116
    invoke-static {v1, v0, v2}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 117
    .line 118
    .line 119
    :cond_1
    invoke-virtual {p0}, Ldl0;->close()V

    .line 120
    .line 121
    .line 122
    new-instance p0, Ljava/lang/InterruptedException;

    .line 123
    .line 124
    invoke-direct {p0}, Ljava/lang/InterruptedException;-><init>()V

    .line 125
    .line 126
    .line 127
    throw p0

    .line 128
    :catchall_0
    move-exception v0

    .line 129
    :try_start_3
    invoke-virtual {p0}, Lx10;->close()V

    .line 130
    .line 131
    .line 132
    throw v0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 133
    :catchall_1
    move-exception p0

    .line 134
    throw p0

    .line 135
    :catch_0
    :cond_2
    const/4 p0, 0x0

    .line 136
    :cond_3
    return-object p0

    .line 137
    :cond_4
    new-instance p0, Ljava/util/concurrent/CancellationException;

    .line 138
    .line 139
    invoke-direct {p0}, Ljava/util/concurrent/CancellationException;-><init>()V

    .line 140
    .line 141
    .line 142
    throw p0

    .line 143
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
