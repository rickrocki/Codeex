.class public abstract Lgh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Loa0;


# virtual methods
.method public onCancellation(Lp90;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    return-void
.end method

.method public onFailure(Lp90;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    :try_start_0
    invoke-virtual {p0, p1}, Lgh;->onFailureImpl(Lp90;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Lp90;->close()Z

    .line 5
    .line 6
    .line 7
    return-void

    .line 8
    :catchall_0
    move-exception p0

    .line 9
    invoke-interface {p1}, Lp90;->close()Z

    .line 10
    .line 11
    .line 12
    throw p0
.end method

.method public abstract onFailureImpl(Lp90;)V
.end method

.method public onNewResult(Lp90;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    check-cast p1, Lo;

    .line 2
    .line 3
    invoke-virtual {p1}, Lo;->f()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    :try_start_0
    invoke-virtual {p0, p1}, Lgh;->onNewResultImpl(Lp90;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-interface {p1}, Lp90;->close()Z

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-interface {p1}, Lp90;->close()Z

    .line 20
    .line 21
    .line 22
    :cond_1
    throw p0
.end method

.method public abstract onNewResultImpl(Lp90;)V
.end method

.method public onProgressUpdate(Lp90;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    return-void
.end method
