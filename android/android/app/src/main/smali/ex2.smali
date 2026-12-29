.class public final Lex2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Lae2;

.field public b:J

.field public final c:Ljava/util/concurrent/ConcurrentLinkedQueue;

.field public final d:Ljava/util/concurrent/ExecutorService;


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Lae2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lex2;->d:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Lex2;->a:Lae2;

    .line 7
    .line 8
    new-instance p1, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 9
    .line 10
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentLinkedQueue;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lex2;->c:Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 14
    .line 15
    const-wide/16 p1, 0x0

    .line 16
    .line 17
    iput-wide p1, p0, Lex2;->b:J

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 4

    .line 1
    move-object v0, p2

    .line 2
    check-cast v0, Lth;

    .line 3
    .line 4
    iget-object v0, v0, Lth;->c:Lxf1;

    .line 5
    .line 6
    const-string v1, "ThrottlingProducer"

    .line 7
    .line 8
    invoke-virtual {v0, p2, v1}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    monitor-enter p0

    .line 12
    :try_start_0
    iget-wide v0, p0, Lex2;->b:J

    .line 13
    .line 14
    const-wide/16 v2, 0x5

    .line 15
    .line 16
    cmp-long v2, v0, v2

    .line 17
    .line 18
    if-ltz v2, :cond_0

    .line 19
    .line 20
    iget-object v0, p0, Lex2;->c:Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 21
    .line 22
    invoke-static {p1, p2}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentLinkedQueue;->add(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    const/4 v0, 0x1

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    const-wide/16 v2, 0x1

    .line 32
    .line 33
    add-long/2addr v0, v2

    .line 34
    iput-wide v0, p0, Lex2;->b:J

    .line 35
    .line 36
    const/4 v0, 0x0

    .line 37
    :goto_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    if-nez v0, :cond_1

    .line 39
    .line 40
    move-object v0, p2

    .line 41
    check-cast v0, Lth;

    .line 42
    .line 43
    iget-object v0, v0, Lth;->c:Lxf1;

    .line 44
    .line 45
    const-string v1, "ThrottlingProducer"

    .line 46
    .line 47
    const/4 v2, 0x0

    .line 48
    invoke-virtual {v0, p2, v1, v2}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lex2;->a:Lae2;

    .line 52
    .line 53
    new-instance v1, Ldx2;

    .line 54
    .line 55
    invoke-direct {v1, p0, p1}, Ldx2;-><init>(Lex2;Ly50;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, v1, p2}, Lae2;->a(Ly50;Li62;)V

    .line 59
    .line 60
    .line 61
    :cond_1
    return-void

    .line 62
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 63
    throw p1

    .line 64
    :catchall_0
    move-exception p1

    .line 65
    goto :goto_1
.end method
