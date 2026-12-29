.class public abstract Lby3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a()Lir2;
    .locals 2

    .line 1
    new-instance v0, Lir2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lbh1;-><init>(Lzg1;)V

    .line 5
    .line 6
    .line 7
    return-object v0
.end method

.method public static final b(Lsj2;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    invoke-interface {p0, p1}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    instance-of v1, v0, Lj00;

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    check-cast v0, Ln13;

    .line 10
    .line 11
    sget-object p0, Ln13;->a:Ln13;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    new-instance v0, Lon;

    .line 15
    .line 16
    const/4 v1, 0x3

    .line 17
    const/4 v2, 0x0

    .line 18
    invoke-direct {v0, p0, p1, v2, v1}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 19
    .line 20
    .line 21
    sget-object p0, Ltk0;->W:Ltk0;

    .line 22
    .line 23
    invoke-static {p0, v0}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lk00;

    .line 28
    .line 29
    iget-object p0, p0, Lk00;->a:Ljava/lang/Object;

    .line 30
    .line 31
    return-object p0
.end method
