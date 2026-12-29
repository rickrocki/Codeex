.class public final Lab0;
.super Lcb0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final m:Li62;

.field public final n:Lu62;

.field public final o:La93;


# direct methods
.method public constructor <init>(Ldb0;Ly50;Li62;Lu62;La93;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2, p3}, Lcb0;-><init>(Ldb0;Ly50;Li62;)V

    .line 8
    .line 9
    .line 10
    iput-object p3, p0, Lab0;->m:Li62;

    .line 11
    .line 12
    iput-object p4, p0, Lab0;->n:Lu62;

    .line 13
    .line 14
    iput-object p5, p0, Lab0;->o:La93;

    .line 15
    .line 16
    const/4 p1, 0x0

    .line 17
    iput p1, p0, Lcb0;->i:I

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final k(Ldl0;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lab0;->n:Lu62;

    .line 5
    .line 6
    iget p0, p0, Lu62;->f:I

    .line 7
    .line 8
    return p0
.end method

.method public final l()Lce1;
    .locals 3

    .line 1
    iget-object v0, p0, Lab0;->m:Li62;

    .line 2
    .line 3
    check-cast v0, Lth;

    .line 4
    .line 5
    iget-object v0, v0, Lth;->a:Lld1;

    .line 6
    .line 7
    iget-object v0, p0, Lab0;->n:Lu62;

    .line 8
    .line 9
    iget v0, v0, Lu62;->e:I

    .line 10
    .line 11
    iget-object p0, p0, Lab0;->o:La93;

    .line 12
    .line 13
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    if-ltz v0, :cond_0

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move v1, p0

    .line 21
    :goto_0
    new-instance v2, Lce1;

    .line 22
    .line 23
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    iput v0, v2, Lce1;->a:I

    .line 27
    .line 28
    iput-boolean v1, v2, Lce1;->b:Z

    .line 29
    .line 30
    iput-boolean p0, v2, Lce1;->c:Z

    .line 31
    .line 32
    return-object v2
.end method

.method public final declared-synchronized p(Ldl0;I)Z
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    const/4 v0, 0x0

    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    monitor-exit p0

    .line 6
    return v0

    .line 7
    :cond_0
    :try_start_0
    iget-object v1, p0, Lcb0;->h:Lfh1;

    .line 8
    .line 9
    invoke-virtual {v1, p1, p2}, Lfh1;->f(Ldl0;I)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    and-int/lit8 v2, p2, 0x1

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    if-ne v2, v3, :cond_1

    .line 17
    .line 18
    and-int/lit8 v2, p2, 0x8

    .line 19
    .line 20
    const/16 v4, 0x8

    .line 21
    .line 22
    if-ne v2, v4, :cond_8

    .line 23
    .line 24
    :cond_1
    const/4 v2, 0x4

    .line 25
    and-int/2addr p2, v2

    .line 26
    if-eq p2, v2, :cond_8

    .line 27
    .line 28
    invoke-static {p1}, Ldl0;->x(Ldl0;)Z

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    if-eqz p2, :cond_8

    .line 33
    .line 34
    invoke-virtual {p1}, Ldl0;->z()V

    .line 35
    .line 36
    .line 37
    iget-object p2, p1, Ldl0;->X:Ljc1;

    .line 38
    .line 39
    sget-object v2, Lzb0;->a:Ljc1;

    .line 40
    .line 41
    if-ne p2, v2, :cond_8

    .line 42
    .line 43
    iget-object p2, p0, Lab0;->n:Lu62;

    .line 44
    .line 45
    invoke-virtual {p2, p1}, Lu62;->b(Ldl0;)Z

    .line 46
    .line 47
    .line 48
    move-result p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    if-nez p1, :cond_2

    .line 50
    .line 51
    monitor-exit p0

    .line 52
    return v0

    .line 53
    :cond_2
    :try_start_1
    iget-object p1, p0, Lab0;->n:Lu62;

    .line 54
    .line 55
    iget p1, p1, Lu62;->e:I

    .line 56
    .line 57
    iget p2, p0, Lcb0;->i:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 58
    .line 59
    if-gt p1, p2, :cond_3

    .line 60
    .line 61
    monitor-exit p0

    .line 62
    return v0

    .line 63
    :cond_3
    :try_start_2
    iget-object v2, p0, Lab0;->o:La93;

    .line 64
    .line 65
    iget-object v4, p0, Lab0;->m:Li62;

    .line 66
    .line 67
    check-cast v4, Lth;

    .line 68
    .line 69
    iget-object v4, v4, Lth;->a:Lld1;

    .line 70
    .line 71
    iget-object v2, v2, La93;->X:Ljava/lang/Object;

    .line 72
    .line 73
    sget-object v2, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 74
    .line 75
    if-eqz v2, :cond_6

    .line 76
    .line 77
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    if-nez v4, :cond_6

    .line 82
    .line 83
    move v3, v0

    .line 84
    :goto_0
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    if-ge v3, v4, :cond_5

    .line 89
    .line 90
    invoke-interface {v2, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    check-cast v4, Ljava/lang/Integer;

    .line 95
    .line 96
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 97
    .line 98
    .line 99
    move-result v4

    .line 100
    if-le v4, p2, :cond_4

    .line 101
    .line 102
    invoke-interface {v2, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object p2

    .line 106
    check-cast p2, Ljava/lang/Integer;

    .line 107
    .line 108
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 109
    .line 110
    .line 111
    move-result p2

    .line 112
    goto :goto_1

    .line 113
    :cond_4
    add-int/lit8 v3, v3, 0x1

    .line 114
    .line 115
    goto :goto_0

    .line 116
    :cond_5
    const p2, 0x7fffffff

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_6
    add-int/2addr p2, v3

    .line 121
    :goto_1
    if-ge p1, p2, :cond_7

    .line 122
    .line 123
    iget-object p2, p0, Lab0;->n:Lu62;

    .line 124
    .line 125
    iget-boolean p2, p2, Lu62;->g:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 126
    .line 127
    if-nez p2, :cond_7

    .line 128
    .line 129
    monitor-exit p0

    .line 130
    return v0

    .line 131
    :cond_7
    :try_start_3
    iput p1, p0, Lcb0;->i:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 132
    .line 133
    :cond_8
    monitor-exit p0

    .line 134
    return v1

    .line 135
    :goto_2
    :try_start_4
    monitor-exit p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 136
    throw p1

    .line 137
    :catchall_0
    move-exception p1

    .line 138
    goto :goto_2
.end method
