.class public final Lq22;
.super Lr;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final t:Lmj3;

.field public final u:Ljq1;

.field public v:Lbj;

.field public w:Ljr2;

.field public x:Z

.field public y:Lld1;

.field public z:Lld1;


# direct methods
.method public constructor <init>(Landroid/content/res/Resources;Lcd0;Liw1;Ljb0;Lg13;Ljq1;)V
    .locals 0

    .line 1
    invoke-direct {p0, p2, p5}, Lr;-><init>(Lcd0;Lg13;)V

    .line 2
    .line 3
    .line 4
    new-instance p2, Lmj3;

    .line 5
    .line 6
    invoke-direct {p2, p1, p3, p4}, Lmj3;-><init>(Landroid/content/res/Resources;Liw1;Ljb0;)V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lq22;->t:Lmj3;

    .line 10
    .line 11
    iput-object p6, p0, Lq22;->u:Ljq1;

    .line 12
    .line 13
    return-void
.end method

.method public static p(Landroid/graphics/drawable/Drawable;)Lzh2;
    .locals 3

    .line 1
    if-eqz p0, :cond_3

    .line 2
    .line 3
    instance-of v0, p0, Lzh2;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p0, Lzh2;

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    instance-of v0, p0, Lmh0;

    .line 11
    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    check-cast p0, Lmh0;

    .line 15
    .line 16
    invoke-interface {p0}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-static {p0}, Lq22;->p(Landroid/graphics/drawable/Drawable;)Lzh2;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :cond_1
    instance-of v0, p0, Lkq0;

    .line 26
    .line 27
    if-eqz v0, :cond_3

    .line 28
    .line 29
    check-cast p0, Lkq0;

    .line 30
    .line 31
    iget-object v0, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    array-length v0, v0

    .line 34
    const/4 v1, 0x0

    .line 35
    :goto_0
    if-ge v1, v0, :cond_3

    .line 36
    .line 37
    invoke-virtual {p0, v1}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    invoke-static {v2}, Lq22;->p(Landroid/graphics/drawable/Drawable;)Lzh2;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    if-eqz v2, :cond_2

    .line 46
    .line 47
    return-object v2

    .line 48
    :cond_2
    add-int/lit8 v1, v1, 0x1

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_3
    const/4 p0, 0x0

    .line 52
    return-object p0
.end method


# virtual methods
.method public final b(Ljava/lang/Object;)Landroid/graphics/drawable/Drawable;
    .locals 2

    .line 1
    check-cast p1, Lx10;

    .line 2
    .line 3
    const-string v0, "Unrecognized image class: "

    .line 4
    .line 5
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 6
    .line 7
    .line 8
    invoke-static {p1}, Lx10;->s(Lx10;)Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-static {v1}, Llv3;->f(Z)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Lu10;

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Lq22;->q(Lu10;)V

    .line 22
    .line 23
    .line 24
    iget-object p0, p0, Lq22;->t:Lmj3;

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Lmj3;->o(Lu10;)Landroid/graphics/drawable/Drawable;

    .line 27
    .line 28
    .line 29
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    if-eqz p0, :cond_0

    .line 31
    .line 32
    invoke-static {}, Lqy0;->c()V

    .line 33
    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_0
    :try_start_1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 37
    .line 38
    new-instance v1, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    :catchall_0
    move-exception p0

    .line 55
    invoke-static {}, Lqy0;->c()V

    .line 56
    .line 57
    .line 58
    throw p0
.end method

