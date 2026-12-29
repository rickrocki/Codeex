.class public abstract Lhz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(JLht2;)Ljava/lang/Object;
    .locals 3

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v0, p0, v0

    .line 4
    .line 5
    if-lez v0, :cond_1

    .line 6
    .line 7
    new-instance v0, Lzw;

    .line 8
    .line 9
    invoke-static {p2}, Lvh3;->b(Lq60;)Lq60;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    const/4 v1, 0x1

    .line 14
    invoke-direct {v0, v1, p2}, Lzw;-><init>(ILq60;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Lzw;->t()V

    .line 18
    .line 19
    .line 20
    const-wide v1, 0x7fffffffffffffffL

    .line 21
    .line 22
    .line 23
    .line 24
    .line 25
    cmp-long p2, p0, v1

    .line 26
    .line 27
    if-gez p2, :cond_0

    .line 28
    .line 29
    iget-object p2, v0, Lzw;->a0:Lg70;

    .line 30
    .line 31
    invoke-static {p2}, Lhz3;->c(Lg70;)Lpd0;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-interface {p2, p0, p1, v0}, Lpd0;->z(JLzw;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    invoke-virtual {v0}, Lzw;->r()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    sget-object p1, Lq70;->W:Lq70;

    .line 43
    .line 44
    if-ne p0, p1, :cond_1

    .line 45
    .line 46
    return-object p0

    .line 47
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 48
    .line 49
    return-object p0
.end method

.method public static final b(JLht2;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lhz3;->e(J)J

    .line 2
    .line 3
    .line 4
    move-result-wide p0

    .line 5
    invoke-static {p0, p1, p2}, Lhz3;->a(JLht2;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    sget-object p1, Lq70;->W:Lq70;

    .line 10
    .line 11
    if-ne p0, p1, :cond_0

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 15
    .line 16
    return-object p0
.end method

.method public static final c(Lg70;)Lpd0;
    .locals 1

    .line 1
    sget-object v0, Lhw1;->Z:Lhw1;

    .line 2
    .line 3
    invoke-interface {p0, v0}, Lg70;->J(Lf70;)Le70;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Lpd0;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Lpd0;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    :goto_0
    if-nez p0, :cond_1

    .line 16
    .line 17
    sget-object p0, Ltb0;->a:Lpd0;

    .line 18
    .line 19
    :cond_1
    return-object p0
.end method

.method public static d(B)Z
    .locals 1

    .line 1
    const/16 v0, -0x41

    .line 2
    .line 3
    if-le p0, v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public static final e(J)J
    .locals 4

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const-wide/16 v0, 0x0

    .line 4
    .line 5
    cmp-long v2, p0, v0

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    if-lez v2, :cond_0

    .line 9
    .line 10
    move v2, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 v2, 0x0

    .line 13
    :goto_0
    if-ne v2, v3, :cond_2

    .line 14
    .line 15
    const-wide/32 v0, 0xf423f

    .line 16
    .line 17
    .line 18
    sget-object v2, Lwi0;->X:Lwi0;

    .line 19
    .line 20
    invoke-static {v0, v1, v2}, Lrz3;->g(JLwi0;)J

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    invoke-static {p0, p1, v0, v1}, Lti0;->e(JJ)J

    .line 25
    .line 26
    .line 27
    move-result-wide p0

    .line 28
    long-to-int v0, p0

    .line 29
    and-int/2addr v0, v3

    .line 30
    if-ne v0, v3, :cond_1

    .line 31
    .line 32
    invoke-static {p0, p1}, Lti0;->d(J)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-nez v0, :cond_1

    .line 37
    .line 38
    shr-long/2addr p0, v3

    .line 39
    return-wide p0

    .line 40
    :cond_1
    sget-object v0, Lwi0;->Y:Lwi0;

    .line 41
    .line 42
    invoke-static {p0, p1, v0}, Lti0;->h(JLwi0;)J

    .line 43
    .line 44
    .line 45
    move-result-wide p0

    .line 46
    return-wide p0

    .line 47
    :cond_2
    if-nez v2, :cond_3

    .line 48
    .line 49
    return-wide v0

    .line 50
    :cond_3
    invoke-static {}, Lw41;->a()V

    .line 51
    .line 52
    .line 53
    return-wide v0
.end method
