.class public final Ly83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ln60;

.field public final b:J

.field public final c:Lr2;

.field public final d:Ljava/lang/Object;

.field public e:I

.field public f:Lzg1;

.field public g:Z


# direct methods
.method public constructor <init>(Ln60;JLr2;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ly83;->a:Ln60;

    .line 5
    .line 6
    iput-wide p2, p0, Ly83;->b:J

    .line 7
    .line 8
    iput-object p4, p0, Ly83;->c:Lr2;

    .line 9
    .line 10
    new-instance p2, Ljava/lang/Object;

    .line 11
    .line 12
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    iput-object p2, p0, Ly83;->d:Ljava/lang/Object;

    .line 16
    .line 17
    monitor-enter p2

    .line 18
    :try_start_0
    new-instance p3, Lt2;

    .line 19
    .line 20
    const/16 p4, 0xe

    .line 21
    .line 22
    const/4 v0, 0x0

    .line 23
    invoke-direct {p3, p0, v0, p4}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p4, 0x3

    .line 27
    invoke-static {p1, v0, v0, p3, p4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    iput-object p1, p0, Ly83;->f:Lzg1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    monitor-exit p2

    .line 34
    return-void

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    monitor-exit p2

    .line 37
    throw p0
.end method


# virtual methods
.method public final a()V
    .locals 4

    .line 1
    iget-object v0, p0, Ly83;->d:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Ly83;->g:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    const/4 v1, 0x1

    .line 11
    :try_start_1
    iput-boolean v1, p0, Ly83;->g:Z

    .line 12
    .line 13
    iget-object v1, p0, Ly83;->f:Lzg1;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-interface {v1, v2}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 19
    .line 20
    .line 21
    :cond_1
    iput-object v2, p0, Ly83;->f:Lzg1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    monitor-exit v0

    .line 24
    iget-object v0, p0, Ly83;->a:Ln60;

    .line 25
    .line 26
    new-instance v1, Ldq;

    .line 27
    .line 28
    const/4 v3, 0x7

    .line 29
    invoke-direct {v1, p0, v2, v3}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 30
    .line 31
    .line 32
    const/4 p0, 0x3

    .line 33
    invoke-static {v0, v2, v2, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0
.end method
