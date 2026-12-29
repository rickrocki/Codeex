.class public abstract Lxv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lj62;Lsy0;Ls60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Lg62;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lg62;

    .line 7
    .line 8
    iget v1, v0, Lg62;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lg62;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lg62;

    .line 21
    .line 22
    invoke-direct {v0, p2}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lg62;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lg62;->Y:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    iget-object p1, v0, Lg62;->W:Lsy0;

    .line 36
    .line 37
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-object v2

    .line 47
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    sget-object v1, La24;->Z:La24;

    .line 55
    .line 56
    invoke-interface {p2, v1}, Lg70;->J(Lf70;)Le70;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    if-ne p2, p0, :cond_4

    .line 61
    .line 62
    :try_start_1
    iput-object p1, v0, Lg62;->W:Lsy0;

    .line 63
    .line 64
    iput v3, v0, Lg62;->Y:I

    .line 65
    .line 66
    new-instance p2, Lzw;

    .line 67
    .line 68
    invoke-static {v0}, Lvh3;->b(Lq60;)Lq60;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-direct {p2, v3, v0}, Lzw;-><init>(ILq60;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p2}, Lzw;->t()V

    .line 76
    .line 77
    .line 78
    new-instance v0, Lwz0;

    .line 79
    .line 80
    const/4 v1, 0x2

    .line 81
    invoke-direct {v0, p2, v1}, Lwz0;-><init>(Ljava/lang/Object;B)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p0, v0}, Lj62;->j0(Lwz0;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p2}, Lzw;->r()Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 91
    sget-object p2, Lq70;->W:Lq70;

    .line 92
    .line 93
    if-ne p0, p2, :cond_3

    .line 94
    .line 95
    return-object p2

    .line 96
    :cond_3
    :goto_1
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    sget-object p0, Ln13;->a:Ln13;

    .line 100
    .line 101
    return-object p0

    .line 102
    :catchall_0
    move-exception p0

    .line 103
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    throw p0

    .line 107
    :cond_4
    const-string p0, "awaitClose() can only be invoked from the producer context"

    .line 108
    .line 109
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    return-object v2
.end method

.method public static b(Ljava/lang/String;Landroid/os/Bundle;)Ljava/lang/Object;
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x22

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-static {p0, p1}, Lc1;->d(Ljava/lang/String;Landroid/os/Bundle;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    invoke-virtual {p1, p0}, Landroid/os/Bundle;->getParcelable(Ljava/lang/String;)Landroid/os/Parcelable;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    const-class p1, Lf3;

    .line 17
    .line 18
    invoke-virtual {p1, p0}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_1
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method
