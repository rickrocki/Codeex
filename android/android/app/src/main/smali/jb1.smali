.class public final Ljb1;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final E:Lhb1;


# instance fields
.field public A:Landroid/graphics/Matrix;

.field public B:Lhk2;

.field public C:Lvd1;

.field public D:Lik2;

.field public final v:Ljava/lang/Object;

.field public w:Llb1;

.field public x:Ljava/util/concurrent/Executor;

.field public y:Leb1;

.field public z:Landroid/graphics/Rect;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lhb1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Ljb1;->E:Lhb1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lnb1;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lk23;-><init>(Lm33;)V

    .line 2
    .line 3
    .line 4
    new-instance p1, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p1, p0, Ljb1;->v:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method

.method public static K(Lnb1;Landroid/util/Size;IIJ)Lbh2;
    .locals 7

    .line 1
    sget-object v0, Lnb1;->Z:Lce;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-interface {p0, v0, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    check-cast v2, Lr61;

    .line 9
    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    new-instance p2, Lbh2;

    .line 13
    .line 14
    invoke-interface {p0, v0, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    check-cast p0, Lr61;

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 25
    .line 26
    .line 27
    move-result v4

    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    new-instance v0, Lag3;

    .line 32
    .line 33
    move v5, p3

    .line 34
    move-wide v2, p4

    .line 35
    invoke-direct/range {v0 .. v5}, Lag3;-><init>(IJII)V

    .line 36
    .line 37
    .line 38
    invoke-direct {p2, v0}, Lbh2;-><init>(Lid1;)V

    .line 39
    .line 40
    .line 41
    return-object p2

    .line 42
    :cond_0
    move v4, p3

    .line 43
    move-wide v2, p4

    .line 44
    new-instance p0, Lbh2;

    .line 45
    .line 46
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    move-wide v5, v2

    .line 55
    move v2, p1

    .line 56
    move v3, p2

    .line 57
    invoke-static/range {v1 .. v6}, Lzu1;->a(IIIIJ)Lw5;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-direct {p0, p1}, Lbh2;-><init>(Lid1;)V

    .line 62
    .line 63
    .line 64
    return-object p0
.end method


# virtual methods
.method public final A(Lyp;)Lqf;
    .locals 3

    .line 1
    iget-object v0, p0, Ljb1;->B:Lhk2;

    .line 2
    .line 3
    iget-object v0, v0, Lgk2;->b:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Ljb1;->B:Lhk2;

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
    invoke-virtual {p0}, Lqf;->b()Ljy2;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    iput-object p1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljy2;->b()Lqf;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method

.method public final B(Lqf;Lqf;)Lqf;
    .locals 2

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
    move-result-object p2

    .line 23
    const-string v0, "ImageAnalysis"

    .line 24
    .line 25
    invoke-static {v0, p2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object p2, p0, Lk23;->i:Lm33;

    .line 29
    .line 30
    check-cast p2, Lnb1;

    .line 31
    .line 32
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0, p2, p1}, Ljb1;->L(Lnb1;Lqf;)Lhk2;

    .line 36
    .line 37
    .line 38
    move-result-object p2

    .line 39
    iput-object p2, p0, Ljb1;->B:Lhk2;

    .line 40
    .line 41
    invoke-virtual {p2}, Lhk2;->b()Llk2;

    .line 42
    .line 43
    .line 44
    move-result-object p2

    .line 45
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    new-instance v0, Ljava/util/ArrayList;

    .line 50
    .line 51
    const/4 v1, 0x1

    .line 52
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 53
    .line 54
    .line 55
    const/4 v1, 0x0

    .line 56
    aget-object p2, p2, v1

    .line 57
    .line 58
    invoke-static {p2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    invoke-virtual {p0, p2}, Lk23;->H(Ljava/util/List;)V

    .line 69
    .line 70
    .line 71
    return-object p1
.end method

.method public final C()V
    .locals 5

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ljb1;->D:Lik2;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Lik2;->b()V

    .line 10
    .line 11
    .line 12
    iput-object v1, p0, Ljb1;->D:Lik2;

    .line 13
    .line 14
    :cond_0
    iget-object v0, p0, Ljb1;->C:Lvd1;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0}, Lzc0;->a()V

    .line 19
    .line 20
    .line 21
    iput-object v1, p0, Ljb1;->C:Lvd1;

    .line 22
    .line 23
    :cond_1
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 24
    .line 25
    monitor-enter v0

    .line 26
    :try_start_0
    iget-object v2, p0, Ljb1;->w:Llb1;

    .line 27
    .line 28
    const/4 v3, 0x0

    .line 29
    iput-boolean v3, v2, Llb1;->q0:Z

    .line 30
    .line 31
    invoke-virtual {v2}, Llb1;->d()V

    .line 32
    .line 33
    .line 34
    iget-object v3, v2, Llb1;->p0:Ljava/lang/Object;

    .line 35
    .line 36
    monitor-enter v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 37
    :try_start_1
    iget-object v4, v2, Llb1;->d0:Lbh2;

    .line 38
    .line 39
    if-eqz v4, :cond_2

    .line 40
    .line 41
    invoke-virtual {v4}, Lbh2;->c()V

    .line 42
    .line 43
    .line 44
    iput-object v1, v2, Llb1;->d0:Lbh2;

    .line 45
    .line 46
    :cond_2
    iget-object v4, v2, Llb1;->e0:Landroid/media/ImageWriter;

    .line 47
    .line 48
    if-eqz v4, :cond_3

    .line 49
    .line 50
    invoke-virtual {v4}, Landroid/media/ImageWriter;->close()V

    .line 51
    .line 52
    .line 53
    iput-object v1, v2, Llb1;->e0:Landroid/media/ImageWriter;

    .line 54
    .line 55
    :cond_3
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 56
    :try_start_2
    iput-object v1, p0, Ljb1;->w:Llb1;

    .line 57
    .line 58
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 59
    return-void

    .line 60
    :goto_0
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 61
    :try_start_4
    throw p0

    .line 62
    :catchall_0
    move-exception p0

    .line 63
    goto :goto_0

    .line 64
    :goto_1
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 65
    throw p0

    .line 66
    :catchall_1
    move-exception p0

    .line 67
    goto :goto_1
.end method

.method public final D(Landroid/graphics/Matrix;)V
    .locals 2

    .line 1
    invoke-super {p0, p1}, Lk23;->D(Landroid/graphics/Matrix;)V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-object v1, p0, Ljb1;->w:Llb1;

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v1, p1}, Llb1;->j(Landroid/graphics/Matrix;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    iput-object p1, p0, Ljb1;->A:Landroid/graphics/Matrix;

    .line 15
    .line 16
    monitor-exit v0

    .line 17
    return-void

    .line 18
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    throw p0

    .line 20
    :catchall_0
    move-exception p0

    .line 21
    goto :goto_0
.end method

.method public final F(Landroid/graphics/Rect;)V
    .locals 2

    .line 1
    iput-object p1, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 2
    .line 3
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Ljb1;->w:Llb1;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {v1, p1}, Llb1;->k(Landroid/graphics/Rect;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    iput-object p1, p0, Ljb1;->z:Landroid/graphics/Rect;

    .line 14
    .line 15
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    throw p0

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    goto :goto_0
.end method

.method public final J()V
    .locals 3

    .line 1
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Ljb1;->w:Llb1;

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {v1, v2, v2}, Llb1;->i(Ljava/util/concurrent/Executor;Leb1;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    iget-object v1, p0, Ljb1;->y:Leb1;

    .line 13
    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    const/4 v1, 0x2

    .line 17
    iput v1, p0, Lk23;->e:I

    .line 18
    .line 19
    invoke-virtual {p0}, Lk23;->t()V

    .line 20
    .line 21
    .line 22
    :cond_1
    iput-object v2, p0, Ljb1;->x:Ljava/util/concurrent/Executor;

    .line 23
    .line 24
    iput-object v2, p0, Ljb1;->y:Leb1;

    .line 25
    .line 26
    monitor-exit v0

    .line 27
    return-void

    .line 28
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    throw p0

    .line 30
    :catchall_0
    move-exception p0

    .line 31
    goto :goto_0
.end method

.method public final L(Lnb1;Lqf;)Lhk2;
    .locals 20

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    move-object/from16 v8, p2

    .line 6
    .line 7
    invoke-static {}, Lny3;->a()V

    .line 8
    .line 9
    .line 10
    iget-object v3, v8, Lqf;->a:Landroid/util/Size;

    .line 11
    .line 12
    invoke-static {}, Ln31;->a()Ljava/util/concurrent/Executor;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sget-object v4, Luw2;->D:Lce;

    .line 17
    .line 18
    invoke-interface {v2, v4, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    move-object v9, v0

    .line 23
    check-cast v9, Ljava/util/concurrent/Executor;

    .line 24
    .line 25
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 29
    .line 30
    check-cast v0, Lnb1;

    .line 31
    .line 32
    sget-object v4, Lnb1;->X:Lce;

    .line 33
    .line 34
    const/4 v10, 0x0

    .line 35
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    invoke-interface {v0, v4, v5}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    check-cast v0, Ljava/lang/Integer;

    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    const/4 v11, 0x1

    .line 50
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v12

    .line 54
    if-ne v0, v11, :cond_0

    .line 55
    .line 56
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 57
    .line 58
    check-cast v0, Lnb1;

    .line 59
    .line 60
    sget-object v4, Lnb1;->Y:Lce;

    .line 61
    .line 62
    const/4 v5, 0x6

    .line 63
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    invoke-interface {v0, v4, v5}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    check-cast v0, Ljava/lang/Integer;

    .line 72
    .line 73
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    :goto_0
    move v5, v0

    .line 78
    goto :goto_1

    .line 79
    :cond_0
    const/4 v0, 0x4

    .line 80
    goto :goto_0

    .line 81
    :goto_1
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 82
    .line 83
    invoke-interface {v0}, Lpc1;->q()I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    const/4 v13, 0x0

    .line 88
    const/16 v14, 0x22

    .line 89
    .line 90
    if-ne v0, v14, :cond_2

    .line 91
    .line 92
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 93
    .line 94
    const/16 v4, 0x1d

    .line 95
    .line 96
    if-lt v0, v4, :cond_1

    .line 97
    .line 98
    :try_start_0
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 99
    .line 100
    invoke-interface {v0}, Lpc1;->q()I

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    const-wide/16 v6, 0x100

    .line 105
    .line 106
    invoke-static/range {v2 .. v7}, Ljb1;->K(Lnb1;Landroid/util/Size;IIJ)Lbh2;

    .line 107
    .line 108
    .line 109
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 110
    move-object/from16 v2, p1

    .line 111
    .line 112
    goto :goto_3

    .line 113
    :catch_0
    move-exception v0

    .line 114
    const-string v2, "ImageAnalysis"

    .line 115
    .line 116
    const-string v4, "Failed to create ImageReader with USAGE_GPU_SAMPLED_IMAGE, falling back to default usage."

    .line 117
    .line 118
    invoke-static {v2, v4, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 119
    .line 120
    .line 121
    goto :goto_2

    .line 122
    :cond_1
    const-string v0, "OUTPUT_IMAGE_FORMAT_PRIVATE is only supported on Android Q (API 29) or higher."

    .line 123
    .line 124
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    return-object v13

    .line 128
    :cond_2
    :goto_2
    :try_start_1
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 129
    .line 130
    invoke-interface {v0}, Lpc1;->q()I

    .line 131
    .line 132
    .line 133
    move-result v4

    .line 134
    const-wide/16 v6, 0x0

    .line 135
    .line 136
    move-object/from16 v2, p1

    .line 137
    .line 138
    invoke-static/range {v2 .. v7}, Ljb1;->K(Lnb1;Landroid/util/Size;IIJ)Lbh2;

    .line 139
    .line 140
    .line 141
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 142
    :goto_3
    iget-object v4, v1, Ljb1;->v:Ljava/lang/Object;

    .line 143
    .line 144
    monitor-enter v4

    .line 145
    :try_start_2
    invoke-virtual {v1}, Ljb1;->M()V

    .line 146
    .line 147
    .line 148
    iget-object v5, v1, Ljb1;->w:Llb1;

    .line 149
    .line 150
    monitor-exit v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 151
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 152
    .line 153
    .line 154
    move-result-object v4

    .line 155
    if-eqz v4, :cond_3

    .line 156
    .line 157
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 158
    .line 159
    .line 160
    move-result-object v4

    .line 161
    iget-object v6, v1, Lk23;->i:Lm33;

    .line 162
    .line 163
    check-cast v6, Lnb1;

    .line 164
    .line 165
    sget-object v7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 166
    .line 167
    sget-object v14, Lnb1;->c0:Lce;

    .line 168
    .line 169
    invoke-interface {v6, v14, v7}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v6

    .line 173
    check-cast v6, Ljava/lang/Boolean;

    .line 174
    .line 175
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 176
    .line 177
    .line 178
    move-result v6

    .line 179
    if-eqz v6, :cond_3

    .line 180
    .line 181
    invoke-virtual {v1, v4, v10}, Lk23;->j(Lgt;Z)I

    .line 182
    .line 183
    .line 184
    move-result v4

    .line 185
    rem-int/lit16 v4, v4, 0xb4

    .line 186
    .line 187
    if-eqz v4, :cond_3

    .line 188
    .line 189
    invoke-virtual {v3}, Landroid/util/Size;->getHeight()I

    .line 190
    .line 191
    .line 192
    move-result v4

    .line 193
    invoke-virtual {v3}, Landroid/util/Size;->getWidth()I

    .line 194
    .line 195
    .line 196
    move-result v6

    .line 197
    :goto_4
    move v14, v4

    .line 198
    move v15, v6

    .line 199
    goto :goto_5

    .line 200
    :cond_3
    invoke-virtual {v3}, Landroid/util/Size;->getWidth()I

    .line 201
    .line 202
    .line 203
    move-result v4

    .line 204
    invoke-virtual {v3}, Landroid/util/Size;->getHeight()I

    .line 205
    .line 206
    .line 207
    move-result v6

    .line 208
    goto :goto_4

    .line 209
    :goto_5
    iget-object v4, v1, Lk23;->i:Lm33;

    .line 210
    .line 211
    check-cast v4, Lnb1;

    .line 212
    .line 213
    sget-object v6, Lnb1;->a0:Lce;

    .line 214
    .line 215
    invoke-interface {v4, v6, v12}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 216
    .line 217
    .line 218
    move-result-object v4

    .line 219
    check-cast v4, Ljava/lang/Integer;

    .line 220
    .line 221
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 222
    .line 223
    .line 224
    move-result v4

    .line 225
    const/4 v7, 0x2

    .line 226
    const/16 v11, 0x23

    .line 227
    .line 228
    if-ne v4, v7, :cond_4

    .line 229
    .line 230
    const/16 v16, 0x1

    .line 231
    .line 232
    goto :goto_6

    .line 233
    :cond_4
    move/from16 v16, v11

    .line 234
    .line 235
    :goto_6
    iget-object v4, v1, Lk23;->i:Lm33;

    .line 236
    .line 237
    invoke-interface {v4}, Lpc1;->q()I

    .line 238
    .line 239
    .line 240
    move-result v4

    .line 241
    if-ne v4, v11, :cond_5

    .line 242
    .line 243
    iget-object v4, v1, Lk23;->i:Lm33;

    .line 244
    .line 245
    check-cast v4, Lnb1;

    .line 246
    .line 247
    invoke-interface {v4, v6, v12}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 248
    .line 249
    .line 250
    move-result-object v4

    .line 251
    check-cast v4, Ljava/lang/Integer;

    .line 252
    .line 253
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 254
    .line 255
    .line 256
    move-result v4

    .line 257
    if-ne v4, v7, :cond_5

    .line 258
    .line 259
    const/4 v4, 0x1

    .line 260
    goto :goto_7

    .line 261
    :cond_5
    move v4, v10

    .line 262
    :goto_7
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 263
    .line 264
    invoke-interface {v7}, Lpc1;->q()I

    .line 265
    .line 266
    .line 267
    move-result v7

    .line 268
    if-ne v7, v11, :cond_6

    .line 269
    .line 270
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 271
    .line 272
    check-cast v7, Lnb1;

    .line 273
    .line 274
    invoke-interface {v7, v6, v12}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 275
    .line 276
    .line 277
    move-result-object v6

    .line 278
    check-cast v6, Ljava/lang/Integer;

    .line 279
    .line 280
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 281
    .line 282
    .line 283
    move-result v6

    .line 284
    const/4 v7, 0x3

    .line 285
    if-ne v6, v7, :cond_6

    .line 286
    .line 287
    const/4 v6, 0x1

    .line 288
    goto :goto_8

    .line 289
    :cond_6
    move v6, v10

    .line 290
    :goto_8
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 291
    .line 292
    invoke-interface {v7}, Lpc1;->q()I

    .line 293
    .line 294
    .line 295
    move-result v7

    .line 296
    if-ne v7, v11, :cond_8

    .line 297
    .line 298
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 299
    .line 300
    check-cast v7, Lnb1;

    .line 301
    .line 302
    sget-object v11, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 303
    .line 304
    sget-object v12, Lnb1;->c0:Lce;

    .line 305
    .line 306
    invoke-interface {v7, v12, v11}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 307
    .line 308
    .line 309
    move-result-object v7

    .line 310
    check-cast v7, Ljava/lang/Boolean;

    .line 311
    .line 312
    invoke-virtual {v7}, Ljava/lang/Boolean;->booleanValue()Z

    .line 313
    .line 314
    .line 315
    move-result v7

    .line 316
    if-nez v7, :cond_7

    .line 317
    .line 318
    sget-object v7, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 319
    .line 320
    iget-object v11, v1, Lk23;->i:Lm33;

    .line 321
    .line 322
    check-cast v11, Lnb1;

    .line 323
    .line 324
    sget-object v12, Lnb1;->b0:Lce;

    .line 325
    .line 326
    invoke-interface {v11, v12, v13}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object v11

    .line 330
    check-cast v11, Ljava/lang/Boolean;

    .line 331
    .line 332
    invoke-virtual {v7, v11}, Ljava/lang/Boolean;->equals(Ljava/lang/Object;)Z

    .line 333
    .line 334
    .line 335
    move-result v7

    .line 336
    if-eqz v7, :cond_8

    .line 337
    .line 338
    :cond_7
    const/4 v11, 0x1

    .line 339
    goto :goto_9

    .line 340
    :cond_8
    move v11, v10

    .line 341
    :goto_9
    if-nez v4, :cond_a

    .line 342
    .line 343
    if-eqz v11, :cond_9

    .line 344
    .line 345
    if-eqz v6, :cond_a

    .line 346
    .line 347
    :cond_9
    move-object v4, v13

    .line 348
    goto :goto_a

    .line 349
    :cond_a
    new-instance v4, Lbh2;

    .line 350
    .line 351
    invoke-virtual {v0}, Lbh2;->x()I

    .line 352
    .line 353
    .line 354
    move-result v17

    .line 355
    const-wide/16 v18, 0x0

    .line 356
    .line 357
    invoke-static/range {v14 .. v19}, Lzu1;->a(IIIIJ)Lw5;

    .line 358
    .line 359
    .line 360
    move-result-object v6

    .line 361
    invoke-direct {v4, v6}, Lbh2;-><init>(Lid1;)V

    .line 362
    .line 363
    .line 364
    :goto_a
    if-eqz v4, :cond_d

    .line 365
    .line 366
    iget-object v6, v5, Llb1;->p0:Ljava/lang/Object;

    .line 367
    .line 368
    monitor-enter v6

    .line 369
    :try_start_3
    iget-object v7, v5, Llb1;->d0:Lbh2;

    .line 370
    .line 371
    if-eqz v7, :cond_b

    .line 372
    .line 373
    invoke-virtual {v7}, Lbh2;->c()V

    .line 374
    .line 375
    .line 376
    iput-object v13, v5, Llb1;->d0:Lbh2;

    .line 377
    .line 378
    :cond_b
    iget-object v7, v5, Llb1;->e0:Landroid/media/ImageWriter;

    .line 379
    .line 380
    if-eqz v7, :cond_c

    .line 381
    .line 382
    invoke-virtual {v7}, Landroid/media/ImageWriter;->close()V

    .line 383
    .line 384
    .line 385
    iput-object v13, v5, Llb1;->e0:Landroid/media/ImageWriter;

    .line 386
    .line 387
    :cond_c
    iput-object v4, v5, Llb1;->d0:Lbh2;

    .line 388
    .line 389
    monitor-exit v6

    .line 390
    goto :goto_c

    .line 391
    :goto_b
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 392
    throw v0

    .line 393
    :catchall_0
    move-exception v0

    .line 394
    goto :goto_b

    .line 395
    :cond_d
    :goto_c
    invoke-virtual {v1}, Ljb1;->O()V

    .line 396
    .line 397
    .line 398
    invoke-virtual {v0, v5, v9}, Lbh2;->u(Lhd1;Ljava/util/concurrent/Executor;)V

    .line 399
    .line 400
    .line 401
    iget-object v6, v8, Lqf;->a:Landroid/util/Size;

    .line 402
    .line 403
    invoke-static {v2, v6}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 404
    .line 405
    .line 406
    move-result-object v2

    .line 407
    iget-object v6, v8, Lqf;->f:Lyp;

    .line 408
    .line 409
    if-eqz v6, :cond_e

    .line 410
    .line 411
    iget-object v7, v2, Lgk2;->b:Lhx;

    .line 412
    .line 413
    invoke-virtual {v7, v6}, Lhx;->e(Lb50;)V

    .line 414
    .line 415
    .line 416
    :cond_e
    iget-object v6, v1, Ljb1;->C:Lvd1;

    .line 417
    .line 418
    if-eqz v6, :cond_f

    .line 419
    .line 420
    invoke-virtual {v6}, Lzc0;->a()V

    .line 421
    .line 422
    .line 423
    :cond_f
    new-instance v6, Lvd1;

    .line 424
    .line 425
    invoke-virtual {v0}, Lbh2;->getSurface()Landroid/view/Surface;

    .line 426
    .line 427
    .line 428
    move-result-object v7

    .line 429
    iget-object v9, v1, Lk23;->i:Lm33;

    .line 430
    .line 431
    invoke-interface {v9}, Lpc1;->q()I

    .line 432
    .line 433
    .line 434
    move-result v9

    .line 435
    invoke-direct {v6, v7, v3, v9}, Lvd1;-><init>(Landroid/view/Surface;Landroid/util/Size;I)V

    .line 436
    .line 437
    .line 438
    iput-object v6, v1, Ljb1;->C:Lvd1;

    .line 439
    .line 440
    iget-object v3, v6, Lzc0;->e:Lfn;

    .line 441
    .line 442
    invoke-static {v3}, Lxf2;->f(Lom1;)Lom1;

    .line 443
    .line 444
    .line 445
    move-result-object v3

    .line 446
    new-instance v6, Lpl0;

    .line 447
    .line 448
    const/16 v7, 0xa

    .line 449
    .line 450
    invoke-direct {v6, v0, v4, v7}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 451
    .line 452
    .line 453
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 454
    .line 455
    .line 456
    move-result-object v0

    .line 457
    invoke-interface {v3, v6, v0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 458
    .line 459
    .line 460
    iget v0, v8, Lqf;->d:I

    .line 461
    .line 462
    iput v0, v2, Lgk2;->h:I

    .line 463
    .line 464
    invoke-virtual {v1, v2, v8}, Lk23;->a(Lhk2;Lqf;)V

    .line 465
    .line 466
    .line 467
    iget-object v0, v1, Ljb1;->C:Lvd1;

    .line 468
    .line 469
    iget-object v3, v8, Lqf;->c:Lzi0;

    .line 470
    .line 471
    const/4 v4, -0x1

    .line 472
    invoke-virtual {v2, v0, v3, v13, v4}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 473
    .line 474
    .line 475
    iget-object v0, v1, Ljb1;->D:Lik2;

    .line 476
    .line 477
    if-eqz v0, :cond_10

    .line 478
    .line 479
    invoke-virtual {v0}, Lik2;->b()V

    .line 480
    .line 481
    .line 482
    :cond_10
    new-instance v0, Lik2;

    .line 483
    .line 484
    new-instance v3, Ldb1;

    .line 485
    .line 486
    invoke-direct {v3, v1, v5, v10}, Ldb1;-><init>(Lk23;Ljava/lang/Object;B)V

    .line 487
    .line 488
    .line 489
    invoke-direct {v0, v3}, Lik2;-><init>(Ljk2;)V

    .line 490
    .line 491
    .line 492
    iput-object v0, v1, Ljb1;->D:Lik2;

    .line 493
    .line 494
    iput-object v0, v2, Lgk2;->f:Lik2;

    .line 495
    .line 496
    return-object v2

    .line 497
    :goto_d
    :try_start_4
    monitor-exit v4
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 498
    throw v0

    .line 499
    :catchall_1
    move-exception v0

    .line 500
    goto :goto_d

    .line 501
    :catch_1
    move-exception v0

    .line 502
    iget-object v1, v1, Lk23;->i:Lm33;

    .line 503
    .line 504
    invoke-interface {v1}, Lpc1;->q()I

    .line 505
    .line 506
    .line 507
    move-result v1

    .line 508
    if-ne v1, v14, :cond_11

    .line 509
    .line 510
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 511
    .line 512
    const-string v2, "Failed to allocate ImageReader for OUTPUT_IMAGE_FORMAT_PRIVATE on the device."

    .line 513
    .line 514
    invoke-direct {v1, v2, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 515
    .line 516
    .line 517
    throw v1

    .line 518
    :cond_11
    throw v0
.end method

.method public final M()V
    .locals 7

    .line 1
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lk23;->i:Lm33;

    .line 5
    .line 6
    check-cast v1, Lnb1;

    .line 7
    .line 8
    sget-object v2, Lnb1;->X:Lce;

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v4

    .line 15
    invoke-interface {v1, v2, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    check-cast v2, Ljava/lang/Integer;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    const/4 v4, 0x1

    .line 26
    if-ne v2, v4, :cond_0

    .line 27
    .line 28
    new-instance v1, Lmb1;

    .line 29
    .line 30
    invoke-direct {v1}, Llb1;-><init>()V

    .line 31
    .line 32
    .line 33
    iput-object v1, p0, Ljb1;->w:Llb1;

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    new-instance v2, Lqb1;

    .line 37
    .line 38
    invoke-static {}, Ln31;->a()Ljava/util/concurrent/Executor;

    .line 39
    .line 40
    .line 41
    move-result-object v5

    .line 42
    sget-object v6, Luw2;->D:Lce;

    .line 43
    .line 44
    invoke-interface {v1, v6, v5}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    check-cast v1, Ljava/util/concurrent/Executor;

    .line 49
    .line 50
    invoke-direct {v2, v1}, Lqb1;-><init>(Ljava/util/concurrent/Executor;)V

    .line 51
    .line 52
    .line 53
    iput-object v2, p0, Ljb1;->w:Llb1;

    .line 54
    .line 55
    move-object v1, v2

    .line 56
    :goto_0
    iget-object v2, p0, Lk23;->i:Lm33;

    .line 57
    .line 58
    check-cast v2, Lnb1;

    .line 59
    .line 60
    sget-object v5, Lnb1;->a0:Lce;

    .line 61
    .line 62
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    invoke-interface {v2, v5, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    check-cast v2, Ljava/lang/Integer;

    .line 71
    .line 72
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    iput v2, v1, Llb1;->Z:I

    .line 77
    .line 78
    iget-object v1, p0, Ljb1;->w:Llb1;

    .line 79
    .line 80
    iget-object v2, p0, Lk23;->i:Lm33;

    .line 81
    .line 82
    check-cast v2, Lnb1;

    .line 83
    .line 84
    sget-object v4, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 85
    .line 86
    sget-object v5, Lnb1;->c0:Lce;

    .line 87
    .line 88
    invoke-interface {v2, v5, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v2

    .line 92
    check-cast v2, Ljava/lang/Boolean;

    .line 93
    .line 94
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 95
    .line 96
    .line 97
    move-result v2

    .line 98
    iput-boolean v2, v1, Llb1;->a0:Z

    .line 99
    .line 100
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    iget-object v2, p0, Lk23;->i:Lm33;

    .line 105
    .line 106
    check-cast v2, Lnb1;

    .line 107
    .line 108
    sget-object v4, Lnb1;->b0:Lce;

    .line 109
    .line 110
    const/4 v5, 0x0

    .line 111
    invoke-interface {v2, v4, v5}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v2

    .line 115
    check-cast v2, Ljava/lang/Boolean;

    .line 116
    .line 117
    if-eqz v1, :cond_1

    .line 118
    .line 119
    invoke-interface {v1}, Lgt;->s()Ldt;

    .line 120
    .line 121
    .line 122
    move-result-object v4

    .line 123
    invoke-interface {v4}, Ldt;->t0()Lf82;

    .line 124
    .line 125
    .line 126
    move-result-object v4

    .line 127
    const-class v5, Landroidx/camera/core/internal/compat/quirk/OnePixelShiftQuirk;

    .line 128
    .line 129
    invoke-virtual {v4, v5}, Lf82;->a(Ljava/lang/Class;)Z

    .line 130
    .line 131
    .line 132
    move-result v4

    .line 133
    goto :goto_1

    .line 134
    :cond_1
    move v4, v3

    .line 135
    :goto_1
    iget-object v5, p0, Ljb1;->w:Llb1;

    .line 136
    .line 137
    if-eqz v2, :cond_2

    .line 138
    .line 139
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 140
    .line 141
    .line 142
    move-result v4

    .line 143
    :cond_2
    iput-boolean v4, v5, Llb1;->b0:Z

    .line 144
    .line 145
    if-eqz v1, :cond_3

    .line 146
    .line 147
    iget-object v2, p0, Ljb1;->w:Llb1;

    .line 148
    .line 149
    invoke-virtual {p0, v1, v3}, Lk23;->j(Lgt;Z)I

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    iput v1, v2, Llb1;->X:I

    .line 154
    .line 155
    :cond_3
    iget-object v1, p0, Ljb1;->z:Landroid/graphics/Rect;

    .line 156
    .line 157
    if-eqz v1, :cond_4

    .line 158
    .line 159
    iget-object v2, p0, Ljb1;->w:Llb1;

    .line 160
    .line 161
    invoke-virtual {v2, v1}, Llb1;->k(Landroid/graphics/Rect;)V

    .line 162
    .line 163
    .line 164
    :cond_4
    iget-object v1, p0, Ljb1;->A:Landroid/graphics/Matrix;

    .line 165
    .line 166
    if-eqz v1, :cond_5

    .line 167
    .line 168
    iget-object v2, p0, Ljb1;->w:Llb1;

    .line 169
    .line 170
    invoke-virtual {v2, v1}, Llb1;->j(Landroid/graphics/Matrix;)V

    .line 171
    .line 172
    .line 173
    :cond_5
    iget-object v1, p0, Ljb1;->x:Ljava/util/concurrent/Executor;

    .line 174
    .line 175
    if-eqz v1, :cond_6

    .line 176
    .line 177
    iget-object v2, p0, Ljb1;->y:Leb1;

    .line 178
    .line 179
    if-eqz v2, :cond_6

    .line 180
    .line 181
    iget-object p0, p0, Ljb1;->w:Llb1;

    .line 182
    .line 183
    invoke-virtual {p0, v1, v2}, Llb1;->i(Ljava/util/concurrent/Executor;Leb1;)V

    .line 184
    .line 185
    .line 186
    :cond_6
    monitor-exit v0

    .line 187
    return-void

    .line 188
    :goto_2
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 189
    throw p0

    .line 190
    :catchall_0
    move-exception p0

    .line 191
    goto :goto_2
.end method

.method public final N(Ljava/util/concurrent/Executor;Leb1;)V
    .locals 4

    .line 1
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Ljb1;->w:Llb1;

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    new-instance v2, Lb70;

    .line 9
    .line 10
    const/16 v3, 0xe

    .line 11
    .line 12
    invoke-direct {v2, p2, v3}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v1, p1, v2}, Llb1;->i(Ljava/util/concurrent/Executor;Leb1;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    iget-object v1, p0, Ljb1;->y:Leb1;

    .line 19
    .line 20
    if-nez v1, :cond_1

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    iput v1, p0, Lk23;->e:I

    .line 24
    .line 25
    invoke-virtual {p0}, Lk23;->t()V

    .line 26
    .line 27
    .line 28
    :cond_1
    iput-object p1, p0, Ljb1;->x:Ljava/util/concurrent/Executor;

    .line 29
    .line 30
    iput-object p2, p0, Ljb1;->y:Leb1;

    .line 31
    .line 32
    monitor-exit v0

    .line 33
    return-void

    .line 34
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    throw p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    goto :goto_0
.end method

.method public final O()V
    .locals 4

    .line 1
    iget-object v0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    iget-object v2, p0, Ljb1;->w:Llb1;

    .line 11
    .line 12
    const/4 v3, 0x0

    .line 13
    invoke-virtual {p0, v1, v3}, Lk23;->j(Lgt;Z)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    iput p0, v2, Llb1;->X:I

    .line 18
    .line 19
    :cond_0
    monitor-exit v0

    .line 20
    return-void

    .line 21
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    throw p0

    .line 23
    :catchall_0
    move-exception p0

    .line 24
    goto :goto_0
.end method

.method public final h(ZLp33;)Lm33;
    .locals 3

    .line 1
    sget-object v0, Ljb1;->E:Lhb1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lhb1;->a:Lnb1;

    .line 7
    .line 8
    invoke-interface {v0}, Lm33;->w()Lo33;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-interface {p2, v1, v2}, Lp33;->a(Lo33;I)Lb50;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    invoke-static {p2, v0}, Lb50;->t(Lb50;Lb50;)Li02;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    :cond_0
    if-nez p2, :cond_1

    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0

    .line 27
    :cond_1
    invoke-virtual {p0, p2}, Lk23;->o(Lb50;)Ll33;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lgb1;

    .line 32
    .line 33
    new-instance p1, Lnb1;

    .line 34
    .line 35
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 36
    .line 37
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-direct {p1, p0}, Lnb1;-><init>(Li02;)V

    .line 42
    .line 43
    .line 44
    return-object p1
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lk23;->i()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "ImageAnalysis:"

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final w(Ldt;Ll33;)Lm33;
    .locals 0

    .line 1
    iget-object p0, p0, Ljb1;->v:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    :try_start_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    invoke-interface {p2}, Ll33;->h()Lm33;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 11
    throw p1

    .line 12
    :catchall_0
    move-exception p1

    .line 13
    goto :goto_0
.end method

.method public final x(I)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lk23;->E(I)Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljb1;->O()V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method
