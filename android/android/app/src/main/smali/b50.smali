.class public interface abstract Lb50;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static s(Lcu1;Lb50;Lb50;Lce;)V
    .locals 5

    .line 1
    sget-object v0, Lrc1;->y:Lce;

    .line 2
    .line 3
    invoke-static {p3, v0}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_6

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    invoke-interface {p2, p3, v0}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    check-cast v1, Lde2;

    .line 15
    .line 16
    invoke-interface {p1, p3, v0}, Lb50;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    check-cast p1, Lde2;

    .line 21
    .line 22
    invoke-interface {p2, p3}, Lb50;->i(Lce;)La50;

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    if-nez v1, :cond_0

    .line 27
    .line 28
    move-object v1, p1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    if-eqz p1, :cond_5

    .line 31
    .line 32
    iget-object v0, p1, Lde2;->a:Lgw1;

    .line 33
    .line 34
    iget-object v2, p1, Lde2;->b:Lee2;

    .line 35
    .line 36
    iget-object v3, p1, Lde2;->c:Lb70;

    .line 37
    .line 38
    iget-boolean p1, p1, Lde2;->d:Z

    .line 39
    .line 40
    iget-object v4, v1, Lde2;->a:Lgw1;

    .line 41
    .line 42
    if-eqz v4, :cond_1

    .line 43
    .line 44
    move-object v0, v4

    .line 45
    :cond_1
    iget-object v4, v1, Lde2;->b:Lee2;

    .line 46
    .line 47
    if-eqz v4, :cond_2

    .line 48
    .line 49
    move-object v2, v4

    .line 50
    :cond_2
    iget-object v4, v1, Lde2;->c:Lb70;

    .line 51
    .line 52
    if-eqz v4, :cond_3

    .line 53
    .line 54
    move-object v3, v4

    .line 55
    :cond_3
    iget-boolean v1, v1, Lde2;->d:Z

    .line 56
    .line 57
    if-eqz v1, :cond_4

    .line 58
    .line 59
    move p1, v1

    .line 60
    :cond_4
    new-instance v1, Lde2;

    .line 61
    .line 62
    invoke-direct {v1, v0, v2, v3, p1}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 63
    .line 64
    .line 65
    :cond_5
    :goto_0
    invoke-virtual {p0, p3, p2, v1}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_6
    invoke-interface {p2, p3}, Lb50;->i(Lce;)La50;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-interface {p2, p3}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    invoke-virtual {p0, p3, p1, p2}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method public static t(Lb50;Lb50;)Li02;
    .locals 3

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    sget-object p0, Li02;->Y:Li02;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    if-eqz p1, :cond_1

    .line 9
    .line 10
    invoke-static {p1}, Lcu1;->k(Lb50;)Lcu1;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    goto :goto_0

    .line 15
    :cond_1
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :goto_0
    if-eqz p0, :cond_2

    .line 20
    .line 21
    invoke-interface {p0}, Lb50;->c()Ljava/util/Set;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    check-cast v2, Lce;

    .line 40
    .line 41
    invoke-static {v0, p1, p0, v2}, Lb50;->s(Lcu1;Lb50;Lb50;Lce;)V

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_2
    invoke-static {v0}, Li02;->d(Lb50;)Li02;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0
.end method


# virtual methods
.method public abstract a(Lql;)V
.end method

.method public abstract b(Lce;Ljava/lang/Object;)Ljava/lang/Object;
.end method

.method public abstract c()Ljava/util/Set;
.end method

.method public abstract e(Lce;)Ljava/lang/Object;
.end method

.method public abstract f(Lce;)Ljava/util/Set;
.end method

.method public abstract g(Lce;La50;)Ljava/lang/Object;
.end method

.method public abstract h(Lce;)Z
.end method

.method public abstract i(Lce;)La50;
.end method
