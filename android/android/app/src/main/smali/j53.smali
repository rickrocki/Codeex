.class public final Lj53;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final K:Lh53;


# instance fields
.field public A:Lct2;

.field public B:I

.field public C:Lpe;

.field public D:Landroid/graphics/Rect;

.field public E:I

.field public F:Z

.field public G:Li53;

.field public H:Lik2;

.field public I:Lqp1;

.field public final J:Lpu;

.field public v:Lzc0;

.field public w:Lts2;

.field public x:Lpf;

.field public y:Lhk2;

.field public z:Lfn;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lh53;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lj53;->K:Lh53;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lk53;)V
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Lk23;-><init>(Lm33;)V

    .line 2
    .line 3
    .line 4
    sget-object p1, Lpf;->d:Lpf;

    .line 5
    .line 6
    iput-object p1, p0, Lj53;->x:Lpf;

    .line 7
    .line 8
    new-instance p1, Lhk2;

    .line 9
    .line 10
    invoke-direct {p1}, Lgk2;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lj53;->y:Lhk2;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    iput-object p1, p0, Lj53;->z:Lfn;

    .line 17
    .line 18
    const/4 p1, 0x3

    .line 19
    iput p1, p0, Lj53;->B:I

    .line 20
    .line 21
    const/4 v0, 0x0

    .line 22
    iput-boolean v0, p0, Lj53;->F:Z

    .line 23
    .line 24
    new-instance v0, Lpu;

    .line 25
    .line 26
    invoke-direct {v0, p0, p1}, Lpu;-><init>(Ljava/lang/Object;B)V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Lj53;->J:Lpu;

    .line 30
    .line 31
    return-void
.end method

