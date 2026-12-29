.class public final Lzj2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/concurrent/Executor;


# instance fields
.field public final W:Ljava/util/ArrayDeque;

.field public final X:Ljava/util/concurrent/Executor;

.field public final Y:Ln4;

.field public Z:I

.field public a0:J


# direct methods
.method public constructor <init>(Ljava/util/concurrent/Executor;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayDeque;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 10
    .line 11
    new-instance v0, Ln4;

    .line 12
    .line 13
    const/16 v1, 0x11

    .line 14
    .line 15
    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lzj2;->Y:Ln4;

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    iput v0, p0, Lzj2;->Z:I

    .line 22
    .line 23
    const-wide/16 v0, 0x0

    .line 24
    .line 25
    iput-wide v0, p0, Lzj2;->a0:J

    .line 26
    .line 27
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Lzj2;->X:Ljava/util/concurrent/Executor;

    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final execute(Ljava/lang/Runnable;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget v1, p0, Lzj2;->Z:I

    .line 8
    .line 9
    const/4 v2, 0x4

    .line 10
    if-eq v1, v2, :cond_6

    .line 11
    .line 12
    const/4 v2, 0x3

    .line 13
    if-eq v1, v2, :cond_6

    .line 14
    .line 15
    iget-wide v3, p0, Lzj2;->a0:J

    .line 16
    .line 17
    new-instance v1, Llh2;

    .line 18
    .line 19
    const/4 v5, 0x1

    .line 20
    invoke-direct {v1, p1, v5}, Llh2;-><init>(Ljava/lang/Runnable;B)V

    .line 21
    .line 22
    .line 23
    iget-object p1, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 24
    .line 25
    invoke-virtual {p1, v1}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    const/4 p1, 0x2

    .line 29
    iput p1, p0, Lzj2;->Z:I

    .line 30
    .line 31
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 32
    :try_start_1
    iget-object v0, p0, Lzj2;->X:Ljava/util/concurrent/Executor;

    .line 33
    .line 34
    iget-object v6, p0, Lzj2;->Y:Ln4;

    .line 35
    .line 36
    invoke-interface {v0, v6}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/Error; {:try_start_1 .. :try_end_1} :catch_0

    .line 37
    .line 38
    .line 39
    iget v0, p0, Lzj2;->Z:I

    .line 40
    .line 41
    if-ne v0, p1, :cond_4

    .line 42
    .line 43
    iget-object v0, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 44
    .line 45
    monitor-enter v0

    .line 46
    :try_start_2
    iget-wide v5, p0, Lzj2;->a0:J

    .line 47
    .line 48
    cmp-long v1, v5, v3

    .line 49
    .line 50
    if-nez v1, :cond_0

    .line 51
    .line 52
    iget v1, p0, Lzj2;->Z:I

    .line 53
    .line 54
    if-ne v1, p1, :cond_0

    .line 55
    .line 56
    iput v2, p0, Lzj2;->Z:I

    .line 57
    .line 58
    :cond_0
    monitor-exit v0

    .line 59
    return-void

    .line 60
    :goto_0
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 61
    throw p0

    .line 62
    :catchall_0
    move-exception p0

    .line 63
    goto :goto_0

    .line 64
    :catch_0
    move-exception v0

    .line 65
    goto :goto_1

    .line 66
    :catch_1
    move-exception v0

    .line 67
    :goto_1
    iget-object v2, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 68
    .line 69
    monitor-enter v2

    .line 70
    :try_start_3
    iget v3, p0, Lzj2;->Z:I

    .line 71
    .line 72
    if-eq v3, v5, :cond_1

    .line 73
    .line 74
    if-ne v3, p1, :cond_2

    .line 75
    .line 76
    :cond_1
    iget-object p0, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 77
    .line 78
    invoke-virtual {p0, v1}, Ljava/util/ArrayDeque;->removeLastOccurrence(Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    if-nez p0, :cond_3

    .line 83
    .line 84
    :cond_2
    const/4 v5, 0x0

    .line 85
    :cond_3
    instance-of p0, v0, Ljava/util/concurrent/RejectedExecutionException;

    .line 86
    .line 87
    if-eqz p0, :cond_5

    .line 88
    .line 89
    if-nez v5, :cond_5

    .line 90
    .line 91
    monitor-exit v2

    .line 92
    :cond_4
    return-void

    .line 93
    :cond_5
    throw v0

    .line 94
    :goto_2
    monitor-exit v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 95
    throw p0

    .line 96
    :catchall_1
    move-exception p0

    .line 97
    goto :goto_2

    .line 98
    :cond_6
    :try_start_4
    iget-object p0, p0, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 99
    .line 100
    invoke-virtual {p0, p1}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    monitor-exit v0

    .line 104
    return-void

    .line 105
    :goto_3
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 106
    throw p0

    .line 107
    :catchall_2
    move-exception p0

    .line 108
    goto :goto_3
.end method
