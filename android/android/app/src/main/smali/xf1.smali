.class public final Lxf1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrd2;
.implements Ll62;


# instance fields
.field public final a:Lsv0;

.field public final b:Lrv0;

.field public final c:Lsv0;

.field public final d:Lrv0;


# direct methods
.method public constructor <init>(Lsv0;Lrv0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    iput-object p2, p0, Lxf1;->b:Lrv0;

    .line 7
    .line 8
    iput-object p1, p0, Lxf1;->c:Lsv0;

    .line 9
    .line 10
    iput-object p2, p0, Lxf1;->d:Lrv0;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a(Li62;Ljava/lang/String;Ljava/util/Map;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1, p2, p3}, Lsv0;->onProducerFinishWithSuccess(Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 17
    .line 18
    invoke-virtual {p0, p1, p2, p3}, Lrv0;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final b(Li62;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    const-string v2, "NetworkFetchProducer"

    .line 14
    .line 15
    const-string v3, "intermediate_result"

    .line 16
    .line 17
    invoke-virtual {v0, v1, v2, v3}, Lsv0;->onProducerEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Lrv0;->b(Li62;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final c(Li62;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lxf1;->c:Lsv0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v1, p1

    .line 6
    check-cast v1, Lth;

    .line 7
    .line 8
    iget-object v2, v1, Lth;->a:Lld1;

    .line 9
    .line 10
    iget-object v3, v1, Lth;->d:Ljava/lang/Object;

    .line 11
    .line 12
    iget-object v4, v1, Lth;->b:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {v1}, Lth;->g()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    invoke-virtual {v0, v2, v3, v4, v1}, Lsv0;->onRequestStart(Lld1;Ljava/lang/Object;Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-object p0, p0, Lxf1;->d:Lrv0;

    .line 22
    .line 23
    invoke-virtual {p0, p1}, Lrv0;->c(Li62;)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public final d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1, p2, p3, p4}, Lsv0;->onProducerFinishWithFailure(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 17
    .line 18
    invoke-virtual {p0, p1, p2, p3, p4}, Lrv0;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final e(Li62;Ljava/lang/String;Z)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1, p2, p3}, Lsv0;->onUltimateProducerReached(Ljava/lang/String;Ljava/lang/String;Z)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 17
    .line 18
    invoke-virtual {p0, p1, p2, p3}, Lrv0;->e(Li62;Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final f(Li62;Ljava/lang/Throwable;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->c:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v2, v1, Lth;->a:Lld1;

    .line 12
    .line 13
    iget-object v3, v1, Lth;->b:Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {v1}, Lth;->g()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    invoke-virtual {v0, v2, v3, p2, v1}, Lsv0;->onRequestFailure(Lld1;Ljava/lang/String;Ljava/lang/Throwable;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Lxf1;->d:Lrv0;

    .line 23
    .line 24
    invoke-virtual {p0, p1, p2}, Lrv0;->f(Li62;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final g(Li62;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->c:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v2, v1, Lth;->a:Lld1;

    .line 12
    .line 13
    iget-object v3, v1, Lth;->b:Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {v1}, Lth;->g()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    invoke-virtual {v0, v2, v3, v1}, Lsv0;->onRequestSuccess(Lld1;Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object p0, p0, Lxf1;->d:Lrv0;

    .line 23
    .line 24
    invoke-virtual {p0, p1}, Lrv0;->g(Li62;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final h(Li62;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->c:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lsv0;->onRequestCancellation(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lxf1;->d:Lrv0;

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Lrv0;->h(Li62;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final i(Li62;Ljava/lang/String;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lsv0;->requiresExtraMap(Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 v0, 0x0

    .line 23
    :goto_0
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 24
    .line 25
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-nez v1, :cond_1

    .line 30
    .line 31
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 32
    .line 33
    invoke-virtual {p0, p1, p2}, Lrv0;->i(Li62;Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    :cond_1
    if-eqz v0, :cond_2

    .line 42
    .line 43
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    return p0

    .line 48
    :cond_2
    const/4 p0, 0x0

    .line 49
    return p0
.end method

.method public final j(Li62;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {v0, v1, p2}, Lsv0;->onProducerStart(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 17
    .line 18
    invoke-virtual {p0, p1, p2}, Lrv0;->j(Li62;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final k(Li62;Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lxf1;->a:Lsv0;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v1, p1

    .line 9
    check-cast v1, Lth;

    .line 10
    .line 11
    iget-object v1, v1, Lth;->b:Ljava/lang/String;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-virtual {v0, v1, p2, v2}, Lsv0;->onProducerFinishWithCancellation(Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    iget-object p0, p0, Lxf1;->b:Lrv0;

    .line 18
    .line 19
    invoke-virtual {p0, p1, p2}, Lrv0;->k(Li62;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method
