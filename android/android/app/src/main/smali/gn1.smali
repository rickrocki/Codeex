.class public abstract Lgn1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Ltl0;


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Ltl0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgn1;->a:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Lgn1;->b:Ltl0;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 10

    .line 1
    move-object v0, p2

    .line 2
    check-cast v0, Lth;

    .line 3
    .line 4
    iget-object v4, v0, Lth;->c:Lxf1;

    .line 5
    .line 6
    move-object v0, p2

    .line 7
    check-cast v0, Lth;

    .line 8
    .line 9
    iget-object v7, v0, Lth;->a:Lld1;

    .line 10
    .line 11
    const-string v1, "local"

    .line 12
    .line 13
    const-string v2, "fetch"

    .line 14
    .line 15
    invoke-virtual {v0, v1, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    new-instance v1, Lfn1;

    .line 19
    .line 20
    invoke-virtual {p0}, Lgn1;->e()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    move-object v8, v4

    .line 25
    move-object v9, p2

    .line 26
    move-object v2, p0

    .line 27
    move-object v3, p1

    .line 28
    move-object v5, p2

    .line 29
    invoke-direct/range {v1 .. v9}, Lfn1;-><init>(Lgn1;Ly50;Lxf1;Li62;Ljava/lang/String;Lld1;Lxf1;Li62;)V

    .line 30
    .line 31
    .line 32
    new-instance p0, Lbb0;

    .line 33
    .line 34
    const/4 p1, 0x3

    .line 35
    invoke-direct {p0, v1, p1}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p0}, Lth;->a(Luh;)V

    .line 39
    .line 40
    .line 41
    iget-object p0, v2, Lgn1;->a:Ljava/util/concurrent/ExecutorService;

    .line 42
    .line 43
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public final c(Ljava/io/InputStream;I)Ldl0;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    iget-object p0, p0, Lgn1;->b:Ltl0;

    .line 3
    .line 4
    if-gtz p2, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p2, Lqq1;

    .line 13
    .line 14
    iget-object v1, p0, Ltl0;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v1, Lnq1;

    .line 17
    .line 18
    iget-object v2, v1, Lnq1;->f0:[I

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    aget v2, v2, v3

    .line 22
    .line 23
    invoke-direct {p2, v1, v2}, Lqq1;-><init>(Lnq1;I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 24
    .line 25
    .line 26
    :try_start_1
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Lp32;

    .line 29
    .line 30
    invoke-virtual {p0, p1, p2}, Lp32;->a(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p2}, Lqq1;->e()Lpq1;

    .line 34
    .line 35
    .line 36
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    :try_start_2
    invoke-virtual {p2}, Lqq1;->close()V

    .line 38
    .line 39
    .line 40
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    goto :goto_0

    .line 45
    :catchall_0
    move-exception p0

    .line 46
    invoke-virtual {p2}, Lqq1;->close()V

    .line 47
    .line 48
    .line 49
    throw p0

    .line 50
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    new-instance v1, Lqq1;

    .line 57
    .line 58
    iget-object v2, p0, Ltl0;->X:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast v2, Lnq1;

    .line 61
    .line 62
    invoke-direct {v1, v2, p2}, Lqq1;-><init>(Lnq1;I)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 63
    .line 64
    .line 65
    :try_start_3
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast p0, Lp32;

    .line 68
    .line 69
    invoke-virtual {p0, p1, v1}, Lp32;->a(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v1}, Lqq1;->e()Lpq1;

    .line 73
    .line 74
    .line 75
    move-result-object p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 76
    :try_start_4
    invoke-virtual {v1}, Lqq1;->close()V

    .line 77
    .line 78
    .line 79
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    :goto_0
    move-object v0, p0

    .line 84
    new-instance p0, Ldl0;

    .line 85
    .line 86
    invoke-direct {p0, v0}, Ldl0;-><init>(Lx10;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 87
    .line 88
    .line 89
    invoke-static {p1}, Ly10;->a(Ljava/io/InputStream;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v0}, Lx10;->close()V

    .line 93
    .line 94
    .line 95
    return-object p0

    .line 96
    :catchall_1
    move-exception p0

    .line 97
    :try_start_5
    invoke-virtual {v1}, Lqq1;->close()V

    .line 98
    .line 99
    .line 100
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 101
    :catchall_2
    move-exception p0

    .line 102
    invoke-static {p1}, Ly10;->a(Ljava/io/InputStream;)V

    .line 103
    .line 104
    .line 105
    invoke-static {v0}, Lx10;->j(Lx10;)V

    .line 106
    .line 107
    .line 108
    throw p0
.end method

.method public abstract d(Lld1;)Ldl0;
.end method

.method public e()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "LocalContentUriThumbnailFetchProducer"

    .line 2
    .line 3
    return-object p0
.end method
