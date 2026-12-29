.class public final Lov2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lf24;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Lf24;

    invoke-direct {v0}, Lf24;-><init>()V

    iput-object v0, p0, Lov2;->a:Lf24;

    return-void
.end method

.method public constructor <init>(Lnh3;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lf24;

    .line 5
    .line 6
    invoke-direct {v0}, Lf24;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lov2;->a:Lf24;

    .line 10
    .line 11
    new-instance v0, Lby2;

    .line 12
    .line 13
    invoke-direct {v0, p0}, Lby2;-><init>(Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    new-instance p0, Ls53;

    .line 17
    .line 18
    const/4 v1, 0x4

    .line 19
    invoke-direct {p0, v0, v1}, Ls53;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p1, Lnh3;->a:Lf24;

    .line 23
    .line 24
    sget-object v0, Lpv2;->a:Llg1;

    .line 25
    .line 26
    invoke-virtual {p1, v0, p0}, Lf24;->c(Ljava/util/concurrent/Executor;Lkz1;)Lf24;

    .line 27
    .line 28
    .line 29
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Exception;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lov2;->a:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lf24;->i(Ljava/lang/Exception;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lov2;->a:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lf24;->j(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c(Ljava/lang/Exception;)Z
    .locals 2

    .line 1
    iget-object p0, p0, Lov2;->a:Lf24;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const-string v0, "Exception must not be null"

    .line 7
    .line 8
    invoke-static {p1, v0}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lf24;->a:Ljava/lang/Object;

    .line 12
    .line 13
    monitor-enter v0

    .line 14
    :try_start_0
    iget-boolean v1, p0, Lf24;->c:Z

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    monitor-exit v0

    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 v1, 0x1

    .line 22
    iput-boolean v1, p0, Lf24;->c:Z

    .line 23
    .line 24
    iput-object p1, p0, Lf24;->f:Ljava/lang/Exception;

    .line 25
    .line 26
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    iget-object p1, p0, Lf24;->b:Lw5;

    .line 28
    .line 29
    invoke-virtual {p1, p0}, Lw5;->n(Ljv2;)V

    .line 30
    .line 31
    .line 32
    return v1

    .line 33
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    throw p0

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    goto :goto_0
.end method
