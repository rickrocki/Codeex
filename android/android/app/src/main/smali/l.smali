.class public abstract Ll;
.super Loh1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lq60;
.implements Lp70;


# instance fields
.field public final Z:Lg70;


# direct methods
.method public constructor <init>(Lg70;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p2}, Loh1;-><init>(Z)V

    .line 2
    .line 3
    .line 4
    sget-object p2, La24;->Z:La24;

    .line 5
    .line 6
    invoke-interface {p1, p2}, Lg70;->J(Lf70;)Le70;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    check-cast p2, Lzg1;

    .line 11
    .line 12
    invoke-virtual {p0, p2}, Loh1;->P(Lzg1;)V

    .line 13
    .line 14
    .line 15
    invoke-interface {p1, p0}, Lg70;->E(Lg70;)Lg70;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Ll;->Z:Lg70;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final O(Lqh;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ll;->Z:Lg70;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lxy3;->a(Lg70;Ljava/lang/Throwable;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public V()Ljava/lang/String;
    .locals 0

    .line 1
    invoke-super {p0}, Loh1;->V()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final Y(Ljava/lang/Object;)V
    .locals 4

    .line 1
    instance-of v0, p1, Ls30;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    check-cast p1, Ls30;

    .line 6
    .line 7
    iget-object v0, p1, Ls30;->a:Ljava/lang/Throwable;

    .line 8
    .line 9
    sget-object v1, Lfb;->a:Lsun/misc/Unsafe;

    .line 10
    .line 11
    sget-wide v2, Ls30;->b:J

    .line 12
    .line 13
    invoke-virtual {v1, p1, v2, v3}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    const/4 v1, 0x1

    .line 18
    if-eq p1, v1, :cond_0

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    :cond_0
    invoke-virtual {p0, v1, v0}, Ll;->g0(ZLjava/lang/Throwable;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_1
    invoke-virtual {p0, p1}, Ll;->h0(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public final f()Lg70;
    .locals 0

    .line 1
    iget-object p0, p0, Ll;->Z:Lg70;

    .line 2
    .line 3
    return-object p0
.end method

.method public g0(ZLjava/lang/Throwable;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final getContext()Lg70;
    .locals 0

    .line 1
    iget-object p0, p0, Ll;->Z:Lg70;

    .line 2
    .line 3
    return-object p0
.end method

.method public h0(Ljava/lang/Object;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final i0(Ls70;Ll;Lkotlin/jvm/functions/Function2;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    sget-object v0, Ln13;->a:Ln13;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz p1, :cond_4

    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    if-eq p1, v2, :cond_3

    .line 12
    .line 13
    const/4 v2, 0x2

    .line 14
    if-eq p1, v2, :cond_2

    .line 15
    .line 16
    const/4 v0, 0x3

    .line 17
    if-ne p1, v0, :cond_1

    .line 18
    .line 19
    :try_start_0
    iget-object p1, p0, Ll;->Z:Lg70;

    .line 20
    .line 21
    invoke-static {p1, v1}, Lcj3;->f(Lg70;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 25
    :try_start_1
    invoke-static {v2, p3}, Lc03;->c(ILjava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    invoke-interface {p3, p2, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 32
    :try_start_2
    invoke-static {p1, v0}, Lcj3;->c(Lg70;Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 33
    .line 34
    .line 35
    sget-object p1, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-eq p2, p1, :cond_3

    .line 38
    .line 39
    invoke-virtual {p0, p2}, Ll;->resumeWith(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :catchall_0
    move-exception p2

    .line 44
    :try_start_3
    invoke-static {p1, v0}, Lcj3;->c(Lg70;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    throw p2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 48
    :catchall_1
    move-exception p1

    .line 49
    instance-of p2, p1, Lbg0;

    .line 50
    .line 51
    if-eqz p2, :cond_0

    .line 52
    .line 53
    check-cast p1, Lbg0;

    .line 54
    .line 55
    iget-object p1, p1, Lbg0;->W:Ljava/lang/Throwable;

    .line 56
    .line 57
    :cond_0
    invoke-static {p1}, Lpw3;->b(Ljava/lang/Throwable;)Lye2;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-virtual {p0, p1}, Ll;->resumeWith(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_1
    invoke-static {}, Lw41;->a()V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_2
    check-cast p3, Leh;

    .line 70
    .line 71
    invoke-virtual {p3, p2, p0}, Leh;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {p0}, Lvh3;->b(Lq60;)Lq60;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-interface {p0, v0}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    :cond_3
    return-void

    .line 83
    :cond_4
    :try_start_4
    check-cast p3, Leh;

    .line 84
    .line 85
    invoke-virtual {p3, p2, p0}, Leh;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    invoke-static {p1}, Lvh3;->b(Lq60;)Lq60;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    invoke-static {p1, v0}, Lso1;->c(Lq60;Ljava/lang/Object;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :catchall_2
    move-exception p1

    .line 98
    invoke-static {p0, p1}, Lwx3;->a(Ll;Ljava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    throw v1
.end method

.method public final resumeWith(Ljava/lang/Object;)V
    .locals 2

    .line 1
    invoke-static {p1}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    new-instance p1, Ls30;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {p1, v1, v0}, Ls30;-><init>(ZLjava/lang/Throwable;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-virtual {p0, p1}, Loh1;->U(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    sget-object v0, Lmh3;->d:Lou0;

    .line 18
    .line 19
    if-ne p1, v0, :cond_1

    .line 20
    .line 21
    return-void

    .line 22
    :cond_1
    invoke-virtual {p0, p1}, Ll;->l(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final t()Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v0, " was cancelled"

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
