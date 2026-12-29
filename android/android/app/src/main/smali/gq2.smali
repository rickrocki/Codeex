.class public final Lgq2;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A:Lcd0;

.field public B:Lts2;

.field public C:Lts2;

.field public D:Lts2;

.field public E:Lts2;

.field public F:Lhk2;

.field public G:Lhk2;

.field public H:Lik2;

.field public final v:Lhq2;

.field public final w:Lf83;

.field public final x:Lmj3;

.field public final y:Lmj3;

.field public z:Lpe;


# direct methods
.method public constructor <init>(Lgt;Lgt;Ljava/util/HashSet;Lmw;)V
    .locals 8

    .line 1
    sget-object v0, Lmj3;->b0:Lmj3;

    .line 2
    .line 3
    invoke-static {p3}, Lgq2;->M(Ljava/util/HashSet;)Lhq2;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-direct {p0, v1}, Lk23;-><init>(Lm33;)V

    .line 8
    .line 9
    .line 10
    invoke-static {p3}, Lgq2;->M(Ljava/util/HashSet;)Lhq2;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iput-object v1, p0, Lgq2;->v:Lhq2;

    .line 15
    .line 16
    iput-object v0, p0, Lgq2;->x:Lmj3;

    .line 17
    .line 18
    iput-object v0, p0, Lgq2;->y:Lmj3;

    .line 19
    .line 20
    new-instance v2, Lf83;

    .line 21
    .line 22
    new-instance v7, Lnu0;

    .line 23
    .line 24
    const/16 v0, 0x19

    .line 25
    .line 26
    invoke-direct {v7, p0, v0}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 27
    .line 28
    .line 29
    move-object v3, p1

    .line 30
    move-object v4, p2

    .line 31
    move-object v5, p3

    .line 32
    move-object v6, p4

    .line 33
    invoke-direct/range {v2 .. v7}, Lf83;-><init>(Lgt;Lgt;Ljava/util/HashSet;Lmw;Lnu0;)V

    .line 34
    .line 35
    .line 36
    iput-object v2, p0, Lgq2;->w:Lf83;

    .line 37
    .line 38
    invoke-virtual {v5}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, Lk23;

    .line 47
    .line 48
    iget-object p1, p1, Lk23;->h:Ljava/util/HashSet;

    .line 49
    .line 50
    if-eqz p1, :cond_0

    .line 51
    .line 52
    new-instance p2, Ljava/util/HashSet;

    .line 53
    .line 54
    invoke-direct {p2, p1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_0
    const/4 p2, 0x0

    .line 59
    :goto_0
    iput-object p2, p0, Lk23;->h:Ljava/util/HashSet;

    .line 60
    .line 61
    return-void
.end method

.method public static M(Ljava/util/HashSet;)Lhq2;
    .locals 5

    .line 1
    new-instance v0, Lxp;

    .line 2
    .line 3
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-direct {v0, v1}, Lxp;-><init>(Lcu1;)V

    .line 8
    .line 9
    .line 10
    sget-object v0, Lpc1;->n:Lce;

    .line 11
    .line 12
    const/16 v2, 0x22

    .line 13
    .line 14
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-virtual {v1, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    new-instance v0, Ljava/util/ArrayList;

    .line 22
    .line 23
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    if-eqz v2, :cond_1

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    check-cast v2, Lk23;

    .line 41
    .line 42
    iget-object v3, v2, Lk23;->i:Lm33;

    .line 43
    .line 44
    sget-object v4, Lm33;->P:Lce;

    .line 45
    .line 46
    invoke-interface {v3, v4}, Lab2;->h(Lce;)Z

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    if-eqz v3, :cond_0

    .line 51
    .line 52
    iget-object v2, v2, Lk23;->i:Lm33;

    .line 53
    .line 54
    invoke-interface {v2}, Lm33;->w()Lo33;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    const-string v2, "StreamSharing"

    .line 63
    .line 64
    const-string v3, "A child does not have capture type."

    .line 65
    .line 66
    invoke-static {v2, v3}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 67
    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_1
    sget-object p0, Lhq2;->X:Lce;

    .line 71
    .line 72
    invoke-virtual {v1, p0, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    sget-object p0, Lrc1;->t:Lce;

    .line 76
    .line 77
    const/4 v0, 0x2

    .line 78
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    invoke-virtual {v1, p0, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    sget-object p0, Lm33;->U:Lce;

    .line 86
    .line 87
    sget-object v0, Ljq2;->b0:Ljq2;

    .line 88
    .line 89
    invoke-virtual {v1, p0, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 90
    .line 91
    .line 92
    new-instance p0, Lhq2;

    .line 93
    .line 94
    invoke-static {v1}, Li02;->d(Lb50;)Li02;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    invoke-direct {p0, v0}, Lhq2;-><init>(Li02;)V

    .line 99
    .line 100
    .line 101
    return-object p0
.end method


# virtual methods
.method public final A(Lyp;)Lqf;
    .locals 3

    .line 1
    iget-object v0, p0, Lgq2;->F:Lhk2;

    .line 2
    .line 3
    iget-object v0, v0, Lgk2;->b:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lgq2;->F:Lhk2;

    .line 9
    .line 10
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    new-instance v1, Ljava/util/ArrayList;

    .line 19
    .line 20
    const/4 v2, 0x1

    .line 21
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    aget-object v0, v0, v2

    .line 26
    .line 27
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {p0, v0}, Lk23;->H(Ljava/util/List;)V

    .line 38
    .line 39
    .line 40
    iget-object p0, p0, Lk23;->j:Lqf;

    .line 41
    .line 42
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0}, Lqf;->b()Ljy2;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    iput-object p1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 50
    .line 51
    invoke-virtual {p0}, Ljy2;->b()Lqf;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method

.method public final B(Lqf;Lqf;)Lqf;
    .locals 8

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "onSuggestedStreamSpecUpdated: primaryStreamSpec = "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    const-string v1, ", secondaryStreamSpec "

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const-string v1, "StreamSharing"

    .line 24
    .line 25
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    invoke-virtual {p0}, Lk23;->l()Lgt;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    if-nez v0, :cond_0

    .line 37
    .line 38
    const/4 v0, 0x0

    .line 39
    :goto_0
    move-object v4, v0

    .line 40
    goto :goto_1

    .line 41
    :cond_0
    invoke-virtual {p0}, Lk23;->l()Lgt;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-interface {v0}, Ldt;->r()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    goto :goto_0

    .line 54
    :goto_1
    iget-object v5, p0, Lk23;->i:Lm33;

    .line 55
    .line 56
    move-object v2, p0

    .line 57
    move-object v6, p1

    .line 58
    move-object v7, p2

    .line 59
    invoke-virtual/range {v2 .. v7}, Lgq2;->N(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V

    .line 60
    .line 61
    .line 62
    const/4 p0, 0x1

    .line 63
    iput p0, v2, Lk23;->e:I

    .line 64
    .line 65
    invoke-virtual {v2}, Lk23;->t()V

    .line 66
    .line 67
    .line 68
    return-object v6
.end method

.method public final C()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lgq2;->J()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 5
    .line 6
    iget-object v0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    check-cast v1, Lk23;

    .line 23
    .line 24
    iget-object v2, p0, Lf83;->Y:Ljava/util/HashMap;

    .line 25
    .line 26
    invoke-virtual {v2, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    check-cast v2, Le83;

    .line 31
    .line 32
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v1, v2}, Lk23;->G(Lgt;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    return-void
.end method

.method public final J()V
    .locals 4

    .line 1
    iget-object v0, p0, Lgq2;->H:Lik2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Lik2;->b()V

    .line 7
    .line 8
    .line 9
    iput-object v1, p0, Lgq2;->H:Lik2;

    .line 10
    .line 11
    :cond_0
    iget-object v0, p0, Lgq2;->w:Lf83;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-static {}, Lny3;->a()V

    .line 17
    .line 18
    .line 19
    iget-object v0, v0, Lf83;->g0:Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Lgq2;->B:Lts2;

    .line 25
    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    invoke-virtual {v0}, Lts2;->c()V

    .line 29
    .line 30
    .line 31
    iput-object v1, p0, Lgq2;->B:Lts2;

    .line 32
    .line 33
    :cond_1
    iget-object v0, p0, Lgq2;->C:Lts2;

    .line 34
    .line 35
    if-eqz v0, :cond_2

    .line 36
    .line 37
    invoke-virtual {v0}, Lts2;->c()V

    .line 38
    .line 39
    .line 40
    iput-object v1, p0, Lgq2;->C:Lts2;

    .line 41
    .line 42
    :cond_2
    iget-object v0, p0, Lgq2;->D:Lts2;

    .line 43
    .line 44
    if-eqz v0, :cond_3

    .line 45
    .line 46
    invoke-virtual {v0}, Lts2;->c()V

    .line 47
    .line 48
    .line 49
    iput-object v1, p0, Lgq2;->D:Lts2;

    .line 50
    .line 51
    :cond_3
    iget-object v0, p0, Lgq2;->E:Lts2;

    .line 52
    .line 53
    if-eqz v0, :cond_4

    .line 54
    .line 55
    invoke-virtual {v0}, Lts2;->c()V

    .line 56
    .line 57
    .line 58
    iput-object v1, p0, Lgq2;->E:Lts2;

    .line 59
    .line 60
    :cond_4
    iget-object v0, p0, Lgq2;->z:Lpe;

    .line 61
    .line 62
    if-eqz v0, :cond_5

    .line 63
    .line 64
    invoke-virtual {v0}, Lpe;->p()V

    .line 65
    .line 66
    .line 67
    iput-object v1, p0, Lgq2;->z:Lpe;

    .line 68
    .line 69
    :cond_5
    iget-object v0, p0, Lgq2;->A:Lcd0;

    .line 70
    .line 71
    if-eqz v0, :cond_6

    .line 72
    .line 73
    iget-object v2, v0, Lcd0;->W:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v2, Lqi0;

    .line 76
    .line 77
    invoke-virtual {v2}, Lqi0;->d()V

    .line 78
    .line 79
    .line 80
    new-instance v2, Lm6;

    .line 81
    .line 82
    const/16 v3, 0x18

    .line 83
    .line 84
    invoke-direct {v2, v0, v3}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 85
    .line 86
    .line 87
    invoke-static {v2}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 88
    .line 89
    .line 90
    iput-object v1, p0, Lgq2;->A:Lcd0;

    .line 91
    .line 92
    :cond_6
    return-void
.end method

.method public final K(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)Lts2;
    .locals 10

    .line 1
    new-instance v0, Lts2;

    .line 2
    .line 3
    iget-object v4, p0, Lk23;->n:Landroid/graphics/Matrix;

    .line 4
    .line 5
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    invoke-interface {v1}, Lgt;->q()Z

    .line 13
    .line 14
    .line 15
    move-result v5

    .line 16
    iget-object v1, p4, Lqf;->a:Landroid/util/Size;

    .line 17
    .line 18
    iget-object v2, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 19
    .line 20
    const/4 v6, 0x0

    .line 21
    if-nez v2, :cond_0

    .line 22
    .line 23
    new-instance v2, Landroid/graphics/Rect;

    .line 24
    .line 25
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 26
    .line 27
    .line 28
    move-result v7

    .line 29
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    invoke-direct {v2, v6, v6, v7, v1}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 34
    .line 35
    .line 36
    :cond_0
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, v1, v6}, Lk23;->j(Lgt;Z)I

    .line 44
    .line 45
    .line 46
    move-result v7

    .line 47
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0, v1}, Lk23;->q(Lgt;)Z

    .line 55
    .line 56
    .line 57
    move-result v9

    .line 58
    const/4 v1, 0x3

    .line 59
    move-object v6, v2

    .line 60
    const/16 v2, 0x22

    .line 61
    .line 62
    const/4 v8, -0x1

    .line 63
    move-object v3, p4

    .line 64
    invoke-direct/range {v0 .. v9}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 65
    .line 66
    .line 67
    iput-object v0, p0, Lgq2;->B:Lts2;

    .line 68
    .line 69
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 70
    .line 71
    .line 72
    move-result-object v1

    .line 73
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    iput-object v0, p0, Lgq2;->D:Lts2;

    .line 77
    .line 78
    iget-object v0, p0, Lgq2;->B:Lts2;

    .line 79
    .line 80
    invoke-virtual {p0, v0, p3, p4}, Lgq2;->L(Lts2;Lm33;Lqf;)Lhk2;

    .line 81
    .line 82
    .line 83
    move-result-object v7

    .line 84
    iput-object v7, p0, Lgq2;->F:Lhk2;

    .line 85
    .line 86
    iget-object v0, p0, Lgq2;->H:Lik2;

    .line 87
    .line 88
    if-eqz v0, :cond_1

    .line 89
    .line 90
    invoke-virtual {v0}, Lik2;->b()V

    .line 91
    .line 92
    .line 93
    :cond_1
    new-instance v8, Lik2;

    .line 94
    .line 95
    new-instance v0, Lfq2;

    .line 96
    .line 97
    move-object v1, p0

    .line 98
    move-object v2, p1

    .line 99
    move-object v3, p2

    .line 100
    move-object v4, p3

    .line 101
    move-object v5, p4

    .line 102
    move-object v6, p5

    .line 103
    invoke-direct/range {v0 .. v6}, Lfq2;-><init>(Lgq2;Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V

    .line 104
    .line 105
    .line 106
    invoke-direct {v8, v0}, Lik2;-><init>(Ljk2;)V

    .line 107
    .line 108
    .line 109
    iput-object v8, p0, Lgq2;->H:Lik2;

    .line 110
    .line 111
    iput-object v8, v7, Lgk2;->f:Lik2;

    .line 112
    .line 113
    iget-object p0, p0, Lgq2;->D:Lts2;

    .line 114
    .line 115
    return-object p0
.end method

.method public final L(Lts2;Lm33;Lqf;)Lhk2;
    .locals 11

    .line 1
    iget-object v0, p3, Lqf;->a:Landroid/util/Size;

    .line 2
    .line 3
    invoke-static {p2, v0}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    iget-object v0, p2, Lgk2;->b:Lhx;

    .line 8
    .line 9
    iget-object v1, p0, Lgq2;->w:Lf83;

    .line 10
    .line 11
    iget-object v2, v1, Lf83;->W:Ljava/util/HashSet;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    const/4 v3, -0x1

    .line 18
    move v4, v3

    .line 19
    :cond_0
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v5

    .line 23
    if-eqz v5, :cond_1

    .line 24
    .line 25
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    check-cast v5, Lk23;

    .line 30
    .line 31
    iget-object v5, v5, Lk23;->i:Lm33;

    .line 32
    .line 33
    sget-object v6, Lm33;->E:Lce;

    .line 34
    .line 35
    invoke-interface {v5, v6}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    check-cast v5, Llk2;

    .line 40
    .line 41
    iget-object v5, v5, Llk2;->g:Lix;

    .line 42
    .line 43
    iget v5, v5, Lix;->c:I

    .line 44
    .line 45
    sget-object v6, Llk2;->j:Ljava/util/List;

    .line 46
    .line 47
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v7

    .line 51
    invoke-interface {v6, v7}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 52
    .line 53
    .line 54
    move-result v7

    .line 55
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object v8

    .line 59
    invoke-interface {v6, v8}, Ljava/util/List;->indexOf(Ljava/lang/Object;)I

    .line 60
    .line 61
    .line 62
    move-result v6

    .line 63
    if-ge v7, v6, :cond_0

    .line 64
    .line 65
    move v4, v5

    .line 66
    goto :goto_0

    .line 67
    :cond_1
    if-eq v4, v3, :cond_2

    .line 68
    .line 69
    iput v4, v0, Lhx;->X:I

    .line 70
    .line 71
    :cond_2
    iget-object v2, p3, Lqf;->a:Landroid/util/Size;

    .line 72
    .line 73
    iget-object v4, v1, Lf83;->W:Ljava/util/HashSet;

    .line 74
    .line 75
    invoke-virtual {v4}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 80
    .line 81
    .line 82
    move-result v5

    .line 83
    if-eqz v5, :cond_9

    .line 84
    .line 85
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v5

    .line 89
    check-cast v5, Lk23;

    .line 90
    .line 91
    iget-object v5, v5, Lk23;->i:Lm33;

    .line 92
    .line 93
    invoke-static {v5, v2}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    invoke-virtual {v5}, Lhk2;->b()Llk2;

    .line 98
    .line 99
    .line 100
    move-result-object v5

    .line 101
    iget-object v6, v5, Llk2;->g:Lix;

    .line 102
    .line 103
    iget-object v7, v6, Lix;->d:Ljava/util/List;

    .line 104
    .line 105
    invoke-virtual {v0, v7}, Lhx;->b(Ljava/util/Collection;)V

    .line 106
    .line 107
    .line 108
    iget-object v7, v5, Llk2;->e:Ljava/util/List;

    .line 109
    .line 110
    iget-object v8, p2, Lgk2;->e:Ljava/util/ArrayList;

    .line 111
    .line 112
    invoke-interface {v7}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 113
    .line 114
    .line 115
    move-result-object v7

    .line 116
    :cond_3
    :goto_2
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 117
    .line 118
    .line 119
    move-result v9

    .line 120
    if-eqz v9, :cond_4

    .line 121
    .line 122
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v9

    .line 126
    check-cast v9, Lqq;

    .line 127
    .line 128
    invoke-virtual {v0, v9}, Lhx;->c(Lqq;)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result v10

    .line 135
    if-nez v10, :cond_3

    .line 136
    .line 137
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    goto :goto_2

    .line 141
    :cond_4
    iget-object v7, v5, Llk2;->d:Ljava/util/List;

    .line 142
    .line 143
    invoke-interface {v7}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 144
    .line 145
    .line 146
    move-result-object v7

    .line 147
    :cond_5
    :goto_3
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 148
    .line 149
    .line 150
    move-result v8

    .line 151
    if-eqz v8, :cond_6

    .line 152
    .line 153
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v8

    .line 157
    check-cast v8, Landroid/hardware/camera2/CameraCaptureSession$StateCallback;

    .line 158
    .line 159
    iget-object v9, p2, Lgk2;->d:Ljava/util/ArrayList;

    .line 160
    .line 161
    invoke-virtual {v9, v8}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v10

    .line 165
    if-nez v10, :cond_5

    .line 166
    .line 167
    invoke-virtual {v9, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    goto :goto_3

    .line 171
    :cond_6
    iget-object v5, v5, Llk2;->c:Ljava/util/List;

    .line 172
    .line 173
    invoke-interface {v5}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 174
    .line 175
    .line 176
    move-result-object v5

    .line 177
    :cond_7
    :goto_4
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 178
    .line 179
    .line 180
    move-result v7

    .line 181
    if-eqz v7, :cond_8

    .line 182
    .line 183
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v7

    .line 187
    check-cast v7, Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 188
    .line 189
    iget-object v8, p2, Lgk2;->c:Ljava/util/ArrayList;

    .line 190
    .line 191
    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v9

    .line 195
    if-nez v9, :cond_7

    .line 196
    .line 197
    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 198
    .line 199
    .line 200
    goto :goto_4

    .line 201
    :cond_8
    iget-object v5, v6, Lix;->b:Li02;

    .line 202
    .line 203
    invoke-virtual {v0, v5}, Lhx;->e(Lb50;)V

    .line 204
    .line 205
    .line 206
    goto :goto_1

    .line 207
    :cond_9
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 208
    .line 209
    .line 210
    invoke-static {}, Lny3;->a()V

    .line 211
    .line 212
    .line 213
    invoke-virtual {p1}, Lts2;->b()V

    .line 214
    .line 215
    .line 216
    iget-boolean v2, p1, Lts2;->j:Z

    .line 217
    .line 218
    const/4 v4, 0x1

    .line 219
    xor-int/2addr v2, v4

    .line 220
    const-string v5, "Consumer can only be linked once."

    .line 221
    .line 222
    invoke-static {v5, v2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 223
    .line 224
    .line 225
    iput-boolean v4, p1, Lts2;->j:Z

    .line 226
    .line 227
    iget-object p1, p1, Lts2;->l:Lss2;

    .line 228
    .line 229
    iget-object v2, p3, Lqf;->c:Lzi0;

    .line 230
    .line 231
    const/4 v4, 0x0

    .line 232
    invoke-virtual {p2, p1, v2, v4, v3}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 233
    .line 234
    .line 235
    iget-object p1, v1, Lf83;->d0:Lrq;

    .line 236
    .line 237
    invoke-virtual {v0, p1}, Lhx;->c(Lqq;)V

    .line 238
    .line 239
    .line 240
    iget-object p1, p3, Lqf;->f:Lyp;

    .line 241
    .line 242
    if-eqz p1, :cond_a

    .line 243
    .line 244
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 245
    .line 246
    .line 247
    :cond_a
    iget p1, p3, Lqf;->d:I

    .line 248
    .line 249
    iput p1, p2, Lgk2;->h:I

    .line 250
    .line 251
    invoke-virtual {p0, p2, p3}, Lk23;->a(Lhk2;Lqf;)V

    .line 252
    .line 253
    .line 254
    return-object p2
.end method

.method public final N(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V
    .locals 34

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v3, p5

    .line 4
    .line 5
    invoke-static {}, Lny3;->a()V

    .line 6
    .line 7
    .line 8
    invoke-static {}, Lny3;->a()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Lgq2;->J()V

    .line 12
    .line 13
    .line 14
    iget-object v6, v0, Lgq2;->w:Lf83;

    .line 15
    .line 16
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-static {}, Lny3;->a()V

    .line 20
    .line 21
    .line 22
    iget-object v1, v6, Lf83;->g0:Ljava/util/HashMap;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 25
    .line 26
    .line 27
    iget-object v10, v6, Lf83;->W:Ljava/util/HashSet;

    .line 28
    .line 29
    invoke-virtual {v10}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    if-eqz v4, :cond_0

    .line 38
    .line 39
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    check-cast v4, Lk23;

    .line 44
    .line 45
    iget-object v5, v4, Lk23;->i:Lm33;

    .line 46
    .line 47
    invoke-virtual {v1, v4, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    const/4 v11, 0x1

    .line 52
    const/4 v12, 0x0

    .line 53
    if-nez v3, :cond_4

    .line 54
    .line 55
    const/4 v5, 0x0

    .line 56
    move-object/from16 v1, p1

    .line 57
    .line 58
    move-object/from16 v2, p2

    .line 59
    .line 60
    move-object/from16 v3, p3

    .line 61
    .line 62
    move-object/from16 v4, p4

    .line 63
    .line 64
    invoke-virtual/range {v0 .. v5}, Lgq2;->K(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)Lts2;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    move-object v13, v0

    .line 69
    move-object v14, v4

    .line 70
    invoke-virtual {v13}, Lk23;->e()Lgt;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    new-instance v7, Lpe;

    .line 78
    .line 79
    iget-object v2, v14, Lqf;->c:Lzi0;

    .line 80
    .line 81
    new-instance v3, Lvc0;

    .line 82
    .line 83
    invoke-direct {v3, v2}, Lvc0;-><init>(Lzi0;)V

    .line 84
    .line 85
    .line 86
    const-string v2, "StreamSharing"

    .line 87
    .line 88
    invoke-direct {v7, v0, v3, v2}, Lpe;-><init>(Lgt;Lvc0;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    iput-object v7, v13, Lgq2;->z:Lpe;

    .line 92
    .line 93
    iget-object v0, v13, Lk23;->m:Landroid/graphics/Rect;

    .line 94
    .line 95
    if-eqz v0, :cond_1

    .line 96
    .line 97
    move v0, v11

    .line 98
    goto :goto_1

    .line 99
    :cond_1
    move v0, v12

    .line 100
    :goto_1
    iget-object v2, v13, Lk23;->i:Lm33;

    .line 101
    .line 102
    check-cast v2, Lrc1;

    .line 103
    .line 104
    invoke-interface {v2, v12}, Lrc1;->E(I)I

    .line 105
    .line 106
    .line 107
    move-result v5

    .line 108
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    new-instance v8, Ljava/util/HashMap;

    .line 112
    .line 113
    invoke-direct {v8}, Ljava/util/HashMap;-><init>()V

    .line 114
    .line 115
    .line 116
    iget-object v2, v6, Lf83;->W:Ljava/util/HashSet;

    .line 117
    .line 118
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 119
    .line 120
    .line 121
    move-result-object v9

    .line 122
    :goto_2
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 123
    .line 124
    .line 125
    move-result v2

    .line 126
    if-eqz v2, :cond_2

    .line 127
    .line 128
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object v2

    .line 132
    check-cast v2, Lk23;

    .line 133
    .line 134
    move-object v4, v1

    .line 135
    move-object v1, v2

    .line 136
    iget-object v2, v6, Lf83;->i0:Ljy2;

    .line 137
    .line 138
    iget-object v3, v6, Lf83;->b0:Lgt;

    .line 139
    .line 140
    move-object/from16 v33, v6

    .line 141
    .line 142
    move v6, v0

    .line 143
    move-object/from16 v0, v33

    .line 144
    .line 145
    invoke-virtual/range {v0 .. v6}, Lf83;->u(Lk23;Ljy2;Lgt;Lts2;IZ)Lze;

    .line 146
    .line 147
    .line 148
    move-result-object v2

    .line 149
    move-object v15, v0

    .line 150
    iget-object v0, v15, Lf83;->b0:Lgt;

    .line 151
    .line 152
    iget-object v3, v1, Lk23;->i:Lm33;

    .line 153
    .line 154
    check-cast v3, Lrc1;

    .line 155
    .line 156
    invoke-interface {v3, v12}, Lrc1;->E(I)I

    .line 157
    .line 158
    .line 159
    move-result v3

    .line 160
    invoke-interface {v0}, Lgt;->a()Lzs;

    .line 161
    .line 162
    .line 163
    move-result-object v0

    .line 164
    invoke-interface {v0, v3}, Lzs;->d0(I)I

    .line 165
    .line 166
    .line 167
    move-result v0

    .line 168
    iget-object v3, v15, Lf83;->Y:Ljava/util/HashMap;

    .line 169
    .line 170
    invoke-virtual {v3, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v3

    .line 174
    check-cast v3, Le83;

    .line 175
    .line 176
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    iget-object v3, v3, Le83;->Y:Lh83;

    .line 180
    .line 181
    iput v0, v3, Lh83;->Y:I

    .line 182
    .line 183
    invoke-virtual {v8, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-object v1, v4

    .line 187
    move v0, v6

    .line 188
    move-object v6, v15

    .line 189
    goto :goto_2

    .line 190
    :cond_2
    move-object v4, v1

    .line 191
    move-object v15, v6

    .line 192
    move v6, v0

    .line 193
    new-instance v0, Ljava/util/ArrayList;

    .line 194
    .line 195
    invoke-virtual {v8}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 200
    .line 201
    .line 202
    new-instance v1, Ltf;

    .line 203
    .line 204
    invoke-direct {v1, v4, v0}, Ltf;-><init>(Lts2;Ljava/util/List;)V

    .line 205
    .line 206
    .line 207
    invoke-virtual {v7, v1}, Lpe;->r(Ltf;)Lri0;

    .line 208
    .line 209
    .line 210
    move-result-object v0

    .line 211
    new-instance v1, Ljava/util/HashMap;

    .line 212
    .line 213
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 214
    .line 215
    .line 216
    invoke-virtual {v8}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 217
    .line 218
    .line 219
    move-result-object v2

    .line 220
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 221
    .line 222
    .line 223
    move-result-object v2

    .line 224
    :goto_3
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 225
    .line 226
    .line 227
    move-result v3

    .line 228
    if-eqz v3, :cond_3

    .line 229
    .line 230
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object v3

    .line 234
    check-cast v3, Ljava/util/Map$Entry;

    .line 235
    .line 236
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 237
    .line 238
    .line 239
    move-result-object v5

    .line 240
    check-cast v5, Lk23;

    .line 241
    .line 242
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    move-result-object v3

    .line 246
    invoke-virtual {v0, v3}, Ljava/util/AbstractMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 247
    .line 248
    .line 249
    move-result-object v3

    .line 250
    check-cast v3, Lts2;

    .line 251
    .line 252
    invoke-virtual {v1, v5, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 253
    .line 254
    .line 255
    goto :goto_3

    .line 256
    :cond_3
    invoke-virtual {v15, v4, v6}, Lf83;->x(Lts2;Z)Ljava/util/HashMap;

    .line 257
    .line 258
    .line 259
    move-result-object v0

    .line 260
    invoke-virtual {v15, v1, v0}, Lf83;->B(Ljava/util/HashMap;Ljava/util/HashMap;)V

    .line 261
    .line 262
    .line 263
    iget-object v0, v13, Lgq2;->F:Lhk2;

    .line 264
    .line 265
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 266
    .line 267
    .line 268
    move-result-object v0

    .line 269
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 270
    .line 271
    .line 272
    move-result-object v0

    .line 273
    new-instance v1, Ljava/util/ArrayList;

    .line 274
    .line 275
    invoke-direct {v1, v11}, Ljava/util/ArrayList;-><init>(I)V

    .line 276
    .line 277
    .line 278
    aget-object v0, v0, v12

    .line 279
    .line 280
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 281
    .line 282
    .line 283
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 284
    .line 285
    .line 286
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    goto/16 :goto_e

    .line 291
    .line 292
    :cond_4
    move-object/from16 v14, p4

    .line 293
    .line 294
    move-object v13, v0

    .line 295
    move-object v15, v6

    .line 296
    invoke-virtual/range {p0 .. p5}, Lgq2;->K(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)Lts2;

    .line 297
    .line 298
    .line 299
    move-result-object v16

    .line 300
    new-instance v0, Lts2;

    .line 301
    .line 302
    iget-object v4, v13, Lk23;->n:Landroid/graphics/Matrix;

    .line 303
    .line 304
    invoke-virtual {v13}, Lk23;->l()Lgt;

    .line 305
    .line 306
    .line 307
    move-result-object v1

    .line 308
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 309
    .line 310
    .line 311
    invoke-interface {v1}, Lgt;->q()Z

    .line 312
    .line 313
    .line 314
    move-result v5

    .line 315
    iget-object v1, v3, Lqf;->a:Landroid/util/Size;

    .line 316
    .line 317
    iget-object v2, v13, Lk23;->m:Landroid/graphics/Rect;

    .line 318
    .line 319
    if-eqz v2, :cond_5

    .line 320
    .line 321
    :goto_4
    move-object v6, v2

    .line 322
    goto :goto_5

    .line 323
    :cond_5
    new-instance v2, Landroid/graphics/Rect;

    .line 324
    .line 325
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 326
    .line 327
    .line 328
    move-result v6

    .line 329
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 330
    .line 331
    .line 332
    move-result v1

    .line 333
    invoke-direct {v2, v12, v12, v6, v1}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 334
    .line 335
    .line 336
    goto :goto_4

    .line 337
    :goto_5
    invoke-virtual {v13}, Lk23;->l()Lgt;

    .line 338
    .line 339
    .line 340
    move-result-object v1

    .line 341
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    invoke-virtual {v13, v1, v12}, Lk23;->j(Lgt;Z)I

    .line 345
    .line 346
    .line 347
    move-result v7

    .line 348
    invoke-virtual {v13}, Lk23;->l()Lgt;

    .line 349
    .line 350
    .line 351
    move-result-object v1

    .line 352
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 353
    .line 354
    .line 355
    invoke-virtual {v13, v1}, Lk23;->q(Lgt;)Z

    .line 356
    .line 357
    .line 358
    move-result v9

    .line 359
    const/4 v1, 0x3

    .line 360
    const/16 v2, 0x22

    .line 361
    .line 362
    const/4 v8, -0x1

    .line 363
    invoke-direct/range {v0 .. v9}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 364
    .line 365
    .line 366
    iput-object v0, v13, Lgq2;->C:Lts2;

    .line 367
    .line 368
    invoke-virtual {v13}, Lk23;->l()Lgt;

    .line 369
    .line 370
    .line 371
    move-result-object v1

    .line 372
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 373
    .line 374
    .line 375
    iput-object v0, v13, Lgq2;->E:Lts2;

    .line 376
    .line 377
    iget-object v0, v13, Lgq2;->C:Lts2;

    .line 378
    .line 379
    move-object/from16 v4, p3

    .line 380
    .line 381
    invoke-virtual {v13, v0, v4, v3}, Lgq2;->L(Lts2;Lm33;Lqf;)Lhk2;

    .line 382
    .line 383
    .line 384
    move-result-object v7

    .line 385
    iput-object v7, v13, Lgq2;->G:Lhk2;

    .line 386
    .line 387
    iget-object v0, v13, Lgq2;->H:Lik2;

    .line 388
    .line 389
    if-eqz v0, :cond_6

    .line 390
    .line 391
    invoke-virtual {v0}, Lik2;->b()V

    .line 392
    .line 393
    .line 394
    :cond_6
    new-instance v8, Lik2;

    .line 395
    .line 396
    new-instance v0, Lfq2;

    .line 397
    .line 398
    move-object/from16 v2, p1

    .line 399
    .line 400
    move-object v6, v3

    .line 401
    move-object v1, v13

    .line 402
    move-object v5, v14

    .line 403
    move-object/from16 v3, p2

    .line 404
    .line 405
    invoke-direct/range {v0 .. v6}, Lfq2;-><init>(Lgq2;Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V

    .line 406
    .line 407
    .line 408
    invoke-direct {v8, v0}, Lik2;-><init>(Ljk2;)V

    .line 409
    .line 410
    .line 411
    iput-object v8, v13, Lgq2;->H:Lik2;

    .line 412
    .line 413
    iput-object v8, v7, Lgk2;->f:Lik2;

    .line 414
    .line 415
    iget-object v7, v13, Lgq2;->E:Lts2;

    .line 416
    .line 417
    invoke-virtual {v13}, Lk23;->e()Lgt;

    .line 418
    .line 419
    .line 420
    move-result-object v0

    .line 421
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 422
    .line 423
    .line 424
    invoke-virtual {v13}, Lk23;->l()Lgt;

    .line 425
    .line 426
    .line 427
    move-result-object v1

    .line 428
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 429
    .line 430
    .line 431
    new-instance v2, Lcd0;

    .line 432
    .line 433
    iget-object v3, v14, Lqf;->c:Lzi0;

    .line 434
    .line 435
    new-instance v4, Lqi0;

    .line 436
    .line 437
    iget-object v5, v13, Lgq2;->x:Lmj3;

    .line 438
    .line 439
    iget-object v6, v13, Lgq2;->y:Lmj3;

    .line 440
    .line 441
    invoke-direct {v4, v3, v5, v6}, Lqi0;-><init>(Lzi0;Lmj3;Lmj3;)V

    .line 442
    .line 443
    .line 444
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 445
    .line 446
    .line 447
    iput-object v0, v2, Lcd0;->X:Ljava/lang/Object;

    .line 448
    .line 449
    iput-object v1, v2, Lcd0;->Y:Ljava/lang/Object;

    .line 450
    .line 451
    iput-object v4, v2, Lcd0;->W:Ljava/lang/Object;

    .line 452
    .line 453
    iput-object v2, v13, Lgq2;->A:Lcd0;

    .line 454
    .line 455
    iget-object v0, v13, Lk23;->m:Landroid/graphics/Rect;

    .line 456
    .line 457
    if-eqz v0, :cond_7

    .line 458
    .line 459
    move v6, v11

    .line 460
    goto :goto_6

    .line 461
    :cond_7
    move v6, v12

    .line 462
    :goto_6
    iget-object v0, v13, Lk23;->i:Lm33;

    .line 463
    .line 464
    check-cast v0, Lrc1;

    .line 465
    .line 466
    invoke-interface {v0, v12}, Lrc1;->E(I)I

    .line 467
    .line 468
    .line 469
    move-result v5

    .line 470
    new-instance v8, Ljava/util/HashMap;

    .line 471
    .line 472
    invoke-direct {v8}, Ljava/util/HashMap;-><init>()V

    .line 473
    .line 474
    .line 475
    invoke-virtual {v10}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 476
    .line 477
    .line 478
    move-result-object v9

    .line 479
    :goto_7
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 480
    .line 481
    .line 482
    move-result v0

    .line 483
    if-eqz v0, :cond_8

    .line 484
    .line 485
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 486
    .line 487
    .line 488
    move-result-object v0

    .line 489
    move-object v1, v0

    .line 490
    check-cast v1, Lk23;

    .line 491
    .line 492
    iget-object v2, v15, Lf83;->i0:Ljy2;

    .line 493
    .line 494
    iget-object v3, v15, Lf83;->b0:Lgt;

    .line 495
    .line 496
    move-object v0, v15

    .line 497
    move-object/from16 v4, v16

    .line 498
    .line 499
    invoke-virtual/range {v0 .. v6}, Lf83;->u(Lk23;Ljy2;Lgt;Lts2;IZ)Lze;

    .line 500
    .line 501
    .line 502
    move-result-object v10

    .line 503
    move-object v14, v4

    .line 504
    iget-object v2, v0, Lf83;->j0:Ljy2;

    .line 505
    .line 506
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 507
    .line 508
    .line 509
    iget-object v3, v0, Lf83;->c0:Lgt;

    .line 510
    .line 511
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 512
    .line 513
    .line 514
    move-object v4, v7

    .line 515
    invoke-virtual/range {v0 .. v6}, Lf83;->u(Lk23;Ljy2;Lgt;Lts2;IZ)Lze;

    .line 516
    .line 517
    .line 518
    move-result-object v2

    .line 519
    iget-object v3, v0, Lf83;->b0:Lgt;

    .line 520
    .line 521
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 522
    .line 523
    check-cast v7, Lrc1;

    .line 524
    .line 525
    invoke-interface {v7, v12}, Lrc1;->E(I)I

    .line 526
    .line 527
    .line 528
    move-result v7

    .line 529
    invoke-interface {v3}, Lgt;->a()Lzs;

    .line 530
    .line 531
    .line 532
    move-result-object v3

    .line 533
    invoke-interface {v3, v7}, Lzs;->d0(I)I

    .line 534
    .line 535
    .line 536
    move-result v3

    .line 537
    iget-object v7, v0, Lf83;->Y:Ljava/util/HashMap;

    .line 538
    .line 539
    invoke-virtual {v7, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 540
    .line 541
    .line 542
    move-result-object v7

    .line 543
    check-cast v7, Le83;

    .line 544
    .line 545
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 546
    .line 547
    .line 548
    iget-object v7, v7, Le83;->Y:Lh83;

    .line 549
    .line 550
    iput v3, v7, Lh83;->Y:I

    .line 551
    .line 552
    new-instance v3, Lfe;

    .line 553
    .line 554
    invoke-direct {v3, v10, v2}, Lfe;-><init>(Lze;Lze;)V

    .line 555
    .line 556
    .line 557
    invoke-virtual {v8, v1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 558
    .line 559
    .line 560
    move-object v7, v4

    .line 561
    move-object/from16 v16, v14

    .line 562
    .line 563
    goto :goto_7

    .line 564
    :cond_8
    move-object v4, v7

    .line 565
    move-object v0, v15

    .line 566
    move-object/from16 v14, v16

    .line 567
    .line 568
    iget-object v15, v13, Lgq2;->A:Lcd0;

    .line 569
    .line 570
    invoke-static {v15}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 571
    .line 572
    .line 573
    new-instance v1, Ljava/util/ArrayList;

    .line 574
    .line 575
    invoke-virtual {v8}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 576
    .line 577
    .line 578
    move-result-object v2

    .line 579
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 580
    .line 581
    .line 582
    new-instance v2, Lge;

    .line 583
    .line 584
    invoke-direct {v2, v14, v4, v1}, Lge;-><init>(Lts2;Lts2;Ljava/util/ArrayList;)V

    .line 585
    .line 586
    .line 587
    iget-object v3, v15, Lcd0;->Y:Ljava/lang/Object;

    .line 588
    .line 589
    check-cast v3, Lgt;

    .line 590
    .line 591
    iget-object v5, v15, Lcd0;->X:Ljava/lang/Object;

    .line 592
    .line 593
    check-cast v5, Lgt;

    .line 594
    .line 595
    invoke-static {}, Lny3;->a()V

    .line 596
    .line 597
    .line 598
    new-instance v7, Ljava/lang/StringBuilder;

    .line 599
    .line 600
    const-string v9, "[StreamSharing] DualSurfaceProcessorNode Transform Processor = "

    .line 601
    .line 602
    invoke-direct {v7, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 603
    .line 604
    .line 605
    iget-object v9, v15, Lcd0;->W:Ljava/lang/Object;

    .line 606
    .line 607
    check-cast v9, Lqi0;

    .line 608
    .line 609
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 610
    .line 611
    .line 612
    const-string v10, "\n   primary input = "

    .line 613
    .line 614
    invoke-virtual {v7, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 615
    .line 616
    .line 617
    invoke-virtual {v7, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 618
    .line 619
    .line 620
    const-string v10, "\n   secondary input = "

    .line 621
    .line 622
    invoke-virtual {v7, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 623
    .line 624
    .line 625
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 626
    .line 627
    .line 628
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 629
    .line 630
    .line 631
    move-result-object v4

    .line 632
    const-string v7, "DualSurfaceProcessorNode"

    .line 633
    .line 634
    invoke-static {v7, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 635
    .line 636
    .line 637
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 638
    .line 639
    .line 640
    move-result v4

    .line 641
    move v7, v12

    .line 642
    :goto_8
    if-ge v7, v4, :cond_9

    .line 643
    .line 644
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 645
    .line 646
    .line 647
    move-result-object v10

    .line 648
    add-int/lit8 v7, v7, 0x1

    .line 649
    .line 650
    check-cast v10, Lfe;

    .line 651
    .line 652
    new-instance v11, Ljava/lang/StringBuilder;

    .line 653
    .line 654
    const-string v12, "   outputConfig = "

    .line 655
    .line 656
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 657
    .line 658
    .line 659
    invoke-virtual {v11, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 660
    .line 661
    .line 662
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 663
    .line 664
    .line 665
    move-result-object v10

    .line 666
    const-string v11, "SurfaceProcessorNode"

    .line 667
    .line 668
    invoke-static {v11, v10}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 669
    .line 670
    .line 671
    goto :goto_8

    .line 672
    :cond_9
    iput-object v2, v15, Lcd0;->a0:Ljava/lang/Object;

    .line 673
    .line 674
    new-instance v1, Lri0;

    .line 675
    .line 676
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 677
    .line 678
    .line 679
    iput-object v1, v15, Lcd0;->Z:Ljava/lang/Object;

    .line 680
    .line 681
    iget-object v1, v15, Lcd0;->a0:Ljava/lang/Object;

    .line 682
    .line 683
    check-cast v1, Lge;

    .line 684
    .line 685
    iget-object v2, v1, Lge;->a:Lts2;

    .line 686
    .line 687
    iget-object v4, v1, Lge;->b:Lts2;

    .line 688
    .line 689
    iget-object v1, v1, Lge;->c:Ljava/util/ArrayList;

    .line 690
    .line 691
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 692
    .line 693
    .line 694
    move-result v7

    .line 695
    const/4 v10, 0x0

    .line 696
    :goto_9
    if-ge v10, v7, :cond_b

    .line 697
    .line 698
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 699
    .line 700
    .line 701
    move-result-object v11

    .line 702
    add-int/lit8 v10, v10, 0x1

    .line 703
    .line 704
    check-cast v11, Lfe;

    .line 705
    .line 706
    iget-object v12, v15, Lcd0;->Z:Ljava/lang/Object;

    .line 707
    .line 708
    check-cast v12, Lri0;

    .line 709
    .line 710
    move-object/from16 v17, v1

    .line 711
    .line 712
    iget-object v1, v11, Lfe;->a:Lze;

    .line 713
    .line 714
    move/from16 p1, v7

    .line 715
    .line 716
    iget-object v7, v1, Lze;->d:Landroid/graphics/Rect;

    .line 717
    .line 718
    move-object/from16 p2, v8

    .line 719
    .line 720
    iget v8, v1, Lze;->f:I

    .line 721
    .line 722
    move/from16 p3, v10

    .line 723
    .line 724
    iget-boolean v10, v1, Lze;->g:Z

    .line 725
    .line 726
    new-instance v13, Landroid/graphics/Matrix;

    .line 727
    .line 728
    move-object/from16 p4, v0

    .line 729
    .line 730
    iget-object v0, v2, Lts2;->b:Landroid/graphics/Matrix;

    .line 731
    .line 732
    invoke-direct {v13, v0}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 733
    .line 734
    .line 735
    new-instance v0, Landroid/graphics/RectF;

    .line 736
    .line 737
    invoke-direct {v0, v7}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 738
    .line 739
    .line 740
    move-object/from16 v18, v7

    .line 741
    .line 742
    iget-object v7, v1, Lze;->e:Landroid/util/Size;

    .line 743
    .line 744
    move/from16 p5, v6

    .line 745
    .line 746
    invoke-static {v7}, Lwy2;->j(Landroid/util/Size;)Landroid/graphics/RectF;

    .line 747
    .line 748
    .line 749
    move-result-object v6

    .line 750
    invoke-static {v0, v6, v8, v10}, Lwy2;->a(Landroid/graphics/RectF;Landroid/graphics/RectF;IZ)Landroid/graphics/Matrix;

    .line 751
    .line 752
    .line 753
    move-result-object v0

    .line 754
    invoke-virtual {v13, v0}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 755
    .line 756
    .line 757
    invoke-static/range {v18 .. v18}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 758
    .line 759
    .line 760
    move-result-object v0

    .line 761
    invoke-static {v8, v0}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 762
    .line 763
    .line 764
    move-result-object v0

    .line 765
    const/4 v6, 0x0

    .line 766
    invoke-static {v0, v6, v7}, Lwy2;->e(Landroid/util/Size;ZLandroid/util/Size;)Z

    .line 767
    .line 768
    .line 769
    move-result v0

    .line 770
    invoke-static {v0}, Lsv3;->b(Z)V

    .line 771
    .line 772
    .line 773
    new-instance v0, Landroid/graphics/Rect;

    .line 774
    .line 775
    move/from16 v18, v8

    .line 776
    .line 777
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 778
    .line 779
    .line 780
    move-result v8

    .line 781
    move-object/from16 v27, v13

    .line 782
    .line 783
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 784
    .line 785
    .line 786
    move-result v13

    .line 787
    invoke-direct {v0, v6, v6, v8, v13}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 788
    .line 789
    .line 790
    iget-object v6, v2, Lts2;->g:Lqf;

    .line 791
    .line 792
    invoke-virtual {v6}, Lqf;->b()Ljy2;

    .line 793
    .line 794
    .line 795
    move-result-object v6

    .line 796
    iput-object v7, v6, Ljy2;->W:Ljava/lang/Object;

    .line 797
    .line 798
    invoke-virtual {v6}, Ljy2;->b()Lqf;

    .line 799
    .line 800
    .line 801
    move-result-object v26

    .line 802
    new-instance v23, Lts2;

    .line 803
    .line 804
    iget-byte v6, v1, Lze;->b:B

    .line 805
    .line 806
    iget-short v1, v1, Lze;->c:S

    .line 807
    .line 808
    iget v7, v2, Lts2;->i:I

    .line 809
    .line 810
    sub-int v30, v7, v18

    .line 811
    .line 812
    iget-boolean v7, v2, Lts2;->e:Z

    .line 813
    .line 814
    if-eq v7, v10, :cond_a

    .line 815
    .line 816
    const/16 v32, 0x1

    .line 817
    .line 818
    goto :goto_a

    .line 819
    :cond_a
    const/16 v32, 0x0

    .line 820
    .line 821
    :goto_a
    const/16 v28, 0x0

    .line 822
    .line 823
    const/16 v31, -0x1

    .line 824
    .line 825
    move-object/from16 v29, v0

    .line 826
    .line 827
    move/from16 v25, v1

    .line 828
    .line 829
    move/from16 v24, v6

    .line 830
    .line 831
    invoke-direct/range {v23 .. v32}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 832
    .line 833
    .line 834
    move-object/from16 v0, v23

    .line 835
    .line 836
    invoke-virtual {v12, v11, v0}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 837
    .line 838
    .line 839
    move/from16 v7, p1

    .line 840
    .line 841
    move-object/from16 v8, p2

    .line 842
    .line 843
    move/from16 v10, p3

    .line 844
    .line 845
    move-object/from16 v0, p4

    .line 846
    .line 847
    move/from16 v6, p5

    .line 848
    .line 849
    move-object/from16 v1, v17

    .line 850
    .line 851
    goto/16 :goto_9

    .line 852
    .line 853
    :cond_b
    move-object/from16 p4, v0

    .line 854
    .line 855
    move/from16 p5, v6

    .line 856
    .line 857
    move-object/from16 p2, v8

    .line 858
    .line 859
    const/4 v0, 0x1

    .line 860
    invoke-virtual {v2, v5, v0}, Lts2;->d(Lgt;Z)Lct2;

    .line 861
    .line 862
    .line 863
    move-result-object v0

    .line 864
    invoke-virtual {v9, v0}, Lqi0;->c(Lct2;)V

    .line 865
    .line 866
    .line 867
    const/4 v6, 0x0

    .line 868
    invoke-virtual {v4, v3, v6}, Lts2;->d(Lgt;Z)Lct2;

    .line 869
    .line 870
    .line 871
    move-result-object v0

    .line 872
    invoke-virtual {v9, v0}, Lqi0;->c(Lct2;)V

    .line 873
    .line 874
    .line 875
    iget-object v0, v15, Lcd0;->Z:Ljava/lang/Object;

    .line 876
    .line 877
    check-cast v0, Lri0;

    .line 878
    .line 879
    invoke-virtual {v0}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 880
    .line 881
    .line 882
    move-result-object v0

    .line 883
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 884
    .line 885
    .line 886
    move-result-object v0

    .line 887
    :goto_b
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 888
    .line 889
    .line 890
    move-result v1

    .line 891
    if-eqz v1, :cond_c

    .line 892
    .line 893
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 894
    .line 895
    .line 896
    move-result-object v1

    .line 897
    move-object/from16 v20, v1

    .line 898
    .line 899
    check-cast v20, Ljava/util/Map$Entry;

    .line 900
    .line 901
    move-object/from16 v18, v2

    .line 902
    .line 903
    move-object/from16 v17, v3

    .line 904
    .line 905
    move-object/from16 v19, v4

    .line 906
    .line 907
    move-object/from16 v16, v5

    .line 908
    .line 909
    invoke-virtual/range {v15 .. v20}, Lcd0;->e(Lgt;Lgt;Lts2;Lts2;Ljava/util/Map$Entry;)V

    .line 910
    .line 911
    .line 912
    invoke-interface/range {v20 .. v20}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 913
    .line 914
    .line 915
    move-result-object v1

    .line 916
    check-cast v1, Lts2;

    .line 917
    .line 918
    move-object/from16 v16, v15

    .line 919
    .line 920
    new-instance v15, Lx00;

    .line 921
    .line 922
    const/16 v22, 0x1

    .line 923
    .line 924
    move-object/from16 v21, v20

    .line 925
    .line 926
    move-object/from16 v20, v19

    .line 927
    .line 928
    move-object/from16 v19, v18

    .line 929
    .line 930
    move-object/from16 v18, v17

    .line 931
    .line 932
    move-object/from16 v17, v5

    .line 933
    .line 934
    invoke-direct/range {v15 .. v22}, Lx00;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 935
    .line 936
    .line 937
    move-object v2, v15

    .line 938
    move-object/from16 v15, v16

    .line 939
    .line 940
    move-object/from16 v16, v17

    .line 941
    .line 942
    move-object/from16 v17, v18

    .line 943
    .line 944
    move-object/from16 v18, v19

    .line 945
    .line 946
    move-object/from16 v19, v20

    .line 947
    .line 948
    invoke-virtual {v1, v2}, Lts2;->a(Ljava/lang/Runnable;)V

    .line 949
    .line 950
    .line 951
    move-object/from16 v5, v16

    .line 952
    .line 953
    move-object/from16 v3, v17

    .line 954
    .line 955
    move-object/from16 v2, v18

    .line 956
    .line 957
    move-object/from16 v4, v19

    .line 958
    .line 959
    goto :goto_b

    .line 960
    :cond_c
    iget-object v0, v15, Lcd0;->Z:Ljava/lang/Object;

    .line 961
    .line 962
    check-cast v0, Lri0;

    .line 963
    .line 964
    new-instance v1, Ljava/util/HashMap;

    .line 965
    .line 966
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 967
    .line 968
    .line 969
    invoke-virtual/range {p2 .. p2}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 970
    .line 971
    .line 972
    move-result-object v2

    .line 973
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 974
    .line 975
    .line 976
    move-result-object v2

    .line 977
    :goto_c
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 978
    .line 979
    .line 980
    move-result v3

    .line 981
    if-eqz v3, :cond_d

    .line 982
    .line 983
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 984
    .line 985
    .line 986
    move-result-object v3

    .line 987
    check-cast v3, Ljava/util/Map$Entry;

    .line 988
    .line 989
    invoke-interface {v3}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 990
    .line 991
    .line 992
    move-result-object v4

    .line 993
    check-cast v4, Lk23;

    .line 994
    .line 995
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 996
    .line 997
    .line 998
    move-result-object v3

    .line 999
    invoke-virtual {v0, v3}, Ljava/util/AbstractMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1000
    .line 1001
    .line 1002
    move-result-object v3

    .line 1003
    check-cast v3, Lts2;

    .line 1004
    .line 1005
    invoke-virtual {v1, v4, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1006
    .line 1007
    .line 1008
    goto :goto_c

    .line 1009
    :cond_d
    move-object/from16 v15, p4

    .line 1010
    .line 1011
    move/from16 v11, p5

    .line 1012
    .line 1013
    invoke-virtual {v15, v14, v11}, Lf83;->x(Lts2;Z)Ljava/util/HashMap;

    .line 1014
    .line 1015
    .line 1016
    move-result-object v0

    .line 1017
    invoke-virtual {v15, v1, v0}, Lf83;->B(Ljava/util/HashMap;Ljava/util/HashMap;)V

    .line 1018
    .line 1019
    .line 1020
    move-object/from16 v13, p0

    .line 1021
    .line 1022
    iget-object v0, v13, Lgq2;->F:Lhk2;

    .line 1023
    .line 1024
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 1025
    .line 1026
    .line 1027
    move-result-object v0

    .line 1028
    iget-object v1, v13, Lgq2;->G:Lhk2;

    .line 1029
    .line 1030
    invoke-virtual {v1}, Lhk2;->b()Llk2;

    .line 1031
    .line 1032
    .line 1033
    move-result-object v1

    .line 1034
    filled-new-array {v0, v1}, [Ljava/lang/Object;

    .line 1035
    .line 1036
    .line 1037
    move-result-object v0

    .line 1038
    new-instance v1, Ljava/util/ArrayList;

    .line 1039
    .line 1040
    const/4 v2, 0x2

    .line 1041
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 1042
    .line 1043
    .line 1044
    move v12, v6

    .line 1045
    :goto_d
    if-ge v12, v2, :cond_e

    .line 1046
    .line 1047
    aget-object v3, v0, v12

    .line 1048
    .line 1049
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1050
    .line 1051
    .line 1052
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1053
    .line 1054
    .line 1055
    add-int/lit8 v12, v12, 0x1

    .line 1056
    .line 1057
    goto :goto_d

    .line 1058
    :cond_e
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 1059
    .line 1060
    .line 1061
    move-result-object v0

    .line 1062
    :goto_e
    invoke-virtual {v13, v0}, Lk23;->H(Ljava/util/List;)V

    .line 1063
    .line 1064
    .line 1065
    return-void
.end method

.method public final h(ZLp33;)Lm33;
    .locals 3

    .line 1
    iget-object v0, p0, Lgq2;->v:Lhq2;

    .line 2
    .line 3
    invoke-interface {v0}, Lm33;->w()Lo33;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    const/4 v2, 0x1

    .line 8
    invoke-interface {p2, v1, v2}, Lp33;->a(Lo33;I)Lb50;

    .line 9
    .line 10
    .line 11
    move-result-object p2

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    iget-object p1, v0, Lhq2;->W:Li02;

    .line 15
    .line 16
    invoke-static {p2, p1}, Lb50;->t(Lb50;Lb50;)Li02;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    :cond_0
    if-nez p2, :cond_1

    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return-object p0

    .line 24
    :cond_1
    invoke-virtual {p0, p2}, Lgq2;->o(Lb50;)Ll33;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    check-cast p0, Lxp;

    .line 29
    .line 30
    invoke-virtual {p0}, Lxp;->h()Lm33;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public final m(Ldt;)Ljava/util/Set;
    .locals 2

    .line 1
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 2
    .line 3
    iget-object p0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/util/HashSet;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-object v1

    .line 13
    :cond_0
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    :cond_1
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_3

    .line 22
    .line 23
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    check-cast v0, Lk23;

    .line 28
    .line 29
    invoke-virtual {v0, p1}, Lk23;->m(Ldt;)Ljava/util/Set;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    if-eqz v0, :cond_1

    .line 34
    .line 35
    if-nez v1, :cond_2

    .line 36
    .line 37
    new-instance v1, Ljava/util/HashSet;

    .line 38
    .line 39
    invoke-direct {v1, v0}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_2
    invoke-interface {v1, v0}, Ljava/util/Set;->retainAll(Ljava/util/Collection;)Z

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_3
    return-object v1
.end method

.method public final n()Ljava/util/Set;
    .locals 1

    .line 1
    new-instance p0, Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/HashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {p0, v0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    const/4 v0, 0x3

    .line 15
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {p0, v0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    return-object p0
.end method

.method public final o(Lb50;)Ll33;
    .locals 0

    .line 1
    new-instance p0, Lxp;

    .line 2
    .line 3
    invoke-static {p1}, Lcu1;->k(Lb50;)Lcu1;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-direct {p0, p1}, Lxp;-><init>(Lcu1;)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final u()V
    .locals 5

    .line 1
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 2
    .line 3
    iget-object v0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lk23;

    .line 20
    .line 21
    iget-object v2, p0, Lf83;->Y:Ljava/util/HashMap;

    .line 22
    .line 23
    invoke-virtual {v2, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    check-cast v2, Le83;

    .line 28
    .line 29
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    const/4 v3, 0x1

    .line 33
    iget-object v4, p0, Lf83;->a0:Lmw;

    .line 34
    .line 35
    invoke-virtual {v1, v3, v4}, Lk23;->h(ZLp33;)Lm33;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    const/4 v4, 0x0

    .line 40
    invoke-virtual {v1, v2, v4, v4, v3}, Lk23;->b(Lgt;Lgt;Lm33;Lm33;)V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    return-void
.end method

.method public final v()V
    .locals 1

    .line 1
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 2
    .line 3
    iget-object p0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    check-cast v0, Lk23;

    .line 20
    .line 21
    invoke-virtual {v0}, Lk23;->v()V

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    return-void
.end method

.method public final w(Ldt;Ll33;)Lm33;
    .locals 17

    .line 1
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    move-object/from16 v1, p0

    .line 6
    .line 7
    iget-object v1, v1, Lgq2;->w:Lf83;

    .line 8
    .line 9
    iget-object v2, v1, Lf83;->e0:Ljava/util/HashSet;

    .line 10
    .line 11
    iget-object v3, v1, Lf83;->i0:Ljy2;

    .line 12
    .line 13
    iget-object v4, v3, Ljy2;->b0:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v4, Ldt;

    .line 16
    .line 17
    const/16 v5, 0x22

    .line 18
    .line 19
    invoke-interface {v4, v5}, Ldt;->u0(I)Ljava/util/List;

    .line 20
    .line 21
    .line 22
    move-result-object v6

    .line 23
    const/4 v7, 0x0

    .line 24
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object v8

    .line 28
    iget-object v9, v3, Ljy2;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v9, Ljava/util/HashSet;

    .line 31
    .line 32
    invoke-virtual {v9}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object v10

    .line 36
    :cond_0
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 37
    .line 38
    .line 39
    move-result v11

    .line 40
    const/4 v12, 0x0

    .line 41
    const/4 v13, 0x1

    .line 42
    if-eqz v11, :cond_1

    .line 43
    .line 44
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v11

    .line 48
    check-cast v11, Lm33;

    .line 49
    .line 50
    sget-object v14, Lm33;->O:Lce;

    .line 51
    .line 52
    sget-object v15, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 53
    .line 54
    invoke-interface {v11, v14, v15}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v14

    .line 58
    check-cast v14, Ljava/lang/Boolean;

    .line 59
    .line 60
    invoke-virtual {v14}, Ljava/lang/Boolean;->booleanValue()Z

    .line 61
    .line 62
    .line 63
    move-result v14

    .line 64
    if-nez v14, :cond_0

    .line 65
    .line 66
    instance-of v14, v11, Lrc1;

    .line 67
    .line 68
    if-eqz v14, :cond_0

    .line 69
    .line 70
    check-cast v11, Lrc1;

    .line 71
    .line 72
    sget-object v14, Lrc1;->y:Lce;

    .line 73
    .line 74
    invoke-interface {v11, v14, v12}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v11

    .line 78
    check-cast v11, Lde2;

    .line 79
    .line 80
    if-eqz v11, :cond_0

    .line 81
    .line 82
    iget-boolean v11, v11, Lde2;->d:Z

    .line 83
    .line 84
    if-ne v11, v13, :cond_0

    .line 85
    .line 86
    new-instance v10, Ljava/util/ArrayList;

    .line 87
    .line 88
    invoke-direct {v10, v6}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 89
    .line 90
    .line 91
    invoke-interface {v4, v5}, Ldt;->c0(I)Ljava/util/List;

    .line 92
    .line 93
    .line 94
    move-result-object v4

    .line 95
    invoke-virtual {v10, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 96
    .line 97
    .line 98
    move-object v6, v10

    .line 99
    :cond_1
    sget-object v4, Lrc1;->x:Lce;

    .line 100
    .line 101
    invoke-virtual {v0, v4, v12}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v4

    .line 105
    check-cast v4, Ljava/util/List;

    .line 106
    .line 107
    if-eqz v4, :cond_4

    .line 108
    .line 109
    invoke-interface {v4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 110
    .line 111
    .line 112
    move-result-object v4

    .line 113
    :cond_2
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 114
    .line 115
    .line 116
    move-result v6

    .line 117
    if-eqz v6, :cond_3

    .line 118
    .line 119
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v6

    .line 123
    check-cast v6, Landroid/util/Pair;

    .line 124
    .line 125
    iget-object v10, v6, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 126
    .line 127
    check-cast v10, Ljava/lang/Integer;

    .line 128
    .line 129
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 130
    .line 131
    .line 132
    move-result-object v11

    .line 133
    invoke-virtual {v10, v11}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v10

    .line 137
    if-eqz v10, :cond_2

    .line 138
    .line 139
    iget-object v4, v6, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 140
    .line 141
    check-cast v4, [Landroid/util/Size;

    .line 142
    .line 143
    invoke-static {v4}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 144
    .line 145
    .line 146
    move-result-object v4

    .line 147
    :goto_0
    move-object v6, v4

    .line 148
    goto :goto_1

    .line 149
    :cond_3
    new-instance v4, Ljava/util/ArrayList;

    .line 150
    .line 151
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 152
    .line 153
    .line 154
    goto :goto_0

    .line 155
    :cond_4
    :goto_1
    iget-object v4, v3, Ljy2;->Y:Ljava/lang/Object;

    .line 156
    .line 157
    check-cast v4, Landroid/util/Rational;

    .line 158
    .line 159
    new-instance v5, Ljava/util/ArrayList;

    .line 160
    .line 161
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 162
    .line 163
    .line 164
    new-instance v10, Ljava/util/HashSet;

    .line 165
    .line 166
    invoke-direct {v10}, Ljava/util/HashSet;-><init>()V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v9}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 170
    .line 171
    .line 172
    move-result-object v11

    .line 173
    :goto_2
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 174
    .line 175
    .line 176
    move-result v14

    .line 177
    if-eqz v14, :cond_5

    .line 178
    .line 179
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v14

    .line 183
    check-cast v14, Lm33;

    .line 184
    .line 185
    invoke-virtual {v3, v14}, Ljy2;->e(Lm33;)Ljava/util/List;

    .line 186
    .line 187
    .line 188
    move-result-object v14

    .line 189
    invoke-interface {v10, v14}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 190
    .line 191
    .line 192
    goto :goto_2

    .line 193
    :cond_5
    invoke-virtual {v10}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 194
    .line 195
    .line 196
    move-result-object v10

    .line 197
    :cond_6
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 198
    .line 199
    .line 200
    move-result v11

    .line 201
    if-eqz v11, :cond_7

    .line 202
    .line 203
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    move-result-object v11

    .line 207
    check-cast v11, Landroid/util/Size;

    .line 208
    .line 209
    sget-object v14, Llb;->a:Landroid/util/Rational;

    .line 210
    .line 211
    sget-object v14, Ldn2;->c:Landroid/util/Size;

    .line 212
    .line 213
    invoke-static {v11, v4, v14}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 214
    .line 215
    .line 216
    move-result v11

    .line 217
    if-nez v11, :cond_6

    .line 218
    .line 219
    iget-object v10, v3, Ljy2;->X:Ljava/lang/Object;

    .line 220
    .line 221
    check-cast v10, Landroid/util/Rational;

    .line 222
    .line 223
    invoke-virtual {v3, v10, v6, v7}, Ljy2;->j(Landroid/util/Rational;Ljava/util/List;Z)Ljava/util/ArrayList;

    .line 224
    .line 225
    .line 226
    move-result-object v10

    .line 227
    invoke-virtual {v5, v10}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 228
    .line 229
    .line 230
    :cond_7
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 231
    .line 232
    .line 233
    move-result v10

    .line 234
    invoke-virtual {v9}, Ljava/util/HashSet;->isEmpty()Z

    .line 235
    .line 236
    .line 237
    move-result v11

    .line 238
    if-eqz v11, :cond_8

    .line 239
    .line 240
    move-object/from16 p0, v12

    .line 241
    .line 242
    goto :goto_5

    .line 243
    :cond_8
    invoke-virtual {v9}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 244
    .line 245
    .line 246
    move-result-object v9

    .line 247
    :goto_3
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 248
    .line 249
    .line 250
    move-result v11

    .line 251
    if-eqz v11, :cond_d

    .line 252
    .line 253
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    move-result-object v11

    .line 257
    check-cast v11, Lm33;

    .line 258
    .line 259
    invoke-virtual {v3, v11}, Ljy2;->e(Lm33;)Ljava/util/List;

    .line 260
    .line 261
    .line 262
    move-result-object v11

    .line 263
    invoke-interface {v11}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 264
    .line 265
    .line 266
    move-result-object v11

    .line 267
    move v14, v7

    .line 268
    move v15, v14

    .line 269
    :goto_4
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 270
    .line 271
    .line 272
    move-result v16

    .line 273
    if-eqz v16, :cond_c

    .line 274
    .line 275
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v16

    .line 279
    move-object/from16 p0, v12

    .line 280
    .line 281
    move-object/from16 v12, v16

    .line 282
    .line 283
    check-cast v12, Landroid/util/Size;

    .line 284
    .line 285
    sget-object v16, Llb;->a:Landroid/util/Rational;

    .line 286
    .line 287
    sget-object v13, Ldn2;->c:Landroid/util/Size;

    .line 288
    .line 289
    invoke-static {v12, v4, v13}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 290
    .line 291
    .line 292
    move-result v12

    .line 293
    if-eqz v12, :cond_9

    .line 294
    .line 295
    const/4 v14, 0x1

    .line 296
    :cond_9
    if-eqz v15, :cond_a

    .line 297
    .line 298
    if-nez v12, :cond_e

    .line 299
    .line 300
    :cond_a
    if-nez v12, :cond_b

    .line 301
    .line 302
    const/4 v15, 0x1

    .line 303
    :cond_b
    move-object/from16 v12, p0

    .line 304
    .line 305
    goto :goto_4

    .line 306
    :cond_c
    move-object/from16 p0, v12

    .line 307
    .line 308
    if-eqz v14, :cond_e

    .line 309
    .line 310
    move-object/from16 v12, p0

    .line 311
    .line 312
    goto :goto_3

    .line 313
    :cond_d
    move-object/from16 p0, v12

    .line 314
    .line 315
    move v10, v7

    .line 316
    :cond_e
    :goto_5
    invoke-virtual {v3, v4, v6, v7}, Ljy2;->j(Landroid/util/Rational;Ljava/util/List;Z)Ljava/util/ArrayList;

    .line 317
    .line 318
    .line 319
    move-result-object v4

    .line 320
    invoke-virtual {v5, v10, v4}, Ljava/util/ArrayList;->addAll(ILjava/util/Collection;)Z

    .line 321
    .line 322
    .line 323
    invoke-virtual {v3, v6, v7}, Ljy2;->i(Ljava/util/List;Z)Ljava/util/ArrayList;

    .line 324
    .line 325
    .line 326
    move-result-object v4

    .line 327
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 328
    .line 329
    .line 330
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 331
    .line 332
    .line 333
    move-result v4

    .line 334
    const-string v9, "ResolutionsMerger"

    .line 335
    .line 336
    if-eqz v4, :cond_f

    .line 337
    .line 338
    const-string v4, "Failed to find a parent resolution that does not result in double-cropping, this might due to camera not supporting 4:3 and 16:9resolutions or a strict ResolutionSelector settings. Starting resolution selection process with resolutions that might have a smaller FOV."

    .line 339
    .line 340
    invoke-static {v9, v4}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 341
    .line 342
    .line 343
    const/4 v4, 0x1

    .line 344
    invoke-virtual {v3, v6, v4}, Ljy2;->i(Ljava/util/List;Z)Ljava/util/ArrayList;

    .line 345
    .line 346
    .line 347
    move-result-object v3

    .line 348
    invoke-virtual {v5, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 349
    .line 350
    .line 351
    :cond_f
    new-instance v3, Ljava/lang/StringBuilder;

    .line 352
    .line 353
    const-string v4, "Parent resolutions: "

    .line 354
    .line 355
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 356
    .line 357
    .line 358
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 359
    .line 360
    .line 361
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 362
    .line 363
    .line 364
    move-result-object v3

    .line 365
    invoke-static {v9, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 366
    .line 367
    .line 368
    sget-object v3, Lrc1;->z:Lce;

    .line 369
    .line 370
    invoke-virtual {v0, v3, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 371
    .line 372
    .line 373
    sget-object v3, Lm33;->I:Lce;

    .line 374
    .line 375
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 376
    .line 377
    .line 378
    move-result-object v4

    .line 379
    move v5, v7

    .line 380
    :goto_6
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 381
    .line 382
    .line 383
    move-result v6

    .line 384
    if-eqz v6, :cond_10

    .line 385
    .line 386
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 387
    .line 388
    .line 389
    move-result-object v6

    .line 390
    check-cast v6, Lm33;

    .line 391
    .line 392
    sget-object v9, Lm33;->I:Lce;

    .line 393
    .line 394
    invoke-interface {v6, v9, v8}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 395
    .line 396
    .line 397
    move-result-object v6

    .line 398
    check-cast v6, Ljava/lang/Integer;

    .line 399
    .line 400
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 401
    .line 402
    .line 403
    move-result v6

    .line 404
    invoke-static {v5, v6}, Ljava/lang/Math;->max(II)I

    .line 405
    .line 406
    .line 407
    move-result v5

    .line 408
    goto :goto_6

    .line 409
    :cond_10
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 410
    .line 411
    .line 412
    move-result-object v4

    .line 413
    invoke-virtual {v0, v3, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 414
    .line 415
    .line 416
    new-instance v3, Ljava/util/ArrayList;

    .line 417
    .line 418
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 419
    .line 420
    .line 421
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 422
    .line 423
    .line 424
    move-result-object v4

    .line 425
    :goto_7
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 426
    .line 427
    .line 428
    move-result v5

    .line 429
    if-eqz v5, :cond_11

    .line 430
    .line 431
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 432
    .line 433
    .line 434
    move-result-object v5

    .line 435
    check-cast v5, Lm33;

    .line 436
    .line 437
    invoke-interface {v5}, Lpc1;->l()Lzi0;

    .line 438
    .line 439
    .line 440
    move-result-object v5

    .line 441
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 442
    .line 443
    .line 444
    goto :goto_7

    .line 445
    :cond_11
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 446
    .line 447
    .line 448
    move-result v4

    .line 449
    if-eqz v4, :cond_12

    .line 450
    .line 451
    const/4 v12, 0x1

    .line 452
    goto/16 :goto_b

    .line 453
    .line 454
    :cond_12
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 455
    .line 456
    .line 457
    move-result-object v4

    .line 458
    check-cast v4, Lzi0;

    .line 459
    .line 460
    iget v5, v4, Lzi0;->a:I

    .line 461
    .line 462
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 463
    .line 464
    .line 465
    move-result-object v5

    .line 466
    iget v4, v4, Lzi0;->b:I

    .line 467
    .line 468
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 469
    .line 470
    .line 471
    move-result-object v4

    .line 472
    move-object v6, v5

    .line 473
    move-object v5, v4

    .line 474
    const/4 v4, 0x1

    .line 475
    :goto_8
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 476
    .line 477
    .line 478
    move-result v9

    .line 479
    if-ge v4, v9, :cond_1a

    .line 480
    .line 481
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 482
    .line 483
    .line 484
    move-result-object v9

    .line 485
    check-cast v9, Lzi0;

    .line 486
    .line 487
    iget v10, v9, Lzi0;->a:I

    .line 488
    .line 489
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 490
    .line 491
    .line 492
    move-result-object v10

    .line 493
    const/16 v11, 0x3e9

    .line 494
    .line 495
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 496
    .line 497
    .line 498
    move-result-object v11

    .line 499
    const/4 v12, 0x1

    .line 500
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 501
    .line 502
    .line 503
    move-result-object v13

    .line 504
    const/4 v14, 0x2

    .line 505
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 506
    .line 507
    .line 508
    move-result-object v14

    .line 509
    invoke-virtual {v6, v8}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 510
    .line 511
    .line 512
    move-result v15

    .line 513
    if-nez v15, :cond_13

    .line 514
    .line 515
    invoke-virtual {v10, v8}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 516
    .line 517
    .line 518
    move-result v15

    .line 519
    if-nez v15, :cond_16

    .line 520
    .line 521
    invoke-virtual {v6, v14}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 522
    .line 523
    .line 524
    move-result v15

    .line 525
    if-eqz v15, :cond_14

    .line 526
    .line 527
    invoke-virtual {v10, v13}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 528
    .line 529
    .line 530
    move-result v15

    .line 531
    if-nez v15, :cond_14

    .line 532
    .line 533
    invoke-virtual {v10, v11}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 534
    .line 535
    .line 536
    move-result v15

    .line 537
    if-nez v15, :cond_14

    .line 538
    .line 539
    :cond_13
    move-object v6, v10

    .line 540
    goto :goto_9

    .line 541
    :cond_14
    invoke-virtual {v10, v14}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 542
    .line 543
    .line 544
    move-result v14

    .line 545
    if-eqz v14, :cond_15

    .line 546
    .line 547
    invoke-virtual {v6, v13}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 548
    .line 549
    .line 550
    move-result v13

    .line 551
    if-nez v13, :cond_15

    .line 552
    .line 553
    invoke-virtual {v6, v11}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 554
    .line 555
    .line 556
    move-result v11

    .line 557
    if-eqz v11, :cond_16

    .line 558
    .line 559
    :cond_15
    invoke-virtual {v6, v10}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 560
    .line 561
    .line 562
    move-result v10

    .line 563
    if-nez v10, :cond_16

    .line 564
    .line 565
    move-object/from16 v6, p0

    .line 566
    .line 567
    :cond_16
    :goto_9
    iget v9, v9, Lzi0;->b:I

    .line 568
    .line 569
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 570
    .line 571
    .line 572
    move-result-object v9

    .line 573
    invoke-virtual {v5, v8}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 574
    .line 575
    .line 576
    move-result v10

    .line 577
    if-eqz v10, :cond_17

    .line 578
    .line 579
    move-object v5, v9

    .line 580
    goto :goto_a

    .line 581
    :cond_17
    invoke-virtual {v9, v8}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 582
    .line 583
    .line 584
    move-result v10

    .line 585
    if-nez v10, :cond_18

    .line 586
    .line 587
    invoke-virtual {v5, v9}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 588
    .line 589
    .line 590
    move-result v9

    .line 591
    if-nez v9, :cond_18

    .line 592
    .line 593
    move-object/from16 v5, p0

    .line 594
    .line 595
    :cond_18
    :goto_a
    if-eqz v6, :cond_19

    .line 596
    .line 597
    if-eqz v5, :cond_19

    .line 598
    .line 599
    add-int/lit8 v4, v4, 0x1

    .line 600
    .line 601
    goto :goto_8

    .line 602
    :cond_19
    :goto_b
    move-object/from16 v3, p0

    .line 603
    .line 604
    goto :goto_c

    .line 605
    :cond_1a
    const/4 v12, 0x1

    .line 606
    new-instance v3, Lzi0;

    .line 607
    .line 608
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 609
    .line 610
    .line 611
    move-result v4

    .line 612
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 613
    .line 614
    .line 615
    move-result v5

    .line 616
    invoke-direct {v3, v4, v5}, Lzi0;-><init>(II)V

    .line 617
    .line 618
    .line 619
    :goto_c
    if-eqz v3, :cond_22

    .line 620
    .line 621
    sget-object v4, Lpc1;->p:Lce;

    .line 622
    .line 623
    invoke-virtual {v0, v4, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 624
    .line 625
    .line 626
    sget-object v3, Lm33;->K:Lce;

    .line 627
    .line 628
    sget-object v4, Lqf;->h:Landroid/util/Range;

    .line 629
    .line 630
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 631
    .line 632
    .line 633
    move-result-object v2

    .line 634
    :goto_d
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 635
    .line 636
    .line 637
    move-result v5

    .line 638
    if-eqz v5, :cond_1c

    .line 639
    .line 640
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 641
    .line 642
    .line 643
    move-result-object v5

    .line 644
    check-cast v5, Lm33;

    .line 645
    .line 646
    sget-object v6, Lm33;->K:Lce;

    .line 647
    .line 648
    invoke-interface {v5, v6, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 649
    .line 650
    .line 651
    move-result-object v5

    .line 652
    check-cast v5, Landroid/util/Range;

    .line 653
    .line 654
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 655
    .line 656
    .line 657
    sget-object v6, Lqf;->h:Landroid/util/Range;

    .line 658
    .line 659
    invoke-virtual {v6, v4}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 660
    .line 661
    .line 662
    move-result v6

    .line 663
    if-eqz v6, :cond_1b

    .line 664
    .line 665
    move-object v4, v5

    .line 666
    goto :goto_d

    .line 667
    :cond_1b
    :try_start_0
    invoke-virtual {v4, v5}, Landroid/util/Range;->intersect(Landroid/util/Range;)Landroid/util/Range;

    .line 668
    .line 669
    .line 670
    move-result-object v4
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 671
    goto :goto_d

    .line 672
    :catch_0
    new-instance v2, Ljava/lang/StringBuilder;

    .line 673
    .line 674
    const-string v6, "No intersected frame rate can be found from the target frame rate settings of the UseCases! Resolved: "

    .line 675
    .line 676
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 677
    .line 678
    .line 679
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 680
    .line 681
    .line 682
    const-string v6, " <<>> "

    .line 683
    .line 684
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 685
    .line 686
    .line 687
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 688
    .line 689
    .line 690
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 691
    .line 692
    .line 693
    move-result-object v2

    .line 694
    const-string v6, "VirtualCameraAdapter"

    .line 695
    .line 696
    invoke-static {v6, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 697
    .line 698
    .line 699
    invoke-virtual {v4, v5}, Landroid/util/Range;->extend(Landroid/util/Range;)Landroid/util/Range;

    .line 700
    .line 701
    .line 702
    move-result-object v4

    .line 703
    :cond_1c
    invoke-virtual {v0, v3, v4}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 704
    .line 705
    .line 706
    iget-object v2, v1, Lf83;->W:Ljava/util/HashSet;

    .line 707
    .line 708
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 709
    .line 710
    .line 711
    move-result-object v2

    .line 712
    :cond_1d
    :goto_e
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 713
    .line 714
    .line 715
    move-result v3

    .line 716
    if-eqz v3, :cond_20

    .line 717
    .line 718
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 719
    .line 720
    .line 721
    move-result-object v3

    .line 722
    check-cast v3, Lk23;

    .line 723
    .line 724
    iget-object v4, v1, Lf83;->f0:Ljava/util/HashMap;

    .line 725
    .line 726
    invoke-virtual {v4, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 727
    .line 728
    .line 729
    move-result-object v3

    .line 730
    check-cast v3, Lm33;

    .line 731
    .line 732
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 733
    .line 734
    .line 735
    invoke-interface {v3}, Lm33;->x()I

    .line 736
    .line 737
    .line 738
    move-result v4

    .line 739
    if-eqz v4, :cond_1e

    .line 740
    .line 741
    sget-object v4, Lm33;->R:Lce;

    .line 742
    .line 743
    invoke-interface {v3}, Lm33;->x()I

    .line 744
    .line 745
    .line 746
    move-result v5

    .line 747
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 748
    .line 749
    .line 750
    move-result-object v5

    .line 751
    invoke-virtual {v0, v4, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 752
    .line 753
    .line 754
    :cond_1e
    invoke-interface {v3}, Lm33;->B()I

    .line 755
    .line 756
    .line 757
    move-result v4

    .line 758
    if-eqz v4, :cond_1f

    .line 759
    .line 760
    sget-object v4, Lm33;->Q:Lce;

    .line 761
    .line 762
    invoke-interface {v3}, Lm33;->B()I

    .line 763
    .line 764
    .line 765
    move-result v5

    .line 766
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 767
    .line 768
    .line 769
    move-result-object v5

    .line 770
    invoke-virtual {v0, v4, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 771
    .line 772
    .line 773
    :cond_1f
    if-nez v7, :cond_1d

    .line 774
    .line 775
    sget-object v4, Lm33;->N:Lce;

    .line 776
    .line 777
    sget-object v5, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 778
    .line 779
    invoke-interface {v3, v4, v5}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 780
    .line 781
    .line 782
    move-result-object v3

    .line 783
    check-cast v3, Ljava/lang/Boolean;

    .line 784
    .line 785
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 786
    .line 787
    .line 788
    move-result v3

    .line 789
    if-eqz v3, :cond_1d

    .line 790
    .line 791
    move v7, v12

    .line 792
    goto :goto_e

    .line 793
    :cond_20
    if-eqz v7, :cond_21

    .line 794
    .line 795
    sget-object v1, Lm33;->N:Lce;

    .line 796
    .line 797
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 798
    .line 799
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 800
    .line 801
    .line 802
    :cond_21
    invoke-interface/range {p2 .. p2}, Ll33;->h()Lm33;

    .line 803
    .line 804
    .line 805
    move-result-object v0

    .line 806
    return-object v0

    .line 807
    :cond_22
    const-string v0, "Failed to merge child dynamic ranges, can not find a dynamic range that satisfies all children."

    .line 808
    .line 809
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 810
    .line 811
    .line 812
    return-object p0
.end method

.method public final y()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lk23;->a:Z

    .line 3
    .line 4
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 5
    .line 6
    iget-object p0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Lk23;

    .line 23
    .line 24
    invoke-virtual {v0}, Lk23;->y()V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    return-void
.end method

.method public final z()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lk23;->a:Z

    .line 3
    .line 4
    iget-object p0, p0, Lgq2;->w:Lf83;

    .line 5
    .line 6
    iget-object p0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Lk23;

    .line 23
    .line 24
    invoke-virtual {v0}, Lk23;->z()V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    return-void
.end method