.method public final q(Lu10;)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lq22;->x:Z

    .line 2
    .line 3
    if-eqz v0, :cond_6

    .line 4
    .line 5
    iget-object v0, p0, Lr;->g:Lta0;

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    new-instance v0, Lta0;

    .line 10
    .line 11
    invoke-direct {v0}, Lta0;-><init>()V

    .line 12
    .line 13
    .line 14
    new-instance v1, Lqc1;

    .line 15
    .line 16
    invoke-direct {v1, v0}, Lqc1;-><init>(Lta0;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, v1}, Lr;->a(Lw60;)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lr;->g:Lta0;

    .line 23
    .line 24
    iget-object v1, p0, Lr;->f:Lm01;

    .line 25
    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    iget-object v1, v1, Lm01;->d:Lbg2;

    .line 29
    .line 30
    iput-object v0, v1, Lbg2;->W:Lta0;

    .line 31
    .line 32
    invoke-virtual {v1}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 33
    .line 34
    .line 35
    :cond_0
    iget-object v0, p0, Lr;->g:Lta0;

    .line 36
    .line 37
    if-eqz v0, :cond_6

    .line 38
    .line 39
    iget-object v1, p0, Lr;->h:Ljava/lang/String;

    .line 40
    .line 41
    if-nez v1, :cond_1

    .line 42
    .line 43
    const-string v1, "none"

    .line 44
    .line 45
    :cond_1
    iput-object v1, v0, Lta0;->a:Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 48
    .line 49
    .line 50
    iget-object v1, p0, Lr;->f:Lm01;

    .line 51
    .line 52
    const/4 v2, 0x0

    .line 53
    if-eqz v1, :cond_2

    .line 54
    .line 55
    iget-object v1, v1, Lm01;->d:Lbg2;

    .line 56
    .line 57
    invoke-static {v1}, Lq22;->p(Landroid/graphics/drawable/Drawable;)Lzh2;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    if-eqz v1, :cond_2

    .line 62
    .line 63
    iget-object v1, v1, Lzh2;->W:Lbi2;

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_2
    move-object v1, v2

    .line 67
    :goto_0
    iput-object v1, v0, Lta0;->e:Lbi2;

    .line 68
    .line 69
    iget-object p0, p0, Lr;->i:Ljava/lang/Object;

    .line 70
    .line 71
    if-eqz p0, :cond_3

    .line 72
    .line 73
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v2

    .line 77
    :cond_3
    if-eqz v2, :cond_4

    .line 78
    .line 79
    const-string p0, "cc"

    .line 80
    .line 81
    iget-object v1, v0, Lta0;->f:Ljava/util/HashMap;

    .line 82
    .line 83
    invoke-virtual {v1, p0, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    :cond_4
    if-eqz p1, :cond_5

    .line 87
    .line 88
    invoke-interface {p1}, Lu10;->b()I

    .line 89
    .line 90
    .line 91
    move-result p0

    .line 92
    invoke-interface {p1}, Lu10;->a()I

    .line 93
    .line 94
    .line 95
    move-result v1

    .line 96
    iput p0, v0, Lta0;->b:I

    .line 97
    .line 98
    iput v1, v0, Lta0;->c:I

    .line 99
    .line 100
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 101
    .line 102
    .line 103
    invoke-interface {p1}, Lu10;->d0()I

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    iput p0, v0, Lta0;->d:I

    .line 108
    .line 109
    return-void

    .line 110
    :cond_5
    invoke-virtual {v0}, Lta0;->b()V

    .line 111
    .line 112
    .line 113
    :cond_6
    return-void
.end method

.method public final r(Luh0;)V
    .locals 4

    .line 1
    sget-object v0, Lgq0;->a:Lgw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x2

    .line 7
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    iget-object v1, p0, Lr;->h:Ljava/lang/String;

    .line 22
    .line 23
    sget-object v2, Lr;->s:Ljava/lang/Class;

    .line 24
    .line 25
    const-string v3, "controller %x %s: setHierarchy: %s"

    .line 26
    .line 27
    invoke-static {v2, v3, v0, v1, p1}, Lgq0;->q(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    if-eqz p1, :cond_1

    .line 31
    .line 32
    sget-object v0, Lsh0;->W:Lsh0;

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_1
    sget-object v0, Lsh0;->X:Lsh0;

    .line 36
    .line 37
    :goto_0
    iget-object v1, p0, Lr;->a:Lth0;

    .line 38
    .line 39
    invoke-virtual {v1, v0}, Lth0;->a(Lsh0;)V

    .line 40
    .line 41
    .line 42
    iget-boolean v0, p0, Lr;->k:Z

    .line 43
    .line 44
    if-eqz v0, :cond_2

    .line 45
    .line 46
    iget-object v0, p0, Lr;->b:Lcd0;

    .line 47
    .line 48
    invoke-virtual {v0, p0}, Lcd0;->c(Lr;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Lr;->m()V

    .line 52
    .line 53
    .line 54
    :cond_2
    iget-object v0, p0, Lr;->f:Lm01;

    .line 55
    .line 56
    const/4 v1, 0x0

    .line 57
    if-eqz v0, :cond_3

    .line 58
    .line 59
    iget-object v0, v0, Lm01;->d:Lbg2;

    .line 60
    .line 61
    iput-object v1, v0, Lbg2;->W:Lta0;

    .line 62
    .line 63
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 64
    .line 65
    .line 66
    iput-object v1, p0, Lr;->f:Lm01;

    .line 67
    .line 68
    :cond_3
    if-eqz p1, :cond_5

    .line 69
    .line 70
    instance-of v0, p1, Lm01;

    .line 71
    .line 72
    if-eqz v0, :cond_4

    .line 73
    .line 74
    check-cast p1, Lm01;

    .line 75
    .line 76
    iput-object p1, p0, Lr;->f:Lm01;

    .line 77
    .line 78
    iget-object v0, p0, Lr;->g:Lta0;

    .line 79
    .line 80
    iget-object p1, p1, Lm01;->d:Lbg2;

    .line 81
    .line 82
    iput-object v0, p1, Lbg2;->W:Lta0;

    .line 83
    .line 84
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 85
    .line 86
    .line 87
    goto :goto_1

    .line 88
    :cond_4
    invoke-static {}, Lp42;->a()V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :cond_5
    :goto_1
    invoke-virtual {p0, v1}, Lq22;->q(Lu10;)V

    .line 93
    .line 94
    .line 95
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "super"

    .line 6
    .line 7
    invoke-super {p0}, Lr;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v2, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string v1, "dataSourceSupplier"

    .line 15
    .line 16
    iget-object p0, p0, Lq22;->w:Ljr2;

    .line 17
    .line 18
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method
