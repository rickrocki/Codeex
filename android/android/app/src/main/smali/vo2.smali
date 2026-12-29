.class public abstract Lvo2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final W:Ljava/util/concurrent/atomic/AtomicInteger;

.field public final X:Ly50;

.field public final Y:Lxf1;

.field public final Z:Li62;

.field public final a0:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ly50;Lxf1;Li62;Ljava/lang/String;)V
    .locals 2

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
    new-instance v0, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lvo2;->W:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 23
    .line 24
    iput-object p1, p0, Lvo2;->X:Ly50;

    .line 25
    .line 26
    iput-object p2, p0, Lvo2;->Y:Lxf1;

    .line 27
    .line 28
    iput-object p3, p0, Lvo2;->Z:Li62;

    .line 29
    .line 30
    iput-object p4, p0, Lvo2;->a0:Ljava/lang/String;

    .line 31
    .line 32
    invoke-virtual {p2, p3, p4}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x2

    .line 3
    iget-object v2, p0, Lvo2;->W:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 4
    .line 5
    invoke-virtual {v2, v0, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->compareAndSet(II)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lvo2;->e()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Ldl0;

    .line 2
    .line 3
    invoke-static {p1}, Ldl0;->e(Ldl0;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public c(Ljava/lang/Object;)Ljava/util/Map;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public abstract d()Ljava/lang/Object;
.end method

.method public e()V
    .locals 3

    .line 1
    iget-object v0, p0, Lvo2;->Y:Lxf1;

    .line 2
    .line 3
    iget-object v1, p0, Lvo2;->Z:Li62;

    .line 4
    .line 5
    iget-object v2, p0, Lvo2;->a0:Ljava/lang/String;

    .line 6
    .line 7
    invoke-virtual {v0, v1, v2}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1, v2}, Lxf1;->k(Li62;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lvo2;->X:Ly50;

    .line 14
    .line 15
    check-cast p0, Ldh;

    .line 16
    .line 17
    invoke-virtual {p0}, Ldh;->a()V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public f(Ljava/lang/Exception;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lvo2;->Y:Lxf1;

    .line 2
    .line 3
    iget-object v1, p0, Lvo2;->Z:Li62;

    .line 4
    .line 5
    iget-object v2, p0, Lvo2;->a0:Ljava/lang/String;

    .line 6
    .line 7
    invoke-virtual {v0, v1, v2}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-virtual {v0, v1, v2, p1, v3}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lvo2;->X:Ly50;

    .line 15
    .line 16
    check-cast p0, Ldh;

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public g(Ljava/lang/Object;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lvo2;->Y:Lxf1;

    .line 2
    .line 3
    iget-object v1, p0, Lvo2;->Z:Li62;

    .line 4
    .line 5
    iget-object v2, p0, Lvo2;->a0:Ljava/lang/String;

    .line 6
    .line 7
    invoke-virtual {v0, v1, v2}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    if-eqz v3, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lvo2;->c(Ljava/lang/Object;)Ljava/util/Map;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 v3, 0x0

    .line 19
    :goto_0
    invoke-virtual {v0, v1, v2, v3}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 20
    .line 21
    .line 22
    const/4 v0, 0x1

    .line 23
    iget-object p0, p0, Lvo2;->X:Ly50;

    .line 24
    .line 25
    check-cast p0, Ldh;

    .line 26
    .line 27
    invoke-virtual {p0, v0, p1}, Ldh;->e(ILjava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public final run()V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    iget-object v2, p0, Lvo2;->W:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 4
    .line 5
    invoke-virtual {v2, v0, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->compareAndSet(II)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    :try_start_0
    invoke-virtual {p0}, Lvo2;->d()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    const/4 v1, 0x3

    .line 17
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->set(I)V

    .line 18
    .line 19
    .line 20
    :try_start_1
    invoke-virtual {p0, v0}, Lvo2;->g(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v0}, Lvo2;->b(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception v1

    .line 28
    invoke-virtual {p0, v0}, Lvo2;->b(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    throw v1

    .line 32
    :catch_0
    move-exception v0

    .line 33
    const/4 v1, 0x4

    .line 34
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->set(I)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, v0}, Lvo2;->f(Ljava/lang/Exception;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method
