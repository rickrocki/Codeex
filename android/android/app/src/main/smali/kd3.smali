.class public final Lkd3;
.super Lza;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final bridge synthetic b(Ljava/lang/Object;)V
    .locals 0

    const/4 p0, 0x0

    throw p0
.end method

.method public final d(Lcd1;)V
    .locals 3

    .line 1
    invoke-interface {p1}, Lcd1;->a0()Lnc1;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    instance-of v1, v0, Lzq;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    check-cast v0, Lzq;

    .line 10
    .line 11
    iget-object v0, v0, Lzq;->a:Lyq;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    :goto_0
    if-eqz v0, :cond_2

    .line 16
    .line 17
    invoke-interface {v0}, Lyq;->n()Luq;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    sget-object v2, Luq;->b0:Luq;

    .line 22
    .line 23
    if-eq v1, v2, :cond_1

    .line 24
    .line 25
    invoke-interface {v0}, Lyq;->n()Luq;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    sget-object v2, Luq;->Z:Luq;

    .line 30
    .line 31
    if-ne v1, v2, :cond_2

    .line 32
    .line 33
    :cond_1
    invoke-interface {v0}, Lyq;->j()Ltq;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    sget-object v2, Ltq;->a0:Ltq;

    .line 38
    .line 39
    if-ne v1, v2, :cond_2

    .line 40
    .line 41
    invoke-interface {v0}, Lyq;->i()Lvq;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    sget-object v1, Lvq;->Z:Lvq;

    .line 46
    .line 47
    if-eq v0, v1, :cond_3

    .line 48
    .line 49
    :cond_2
    iget-object p0, p0, Lza;->Z:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p0, Lyt2;

    .line 52
    .line 53
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-interface {p1}, Lqd1;->close()V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :cond_3
    invoke-super {p0, p1}, Lza;->b(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method
