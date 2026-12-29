.class public interface abstract Lp53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public a(II)Z
    .locals 1

    .line 1
    invoke-interface {p0, p1, p2}, Lp53;->m(II)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    invoke-interface {p0}, Lp53;->f()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-interface {p0, p2, p1}, Lp53;->m(II)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_1

    .line 18
    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_1
    const/4 p0, 0x1

    .line 22
    return p0
.end method

.method public abstract c()I
.end method

.method public abstract d()Landroid/util/Range;
.end method

.method public abstract f()Z
.end method

.method public abstract i(I)Landroid/util/Range;
.end method

.method public abstract j(I)Landroid/util/Range;
.end method

.method public abstract k()I
.end method

.method public abstract l()Landroid/util/Range;
.end method

.method public abstract m(II)Z
.end method

.method public abstract n()Landroid/util/Range;
.end method
