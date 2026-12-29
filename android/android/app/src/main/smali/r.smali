.class public abstract Lr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrh0;


# static fields
.field public static final q:Ljava/util/Map;

.field public static final r:Ljava/util/Map;

.field public static final s:Ljava/lang/Class;


# instance fields
.field public final a:Lth0;

.field public final b:Lcd0;

.field public final c:Lg13;

.field public d:Lw60;

.field public final e:Ljv0;

.field public f:Lm01;

.field public g:Lta0;

.field public h:Ljava/lang/String;

.field public i:Ljava/lang/Object;

.field public j:Z

.field public k:Z

.field public l:Z

.field public m:Lp90;

.field public n:Ljava/lang/Object;

.field public o:Z

.field public p:Landroid/graphics/drawable/Drawable;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    const-string v0, "component_tag"

    .line 2
    .line 3
    const-string v1, "drawee"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sput-object v0, Lr;->q:Ljava/util/Map;

    .line 10
    .line 11
    const-string v0, "origin_sub"

    .line 12
    .line 13
    const-string v1, "shortcut"

    .line 14
    .line 15
    const-string v2, "origin"

    .line 16
    .line 17
    const-string v3, "memory_bitmap"

    .line 18
    .line 19
    invoke-static {v2, v3, v0, v1}, Lbe1;->c(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    sput-object v0, Lr;->r:Ljava/util/Map;

    .line 24
    .line 25
    const-class v0, Lr;

    .line 26
    .line 27
    sput-object v0, Lr;->s:Ljava/lang/Class;

    .line 28
    .line 29
    return-void
.end method

.method public constructor <init>(Lcd0;Lg13;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-boolean v0, Lth0;->c:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    new-instance v0, Lth0;

    .line 9
    .line 10
    invoke-direct {v0}, Lth0;-><init>()V

    .line 11
    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    sget-object v0, Lth0;->b:Lth0;

    .line 15
    .line 16
    :goto_0
    iput-object v0, p0, Lr;->a:Lth0;

    .line 17
    .line 18
    new-instance v0, Ljv0;

    .line 19
    .line 20
    invoke-direct {v0}, Ljv0;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lr;->e:Ljv0;

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    iput-boolean v0, p0, Lr;->o:Z

    .line 27
    .line 28
    iput-object p1, p0, Lr;->b:Lcd0;

    .line 29
    .line 30
    iput-object p2, p0, Lr;->c:Lg13;

    .line 31
    .line 32
    const/4 p1, 0x0

    .line 33
    invoke-virtual {p0, p1, p1}, Lr;->f(Ljava/lang/Object;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public final a(Lw60;)V
    .locals 2

    .line 1
    const-string v0, "Controller listener cannot be null"

    .line 2
    .line 3
    invoke-static {p1, v0}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lr;->d:Lw60;

    .line 7
    .line 8
    instance-of v1, v0, Lq;

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Lq;

    .line 13
    .line 14
    invoke-virtual {v0, p1}, Lkv0;->a(Lw60;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-static {}, Lqy0;->c()V

    .line 21
    .line 22
    .line 23
    new-instance v1, Lq;

    .line 24
    .line 25
    invoke-direct {v1}, Lkv0;-><init>()V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, v0}, Lkv0;->a(Lw60;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1, p1}, Lkv0;->a(Lw60;)V

    .line 32
    .line 33
    .line 34
    invoke-static {}, Lqy0;->c()V

    .line 35
    .line 36
    .line 37
    iput-object v1, p0, Lr;->d:Lw60;

    .line 38
    .line 39
    return-void

    .line 40
    :cond_1
    iput-object p1, p0, Lr;->d:Lw60;

    .line 41
    .line 42
    return-void
.end method

.method public abstract b(Ljava/lang/Object;)Landroid/graphics/drawable/Drawable;
.end method

.method public final c()Lw60;
    .locals 0

    .line 1
    iget-object p0, p0, Lr;->d:Lw60;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    sget-object p0, Lfh;->W:Lfh;

    .line 6
    .line 7
    :cond_0
    return-object p0
.end method

.method public final d(Ljava/lang/Object;)Loc1;
    .locals 3

    .line 1
    check-cast p1, Lx10;

    .line 2
    .line 3
    invoke-static {p1}, Lx10;->s(Lx10;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    invoke-static {p0}, Llv3;->f(Z)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lu10;

    .line 15
    .line 16
    check-cast p0, Lch;

    .line 17
    .line 18
    iget-object p1, p0, Lch;->X:Loc1;

    .line 19
    .line 20
    if-nez p1, :cond_0

    .line 21
    .line 22
    new-instance p1, Loc1;

    .line 23
    .line 24
    invoke-interface {p0}, Lu10;->b()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    invoke-interface {p0}, Lu10;->a()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-interface {p0}, Lu10;->d0()I

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0}, Lch;->L()Lce1;

    .line 36
    .line 37
    .line 38
    iget-object v2, p0, Lch;->W:Ljava/util/HashMap;

    .line 39
    .line 40
    invoke-direct {p1, v0, v1, v2}, Loc1;-><init>(IILjava/util/HashMap;)V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lch;->X:Loc1;

    .line 44
    .line 45
    :cond_0
    return-object p1
.end method

.method public final e()Lm01;
    .locals 1

    .line 1
    iget-object v0, p0, Lr;->f:Lm01;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    const-string v0, "mSettableDraweeHierarchy is null; Caller context: "

    .line 7
    .line 8
    iget-object p0, p0, Lr;->i:Ljava/lang/Object;

    .line 9
    .line 10
    invoke-static {p0, v0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return-object p0
.end method

.method public final declared-synchronized f(Ljava/lang/Object;Ljava/lang/String;)V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 3
    .line 4
    .line 5
    iget-object v0, p0, Lr;->a:Lth0;

    .line 6
    .line 7
    sget-object v1, Lsh0;->b0:Lsh0;

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 10
    .line 11
    .line 12
    iget-boolean v0, p0, Lr;->o:Z

    .line 13
    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    iget-object v0, p0, Lr;->b:Lcd0;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {v0, p0}, Lcd0;->c(Lr;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    const/4 v0, 0x0

    .line 24
    iput-boolean v0, p0, Lr;->j:Z

    .line 25
    .line 26
    invoke-virtual {p0}, Lr;->n()V

    .line 27
    .line 28
    .line 29
    iget-object v0, p0, Lr;->d:Lw60;

    .line 30
    .line 31
    instance-of v1, v0, Lq;

    .line 32
    .line 33
    const/4 v2, 0x0

    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    check-cast v0, Lq;

    .line 37
    .line 38
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 39
    :try_start_1
    iget-object v1, v0, Lkv0;->W:Ljava/util/ArrayList;

    .line 40
    .line 41
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 42
    .line 43
    .line 44
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 45
    goto :goto_1

    .line 46
    :goto_0
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 47
    :try_start_4
    throw p1

    .line 48
    :catchall_0
    move-exception p1

    .line 49
    goto :goto_0

    .line 50
    :cond_1
    iput-object v2, p0, Lr;->d:Lw60;

    .line 51
    .line 52
    :goto_1
    iget-object v0, p0, Lr;->f:Lm01;

    .line 53
    .line 54
    if-eqz v0, :cond_2

    .line 55
    .line 56
    iget-object v1, v0, Lm01;->f:Lmv0;

    .line 57
    .line 58
    iget-object v3, v0, Lm01;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 59
    .line 60
    invoke-virtual {v1, v3}, Lmv0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0}, Lm01;->g()V

    .line 64
    .line 65
    .line 66
    iget-object v0, p0, Lr;->f:Lm01;

    .line 67
    .line 68
    iget-object v0, v0, Lm01;->d:Lbg2;

    .line 69
    .line 70
    iput-object v2, v0, Lbg2;->W:Lta0;

    .line 71
    .line 72
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 73
    .line 74
    .line 75
    iput-object v2, p0, Lr;->f:Lm01;

    .line 76
    .line 77
    :cond_2
    iput-object v2, p0, Lr;->g:Lta0;

    .line 78
    .line 79
    sget-object v0, Lgq0;->a:Lgw1;

    .line 80
    .line 81
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    const/4 v0, 0x2

    .line 85
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-eqz v0, :cond_3

    .line 90
    .line 91
    sget-object v0, Lr;->s:Ljava/lang/Class;

    .line 92
    .line 93
    const-string v1, "controller %x %s -> %s: initialize"

    .line 94
    .line 95
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    iget-object v3, p0, Lr;->h:Ljava/lang/String;

    .line 104
    .line 105
    invoke-static {v0, v1, v2, v3, p2}, Lgq0;->q(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    :cond_3
    iput-object p2, p0, Lr;->h:Ljava/lang/String;

    .line 109
    .line 110
    iput-object p1, p0, Lr;->i:Ljava/lang/Object;

    .line 111
    .line 112
    invoke-static {}, Lqy0;->c()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 113
    .line 114
    .line 115
    monitor-exit p0

    .line 116
    return-void

    .line 117
    :goto_2
    :try_start_5
    monitor-exit p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 118
    throw p1

    .line 119
    :catchall_1
    move-exception p1

    .line 120
    goto :goto_2
.end method

.method public final g(Ljava/lang/String;Lp90;)Z
    .locals 1

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    iget-object v0, p0, Lr;->m:Lp90;

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    :cond_0
    iget-object v0, p0, Lr;->h:Ljava/lang/String;

    .line 8
    .line 9
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_2

    .line 14
    .line 15
    iget-object p1, p0, Lr;->m:Lp90;

    .line 16
    .line 17
    if-ne p2, p1, :cond_2

    .line 18
    .line 19
    iget-boolean p0, p0, Lr;->k:Z

    .line 20
    .line 21
    if-eqz p0, :cond_2

    .line 22
    .line 23
    :cond_1
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_2
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method public final h(Ljava/lang/String;Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    sget-object v2, Lgq0;->a:Lgw1;

    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    iget-object p0, p0, Lr;->h:Ljava/lang/String;

    .line 22
    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    sget-object v1, Lr;->s:Ljava/lang/Class;

    .line 26
    .line 27
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    filled-new-array {v2, p0, p1, p2}, [Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string p1, "controller %x %s: %s: failure: %s"

    .line 39
    .line 40
    invoke-static {p1, p0}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-static {v1, v0, p0}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 45
    .line 46
    .line 47
    :cond_0
    return-void
.end method

.method public final i(Ljava/lang/Object;Ljava/lang/String;)V
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    sget-object v2, Lgq0;->a:Lgw1;

    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    if-eqz v1, :cond_2

    .line 12
    .line 13
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    iget-object p0, p0, Lr;->h:Ljava/lang/String;

    .line 22
    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-virtual {v3}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    const-string v3, "<null>"

    .line 35
    .line 36
    :goto_0
    check-cast p1, Lx10;

    .line 37
    .line 38
    if-eqz p1, :cond_1

    .line 39
    .line 40
    invoke-virtual {p1}, Lx10;->p()Z

    .line 41
    .line 42
    .line 43
    move-result v4

    .line 44
    if-eqz v4, :cond_1

    .line 45
    .line 46
    iget-object p1, p1, Lx10;->X:Lol2;

    .line 47
    .line 48
    invoke-virtual {p1}, Lol2;->a()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    goto :goto_1

    .line 57
    :cond_1
    const/4 p1, 0x0

    .line 58
    :goto_1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    filled-new-array {v2, p0, p2, v3, p1}, [Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    if-eqz v1, :cond_2

    .line 67
    .line 68
    sget-object p1, Lr;->s:Ljava/lang/Class;

    .line 69
    .line 70
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    invoke-virtual {p1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    const/4 p2, 0x5

    .line 78
    invoke-static {p0, p2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    const-string p2, "controller %x %s: %s: image: %s %x"

    .line 83
    .line 84
    invoke-static {p2, p0}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-static {p1, v0, p0}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 89
    .line 90
    .line 91
    :cond_2
    return-void
.end method

.method public final j()Lg3;
    .locals 3

    .line 1
    iget-object v0, p0, Lr;->f:Lm01;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    invoke-virtual {v0, v1}, Lm01;->e(I)Lmh0;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    instance-of v2, v2, Lzh2;

    .line 11
    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Lm01;->f(I)Lzh2;

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-virtual {v0, v1}, Lm01;->e(I)Lmh0;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    instance-of v2, v2, Lzh2;

    .line 22
    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Lm01;->f(I)Lzh2;

    .line 26
    .line 27
    .line 28
    :cond_1
    iget-object v0, p0, Lr;->f:Lm01;

    .line 29
    .line 30
    if-nez v0, :cond_2

    .line 31
    .line 32
    const/4 v0, 0x0

    .line 33
    goto :goto_0

    .line 34
    :cond_2
    iget-object v0, v0, Lm01;->d:Lbg2;

    .line 35
    .line 36
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    :goto_0
    iget-object p0, p0, Lr;->i:Ljava/lang/Object;

    .line 41
    .line 42
    sget-object v1, Lr;->q:Ljava/util/Map;

    .line 43
    .line 44
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    sget-object v1, Lr;->r:Ljava/util/Map;

    .line 48
    .line 49
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    new-instance v1, Lg3;

    .line 53
    .line 54
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 55
    .line 56
    .line 57
    if-eqz v0, :cond_3

    .line 58
    .line 59
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 60
    .line 61
    .line 62
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 63
    .line 64
    .line 65
    :cond_3
    iput-object p0, v1, Lg3;->a:Ljava/lang/Object;

    .line 66
    .line 67
    return-object v1
.end method

.method public final k(Ljava/lang/String;Lp90;Ljava/lang/Throwable;Z)V
    .locals 3

    .line 1
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lr;->g(Ljava/lang/String;Lp90;)Z

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    const-string p1, "ignore_old_datasource @ onFailure"

    .line 11
    .line 12
    invoke-virtual {p0, p1, p3}, Lr;->h(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 13
    .line 14
    .line 15
    invoke-interface {p2}, Lp90;->close()Z

    .line 16
    .line 17
    .line 18
    invoke-static {}, Lqy0;->c()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    if-eqz p4, :cond_1

    .line 23
    .line 24
    sget-object p1, Lsh0;->i0:Lsh0;

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_1
    sget-object p1, Lsh0;->j0:Lsh0;

    .line 28
    .line 29
    :goto_0
    iget-object p2, p0, Lr;->a:Lth0;

    .line 30
    .line 31
    invoke-virtual {p2, p1}, Lth0;->a(Lsh0;)V

    .line 32
    .line 33
    .line 34
    iget-object p1, p0, Lr;->e:Ljv0;

    .line 35
    .line 36
    if-eqz p4, :cond_4

    .line 37
    .line 38
    const-string p2, "final_failed @ onFailure"

    .line 39
    .line 40
    invoke-virtual {p0, p2, p3}, Lr;->h(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 41
    .line 42
    .line 43
    const/4 p2, 0x0

    .line 44
    iput-object p2, p0, Lr;->m:Lp90;

    .line 45
    .line 46
    const/4 p2, 0x1

    .line 47
    iput-boolean p2, p0, Lr;->l:Z

    .line 48
    .line 49
    iget-object p4, p0, Lr;->f:Lm01;

    .line 50
    .line 51
    if-eqz p4, :cond_3

    .line 52
    .line 53
    iget-object v0, p4, Lm01;->e:Lkq0;

    .line 54
    .line 55
    iget v1, v0, Lkq0;->n0:I

    .line 56
    .line 57
    add-int/2addr v1, p2

    .line 58
    iput v1, v0, Lkq0;->n0:I

    .line 59
    .line 60
    invoke-virtual {p4}, Lm01;->c()V

    .line 61
    .line 62
    .line 63
    const/4 v1, 0x5

    .line 64
    invoke-virtual {v0, v1}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    if-eqz v2, :cond_2

    .line 69
    .line 70
    invoke-virtual {p4, v1}, Lm01;->b(I)V

    .line 71
    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_2
    invoke-virtual {p4, p2}, Lm01;->b(I)V

    .line 75
    .line 76
    .line 77
    :goto_1
    invoke-virtual {v0}, Lkq0;->a()V

    .line 78
    .line 79
    .line 80
    :cond_3
    invoke-virtual {p0}, Lr;->j()Lg3;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 85
    .line 86
    .line 87
    move-result-object p4

    .line 88
    iget-object v0, p0, Lr;->h:Ljava/lang/String;

    .line 89
    .line 90
    invoke-interface {p4, v0, p3}, Lw60;->onFailure(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 91
    .line 92
    .line 93
    iget-object p0, p0, Lr;->h:Ljava/lang/String;

    .line 94
    .line 95
    invoke-virtual {p1, p0, p3, p2}, Ljv0;->a(Ljava/lang/String;Ljava/lang/Throwable;Lg3;)V

    .line 96
    .line 97
    .line 98
    goto :goto_2

    .line 99
    :cond_4
    const-string p2, "intermediate_failed @ onFailure"

    .line 100
    .line 101
    invoke-virtual {p0, p2, p3}, Lr;->h(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 105
    .line 106
    .line 107
    move-result-object p2

    .line 108
    iget-object p4, p0, Lr;->h:Ljava/lang/String;

    .line 109
    .line 110
    invoke-interface {p2, p4, p3}, Lw60;->onIntermediateImageFailed(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 111
    .line 112
    .line 113
    iget-object p0, p0, Lr;->h:Ljava/lang/String;

    .line 114
    .line 115
    invoke-virtual {p1, p0}, Ljv0;->c(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    :goto_2
    invoke-static {}, Lqy0;->c()V

    .line 119
    .line 120
    .line 121
    return-void
.end method

.method public final l(Ljava/lang/String;Lp90;Ljava/lang/Object;FZZZ)V
    .locals 6

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1, p2}, Lr;->g(Ljava/lang/String;Lp90;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const-string p1, "ignore_old_datasource @ onNewResult"

    .line 11
    .line 12
    invoke-virtual {p0, p3, p1}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    check-cast p3, Lx10;

    .line 16
    .line 17
    invoke-static {p3}, Lx10;->j(Lx10;)V

    .line 18
    .line 19
    .line 20
    invoke-interface {p2}, Lp90;->close()Z

    .line 21
    .line 22
    .line 23
    goto/16 :goto_2

    .line 24
    .line 25
    :cond_0
    iget-object v0, p0, Lr;->a:Lth0;

    .line 26
    .line 27
    if-eqz p5, :cond_1

    .line 28
    .line 29
    sget-object v1, Lsh0;->g0:Lsh0;

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    sget-object v1, Lsh0;->h0:Lsh0;

    .line 33
    .line 34
    :goto_0
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 35
    .line 36
    .line 37
    :try_start_1
    invoke-virtual {p0, p3}, Lr;->d(Ljava/lang/Object;)Loc1;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    invoke-virtual {p0, p3}, Lr;->b(Ljava/lang/Object;)Landroid/graphics/drawable/Drawable;

    .line 42
    .line 43
    .line 44
    move-result-object p2
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 45
    :try_start_2
    iget-object v1, p0, Lr;->n:Ljava/lang/Object;

    .line 46
    .line 47
    iput-object p3, p0, Lr;->n:Ljava/lang/Object;

    .line 48
    .line 49
    iput-object p2, p0, Lr;->p:Landroid/graphics/drawable/Drawable;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 50
    .line 51
    iget-object v2, p0, Lr;->e:Ljv0;

    .line 52
    .line 53
    const/4 v3, 0x0

    .line 54
    const-string v4, "release_previous_result @ onNewResult"

    .line 55
    .line 56
    const/high16 v5, 0x3f800000    # 1.0f

    .line 57
    .line 58
    if-eqz p5, :cond_3

    .line 59
    .line 60
    :try_start_3
    const-string p4, "set_final_result @ onNewResult"

    .line 61
    .line 62
    invoke-virtual {p0, p3, p4}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    iput-object v3, p0, Lr;->m:Lp90;

    .line 66
    .line 67
    invoke-virtual {p0}, Lr;->e()Lm01;

    .line 68
    .line 69
    .line 70
    move-result-object p4

    .line 71
    invoke-virtual {p4, p2, v5, p6}, Lm01;->h(Landroid/graphics/drawable/Drawable;FZ)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 75
    .line 76
    .line 77
    move-result-object p2

    .line 78
    iget-object p4, p0, Lr;->p:Landroid/graphics/drawable/Drawable;

    .line 79
    .line 80
    instance-of p5, p4, Landroid/graphics/drawable/Animatable;

    .line 81
    .line 82
    if-eqz p5, :cond_2

    .line 83
    .line 84
    move-object v3, p4

    .line 85
    check-cast v3, Landroid/graphics/drawable/Animatable;

    .line 86
    .line 87
    :cond_2
    invoke-interface {p2, p1, v0, v3}, Lw60;->onFinalImageSet(Ljava/lang/String;Ljava/lang/Object;Landroid/graphics/drawable/Animatable;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p0}, Lr;->j()Lg3;

    .line 91
    .line 92
    .line 93
    move-result-object p2

    .line 94
    invoke-virtual {v2, p1, v0, p2}, Ljv0;->b(Ljava/lang/String;Loc1;Lg3;)V

    .line 95
    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_3
    if-eqz p7, :cond_5

    .line 99
    .line 100
    const-string p4, "set_temporary_result @ onNewResult"

    .line 101
    .line 102
    invoke-virtual {p0, p3, p4}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p0}, Lr;->e()Lm01;

    .line 106
    .line 107
    .line 108
    move-result-object p4

    .line 109
    invoke-virtual {p4, p2, v5, p6}, Lm01;->h(Landroid/graphics/drawable/Drawable;FZ)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 113
    .line 114
    .line 115
    move-result-object p2

    .line 116
    iget-object p4, p0, Lr;->p:Landroid/graphics/drawable/Drawable;

    .line 117
    .line 118
    instance-of p5, p4, Landroid/graphics/drawable/Animatable;

    .line 119
    .line 120
    if-eqz p5, :cond_4

    .line 121
    .line 122
    move-object v3, p4

    .line 123
    check-cast v3, Landroid/graphics/drawable/Animatable;

    .line 124
    .line 125
    :cond_4
    invoke-interface {p2, p1, v0, v3}, Lw60;->onFinalImageSet(Ljava/lang/String;Ljava/lang/Object;Landroid/graphics/drawable/Animatable;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0}, Lr;->j()Lg3;

    .line 129
    .line 130
    .line 131
    move-result-object p2

    .line 132
    invoke-virtual {v2, p1, v0, p2}, Ljv0;->b(Ljava/lang/String;Loc1;Lg3;)V

    .line 133
    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_5
    const-string p5, "set_intermediate_result @ onNewResult"

    .line 137
    .line 138
    invoke-virtual {p0, p3, p5}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {p0}, Lr;->e()Lm01;

    .line 142
    .line 143
    .line 144
    move-result-object p5

    .line 145
    invoke-virtual {p5, p2, p4, p6}, Lm01;->h(Landroid/graphics/drawable/Drawable;FZ)V

    .line 146
    .line 147
    .line 148
    invoke-virtual {p0, p3}, Lr;->d(Ljava/lang/Object;)Loc1;

    .line 149
    .line 150
    .line 151
    move-result-object p2

    .line 152
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 153
    .line 154
    .line 155
    move-result-object p4

    .line 156
    invoke-interface {p4, p1, p2}, Lw60;->onIntermediateImageSet(Ljava/lang/String;Ljava/lang/Object;)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v2, p1, p2}, Ljv0;->d(Ljava/lang/String;Loc1;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 160
    .line 161
    .line 162
    :goto_1
    if-eqz v1, :cond_7

    .line 163
    .line 164
    if-eq v1, p3, :cond_7

    .line 165
    .line 166
    :try_start_4
    invoke-virtual {p0, v1, v4}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    check-cast v1, Lx10;

    .line 170
    .line 171
    invoke-static {v1}, Lx10;->j(Lx10;)V

    .line 172
    .line 173
    .line 174
    goto :goto_2

    .line 175
    :catchall_0
    move-exception p1

    .line 176
    if-eqz v1, :cond_6

    .line 177
    .line 178
    if-eq v1, p3, :cond_6

    .line 179
    .line 180
    invoke-virtual {p0, v1, v4}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    check-cast v1, Lx10;

    .line 184
    .line 185
    invoke-static {v1}, Lx10;->j(Lx10;)V

    .line 186
    .line 187
    .line 188
    :cond_6
    throw p1

    .line 189
    :catch_0
    move-exception p4

    .line 190
    const-string p6, "drawable_failed @ onNewResult"

    .line 191
    .line 192
    invoke-virtual {p0, p3, p6}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    check-cast p3, Lx10;

    .line 196
    .line 197
    invoke-static {p3}, Lx10;->j(Lx10;)V

    .line 198
    .line 199
    .line 200
    invoke-virtual {p0, p1, p2, p4, p5}, Lr;->k(Ljava/lang/String;Lp90;Ljava/lang/Throwable;Z)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 201
    .line 202
    .line 203
    :cond_7
    :goto_2
    invoke-static {}, Lqy0;->c()V

    .line 204
    .line 205
    .line 206
    return-void

    .line 207
    :catchall_1
    move-exception p0

    .line 208
    invoke-static {}, Lqy0;->c()V

    .line 209
    .line 210
    .line 211
    throw p0
.end method

.method public final m()V
    .locals 3

    .line 1
    iget-object v0, p0, Lr;->a:Lth0;

    .line 2
    .line 3
    sget-object v1, Lsh0;->e0:Lsh0;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lr;->f:Lm01;

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    iget-object v1, v0, Lm01;->f:Lmv0;

    .line 13
    .line 14
    iget-object v2, v0, Lm01;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 15
    .line 16
    invoke-virtual {v1, v2}, Lmv0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Lm01;->g()V

    .line 20
    .line 21
    .line 22
    :cond_0
    invoke-virtual {p0}, Lr;->n()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final n()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lr;->k:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-boolean v1, p0, Lr;->k:Z

    .line 5
    .line 6
    iput-boolean v1, p0, Lr;->l:Z

    .line 7
    .line 8
    iget-object v1, p0, Lr;->m:Lp90;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    invoke-interface {v1}, Lp90;->close()Z

    .line 14
    .line 15
    .line 16
    iput-object v2, p0, Lr;->m:Lp90;

    .line 17
    .line 18
    :cond_0
    iput-object v2, p0, Lr;->p:Landroid/graphics/drawable/Drawable;

    .line 19
    .line 20
    iget-object v1, p0, Lr;->n:Ljava/lang/Object;

    .line 21
    .line 22
    if-eqz v1, :cond_1

    .line 23
    .line 24
    invoke-virtual {p0, v1}, Lr;->d(Ljava/lang/Object;)Loc1;

    .line 25
    .line 26
    .line 27
    const-string v1, "release"

    .line 28
    .line 29
    iget-object v3, p0, Lr;->n:Ljava/lang/Object;

    .line 30
    .line 31
    invoke-virtual {p0, v3, v1}, Lr;->i(Ljava/lang/Object;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    iget-object v1, p0, Lr;->n:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v1, Lx10;

    .line 37
    .line 38
    invoke-static {v1}, Lx10;->j(Lx10;)V

    .line 39
    .line 40
    .line 41
    iput-object v2, p0, Lr;->n:Ljava/lang/Object;

    .line 42
    .line 43
    :cond_1
    if-eqz v0, :cond_2

    .line 44
    .line 45
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    iget-object v1, p0, Lr;->h:Ljava/lang/String;

    .line 50
    .line 51
    invoke-interface {v0, v1}, Lw60;->onRelease(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lr;->h:Ljava/lang/String;

    .line 55
    .line 56
    invoke-virtual {p0}, Lr;->j()Lg3;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    iget-object p0, p0, Lr;->e:Ljv0;

    .line 61
    .line 62
    invoke-virtual {p0, v0, v1}, Ljv0;->e(Ljava/lang/String;Lg3;)V

    .line 63
    .line 64
    .line 65
    :cond_2
    return-void
.end method

.method public final o(Lp90;Loc1;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lr;->c()Lw60;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iget-object p2, p0, Lr;->h:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v0, p0, Lr;->i:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-interface {p1, p2, v0}, Lw60;->onSubmit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    iget-object p1, p0, Lr;->h:Ljava/lang/String;

    .line 13
    .line 14
    iget-object p2, p0, Lr;->i:Ljava/lang/Object;

    .line 15
    .line 16
    move-object v0, p0

    .line 17
    check-cast v0, Lq22;

    .line 18
    .line 19
    iget-object v1, v0, Lq22;->y:Lld1;

    .line 20
    .line 21
    iget-object v0, v0, Lq22;->z:Lld1;

    .line 22
    .line 23
    sget-object v2, Lld1;->REQUEST_TO_URI_FN:Ldu0;

    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    if-eqz v1, :cond_0

    .line 29
    .line 30
    invoke-virtual {v1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    const/4 v1, 0x0

    .line 36
    :goto_0
    if-nez v1, :cond_1

    .line 37
    .line 38
    if-eqz v0, :cond_1

    .line 39
    .line 40
    invoke-virtual {v0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 41
    .line 42
    .line 43
    :cond_1
    invoke-virtual {p0}, Lr;->j()Lg3;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iget-object p0, p0, Lr;->e:Ljv0;

    .line 48
    .line 49
    invoke-virtual {p0, p1, p2, v0}, Ljv0;->f(Ljava/lang/String;Ljava/lang/Object;Lg3;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "isAttached"

    .line 6
    .line 7
    iget-boolean v2, p0, Lr;->j:Z

    .line 8
    .line 9
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 10
    .line 11
    .line 12
    const-string v1, "isRequestSubmitted"

    .line 13
    .line 14
    iget-boolean v2, p0, Lr;->k:Z

    .line 15
    .line 16
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 17
    .line 18
    .line 19
    const-string v1, "hasFetchFailed"

    .line 20
    .line 21
    iget-boolean v2, p0, Lr;->l:Z

    .line 22
    .line 23
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 24
    .line 25
    .line 26
    iget-object v1, p0, Lr;->n:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v1, Lx10;

    .line 29
    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    invoke-virtual {v1}, Lx10;->p()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz v2, :cond_0

    .line 37
    .line 38
    iget-object v1, v1, Lx10;->X:Lol2;

    .line 39
    .line 40
    invoke-virtual {v1}, Lol2;->a()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    goto :goto_0

    .line 49
    :cond_0
    const/4 v1, 0x0

    .line 50
    :goto_0
    const-string v2, "fetchedImage"

    .line 51
    .line 52
    invoke-virtual {v0, v1, v2}, Lag3;->C(ILjava/lang/String;)V

    .line 53
    .line 54
    .line 55
    iget-object p0, p0, Lr;->a:Lth0;

    .line 56
    .line 57
    iget-object p0, p0, Lth0;->a:Ljava/util/concurrent/ArrayBlockingQueue;

    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    const-string v1, "events"

    .line 64
    .line 65
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0
.end method
