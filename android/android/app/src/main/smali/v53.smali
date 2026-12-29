.class public interface abstract Lv53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public a()Lix1;
    .locals 1

    .line 1
    sget-object p0, Lfq1;->c:Lfq1;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    sget-object p0, Lv50;->X:Lv50;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    new-instance v0, Lv50;

    .line 9
    .line 10
    invoke-direct {v0, p0}, Lv50;-><init>(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    return-object v0
.end method

.method public abstract b(Lct2;)V
.end method

.method public c(I)V
    .locals 0

    .line 1
    return-void
.end method

.method public d()Lix1;
    .locals 0

    .line 1
    sget-object p0, Lpf;->f:Lv50;

    .line 2
    .line 3
    return-object p0
.end method

.method public e(Lzs;I)Lgm0;
    .locals 0

    .line 1
    sget-object p0, Lgm0;->f:Lgm0;

    .line 2
    .line 3
    return-object p0
.end method

.method public f()Lix1;
    .locals 1

    .line 1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 2
    .line 3
    new-instance v0, Lv50;

    .line 4
    .line 5
    invoke-direct {v0, p0}, Lv50;-><init>(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method public g()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public h()V
    .locals 0

    .line 1
    return-void
.end method

.method public i(Lct2;Ljx2;Z)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Lv53;->b(Lct2;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public j(Ldt;I)Lc53;
    .locals 0

    .line 1
    sget-object p0, Lc53;->a:Lb53;

    .line 2
    .line 3
    return-object p0
.end method
