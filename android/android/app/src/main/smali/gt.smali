.class public interface abstract Lgt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfq;
.implements Lj23;


# virtual methods
.method public a()Lzs;
    .locals 0

    .line 1
    invoke-interface {p0}, Lgt;->s()Ldt;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public b()Lpr;
    .locals 0

    .line 1
    invoke-interface {p0}, Lgt;->i()Lpr;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public abstract c()Lom1;
.end method

.method public e()Z
    .locals 0

    .line 1
    invoke-interface {p0}, Lgt;->a()Lzs;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lzs;->W()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public f(Lhr;)V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract h()Lix1;
.end method

.method public abstract i()Lpr;
.end method

.method public j()Lfr;
    .locals 0

    .line 1
    sget-object p0, Lir;->a:Lhr;

    .line 2
    .line 3
    return-object p0
.end method

.method public l(Z)V
    .locals 0

    .line 1
    return-void
.end method

.method public m()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public abstract n(Ljava/util/ArrayList;)V
.end method

.method public abstract o(Ljava/util/ArrayList;)V
.end method

.method public p()V
    .locals 0

    .line 1
    return-void
.end method

.method public q()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public r(Z)V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract s()Ldt;
.end method