.method public static J(Ljava/util/HashSet;IILandroid/util/Size;Lp53;)V
    .locals 3

    .line 1
    const-string v0, "VideoCapture"

    .line 2
    .line 3
    invoke-virtual {p3}, Landroid/util/Size;->getWidth()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-gt p1, v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {p3}, Landroid/util/Size;->getHeight()I

    .line 10
    .line 11
    .line 12
    move-result p3

    .line 13
    if-gt p2, p3, :cond_0

    .line 14
    .line 15
    :try_start_0
    invoke-interface {p4, p1}, Lp53;->j(I)Landroid/util/Range;

    .line 16
    .line 17
    .line 18
    move-result-object p3

    .line 19
    new-instance v1, Landroid/util/Size;

    .line 20
    .line 21
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    invoke-virtual {p3, v2}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 26
    .line 27
    .line 28
    move-result-object p3

    .line 29
    check-cast p3, Ljava/lang/Integer;

    .line 30
    .line 31
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 32
    .line 33
    .line 34
    move-result p3

    .line 35
    invoke-direct {v1, p1, p3}, Landroid/util/Size;-><init>(II)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p0, v1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 39
    .line 40
    .line 41
    goto :goto_0

    .line 42
    :catch_0
    move-exception p3

    .line 43
    new-instance v1, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string v2, "No supportedHeights for width: "

    .line 46
    .line 47
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-static {v0, v1, p3}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 58
    .line 59
    .line 60
    :goto_0
    :try_start_1
    invoke-interface {p4, p2}, Lp53;->i(I)Landroid/util/Range;

    .line 61
    .line 62
    .line 63
    move-result-object p3

    .line 64
    new-instance p4, Landroid/util/Size;

    .line 65
    .line 66
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p3, p1}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    check-cast p1, Ljava/lang/Integer;

    .line 75
    .line 76
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 77
    .line 78
    .line 79
    move-result p1

    .line 80
    invoke-direct {p4, p1, p2}, Landroid/util/Size;-><init>(II)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {p0, p4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :catch_1
    move-exception p0

    .line 88
    new-instance p1, Ljava/lang/StringBuilder;

    .line 89
    .line 90
    const-string p3, "No supportedWidths for height: "

    .line 91
    .line 92
    invoke-direct {p1, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    invoke-static {v0, p1, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 103
    .line 104
    .line 105
    :cond_0
    :goto_1
    return-void
.end method

.method public static K(ZIILandroid/util/Range;)I
    .locals 1

    .line 1
    rem-int v0, p1, p2

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    sub-int/2addr p1, v0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    sub-int/2addr p2, v0

    .line 10
    add-int/2addr p1, p2

    .line 11
    :cond_1
    :goto_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p3, p0}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Ljava/lang/Integer;

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0
.end method


# virtual methods
.method public final A(Lyp;)Lqf;
    .locals 3

    .line 1
    iget-object v0, p0, Lj53;->y:Lhk2;

    .line 2
    .line 3
    iget-object v0, v0, Lgk2;->b:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lj53;->y:Lhk2;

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
    .locals 5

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
    const-string v0, "VideoCapture"

    .line 24
    .line 25
    invoke-static {v0, p2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    invoke-static {p2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    invoke-interface {p2}, Lgt;->a()Lzs;

    .line 36
    .line 37
    .line 38
    move-result-object p2

    .line 39
    iget v0, p1, Lqf;->d:I

    .line 40
    .line 41
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-interface {v1, p2, v0}, Lv53;->e(Lzs;I)Lgm0;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    iget-object v0, p1, Lqf;->a:Landroid/util/Size;

    .line 50
    .line 51
    iget-object v1, p1, Lqf;->c:Lzi0;

    .line 52
    .line 53
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p2, v1}, Lgm0;->a(Lzi0;)Lfx;

    .line 63
    .line 64
    .line 65
    move-result-object p2

    .line 66
    const/4 v2, 0x0

    .line 67
    if-eqz p2, :cond_0

    .line 68
    .line 69
    invoke-virtual {p2, v0}, Lfx;->a(Landroid/util/Size;)Ldg;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    goto :goto_0

    .line 74
    :cond_0
    move-object p2, v2

    .line 75
    :goto_0
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 76
    .line 77
    .line 78
    move-result-object v3

    .line 79
    invoke-interface {v3}, Lv53;->a()Lix1;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    invoke-interface {v3}, Lix1;->p()Lom1;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    invoke-interface {v3}, Ljava/util/concurrent/Future;->isDone()Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-eqz v4, :cond_1

    .line 92
    .line 93
    :try_start_0
    invoke-interface {v3}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v2
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 97
    :cond_1
    check-cast v2, Lfq1;

    .line 98
    .line 99
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    invoke-static {v2, v1, p2}, Lnj3;->E(Lfq1;Lzi0;Ldg;)Lqp1;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    iput-object p2, p0, Lj53;->I:Lqp1;

    .line 107
    .line 108
    iget-object p2, p0, Lk23;->j:Lqf;

    .line 109
    .line 110
    iget-boolean v2, p0, Lk23;->a:Z

    .line 111
    .line 112
    if-eqz v2, :cond_3

    .line 113
    .line 114
    if-eqz p2, :cond_3

    .line 115
    .line 116
    iget-object v2, p2, Lqf;->a:Landroid/util/Size;

    .line 117
    .line 118
    invoke-static {v2, v0}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 119
    .line 120
    .line 121
    move-result v0

    .line 122
    if-eqz v0, :cond_2

    .line 123
    .line 124
    iget-object p2, p2, Lqf;->c:Lzi0;

    .line 125
    .line 126
    invoke-static {p2, v1}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result p2

    .line 130
    if-nez p2, :cond_3

    .line 131
    .line 132
    :cond_2
    invoke-virtual {p0, p1}, Lj53;->U(Lqf;)V

    .line 133
    .line 134
    .line 135
    :cond_3
    return-object p1

    .line 136
    :catch_0
    move-exception p0

    .line 137
    goto :goto_1

    .line 138
    :catch_1
    move-exception p0

    .line 139
    :goto_1
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 140
    .line 141
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/Throwable;)V

    .line 142
    .line 143
    .line 144
    throw p1
.end method

.method public final C()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lj53;->I:Lqp1;

    .line 3
    .line 4
    return-void
.end method

.method public final F(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-virtual {p0}, Lj53;->R()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final L(Lqf;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lj53;->y:Lhk2;

    .line 2
    .line 3
    iget-object v1, p0, Lj53;->x:Lpf;

    .line 4
    .line 5
    iget v2, v1, Lpf;->a:I

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    const/4 v4, 0x0

    .line 9
    const/4 v5, -0x1

    .line 10
    if-ne v2, v5, :cond_0

    .line 11
    .line 12
    move v2, v3

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move v2, v4

    .line 15
    :goto_0
    iget v1, v1, Lpf;->b:I

    .line 16
    .line 17
    if-ne v1, v3, :cond_1

    .line 18
    .line 19
    move v1, v3

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move v1, v4

    .line 22
    :goto_1
    if-eqz v2, :cond_2

    .line 23
    .line 24
    if-eqz v1, :cond_2

    .line 25
    .line 26
    const-string p0, "Unexpected stream state, stream is error but active"

    .line 27
    .line 28
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_2
    iget-object v6, v0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 33
    .line 34
    invoke-interface {v6}, Ljava/util/Set;->clear()V

    .line 35
    .line 36
    .line 37
    iget-object v6, v0, Lgk2;->b:Lhx;

    .line 38
    .line 39
    iget-object v6, v6, Lhx;->Z:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v6, Ljava/util/HashSet;

    .line 42
    .line 43
    invoke-virtual {v6}, Ljava/util/HashSet;->clear()V

    .line 44
    .line 45
    .line 46
    iget-object p1, p1, Lqf;->c:Lzi0;

    .line 47
    .line 48
    if-nez v2, :cond_5

    .line 49
    .line 50
    iget-object v2, p0, Lj53;->v:Lzc0;

    .line 51
    .line 52
    if-eqz v2, :cond_5

    .line 53
    .line 54
    if-eqz v1, :cond_3

    .line 55
    .line 56
    const/4 v6, 0x0

    .line 57
    invoke-virtual {v0, v2, p1, v6, v5}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 58
    .line 59
    .line 60
    goto :goto_2

    .line 61
    :cond_3
    invoke-static {v2}, Lnf;->a(Lzc0;)Ll8;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    if-eqz p1, :cond_4

    .line 66
    .line 67
    iput-object p1, v2, Ll8;->b0:Ljava/lang/Object;

    .line 68
    .line 69
    invoke-virtual {v2}, Ll8;->d()Lnf;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    iget-object v2, v0, Lgk2;->a:Ljava/util/LinkedHashSet;

    .line 74
    .line 75
    invoke-interface {v2, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_4
    const-string p0, "Null dynamicRange"

    .line 80
    .line 81
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    return-void

    .line 85
    :cond_5
    :goto_2
    iget-object p1, p0, Lj53;->z:Lfn;

    .line 86
    .line 87
    if-eqz p1, :cond_6

    .line 88
    .line 89
    invoke-virtual {p1, v4}, Lfn;->cancel(Z)Z

    .line 90
    .line 91
    .line 92
    move-result p1

    .line 93
    if-eqz p1, :cond_6

    .line 94
    .line 95
    const-string p1, "VideoCapture"

    .line 96
    .line 97
    const-string v2, "A newer surface update is requested. Previous surface update cancelled."

    .line 98
    .line 99
    invoke-static {p1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    :cond_6
    new-instance p1, Lri2;

    .line 103
    .line 104
    invoke-direct {p1, p0, v0}, Lri2;-><init>(Lj53;Lhk2;)V

    .line 105
    .line 106
    .line 107
    invoke-static {p1}, Lkw3;->a(Ldn;)Lfn;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    iput-object p1, p0, Lj53;->z:Lfn;

    .line 112
    .line 113
    new-instance v0, Lw5;

    .line 114
    .line 115
    invoke-direct {v0, p0, p1, v1}, Lw5;-><init>(Lj53;Lfn;Z)V

    .line 116
    .line 117
    .line 118
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 119
    .line 120
    .line 121
    move-result-object v1

    .line 122
    invoke-static {p1, v0, v1}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 123
    .line 124
    .line 125
    iget-object p1, p0, Lj53;->y:Lhk2;

    .line 126
    .line 127
    invoke-virtual {p1}, Lhk2;->b()Llk2;

    .line 128
    .line 129
    .line 130
    move-result-object p1

    .line 131
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    new-instance v0, Ljava/util/ArrayList;

    .line 136
    .line 137
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 138
    .line 139
    .line 140
    aget-object p1, p1, v4

    .line 141
    .line 142
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    invoke-virtual {p0, p1}, Lk23;->H(Ljava/util/List;)V

    .line 153
    .line 154
    .line 155
    return-void
.end method

.method public final M()V
    .locals 2

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lj53;->H:Lik2;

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
    iput-object v1, p0, Lj53;->H:Lik2;

    .line 13
    .line 14
    :cond_0
    iget-object v0, p0, Lj53;->v:Lzc0;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0}, Lzc0;->a()V

    .line 19
    .line 20
    .line 21
    iput-object v1, p0, Lj53;->v:Lzc0;

    .line 22
    .line 23
    :cond_1
    iget-object v0, p0, Lj53;->C:Lpe;

    .line 24
    .line 25
    if-eqz v0, :cond_2

    .line 26
    .line 27
    invoke-virtual {v0}, Lpe;->p()V

    .line 28
    .line 29
    .line 30
    iput-object v1, p0, Lj53;->C:Lpe;

    .line 31
    .line 32
    :cond_2
    iget-object v0, p0, Lj53;->w:Lts2;

    .line 33
    .line 34
    if-eqz v0, :cond_3

    .line 35
    .line 36
    invoke-virtual {v0}, Lts2;->c()V

    .line 37
    .line 38
    .line 39
    iput-object v1, p0, Lj53;->w:Lts2;

    .line 40
    .line 41
    :cond_3
    iput-object v1, p0, Lj53;->D:Landroid/graphics/Rect;

    .line 42
    .line 43
    iput-object v1, p0, Lj53;->A:Lct2;

    .line 44
    .line 45
    const/4 v0, 0x0

    .line 46
    iput v0, p0, Lj53;->E:I

    .line 47
    .line 48
    iput-boolean v0, p0, Lj53;->F:Z

    .line 49
    .line 50
    return-void
.end method

.method public final N(Lgt;)I
    .locals 2

    .line 1
    invoke-virtual {p0, p1}, Lk23;->q(Lgt;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0, p1, v0}, Lk23;->j(Lgt;Z)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {p0, p1}, Lj53;->T(Lgt;)Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_1

    .line 14
    .line 15
    iget-object p0, p0, Lj53;->x:Lpf;

    .line 16
    .line 17
    iget-object p0, p0, Lpf;->c:Lvf;

    .line 18
    .line 19
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    iget p1, p0, Lvf;->b:I

    .line 23
    .line 24
    iget-boolean p0, p0, Lvf;->f:Z

    .line 25
    .line 26
    if-eq v0, p0, :cond_0

    .line 27
    .line 28
    neg-int p1, p1

    .line 29
    :cond_0
    sub-int/2addr v1, p1

    .line 30
    invoke-static {v1}, Lwy2;->k(I)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    return p0

    .line 35
    :cond_1
    return v1
.end method

.method public final O()La82;
    .locals 2

    .line 1
    iget-object p0, p0, Lk23;->h:Ljava/util/HashSet;

    .line 2
    .line 3
    if-eqz p0, :cond_1

    .line 4
    .line 5
    new-instance v0, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lq21;

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-eqz p0, :cond_2

    .line 32
    .line 33
    :cond_1
    const/4 p0, 0x0

    .line 34
    return-object p0

    .line 35
    :cond_2
    sget-object p0, La82;->c:La82;

    .line 36
    .line 37
    sget-object p0, Lne;->c:Lne;

    .line 38
    .line 39
    invoke-static {v0, p0}, La82;->a(Ljava/util/List;Lne;)La82;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0
.end method

.method public final P()Lv53;
    .locals 1

    .line 1
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    check-cast p0, Lk53;

    .line 4
    .line 5
    sget-object v0, Lk53;->X:Lce;

    .line 6
    .line 7
    invoke-interface {p0, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lv53;

    .line 12
    .line 13
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    return-object p0
.end method

.method public final Q(Lgt;Lk53;ILandroid/graphics/Rect;Landroid/util/Size;Lzi0;Z)Z
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    if-eq p3, v1, :cond_5

    .line 4
    .line 5
    if-nez p7, :cond_6

    .line 6
    .line 7
    invoke-interface {p1}, Lgt;->q()Z

    .line 8
    .line 9
    .line 10
    move-result p3

    .line 11
    if-eqz p3, :cond_0

    .line 12
    .line 13
    sget-object p3, Lk53;->Z:Lce;

    .line 14
    .line 15
    sget-object p7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 16
    .line 17
    invoke-interface {p2, p3, p7}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    check-cast p2, Ljava/lang/Boolean;

    .line 22
    .line 23
    invoke-static {p2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    if-nez p2, :cond_6

    .line 31
    .line 32
    :cond_0
    invoke-interface {p1}, Lgt;->q()Z

    .line 33
    .line 34
    .line 35
    move-result p2

    .line 36
    if-eqz p2, :cond_1

    .line 37
    .line 38
    sget-object p2, Lve0;->a:Lf82;

    .line 39
    .line 40
    invoke-static {p2}, Landroidx/camera/core/internal/compat/quirk/SurfaceProcessingQuirk;->a(Lf82;)Z

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    if-nez p2, :cond_6

    .line 45
    .line 46
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    invoke-interface {p2}, Ldt;->t0()Lf82;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    invoke-static {p2}, Landroidx/camera/core/internal/compat/quirk/SurfaceProcessingQuirk;->a(Lf82;)Z

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    if-nez p2, :cond_6

    .line 59
    .line 60
    :cond_1
    const-class p2, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;

    .line 61
    .line 62
    sget-object p3, Lve0;->a:Lf82;

    .line 63
    .line 64
    invoke-virtual {p3, p2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    check-cast p2, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;

    .line 69
    .line 70
    invoke-interface {p1}, Lgt;->q()Z

    .line 71
    .line 72
    .line 73
    move-result p3

    .line 74
    if-eqz p3, :cond_3

    .line 75
    .line 76
    if-eqz p2, :cond_3

    .line 77
    .line 78
    sget-object p2, Lzi0;->d:Lzi0;

    .line 79
    .line 80
    if-eq p6, p2, :cond_2

    .line 81
    .line 82
    move p2, v1

    .line 83
    goto :goto_0

    .line 84
    :cond_2
    move p2, v0

    .line 85
    :goto_0
    invoke-static {}, Landroidx/camera/video/internal/compat/quirk/HdrRepeatingRequestFailureQuirk;->e()Z

    .line 86
    .line 87
    .line 88
    move-result p3

    .line 89
    if-eqz p3, :cond_3

    .line 90
    .line 91
    if-nez p2, :cond_6

    .line 92
    .line 93
    :cond_3
    invoke-virtual {p5}, Landroid/util/Size;->getWidth()I

    .line 94
    .line 95
    .line 96
    move-result p2

    .line 97
    invoke-virtual {p4}, Landroid/graphics/Rect;->width()I

    .line 98
    .line 99
    .line 100
    move-result p3

    .line 101
    if-ne p2, p3, :cond_6

    .line 102
    .line 103
    invoke-virtual {p5}, Landroid/util/Size;->getHeight()I

    .line 104
    .line 105
    .line 106
    move-result p2

    .line 107
    invoke-virtual {p4}, Landroid/graphics/Rect;->height()I

    .line 108
    .line 109
    .line 110
    move-result p3

    .line 111
    if-ne p2, p3, :cond_6

    .line 112
    .line 113
    invoke-interface {p1}, Lgt;->q()Z

    .line 114
    .line 115
    .line 116
    move-result p2

    .line 117
    if-eqz p2, :cond_4

    .line 118
    .line 119
    invoke-virtual {p0, p1}, Lk23;->q(Lgt;)Z

    .line 120
    .line 121
    .line 122
    move-result p2

    .line 123
    if-eqz p2, :cond_4

    .line 124
    .line 125
    return v1

    .line 126
    :cond_4
    invoke-virtual {p0, p1}, Lj53;->T(Lgt;)Z

    .line 127
    .line 128
    .line 129
    move-result p0

    .line 130
    if-nez p0, :cond_6

    .line 131
    .line 132
    :cond_5
    return v0

    .line 133
    :cond_6
    return v1
.end method

.method public final R()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lj53;->w:Lts2;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lj53;->N(Lgt;)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    iput v0, p0, Lj53;->E:I

    .line 16
    .line 17
    invoke-virtual {p0}, Lk23;->c()I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    new-instance v2, Lm72;

    .line 22
    .line 23
    const/4 v3, 0x2

    .line 24
    invoke-direct {v2, v1, v0, p0, v3}, Lm72;-><init>(Ljava/lang/Object;IIB)V

    .line 25
    .line 26
    .line 27
    invoke-static {v2}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    return-void
.end method

.method public final S(I)V
    .locals 1

    .line 1
    iget v0, p0, Lj53;->B:I

    .line 2
    .line 3
    if-eq p1, v0, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lj53;->B:I

    .line 6
    .line 7
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p0, p1}, Lv53;->c(I)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final T(Lgt;)Z
    .locals 0

    .line 1
    invoke-interface {p1}, Lgt;->q()Z

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lj53;->x:Lpf;

    .line 8
    .line 9
    iget-object p0, p0, Lpf;->c:Lvf;

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public final U(Lqf;)V
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v8, p1

    .line 4
    .line 5
    const/4 v1, 0x4

    .line 6
    invoke-virtual {v0, v1}, Lj53;->S(I)V

    .line 7
    .line 8
    .line 9
    iget-object v1, v0, Lk23;->i:Lm33;

    .line 10
    .line 11
    move-object v2, v1

    .line 12
    check-cast v2, Lk53;

    .line 13
    .line 14
    invoke-static {}, Lny3;->a()V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0}, Lj53;->M()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Lk23;->e()Lgt;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    iget-object v5, v8, Lqf;->a:Landroid/util/Size;

    .line 28
    .line 29
    new-instance v9, Lpm2;

    .line 30
    .line 31
    const/16 v3, 0x11

    .line 32
    .line 33
    invoke-direct {v9, v0, v3}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 34
    .line 35
    .line 36
    iget-object v3, v8, Lqf;->e:Landroid/util/Range;

    .line 37
    .line 38
    sget-object v4, Lqf;->h:Landroid/util/Range;

    .line 39
    .line 40
    invoke-static {v3, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v4

    .line 44
    const/4 v10, 0x1

    .line 45
    if-eqz v4, :cond_0

    .line 46
    .line 47
    iget v3, v8, Lqf;->d:I

    .line 48
    .line 49
    if-ne v3, v10, :cond_1

    .line 50
    .line 51
    sget-object v3, Lh53;->c:Landroid/util/Range;

    .line 52
    .line 53
    :cond_0
    :goto_0
    move-object v11, v3

    .line 54
    goto :goto_1

    .line 55
    :cond_1
    sget-object v3, Lh53;->b:Landroid/util/Range;

    .line 56
    .line 57
    goto :goto_0

    .line 58
    :goto_1
    iget v3, v8, Lqf;->d:I

    .line 59
    .line 60
    iget-object v6, v8, Lqf;->c:Lzi0;

    .line 61
    .line 62
    iget-object v4, v0, Lj53;->I:Lqp1;

    .line 63
    .line 64
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    sget-object v7, Lk53;->Y:Lce;

    .line 68
    .line 69
    invoke-interface {v2, v7}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v7

    .line 73
    check-cast v7, Lq53;

    .line 74
    .line 75
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    iget-object v7, v4, Lqp1;->b:Lu53;

    .line 79
    .line 80
    iget-object v7, v7, Lu53;->a:Ljava/lang/String;

    .line 81
    .line 82
    invoke-static {v7}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 83
    .line 84
    .line 85
    move-result-object v12

    .line 86
    const-string v13, "VideoCapture"

    .line 87
    .line 88
    if-nez v12, :cond_2

    .line 89
    .line 90
    const-string v7, "Can\'t find videoEncoderInfo"

    .line 91
    .line 92
    invoke-static {v13, v7}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    :cond_2
    invoke-virtual {v0, v1}, Lj53;->N(Lgt;)I

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    iput v7, v0, Lj53;->E:I

    .line 100
    .line 101
    iget-object v7, v0, Lk23;->m:Landroid/graphics/Rect;

    .line 102
    .line 103
    const/4 v14, 0x0

    .line 104
    if-nez v7, :cond_3

    .line 105
    .line 106
    new-instance v7, Landroid/graphics/Rect;

    .line 107
    .line 108
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 109
    .line 110
    .line 111
    move-result v15

    .line 112
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 113
    .line 114
    .line 115
    move-result v10

    .line 116
    invoke-direct {v7, v14, v14, v15, v10}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 117
    .line 118
    .line 119
    :cond_3
    if-eqz v12, :cond_b

    .line 120
    .line 121
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 122
    .line 123
    .line 124
    move-result v15

    .line 125
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 126
    .line 127
    .line 128
    move-result v10

    .line 129
    invoke-interface {v12, v15, v10}, Lp53;->a(II)Z

    .line 130
    .line 131
    .line 132
    move-result v10

    .line 133
    if-nez v10, :cond_b

    .line 134
    .line 135
    invoke-static {v7}, Lwy2;->h(Landroid/graphics/Rect;)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    invoke-virtual {v12}, Lq62;->c()I

    .line 140
    .line 141
    .line 142
    move-result v15

    .line 143
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 144
    .line 145
    .line 146
    move-result-object v15

    .line 147
    invoke-virtual {v12}, Lq62;->k()I

    .line 148
    .line 149
    .line 150
    move-result v16

    .line 151
    invoke-static/range {v16 .. v16}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 152
    .line 153
    .line 154
    move-result-object v14

    .line 155
    move-object/from16 v16, v2

    .line 156
    .line 157
    invoke-virtual {v12}, Lq62;->l()Landroid/util/Range;

    .line 158
    .line 159
    .line 160
    move-result-object v2

    .line 161
    move/from16 v17, v3

    .line 162
    .line 163
    invoke-virtual {v12}, Lq62;->n()Landroid/util/Range;

    .line 164
    .line 165
    .line 166
    move-result-object v3

    .line 167
    filled-new-array {v10, v15, v14, v2, v3}, [Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object v2

    .line 171
    const-string v3, "Adjust cropRect %s by width/height alignment %d/%d and supported widths %s / supported heights %s"

    .line 172
    .line 173
    invoke-static {v3, v2}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v2

    .line 177
    invoke-static {v13, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    invoke-virtual {v12}, Lq62;->l()Landroid/util/Range;

    .line 181
    .line 182
    .line 183
    move-result-object v2

    .line 184
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 185
    .line 186
    .line 187
    move-result v3

    .line 188
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 189
    .line 190
    .line 191
    move-result-object v3

    .line 192
    invoke-virtual {v2, v3}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 193
    .line 194
    .line 195
    move-result v2

    .line 196
    if-eqz v2, :cond_4

    .line 197
    .line 198
    invoke-virtual {v12}, Lq62;->n()Landroid/util/Range;

    .line 199
    .line 200
    .line 201
    move-result-object v2

    .line 202
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 203
    .line 204
    .line 205
    move-result v3

    .line 206
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 207
    .line 208
    .line 209
    move-result-object v3

    .line 210
    invoke-virtual {v2, v3}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 211
    .line 212
    .line 213
    move-result v2

    .line 214
    if-nez v2, :cond_5

    .line 215
    .line 216
    :cond_4
    invoke-virtual {v12}, Lq62;->n()Landroid/util/Range;

    .line 217
    .line 218
    .line 219
    move-result-object v2

    .line 220
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 221
    .line 222
    .line 223
    move-result v3

    .line 224
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 225
    .line 226
    .line 227
    move-result-object v3

    .line 228
    invoke-virtual {v2, v3}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 229
    .line 230
    .line 231
    move-result v2

    .line 232
    if-eqz v2, :cond_5

    .line 233
    .line 234
    invoke-virtual {v12}, Lq62;->l()Landroid/util/Range;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 239
    .line 240
    .line 241
    move-result v3

    .line 242
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 243
    .line 244
    .line 245
    move-result-object v3

    .line 246
    invoke-virtual {v2, v3}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 247
    .line 248
    .line 249
    move-result v2

    .line 250
    if-eqz v2, :cond_5

    .line 251
    .line 252
    new-instance v2, Lit2;

    .line 253
    .line 254
    invoke-direct {v2, v12}, Lit2;-><init>(Lq62;)V

    .line 255
    .line 256
    .line 257
    goto :goto_2

    .line 258
    :cond_5
    move-object v2, v12

    .line 259
    :goto_2
    invoke-interface {v2}, Lp53;->c()I

    .line 260
    .line 261
    .line 262
    move-result v3

    .line 263
    invoke-interface {v2}, Lp53;->k()I

    .line 264
    .line 265
    .line 266
    move-result v10

    .line 267
    invoke-interface {v2}, Lp53;->l()Landroid/util/Range;

    .line 268
    .line 269
    .line 270
    move-result-object v14

    .line 271
    invoke-interface {v2}, Lp53;->n()Landroid/util/Range;

    .line 272
    .line 273
    .line 274
    move-result-object v15

    .line 275
    move-object/from16 v18, v6

    .line 276
    .line 277
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 278
    .line 279
    .line 280
    move-result v6

    .line 281
    move-object/from16 v19, v12

    .line 282
    .line 283
    const/4 v12, 0x1

    .line 284
    invoke-static {v12, v6, v3, v14}, Lj53;->K(ZIILandroid/util/Range;)I

    .line 285
    .line 286
    .line 287
    move-result v6

    .line 288
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 289
    .line 290
    .line 291
    move-result v12

    .line 292
    const/4 v8, 0x0

    .line 293
    invoke-static {v8, v12, v3, v14}, Lj53;->K(ZIILandroid/util/Range;)I

    .line 294
    .line 295
    .line 296
    move-result v3

    .line 297
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 298
    .line 299
    .line 300
    move-result v12

    .line 301
    const/4 v14, 0x1

    .line 302
    invoke-static {v14, v12, v10, v15}, Lj53;->K(ZIILandroid/util/Range;)I

    .line 303
    .line 304
    .line 305
    move-result v12

    .line 306
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 307
    .line 308
    .line 309
    move-result v14

    .line 310
    invoke-static {v8, v14, v10, v15}, Lj53;->K(ZIILandroid/util/Range;)I

    .line 311
    .line 312
    .line 313
    move-result v10

    .line 314
    new-instance v8, Ljava/util/HashSet;

    .line 315
    .line 316
    invoke-direct {v8}, Ljava/util/HashSet;-><init>()V

    .line 317
    .line 318
    .line 319
    invoke-static {v8, v6, v12, v5, v2}, Lj53;->J(Ljava/util/HashSet;IILandroid/util/Size;Lp53;)V

    .line 320
    .line 321
    .line 322
    invoke-static {v8, v6, v10, v5, v2}, Lj53;->J(Ljava/util/HashSet;IILandroid/util/Size;Lp53;)V

    .line 323
    .line 324
    .line 325
    invoke-static {v8, v3, v12, v5, v2}, Lj53;->J(Ljava/util/HashSet;IILandroid/util/Size;Lp53;)V

    .line 326
    .line 327
    .line 328
    invoke-static {v8, v3, v10, v5, v2}, Lj53;->J(Ljava/util/HashSet;IILandroid/util/Size;Lp53;)V

    .line 329
    .line 330
    .line 331
    invoke-virtual {v8}, Ljava/util/HashSet;->isEmpty()Z

    .line 332
    .line 333
    .line 334
    move-result v2

    .line 335
    if-eqz v2, :cond_6

    .line 336
    .line 337
    const-string v2, "Can\'t find valid cropped size"

    .line 338
    .line 339
    invoke-static {v13, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 340
    .line 341
    .line 342
    :goto_3
    move-object v8, v7

    .line 343
    goto/16 :goto_6

    .line 344
    .line 345
    :cond_6
    new-instance v2, Ljava/util/ArrayList;

    .line 346
    .line 347
    invoke-direct {v2, v8}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 348
    .line 349
    .line 350
    new-instance v3, Ljava/lang/StringBuilder;

    .line 351
    .line 352
    const-string v6, "candidatesList = "

    .line 353
    .line 354
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 355
    .line 356
    .line 357
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 358
    .line 359
    .line 360
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 361
    .line 362
    .line 363
    move-result-object v3

    .line 364
    invoke-static {v13, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 365
    .line 366
    .line 367
    new-instance v3, Le53;

    .line 368
    .line 369
    invoke-direct {v3, v7}, Le53;-><init>(Landroid/graphics/Rect;)V

    .line 370
    .line 371
    .line 372
    invoke-static {v3}, Ljava/util/Comparator;->comparingInt(Ljava/util/function/ToIntFunction;)Ljava/util/Comparator;

    .line 373
    .line 374
    .line 375
    move-result-object v3

    .line 376
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->sort(Ljava/util/Comparator;)V

    .line 377
    .line 378
    .line 379
    new-instance v3, Ljava/lang/StringBuilder;

    .line 380
    .line 381
    const-string v6, "sorted candidatesList = "

    .line 382
    .line 383
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 384
    .line 385
    .line 386
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 390
    .line 391
    .line 392
    move-result-object v3

    .line 393
    invoke-static {v13, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 394
    .line 395
    .line 396
    const/4 v8, 0x0

    .line 397
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 398
    .line 399
    .line 400
    move-result-object v2

    .line 401
    check-cast v2, Landroid/util/Size;

    .line 402
    .line 403
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 404
    .line 405
    .line 406
    move-result v3

    .line 407
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 408
    .line 409
    .line 410
    move-result v2

    .line 411
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 412
    .line 413
    .line 414
    move-result v6

    .line 415
    if-ne v3, v6, :cond_7

    .line 416
    .line 417
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 418
    .line 419
    .line 420
    move-result v6

    .line 421
    if-ne v2, v6, :cond_7

    .line 422
    .line 423
    const-string v2, "No need to adjust cropRect because crop size is valid."

    .line 424
    .line 425
    invoke-static {v13, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 426
    .line 427
    .line 428
    goto :goto_3

    .line 429
    :cond_7
    rem-int/lit8 v6, v3, 0x2

    .line 430
    .line 431
    if-nez v6, :cond_8

    .line 432
    .line 433
    rem-int/lit8 v6, v2, 0x2

    .line 434
    .line 435
    if-nez v6, :cond_8

    .line 436
    .line 437
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 438
    .line 439
    .line 440
    move-result v6

    .line 441
    if-gt v3, v6, :cond_8

    .line 442
    .line 443
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 444
    .line 445
    .line 446
    move-result v6

    .line 447
    if-gt v2, v6, :cond_8

    .line 448
    .line 449
    const/4 v6, 0x1

    .line 450
    :goto_4
    const/4 v8, 0x0

    .line 451
    goto :goto_5

    .line 452
    :cond_8
    const/4 v6, 0x0

    .line 453
    goto :goto_4

    .line 454
    :goto_5
    invoke-static {v8, v6}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 455
    .line 456
    .line 457
    new-instance v6, Landroid/graphics/Rect;

    .line 458
    .line 459
    invoke-direct {v6, v7}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 460
    .line 461
    .line 462
    invoke-virtual {v7}, Landroid/graphics/Rect;->width()I

    .line 463
    .line 464
    .line 465
    move-result v8

    .line 466
    if-eq v3, v8, :cond_9

    .line 467
    .line 468
    invoke-virtual {v7}, Landroid/graphics/Rect;->centerX()I

    .line 469
    .line 470
    .line 471
    move-result v8

    .line 472
    div-int/lit8 v10, v3, 0x2

    .line 473
    .line 474
    sub-int/2addr v8, v10

    .line 475
    const/4 v10, 0x0

    .line 476
    invoke-static {v10, v8}, Ljava/lang/Math;->max(II)I

    .line 477
    .line 478
    .line 479
    move-result v8

    .line 480
    iput v8, v6, Landroid/graphics/Rect;->left:I

    .line 481
    .line 482
    add-int/2addr v8, v3

    .line 483
    iput v8, v6, Landroid/graphics/Rect;->right:I

    .line 484
    .line 485
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 486
    .line 487
    .line 488
    move-result v10

    .line 489
    if-le v8, v10, :cond_9

    .line 490
    .line 491
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 492
    .line 493
    .line 494
    move-result v8

    .line 495
    iput v8, v6, Landroid/graphics/Rect;->right:I

    .line 496
    .line 497
    sub-int/2addr v8, v3

    .line 498
    iput v8, v6, Landroid/graphics/Rect;->left:I

    .line 499
    .line 500
    :cond_9
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 501
    .line 502
    .line 503
    move-result v3

    .line 504
    if-eq v2, v3, :cond_a

    .line 505
    .line 506
    invoke-virtual {v7}, Landroid/graphics/Rect;->centerY()I

    .line 507
    .line 508
    .line 509
    move-result v3

    .line 510
    div-int/lit8 v8, v2, 0x2

    .line 511
    .line 512
    sub-int/2addr v3, v8

    .line 513
    const/4 v8, 0x0

    .line 514
    invoke-static {v8, v3}, Ljava/lang/Math;->max(II)I

    .line 515
    .line 516
    .line 517
    move-result v3

    .line 518
    iput v3, v6, Landroid/graphics/Rect;->top:I

    .line 519
    .line 520
    add-int/2addr v3, v2

    .line 521
    iput v3, v6, Landroid/graphics/Rect;->bottom:I

    .line 522
    .line 523
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 524
    .line 525
    .line 526
    move-result v8

    .line 527
    if-le v3, v8, :cond_a

    .line 528
    .line 529
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 530
    .line 531
    .line 532
    move-result v3

    .line 533
    iput v3, v6, Landroid/graphics/Rect;->bottom:I

    .line 534
    .line 535
    sub-int/2addr v3, v2

    .line 536
    iput v3, v6, Landroid/graphics/Rect;->top:I

    .line 537
    .line 538
    :cond_a
    invoke-static {v7}, Lwy2;->h(Landroid/graphics/Rect;)Ljava/lang/String;

    .line 539
    .line 540
    .line 541
    move-result-object v2

    .line 542
    invoke-static {v6}, Lwy2;->h(Landroid/graphics/Rect;)Ljava/lang/String;

    .line 543
    .line 544
    .line 545
    move-result-object v3

    .line 546
    new-instance v7, Ljava/lang/StringBuilder;

    .line 547
    .line 548
    const-string v8, "Adjust cropRect from "

    .line 549
    .line 550
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 551
    .line 552
    .line 553
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 554
    .line 555
    .line 556
    const-string v2, " to "

    .line 557
    .line 558
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 559
    .line 560
    .line 561
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 562
    .line 563
    .line 564
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 565
    .line 566
    .line 567
    move-result-object v2

    .line 568
    invoke-static {v13, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 569
    .line 570
    .line 571
    move-object v8, v6

    .line 572
    goto :goto_6

    .line 573
    :cond_b
    move-object/from16 v16, v2

    .line 574
    .line 575
    move/from16 v17, v3

    .line 576
    .line 577
    move-object/from16 v18, v6

    .line 578
    .line 579
    move-object/from16 v19, v12

    .line 580
    .line 581
    goto/16 :goto_3

    .line 582
    .line 583
    :goto_6
    iget v2, v0, Lj53;->E:I

    .line 584
    .line 585
    invoke-virtual {v0, v1}, Lj53;->T(Lgt;)Z

    .line 586
    .line 587
    .line 588
    move-result v3

    .line 589
    if-eqz v3, :cond_c

    .line 590
    .line 591
    iget-object v3, v0, Lj53;->x:Lpf;

    .line 592
    .line 593
    iget-object v3, v3, Lpf;->c:Lvf;

    .line 594
    .line 595
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 596
    .line 597
    .line 598
    iget-object v3, v3, Lvf;->a:Landroid/graphics/Rect;

    .line 599
    .line 600
    invoke-static {v3}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 601
    .line 602
    .line 603
    move-result-object v3

    .line 604
    invoke-static {v2, v3}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 605
    .line 606
    .line 607
    move-result-object v2

    .line 608
    new-instance v3, Landroid/graphics/Rect;

    .line 609
    .line 610
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 611
    .line 612
    .line 613
    move-result v6

    .line 614
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 615
    .line 616
    .line 617
    move-result v2

    .line 618
    const/4 v10, 0x0

    .line 619
    invoke-direct {v3, v10, v10, v6, v2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 620
    .line 621
    .line 622
    goto :goto_7

    .line 623
    :cond_c
    const/4 v10, 0x0

    .line 624
    move-object v3, v8

    .line 625
    :goto_7
    iput-object v3, v0, Lj53;->D:Landroid/graphics/Rect;

    .line 626
    .line 627
    invoke-virtual {v0, v1}, Lj53;->T(Lgt;)Z

    .line 628
    .line 629
    .line 630
    move-result v2

    .line 631
    if-eqz v2, :cond_d

    .line 632
    .line 633
    invoke-virtual {v3, v8}, Landroid/graphics/Rect;->equals(Ljava/lang/Object;)Z

    .line 634
    .line 635
    .line 636
    move-result v2

    .line 637
    if-nez v2, :cond_d

    .line 638
    .line 639
    invoke-virtual {v3}, Landroid/graphics/Rect;->height()I

    .line 640
    .line 641
    .line 642
    move-result v2

    .line 643
    int-to-float v2, v2

    .line 644
    invoke-virtual {v8}, Landroid/graphics/Rect;->height()I

    .line 645
    .line 646
    .line 647
    move-result v3

    .line 648
    int-to-float v3, v3

    .line 649
    div-float/2addr v2, v3

    .line 650
    new-instance v3, Landroid/util/Size;

    .line 651
    .line 652
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 653
    .line 654
    .line 655
    move-result v6

    .line 656
    int-to-float v6, v6

    .line 657
    mul-float/2addr v6, v2

    .line 658
    float-to-double v6, v6

    .line 659
    invoke-static {v6, v7}, Ljava/lang/Math;->ceil(D)D

    .line 660
    .line 661
    .line 662
    move-result-wide v6

    .line 663
    double-to-int v6, v6

    .line 664
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 665
    .line 666
    .line 667
    move-result v7

    .line 668
    int-to-float v7, v7

    .line 669
    mul-float/2addr v7, v2

    .line 670
    float-to-double v14, v7

    .line 671
    invoke-static {v14, v15}, Ljava/lang/Math;->ceil(D)D

    .line 672
    .line 673
    .line 674
    move-result-wide v14

    .line 675
    double-to-int v2, v14

    .line 676
    invoke-direct {v3, v6, v2}, Landroid/util/Size;-><init>(II)V

    .line 677
    .line 678
    .line 679
    move-object v12, v3

    .line 680
    goto :goto_8

    .line 681
    :cond_d
    move-object v12, v5

    .line 682
    :goto_8
    iget v2, v0, Lj53;->E:I

    .line 683
    .line 684
    if-eqz v2, :cond_e

    .line 685
    .line 686
    iget-object v2, v4, Lqp1;->a:Lc60;

    .line 687
    .line 688
    iget v2, v2, Lc60;->a:I

    .line 689
    .line 690
    if-eqz v2, :cond_e

    .line 691
    .line 692
    const/4 v7, 0x1

    .line 693
    goto :goto_9

    .line 694
    :cond_e
    move v7, v10

    .line 695
    :goto_9
    invoke-virtual {v0, v1}, Lj53;->T(Lgt;)Z

    .line 696
    .line 697
    .line 698
    move-result v2

    .line 699
    if-eqz v2, :cond_f

    .line 700
    .line 701
    const/4 v14, 0x1

    .line 702
    iput-boolean v14, v0, Lj53;->F:Z

    .line 703
    .line 704
    :cond_f
    iget-object v4, v0, Lj53;->D:Landroid/graphics/Rect;

    .line 705
    .line 706
    iget v14, v0, Lj53;->E:I

    .line 707
    .line 708
    move-object/from16 v2, v16

    .line 709
    .line 710
    move/from16 v3, v17

    .line 711
    .line 712
    move-object/from16 v6, v18

    .line 713
    .line 714
    invoke-virtual/range {v0 .. v7}, Lj53;->Q(Lgt;Lk53;ILandroid/graphics/Rect;Landroid/util/Size;Lzi0;Z)Z

    .line 715
    .line 716
    .line 717
    move-result v15

    .line 718
    const-class v10, Landroidx/camera/video/internal/compat/quirk/SizeCannotEncodeVideoQuirk;

    .line 719
    .line 720
    move-object/from16 v16, v1

    .line 721
    .line 722
    sget-object v1, Lve0;->a:Lf82;

    .line 723
    .line 724
    invoke-virtual {v1, v10}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 725
    .line 726
    .line 727
    move-result-object v1

    .line 728
    check-cast v1, Landroidx/camera/video/internal/compat/quirk/SizeCannotEncodeVideoQuirk;

    .line 729
    .line 730
    if-eqz v1, :cond_14

    .line 731
    .line 732
    if-nez v15, :cond_10

    .line 733
    .line 734
    const/4 v14, 0x0

    .line 735
    :cond_10
    invoke-static {v4}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 736
    .line 737
    .line 738
    move-result-object v1

    .line 739
    invoke-static {v14, v1}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 740
    .line 741
    .line 742
    move-result-object v1

    .line 743
    const-string v10, "motorola"

    .line 744
    .line 745
    sget-object v14, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 746
    .line 747
    invoke-virtual {v10, v14}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 748
    .line 749
    .line 750
    move-result v10

    .line 751
    if-eqz v10, :cond_11

    .line 752
    .line 753
    const-string v10, "moto c"

    .line 754
    .line 755
    sget-object v14, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 756
    .line 757
    invoke-virtual {v10, v14}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 758
    .line 759
    .line 760
    move-result v10

    .line 761
    if-eqz v10, :cond_11

    .line 762
    .line 763
    new-instance v10, Ljava/util/HashSet;

    .line 764
    .line 765
    new-instance v14, Landroid/util/Size;

    .line 766
    .line 767
    const/16 v15, 0x2d0

    .line 768
    .line 769
    move-object/from16 v17, v2

    .line 770
    .line 771
    const/16 v2, 0x500

    .line 772
    .line 773
    invoke-direct {v14, v15, v2}, Landroid/util/Size;-><init>(II)V

    .line 774
    .line 775
    .line 776
    invoke-static {v14}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 777
    .line 778
    .line 779
    move-result-object v2

    .line 780
    invoke-direct {v10, v2}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 781
    .line 782
    .line 783
    goto :goto_a

    .line 784
    :cond_11
    move-object/from16 v17, v2

    .line 785
    .line 786
    sget-object v10, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 787
    .line 788
    :goto_a
    invoke-interface {v10, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 789
    .line 790
    .line 791
    move-result v2

    .line 792
    if-eqz v2, :cond_15

    .line 793
    .line 794
    if-eqz v19, :cond_12

    .line 795
    .line 796
    invoke-virtual/range {v19 .. v19}, Lq62;->k()I

    .line 797
    .line 798
    .line 799
    move-result v2

    .line 800
    div-int/lit8 v2, v2, 0x2

    .line 801
    .line 802
    goto :goto_b

    .line 803
    :cond_12
    const/16 v2, 0x8

    .line 804
    .line 805
    :goto_b
    new-instance v10, Landroid/graphics/Rect;

    .line 806
    .line 807
    invoke-direct {v10, v4}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 808
    .line 809
    .line 810
    invoke-virtual {v4}, Landroid/graphics/Rect;->width()I

    .line 811
    .line 812
    .line 813
    move-result v4

    .line 814
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 815
    .line 816
    .line 817
    move-result v1

    .line 818
    if-ne v4, v1, :cond_13

    .line 819
    .line 820
    iget v1, v10, Landroid/graphics/Rect;->left:I

    .line 821
    .line 822
    add-int/2addr v1, v2

    .line 823
    iput v1, v10, Landroid/graphics/Rect;->left:I

    .line 824
    .line 825
    iget v1, v10, Landroid/graphics/Rect;->right:I

    .line 826
    .line 827
    sub-int/2addr v1, v2

    .line 828
    iput v1, v10, Landroid/graphics/Rect;->right:I

    .line 829
    .line 830
    :goto_c
    move-object v4, v10

    .line 831
    goto :goto_d

    .line 832
    :cond_13
    iget v1, v10, Landroid/graphics/Rect;->top:I

    .line 833
    .line 834
    add-int/2addr v1, v2

    .line 835
    iput v1, v10, Landroid/graphics/Rect;->top:I

    .line 836
    .line 837
    iget v1, v10, Landroid/graphics/Rect;->bottom:I

    .line 838
    .line 839
    sub-int/2addr v1, v2

    .line 840
    iput v1, v10, Landroid/graphics/Rect;->bottom:I

    .line 841
    .line 842
    goto :goto_c

    .line 843
    :cond_14
    move-object/from16 v17, v2

    .line 844
    .line 845
    :cond_15
    :goto_d
    iput-object v4, v0, Lj53;->D:Landroid/graphics/Rect;

    .line 846
    .line 847
    move-object/from16 v1, v16

    .line 848
    .line 849
    move-object/from16 v2, v17

    .line 850
    .line 851
    invoke-virtual/range {v0 .. v7}, Lj53;->Q(Lgt;Lk53;ILandroid/graphics/Rect;Landroid/util/Size;Lzi0;Z)Z

    .line 852
    .line 853
    .line 854
    move-result v4

    .line 855
    move v10, v7

    .line 856
    move v7, v3

    .line 857
    if-eqz v4, :cond_16

    .line 858
    .line 859
    const-string v3, "Surface processing is enabled."

    .line 860
    .line 861
    invoke-static {v13, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 862
    .line 863
    .line 864
    new-instance v3, Lpe;

    .line 865
    .line 866
    invoke-virtual {v0}, Lk23;->e()Lgt;

    .line 867
    .line 868
    .line 869
    move-result-object v4

    .line 870
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 871
    .line 872
    .line 873
    new-instance v5, Lvc0;

    .line 874
    .line 875
    invoke-direct {v5, v6}, Lvc0;-><init>(Lzi0;)V

    .line 876
    .line 877
    .line 878
    invoke-direct {v3, v4, v5, v13}, Lpe;-><init>(Lgt;Lvc0;Ljava/lang/String;)V

    .line 879
    .line 880
    .line 881
    goto :goto_e

    .line 882
    :cond_16
    const/4 v3, 0x0

    .line 883
    :goto_e
    iput-object v3, v0, Lj53;->C:Lpe;

    .line 884
    .line 885
    invoke-interface {v1}, Lgt;->q()Z

    .line 886
    .line 887
    .line 888
    move-result v3

    .line 889
    if-eqz v3, :cond_17

    .line 890
    .line 891
    iget-object v3, v0, Lj53;->C:Lpe;

    .line 892
    .line 893
    if-nez v3, :cond_17

    .line 894
    .line 895
    const/4 v6, 0x0

    .line 896
    goto :goto_f

    .line 897
    :cond_17
    const/4 v6, 0x1

    .line 898
    :goto_f
    iget-object v3, v0, Lj53;->C:Lpe;

    .line 899
    .line 900
    if-nez v3, :cond_18

    .line 901
    .line 902
    invoke-interface {v1}, Lgt;->q()Z

    .line 903
    .line 904
    .line 905
    move-result v3

    .line 906
    if-eqz v3, :cond_18

    .line 907
    .line 908
    sget-object v3, Ljx2;->W:Ljx2;

    .line 909
    .line 910
    :goto_10
    move-object v5, v3

    .line 911
    goto :goto_11

    .line 912
    :cond_18
    invoke-interface {v1}, Lgt;->s()Ldt;

    .line 913
    .line 914
    .line 915
    move-result-object v3

    .line 916
    invoke-interface {v3}, Ldt;->Z()Ljx2;

    .line 917
    .line 918
    .line 919
    move-result-object v3

    .line 920
    goto :goto_10

    .line 921
    :goto_11
    new-instance v3, Ljava/lang/StringBuilder;

    .line 922
    .line 923
    const-string v4, "expectedFrameRate = "

    .line 924
    .line 925
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 926
    .line 927
    .line 928
    invoke-virtual {v3, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 929
    .line 930
    .line 931
    const-string v4, ", originalCropRect = "

    .line 932
    .line 933
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 934
    .line 935
    .line 936
    invoke-virtual {v3, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 937
    .line 938
    .line 939
    const-string v4, ", mCropRect = "

    .line 940
    .line 941
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 942
    .line 943
    .line 944
    iget-object v4, v0, Lj53;->D:Landroid/graphics/Rect;

    .line 945
    .line 946
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 947
    .line 948
    .line 949
    const-string v4, ", nodeResolution = "

    .line 950
    .line 951
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 952
    .line 953
    .line 954
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 955
    .line 956
    .line 957
    const-string v4, ", mRotationDegrees = "

    .line 958
    .line 959
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 960
    .line 961
    .line 962
    iget v4, v0, Lj53;->E:I

    .line 963
    .line 964
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 965
    .line 966
    .line 967
    const-string v4, ", isBufferRotationRequired = "

    .line 968
    .line 969
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 970
    .line 971
    .line 972
    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 973
    .line 974
    .line 975
    const-string v4, ", mHasCompensatingTransformation = "

    .line 976
    .line 977
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 978
    .line 979
    .line 980
    iget-boolean v4, v0, Lj53;->F:Z

    .line 981
    .line 982
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 983
    .line 984
    .line 985
    const-string v4, ", camera timebase = "

    .line 986
    .line 987
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 988
    .line 989
    .line 990
    invoke-interface {v1}, Lgt;->s()Ldt;

    .line 991
    .line 992
    .line 993
    move-result-object v4

    .line 994
    invoke-interface {v4}, Ldt;->Z()Ljx2;

    .line 995
    .line 996
    .line 997
    move-result-object v4

    .line 998
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 999
    .line 1000
    .line 1001
    const-string v4, ", hasGlProcessing = "

    .line 1002
    .line 1003
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1004
    .line 1005
    .line 1006
    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 1007
    .line 1008
    .line 1009
    const-string v4, ", processing timebase = "

    .line 1010
    .line 1011
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1012
    .line 1013
    .line 1014
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1015
    .line 1016
    .line 1017
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1018
    .line 1019
    .line 1020
    move-result-object v3

    .line 1021
    invoke-static {v13, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1022
    .line 1023
    .line 1024
    invoke-virtual/range {p1 .. p1}, Lqf;->b()Ljy2;

    .line 1025
    .line 1026
    .line 1027
    move-result-object v3

    .line 1028
    invoke-virtual {v3, v12}, Ljy2;->k(Landroid/util/Size;)V

    .line 1029
    .line 1030
    .line 1031
    if-eqz v11, :cond_1f

    .line 1032
    .line 1033
    iput-object v11, v3, Ljy2;->a0:Ljava/lang/Object;

    .line 1034
    .line 1035
    invoke-virtual {v3}, Ljy2;->b()Lqf;

    .line 1036
    .line 1037
    .line 1038
    move-result-object v20

    .line 1039
    iget-object v3, v0, Lj53;->w:Lts2;

    .line 1040
    .line 1041
    if-nez v3, :cond_19

    .line 1042
    .line 1043
    const/4 v12, 0x1

    .line 1044
    :goto_12
    const/4 v8, 0x0

    .line 1045
    goto :goto_13

    .line 1046
    :cond_19
    const/4 v12, 0x0

    .line 1047
    goto :goto_12

    .line 1048
    :goto_13
    invoke-static {v8, v12}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 1049
    .line 1050
    .line 1051
    new-instance v17, Lts2;

    .line 1052
    .line 1053
    iget-object v3, v0, Lk23;->n:Landroid/graphics/Matrix;

    .line 1054
    .line 1055
    invoke-interface {v1}, Lgt;->q()Z

    .line 1056
    .line 1057
    .line 1058
    move-result v22

    .line 1059
    iget-object v4, v0, Lj53;->D:Landroid/graphics/Rect;

    .line 1060
    .line 1061
    iget v8, v0, Lj53;->E:I

    .line 1062
    .line 1063
    invoke-virtual {v0}, Lk23;->c()I

    .line 1064
    .line 1065
    .line 1066
    move-result v25

    .line 1067
    invoke-interface {v1}, Lgt;->q()Z

    .line 1068
    .line 1069
    .line 1070
    move-result v10

    .line 1071
    if-eqz v10, :cond_1a

    .line 1072
    .line 1073
    invoke-virtual {v0, v1}, Lk23;->q(Lgt;)Z

    .line 1074
    .line 1075
    .line 1076
    move-result v10

    .line 1077
    if-eqz v10, :cond_1a

    .line 1078
    .line 1079
    const/16 v26, 0x1

    .line 1080
    .line 1081
    goto :goto_14

    .line 1082
    :cond_1a
    const/16 v26, 0x0

    .line 1083
    .line 1084
    :goto_14
    const/16 v18, 0x2

    .line 1085
    .line 1086
    const/16 v19, 0x22

    .line 1087
    .line 1088
    move-object/from16 v21, v3

    .line 1089
    .line 1090
    move-object/from16 v23, v4

    .line 1091
    .line 1092
    move/from16 v24, v8

    .line 1093
    .line 1094
    invoke-direct/range {v17 .. v26}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 1095
    .line 1096
    .line 1097
    move-object/from16 v3, v17

    .line 1098
    .line 1099
    iput-object v3, v0, Lj53;->w:Lts2;

    .line 1100
    .line 1101
    invoke-virtual {v3, v9}, Lts2;->a(Ljava/lang/Runnable;)V

    .line 1102
    .line 1103
    .line 1104
    iget-object v3, v0, Lj53;->C:Lpe;

    .line 1105
    .line 1106
    iget-object v4, v0, Lj53;->w:Lts2;

    .line 1107
    .line 1108
    if-eqz v3, :cond_1b

    .line 1109
    .line 1110
    iget-byte v10, v4, Lts2;->f:B

    .line 1111
    .line 1112
    iget-short v11, v4, Lts2;->a:S

    .line 1113
    .line 1114
    iget-object v12, v4, Lts2;->d:Landroid/graphics/Rect;

    .line 1115
    .line 1116
    iget v3, v4, Lts2;->i:I

    .line 1117
    .line 1118
    invoke-static {v12}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v8

    .line 1122
    invoke-static {v3, v8}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 1123
    .line 1124
    .line 1125
    move-result-object v13

    .line 1126
    iget v14, v4, Lts2;->i:I

    .line 1127
    .line 1128
    iget-boolean v15, v4, Lts2;->e:Z

    .line 1129
    .line 1130
    new-instance v8, Lze;

    .line 1131
    .line 1132
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 1133
    .line 1134
    .line 1135
    move-result-object v9

    .line 1136
    invoke-direct/range {v8 .. v15}, Lze;-><init>(Ljava/util/UUID;IILandroid/graphics/Rect;Landroid/util/Size;IZ)V

    .line 1137
    .line 1138
    .line 1139
    iget-object v3, v0, Lj53;->w:Lts2;

    .line 1140
    .line 1141
    invoke-static {v8}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 1142
    .line 1143
    .line 1144
    move-result-object v4

    .line 1145
    new-instance v9, Ltf;

    .line 1146
    .line 1147
    invoke-direct {v9, v3, v4}, Ltf;-><init>(Lts2;Ljava/util/List;)V

    .line 1148
    .line 1149
    .line 1150
    iget-object v3, v0, Lj53;->C:Lpe;

    .line 1151
    .line 1152
    invoke-virtual {v3, v9}, Lpe;->r(Ltf;)Lri0;

    .line 1153
    .line 1154
    .line 1155
    move-result-object v3

    .line 1156
    invoke-virtual {v3, v8}, Ljava/util/AbstractMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1157
    .line 1158
    .line 1159
    move-result-object v3

    .line 1160
    check-cast v3, Lts2;

    .line 1161
    .line 1162
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1163
    .line 1164
    .line 1165
    new-instance v0, Ld53;

    .line 1166
    .line 1167
    move-object v4, v2

    .line 1168
    move-object v2, v3

    .line 1169
    move-object v3, v1

    .line 1170
    move-object/from16 v1, p0

    .line 1171
    .line 1172
    invoke-direct/range {v0 .. v6}, Ld53;-><init>(Lj53;Lts2;Lgt;Lk53;Ljx2;Z)V

    .line 1173
    .line 1174
    .line 1175
    move-object/from16 v27, v4

    .line 1176
    .line 1177
    move-object v4, v0

    .line 1178
    move-object v0, v1

    .line 1179
    move-object v1, v3

    .line 1180
    move-object v3, v2

    .line 1181
    move-object/from16 v2, v27

    .line 1182
    .line 1183
    invoke-virtual {v3, v4}, Lts2;->a(Ljava/lang/Runnable;)V

    .line 1184
    .line 1185
    .line 1186
    const/4 v14, 0x1

    .line 1187
    invoke-virtual {v3, v1, v14}, Lts2;->d(Lgt;Z)Lct2;

    .line 1188
    .line 1189
    .line 1190
    move-result-object v1

    .line 1191
    iput-object v1, v0, Lj53;->A:Lct2;

    .line 1192
    .line 1193
    iget-object v1, v0, Lj53;->w:Lts2;

    .line 1194
    .line 1195
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1196
    .line 1197
    .line 1198
    invoke-static {}, Lny3;->a()V

    .line 1199
    .line 1200
    .line 1201
    invoke-virtual {v1}, Lts2;->b()V

    .line 1202
    .line 1203
    .line 1204
    iget-boolean v3, v1, Lts2;->j:Z

    .line 1205
    .line 1206
    xor-int/2addr v3, v14

    .line 1207
    const-string v4, "Consumer can only be linked once."

    .line 1208
    .line 1209
    invoke-static {v4, v3}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 1210
    .line 1211
    .line 1212
    iput-boolean v14, v1, Lts2;->j:Z

    .line 1213
    .line 1214
    iget-object v1, v1, Lts2;->l:Lss2;

    .line 1215
    .line 1216
    iput-object v1, v0, Lj53;->v:Lzc0;

    .line 1217
    .line 1218
    iget-object v3, v1, Lzc0;->e:Lfn;

    .line 1219
    .line 1220
    invoke-static {v3}, Lxf2;->f(Lom1;)Lom1;

    .line 1221
    .line 1222
    .line 1223
    move-result-object v3

    .line 1224
    new-instance v4, Lsu2;

    .line 1225
    .line 1226
    const/16 v8, 0xd

    .line 1227
    .line 1228
    invoke-direct {v4, v0, v1, v8}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1229
    .line 1230
    .line 1231
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 1232
    .line 1233
    .line 1234
    move-result-object v1

    .line 1235
    invoke-interface {v3, v4, v1}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 1236
    .line 1237
    .line 1238
    goto :goto_15

    .line 1239
    :cond_1b
    const/4 v14, 0x1

    .line 1240
    invoke-virtual {v4, v1, v14}, Lts2;->d(Lgt;Z)Lct2;

    .line 1241
    .line 1242
    .line 1243
    move-result-object v1

    .line 1244
    iput-object v1, v0, Lj53;->A:Lct2;

    .line 1245
    .line 1246
    iget-object v1, v1, Lct2;->m:Lvd1;

    .line 1247
    .line 1248
    iput-object v1, v0, Lj53;->v:Lzc0;

    .line 1249
    .line 1250
    :goto_15
    sget-object v1, Lk53;->X:Lce;

    .line 1251
    .line 1252
    invoke-interface {v2, v1}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 1253
    .line 1254
    .line 1255
    move-result-object v1

    .line 1256
    check-cast v1, Lv53;

    .line 1257
    .line 1258
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1259
    .line 1260
    .line 1261
    iget-object v3, v0, Lj53;->A:Lct2;

    .line 1262
    .line 1263
    invoke-interface {v1, v3, v5, v6}, Lv53;->i(Lct2;Ljx2;Z)V

    .line 1264
    .line 1265
    .line 1266
    invoke-virtual {v0}, Lj53;->R()V

    .line 1267
    .line 1268
    .line 1269
    iget-object v1, v0, Lj53;->v:Lzc0;

    .line 1270
    .line 1271
    const-class v3, Landroid/media/MediaCodec;

    .line 1272
    .line 1273
    iput-object v3, v1, Lzc0;->j:Ljava/lang/Class;

    .line 1274
    .line 1275
    move-object/from16 v8, p1

    .line 1276
    .line 1277
    iget-object v1, v8, Lqf;->a:Landroid/util/Size;

    .line 1278
    .line 1279
    invoke-static {v2, v1}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 1280
    .line 1281
    .line 1282
    move-result-object v1

    .line 1283
    iput v7, v1, Lgk2;->h:I

    .line 1284
    .line 1285
    invoke-virtual {v0, v1, v8}, Lk23;->a(Lhk2;Lqf;)V

    .line 1286
    .line 1287
    .line 1288
    invoke-interface {v2}, Lm33;->x()I

    .line 1289
    .line 1290
    .line 1291
    move-result v2

    .line 1292
    if-eqz v2, :cond_1c

    .line 1293
    .line 1294
    iget-object v3, v1, Lgk2;->b:Lhx;

    .line 1295
    .line 1296
    if-eqz v2, :cond_1c

    .line 1297
    .line 1298
    sget-object v4, Lm33;->R:Lce;

    .line 1299
    .line 1300
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1301
    .line 1302
    .line 1303
    move-result-object v2

    .line 1304
    invoke-virtual {v3, v4, v2}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 1305
    .line 1306
    .line 1307
    :cond_1c
    iget-object v2, v0, Lj53;->H:Lik2;

    .line 1308
    .line 1309
    if-eqz v2, :cond_1d

    .line 1310
    .line 1311
    invoke-virtual {v2}, Lik2;->b()V

    .line 1312
    .line 1313
    .line 1314
    :cond_1d
    new-instance v2, Lik2;

    .line 1315
    .line 1316
    new-instance v3, Lrb1;

    .line 1317
    .line 1318
    const/4 v4, 0x3

    .line 1319
    invoke-direct {v3, v0, v4}, Lrb1;-><init>(Ljava/lang/Object;B)V

    .line 1320
    .line 1321
    .line 1322
    invoke-direct {v2, v3}, Lik2;-><init>(Ljk2;)V

    .line 1323
    .line 1324
    .line 1325
    iput-object v2, v0, Lj53;->H:Lik2;

    .line 1326
    .line 1327
    iput-object v2, v1, Lgk2;->f:Lik2;

    .line 1328
    .line 1329
    iget-object v2, v8, Lqf;->f:Lyp;

    .line 1330
    .line 1331
    if-eqz v2, :cond_1e

    .line 1332
    .line 1333
    iget-object v3, v1, Lgk2;->b:Lhx;

    .line 1334
    .line 1335
    invoke-virtual {v3, v2}, Lhx;->e(Lb50;)V

    .line 1336
    .line 1337
    .line 1338
    :cond_1e
    iput-object v1, v0, Lj53;->y:Lhk2;

    .line 1339
    .line 1340
    invoke-virtual/range {p0 .. p1}, Lj53;->L(Lqf;)V

    .line 1341
    .line 1342
    .line 1343
    return-void

    .line 1344
    :cond_1f
    const-string v0, "Null expectedFrameRateRange"

    .line 1345
    .line 1346
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 1347
    .line 1348
    .line 1349
    return-void
.end method

.method public final h(ZLp33;)Lm33;
    .locals 3

    .line 1
    sget-object v0, Lj53;->K:Lh53;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lh53;->a:Lk53;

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
    invoke-virtual {p0, p2}, Lj53;->o(Lb50;)Ll33;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lgb1;

    .line 32
    .line 33
    new-instance p1, Lk53;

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
    invoke-direct {p1, p0}, Lk53;-><init>(Li02;)V

    .line 42
    .line 43
    .line 44
    return-object p1
.end method

.method public final k()Lnu0;
    .locals 3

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
    iget-object v2, p0, Lj53;->D:Landroid/graphics/Rect;

    .line 10
    .line 11
    iget p0, p0, Lj53;->E:I

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    new-instance v0, Lnu0;

    .line 20
    .line 21
    invoke-direct {v0, p0, v2, v1}, Lnu0;-><init>(ILandroid/graphics/Rect;Landroid/util/Size;)V

    .line 22
    .line 23
    .line 24
    return-object v0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method public final m(Ldt;)Ljava/util/Set;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    invoke-interface {p0, p1, v0}, Lv53;->j(Ldt;I)Lc53;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-interface {p0}, Lc53;->d()Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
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
    const/4 v0, 0x2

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
    const/4 v0, 0x3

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
    const-string v0, "VideoCapture:"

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
    .locals 26

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-virtual/range {p0 .. p0}, Lj53;->P()Lv53;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-interface {v1}, Lv53;->h()V

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p0 .. p0}, Lj53;->P()Lv53;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v1}, Lv53;->a()Lix1;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-interface {v1}, Lix1;->p()Lom1;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-interface {v1}, Ljava/util/concurrent/Future;->isDone()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-nez v2, :cond_0

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    :try_start_0
    invoke-interface {v1}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 34
    :goto_0
    check-cast v1, Lfq1;

    .line 35
    .line 36
    if-eqz v1, :cond_30

    .line 37
    .line 38
    iget-object v2, v1, Lfq1;->a:Ld63;

    .line 39
    .line 40
    invoke-virtual/range {p0 .. p0}, Lj53;->O()La82;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    if-nez v4, :cond_1

    .line 45
    .line 46
    iget-object v4, v2, Ld63;->a:La82;

    .line 47
    .line 48
    :cond_1
    sget-object v5, La82;->c:La82;

    .line 49
    .line 50
    if-eq v4, v5, :cond_2f

    .line 51
    .line 52
    invoke-interface/range {p2 .. p2}, Ll33;->h()Lm33;

    .line 53
    .line 54
    .line 55
    move-result-object v5

    .line 56
    check-cast v5, Lk53;

    .line 57
    .line 58
    sget-object v6, Lrc1;->z:Lce;

    .line 59
    .line 60
    invoke-interface {v5, v6}, Lab2;->h(Lce;)Z

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    const/4 v7, 0x0

    .line 65
    const/4 v8, 0x1

    .line 66
    if-nez v6, :cond_2d

    .line 67
    .line 68
    sget-object v6, Lrc1;->y:Lce;

    .line 69
    .line 70
    invoke-interface {v5, v6}, Lab2;->h(Lce;)Z

    .line 71
    .line 72
    .line 73
    move-result v6

    .line 74
    if-nez v6, :cond_2d

    .line 75
    .line 76
    invoke-interface {v5}, Lpc1;->l()Lzi0;

    .line 77
    .line 78
    .line 79
    move-result-object v6

    .line 80
    sget-object v9, Lm33;->J:Lce;

    .line 81
    .line 82
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 83
    .line 84
    .line 85
    move-result-object v10

    .line 86
    invoke-interface {v5, v9, v10}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v9

    .line 90
    check-cast v9, Ljava/lang/Integer;

    .line 91
    .line 92
    invoke-virtual {v9}, Ljava/lang/Integer;->intValue()I

    .line 93
    .line 94
    .line 95
    move-result v9

    .line 96
    sget-object v10, Lqf;->h:Landroid/util/Range;

    .line 97
    .line 98
    sget-object v11, Lm33;->K:Lce;

    .line 99
    .line 100
    invoke-interface {v5, v11, v10}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v10

    .line 104
    check-cast v10, Landroid/util/Range;

    .line 105
    .line 106
    invoke-static {v10}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    invoke-virtual/range {p0 .. p0}, Lj53;->P()Lv53;

    .line 110
    .line 111
    .line 112
    move-result-object v11

    .line 113
    invoke-interface {v11, v0, v9}, Lv53;->j(Ldt;I)Lc53;

    .line 114
    .line 115
    .line 116
    move-result-object v11

    .line 117
    invoke-virtual/range {p0 .. p0}, Lj53;->P()Lv53;

    .line 118
    .line 119
    .line 120
    move-result-object v12

    .line 121
    invoke-interface {v12, v0, v9}, Lv53;->e(Lzs;I)Lgm0;

    .line 122
    .line 123
    .line 124
    move-result-object v12

    .line 125
    new-instance v13, Ljava/lang/StringBuilder;

    .line 126
    .line 127
    const-string v14, "Update custom order resolutions: requestedDynamicRange = "

    .line 128
    .line 129
    invoke-direct {v13, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v13, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    const-string v14, ", sessionType = "

    .line 136
    .line 137
    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v13, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    const-string v14, ", targetFrameRate = "

    .line 144
    .line 145
    invoke-virtual {v13, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 146
    .line 147
    .line 148
    invoke-virtual {v13, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v13

    .line 155
    const-string v14, "VideoCapture"

    .line 156
    .line 157
    invoke-static {v14, v13}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    invoke-interface {v11, v6}, Lc53;->c(Lzi0;)Ljava/util/List;

    .line 161
    .line 162
    .line 163
    move-result-object v13

    .line 164
    new-instance v15, Ljava/lang/StringBuilder;

    .line 165
    .line 166
    const/16 v16, 0x0

    .line 167
    .line 168
    const-string v3, "supportedQualities = "

    .line 169
    .line 170
    invoke-direct {v15, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v15

    .line 180
    invoke-static {v14, v15}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 184
    .line 185
    .line 186
    move-result v15

    .line 187
    if-eqz v15, :cond_2

    .line 188
    .line 189
    if-ne v9, v8, :cond_2

    .line 190
    .line 191
    const-string v0, "No supported quality on the device for high-speed capture."

    .line 192
    .line 193
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    return-object v16

    .line 197
    :cond_2
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 198
    .line 199
    .line 200
    move-result v15

    .line 201
    if-eqz v15, :cond_3

    .line 202
    .line 203
    const-string v0, "Can\'t find any supported quality on the device."

    .line 204
    .line 205
    invoke-static {v14, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    goto/16 :goto_1b

    .line 209
    .line 210
    :cond_3
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 211
    .line 212
    .line 213
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 214
    .line 215
    .line 216
    move-result v15

    .line 217
    move/from16 v17, v8

    .line 218
    .line 219
    const-string v8, "QualitySelector"

    .line 220
    .line 221
    if-eqz v15, :cond_4

    .line 222
    .line 223
    const-string v3, "No supported quality on the device."

    .line 224
    .line 225
    invoke-static {v8, v3}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    new-instance v3, Ljava/util/ArrayList;

    .line 229
    .line 230
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 231
    .line 232
    .line 233
    move-object/from16 v21, v1

    .line 234
    .line 235
    move-object/from16 v19, v2

    .line 236
    .line 237
    move-object/from16 v23, v10

    .line 238
    .line 239
    move-object/from16 v22, v12

    .line 240
    .line 241
    goto/16 :goto_a

    .line 242
    .line 243
    :cond_4
    new-instance v15, Ljava/lang/StringBuilder;

    .line 244
    .line 245
    invoke-direct {v15, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v3

    .line 255
    invoke-static {v8, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    new-instance v3, Ljava/util/LinkedHashSet;

    .line 259
    .line 260
    invoke-direct {v3}, Ljava/util/LinkedHashSet;-><init>()V

    .line 261
    .line 262
    .line 263
    iget-object v15, v4, La82;->a:Ljava/util/List;

    .line 264
    .line 265
    invoke-interface {v15}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 266
    .line 267
    .line 268
    move-result-object v15

    .line 269
    :goto_1
    invoke-interface {v15}, Ljava/util/Iterator;->hasNext()Z

    .line 270
    .line 271
    .line 272
    move-result v19

    .line 273
    if-eqz v19, :cond_8

    .line 274
    .line 275
    invoke-interface {v15}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v19

    .line 279
    move-object/from16 v7, v19

    .line 280
    .line 281
    check-cast v7, Lgf;

    .line 282
    .line 283
    move-object/from16 v19, v2

    .line 284
    .line 285
    sget-object v2, Lgf;->k:Lgf;

    .line 286
    .line 287
    if-ne v7, v2, :cond_5

    .line 288
    .line 289
    invoke-interface {v3, v13}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 290
    .line 291
    .line 292
    goto :goto_3

    .line 293
    :cond_5
    sget-object v2, Lgf;->j:Lgf;

    .line 294
    .line 295
    if-ne v7, v2, :cond_6

    .line 296
    .line 297
    new-instance v2, Ljava/util/ArrayList;

    .line 298
    .line 299
    invoke-direct {v2, v13}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 300
    .line 301
    .line 302
    invoke-static {v2}, Ljava/util/Collections;->reverse(Ljava/util/List;)V

    .line 303
    .line 304
    .line 305
    invoke-interface {v3, v2}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 306
    .line 307
    .line 308
    goto :goto_3

    .line 309
    :cond_6
    invoke-interface {v13, v7}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 310
    .line 311
    .line 312
    move-result v2

    .line 313
    if-eqz v2, :cond_7

    .line 314
    .line 315
    invoke-interface {v3, v7}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 316
    .line 317
    .line 318
    move-object/from16 v21, v15

    .line 319
    .line 320
    goto :goto_2

    .line 321
    :cond_7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 322
    .line 323
    move-object/from16 v21, v15

    .line 324
    .line 325
    const-string v15, "quality is not supported and will be ignored: "

    .line 326
    .line 327
    invoke-direct {v2, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 328
    .line 329
    .line 330
    invoke-virtual {v2, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 331
    .line 332
    .line 333
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 334
    .line 335
    .line 336
    move-result-object v2

    .line 337
    invoke-static {v8, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 338
    .line 339
    .line 340
    :goto_2
    move-object/from16 v2, v19

    .line 341
    .line 342
    move-object/from16 v15, v21

    .line 343
    .line 344
    goto :goto_1

    .line 345
    :cond_8
    move-object/from16 v19, v2

    .line 346
    .line 347
    :goto_3
    iget-object v2, v4, La82;->b:Lne;

    .line 348
    .line 349
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 350
    .line 351
    .line 352
    move-result v7

    .line 353
    if-nez v7, :cond_9

    .line 354
    .line 355
    invoke-interface {v3, v13}, Ljava/util/Set;->containsAll(Ljava/util/Collection;)Z

    .line 356
    .line 357
    .line 358
    move-result v7

    .line 359
    if-nez v7, :cond_9

    .line 360
    .line 361
    new-instance v7, Ljava/lang/StringBuilder;

    .line 362
    .line 363
    const-string v15, "Select quality by fallbackStrategy = "

    .line 364
    .line 365
    invoke-direct {v7, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 366
    .line 367
    .line 368
    invoke-virtual {v7, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 369
    .line 370
    .line 371
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 372
    .line 373
    .line 374
    move-result-object v7

    .line 375
    invoke-static {v8, v7}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 376
    .line 377
    .line 378
    sget-object v7, Lne;->c:Lne;

    .line 379
    .line 380
    if-ne v2, v7, :cond_a

    .line 381
    .line 382
    :cond_9
    move-object/from16 v21, v1

    .line 383
    .line 384
    move-object/from16 v23, v10

    .line 385
    .line 386
    move-object/from16 v22, v12

    .line 387
    .line 388
    goto/16 :goto_9

    .line 389
    .line 390
    :cond_a
    invoke-static {v2}, Ljava/util/Objects;->nonNull(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    move-result v7

    .line 394
    const-string v15, "Currently only support type RuleStrategy"

    .line 395
    .line 396
    invoke-static {v15, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 397
    .line 398
    .line 399
    invoke-static {}, Lgf;->b()Ljava/util/ArrayList;

    .line 400
    .line 401
    .line 402
    move-result-object v7

    .line 403
    iget-object v15, v2, Lne;->a:Lgf;

    .line 404
    .line 405
    move-object/from16 v21, v1

    .line 406
    .line 407
    sget-object v1, Lgf;->k:Lgf;

    .line 408
    .line 409
    if-ne v15, v1, :cond_b

    .line 410
    .line 411
    const/4 v1, 0x0

    .line 412
    invoke-virtual {v7, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 413
    .line 414
    .line 415
    move-result-object v15

    .line 416
    check-cast v15, Lgf;

    .line 417
    .line 418
    goto :goto_4

    .line 419
    :cond_b
    sget-object v1, Lgf;->j:Lgf;

    .line 420
    .line 421
    if-ne v15, v1, :cond_c

    .line 422
    .line 423
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 424
    .line 425
    .line 426
    move-result v1

    .line 427
    add-int/lit8 v1, v1, -0x1

    .line 428
    .line 429
    invoke-virtual {v7, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 430
    .line 431
    .line 432
    move-result-object v1

    .line 433
    move-object v15, v1

    .line 434
    check-cast v15, Lgf;

    .line 435
    .line 436
    :cond_c
    :goto_4
    invoke-virtual {v7, v15}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 437
    .line 438
    .line 439
    move-result v1

    .line 440
    move-object/from16 v22, v12

    .line 441
    .line 442
    const/4 v12, -0x1

    .line 443
    if-eq v1, v12, :cond_d

    .line 444
    .line 445
    move/from16 v12, v17

    .line 446
    .line 447
    :goto_5
    move/from16 v23, v1

    .line 448
    .line 449
    move-object/from16 v1, v16

    .line 450
    .line 451
    goto :goto_6

    .line 452
    :cond_d
    const/4 v12, 0x0

    .line 453
    goto :goto_5

    .line 454
    :goto_6
    invoke-static {v1, v12}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 455
    .line 456
    .line 457
    new-instance v1, Ljava/util/ArrayList;

    .line 458
    .line 459
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 460
    .line 461
    .line 462
    add-int/lit8 v12, v23, -0x1

    .line 463
    .line 464
    :goto_7
    if-ltz v12, :cond_f

    .line 465
    .line 466
    invoke-virtual {v7, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 467
    .line 468
    .line 469
    move-result-object v24

    .line 470
    move/from16 v25, v12

    .line 471
    .line 472
    move-object/from16 v12, v24

    .line 473
    .line 474
    check-cast v12, Lgf;

    .line 475
    .line 476
    invoke-interface {v13, v12}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 477
    .line 478
    .line 479
    move-result v24

    .line 480
    if-eqz v24, :cond_e

    .line 481
    .line 482
    invoke-virtual {v1, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 483
    .line 484
    .line 485
    :cond_e
    add-int/lit8 v12, v25, -0x1

    .line 486
    .line 487
    goto :goto_7

    .line 488
    :cond_f
    new-instance v12, Ljava/util/ArrayList;

    .line 489
    .line 490
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 491
    .line 492
    .line 493
    add-int/lit8 v23, v23, 0x1

    .line 494
    .line 495
    move/from16 v0, v23

    .line 496
    .line 497
    move-object/from16 v23, v10

    .line 498
    .line 499
    :goto_8
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 500
    .line 501
    .line 502
    move-result v10

    .line 503
    if-ge v0, v10, :cond_11

    .line 504
    .line 505
    invoke-virtual {v7, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 506
    .line 507
    .line 508
    move-result-object v10

    .line 509
    check-cast v10, Lgf;

    .line 510
    .line 511
    invoke-interface {v13, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 512
    .line 513
    .line 514
    move-result v24

    .line 515
    if-eqz v24, :cond_10

    .line 516
    .line 517
    invoke-virtual {v12, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 518
    .line 519
    .line 520
    :cond_10
    add-int/lit8 v0, v0, 0x1

    .line 521
    .line 522
    goto :goto_8

    .line 523
    :cond_11
    new-instance v0, Ljava/lang/StringBuilder;

    .line 524
    .line 525
    const-string v10, "sizeSortedQualities = "

    .line 526
    .line 527
    invoke-direct {v0, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 528
    .line 529
    .line 530
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 531
    .line 532
    .line 533
    const-string v7, ", fallback quality = "

    .line 534
    .line 535
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 536
    .line 537
    .line 538
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 539
    .line 540
    .line 541
    const-string v7, ", largerQualities = "

    .line 542
    .line 543
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 544
    .line 545
    .line 546
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 547
    .line 548
    .line 549
    const-string v7, ", smallerQualities = "

    .line 550
    .line 551
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 552
    .line 553
    .line 554
    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 555
    .line 556
    .line 557
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 558
    .line 559
    .line 560
    move-result-object v0

    .line 561
    invoke-static {v8, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 562
    .line 563
    .line 564
    iget-boolean v0, v2, Lne;->b:Z

    .line 565
    .line 566
    if-eqz v0, :cond_13

    .line 567
    .line 568
    move/from16 v7, v17

    .line 569
    .line 570
    if-ne v0, v7, :cond_12

    .line 571
    .line 572
    invoke-interface {v3, v1}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 573
    .line 574
    .line 575
    invoke-interface {v3, v12}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 576
    .line 577
    .line 578
    goto :goto_9

    .line 579
    :cond_12
    const-string v0, "Unhandled fallback strategy: "

    .line 580
    .line 581
    invoke-static {v2, v0}, Lp42;->o(Ljava/lang/Object;Ljava/lang/String;)V

    .line 582
    .line 583
    .line 584
    const/16 v16, 0x0

    .line 585
    .line 586
    return-object v16

    .line 587
    :cond_13
    :goto_9
    new-instance v0, Ljava/util/ArrayList;

    .line 588
    .line 589
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 590
    .line 591
    .line 592
    move-object v3, v0

    .line 593
    :goto_a
    new-instance v0, Ljava/lang/StringBuilder;

    .line 594
    .line 595
    const-string v1, "Found selectedQualities "

    .line 596
    .line 597
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 598
    .line 599
    .line 600
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 601
    .line 602
    .line 603
    const-string v1, " by "

    .line 604
    .line 605
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 606
    .line 607
    .line 608
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 609
    .line 610
    .line 611
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 612
    .line 613
    .line 614
    move-result-object v0

    .line 615
    invoke-static {v14, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 616
    .line 617
    .line 618
    invoke-interface {v3}, Ljava/util/List;->isEmpty()Z

    .line 619
    .line 620
    .line 621
    move-result v0

    .line 622
    if-nez v0, :cond_2c

    .line 623
    .line 624
    sget-object v0, Lk53;->Y:Lce;

    .line 625
    .line 626
    invoke-interface {v5, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 627
    .line 628
    .line 629
    move-result-object v0

    .line 630
    check-cast v0, Lq53;

    .line 631
    .line 632
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 633
    .line 634
    .line 635
    invoke-virtual/range {v19 .. v19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 636
    .line 637
    .line 638
    new-instance v0, Ljava/util/HashMap;

    .line 639
    .line 640
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 641
    .line 642
    .line 643
    invoke-interface {v11, v6}, Lc53;->c(Lzi0;)Ljava/util/List;

    .line 644
    .line 645
    .line 646
    move-result-object v1

    .line 647
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 648
    .line 649
    .line 650
    move-result-object v1

    .line 651
    :goto_b
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 652
    .line 653
    .line 654
    move-result v2

    .line 655
    if-eqz v2, :cond_14

    .line 656
    .line 657
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 658
    .line 659
    .line 660
    move-result-object v2

    .line 661
    check-cast v2, Lgf;

    .line 662
    .line 663
    invoke-interface {v11, v2, v6}, Lc53;->b(Lgf;Lzi0;)Landroid/util/Size;

    .line 664
    .line 665
    .line 666
    move-result-object v4

    .line 667
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 668
    .line 669
    .line 670
    invoke-virtual {v0, v2, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 671
    .line 672
    .line 673
    goto :goto_b

    .line 674
    :cond_14
    new-instance v1, Ljava/lang/StringBuilder;

    .line 675
    .line 676
    const-string v2, "supportedQualityToSizeMap = "

    .line 677
    .line 678
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 679
    .line 680
    .line 681
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 682
    .line 683
    .line 684
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 685
    .line 686
    .line 687
    move-result-object v1

    .line 688
    invoke-static {v14, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 689
    .line 690
    .line 691
    const/4 v7, 0x1

    .line 692
    if-ne v9, v7, :cond_16

    .line 693
    .line 694
    sget-object v1, Lqf;->h:Landroid/util/Range;

    .line 695
    .line 696
    move-object/from16 v10, v23

    .line 697
    .line 698
    invoke-virtual {v1, v10}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 699
    .line 700
    .line 701
    move-result v1

    .line 702
    if-eqz v1, :cond_15

    .line 703
    .line 704
    invoke-interface/range {p1 .. p1}, Ldt;->r0()Ljava/util/List;

    .line 705
    .line 706
    .line 707
    move-result-object v1

    .line 708
    goto :goto_c

    .line 709
    :cond_15
    move-object/from16 v1, p1

    .line 710
    .line 711
    invoke-interface {v1, v10}, Ldt;->G(Landroid/util/Range;)Ljava/util/List;

    .line 712
    .line 713
    .line 714
    move-result-object v1

    .line 715
    goto :goto_c

    .line 716
    :cond_16
    move-object/from16 v2, p0

    .line 717
    .line 718
    move-object/from16 v1, p1

    .line 719
    .line 720
    iget-object v2, v2, Lk23;->i:Lm33;

    .line 721
    .line 722
    invoke-interface {v2}, Lpc1;->q()I

    .line 723
    .line 724
    .line 725
    move-result v2

    .line 726
    invoke-interface {v1, v2}, Ldt;->u0(I)Ljava/util/List;

    .line 727
    .line 728
    .line 729
    move-result-object v1

    .line 730
    :goto_c
    new-instance v2, Ljava/lang/StringBuilder;

    .line 731
    .line 732
    const-string v4, "supportedResolutions = "

    .line 733
    .line 734
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 735
    .line 736
    .line 737
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 738
    .line 739
    .line 740
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 741
    .line 742
    .line 743
    move-result-object v2

    .line 744
    invoke-static {v14, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 745
    .line 746
    .line 747
    new-instance v2, Lz72;

    .line 748
    .line 749
    invoke-direct {v2, v1, v0}, Lz72;-><init>(Ljava/util/List;Ljava/util/HashMap;)V

    .line 750
    .line 751
    .line 752
    new-instance v1, Ljava/lang/StringBuilder;

    .line 753
    .line 754
    const-string v4, "qualityRatioTable = "

    .line 755
    .line 756
    invoke-direct {v1, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 757
    .line 758
    .line 759
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 760
    .line 761
    .line 762
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 763
    .line 764
    .line 765
    move-result-object v1

    .line 766
    invoke-static {v14, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 767
    .line 768
    .line 769
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 770
    .line 771
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 772
    .line 773
    .line 774
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 775
    .line 776
    .line 777
    move-result v4

    .line 778
    const/4 v5, 0x0

    .line 779
    :goto_d
    if-ge v5, v4, :cond_18

    .line 780
    .line 781
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 782
    .line 783
    .line 784
    move-result-object v7

    .line 785
    add-int/lit8 v5, v5, 0x1

    .line 786
    .line 787
    check-cast v7, Lgf;

    .line 788
    .line 789
    const/4 v12, -0x1

    .line 790
    invoke-virtual {v2, v7, v12}, Lz72;->a(Lgf;I)Ljava/util/List;

    .line 791
    .line 792
    .line 793
    move-result-object v8

    .line 794
    new-instance v10, Ljava/util/ArrayList;

    .line 795
    .line 796
    if-eqz v8, :cond_17

    .line 797
    .line 798
    invoke-direct {v10, v8}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 799
    .line 800
    .line 801
    goto :goto_e

    .line 802
    :cond_17
    const/4 v8, 0x0

    .line 803
    invoke-direct {v10, v8}, Ljava/util/ArrayList;-><init>(I)V

    .line 804
    .line 805
    .line 806
    :goto_e
    invoke-virtual {v1, v7, v10}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 807
    .line 808
    .line 809
    goto :goto_d

    .line 810
    :cond_18
    new-instance v2, Ljava/lang/StringBuilder;

    .line 811
    .line 812
    const-string v3, "orderedQualityToSizesMap = "

    .line 813
    .line 814
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 815
    .line 816
    .line 817
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 818
    .line 819
    .line 820
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 821
    .line 822
    .line 823
    move-result-object v2

    .line 824
    invoke-static {v14, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 825
    .line 826
    .line 827
    invoke-virtual {v1}, Ljava/util/AbstractMap;->isEmpty()Z

    .line 828
    .line 829
    .line 830
    move-result v2

    .line 831
    if-eqz v2, :cond_19

    .line 832
    .line 833
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 834
    .line 835
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 836
    .line 837
    .line 838
    :goto_f
    move-object/from16 v8, v22

    .line 839
    .line 840
    const/4 v7, 0x1

    .line 841
    goto/16 :goto_17

    .line 842
    .line 843
    :cond_19
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 844
    .line 845
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 846
    .line 847
    .line 848
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 849
    .line 850
    .line 851
    move-result-object v1

    .line 852
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 853
    .line 854
    .line 855
    move-result-object v1

    .line 856
    :goto_10
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 857
    .line 858
    .line 859
    move-result v3

    .line 860
    if-eqz v3, :cond_26

    .line 861
    .line 862
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 863
    .line 864
    .line 865
    move-result-object v3

    .line 866
    check-cast v3, Ljava/util/Map$Entry;

    .line 867
    .line 868
    new-instance v4, Ljava/util/ArrayList;

    .line 869
    .line 870
    invoke-interface {v3}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 871
    .line 872
    .line 873
    move-result-object v5

    .line 874
    check-cast v5, Ljava/util/Collection;

    .line 875
    .line 876
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 877
    .line 878
    .line 879
    invoke-virtual {v4}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 880
    .line 881
    .line 882
    move-result-object v5

    .line 883
    :cond_1a
    :goto_11
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 884
    .line 885
    .line 886
    move-result v7

    .line 887
    if-eqz v7, :cond_24

    .line 888
    .line 889
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 890
    .line 891
    .line 892
    move-result-object v7

    .line 893
    check-cast v7, Landroid/util/Size;

    .line 894
    .line 895
    invoke-virtual {v0, v7}, Ljava/util/HashMap;->containsValue(Ljava/lang/Object;)Z

    .line 896
    .line 897
    .line 898
    move-result v8

    .line 899
    if-nez v8, :cond_1a

    .line 900
    .line 901
    invoke-virtual/range {v22 .. v22}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 902
    .line 903
    .line 904
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 905
    .line 906
    .line 907
    move-object/from16 v8, v22

    .line 908
    .line 909
    invoke-virtual {v8, v6}, Lgm0;->a(Lzi0;)Lfx;

    .line 910
    .line 911
    .line 912
    move-result-object v10

    .line 913
    if-eqz v10, :cond_1b

    .line 914
    .line 915
    invoke-virtual {v10, v7}, Lfx;->a(Landroid/util/Size;)Ldg;

    .line 916
    .line 917
    .line 918
    move-result-object v10

    .line 919
    goto :goto_12

    .line 920
    :cond_1b
    const/4 v10, 0x0

    .line 921
    :goto_12
    if-nez v10, :cond_1c

    .line 922
    .line 923
    move-object/from16 v22, v8

    .line 924
    .line 925
    goto :goto_11

    .line 926
    :cond_1c
    invoke-virtual {v6}, Lzi0;->b()Z

    .line 927
    .line 928
    .line 929
    move-result v11

    .line 930
    const-string v12, "Can\'t find videoEncoderInfo"

    .line 931
    .line 932
    if-eqz v11, :cond_1e

    .line 933
    .line 934
    move-object/from16 v11, v21

    .line 935
    .line 936
    invoke-static {v11, v6, v10}, Lnj3;->E(Lfq1;Lzi0;Ldg;)Lqp1;

    .line 937
    .line 938
    .line 939
    move-result-object v10

    .line 940
    iget-object v10, v10, Lqp1;->b:Lu53;

    .line 941
    .line 942
    iget-object v10, v10, Lu53;->a:Ljava/lang/String;

    .line 943
    .line 944
    invoke-static {v10}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 945
    .line 946
    .line 947
    move-result-object v10

    .line 948
    if-nez v10, :cond_1d

    .line 949
    .line 950
    invoke-static {v14, v12}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 951
    .line 952
    .line 953
    :cond_1d
    :goto_13
    move-object/from16 v20, v0

    .line 954
    .line 955
    move-object/from16 p0, v1

    .line 956
    .line 957
    move-object/from16 p1, v3

    .line 958
    .line 959
    move-object/from16 v21, v5

    .line 960
    .line 961
    goto/16 :goto_16

    .line 962
    .line 963
    :cond_1e
    move-object/from16 v11, v21

    .line 964
    .line 965
    iget-object v13, v10, Ldg;->d:Ljava/util/List;

    .line 966
    .line 967
    invoke-interface {v13}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 968
    .line 969
    .line 970
    move-result-object v13

    .line 971
    const/high16 v15, -0x80000000

    .line 972
    .line 973
    const/16 v18, 0x0

    .line 974
    .line 975
    :goto_14
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 976
    .line 977
    .line 978
    move-result v19

    .line 979
    if-eqz v19, :cond_22

    .line 980
    .line 981
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 982
    .line 983
    .line 984
    move-result-object v19

    .line 985
    move-object/from16 v20, v0

    .line 986
    .line 987
    move-object/from16 v0, v19

    .line 988
    .line 989
    check-cast v0, Lje;

    .line 990
    .line 991
    invoke-static {v0, v6}, Lij0;->a(Lje;Lzi0;)Z

    .line 992
    .line 993
    .line 994
    move-result v19

    .line 995
    move-object/from16 p0, v1

    .line 996
    .line 997
    if-eqz v19, :cond_20

    .line 998
    .line 999
    new-instance v1, Lzi0;

    .line 1000
    .line 1001
    move-object/from16 p1, v3

    .line 1002
    .line 1003
    iget v3, v0, Lje;->j:I

    .line 1004
    .line 1005
    move/from16 v19, v3

    .line 1006
    .line 1007
    sget-object v3, Lij0;->d:Ljava/util/HashMap;

    .line 1008
    .line 1009
    move-object/from16 v21, v5

    .line 1010
    .line 1011
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1012
    .line 1013
    .line 1014
    move-result-object v5

    .line 1015
    invoke-virtual {v3, v5}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 1016
    .line 1017
    .line 1018
    move-result v5

    .line 1019
    invoke-static {v5}, Lsv3;->b(Z)V

    .line 1020
    .line 1021
    .line 1022
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1023
    .line 1024
    .line 1025
    move-result-object v5

    .line 1026
    invoke-virtual {v3, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1027
    .line 1028
    .line 1029
    move-result-object v3

    .line 1030
    check-cast v3, Ljava/lang/Integer;

    .line 1031
    .line 1032
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1033
    .line 1034
    .line 1035
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 1036
    .line 1037
    .line 1038
    move-result v3

    .line 1039
    iget v0, v0, Lje;->h:I

    .line 1040
    .line 1041
    sget-object v5, Lij0;->c:Ljava/util/HashMap;

    .line 1042
    .line 1043
    move/from16 v19, v0

    .line 1044
    .line 1045
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1046
    .line 1047
    .line 1048
    move-result-object v0

    .line 1049
    invoke-virtual {v5, v0}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 1050
    .line 1051
    .line 1052
    move-result v0

    .line 1053
    invoke-static {v0}, Lsv3;->b(Z)V

    .line 1054
    .line 1055
    .line 1056
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1057
    .line 1058
    .line 1059
    move-result-object v0

    .line 1060
    invoke-virtual {v5, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1061
    .line 1062
    .line 1063
    move-result-object v0

    .line 1064
    check-cast v0, Ljava/lang/Integer;

    .line 1065
    .line 1066
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1067
    .line 1068
    .line 1069
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 1070
    .line 1071
    .line 1072
    move-result v0

    .line 1073
    invoke-direct {v1, v3, v0}, Lzi0;-><init>(II)V

    .line 1074
    .line 1075
    .line 1076
    invoke-static {v11, v1, v10}, Lnj3;->E(Lfq1;Lzi0;Ldg;)Lqp1;

    .line 1077
    .line 1078
    .line 1079
    move-result-object v0

    .line 1080
    iget-object v0, v0, Lqp1;->b:Lu53;

    .line 1081
    .line 1082
    iget-object v0, v0, Lu53;->a:Ljava/lang/String;

    .line 1083
    .line 1084
    invoke-static {v0}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 1085
    .line 1086
    .line 1087
    move-result-object v0

    .line 1088
    if-nez v0, :cond_1f

    .line 1089
    .line 1090
    invoke-static {v14, v12}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 1091
    .line 1092
    .line 1093
    :cond_1f
    if-eqz v0, :cond_21

    .line 1094
    .line 1095
    iget-object v1, v0, Lq62;->e:Lxt2;

    .line 1096
    .line 1097
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 1098
    .line 1099
    .line 1100
    move-result-object v1

    .line 1101
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1102
    .line 1103
    .line 1104
    check-cast v1, Landroid/util/Range;

    .line 1105
    .line 1106
    invoke-virtual {v1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 1107
    .line 1108
    .line 1109
    move-result-object v1

    .line 1110
    check-cast v1, Ljava/lang/Integer;

    .line 1111
    .line 1112
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 1113
    .line 1114
    .line 1115
    move-result v1

    .line 1116
    iget-object v3, v0, Lq62;->f:Lxt2;

    .line 1117
    .line 1118
    invoke-virtual {v3}, Lxt2;->getValue()Ljava/lang/Object;

    .line 1119
    .line 1120
    .line 1121
    move-result-object v3

    .line 1122
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1123
    .line 1124
    .line 1125
    check-cast v3, Landroid/util/Range;

    .line 1126
    .line 1127
    invoke-virtual {v3}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 1128
    .line 1129
    .line 1130
    move-result-object v3

    .line 1131
    check-cast v3, Ljava/lang/Integer;

    .line 1132
    .line 1133
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 1134
    .line 1135
    .line 1136
    move-result v3

    .line 1137
    sget-object v5, Ldn2;->a:Landroid/util/Size;

    .line 1138
    .line 1139
    mul-int/2addr v1, v3

    .line 1140
    if-le v1, v15, :cond_21

    .line 1141
    .line 1142
    move-object/from16 v18, v0

    .line 1143
    .line 1144
    move v15, v1

    .line 1145
    goto :goto_15

    .line 1146
    :cond_20
    move-object/from16 p1, v3

    .line 1147
    .line 1148
    move-object/from16 v21, v5

    .line 1149
    .line 1150
    :cond_21
    :goto_15
    move-object/from16 v1, p0

    .line 1151
    .line 1152
    move-object/from16 v3, p1

    .line 1153
    .line 1154
    move-object/from16 v0, v20

    .line 1155
    .line 1156
    move-object/from16 v5, v21

    .line 1157
    .line 1158
    goto/16 :goto_14

    .line 1159
    .line 1160
    :cond_22
    move-object/from16 v10, v18

    .line 1161
    .line 1162
    goto/16 :goto_13

    .line 1163
    .line 1164
    :goto_16
    if-eqz v10, :cond_23

    .line 1165
    .line 1166
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 1167
    .line 1168
    .line 1169
    move-result v0

    .line 1170
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 1171
    .line 1172
    .line 1173
    move-result v1

    .line 1174
    invoke-interface {v10, v0, v1}, Lp53;->a(II)Z

    .line 1175
    .line 1176
    .line 1177
    move-result v0

    .line 1178
    if-nez v0, :cond_23

    .line 1179
    .line 1180
    invoke-interface/range {v21 .. v21}, Ljava/util/Iterator;->remove()V

    .line 1181
    .line 1182
    .line 1183
    :cond_23
    move-object/from16 v1, p0

    .line 1184
    .line 1185
    move-object/from16 v3, p1

    .line 1186
    .line 1187
    move-object/from16 v22, v8

    .line 1188
    .line 1189
    move-object/from16 v0, v20

    .line 1190
    .line 1191
    move-object/from16 v5, v21

    .line 1192
    .line 1193
    move-object/from16 v21, v11

    .line 1194
    .line 1195
    goto/16 :goto_11

    .line 1196
    .line 1197
    :cond_24
    move-object/from16 v20, v0

    .line 1198
    .line 1199
    move-object/from16 p0, v1

    .line 1200
    .line 1201
    move-object/from16 p1, v3

    .line 1202
    .line 1203
    move-object/from16 v11, v21

    .line 1204
    .line 1205
    move-object/from16 v8, v22

    .line 1206
    .line 1207
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1208
    .line 1209
    .line 1210
    move-result v0

    .line 1211
    if-nez v0, :cond_25

    .line 1212
    .line 1213
    invoke-interface/range {p1 .. p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 1214
    .line 1215
    .line 1216
    move-result-object v0

    .line 1217
    check-cast v0, Lgf;

    .line 1218
    .line 1219
    invoke-virtual {v2, v0, v4}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1220
    .line 1221
    .line 1222
    :cond_25
    move-object/from16 v1, p0

    .line 1223
    .line 1224
    move-object/from16 v22, v8

    .line 1225
    .line 1226
    move-object/from16 v21, v11

    .line 1227
    .line 1228
    move-object/from16 v0, v20

    .line 1229
    .line 1230
    goto/16 :goto_10

    .line 1231
    .line 1232
    :cond_26
    move-object v0, v2

    .line 1233
    goto/16 :goto_f

    .line 1234
    .line 1235
    :goto_17
    if-ne v9, v7, :cond_2a

    .line 1236
    .line 1237
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 1238
    .line 1239
    .line 1240
    move-result-object v1

    .line 1241
    sget-object v2, Lm33;->M:Lce;

    .line 1242
    .line 1243
    new-instance v3, Ljava/util/HashMap;

    .line 1244
    .line 1245
    invoke-direct {v3}, Ljava/util/HashMap;-><init>()V

    .line 1246
    .line 1247
    .line 1248
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 1249
    .line 1250
    .line 1251
    move-result-object v4

    .line 1252
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 1253
    .line 1254
    .line 1255
    move-result-object v4

    .line 1256
    :cond_27
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 1257
    .line 1258
    .line 1259
    move-result v5

    .line 1260
    if-eqz v5, :cond_29

    .line 1261
    .line 1262
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1263
    .line 1264
    .line 1265
    move-result-object v5

    .line 1266
    check-cast v5, Ljava/util/Map$Entry;

    .line 1267
    .line 1268
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 1269
    .line 1270
    .line 1271
    move-result-object v7

    .line 1272
    check-cast v7, Lgf;

    .line 1273
    .line 1274
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1275
    .line 1276
    .line 1277
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1278
    .line 1279
    .line 1280
    invoke-virtual {v8, v6}, Lgm0;->a(Lzi0;)Lfx;

    .line 1281
    .line 1282
    .line 1283
    move-result-object v9

    .line 1284
    if-eqz v9, :cond_28

    .line 1285
    .line 1286
    invoke-virtual {v9, v7}, Lfx;->b(Lgf;)Ldg;

    .line 1287
    .line 1288
    .line 1289
    move-result-object v7

    .line 1290
    goto :goto_18

    .line 1291
    :cond_28
    const/4 v7, 0x0

    .line 1292
    :goto_18
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1293
    .line 1294
    .line 1295
    iget-object v7, v7, Ldg;->f:Lje;

    .line 1296
    .line 1297
    iget v7, v7, Lje;->d:I

    .line 1298
    .line 1299
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 1300
    .line 1301
    .line 1302
    move-result-object v5

    .line 1303
    check-cast v5, Ljava/util/List;

    .line 1304
    .line 1305
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 1306
    .line 1307
    .line 1308
    move-result-object v5

    .line 1309
    :goto_19
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 1310
    .line 1311
    .line 1312
    move-result v9

    .line 1313
    if-eqz v9, :cond_27

    .line 1314
    .line 1315
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1316
    .line 1317
    .line 1318
    move-result-object v9

    .line 1319
    check-cast v9, Landroid/util/Size;

    .line 1320
    .line 1321
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 1322
    .line 1323
    .line 1324
    move-result-object v10

    .line 1325
    invoke-virtual {v3, v9, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1326
    .line 1327
    .line 1328
    goto :goto_19

    .line 1329
    :cond_29
    invoke-virtual {v1, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 1330
    .line 1331
    .line 1332
    :cond_2a
    new-instance v1, Ljava/util/ArrayList;

    .line 1333
    .line 1334
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 1335
    .line 1336
    .line 1337
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 1338
    .line 1339
    .line 1340
    move-result-object v0

    .line 1341
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 1342
    .line 1343
    .line 1344
    move-result-object v0

    .line 1345
    :goto_1a
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 1346
    .line 1347
    .line 1348
    move-result v2

    .line 1349
    if-eqz v2, :cond_2b

    .line 1350
    .line 1351
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1352
    .line 1353
    .line 1354
    move-result-object v2

    .line 1355
    check-cast v2, Ljava/util/List;

    .line 1356
    .line 1357
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 1358
    .line 1359
    .line 1360
    goto :goto_1a

    .line 1361
    :cond_2b
    new-instance v0, Ljava/lang/StringBuilder;

    .line 1362
    .line 1363
    const-string v2, "Set custom ordered resolutions = "

    .line 1364
    .line 1365
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1366
    .line 1367
    .line 1368
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1369
    .line 1370
    .line 1371
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1372
    .line 1373
    .line 1374
    move-result-object v0

    .line 1375
    invoke-static {v14, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 1376
    .line 1377
    .line 1378
    invoke-interface/range {p2 .. p2}, Lgp0;->b()Lcu1;

    .line 1379
    .line 1380
    .line 1381
    move-result-object v0

    .line 1382
    sget-object v2, Lrc1;->z:Lce;

    .line 1383
    .line 1384
    invoke-virtual {v0, v2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 1385
    .line 1386
    .line 1387
    goto :goto_1b

    .line 1388
    :cond_2c
    const-string v0, "Unable to find selected quality"

    .line 1389
    .line 1390
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 1391
    .line 1392
    .line 1393
    const/16 v16, 0x0

    .line 1394
    .line 1395
    return-object v16

    .line 1396
    :cond_2d
    move v2, v8

    .line 1397
    move v8, v7

    .line 1398
    move v7, v2

    .line 1399
    move-object/from16 v2, p0

    .line 1400
    .line 1401
    invoke-virtual {v2}, Lj53;->P()Lv53;

    .line 1402
    .line 1403
    .line 1404
    move-result-object v0

    .line 1405
    invoke-interface {v0}, Lv53;->g()Z

    .line 1406
    .line 1407
    .line 1408
    move-result v0

    .line 1409
    const-string v1, "Custom ordered resolutions or ResolutionSelector and QualitySelector can\'t both be set"

    .line 1410
    .line 1411
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 1412
    .line 1413
    .line 1414
    invoke-virtual {v2}, Lj53;->O()La82;

    .line 1415
    .line 1416
    .line 1417
    move-result-object v0

    .line 1418
    if-eqz v0, :cond_2e

    .line 1419
    .line 1420
    move v7, v8

    .line 1421
    :cond_2e
    const-string v0, "Can\'t set both custom ordered resolutions or ResolutionSelector and QualitySelector through a groupable feature (e.g. GroupableFeatures.UHD_RECORDING)"

    .line 1422
    .line 1423
    invoke-static {v0, v7}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 1424
    .line 1425
    .line 1426
    :cond_2f
    :goto_1b
    invoke-interface/range {p2 .. p2}, Ll33;->h()Lm33;

    .line 1427
    .line 1428
    .line 1429
    move-result-object v0

    .line 1430
    return-object v0

    .line 1431
    :cond_30
    const-string v0, "MediaSpec can\'t be null"

    .line 1432
    .line 1433
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 1434
    .line 1435
    .line 1436
    const/16 v16, 0x0

    .line 1437
    .line 1438
    return-object v16

    .line 1439
    :catch_0
    move-exception v0

    .line 1440
    goto :goto_1c

    .line 1441
    :catch_1
    move-exception v0

    .line 1442
    :goto_1c
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 1443
    .line 1444
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/Throwable;)V

    .line 1445
    .line 1446
    .line 1447
    throw v1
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
    invoke-virtual {p0}, Lj53;->R()V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final y()V
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lk23;->a:Z

    .line 3
    .line 4
    new-instance v1, Ljava/lang/StringBuilder;

    .line 5
    .line 6
    const-string v2, "VideoCapture#onSessionStart: cameraID = "

    .line 7
    .line 8
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    const-string v2, "VideoCapture"

    .line 23
    .line 24
    invoke-static {v2, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    iget-object v1, p0, Lk23;->j:Lqf;

    .line 28
    .line 29
    if-eqz v1, :cond_2

    .line 30
    .line 31
    iget-object v2, p0, Lj53;->A:Lct2;

    .line 32
    .line 33
    if-nez v2, :cond_2

    .line 34
    .line 35
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-interface {v2}, Lv53;->d()Lix1;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    sget-object v3, Lpf;->d:Lpf;

    .line 44
    .line 45
    invoke-interface {v2}, Lix1;->p()Lom1;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    invoke-interface {v2}, Ljava/util/concurrent/Future;->isDone()Z

    .line 50
    .line 51
    .line 52
    move-result v4

    .line 53
    if-eqz v4, :cond_0

    .line 54
    .line 55
    :try_start_0
    invoke-interface {v2}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v3
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 59
    :cond_0
    check-cast v3, Lpf;

    .line 60
    .line 61
    iput-object v3, p0, Lj53;->x:Lpf;

    .line 62
    .line 63
    invoke-virtual {p0, v1}, Lj53;->U(Lqf;)V

    .line 64
    .line 65
    .line 66
    iput v0, p0, Lk23;->e:I

    .line 67
    .line 68
    invoke-virtual {p0}, Lk23;->t()V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-interface {v0}, Lv53;->d()Lix1;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 80
    .line 81
    .line 82
    move-result-object v1

    .line 83
    iget-object v2, p0, Lj53;->J:Lpu;

    .line 84
    .line 85
    invoke-interface {v0, v1, v2}, Lix1;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 86
    .line 87
    .line 88
    iget-object v0, p0, Lj53;->G:Li53;

    .line 89
    .line 90
    if-eqz v0, :cond_1

    .line 91
    .line 92
    invoke-virtual {v0}, Li53;->b()V

    .line 93
    .line 94
    .line 95
    :cond_1
    new-instance v0, Li53;

    .line 96
    .line 97
    invoke-virtual {p0}, Lk23;->f()Lpr;

    .line 98
    .line 99
    .line 100
    move-result-object v1

    .line 101
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 102
    .line 103
    .line 104
    const/4 v2, 0x0

    .line 105
    iput-boolean v2, v0, Li53;->b:Z

    .line 106
    .line 107
    iput-object v1, v0, Li53;->a:Lpr;

    .line 108
    .line 109
    iput-object v0, p0, Lj53;->G:Li53;

    .line 110
    .line 111
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-interface {v0}, Lv53;->f()Lix1;

    .line 116
    .line 117
    .line 118
    move-result-object v0

    .line 119
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 120
    .line 121
    .line 122
    move-result-object v1

    .line 123
    iget-object v2, p0, Lj53;->G:Li53;

    .line 124
    .line 125
    invoke-interface {v0, v1, v2}, Lix1;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 126
    .line 127
    .line 128
    const/4 v0, 0x2

    .line 129
    invoke-virtual {p0, v0}, Lj53;->S(I)V

    .line 130
    .line 131
    .line 132
    return-void

    .line 133
    :catch_0
    move-exception p0

    .line 134
    goto :goto_0

    .line 135
    :catch_1
    move-exception p0

    .line 136
    :goto_0
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 137
    .line 138
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/Throwable;)V

    .line 139
    .line 140
    .line 141
    throw v0

    .line 142
    :cond_2
    return-void
.end method

.method public final z()V
    .locals 3

    .line 1
    const-string v0, "VideoCapture#onSessionStop"

    .line 2
    .line 3
    const-string v1, "VideoCapture"

    .line 4
    .line 5
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-static {}, Lny3;->b()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const-string v2, "VideoCapture can only be detached on the main thread."

    .line 13
    .line 14
    invoke-static {v2, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lj53;->G:Li53;

    .line 18
    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {v0}, Lv53;->f()Lix1;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    iget-object v2, p0, Lj53;->G:Li53;

    .line 30
    .line 31
    invoke-interface {v0, v2}, Lix1;->y(Lhx1;)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lj53;->G:Li53;

    .line 35
    .line 36
    invoke-virtual {v0}, Li53;->b()V

    .line 37
    .line 38
    .line 39
    const/4 v0, 0x0

    .line 40
    iput-object v0, p0, Lj53;->G:Li53;

    .line 41
    .line 42
    :cond_0
    const/4 v0, 0x3

    .line 43
    invoke-virtual {p0, v0}, Lj53;->S(I)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0}, Lj53;->P()Lv53;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-interface {v0}, Lv53;->d()Lix1;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    iget-object v2, p0, Lj53;->J:Lpu;

    .line 55
    .line 56
    invoke-interface {v0, v2}, Lix1;->y(Lhx1;)V

    .line 57
    .line 58
    .line 59
    iget-object v0, p0, Lj53;->z:Lfn;

    .line 60
    .line 61
    if-eqz v0, :cond_1

    .line 62
    .line 63
    const/4 v2, 0x0

    .line 64
    invoke-virtual {v0, v2}, Lfn;->cancel(Z)Z

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    if-eqz v0, :cond_1

    .line 69
    .line 70
    const-string v0, "VideoCapture is detached from the camera. Surface update cancelled."

    .line 71
    .line 72
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    :cond_1
    invoke-virtual {p0}, Lj53;->M()V

    .line 76
    .line 77
    .line 78
    sget-object v0, Lpf;->d:Lpf;

    .line 79
    .line 80
    iput-object v0, p0, Lj53;->x:Lpf;

    .line 81
    .line 82
    return-void
.end method
