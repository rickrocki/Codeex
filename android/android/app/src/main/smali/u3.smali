.class public final Lu3;
.super Liv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le23;


# instance fields
.field public final X:Ldt;

.field public final Y:Z

.field public final Z:Lhr;

.field public final a0:Ljava/lang/String;

.field public final b0:Lzs;


# direct methods
.method public constructor <init>(Ldt;Ljava/lang/String;Lhr;)V
    .locals 5

    .line 1
    invoke-direct {p0, p1}, Liv0;-><init>(Ldt;)V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lu3;->Y:Z

    .line 6
    .line 7
    iput-object p1, p0, Lu3;->X:Ldt;

    .line 8
    .line 9
    iput-object p3, p0, Lu3;->Z:Lhr;

    .line 10
    .line 11
    invoke-interface {p3}, Lfr;->y()V

    .line 12
    .line 13
    .line 14
    iput-object p2, p0, Lu3;->a0:Ljava/lang/String;

    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    if-eqz p2, :cond_3

    .line 18
    .line 19
    invoke-interface {p1}, Lzs;->B()Ljava/util/Set;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    :cond_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    if-eqz v3, :cond_1

    .line 32
    .line 33
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    check-cast v3, Lzs;

    .line 38
    .line 39
    invoke-interface {v3}, Lzs;->j()Lyu;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    iget-object v4, v4, Lyu;->b:Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {p2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v4

    .line 49
    if-eqz v4, :cond_0

    .line 50
    .line 51
    move-object v1, v3

    .line 52
    :cond_1
    if-eqz v1, :cond_2

    .line 53
    .line 54
    const/4 v0, 0x1

    .line 55
    :cond_2
    const-string v2, "Physical camera id "

    .line 56
    .line 57
    const-string v3, " not found in logical camera "

    .line 58
    .line 59
    invoke-static {v2, p2, v3}, Lc70;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    invoke-interface {p1}, Ldt;->r()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    invoke-static {p1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 75
    .line 76
    .line 77
    iput-object v1, p0, Lu3;->b0:Lzs;

    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_3
    iput-object v1, p0, Lu3;->b0:Lzs;

    .line 81
    .line 82
    :goto_0
    sget-object p1, Lfr;->f:Lce;

    .line 83
    .line 84
    sget-object p2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 85
    .line 86
    invoke-interface {p3, p1, p2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    check-cast p1, Ljava/lang/Boolean;

    .line 91
    .line 92
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 93
    .line 94
    .line 95
    move-result p1

    .line 96
    iput-boolean p1, p0, Lu3;->Y:Z

    .line 97
    .line 98
    sget-object p0, Lfr;->g:Lce;

    .line 99
    .line 100
    invoke-interface {p3, p0, p2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    check-cast p0, Ljava/lang/Boolean;

    .line 105
    .line 106
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    return-void
.end method


# virtual methods
.method public final A()Ldt;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    return-object p0
.end method

.method public final B()Ljava/util/Set;
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object p0, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 9
    .line 10
    invoke-interface {p0}, Lzs;->B()Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final F0()Z
    .locals 0

    .line 1
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Ldt;->F0()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final I()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lu3;->Y:Z

    .line 2
    .line 3
    return p0
.end method

.method public final O()Lqn0;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->O()Lqn0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final S(I)Les;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Ldt;->S(I)Les;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final W()I
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lzs;->W()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 11
    .line 12
    invoke-interface {p0}, Lzs;->W()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    instance-of p0, v0, Le23;

    .line 6
    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    check-cast v0, Le23;

    .line 10
    .line 11
    invoke-interface {v0, p1}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 17
    .line 18
    instance-of v0, p0, Le23;

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    check-cast p0, Le23;

    .line 23
    .line 24
    invoke-interface {p0, p1}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :cond_1
    const/4 p0, 0x0

    .line 30
    return-object p0
.end method

.method public final d0(I)I
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0, p1}, Lzs;->d0(I)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 11
    .line 12
    invoke-interface {p0, p1}, Lzs;->d0(I)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final h0()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->h0()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final i()Lys;
    .locals 2

    .line 1
    iget-object v0, p0, Lu3;->a0:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v1, Lxs;

    .line 6
    .line 7
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 8
    .line 9
    invoke-interface {p0}, Ldt;->r()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-direct {v1, p0, v0}, Lxs;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-static {v1}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    new-instance v0, Lys;

    .line 24
    .line 25
    const/4 v1, 0x0

    .line 26
    invoke-direct {v0, p0, v1}, Lys;-><init>(Ljava/util/List;Lre;)V

    .line 27
    .line 28
    .line 29
    return-object v0

    .line 30
    :cond_0
    invoke-super {p0}, Ldt;->i()Lys;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public final j()Lyu;
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lzs;->j()Lyu;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 11
    .line 12
    invoke-interface {p0}, Ldt;->j()Lyu;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final j0()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Ldt;->j0()Ljava/util/Set;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final l()I
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lzs;->l()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 11
    .line 12
    invoke-interface {p0}, Lzs;->l()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final p()Z
    .locals 0

    .line 1
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Ldt;->p()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final s()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->s()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final t()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 8
    .line 9
    invoke-interface {p0}, Lzs;->t()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final v0()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final x0()F
    .locals 1

    .line 1
    iget-object v0, p0, Lu3;->b0:Lzs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lzs;->x0()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object p0, p0, Liv0;->W:Ldt;

    .line 11
    .line 12
    invoke-interface {p0}, Lzs;->x0()F

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final y(Leu0;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lu3;->X:Ldt;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lzs;->y(Leu0;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
