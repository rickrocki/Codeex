.class public final Lnm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;
.implements Ljava/io/Flushable;


# instance fields
.field public final W:Lxf0;


# direct methods
.method public constructor <init>(Ljava/io/File;J)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lxf0;

    .line 5
    .line 6
    sget-object v1, Lcw2;->h:Lcw2;

    .line 7
    .line 8
    invoke-direct {v0, p1, p2, p3, v1}, Lxf0;-><init>(Ljava/io/File;JLcw2;)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lnm;->W:Lxf0;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lnm;->W:Lxf0;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxf0;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Lgd2;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lnm;->W:Lxf0;

    .line 5
    .line 6
    iget-object p1, p1, Lgd2;->b:Ly41;

    .line 7
    .line 8
    invoke-static {p1}, Lew3;->b(Ly41;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    monitor-enter p0

    .line 13
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Lxf0;->o()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lxf0;->d()V

    .line 20
    .line 21
    .line 22
    invoke-static {p1}, Lxf0;->F(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 26
    .line 27
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    check-cast p1, Luf0;

    .line 32
    .line 33
    if-eqz p1, :cond_1

    .line 34
    .line 35
    invoke-virtual {p0, p1}, Lxf0;->D(Luf0;)V

    .line 36
    .line 37
    .line 38
    iget-wide v0, p0, Lxf0;->a0:J

    .line 39
    .line 40
    iget-wide v2, p0, Lxf0;->W:J

    .line 41
    .line 42
    cmp-long p1, v0, v2

    .line 43
    .line 44
    if-gtz p1, :cond_0

    .line 45
    .line 46
    const/4 p1, 0x0

    .line 47
    iput-boolean p1, p0, Lxf0;->i0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    .line 49
    :cond_0
    monitor-exit p0

    .line 50
    return-void

    .line 51
    :cond_1
    monitor-exit p0

    .line 52
    return-void

    .line 53
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    throw p1

    .line 55
    :catchall_0
    move-exception p1

    .line 56
    goto :goto_0
.end method

.method public final flush()V
    .locals 0

    .line 1
    iget-object p0, p0, Lnm;->W:Lxf0;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxf0;->flush()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
