.class public final Lac1;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final G:Lsb1;


# instance fields
.field public final A:Lsi2;

.field public B:Lhk2;

.field public C:Lpe;

.field public D:Lru2;

.field public E:Lik2;

.field public final F:Lnu0;

.field public final v:I

.field public final w:Ljava/util/concurrent/atomic/AtomicReference;

.field public final x:I

.field public y:I

.field public z:Landroid/util/Rational;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lsb1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lac1;->G:Lsb1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lbc1;)V
    .locals 3

    .line 1
    invoke-direct {p0, p1}, Lk23;-><init>(Lm33;)V

    .line 2
    .line 3
    .line 4
    new-instance p1, Ljava/util/concurrent/atomic/AtomicReference;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 11
    .line 12
    const/4 p1, -0x1

    .line 13
    iput p1, p0, Lac1;->y:I

    .line 14
    .line 15
    iput-object v0, p0, Lac1;->z:Landroid/util/Rational;

    .line 16
    .line 17
    new-instance p1, Lnu0;

    .line 18
    .line 19
    const/16 v1, 0xf

    .line 20
    .line 21
    invoke-direct {p1, p0, v1}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lac1;->F:Lnu0;

    .line 25
    .line 26
    iget-object p1, p0, Lk23;->i:Lm33;

    .line 27
    .line 28
    check-cast p1, Lbc1;

    .line 29
    .line 30
    sget-object v1, Lbc1;->X:Lce;

    .line 31
    .line 32
    invoke-interface {p1, v1}, Lab2;->h(Lce;)Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz v2, :cond_0

    .line 37
    .line 38
    invoke-interface {p1, v1}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    check-cast v1, Ljava/lang/Integer;

    .line 43
    .line 44
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    iput v1, p0, Lac1;->v:I

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    const/4 v1, 0x1

    .line 52
    iput v1, p0, Lac1;->v:I

    .line 53
    .line 54
    :goto_0
    sget-object v1, Lbc1;->e0:Lce;

    .line 55
    .line 56
    const/4 v2, 0x0

    .line 57
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    invoke-interface {p1, v1, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    check-cast v1, Ljava/lang/Integer;

    .line 66
    .line 67
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    iput v1, p0, Lac1;->x:I

    .line 72
    .line 73
    sget-object v1, Lbc1;->g0:Lce;

    .line 74
    .line 75
    invoke-interface {p1, v1, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    check-cast v0, Lyb1;

    .line 80
    .line 81
    new-instance v1, Lsi2;

    .line 82
    .line 83
    invoke-direct {v1, v0}, Lsi2;-><init>(Lyb1;)V

    .line 84
    .line 85
    .line 86
    iput-object v1, p0, Lac1;->A:Lsi2;

    .line 87
    .line 88
    sget-object v0, Lbc1;->Y:Lce;

    .line 89
    .line 90
    invoke-interface {p1, v0}, Lab2;->h(Lce;)Z

    .line 91
    .line 92
    .line 93
    move-result v1

    .line 94
    if-eqz v1, :cond_1

    .line 95
    .line 96
    invoke-interface {p1, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    check-cast p1, Ljava/lang/Integer;

    .line 101
    .line 102
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 103
    .line 104
    .line 105
    move-result p1

    .line 106
    iput p1, p0, Lac1;->y:I

    .line 107
    .line 108
    :cond_1
    return-void
.end method

.method public static M(ILjava/util/List;)Z
    .locals 2

    .line 1
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    :cond_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Landroid/util/Pair;

    .line 16
    .line 17
    iget-object v0, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Ljava/lang/Integer;

    .line 20
    .line 21
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_1
    const/4 p0, 0x0

    .line 34
    return p0
.end method


# virtual methods
.method public final A(Lyp;)Lqf;
    .locals 3

    .line 1
    iget-object v0, p0, Lac1;->B:Lhk2;

    .line 2
    .line 3
    iget-object v0, v0, Lgk2;->b:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lac1;->B:Lhk2;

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
    .locals 3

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
    const-string v0, "ImageCapture"

    .line 24
    .line 25
    invoke-static {v0, p2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    iget-object v0, p0, Lk23;->i:Lm33;

    .line 33
    .line 34
    check-cast v0, Lbc1;

    .line 35
    .line 36
    invoke-virtual {p0, p2, v0, p1}, Lac1;->K(Ljava/lang/String;Lbc1;Lqf;)Lhk2;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    iput-object p2, p0, Lac1;->B:Lhk2;

    .line 41
    .line 42
    invoke-virtual {p2}, Lhk2;->b()Llk2;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    new-instance v0, Ljava/util/ArrayList;

    .line 51
    .line 52
    const/4 v1, 0x1

    .line 53
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 54
    .line 55
    .line 56
    const/4 v2, 0x0

    .line 57
    aget-object p2, p2, v2

    .line 58
    .line 59
    invoke-static {p2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v0, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    invoke-virtual {p0, p2}, Lk23;->H(Ljava/util/List;)V

    .line 70
    .line 71
    .line 72
    iput v1, p0, Lk23;->e:I

    .line 73
    .line 74
    invoke-virtual {p0}, Lk23;->t()V

    .line 75
    .line 76
    .line 77
    return-object p1
.end method

.method public final C()V
    .locals 1

    .line 1
    iget-object v0, p0, Lac1;->A:Lsi2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lsi2;->c()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Lsi2;->b()V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lac1;->D:Lru2;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Lru2;->a()V

    .line 14
    .line 15
    .line 16
    :cond_0
    const/4 v0, 0x0

    .line 17
    invoke-virtual {p0, v0}, Lac1;->J(Z)V

    .line 18
    .line 19
    .line 20
    const/4 v0, 0x0

    .line 21
    invoke-virtual {p0}, Lk23;->f()Lpr;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-interface {p0, v0}, Lpr;->h(Lyb1;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public final J(Z)V
    .locals 2

    .line 1
    const-string v0, "ImageCapture"

    .line 2
    .line 3
    const-string v1, "clearPipeline"

    .line 4
    .line 5
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 6
    .line 7
    .line 8
    invoke-static {}, Lny3;->a()V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lac1;->E:Lik2;

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0}, Lik2;->b()V

    .line 17
    .line 18
    .line 19
    iput-object v1, p0, Lac1;->E:Lik2;

    .line 20
    .line 21
    :cond_0
    iget-object v0, p0, Lac1;->C:Lpe;

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    invoke-virtual {v0}, Lpe;->j()V

    .line 26
    .line 27
    .line 28
    iput-object v1, p0, Lac1;->C:Lpe;

    .line 29
    .line 30
    :cond_1
    if-nez p1, :cond_2

    .line 31
    .line 32
    iget-object p1, p0, Lac1;->D:Lru2;

    .line 33
    .line 34
    if-eqz p1, :cond_2

    .line 35
    .line 36
    invoke-virtual {p1}, Lru2;->a()V

    .line 37
    .line 38
    .line 39
    iput-object v1, p0, Lac1;->D:Lru2;

    .line 40
    .line 41
    :cond_2
    invoke-virtual {p0}, Lk23;->f()Lpr;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-interface {p0}, Lpr;->a()V

    .line 46
    .line 47
    .line 48
    return-void
.end method

.method public final K(Ljava/lang/String;Lbc1;Lqf;)Lhk2;
    .locals 25

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    move-object/from16 v3, p3

    .line 6
    .line 7
    const/4 v4, 0x0

    .line 8
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-static {}, Lny3;->a()V

    .line 13
    .line 14
    .line 15
    const-string v5, "ImageCapture"

    .line 16
    .line 17
    new-instance v6, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v7, "createPipeline(cameraId: "

    .line 20
    .line 21
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    move-object/from16 v7, p1

    .line 25
    .line 26
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v7, ", streamSpec: "

    .line 30
    .line 31
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v7, ")"

    .line 38
    .line 39
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    invoke-static {v5, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 47
    .line 48
    .line 49
    iget-object v8, v3, Lqf;->a:Landroid/util/Size;

    .line 50
    .line 51
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    invoke-interface {v5}, Lgt;->q()Z

    .line 59
    .line 60
    .line 61
    move-result v5

    .line 62
    xor-int/lit8 v11, v5, 0x1

    .line 63
    .line 64
    iget-object v6, v1, Lac1;->C:Lpe;

    .line 65
    .line 66
    const/4 v15, 0x0

    .line 67
    if-eqz v6, :cond_0

    .line 68
    .line 69
    invoke-static {v15, v11}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 70
    .line 71
    .line 72
    iget-object v6, v1, Lac1;->C:Lpe;

    .line 73
    .line 74
    invoke-virtual {v6}, Lpe;->j()V

    .line 75
    .line 76
    .line 77
    :cond_0
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 78
    .line 79
    .line 80
    move-result-object v6

    .line 81
    invoke-interface {v6}, Lgt;->a()Lzs;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    new-instance v7, Ltb1;

    .line 86
    .line 87
    invoke-direct {v7, v6}, Ltb1;-><init>(Lzs;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v7}, Ltb1;->a()Ljava/util/HashSet;

    .line 91
    .line 92
    .line 93
    move-result-object v6

    .line 94
    iget-object v7, v1, Lk23;->i:Lm33;

    .line 95
    .line 96
    sget-object v9, Lbc1;->b0:Lce;

    .line 97
    .line 98
    invoke-interface {v7, v9, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v7

    .line 102
    check-cast v7, Ljava/lang/Integer;

    .line 103
    .line 104
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-interface {v6, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result v7

    .line 111
    new-instance v10, Ljava/lang/StringBuilder;

    .line 112
    .line 113
    const-string v12, "The specified output format ("

    .line 114
    .line 115
    invoke-direct {v10, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    iget-object v12, v1, Lk23;->i:Lm33;

    .line 119
    .line 120
    invoke-interface {v12, v9, v0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    check-cast v0, Ljava/lang/Integer;

    .line 125
    .line 126
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    const-string v0, ") is not supported by current configuration. Supported output formats: "

    .line 137
    .line 138
    invoke-virtual {v10, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v10, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    invoke-static {v0, v7}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 149
    .line 150
    .line 151
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 152
    .line 153
    sget-object v6, Lbc1;->i0:Lce;

    .line 154
    .line 155
    sget-object v7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 156
    .line 157
    invoke-interface {v0, v6, v7}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    check-cast v0, Ljava/lang/Boolean;

    .line 162
    .line 163
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 164
    .line 165
    .line 166
    move-result v0

    .line 167
    if-eqz v0, :cond_1

    .line 168
    .line 169
    invoke-virtual {v2}, Lbc1;->q()I

    .line 170
    .line 171
    .line 172
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    invoke-interface {v0}, Lgt;->j()Lfr;

    .line 177
    .line 178
    .line 179
    move-result-object v0

    .line 180
    invoke-interface {v0}, Lfr;->y()V

    .line 181
    .line 182
    .line 183
    :cond_1
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 184
    .line 185
    .line 186
    move-result-object v0

    .line 187
    if-eqz v0, :cond_2

    .line 188
    .line 189
    :try_start_0
    invoke-virtual {v1}, Lk23;->e()Lgt;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 194
    .line 195
    .line 196
    move-result-object v0

    .line 197
    invoke-interface {v0}, Ldt;->g0()Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    instance-of v6, v0, Landroid/hardware/camera2/CameraCharacteristics;

    .line 202
    .line 203
    if-eqz v6, :cond_2

    .line 204
    .line 205
    check-cast v0, Landroid/hardware/camera2/CameraCharacteristics;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 206
    .line 207
    goto :goto_0

    .line 208
    :catch_0
    move-exception v0

    .line 209
    const-string v6, "ImageCapture"

    .line 210
    .line 211
    const-string v7, "getCameraCharacteristics failed"

    .line 212
    .line 213
    invoke-static {v6, v7, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 214
    .line 215
    .line 216
    :cond_2
    move-object v0, v15

    .line 217
    :goto_0
    new-instance v6, Lpe;

    .line 218
    .line 219
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 220
    .line 221
    .line 222
    invoke-static {}, Lny3;->a()V

    .line 223
    .line 224
    .line 225
    iput-object v2, v6, Lpe;->W:Ljava/lang/Object;

    .line 226
    .line 227
    sget-object v7, Lm33;->H:Lce;

    .line 228
    .line 229
    invoke-interface {v2, v7, v15}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 230
    .line 231
    .line 232
    move-result-object v7

    .line 233
    check-cast v7, Liw;

    .line 234
    .line 235
    if-eqz v7, :cond_19

    .line 236
    .line 237
    new-instance v9, Lhx;

    .line 238
    .line 239
    invoke-direct {v9}, Lhx;-><init>()V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v7, v2, v9}, Liw;->a(Lbc1;Lhx;)V

    .line 243
    .line 244
    .line 245
    invoke-virtual {v9}, Lhx;->g()Lix;

    .line 246
    .line 247
    .line 248
    move-result-object v7

    .line 249
    iput-object v7, v6, Lpe;->X:Ljava/lang/Object;

    .line 250
    .line 251
    new-instance v7, Ll8;

    .line 252
    .line 253
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 254
    .line 255
    .line 256
    iput-object v15, v7, Ll8;->W:Ljava/lang/Object;

    .line 257
    .line 258
    iput-object v15, v7, Ll8;->b0:Ljava/lang/Object;

    .line 259
    .line 260
    iput-object v7, v6, Lpe;->Y:Ljava/lang/Object;

    .line 261
    .line 262
    new-instance v9, Ld62;

    .line 263
    .line 264
    invoke-static {}, Llg1;->b()Ljava/util/concurrent/Executor;

    .line 265
    .line 266
    .line 267
    move-result-object v10

    .line 268
    sget-object v12, Lkg1;->A:Lce;

    .line 269
    .line 270
    invoke-interface {v2, v12, v10}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 271
    .line 272
    .line 273
    move-result-object v10

    .line 274
    check-cast v10, Ljava/util/concurrent/Executor;

    .line 275
    .line 276
    invoke-static {v10}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 277
    .line 278
    .line 279
    invoke-direct {v9, v10, v0}, Ld62;-><init>(Ljava/util/concurrent/Executor;Landroid/hardware/camera2/CameraCharacteristics;)V

    .line 280
    .line 281
    .line 282
    new-instance v10, Ljava/util/ArrayList;

    .line 283
    .line 284
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 285
    .line 286
    .line 287
    sget-object v0, Lpc1;->o:Lce;

    .line 288
    .line 289
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 290
    .line 291
    .line 292
    move-result-object v12

    .line 293
    invoke-interface {v2, v0, v12}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    move-result-object v0

    .line 297
    check-cast v0, Ljava/lang/Integer;

    .line 298
    .line 299
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 300
    .line 301
    .line 302
    move-result v0

    .line 303
    const/16 v12, 0x100

    .line 304
    .line 305
    const/16 v13, 0x20

    .line 306
    .line 307
    if-eqz v0, :cond_3

    .line 308
    .line 309
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 314
    .line 315
    .line 316
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 317
    .line 318
    .line 319
    move-result-object v0

    .line 320
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 321
    .line 322
    .line 323
    goto :goto_2

    .line 324
    :cond_3
    sget-object v0, Lbc1;->a0:Lce;

    .line 325
    .line 326
    invoke-interface {v2, v0, v15}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    check-cast v0, Ljava/lang/Integer;

    .line 331
    .line 332
    if-eqz v0, :cond_4

    .line 333
    .line 334
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 335
    .line 336
    .line 337
    move-result v12

    .line 338
    goto :goto_1

    .line 339
    :cond_4
    sget-object v0, Lpc1;->n:Lce;

    .line 340
    .line 341
    invoke-interface {v2, v0, v15}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    check-cast v0, Ljava/lang/Integer;

    .line 346
    .line 347
    if-eqz v0, :cond_5

    .line 348
    .line 349
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 350
    .line 351
    .line 352
    move-result v14

    .line 353
    const/16 v12, 0x1005

    .line 354
    .line 355
    if-eq v14, v12, :cond_6

    .line 356
    .line 357
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 358
    .line 359
    .line 360
    move-result v0

    .line 361
    if-ne v0, v13, :cond_5

    .line 362
    .line 363
    move v12, v13

    .line 364
    goto :goto_1

    .line 365
    :cond_5
    const/16 v12, 0x100

    .line 366
    .line 367
    :cond_6
    :goto_1
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 368
    .line 369
    .line 370
    move-result-object v0

    .line 371
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 372
    .line 373
    .line 374
    :goto_2
    invoke-virtual {v2}, Lbc1;->q()I

    .line 375
    .line 376
    .line 377
    move-result v18

    .line 378
    sget-object v0, Lbc1;->c0:Lce;

    .line 379
    .line 380
    invoke-interface {v2, v0, v15}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    move-object v12, v0

    .line 385
    check-cast v12, Lr61;

    .line 386
    .line 387
    move-object v0, v7

    .line 388
    new-instance v7, Lae;

    .line 389
    .line 390
    new-instance v13, Lpj0;

    .line 391
    .line 392
    invoke-direct {v13}, Lpj0;-><init>()V

    .line 393
    .line 394
    .line 395
    new-instance v14, Lpj0;

    .line 396
    .line 397
    invoke-direct {v14}, Lpj0;-><init>()V

    .line 398
    .line 399
    .line 400
    move-object v2, v9

    .line 401
    move/from16 v9, v18

    .line 402
    .line 403
    invoke-direct/range {v7 .. v14}, Lae;-><init>(Landroid/util/Size;ILjava/util/ArrayList;ZLr61;Lpj0;Lpj0;)V

    .line 404
    .line 405
    .line 406
    iput-object v7, v6, Lpe;->Z:Ljava/lang/Object;

    .line 407
    .line 408
    iget-object v11, v0, Ll8;->a0:Ljava/lang/Object;

    .line 409
    .line 410
    check-cast v11, Lae;

    .line 411
    .line 412
    move-object/from16 p1, v15

    .line 413
    .line 414
    const/4 v15, 0x1

    .line 415
    if-nez v11, :cond_7

    .line 416
    .line 417
    iget-object v11, v0, Ll8;->X:Ljava/lang/Object;

    .line 418
    .line 419
    check-cast v11, Lbh2;

    .line 420
    .line 421
    if-nez v11, :cond_7

    .line 422
    .line 423
    move/from16 v22, v4

    .line 424
    .line 425
    move v11, v15

    .line 426
    goto :goto_3

    .line 427
    :cond_7
    move v11, v4

    .line 428
    move/from16 v22, v11

    .line 429
    .line 430
    :goto_3
    const-string v4, "CaptureNode does not support recreation yet."

    .line 431
    .line 432
    invoke-static {v4, v11}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 433
    .line 434
    .line 435
    iput-object v7, v0, Ll8;->a0:Ljava/lang/Object;

    .line 436
    .line 437
    new-instance v4, Lrq;

    .line 438
    .line 439
    invoke-direct {v4, v0, v15}, Lrq;-><init>(Ljava/lang/Object;B)V

    .line 440
    .line 441
    .line 442
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 443
    .line 444
    .line 445
    move-result v11

    .line 446
    move/from16 p2, v15

    .line 447
    .line 448
    if-le v11, v15, :cond_8

    .line 449
    .line 450
    move/from16 v11, p2

    .line 451
    .line 452
    goto :goto_4

    .line 453
    :cond_8
    move/from16 v11, v22

    .line 454
    .line 455
    :goto_4
    if-eqz v5, :cond_a

    .line 456
    .line 457
    if-nez v12, :cond_a

    .line 458
    .line 459
    const/4 v5, 0x4

    .line 460
    if-eqz v11, :cond_9

    .line 461
    .line 462
    new-instance v12, Lgs1;

    .line 463
    .line 464
    invoke-virtual {v8}, Landroid/util/Size;->getWidth()I

    .line 465
    .line 466
    .line 467
    move-result v15

    .line 468
    move-object/from16 v23, v4

    .line 469
    .line 470
    invoke-virtual {v8}, Landroid/util/Size;->getHeight()I

    .line 471
    .line 472
    .line 473
    move-result v4

    .line 474
    invoke-direct {v12, v15, v4, v9, v5}, Lgs1;-><init>(IIII)V

    .line 475
    .line 476
    .line 477
    iget-object v4, v12, Lgs1;->X:Lrq;

    .line 478
    .line 479
    const/4 v15, 0x2

    .line 480
    new-array v5, v15, [Lqq;

    .line 481
    .line 482
    aput-object v23, v5, v22

    .line 483
    .line 484
    aput-object v4, v5, p2

    .line 485
    .line 486
    invoke-static {v5}, Lpw3;->a([Lqq;)Lqq;

    .line 487
    .line 488
    .line 489
    move-result-object v4

    .line 490
    move/from16 v5, p2

    .line 491
    .line 492
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 493
    .line 494
    .line 495
    move-result-object v15

    .line 496
    check-cast v15, Ljava/lang/Integer;

    .line 497
    .line 498
    invoke-virtual {v15}, Ljava/lang/Integer;->intValue()I

    .line 499
    .line 500
    .line 501
    move-result v15

    .line 502
    new-instance v5, Lgs1;

    .line 503
    .line 504
    move-object/from16 p1, v4

    .line 505
    .line 506
    invoke-virtual {v8}, Landroid/util/Size;->getWidth()I

    .line 507
    .line 508
    .line 509
    move-result v4

    .line 510
    move/from16 v24, v11

    .line 511
    .line 512
    invoke-virtual {v8}, Landroid/util/Size;->getHeight()I

    .line 513
    .line 514
    .line 515
    move-result v11

    .line 516
    move-object/from16 v17, v12

    .line 517
    .line 518
    const/4 v12, 0x4

    .line 519
    invoke-direct {v5, v4, v11, v15, v12}, Lgs1;-><init>(IIII)V

    .line 520
    .line 521
    .line 522
    iget-object v4, v5, Lgs1;->X:Lrq;

    .line 523
    .line 524
    const/4 v15, 0x2

    .line 525
    new-array v11, v15, [Lqq;

    .line 526
    .line 527
    aput-object v23, v11, v22

    .line 528
    .line 529
    aput-object v4, v11, p2

    .line 530
    .line 531
    invoke-static {v11}, Lpw3;->a([Lqq;)Lqq;

    .line 532
    .line 533
    .line 534
    move-result-object v4

    .line 535
    move-object v15, v4

    .line 536
    move-object/from16 v12, v17

    .line 537
    .line 538
    move-object/from16 v4, p1

    .line 539
    .line 540
    goto :goto_5

    .line 541
    :cond_9
    move-object/from16 v23, v4

    .line 542
    .line 543
    move v12, v5

    .line 544
    move/from16 v24, v11

    .line 545
    .line 546
    const/4 v15, 0x2

    .line 547
    new-instance v4, Lgs1;

    .line 548
    .line 549
    invoke-virtual {v8}, Landroid/util/Size;->getWidth()I

    .line 550
    .line 551
    .line 552
    move-result v5

    .line 553
    invoke-virtual {v8}, Landroid/util/Size;->getHeight()I

    .line 554
    .line 555
    .line 556
    move-result v11

    .line 557
    invoke-direct {v4, v5, v11, v9, v12}, Lgs1;-><init>(IIII)V

    .line 558
    .line 559
    .line 560
    iget-object v5, v4, Lgs1;->X:Lrq;

    .line 561
    .line 562
    new-array v11, v15, [Lqq;

    .line 563
    .line 564
    aput-object v23, v11, v22

    .line 565
    .line 566
    aput-object v5, v11, p2

    .line 567
    .line 568
    invoke-static {v11}, Lpw3;->a([Lqq;)Lqq;

    .line 569
    .line 570
    .line 571
    move-result-object v5

    .line 572
    move-object/from16 v15, p1

    .line 573
    .line 574
    move-object v12, v4

    .line 575
    move-object v4, v5

    .line 576
    move-object v5, v15

    .line 577
    :goto_5
    new-instance v11, Lnx;

    .line 578
    .line 579
    move-object/from16 p1, v4

    .line 580
    .line 581
    move/from16 v4, v22

    .line 582
    .line 583
    invoke-direct {v11, v0, v4}, Lnx;-><init>(Ll8;B)V

    .line 584
    .line 585
    .line 586
    move-object/from16 v4, p1

    .line 587
    .line 588
    goto :goto_7

    .line 589
    :cond_a
    move-object/from16 v23, v4

    .line 590
    .line 591
    move/from16 v24, v11

    .line 592
    .line 593
    new-instance v4, Ltl0;

    .line 594
    .line 595
    invoke-virtual {v8}, Landroid/util/Size;->getWidth()I

    .line 596
    .line 597
    .line 598
    move-result v16

    .line 599
    invoke-virtual {v8}, Landroid/util/Size;->getHeight()I

    .line 600
    .line 601
    .line 602
    move-result v17

    .line 603
    if-eqz v12, :cond_b

    .line 604
    .line 605
    new-instance v15, Lag3;

    .line 606
    .line 607
    move/from16 v19, v17

    .line 608
    .line 609
    const-wide/16 v17, 0x0

    .line 610
    .line 611
    const/16 v20, 0x4

    .line 612
    .line 613
    invoke-direct/range {v15 .. v20}, Lag3;-><init>(IJII)V

    .line 614
    .line 615
    .line 616
    goto :goto_6

    .line 617
    :cond_b
    const/4 v5, 0x4

    .line 618
    const-wide/16 v20, 0x0

    .line 619
    .line 620
    move/from16 v18, v9

    .line 621
    .line 622
    move/from16 v19, v5

    .line 623
    .line 624
    invoke-static/range {v16 .. v21}, Lzu1;->a(IIIIJ)Lw5;

    .line 625
    .line 626
    .line 627
    move-result-object v15

    .line 628
    :goto_6
    invoke-direct {v4, v15}, Ltl0;-><init>(Lid1;)V

    .line 629
    .line 630
    .line 631
    iput-object v4, v0, Ll8;->b0:Ljava/lang/Object;

    .line 632
    .line 633
    new-instance v11, Lnx;

    .line 634
    .line 635
    const/4 v5, 0x1

    .line 636
    invoke-direct {v11, v0, v5}, Lnx;-><init>(Ll8;B)V

    .line 637
    .line 638
    .line 639
    move-object/from16 v5, p1

    .line 640
    .line 641
    move-object v15, v5

    .line 642
    move-object v12, v4

    .line 643
    move-object/from16 v4, v23

    .line 644
    .line 645
    :goto_7
    iput-object v4, v7, Lae;->a:Lqq;

    .line 646
    .line 647
    if-eqz v24, :cond_c

    .line 648
    .line 649
    if-eqz v15, :cond_c

    .line 650
    .line 651
    iput-object v15, v7, Lae;->b:Lqq;

    .line 652
    .line 653
    :cond_c
    invoke-interface {v12}, Lid1;->getSurface()Landroid/view/Surface;

    .line 654
    .line 655
    .line 656
    move-result-object v4

    .line 657
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 658
    .line 659
    .line 660
    iget-object v15, v7, Lae;->c:Lvd1;

    .line 661
    .line 662
    if-nez v15, :cond_d

    .line 663
    .line 664
    const/4 v15, 0x1

    .line 665
    goto :goto_8

    .line 666
    :cond_d
    const/4 v15, 0x0

    .line 667
    :goto_8
    const-string v3, "The surface is already set."

    .line 668
    .line 669
    invoke-static {v3, v15}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 670
    .line 671
    .line 672
    new-instance v3, Lvd1;

    .line 673
    .line 674
    invoke-direct {v3, v4, v8, v9}, Lvd1;-><init>(Landroid/view/Surface;Landroid/util/Size;I)V

    .line 675
    .line 676
    .line 677
    iput-object v3, v7, Lae;->c:Lvd1;

    .line 678
    .line 679
    new-instance v3, Lbh2;

    .line 680
    .line 681
    invoke-direct {v3, v12}, Lbh2;-><init>(Lid1;)V

    .line 682
    .line 683
    .line 684
    iput-object v3, v0, Ll8;->X:Ljava/lang/Object;

    .line 685
    .line 686
    new-instance v3, Lb70;

    .line 687
    .line 688
    const/4 v4, 0x3

    .line 689
    invoke-direct {v3, v0, v4}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 690
    .line 691
    .line 692
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 693
    .line 694
    .line 695
    move-result-object v15

    .line 696
    invoke-interface {v12, v3, v15}, Lid1;->u(Lhd1;Ljava/util/concurrent/Executor;)V

    .line 697
    .line 698
    .line 699
    if-eqz v24, :cond_f

    .line 700
    .line 701
    if-eqz v5, :cond_f

    .line 702
    .line 703
    const/4 v3, 0x1

    .line 704
    invoke-virtual {v10, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 705
    .line 706
    .line 707
    move-result-object v12

    .line 708
    check-cast v12, Ljava/lang/Integer;

    .line 709
    .line 710
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 711
    .line 712
    .line 713
    move-result v3

    .line 714
    invoke-virtual {v5}, Lgs1;->getSurface()Landroid/view/Surface;

    .line 715
    .line 716
    .line 717
    move-result-object v12

    .line 718
    iget-object v15, v7, Lae;->d:Lvd1;

    .line 719
    .line 720
    if-nez v15, :cond_e

    .line 721
    .line 722
    const/4 v15, 0x1

    .line 723
    goto :goto_9

    .line 724
    :cond_e
    const/4 v15, 0x0

    .line 725
    :goto_9
    const-string v4, "The secondary surface is already set."

    .line 726
    .line 727
    invoke-static {v4, v15}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 728
    .line 729
    .line 730
    new-instance v4, Lvd1;

    .line 731
    .line 732
    invoke-direct {v4, v12, v8, v3}, Lvd1;-><init>(Landroid/view/Surface;Landroid/util/Size;I)V

    .line 733
    .line 734
    .line 735
    iput-object v4, v7, Lae;->d:Lvd1;

    .line 736
    .line 737
    new-instance v3, Lbh2;

    .line 738
    .line 739
    invoke-direct {v3, v5}, Lbh2;-><init>(Lid1;)V

    .line 740
    .line 741
    .line 742
    iput-object v3, v0, Ll8;->Y:Ljava/lang/Object;

    .line 743
    .line 744
    new-instance v3, Lb70;

    .line 745
    .line 746
    const/4 v4, 0x3

    .line 747
    invoke-direct {v3, v0, v4}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 748
    .line 749
    .line 750
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 751
    .line 752
    .line 753
    move-result-object v4

    .line 754
    invoke-virtual {v5, v3, v4}, Lgs1;->u(Lhd1;Ljava/util/concurrent/Executor;)V

    .line 755
    .line 756
    .line 757
    :cond_f
    iput-object v11, v13, Lpj0;->b:Ljava/lang/Object;

    .line 758
    .line 759
    new-instance v3, Lnx;

    .line 760
    .line 761
    const/4 v15, 0x2

    .line 762
    invoke-direct {v3, v0, v15}, Lnx;-><init>(Ll8;B)V

    .line 763
    .line 764
    .line 765
    iput-object v3, v14, Lpj0;->b:Ljava/lang/Object;

    .line 766
    .line 767
    new-instance v3, Ldf;

    .line 768
    .line 769
    new-instance v4, Lpj0;

    .line 770
    .line 771
    invoke-direct {v4}, Lpj0;-><init>()V

    .line 772
    .line 773
    .line 774
    new-instance v5, Lpj0;

    .line 775
    .line 776
    invoke-direct {v5}, Lpj0;-><init>()V

    .line 777
    .line 778
    .line 779
    invoke-direct {v3, v4, v5, v9, v10}, Ldf;-><init>(Lpj0;Lpj0;ILjava/util/ArrayList;)V

    .line 780
    .line 781
    .line 782
    iput-object v3, v0, Ll8;->Z:Ljava/lang/Object;

    .line 783
    .line 784
    iput-object v3, v2, Ld62;->d:Ldf;

    .line 785
    .line 786
    new-instance v0, La62;

    .line 787
    .line 788
    const/4 v3, 0x0

    .line 789
    invoke-direct {v0, v2, v3}, La62;-><init>(Ld62;B)V

    .line 790
    .line 791
    .line 792
    iput-object v0, v4, Lpj0;->b:Ljava/lang/Object;

    .line 793
    .line 794
    new-instance v0, La62;

    .line 795
    .line 796
    const/4 v3, 0x1

    .line 797
    invoke-direct {v0, v2, v3}, La62;-><init>(Ld62;B)V

    .line 798
    .line 799
    .line 800
    iput-object v0, v5, Lpj0;->b:Ljava/lang/Object;

    .line 801
    .line 802
    new-instance v0, Liw1;

    .line 803
    .line 804
    const/16 v3, 0x12

    .line 805
    .line 806
    invoke-direct {v0, v3}, Liw1;-><init>(B)V

    .line 807
    .line 808
    .line 809
    iput-object v0, v2, Ld62;->e:Liw1;

    .line 810
    .line 811
    new-instance v0, Leo2;

    .line 812
    .line 813
    iget-object v3, v2, Ld62;->m:Lf82;

    .line 814
    .line 815
    invoke-direct {v0, v3}, Leo2;-><init>(Lf82;)V

    .line 816
    .line 817
    .line 818
    iput-object v0, v2, Ld62;->f:Leo2;

    .line 819
    .line 820
    new-instance v0, Lgw1;

    .line 821
    .line 822
    const/16 v3, 0x10

    .line 823
    .line 824
    invoke-direct {v0, v3}, Lgw1;-><init>(B)V

    .line 825
    .line 826
    .line 827
    iput-object v0, v2, Ld62;->i:Lgw1;

    .line 828
    .line 829
    new-instance v0, La24;

    .line 830
    .line 831
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 832
    .line 833
    .line 834
    iput-object v0, v2, Ld62;->g:La24;

    .line 835
    .line 836
    new-instance v0, Lhw1;

    .line 837
    .line 838
    invoke-direct {v0, v3}, Lhw1;-><init>(B)V

    .line 839
    .line 840
    .line 841
    iput-object v0, v2, Ld62;->h:Lhw1;

    .line 842
    .line 843
    new-instance v0, La24;

    .line 844
    .line 845
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 846
    .line 847
    .line 848
    iput-object v0, v2, Ld62;->j:La24;

    .line 849
    .line 850
    new-instance v0, La24;

    .line 851
    .line 852
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 853
    .line 854
    .line 855
    iput-object v0, v2, Ld62;->l:La24;

    .line 856
    .line 857
    const/16 v0, 0x23

    .line 858
    .line 859
    if-eq v9, v0, :cond_10

    .line 860
    .line 861
    iget-boolean v0, v2, Ld62;->n:Z

    .line 862
    .line 863
    if-eqz v0, :cond_11

    .line 864
    .line 865
    :cond_10
    new-instance v0, Liw1;

    .line 866
    .line 867
    invoke-direct {v0, v3}, Liw1;-><init>(B)V

    .line 868
    .line 869
    .line 870
    iput-object v0, v2, Ld62;->k:Liw1;

    .line 871
    .line 872
    :cond_11
    iput-object v6, v1, Lac1;->C:Lpe;

    .line 873
    .line 874
    iget-object v0, v1, Lac1;->D:Lru2;

    .line 875
    .line 876
    if-nez v0, :cond_12

    .line 877
    .line 878
    iget-object v0, v1, Lk23;->i:Lm33;

    .line 879
    .line 880
    sget-object v2, Lm33;->T:Lce;

    .line 881
    .line 882
    new-instance v3, Lk33;

    .line 883
    .line 884
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 885
    .line 886
    .line 887
    invoke-interface {v0, v2, v3}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 888
    .line 889
    .line 890
    move-result-object v0

    .line 891
    check-cast v0, Lk33;

    .line 892
    .line 893
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 894
    .line 895
    .line 896
    iget-object v0, v1, Lac1;->F:Lnu0;

    .line 897
    .line 898
    new-instance v2, Lru2;

    .line 899
    .line 900
    invoke-direct {v2, v0}, Lru2;-><init>(Lnu0;)V

    .line 901
    .line 902
    .line 903
    iput-object v2, v1, Lac1;->D:Lru2;

    .line 904
    .line 905
    move-object v0, v2

    .line 906
    :cond_12
    iget-object v2, v1, Lac1;->C:Lpe;

    .line 907
    .line 908
    invoke-static {}, Lny3;->a()V

    .line 909
    .line 910
    .line 911
    iput-object v2, v0, Lru2;->Y:Lpe;

    .line 912
    .line 913
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 914
    .line 915
    .line 916
    invoke-static {}, Lny3;->a()V

    .line 917
    .line 918
    .line 919
    iget-object v2, v2, Lpe;->Y:Ljava/lang/Object;

    .line 920
    .line 921
    check-cast v2, Ll8;

    .line 922
    .line 923
    invoke-static {}, Lny3;->a()V

    .line 924
    .line 925
    .line 926
    iget-object v3, v2, Ll8;->X:Ljava/lang/Object;

    .line 927
    .line 928
    check-cast v3, Lbh2;

    .line 929
    .line 930
    if-eqz v3, :cond_13

    .line 931
    .line 932
    const/4 v5, 0x1

    .line 933
    goto :goto_a

    .line 934
    :cond_13
    const/4 v5, 0x0

    .line 935
    :goto_a
    const-string v3, "The ImageReader is not initialized."

    .line 936
    .line 937
    invoke-static {v3, v5}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 938
    .line 939
    .line 940
    iget-object v2, v2, Ll8;->X:Ljava/lang/Object;

    .line 941
    .line 942
    check-cast v2, Lbh2;

    .line 943
    .line 944
    iget-object v3, v2, Lbh2;->W:Ljava/lang/Object;

    .line 945
    .line 946
    monitor-enter v3

    .line 947
    :try_start_1
    iput-object v0, v2, Lbh2;->b0:Lru2;

    .line 948
    .line 949
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 950
    iget-object v0, v1, Lac1;->C:Lpe;

    .line 951
    .line 952
    move-object/from16 v3, p3

    .line 953
    .line 954
    iget-object v2, v3, Lqf;->a:Landroid/util/Size;

    .line 955
    .line 956
    iget-object v4, v0, Lpe;->W:Ljava/lang/Object;

    .line 957
    .line 958
    check-cast v4, Lbc1;

    .line 959
    .line 960
    invoke-static {v4, v2}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 961
    .line 962
    .line 963
    move-result-object v2

    .line 964
    iget-object v0, v0, Lpe;->Z:Ljava/lang/Object;

    .line 965
    .line 966
    check-cast v0, Lae;

    .line 967
    .line 968
    iget-object v4, v0, Lae;->c:Lvd1;

    .line 969
    .line 970
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 971
    .line 972
    .line 973
    sget-object v5, Lzi0;->d:Lzi0;

    .line 974
    .line 975
    invoke-static {v4}, Lnf;->a(Lzc0;)Ll8;

    .line 976
    .line 977
    .line 978
    move-result-object v4

    .line 979
    iput-object v5, v4, Ll8;->b0:Ljava/lang/Object;

    .line 980
    .line 981
    invoke-virtual {v4}, Ll8;->d()Lnf;

    .line 982
    .line 983
    .line 984
    move-result-object v4

    .line 985
    iget-object v6, v2, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 986
    .line 987
    invoke-interface {v6, v4}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 988
    .line 989
    .line 990
    iget-object v4, v0, Lae;->h:Ljava/util/ArrayList;

    .line 991
    .line 992
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 993
    .line 994
    .line 995
    move-result v4

    .line 996
    const/4 v6, 0x1

    .line 997
    if-le v4, v6, :cond_14

    .line 998
    .line 999
    iget-object v4, v0, Lae;->d:Lvd1;

    .line 1000
    .line 1001
    if-eqz v4, :cond_14

    .line 1002
    .line 1003
    invoke-static {v4}, Lnf;->a(Lzc0;)Ll8;

    .line 1004
    .line 1005
    .line 1006
    move-result-object v4

    .line 1007
    iput-object v5, v4, Ll8;->b0:Ljava/lang/Object;

    .line 1008
    .line 1009
    invoke-virtual {v4}, Ll8;->d()Lnf;

    .line 1010
    .line 1011
    .line 1012
    move-result-object v4

    .line 1013
    iget-object v5, v2, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 1014
    .line 1015
    invoke-interface {v5, v4}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 1016
    .line 1017
    .line 1018
    :cond_14
    iget-object v0, v0, Lae;->e:Lvd1;

    .line 1019
    .line 1020
    if-eqz v0, :cond_15

    .line 1021
    .line 1022
    invoke-static {v0}, Lnf;->a(Lzc0;)Ll8;

    .line 1023
    .line 1024
    .line 1025
    move-result-object v0

    .line 1026
    invoke-virtual {v0}, Ll8;->d()Lnf;

    .line 1027
    .line 1028
    .line 1029
    move-result-object v0

    .line 1030
    iput-object v0, v2, Lgk2;->i:Lnf;

    .line 1031
    .line 1032
    :cond_15
    iget v0, v3, Lqf;->d:I

    .line 1033
    .line 1034
    iput v0, v2, Lgk2;->h:I

    .line 1035
    .line 1036
    iget v0, v1, Lac1;->v:I

    .line 1037
    .line 1038
    const/4 v15, 0x2

    .line 1039
    if-ne v0, v15, :cond_16

    .line 1040
    .line 1041
    iget-boolean v0, v3, Lqf;->g:Z

    .line 1042
    .line 1043
    if-nez v0, :cond_16

    .line 1044
    .line 1045
    invoke-virtual {v1}, Lk23;->f()Lpr;

    .line 1046
    .line 1047
    .line 1048
    move-result-object v0

    .line 1049
    invoke-interface {v0, v2}, Lpr;->b(Lhk2;)V

    .line 1050
    .line 1051
    .line 1052
    :cond_16
    iget-object v0, v3, Lqf;->f:Lyp;

    .line 1053
    .line 1054
    if-eqz v0, :cond_17

    .line 1055
    .line 1056
    iget-object v3, v2, Lgk2;->b:Lhx;

    .line 1057
    .line 1058
    invoke-virtual {v3, v0}, Lhx;->e(Lb50;)V

    .line 1059
    .line 1060
    .line 1061
    :cond_17
    iget-object v0, v1, Lac1;->E:Lik2;

    .line 1062
    .line 1063
    if-eqz v0, :cond_18

    .line 1064
    .line 1065
    invoke-virtual {v0}, Lik2;->b()V

    .line 1066
    .line 1067
    .line 1068
    :cond_18
    new-instance v0, Lik2;

    .line 1069
    .line 1070
    new-instance v3, Lrb1;

    .line 1071
    .line 1072
    const/4 v4, 0x0

    .line 1073
    invoke-direct {v3, v1, v4}, Lrb1;-><init>(Ljava/lang/Object;B)V

    .line 1074
    .line 1075
    .line 1076
    invoke-direct {v0, v3}, Lik2;-><init>(Ljk2;)V

    .line 1077
    .line 1078
    .line 1079
    iput-object v0, v1, Lac1;->E:Lik2;

    .line 1080
    .line 1081
    iput-object v0, v2, Lgk2;->f:Lik2;

    .line 1082
    .line 1083
    return-object v2

    .line 1084
    :goto_b
    :try_start_2
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 1085
    throw v0

    .line 1086
    :catchall_0
    move-exception v0

    .line 1087
    goto :goto_b

    .line 1088
    :cond_19
    move-object/from16 p1, v15

    .line 1089
    .line 1090
    const-string v0, "Implementation is missing option unpacker for "

    .line 1091
    .line 1092
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 1093
    .line 1094
    .line 1095
    move-result-object v1

    .line 1096
    sget-object v3, Lxu2;->B:Lce;

    .line 1097
    .line 1098
    invoke-interface {v2, v3, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1099
    .line 1100
    .line 1101
    move-result-object v1

    .line 1102
    check-cast v1, Ljava/lang/String;

    .line 1103
    .line 1104
    invoke-static {v1, v0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 1105
    .line 1106
    .line 1107
    throw p1
.end method

.method public final L()I
    .locals 3

    .line 1
    iget-object v0, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget v1, p0, Lac1;->y:I

    .line 5
    .line 6
    const/4 v2, -0x1

    .line 7
    if-ne v1, v2, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 10
    .line 11
    check-cast p0, Lbc1;

    .line 12
    .line 13
    sget-object v1, Lbc1;->Y:Lce;

    .line 14
    .line 15
    const/4 v2, 0x2

    .line 16
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-interface {p0, v1, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    check-cast p0, Ljava/lang/Integer;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    :cond_0
    monitor-exit v0

    .line 31
    return v1

    .line 32
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    throw p0

    .line 34
    :catchall_0
    move-exception p0

    .line 35
    goto :goto_0
.end method

.method public final N(I)V
    .locals 3

    .line 1
    const-string v0, "ImageCapture"

    .line 2
    .line 3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v2, "setFlashMode: flashMode = "

    .line 6
    .line 7
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    if-eqz p1, :cond_3

    .line 21
    .line 22
    const/4 v0, 0x1

    .line 23
    if-eq p1, v0, :cond_3

    .line 24
    .line 25
    const/4 v0, 0x2

    .line 26
    if-eq p1, v0, :cond_3

    .line 27
    .line 28
    const/4 v0, 0x3

    .line 29
    if-ne p1, v0, :cond_2

    .line 30
    .line 31
    iget-object v0, p0, Lac1;->A:Lsi2;

    .line 32
    .line 33
    iget-object v0, v0, Lsi2;->a:Lyb1;

    .line 34
    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    if-eqz v0, :cond_3

    .line 42
    .line 43
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    invoke-interface {v0}, Lfq;->a()Lzs;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-interface {v0}, Lzs;->W()I

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    goto :goto_0

    .line 58
    :cond_0
    const/4 v0, -0x1

    .line 59
    :goto_0
    if-eqz v0, :cond_3

    .line 60
    .line 61
    const-string p0, "Not a front camera despite setting FLASH_MODE_SCREEN"

    .line 62
    .line 63
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :cond_1
    const-string p0, "A ScreenFlash instance is required for FLASH_MODE_SCREEN but was not found. If value from PreviewView.getScreenFlash() is set to ImageCapture.setScreenFlash(), ensure PreviewView.setScreenFlashWindow() is invoked first."

    .line 68
    .line 69
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    return-void

    .line 73
    :cond_2
    const-string p0, "Invalid flash mode: "

    .line 74
    .line 75
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :cond_3
    iget-object v0, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 84
    .line 85
    monitor-enter v0

    .line 86
    :try_start_0
    invoke-virtual {p0}, Lac1;->L()I

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    if-ne v1, p1, :cond_4

    .line 91
    .line 92
    monitor-exit v0

    .line 93
    return-void

    .line 94
    :cond_4
    iput p1, p0, Lac1;->y:I

    .line 95
    .line 96
    invoke-virtual {p0}, Lac1;->Q()V

    .line 97
    .line 98
    .line 99
    monitor-exit v0

    .line 100
    return-void

    .line 101
    :goto_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 102
    throw p0

    .line 103
    :catchall_0
    move-exception p0

    .line 104
    goto :goto_1
.end method

.method public final O(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    check-cast v0, Lrc1;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-interface {v0, v1}, Lrc1;->E(I)I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    invoke-virtual {p0, p1}, Lk23;->E(I)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    iget-object v1, p0, Lac1;->z:Landroid/util/Rational;

    .line 17
    .line 18
    if-eqz v1, :cond_2

    .line 19
    .line 20
    invoke-static {v0}, Lnx3;->b(I)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    invoke-static {p1}, Lnx3;->b(I)I

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    sub-int/2addr p1, v0

    .line 29
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    iget-object v0, p0, Lac1;->z:Landroid/util/Rational;

    .line 34
    .line 35
    const/16 v1, 0x5a

    .line 36
    .line 37
    if-eq p1, v1, :cond_0

    .line 38
    .line 39
    const/16 v1, 0x10e

    .line 40
    .line 41
    if-eq p1, v1, :cond_0

    .line 42
    .line 43
    new-instance p1, Landroid/util/Rational;

    .line 44
    .line 45
    invoke-virtual {v0}, Landroid/util/Rational;->getNumerator()I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    invoke-virtual {v0}, Landroid/util/Rational;->getDenominator()I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    invoke-direct {p1, v1, v0}, Landroid/util/Rational;-><init>(II)V

    .line 54
    .line 55
    .line 56
    :goto_0
    move-object v0, p1

    .line 57
    goto :goto_1

    .line 58
    :cond_0
    if-eqz v0, :cond_1

    .line 59
    .line 60
    new-instance p1, Landroid/util/Rational;

    .line 61
    .line 62
    invoke-virtual {v0}, Landroid/util/Rational;->getDenominator()I

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    invoke-virtual {v0}, Landroid/util/Rational;->getNumerator()I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    invoke-direct {p1, v1, v0}, Landroid/util/Rational;-><init>(II)V

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_1
    :goto_1
    iput-object v0, p0, Lac1;->z:Landroid/util/Rational;

    .line 75
    .line 76
    :cond_2
    return-void
.end method

.method public final P(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;)V
    .locals 13

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lac1;->L()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x3

    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lac1;->A:Lsi2;

    .line 12
    .line 13
    iget-object v0, v0, Lsi2;->a:Lyb1;

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    const-string p0, "A ScreenFlash instance is required for FLASH_MODE_SCREEN but was not found. If value from PreviewView.getScreenFlash() is set to ImageCapture.setScreenFlash(), ensure PreviewView.setScreenFlashWindow() is invoked first."

    .line 18
    .line 19
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    const-string v0, "ImageCapture"

    .line 24
    .line 25
    const-string v1, "takePictureInternal"

    .line 26
    .line 27
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    if-eqz v0, :cond_f

    .line 35
    .line 36
    iget-boolean v1, p0, Lk23;->a:Z

    .line 37
    .line 38
    if-eqz v1, :cond_f

    .line 39
    .line 40
    iget-object v1, p0, Lk23;->i:Lm33;

    .line 41
    .line 42
    sget-object v2, Lpc1;->o:Lce;

    .line 43
    .line 44
    const/4 v3, 0x0

    .line 45
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-interface {v1, v2, v4}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    check-cast v1, Ljava/lang/Integer;

    .line 54
    .line 55
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    const/4 v2, 0x1

    .line 60
    if-eqz v1, :cond_1

    .line 61
    .line 62
    move v10, v2

    .line 63
    goto :goto_0

    .line 64
    :cond_1
    move v10, v3

    .line 65
    :goto_0
    if-eqz v10, :cond_2

    .line 66
    .line 67
    if-eqz p3, :cond_2

    .line 68
    .line 69
    const-string p0, "Simultaneous capture RAW and JPEG needs two output file options"

    .line 70
    .line 71
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :cond_2
    iget-object v12, p0, Lac1;->D:Lru2;

    .line 76
    .line 77
    invoke-static {v12}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    iget-object v1, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 81
    .line 82
    invoke-virtual {p0}, Lk23;->d()Landroid/util/Size;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    if-eqz v1, :cond_3

    .line 90
    .line 91
    :goto_1
    move-object v5, v1

    .line 92
    goto :goto_2

    .line 93
    :cond_3
    iget-object v1, p0, Lac1;->z:Landroid/util/Rational;

    .line 94
    .line 95
    if-eqz v1, :cond_5

    .line 96
    .line 97
    invoke-virtual {v1}, Landroid/util/Rational;->floatValue()F

    .line 98
    .line 99
    .line 100
    move-result v5

    .line 101
    const/4 v6, 0x0

    .line 102
    cmpl-float v5, v5, v6

    .line 103
    .line 104
    if-lez v5, :cond_5

    .line 105
    .line 106
    invoke-virtual {v1}, Landroid/util/Rational;->isNaN()Z

    .line 107
    .line 108
    .line 109
    move-result v1

    .line 110
    if-nez v1, :cond_5

    .line 111
    .line 112
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0, v1, v3}, Lk23;->j(Lgt;Z)I

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    new-instance v5, Landroid/util/Rational;

    .line 124
    .line 125
    iget-object v6, p0, Lac1;->z:Landroid/util/Rational;

    .line 126
    .line 127
    invoke-virtual {v6}, Landroid/util/Rational;->getDenominator()I

    .line 128
    .line 129
    .line 130
    move-result v6

    .line 131
    iget-object v7, p0, Lac1;->z:Landroid/util/Rational;

    .line 132
    .line 133
    invoke-virtual {v7}, Landroid/util/Rational;->getNumerator()I

    .line 134
    .line 135
    .line 136
    move-result v7

    .line 137
    invoke-direct {v5, v6, v7}, Landroid/util/Rational;-><init>(II)V

    .line 138
    .line 139
    .line 140
    invoke-static {v1}, Lwy2;->d(I)Z

    .line 141
    .line 142
    .line 143
    move-result v1

    .line 144
    if-nez v1, :cond_4

    .line 145
    .line 146
    iget-object v5, p0, Lac1;->z:Landroid/util/Rational;

    .line 147
    .line 148
    :cond_4
    invoke-static {v5, v4}, Lzz1;->b(Landroid/util/Rational;Landroid/util/Size;)Landroid/graphics/Rect;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    goto :goto_1

    .line 156
    :cond_5
    new-instance v1, Landroid/graphics/Rect;

    .line 157
    .line 158
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 163
    .line 164
    .line 165
    move-result v4

    .line 166
    invoke-direct {v1, v3, v3, v5, v4}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 167
    .line 168
    .line 169
    goto :goto_1

    .line 170
    :goto_2
    iget-object v6, p0, Lk23;->n:Landroid/graphics/Matrix;

    .line 171
    .line 172
    invoke-virtual {p0, v0, v3}, Lk23;->j(Lgt;Z)I

    .line 173
    .line 174
    .line 175
    move-result v7

    .line 176
    iget-object v0, p0, Lk23;->i:Lm33;

    .line 177
    .line 178
    check-cast v0, Lbc1;

    .line 179
    .line 180
    sget-object v1, Lbc1;->f0:Lce;

    .line 181
    .line 182
    invoke-interface {v0, v1}, Lab2;->h(Lce;)Z

    .line 183
    .line 184
    .line 185
    move-result v4

    .line 186
    if-eqz v4, :cond_6

    .line 187
    .line 188
    invoke-interface {v0, v1}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v0

    .line 192
    check-cast v0, Ljava/lang/Integer;

    .line 193
    .line 194
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 195
    .line 196
    .line 197
    move-result v0

    .line 198
    :goto_3
    move v8, v0

    .line 199
    goto :goto_4

    .line 200
    :cond_6
    iget v0, p0, Lac1;->v:I

    .line 201
    .line 202
    if-eqz v0, :cond_8

    .line 203
    .line 204
    if-eq v0, v2, :cond_7

    .line 205
    .line 206
    const/4 v1, 0x2

    .line 207
    if-eq v0, v1, :cond_7

    .line 208
    .line 209
    const-string p0, "CaptureMode "

    .line 210
    .line 211
    const-string p1, " is invalid"

    .line 212
    .line 213
    invoke-static {p0, v0, p1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object p0

    .line 217
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 218
    .line 219
    .line 220
    return-void

    .line 221
    :cond_7
    const/16 v0, 0x5f

    .line 222
    .line 223
    goto :goto_3

    .line 224
    :cond_8
    const/16 v0, 0x64

    .line 225
    .line 226
    goto :goto_3

    .line 227
    :goto_4
    iget-object v0, p0, Lac1;->B:Lhk2;

    .line 228
    .line 229
    iget-object v0, v0, Lgk2;->e:Ljava/util/ArrayList;

    .line 230
    .line 231
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 232
    .line 233
    .line 234
    move-result-object v11

    .line 235
    if-nez p3, :cond_9

    .line 236
    .line 237
    move v0, v2

    .line 238
    goto :goto_5

    .line 239
    :cond_9
    move v0, v3

    .line 240
    :goto_5
    if-nez p4, :cond_a

    .line 241
    .line 242
    move v1, v2

    .line 243
    goto :goto_6

    .line 244
    :cond_a
    move v1, v3

    .line 245
    :goto_6
    if-ne v0, v1, :cond_b

    .line 246
    .line 247
    move v0, v2

    .line 248
    goto :goto_7

    .line 249
    :cond_b
    move v0, v3

    .line 250
    :goto_7
    const-string v1, "onDiskCallback and outputFileOptions should be both null or both non-null."

    .line 251
    .line 252
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 253
    .line 254
    .line 255
    if-nez p3, :cond_c

    .line 256
    .line 257
    move v0, v2

    .line 258
    goto :goto_8

    .line 259
    :cond_c
    move v0, v3

    .line 260
    :goto_8
    if-nez p2, :cond_d

    .line 261
    .line 262
    move v3, v2

    .line 263
    :cond_d
    xor-int/2addr v0, v3

    .line 264
    const-string v1, "One and only one on-disk or in-memory callback should be present."

    .line 265
    .line 266
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 267
    .line 268
    .line 269
    new-instance v0, Lyf;

    .line 270
    .line 271
    iget v9, p0, Lac1;->v:I

    .line 272
    .line 273
    move-object v1, p1

    .line 274
    move-object v2, p2

    .line 275
    move-object/from16 v3, p3

    .line 276
    .line 277
    move-object/from16 v4, p4

    .line 278
    .line 279
    invoke-direct/range {v0 .. v11}, Lyf;-><init>(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;Landroid/graphics/Rect;Landroid/graphics/Matrix;IIIZLjava/util/List;)V

    .line 280
    .line 281
    .line 282
    if-eqz v10, :cond_e

    .line 283
    .line 284
    const/16 p0, 0x20

    .line 285
    .line 286
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 287
    .line 288
    .line 289
    move-result-object p0

    .line 290
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 291
    .line 292
    iget-object p2, v0, Lyf;->b:Ljava/util/HashMap;

    .line 293
    .line 294
    invoke-virtual {p2, p0, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 295
    .line 296
    .line 297
    const/16 p0, 0x100

    .line 298
    .line 299
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 300
    .line 301
    .line 302
    move-result-object p0

    .line 303
    invoke-virtual {p2, p0, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    :cond_e
    invoke-static {}, Lny3;->a()V

    .line 307
    .line 308
    .line 309
    iget-object p0, v12, Lru2;->W:Ljava/util/ArrayDeque;

    .line 310
    .line 311
    invoke-virtual {p0, v0}, Ljava/util/ArrayDeque;->offer(Ljava/lang/Object;)Z

    .line 312
    .line 313
    .line 314
    invoke-virtual {v12}, Lru2;->b()V

    .line 315
    .line 316
    .line 317
    return-void

    .line 318
    :cond_f
    move-object/from16 v3, p3

    .line 319
    .line 320
    new-instance p1, Lcc1;

    .line 321
    .line 322
    new-instance v0, Ljava/lang/StringBuilder;

    .line 323
    .line 324
    const-string v1, "Not bound to a valid Camera ["

    .line 325
    .line 326
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 327
    .line 328
    .line 329
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 330
    .line 331
    .line 332
    const-string p0, "]"

    .line 333
    .line 334
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 335
    .line 336
    .line 337
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object p0

    .line 341
    const/4 v0, 0x0

    .line 342
    const/4 v1, 0x4

    .line 343
    invoke-direct {p1, p0, v1, v0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 344
    .line 345
    .line 346
    if-eqz p2, :cond_10

    .line 347
    .line 348
    invoke-virtual {p2, p1}, Lrd0;->d(Lcc1;)V

    .line 349
    .line 350
    .line 351
    return-void

    .line 352
    :cond_10
    if-eqz v3, :cond_11

    .line 353
    .line 354
    invoke-virtual {v3, p1}, Lsd0;->a(Lcc1;)V

    .line 355
    .line 356
    .line 357
    return-void

    .line 358
    :cond_11
    const-string p0, "Must have either in-memory or on-disk callback."

    .line 359
    .line 360
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 361
    .line 362
    .line 363
    return-void
.end method

.method public final Q()V
    .locals 2

    .line 1
    iget-object v0, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    monitor-exit v0

    .line 13
    return-void

    .line 14
    :cond_0
    invoke-virtual {p0}, Lk23;->f()Lpr;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {p0}, Lac1;->L()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    invoke-interface {v1, p0}, Lpr;->g(I)V

    .line 23
    .line 24
    .line 25
    monitor-exit v0

    .line 26
    return-void

    .line 27
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    throw p0

    .line 29
    :catchall_0
    move-exception p0

    .line 30
    goto :goto_0
.end method

.method public final h(ZLp33;)Lm33;
    .locals 3

    .line 1
    sget-object v0, Lac1;->G:Lsb1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lsb1;->a:Lbc1;

    .line 7
    .line 8
    invoke-interface {v0}, Lm33;->w()Lo33;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    iget v2, p0, Lac1;->v:I

    .line 13
    .line 14
    invoke-interface {p2, v1, v2}, Lp33;->a(Lo33;I)Lb50;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    invoke-static {p2, v0}, Lb50;->t(Lb50;Lb50;)Li02;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    :cond_0
    if-nez p2, :cond_1

    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0

    .line 28
    :cond_1
    invoke-virtual {p0, p2}, Lac1;->o(Lb50;)Ll33;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast p0, Lgb1;

    .line 33
    .line 34
    new-instance p1, Lbc1;

    .line 35
    .line 36
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 37
    .line 38
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-direct {p1, p0}, Lbc1;-><init>(Li02;)V

    .line 43
    .line 44
    .line 45
    return-object p1
.end method

.method public final k()Lnu0;
    .locals 6

    .line 1
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Lk23;->d()Landroid/util/Size;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    if-eqz v1, :cond_2

    .line 12
    .line 13
    iget-object v2, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 14
    .line 15
    iget-object v3, p0, Lac1;->z:Landroid/util/Rational;

    .line 16
    .line 17
    const/4 v4, 0x0

    .line 18
    if-nez v2, :cond_1

    .line 19
    .line 20
    if-eqz v3, :cond_0

    .line 21
    .line 22
    invoke-static {v3, v1}, Lzz1;->b(Landroid/util/Rational;Landroid/util/Size;)Landroid/graphics/Rect;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    goto :goto_0

    .line 27
    :cond_0
    new-instance v2, Landroid/graphics/Rect;

    .line 28
    .line 29
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 34
    .line 35
    .line 36
    move-result v5

    .line 37
    invoke-direct {v2, v4, v4, v3, v5}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 38
    .line 39
    .line 40
    :cond_1
    :goto_0
    invoke-virtual {p0, v0, v4}, Lk23;->j(Lgt;Z)I

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    new-instance v0, Lnu0;

    .line 45
    .line 46
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    invoke-direct {v0, p0, v2, v1}, Lnu0;-><init>(ILandroid/graphics/Rect;Landroid/util/Size;)V

    .line 50
    .line 51
    .line 52
    return-object v0

    .line 53
    :cond_2
    const/4 p0, 0x0

    .line 54
    return-object p0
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
    const/4 v0, 0x4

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
    return-object p0
.end method

.method public final o(Lb50;)Ll33;
    .locals 1

    .line 1
    new-instance p0, Lgb1;

    .line 2
    .line 3
    invoke-static {p1}, Lcu1;->k(Lb50;)Lcu1;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    const/4 v0, 0x1

    .line 8
    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method

.method public final p()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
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
    const-string v0, "ImageCapture:"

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

.method public final u()V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "Attached camera cannot be null"

    .line 6
    .line 7
    invoke-static {v0, v1}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lac1;->L()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, 0x3

    .line 15
    if-ne v0, v1, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    invoke-interface {p0}, Lfq;->a()Lzs;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-interface {p0}, Lzs;->W()I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    const/4 p0, -0x1

    .line 33
    :goto_0
    if-eqz p0, :cond_1

    .line 34
    .line 35
    const-string p0, "Not a front camera despite setting FLASH_MODE_SCREEN in ImageCapture"

    .line 36
    .line 37
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    :cond_1
    return-void
.end method

.method public final v()V
    .locals 2

    .line 1
    const-string v0, "ImageCapture"

    .line 2
    .line 3
    const-string v1, "onCameraControlReady"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lac1;->Q()V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lac1;->A:Lsi2;

    .line 12
    .line 13
    invoke-virtual {p0}, Lk23;->f()Lpr;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p0, v0}, Lpr;->h(Lyb1;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final w(Ldt;Ll33;)Lm33;
    .locals 16

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    const/16 v1, 0x20

    .line 4
    .line 5
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/16 v2, 0x23

    .line 10
    .line 11
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    const/16 v4, 0x100

    .line 16
    .line 17
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v5

    .line 21
    move-object/from16 v6, p0

    .line 22
    .line 23
    iget-object v7, v6, Lk23;->h:Ljava/util/HashSet;

    .line 24
    .line 25
    const/4 v8, 0x0

    .line 26
    if-eqz v7, :cond_2

    .line 27
    .line 28
    invoke-virtual {v7}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object v7

    .line 32
    move v9, v8

    .line 33
    :cond_0
    :goto_0
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 34
    .line 35
    .line 36
    move-result v10

    .line 37
    if-eqz v10, :cond_1

    .line 38
    .line 39
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v10

    .line 43
    check-cast v10, Lq21;

    .line 44
    .line 45
    instance-of v11, v10, Llc1;

    .line 46
    .line 47
    if-eqz v11, :cond_0

    .line 48
    .line 49
    check-cast v10, Llc1;

    .line 50
    .line 51
    iget-boolean v9, v10, Llc1;->a:Z

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 55
    .line 56
    .line 57
    move-result-object v7

    .line 58
    sget-object v10, Lbc1;->b0:Lce;

    .line 59
    .line 60
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object v9

    .line 64
    invoke-virtual {v7, v10, v9}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    :cond_2
    invoke-interface {v0}, Ldt;->t0()Lf82;

    .line 68
    .line 69
    .line 70
    move-result-object v7

    .line 71
    const-class v9, Landroidx/camera/core/internal/compat/quirk/SoftwareJpegEncodingPreferredQuirk;

    .line 72
    .line 73
    invoke-virtual {v7, v9}, Lf82;->a(Ljava/lang/Class;)Z

    .line 74
    .line 75
    .line 76
    move-result v7

    .line 77
    const-string v9, "ImageCapture"

    .line 78
    .line 79
    if-eqz v7, :cond_4

    .line 80
    .line 81
    sget-object v7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 82
    .line 83
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 84
    .line 85
    .line 86
    move-result-object v10

    .line 87
    sget-object v11, Lbc1;->d0:Lce;

    .line 88
    .line 89
    sget-object v12, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 90
    .line 91
    invoke-virtual {v10, v11, v12}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v10

    .line 95
    invoke-virtual {v7, v10}, Ljava/lang/Boolean;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    if-eqz v7, :cond_3

    .line 100
    .line 101
    const-string v7, "Device quirk suggests software JPEG encoder, but it has been explicitly disabled."

    .line 102
    .line 103
    invoke-static {v9, v7}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_3
    const-string v7, "Requesting software JPEG due to device quirk."

    .line 108
    .line 109
    invoke-static {v9, v7}, Lzi3;->e(Ljava/lang/String;Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 113
    .line 114
    .line 115
    move-result-object v7

    .line 116
    invoke-virtual {v7, v11, v12}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    :cond_4
    :goto_1
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 120
    .line 121
    .line 122
    move-result-object v7

    .line 123
    sget-object v10, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 124
    .line 125
    sget-object v11, Lbc1;->d0:Lce;

    .line 126
    .line 127
    sget-object v12, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 128
    .line 129
    invoke-virtual {v7, v11, v12}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v13

    .line 133
    invoke-virtual {v10, v13}, Ljava/lang/Boolean;->equals(Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v13

    .line 137
    const/4 v14, 0x1

    .line 138
    const/4 v15, 0x0

    .line 139
    if-eqz v13, :cond_7

    .line 140
    .line 141
    invoke-virtual {v6}, Lk23;->e()Lgt;

    .line 142
    .line 143
    .line 144
    move-result-object v13

    .line 145
    if-eqz v13, :cond_5

    .line 146
    .line 147
    invoke-virtual {v6}, Lk23;->e()Lgt;

    .line 148
    .line 149
    .line 150
    move-result-object v13

    .line 151
    invoke-interface {v13}, Lgt;->j()Lfr;

    .line 152
    .line 153
    .line 154
    move-result-object v13

    .line 155
    invoke-interface {v13}, Lfr;->y()V

    .line 156
    .line 157
    .line 158
    :cond_5
    sget-object v13, Lbc1;->a0:Lce;

    .line 159
    .line 160
    invoke-virtual {v7, v13, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v13

    .line 164
    check-cast v13, Ljava/lang/Integer;

    .line 165
    .line 166
    if-eqz v13, :cond_6

    .line 167
    .line 168
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 169
    .line 170
    .line 171
    move-result v13

    .line 172
    if-eq v13, v4, :cond_6

    .line 173
    .line 174
    const-string v13, "Software JPEG cannot be used with non-JPEG output buffer format."

    .line 175
    .line 176
    invoke-static {v9, v13}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    goto :goto_2

    .line 180
    :cond_6
    move v8, v14

    .line 181
    :goto_2
    if-nez v8, :cond_7

    .line 182
    .line 183
    const-string v13, "Unable to support software JPEG. Disabling."

    .line 184
    .line 185
    invoke-static {v9, v13}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v7, v11, v12}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    :cond_7
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 192
    .line 193
    .line 194
    move-result-object v7

    .line 195
    sget-object v9, Lbc1;->a0:Lce;

    .line 196
    .line 197
    invoke-virtual {v7, v9, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v7

    .line 201
    check-cast v7, Ljava/lang/Integer;

    .line 202
    .line 203
    if-eqz v7, :cond_a

    .line 204
    .line 205
    invoke-virtual {v6}, Lk23;->e()Lgt;

    .line 206
    .line 207
    .line 208
    move-result-object v1

    .line 209
    if-eqz v1, :cond_8

    .line 210
    .line 211
    invoke-virtual {v6}, Lk23;->e()Lgt;

    .line 212
    .line 213
    .line 214
    move-result-object v1

    .line 215
    invoke-interface {v1}, Lgt;->j()Lfr;

    .line 216
    .line 217
    .line 218
    move-result-object v1

    .line 219
    invoke-interface {v1}, Lfr;->y()V

    .line 220
    .line 221
    .line 222
    :cond_8
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 223
    .line 224
    .line 225
    move-result-object v1

    .line 226
    sget-object v3, Lpc1;->n:Lce;

    .line 227
    .line 228
    if-nez v8, :cond_9

    .line 229
    .line 230
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 231
    .line 232
    .line 233
    move-result v2

    .line 234
    :cond_9
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    invoke-virtual {v1, v3, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 239
    .line 240
    .line 241
    goto/16 :goto_3

    .line 242
    .line 243
    :cond_a
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 244
    .line 245
    .line 246
    move-result-object v6

    .line 247
    sget-object v7, Lbc1;->b0:Lce;

    .line 248
    .line 249
    invoke-virtual {v6, v7, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 250
    .line 251
    .line 252
    move-result-object v6

    .line 253
    const/4 v9, 0x2

    .line 254
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 255
    .line 256
    .line 257
    move-result-object v9

    .line 258
    invoke-static {v6, v9}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    move-result v6

    .line 262
    if-eqz v6, :cond_b

    .line 263
    .line 264
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 265
    .line 266
    .line 267
    move-result-object v2

    .line 268
    sget-object v3, Lpc1;->n:Lce;

    .line 269
    .line 270
    invoke-virtual {v2, v3, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 271
    .line 272
    .line 273
    goto/16 :goto_3

    .line 274
    .line 275
    :cond_b
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 276
    .line 277
    .line 278
    move-result-object v6

    .line 279
    invoke-virtual {v6, v7, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 280
    .line 281
    .line 282
    move-result-object v6

    .line 283
    const/4 v9, 0x3

    .line 284
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 285
    .line 286
    .line 287
    move-result-object v9

    .line 288
    invoke-static {v6, v9}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    move-result v6

    .line 292
    if-eqz v6, :cond_c

    .line 293
    .line 294
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 295
    .line 296
    .line 297
    move-result-object v2

    .line 298
    sget-object v3, Lpc1;->n:Lce;

    .line 299
    .line 300
    invoke-virtual {v2, v3, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 301
    .line 302
    .line 303
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 304
    .line 305
    .line 306
    move-result-object v1

    .line 307
    sget-object v2, Lpc1;->o:Lce;

    .line 308
    .line 309
    invoke-virtual {v1, v2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 310
    .line 311
    .line 312
    goto/16 :goto_3

    .line 313
    .line 314
    :cond_c
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 315
    .line 316
    .line 317
    move-result-object v1

    .line 318
    invoke-virtual {v1, v7, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 319
    .line 320
    .line 321
    move-result-object v1

    .line 322
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 323
    .line 324
    .line 325
    move-result-object v6

    .line 326
    invoke-static {v1, v6}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 327
    .line 328
    .line 329
    move-result v1

    .line 330
    if-eqz v1, :cond_d

    .line 331
    .line 332
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 333
    .line 334
    .line 335
    move-result-object v1

    .line 336
    sget-object v2, Lpc1;->n:Lce;

    .line 337
    .line 338
    const/16 v3, 0x1005

    .line 339
    .line 340
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 341
    .line 342
    .line 343
    move-result-object v3

    .line 344
    invoke-virtual {v1, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 345
    .line 346
    .line 347
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 348
    .line 349
    .line 350
    move-result-object v1

    .line 351
    sget-object v2, Lpc1;->p:Lce;

    .line 352
    .line 353
    sget-object v3, Lzi0;->c:Lzi0;

    .line 354
    .line 355
    invoke-virtual {v1, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 356
    .line 357
    .line 358
    goto :goto_3

    .line 359
    :cond_d
    if-eqz v8, :cond_e

    .line 360
    .line 361
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 362
    .line 363
    .line 364
    move-result-object v1

    .line 365
    sget-object v2, Lpc1;->n:Lce;

    .line 366
    .line 367
    invoke-virtual {v1, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 368
    .line 369
    .line 370
    goto :goto_3

    .line 371
    :cond_e
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 372
    .line 373
    .line 374
    move-result-object v1

    .line 375
    sget-object v6, Lrc1;->x:Lce;

    .line 376
    .line 377
    invoke-virtual {v1, v6, v15}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 378
    .line 379
    .line 380
    move-result-object v1

    .line 381
    check-cast v1, Ljava/util/List;

    .line 382
    .line 383
    if-nez v1, :cond_f

    .line 384
    .line 385
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 386
    .line 387
    .line 388
    move-result-object v1

    .line 389
    sget-object v2, Lpc1;->n:Lce;

    .line 390
    .line 391
    invoke-virtual {v1, v2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 392
    .line 393
    .line 394
    goto :goto_3

    .line 395
    :cond_f
    invoke-static {v4, v1}, Lac1;->M(ILjava/util/List;)Z

    .line 396
    .line 397
    .line 398
    move-result v4

    .line 399
    if-eqz v4, :cond_10

    .line 400
    .line 401
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 402
    .line 403
    .line 404
    move-result-object v1

    .line 405
    sget-object v2, Lpc1;->n:Lce;

    .line 406
    .line 407
    invoke-virtual {v1, v2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 408
    .line 409
    .line 410
    goto :goto_3

    .line 411
    :cond_10
    invoke-static {v2, v1}, Lac1;->M(ILjava/util/List;)Z

    .line 412
    .line 413
    .line 414
    move-result v1

    .line 415
    if-eqz v1, :cond_11

    .line 416
    .line 417
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 418
    .line 419
    .line 420
    move-result-object v1

    .line 421
    sget-object v2, Lpc1;->n:Lce;

    .line 422
    .line 423
    invoke-virtual {v1, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 424
    .line 425
    .line 426
    :cond_11
    :goto_3
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 427
    .line 428
    .line 429
    move-result-object v1

    .line 430
    sget-object v2, Lm33;->N:Lce;

    .line 431
    .line 432
    invoke-virtual {v1, v2, v12}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 433
    .line 434
    .line 435
    move-result-object v1

    .line 436
    invoke-virtual {v10, v1}, Ljava/lang/Boolean;->equals(Ljava/lang/Object;)Z

    .line 437
    .line 438
    .line 439
    move-result v1

    .line 440
    if-nez v1, :cond_12

    .line 441
    .line 442
    invoke-interface {v0}, Ldt;->H()Landroid/graphics/Rect;

    .line 443
    .line 444
    .line 445
    move-result-object v1

    .line 446
    new-instance v3, Landroid/util/Size;

    .line 447
    .line 448
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 449
    .line 450
    .line 451
    move-result v4

    .line 452
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 453
    .line 454
    .line 455
    move-result v1

    .line 456
    invoke-direct {v3, v4, v1}, Landroid/util/Size;-><init>(II)V

    .line 457
    .line 458
    .line 459
    new-instance v1, Las2;

    .line 460
    .line 461
    invoke-direct {v1, v0, v3}, Las2;-><init>(Ldt;Landroid/util/Size;)V

    .line 462
    .line 463
    .line 464
    invoke-interface/range {p2 .. p2}, Ll33;->h()Lm33;

    .line 465
    .line 466
    .line 467
    move-result-object v3

    .line 468
    invoke-virtual {v1, v3}, Las2;->b(Lm33;)Ljava/util/List;

    .line 469
    .line 470
    .line 471
    move-result-object v1

    .line 472
    invoke-interface {v0, v1}, Ldt;->k0(Ljava/util/List;)Z

    .line 473
    .line 474
    .line 475
    move-result v0

    .line 476
    if-nez v0, :cond_12

    .line 477
    .line 478
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 479
    .line 480
    .line 481
    move-result-object v0

    .line 482
    invoke-virtual {v0, v2, v10}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 483
    .line 484
    .line 485
    :cond_12
    invoke-interface/range {p2 .. p2}, Ll33;->h()Lm33;

    .line 486
    .line 487
    .line 488
    move-result-object v0

    .line 489
    return-object v0
.end method

.method public final x(I)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lac1;->O(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final z()V
    .locals 1

    .line 1
    iget-object v0, p0, Lac1;->A:Lsi2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lsi2;->c()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Lsi2;->b()V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lac1;->D:Lru2;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Lru2;->a()V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method
