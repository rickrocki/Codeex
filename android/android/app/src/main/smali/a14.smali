.class public abstract La14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Lit0;I)Lit0;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, -0x1

    .line 3
    if-gez p1, :cond_0

    .line 4
    .line 5
    const/4 v2, -0x2

    .line 6
    if-eq p1, v2, :cond_0

    .line 7
    .line 8
    if-eq p1, v1, :cond_0

    .line 9
    .line 10
    const-string p0, "Buffer size should be non-negative, BUFFERED, or CONFLATED, but was "

    .line 11
    .line 12
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-object v0

    .line 20
    :cond_0
    if-ne p1, v1, :cond_1

    .line 21
    .line 22
    const/4 p1, 0x0

    .line 23
    sget-object v1, Lyk;->X:Lyk;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    sget-object v1, Lyk;->W:Lyk;

    .line 27
    .line 28
    :goto_0
    instance-of v2, p0, Lsz0;

    .line 29
    .line 30
    if-eqz v2, :cond_2

    .line 31
    .line 32
    check-cast p0, Lsz0;

    .line 33
    .line 34
    const/4 v2, 0x1

    .line 35
    invoke-static {p0, v0, p1, v1, v2}, Li14;->a(Lsz0;Lu21;ILyk;I)Lit0;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0

    .line 40
    :cond_2
    new-instance v0, Ld00;

    .line 41
    .line 42
    sget-object v2, Ltk0;->W:Ltk0;

    .line 43
    .line 44
    invoke-direct {v0, p1, v1, v2, p0}, Lc00;-><init>(ILyk;Lg70;Lit0;)V

    .line 45
    .line 46
    .line 47
    return-object v0
.end method
