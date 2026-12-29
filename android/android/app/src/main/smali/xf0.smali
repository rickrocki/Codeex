.class public final Lxf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;
.implements Ljava/io/Flushable;


# static fields
.field public static final o0:Ltc2;

.field public static final p0:Ljava/lang/String;

.field public static final q0:Ljava/lang/String;

.field public static final r0:Ljava/lang/String;

.field public static final s0:Ljava/lang/String;


# instance fields
.field public final W:J

.field public final X:Ljava/io/File;

.field public final Y:Ljava/io/File;

.field public final Z:Ljava/io/File;

.field public a0:J

.field public b0:Leb2;

.field public final c0:Ljava/util/LinkedHashMap;

.field public d0:I

.field public e0:Z

.field public f0:Z

.field public g0:Z

.field public h0:Z

.field public i0:Z

.field public j0:Z

.field public k0:J

.field public final l0:Lbw2;

.field public final m0:Lwf0;

.field public final n0:Ljava/io/File;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ltc2;

    .line 2
    .line 3
    const-string v1, "[a-z0-9_-]{1,120}"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lxf0;->o0:Ltc2;

    .line 9
    .line 10
    const-string v0, "CLEAN"

    .line 11
    .line 12
    sput-object v0, Lxf0;->p0:Ljava/lang/String;

    .line 13
    .line 14
    const-string v0, "DIRTY"

    .line 15
    .line 16
    sput-object v0, Lxf0;->q0:Ljava/lang/String;

    .line 17
    .line 18
    const-string v0, "REMOVE"

    .line 19
    .line 20
    sput-object v0, Lxf0;->r0:Ljava/lang/String;

    .line 21
    .line 22
    const-string v0, "READ"

    .line 23
    .line 24
    sput-object v0, Lxf0;->s0:Ljava/lang/String;

    .line 25
    .line 26
    return-void
.end method

.method public constructor <init>(Ljava/io/File;JLcw2;)V
    .locals 4

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lxf0;->n0:Ljava/io/File;

    .line 8
    .line 9
    iput-wide p2, p0, Lxf0;->W:J

    .line 10
    .line 11
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    const/high16 v1, 0x3f400000    # 0.75f

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-direct {v0, v3, v1, v2}, Ljava/util/LinkedHashMap;-><init>(IFZ)V

    .line 18
    .line 19
    .line 20
    iput-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    invoke-virtual {p4}, Lcw2;->d()Lbw2;

    .line 23
    .line 24
    .line 25
    move-result-object p4

    .line 26
    iput-object p4, p0, Lxf0;->l0:Lbw2;

    .line 27
    .line 28
    new-instance p4, Lwf0;

    .line 29
    .line 30
    new-instance v0, Ljava/lang/StringBuilder;

    .line 31
    .line 32
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 33
    .line 34
    .line 35
    sget-object v1, Lh43;->g:Ljava/lang/String;

    .line 36
    .line 37
    const-string v2, " Cache"

    .line 38
    .line 39
    invoke-static {v0, v1, v2}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-direct {p4, p0, v0, v3}, Lwf0;-><init>(Ljava/lang/Object;Ljava/lang/String;B)V

    .line 44
    .line 45
    .line 46
    iput-object p4, p0, Lxf0;->m0:Lwf0;

    .line 47
    .line 48
    const-wide/16 v0, 0x0

    .line 49
    .line 50
    cmp-long p2, p2, v0

    .line 51
    .line 52
    if-lez p2, :cond_0

    .line 53
    .line 54
    new-instance p2, Ljava/io/File;

    .line 55
    .line 56
    const-string p3, "journal"

    .line 57
    .line 58
    invoke-direct {p2, p1, p3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    iput-object p2, p0, Lxf0;->X:Ljava/io/File;

    .line 62
    .line 63
    new-instance p2, Ljava/io/File;

    .line 64
    .line 65
    const-string p3, "journal.tmp"

    .line 66
    .line 67
    invoke-direct {p2, p1, p3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    iput-object p2, p0, Lxf0;->Y:Ljava/io/File;

    .line 71
    .line 72
    new-instance p2, Ljava/io/File;

    .line 73
    .line 74
    const-string p3, "journal.bkp"

    .line 75
    .line 76
    invoke-direct {p2, p1, p3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    iput-object p2, p0, Lxf0;->Z:Ljava/io/File;

    .line 80
    .line 81
    return-void

    .line 82
    :cond_0
    const-string p0, "maxSize <= 0"

    .line 83
    .line 84
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    const/4 p0, 0x0

    .line 88
    throw p0
.end method

.method public static F(Ljava/lang/String;)V
    .locals 2

    .line 1
    sget-object v0, Lxf0;->o0:Ltc2;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Ltc2;->b(Ljava/lang/CharSequence;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    const-string v0, "keys must match regex [a-z0-9_-]{1,120}: \""

    .line 11
    .line 12
    const/16 v1, 0x22

    .line 13
    .line 14
    invoke-static {v1, v0, p0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final D(Luf0;)V
    .locals 10

    .line 1
    iget-object v0, p1, Luf0;->i:Ljava/lang/String;

    .line 2
    .line 3
    iget-boolean v1, p0, Lxf0;->f0:Z

    .line 4
    .line 5
    const/16 v2, 0xa

    .line 6
    .line 7
    const/16 v3, 0x20

    .line 8
    .line 9
    const/4 v4, 0x1

    .line 10
    if-nez v1, :cond_2

    .line 11
    .line 12
    iget v1, p1, Luf0;->g:I

    .line 13
    .line 14
    if-lez v1, :cond_0

    .line 15
    .line 16
    iget-object v1, p0, Lxf0;->b0:Leb2;

    .line 17
    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    sget-object v5, Lxf0;->q0:Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {v1, v5}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v1, v3}, Leb2;->writeByte(I)Lsl;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, v0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1, v2}, Leb2;->writeByte(I)Lsl;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v1}, Leb2;->flush()V

    .line 35
    .line 36
    .line 37
    :cond_0
    iget v1, p1, Luf0;->g:I

    .line 38
    .line 39
    if-gtz v1, :cond_1

    .line 40
    .line 41
    iget-object v1, p1, Luf0;->f:Lsf0;

    .line 42
    .line 43
    if-eqz v1, :cond_2

    .line 44
    .line 45
    :cond_1
    iput-boolean v4, p1, Luf0;->e:Z

    .line 46
    .line 47
    return-void

    .line 48
    :cond_2
    iget-object v1, p1, Luf0;->f:Lsf0;

    .line 49
    .line 50
    if-eqz v1, :cond_3

    .line 51
    .line 52
    invoke-virtual {v1}, Lsf0;->f()V

    .line 53
    .line 54
    .line 55
    :cond_3
    const/4 v1, 0x0

    .line 56
    :goto_0
    const/4 v5, 0x2

    .line 57
    if-ge v1, v5, :cond_5

    .line 58
    .line 59
    iget-object v5, p1, Luf0;->b:Ljava/util/ArrayList;

    .line 60
    .line 61
    invoke-virtual {v5, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    check-cast v5, Ljava/io/File;

    .line 66
    .line 67
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v5}, Ljava/io/File;->delete()Z

    .line 71
    .line 72
    .line 73
    move-result v6

    .line 74
    if-nez v6, :cond_4

    .line 75
    .line 76
    invoke-virtual {v5}, Ljava/io/File;->exists()Z

    .line 77
    .line 78
    .line 79
    move-result v6

    .line 80
    if-eqz v6, :cond_4

    .line 81
    .line 82
    const-string p0, "failed to delete "

    .line 83
    .line 84
    invoke-static {v5, p0}, Lyt2;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    return-void

    .line 88
    :cond_4
    iget-wide v5, p0, Lxf0;->a0:J

    .line 89
    .line 90
    iget-object v7, p1, Luf0;->a:[J

    .line 91
    .line 92
    aget-wide v8, v7, v1

    .line 93
    .line 94
    sub-long/2addr v5, v8

    .line 95
    iput-wide v5, p0, Lxf0;->a0:J

    .line 96
    .line 97
    const-wide/16 v5, 0x0

    .line 98
    .line 99
    aput-wide v5, v7, v1

    .line 100
    .line 101
    add-int/lit8 v1, v1, 0x1

    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_5
    iget p1, p0, Lxf0;->d0:I

    .line 105
    .line 106
    add-int/2addr p1, v4

    .line 107
    iput p1, p0, Lxf0;->d0:I

    .line 108
    .line 109
    iget-object p1, p0, Lxf0;->b0:Leb2;

    .line 110
    .line 111
    if-eqz p1, :cond_6

    .line 112
    .line 113
    sget-object v1, Lxf0;->r0:Ljava/lang/String;

    .line 114
    .line 115
    invoke-virtual {p1, v1}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 116
    .line 117
    .line 118
    invoke-virtual {p1, v3}, Leb2;->writeByte(I)Lsl;

    .line 119
    .line 120
    .line 121
    invoke-virtual {p1, v0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 122
    .line 123
    .line 124
    invoke-virtual {p1, v2}, Leb2;->writeByte(I)Lsl;

    .line 125
    .line 126
    .line 127
    :cond_6
    iget-object p1, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 128
    .line 129
    invoke-virtual {p1, v0}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    invoke-virtual {p0}, Lxf0;->p()Z

    .line 133
    .line 134
    .line 135
    move-result p1

    .line 136
    if-eqz p1, :cond_7

    .line 137
    .line 138
    iget-object p1, p0, Lxf0;->l0:Lbw2;

    .line 139
    .line 140
    iget-object p0, p0, Lxf0;->m0:Lwf0;

    .line 141
    .line 142
    invoke-static {p1, p0}, Lbw2;->d(Lbw2;Llv2;)V

    .line 143
    .line 144
    .line 145
    :cond_7
    return-void
.end method

.method public final E()V
    .locals 4

    .line 1
    :goto_0
    iget-wide v0, p0, Lxf0;->a0:J

    .line 2
    .line 3
    iget-wide v2, p0, Lxf0;->W:J

    .line 4
    .line 5
    cmp-long v0, v0, v2

    .line 6
    .line 7
    if-lez v0, :cond_2

    .line 8
    .line 9
    iget-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v1, Luf0;

    .line 30
    .line 31
    iget-boolean v2, v1, Luf0;->e:Z

    .line 32
    .line 33
    if-nez v2, :cond_0

    .line 34
    .line 35
    invoke-virtual {p0, v1}, Lxf0;->D(Luf0;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    return-void

    .line 40
    :cond_2
    const/4 v0, 0x0

    .line 41
    iput-boolean v0, p0, Lxf0;->i0:Z

    .line 42
    .line 43
    return-void
.end method

.method public final declared-synchronized close()V
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lxf0;->g0:Z

    .line 3
    .line 4
    const/4 v1, 0x1

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    iget-boolean v0, p0, Lxf0;->h0:Z

    .line 8
    .line 9
    if-nez v0, :cond_3

    .line 10
    .line 11
    iget-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    const/4 v2, 0x0

    .line 21
    new-array v3, v2, [Luf0;

    .line 22
    .line 23
    invoke-interface {v0, v3}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    check-cast v0, [Luf0;

    .line 30
    .line 31
    array-length v3, v0

    .line 32
    :goto_0
    if-ge v2, v3, :cond_1

    .line 33
    .line 34
    aget-object v4, v0, v2

    .line 35
    .line 36
    iget-object v4, v4, Luf0;->f:Lsf0;

    .line 37
    .line 38
    if-eqz v4, :cond_0

    .line 39
    .line 40
    invoke-virtual {v4}, Lsf0;->f()V

    .line 41
    .line 42
    .line 43
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    invoke-virtual {p0}, Lxf0;->E()V

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Lxf0;->b0:Leb2;

    .line 50
    .line 51
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0}, Leb2;->close()V

    .line 55
    .line 56
    .line 57
    const/4 v0, 0x0

    .line 58
    iput-object v0, p0, Lxf0;->b0:Leb2;

    .line 59
    .line 60
    iput-boolean v1, p0, Lxf0;->h0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 61
    .line 62
    monitor-exit p0

    .line 63
    return-void

    .line 64
    :cond_2
    :try_start_1
    new-instance v0, Ljava/lang/NullPointerException;

    .line 65
    .line 66
    const-string v1, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 67
    .line 68
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    throw v0

    .line 72
    :cond_3
    iput-boolean v1, p0, Lxf0;->h0:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 73
    .line 74
    monitor-exit p0

    .line 75
    return-void

    .line 76
    :goto_1
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 77
    throw v0

    .line 78
    :catchall_0
    move-exception v0

    .line 79
    goto :goto_1
.end method

.method public final declared-synchronized d()V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lxf0;->h0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    :try_start_1
    const-string v0, "cache is closed"

    .line 9
    .line 10
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    throw v1

    .line 16
    :goto_0
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    throw v0

    .line 18
    :catchall_0
    move-exception v0

    .line 19
    goto :goto_0
.end method

.method public final declared-synchronized e(Lsf0;Z)V
    .locals 10

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p1, Lsf0;->c:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Luf0;

    .line 5
    .line 6
    iget-object v1, v0, Luf0;->f:Lsf0;

    .line 7
    .line 8
    invoke-static {v1, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_c

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    const/4 v2, 0x0

    .line 16
    if-eqz p2, :cond_2

    .line 17
    .line 18
    iget-boolean v3, v0, Luf0;->d:Z

    .line 19
    .line 20
    if-nez v3, :cond_2

    .line 21
    .line 22
    move v3, v2

    .line 23
    :goto_0
    if-ge v3, v1, :cond_2

    .line 24
    .line 25
    iget-object v4, p1, Lsf0;->b:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v4, [Z

    .line 28
    .line 29
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    aget-boolean v4, v4, v3

    .line 33
    .line 34
    if-eqz v4, :cond_1

    .line 35
    .line 36
    iget-object v4, v0, Luf0;->c:Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    check-cast v4, Ljava/io/File;

    .line 43
    .line 44
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    .line 48
    .line 49
    .line 50
    move-result v4

    .line 51
    if-nez v4, :cond_0

    .line 52
    .line 53
    invoke-virtual {p1}, Lsf0;->a()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    .line 55
    .line 56
    monitor-exit p0

    .line 57
    return-void

    .line 58
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_1
    :try_start_1
    invoke-virtual {p1}, Lsf0;->a()V

    .line 62
    .line 63
    .line 64
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 65
    .line 66
    new-instance p2, Ljava/lang/StringBuilder;

    .line 67
    .line 68
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 69
    .line 70
    .line 71
    const-string v0, "Newly created entry didn\'t create value for index "

    .line 72
    .line 73
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {p2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    invoke-direct {p1, p2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    throw p1

    .line 87
    :cond_2
    move p1, v2

    .line 88
    :goto_1
    if-ge p1, v1, :cond_5

    .line 89
    .line 90
    iget-object v3, v0, Luf0;->c:Ljava/util/ArrayList;

    .line 91
    .line 92
    invoke-virtual {v3, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    check-cast v3, Ljava/io/File;

    .line 97
    .line 98
    if-eqz p2, :cond_3

    .line 99
    .line 100
    iget-boolean v4, v0, Luf0;->e:Z

    .line 101
    .line 102
    if-nez v4, :cond_3

    .line 103
    .line 104
    sget-object v4, Lhw1;->a0:Lhw1;

    .line 105
    .line 106
    invoke-virtual {v4, v3}, Lhw1;->d(Ljava/io/File;)Z

    .line 107
    .line 108
    .line 109
    move-result v5

    .line 110
    if-eqz v5, :cond_4

    .line 111
    .line 112
    iget-object v5, v0, Luf0;->b:Ljava/util/ArrayList;

    .line 113
    .line 114
    invoke-virtual {v5, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object v5

    .line 118
    check-cast v5, Ljava/io/File;

    .line 119
    .line 120
    invoke-virtual {v4, v3, v5}, Lhw1;->i(Ljava/io/File;Ljava/io/File;)V

    .line 121
    .line 122
    .line 123
    iget-object v3, v0, Luf0;->a:[J

    .line 124
    .line 125
    aget-wide v6, v3, p1

    .line 126
    .line 127
    invoke-virtual {v5}, Ljava/io/File;->length()J

    .line 128
    .line 129
    .line 130
    move-result-wide v3

    .line 131
    iget-object v5, v0, Luf0;->a:[J

    .line 132
    .line 133
    aput-wide v3, v5, p1

    .line 134
    .line 135
    iget-wide v8, p0, Lxf0;->a0:J

    .line 136
    .line 137
    sub-long/2addr v8, v6

    .line 138
    add-long/2addr v8, v3

    .line 139
    iput-wide v8, p0, Lxf0;->a0:J

    .line 140
    .line 141
    goto :goto_2

    .line 142
    :cond_3
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 143
    .line 144
    .line 145
    invoke-virtual {v3}, Ljava/io/File;->delete()Z

    .line 146
    .line 147
    .line 148
    move-result v4

    .line 149
    if-nez v4, :cond_4

    .line 150
    .line 151
    invoke-virtual {v3}, Ljava/io/File;->exists()Z

    .line 152
    .line 153
    .line 154
    move-result v4

    .line 155
    if-eqz v4, :cond_4

    .line 156
    .line 157
    new-instance p1, Ljava/io/IOException;

    .line 158
    .line 159
    new-instance p2, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    const-string v0, "failed to delete "

    .line 162
    .line 163
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {p2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object p2

    .line 173
    invoke-direct {p1, p2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    throw p1

    .line 177
    :cond_4
    :goto_2
    add-int/lit8 p1, p1, 0x1

    .line 178
    .line 179
    goto :goto_1

    .line 180
    :cond_5
    const/4 p1, 0x0

    .line 181
    iput-object p1, v0, Luf0;->f:Lsf0;

    .line 182
    .line 183
    iget-boolean p1, v0, Luf0;->e:Z

    .line 184
    .line 185
    if-eqz p1, :cond_6

    .line 186
    .line 187
    invoke-virtual {p0, v0}, Lxf0;->D(Luf0;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 188
    .line 189
    .line 190
    monitor-exit p0

    .line 191
    return-void

    .line 192
    :cond_6
    :try_start_2
    iget p1, p0, Lxf0;->d0:I

    .line 193
    .line 194
    const/4 v1, 0x1

    .line 195
    add-int/2addr p1, v1

    .line 196
    iput p1, p0, Lxf0;->d0:I

    .line 197
    .line 198
    iget-object p1, p0, Lxf0;->b0:Leb2;

    .line 199
    .line 200
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 201
    .line 202
    .line 203
    iget-boolean v3, v0, Luf0;->d:Z

    .line 204
    .line 205
    const/16 v4, 0xa

    .line 206
    .line 207
    const/16 v5, 0x20

    .line 208
    .line 209
    if-nez v3, :cond_7

    .line 210
    .line 211
    if-nez p2, :cond_7

    .line 212
    .line 213
    iget-object p2, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 214
    .line 215
    iget-object v1, v0, Luf0;->i:Ljava/lang/String;

    .line 216
    .line 217
    invoke-virtual {p2, v1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 218
    .line 219
    .line 220
    sget-object p2, Lxf0;->r0:Ljava/lang/String;

    .line 221
    .line 222
    invoke-virtual {p1, p2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 223
    .line 224
    .line 225
    invoke-virtual {p1, v5}, Leb2;->writeByte(I)Lsl;

    .line 226
    .line 227
    .line 228
    iget-object p2, v0, Luf0;->i:Ljava/lang/String;

    .line 229
    .line 230
    invoke-virtual {p1, p2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 231
    .line 232
    .line 233
    invoke-virtual {p1, v4}, Leb2;->writeByte(I)Lsl;

    .line 234
    .line 235
    .line 236
    goto :goto_4

    .line 237
    :cond_7
    iput-boolean v1, v0, Luf0;->d:Z

    .line 238
    .line 239
    sget-object v1, Lxf0;->p0:Ljava/lang/String;

    .line 240
    .line 241
    invoke-virtual {p1, v1}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 242
    .line 243
    .line 244
    invoke-virtual {p1, v5}, Leb2;->writeByte(I)Lsl;

    .line 245
    .line 246
    .line 247
    iget-object v1, v0, Luf0;->i:Ljava/lang/String;

    .line 248
    .line 249
    invoke-virtual {p1, v1}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 250
    .line 251
    .line 252
    iget-object v1, v0, Luf0;->a:[J

    .line 253
    .line 254
    array-length v3, v1

    .line 255
    :goto_3
    if-ge v2, v3, :cond_8

    .line 256
    .line 257
    aget-wide v6, v1, v2

    .line 258
    .line 259
    invoke-virtual {p1, v5}, Leb2;->writeByte(I)Lsl;

    .line 260
    .line 261
    .line 262
    invoke-virtual {p1, v6, v7}, Leb2;->e0(J)Lsl;

    .line 263
    .line 264
    .line 265
    add-int/lit8 v2, v2, 0x1

    .line 266
    .line 267
    goto :goto_3

    .line 268
    :cond_8
    invoke-virtual {p1, v4}, Leb2;->writeByte(I)Lsl;

    .line 269
    .line 270
    .line 271
    if-eqz p2, :cond_9

    .line 272
    .line 273
    iget-wide v1, p0, Lxf0;->k0:J

    .line 274
    .line 275
    const-wide/16 v3, 0x1

    .line 276
    .line 277
    add-long/2addr v3, v1

    .line 278
    iput-wide v3, p0, Lxf0;->k0:J

    .line 279
    .line 280
    iput-wide v1, v0, Luf0;->h:J

    .line 281
    .line 282
    :cond_9
    :goto_4
    invoke-virtual {p1}, Leb2;->flush()V

    .line 283
    .line 284
    .line 285
    iget-wide p1, p0, Lxf0;->a0:J

    .line 286
    .line 287
    iget-wide v0, p0, Lxf0;->W:J

    .line 288
    .line 289
    cmp-long p1, p1, v0

    .line 290
    .line 291
    if-gtz p1, :cond_a

    .line 292
    .line 293
    invoke-virtual {p0}, Lxf0;->p()Z

    .line 294
    .line 295
    .line 296
    move-result p1

    .line 297
    if-eqz p1, :cond_b

    .line 298
    .line 299
    :cond_a
    iget-object p1, p0, Lxf0;->l0:Lbw2;

    .line 300
    .line 301
    iget-object p2, p0, Lxf0;->m0:Lwf0;

    .line 302
    .line 303
    invoke-static {p1, p2}, Lbw2;->d(Lbw2;Llv2;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 304
    .line 305
    .line 306
    :cond_b
    monitor-exit p0

    .line 307
    return-void

    .line 308
    :cond_c
    :try_start_3
    const-string p1, "Check failed."

    .line 309
    .line 310
    new-instance p2, Ljava/lang/IllegalStateException;

    .line 311
    .line 312
    invoke-direct {p2, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 313
    .line 314
    .line 315
    throw p2

    .line 316
    :goto_5
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 317
    throw p1

    .line 318
    :catchall_0
    move-exception p1

    .line 319
    goto :goto_5
.end method

.method public final declared-synchronized flush()V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lxf0;->g0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    :try_start_1
    invoke-virtual {p0}, Lxf0;->d()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0}, Lxf0;->E()V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lxf0;->b0:Leb2;

    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Leb2;->flush()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    .line 22
    monitor-exit p0

    .line 23
    return-void

    .line 24
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 25
    throw v0

    .line 26
    :catchall_0
    move-exception v0

    .line 27
    goto :goto_0
.end method

.method public final declared-synchronized h(Ljava/lang/String;J)Lsf0;
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-virtual {p0}, Lxf0;->o()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lxf0;->d()V

    .line 9
    .line 10
    .line 11
    invoke-static {p1}, Lxf0;->F(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Luf0;

    .line 21
    .line 22
    const-wide/16 v1, -0x1

    .line 23
    .line 24
    cmp-long v1, p2, v1

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    iget-wide v3, v0, Luf0;->h:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    cmp-long p2, v3, p2

    .line 34
    .line 35
    if-eqz p2, :cond_1

    .line 36
    .line 37
    :cond_0
    monitor-exit p0

    .line 38
    return-object v2

    .line 39
    :cond_1
    if-eqz v0, :cond_2

    .line 40
    .line 41
    :try_start_1
    iget-object p2, v0, Luf0;->f:Lsf0;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_2
    move-object p2, v2

    .line 45
    :goto_0
    if-eqz p2, :cond_3

    .line 46
    .line 47
    monitor-exit p0

    .line 48
    return-object v2

    .line 49
    :cond_3
    if-eqz v0, :cond_4

    .line 50
    .line 51
    :try_start_2
    iget p2, v0, Luf0;->g:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 52
    .line 53
    if-eqz p2, :cond_4

    .line 54
    .line 55
    monitor-exit p0

    .line 56
    return-object v2

    .line 57
    :cond_4
    :try_start_3
    iget-boolean p2, p0, Lxf0;->i0:Z

    .line 58
    .line 59
    if-nez p2, :cond_7

    .line 60
    .line 61
    iget-boolean p2, p0, Lxf0;->j0:Z

    .line 62
    .line 63
    if-nez p2, :cond_7

    .line 64
    .line 65
    iget-object p2, p0, Lxf0;->b0:Leb2;

    .line 66
    .line 67
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    sget-object p3, Lxf0;->q0:Ljava/lang/String;

    .line 71
    .line 72
    invoke-virtual {p2, p3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 73
    .line 74
    .line 75
    const/16 p3, 0x20

    .line 76
    .line 77
    invoke-virtual {p2, p3}, Leb2;->writeByte(I)Lsl;

    .line 78
    .line 79
    .line 80
    invoke-interface {p2, p1}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 81
    .line 82
    .line 83
    const/16 p3, 0xa

    .line 84
    .line 85
    invoke-interface {p2, p3}, Lsl;->writeByte(I)Lsl;

    .line 86
    .line 87
    .line 88
    invoke-virtual {p2}, Leb2;->flush()V

    .line 89
    .line 90
    .line 91
    iget-boolean p2, p0, Lxf0;->e0:Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 92
    .line 93
    if-eqz p2, :cond_5

    .line 94
    .line 95
    monitor-exit p0

    .line 96
    return-object v2

    .line 97
    :cond_5
    if-nez v0, :cond_6

    .line 98
    .line 99
    :try_start_4
    new-instance v0, Luf0;

    .line 100
    .line 101
    invoke-direct {v0, p0, p1}, Luf0;-><init>(Lxf0;Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    iget-object p2, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 105
    .line 106
    invoke-interface {p2, p1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    :cond_6
    new-instance p1, Lsf0;

    .line 110
    .line 111
    invoke-direct {p1, p0, v0}, Lsf0;-><init>(Lxf0;Luf0;)V

    .line 112
    .line 113
    .line 114
    iput-object p1, v0, Luf0;->f:Lsf0;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 115
    .line 116
    monitor-exit p0

    .line 117
    return-object p1

    .line 118
    :cond_7
    :try_start_5
    iget-object p1, p0, Lxf0;->l0:Lbw2;

    .line 119
    .line 120
    iget-object p2, p0, Lxf0;->m0:Lwf0;

    .line 121
    .line 122
    invoke-static {p1, p2}, Lbw2;->d(Lbw2;Llv2;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 123
    .line 124
    .line 125
    monitor-exit p0

    .line 126
    return-object v2

    .line 127
    :goto_1
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 128
    throw p1

    .line 129
    :catchall_0
    move-exception p1

    .line 130
    goto :goto_1
.end method

.method public final declared-synchronized j(Ljava/lang/String;)Lvf0;
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-virtual {p0}, Lxf0;->o()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lxf0;->d()V

    .line 9
    .line 10
    .line 11
    invoke-static {p1}, Lxf0;->F(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Luf0;

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    if-eqz v0, :cond_2

    .line 24
    .line 25
    invoke-virtual {v0}, Luf0;->a()Lvf0;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    iget v1, p0, Lxf0;->d0:I

    .line 32
    .line 33
    add-int/lit8 v1, v1, 0x1

    .line 34
    .line 35
    iput v1, p0, Lxf0;->d0:I

    .line 36
    .line 37
    iget-object v1, p0, Lxf0;->b0:Leb2;

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    sget-object v2, Lxf0;->s0:Ljava/lang/String;

    .line 43
    .line 44
    invoke-virtual {v1, v2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 45
    .line 46
    .line 47
    const/16 v2, 0x20

    .line 48
    .line 49
    invoke-virtual {v1, v2}, Leb2;->writeByte(I)Lsl;

    .line 50
    .line 51
    .line 52
    invoke-interface {v1, p1}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 53
    .line 54
    .line 55
    const/16 p1, 0xa

    .line 56
    .line 57
    invoke-interface {v1, p1}, Lsl;->writeByte(I)Lsl;

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0}, Lxf0;->p()Z

    .line 61
    .line 62
    .line 63
    move-result p1

    .line 64
    if-eqz p1, :cond_0

    .line 65
    .line 66
    iget-object p1, p0, Lxf0;->l0:Lbw2;

    .line 67
    .line 68
    iget-object v1, p0, Lxf0;->m0:Lwf0;

    .line 69
    .line 70
    invoke-static {p1, v1}, Lbw2;->d(Lbw2;Llv2;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 71
    .line 72
    .line 73
    :cond_0
    monitor-exit p0

    .line 74
    return-object v0

    .line 75
    :cond_1
    monitor-exit p0

    .line 76
    return-object v1

    .line 77
    :cond_2
    monitor-exit p0

    .line 78
    return-object v1

    .line 79
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 80
    throw p1

    .line 81
    :catchall_0
    move-exception p1

    .line 82
    goto :goto_0
.end method

.method public final declared-synchronized o()V
    .locals 6

    .line 1
    const-string v0, "DiskLruCache "

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    :try_start_0
    sget-object v1, Lh43;->a:[B

    .line 5
    .line 6
    iget-boolean v1, p0, Lxf0;->g0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    monitor-exit p0

    .line 11
    return-void

    .line 12
    :cond_0
    :try_start_1
    sget-object v1, Lhw1;->a0:Lhw1;

    .line 13
    .line 14
    iget-object v2, p0, Lxf0;->Z:Ljava/io/File;

    .line 15
    .line 16
    invoke-virtual {v1, v2}, Lhw1;->d(Ljava/io/File;)Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_2

    .line 21
    .line 22
    iget-object v2, p0, Lxf0;->X:Ljava/io/File;

    .line 23
    .line 24
    invoke-virtual {v1, v2}, Lhw1;->d(Ljava/io/File;)Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    iget-object v3, p0, Lxf0;->Z:Ljava/io/File;

    .line 29
    .line 30
    if-eqz v2, :cond_1

    .line 31
    .line 32
    invoke-virtual {v1, v3}, Lhw1;->a(Ljava/io/File;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    iget-object v2, p0, Lxf0;->X:Ljava/io/File;

    .line 37
    .line 38
    invoke-virtual {v1, v3, v2}, Lhw1;->i(Ljava/io/File;Ljava/io/File;)V

    .line 39
    .line 40
    .line 41
    :cond_2
    :goto_0
    iget-object v2, p0, Lxf0;->Z:Ljava/io/File;

    .line 42
    .line 43
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 47
    .line 48
    .line 49
    :try_start_2
    invoke-static {v2}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 50
    .line 51
    .line 52
    move-result-object v3
    :try_end_2
    .catch Ljava/io/FileNotFoundException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 53
    goto :goto_1

    .line 54
    :catch_0
    :try_start_3
    invoke-virtual {v2}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 55
    .line 56
    .line 57
    move-result-object v3

    .line 58
    invoke-virtual {v3}, Ljava/io/File;->mkdirs()Z

    .line 59
    .line 60
    .line 61
    invoke-static {v2}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 62
    .line 63
    .line 64
    move-result-object v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 65
    :goto_1
    const/4 v4, 0x0

    .line 66
    const/4 v5, 0x1

    .line 67
    :try_start_4
    invoke-virtual {v1, v2}, Lhw1;->a(Ljava/io/File;)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 68
    .line 69
    .line 70
    :try_start_5
    invoke-virtual {v3}, Lsb;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 71
    .line 72
    .line 73
    move v1, v5

    .line 74
    goto :goto_2

    .line 75
    :catchall_0
    move-exception v0

    .line 76
    :try_start_6
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 77
    :catchall_1
    move-exception v1

    .line 78
    :try_start_7
    invoke-static {v3, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 79
    .line 80
    .line 81
    throw v1

    .line 82
    :catch_1
    invoke-virtual {v3}, Lsb;->close()V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v1, v2}, Lhw1;->a(Ljava/io/File;)V

    .line 86
    .line 87
    .line 88
    move v1, v4

    .line 89
    :goto_2
    iput-boolean v1, p0, Lxf0;->f0:Z

    .line 90
    .line 91
    iget-object v1, p0, Lxf0;->X:Ljava/io/File;

    .line 92
    .line 93
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    .line 97
    .line 98
    .line 99
    move-result v1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 100
    if-eqz v1, :cond_3

    .line 101
    .line 102
    :try_start_8
    invoke-virtual {p0}, Lxf0;->w()V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p0}, Lxf0;->v()V

    .line 106
    .line 107
    .line 108
    iput-boolean v5, p0, Lxf0;->g0:Z
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_2
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 109
    .line 110
    monitor-exit p0

    .line 111
    return-void

    .line 112
    :catch_2
    move-exception v1

    .line 113
    :try_start_9
    sget-object v2, Lx22;->a:Lx22;

    .line 114
    .line 115
    sget-object v2, Lx22;->a:Lx22;

    .line 116
    .line 117
    new-instance v3, Ljava/lang/StringBuilder;

    .line 118
    .line 119
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    iget-object v0, p0, Lxf0;->n0:Ljava/io/File;

    .line 123
    .line 124
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    const-string v0, " is corrupt: "

    .line 128
    .line 129
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    const-string v0, ", removing"

    .line 140
    .line 141
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 149
    .line 150
    .line 151
    const/4 v2, 0x5

    .line 152
    invoke-static {v0, v2, v1}, Lx22;->i(Ljava/lang/String;ILjava/lang/Throwable;)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 153
    .line 154
    .line 155
    :try_start_a
    invoke-virtual {p0}, Lxf0;->close()V

    .line 156
    .line 157
    .line 158
    sget-object v0, Lhw1;->a0:Lhw1;

    .line 159
    .line 160
    iget-object v1, p0, Lxf0;->n0:Ljava/io/File;

    .line 161
    .line 162
    invoke-virtual {v0, v1}, Lhw1;->b(Ljava/io/File;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 163
    .line 164
    .line 165
    :try_start_b
    iput-boolean v4, p0, Lxf0;->h0:Z

    .line 166
    .line 167
    goto :goto_3

    .line 168
    :catchall_2
    move-exception v0

    .line 169
    iput-boolean v4, p0, Lxf0;->h0:Z

    .line 170
    .line 171
    throw v0

    .line 172
    :cond_3
    :goto_3
    invoke-virtual {p0}, Lxf0;->z()V

    .line 173
    .line 174
    .line 175
    iput-boolean v5, p0, Lxf0;->g0:Z
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 176
    .line 177
    monitor-exit p0

    .line 178
    return-void

    .line 179
    :goto_4
    :try_start_c
    monitor-exit p0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 180
    throw v0

    .line 181
    :catchall_3
    move-exception v0

    .line 182
    goto :goto_4
.end method

.method public final p()Z
    .locals 2

    .line 1
    iget v0, p0, Lxf0;->d0:I

    .line 2
    .line 3
    const/16 v1, 0x7d0

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/util/AbstractMap;->size()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-lt v0, p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method public final s()Leb2;
    .locals 5

    .line 1
    iget-object v0, p0, Lxf0;->X:Ljava/io/File;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    :try_start_0
    sget-object v2, Lsy1;->a:Ljava/util/logging/Logger;

    .line 8
    .line 9
    new-instance v2, Ljava/io/FileOutputStream;

    .line 10
    .line 11
    invoke-direct {v2, v0, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V

    .line 12
    .line 13
    .line 14
    new-instance v3, Lsb;

    .line 15
    .line 16
    new-instance v4, Llx2;

    .line 17
    .line 18
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    invoke-direct {v3, v2, v4, v1}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    :try_end_0
    .catch Ljava/io/FileNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :catch_0
    invoke-virtual {v0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-virtual {v2}, Ljava/io/File;->mkdirs()Z

    .line 30
    .line 31
    .line 32
    sget-object v2, Lsy1;->a:Ljava/util/logging/Logger;

    .line 33
    .line 34
    new-instance v2, Ljava/io/FileOutputStream;

    .line 35
    .line 36
    invoke-direct {v2, v0, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V

    .line 37
    .line 38
    .line 39
    new-instance v3, Lsb;

    .line 40
    .line 41
    new-instance v0, Llx2;

    .line 42
    .line 43
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 44
    .line 45
    .line 46
    invoke-direct {v3, v2, v0, v1}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 47
    .line 48
    .line 49
    :goto_0
    new-instance v0, Lqq0;

    .line 50
    .line 51
    new-instance v1, Lrc0;

    .line 52
    .line 53
    const/4 v2, 0x2

    .line 54
    invoke-direct {v1, p0, v2}, Lrc0;-><init>(Ljava/lang/Object;B)V

    .line 55
    .line 56
    .line 57
    invoke-direct {v0, v3, v1}, Lqq0;-><init>(Lsb;Lkotlin/jvm/functions/Function1;)V

    .line 58
    .line 59
    .line 60
    new-instance p0, Leb2;

    .line 61
    .line 62
    invoke-direct {p0, v0}, Leb2;-><init>(Lcn2;)V

    .line 63
    .line 64
    .line 65
    return-object p0
.end method

.method public final v()V
    .locals 10

    .line 1
    sget-object v0, Lhw1;->a0:Lhw1;

    .line 2
    .line 3
    iget-object v1, p0, Lxf0;->Y:Ljava/io/File;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lhw1;->a(Ljava/io/File;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    :cond_0
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-eqz v2, :cond_3

    .line 23
    .line 24
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    check-cast v2, Luf0;

    .line 32
    .line 33
    iget-object v3, v2, Luf0;->f:Lsf0;

    .line 34
    .line 35
    const/4 v4, 0x2

    .line 36
    const/4 v5, 0x0

    .line 37
    if-nez v3, :cond_1

    .line 38
    .line 39
    :goto_1
    if-ge v5, v4, :cond_0

    .line 40
    .line 41
    iget-wide v6, p0, Lxf0;->a0:J

    .line 42
    .line 43
    iget-object v3, v2, Luf0;->a:[J

    .line 44
    .line 45
    aget-wide v8, v3, v5

    .line 46
    .line 47
    add-long/2addr v6, v8

    .line 48
    iput-wide v6, p0, Lxf0;->a0:J

    .line 49
    .line 50
    add-int/lit8 v5, v5, 0x1

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_1
    const/4 v3, 0x0

    .line 54
    iput-object v3, v2, Luf0;->f:Lsf0;

    .line 55
    .line 56
    :goto_2
    if-ge v5, v4, :cond_2

    .line 57
    .line 58
    iget-object v3, v2, Luf0;->b:Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    check-cast v3, Ljava/io/File;

    .line 65
    .line 66
    invoke-virtual {v0, v3}, Lhw1;->a(Ljava/io/File;)V

    .line 67
    .line 68
    .line 69
    iget-object v3, v2, Luf0;->c:Ljava/util/ArrayList;

    .line 70
    .line 71
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    check-cast v3, Ljava/io/File;

    .line 76
    .line 77
    invoke-virtual {v0, v3}, Lhw1;->a(Ljava/io/File;)V

    .line 78
    .line 79
    .line 80
    add-int/lit8 v5, v5, 0x1

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->remove()V

    .line 84
    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_3
    return-void
.end method

.method public final w()V
    .locals 11

    .line 1
    const-string v0, ", "

    .line 2
    .line 3
    const-string v1, "unexpected journal header: ["

    .line 4
    .line 5
    iget-object v2, p0, Lxf0;->X:Ljava/io/File;

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v3, Lsy1;->a:Ljava/util/logging/Logger;

    .line 11
    .line 12
    new-instance v3, Ltb;

    .line 13
    .line 14
    new-instance v4, Ljava/io/FileInputStream;

    .line 15
    .line 16
    invoke-direct {v4, v2}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 17
    .line 18
    .line 19
    sget-object v2, Llx2;->d:Lkx2;

    .line 20
    .line 21
    invoke-direct {v3, v4, v2}, Ltb;-><init>(Ljava/io/InputStream;Llx2;)V

    .line 22
    .line 23
    .line 24
    new-instance v2, Lfb2;

    .line 25
    .line 26
    invoke-direct {v2, v3}, Lfb2;-><init>(Lsn2;)V

    .line 27
    .line 28
    .line 29
    const-wide v3, 0x7fffffffffffffffL

    .line 30
    .line 31
    .line 32
    .line 33
    .line 34
    :try_start_0
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v9

    .line 54
    const-string v10, "libcore.io.DiskLruCache"

    .line 55
    .line 56
    invoke-virtual {v10, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v10

    .line 60
    if-eqz v10, :cond_1

    .line 61
    .line 62
    const-string v10, "1"

    .line 63
    .line 64
    invoke-virtual {v10, v6}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v10

    .line 68
    if-eqz v10, :cond_1

    .line 69
    .line 70
    const v10, 0x31191

    .line 71
    .line 72
    .line 73
    invoke-static {v10}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v10

    .line 77
    invoke-static {v10, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v7

    .line 81
    if-eqz v7, :cond_1

    .line 82
    .line 83
    const/4 v7, 0x2

    .line 84
    invoke-static {v7}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v7

    .line 88
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result v7

    .line 92
    if-eqz v7, :cond_1

    .line 93
    .line 94
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 95
    .line 96
    .line 97
    move-result v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 98
    if-gtz v7, :cond_1

    .line 99
    .line 100
    const/4 v0, 0x0

    .line 101
    :goto_0
    :try_start_1
    invoke-virtual {v2, v3, v4}, Lfb2;->w(J)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v1

    .line 105
    invoke-virtual {p0, v1}, Lxf0;->x(Ljava/lang/String;)V
    :try_end_1
    .catch Ljava/io/EOFException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 106
    .line 107
    .line 108
    add-int/lit8 v0, v0, 0x1

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :catch_0
    :try_start_2
    iget-object v1, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 112
    .line 113
    invoke-virtual {v1}, Ljava/util/AbstractMap;->size()I

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    sub-int/2addr v0, v1

    .line 118
    iput v0, p0, Lxf0;->d0:I

    .line 119
    .line 120
    invoke-virtual {v2}, Lfb2;->d()Z

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    if-nez v0, :cond_0

    .line 125
    .line 126
    invoke-virtual {p0}, Lxf0;->z()V

    .line 127
    .line 128
    .line 129
    goto :goto_1

    .line 130
    :cond_0
    invoke-virtual {p0}, Lxf0;->s()Leb2;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    iput-object v0, p0, Lxf0;->b0:Leb2;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 135
    .line 136
    :goto_1
    invoke-virtual {v2}, Lfb2;->close()V

    .line 137
    .line 138
    .line 139
    return-void

    .line 140
    :cond_1
    :try_start_3
    new-instance p0, Ljava/io/IOException;

    .line 141
    .line 142
    new-instance v3, Ljava/lang/StringBuilder;

    .line 143
    .line 144
    invoke-direct {v3, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v3, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {v3, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    const/16 v0, 0x5d

    .line 169
    .line 170
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    invoke-direct {p0, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 181
    :catchall_0
    move-exception p0

    .line 182
    :try_start_4
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 183
    :catchall_1
    move-exception v0

    .line 184
    invoke-static {v2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 185
    .line 186
    .line 187
    throw v0
.end method

.method public final x(Ljava/lang/String;)V
    .locals 11

    .line 1
    const/16 v0, 0x20

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x6

    .line 5
    invoke-static {p1, v0, v1, v2}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 6
    .line 7
    .line 8
    move-result v3

    .line 9
    const-string v4, "unexpected journal line: "

    .line 10
    .line 11
    const/4 v5, -0x1

    .line 12
    if-eq v3, v5, :cond_8

    .line 13
    .line 14
    add-int/lit8 v6, v3, 0x1

    .line 15
    .line 16
    const/4 v7, 0x4

    .line 17
    invoke-static {p1, v0, v6, v7}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 18
    .line 19
    .line 20
    move-result v7

    .line 21
    iget-object v8, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    if-ne v7, v5, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1, v6}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v6

    .line 29
    sget-object v9, Lxf0;->r0:Ljava/lang/String;

    .line 30
    .line 31
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 32
    .line 33
    .line 34
    move-result v10

    .line 35
    if-ne v3, v10, :cond_1

    .line 36
    .line 37
    invoke-static {p1, v9, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 38
    .line 39
    .line 40
    move-result v9

    .line 41
    if-eqz v9, :cond_1

    .line 42
    .line 43
    invoke-virtual {v8, v6}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_0
    invoke-virtual {p1, v6, v7}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v6

    .line 51
    :cond_1
    invoke-virtual {v8, v6}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v9

    .line 55
    check-cast v9, Luf0;

    .line 56
    .line 57
    if-nez v9, :cond_2

    .line 58
    .line 59
    new-instance v9, Luf0;

    .line 60
    .line 61
    invoke-direct {v9, p0, v6}, Luf0;-><init>(Lxf0;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-interface {v8, v6, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    :cond_2
    if-eq v7, v5, :cond_4

    .line 68
    .line 69
    sget-object v6, Lxf0;->p0:Ljava/lang/String;

    .line 70
    .line 71
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    if-ne v3, v8, :cond_4

    .line 76
    .line 77
    invoke-static {p1, v6, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    if-eqz v6, :cond_4

    .line 82
    .line 83
    const/4 p0, 0x1

    .line 84
    add-int/2addr v7, p0

    .line 85
    invoke-virtual {p1, v7}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    new-array v3, p0, [C

    .line 90
    .line 91
    aput-char v0, v3, v1

    .line 92
    .line 93
    invoke-static {p1, v3, v2}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    iput-boolean p0, v9, Luf0;->d:Z

    .line 98
    .line 99
    const/4 p0, 0x0

    .line 100
    iput-object p0, v9, Luf0;->f:Lsf0;

    .line 101
    .line 102
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 103
    .line 104
    .line 105
    move-result p0

    .line 106
    iget-object v0, v9, Luf0;->j:Lxf0;

    .line 107
    .line 108
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    const/4 v0, 0x2

    .line 112
    if-ne p0, v0, :cond_3

    .line 113
    .line 114
    :try_start_0
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 115
    .line 116
    .line 117
    move-result p0

    .line 118
    :goto_0
    if-ge v1, p0, :cond_6

    .line 119
    .line 120
    iget-object v0, v9, Luf0;->a:[J

    .line 121
    .line 122
    invoke-interface {p1, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v2

    .line 126
    check-cast v2, Ljava/lang/String;

    .line 127
    .line 128
    invoke-static {v2}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 129
    .line 130
    .line 131
    move-result-wide v2

    .line 132
    aput-wide v2, v0, v1
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 133
    .line 134
    add-int/lit8 v1, v1, 0x1

    .line 135
    .line 136
    goto :goto_0

    .line 137
    :catch_0
    invoke-static {p1, v4}, Lyt2;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 138
    .line 139
    .line 140
    return-void

    .line 141
    :cond_3
    invoke-static {p1, v4}, Lyt2;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    return-void

    .line 145
    :cond_4
    if-ne v7, v5, :cond_5

    .line 146
    .line 147
    sget-object v0, Lxf0;->q0:Ljava/lang/String;

    .line 148
    .line 149
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 150
    .line 151
    .line 152
    move-result v2

    .line 153
    if-ne v3, v2, :cond_5

    .line 154
    .line 155
    invoke-static {p1, v0, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 156
    .line 157
    .line 158
    move-result v0

    .line 159
    if-eqz v0, :cond_5

    .line 160
    .line 161
    new-instance p1, Lsf0;

    .line 162
    .line 163
    invoke-direct {p1, p0, v9}, Lsf0;-><init>(Lxf0;Luf0;)V

    .line 164
    .line 165
    .line 166
    iput-object p1, v9, Luf0;->f:Lsf0;

    .line 167
    .line 168
    return-void

    .line 169
    :cond_5
    if-ne v7, v5, :cond_7

    .line 170
    .line 171
    sget-object p0, Lxf0;->s0:Ljava/lang/String;

    .line 172
    .line 173
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 174
    .line 175
    .line 176
    move-result v0

    .line 177
    if-ne v3, v0, :cond_7

    .line 178
    .line 179
    invoke-static {p1, p0, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 180
    .line 181
    .line 182
    move-result p0

    .line 183
    if-eqz p0, :cond_7

    .line 184
    .line 185
    :cond_6
    return-void

    .line 186
    :cond_7
    invoke-virtual {v4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 191
    .line 192
    .line 193
    return-void

    .line 194
    :cond_8
    invoke-virtual {v4, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object p0

    .line 198
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 199
    .line 200
    .line 201
    return-void
.end method

.method public final declared-synchronized z()V
    .locals 9

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lxf0;->b0:Leb2;

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Leb2;->close()V

    .line 7
    .line 8
    .line 9
    :cond_0
    iget-object v0, p0, Lxf0;->Y:Ljava/io/File;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 12
    .line 13
    .line 14
    :try_start_1
    invoke-static {v0}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 15
    .line 16
    .line 17
    move-result-object v0
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 18
    goto :goto_0

    .line 19
    :catch_0
    :try_start_2
    invoke-virtual {v0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-virtual {v1}, Ljava/io/File;->mkdirs()Z

    .line 24
    .line 25
    .line 26
    invoke-static {v0}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    :goto_0
    new-instance v1, Leb2;

    .line 31
    .line 32
    invoke-direct {v1, v0}, Leb2;-><init>(Lcn2;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 33
    .line 34
    .line 35
    :try_start_3
    const-string v0, "libcore.io.DiskLruCache"

    .line 36
    .line 37
    invoke-virtual {v1, v0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 38
    .line 39
    .line 40
    const/16 v0, 0xa

    .line 41
    .line 42
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 43
    .line 44
    .line 45
    const-string v2, "1"

    .line 46
    .line 47
    invoke-virtual {v1, v2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 51
    .line 52
    .line 53
    const-wide/32 v2, 0x31191

    .line 54
    .line 55
    .line 56
    invoke-virtual {v1, v2, v3}, Leb2;->e0(J)Lsl;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 60
    .line 61
    .line 62
    const-wide/16 v2, 0x2

    .line 63
    .line 64
    invoke-virtual {v1, v2, v3}, Leb2;->e0(J)Lsl;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 71
    .line 72
    .line 73
    iget-object v2, p0, Lxf0;->c0:Ljava/util/LinkedHashMap;

    .line 74
    .line 75
    invoke-virtual {v2}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 80
    .line 81
    .line 82
    move-result-object v2

    .line 83
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    const/4 v4, 0x0

    .line 88
    if-eqz v3, :cond_3

    .line 89
    .line 90
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v3

    .line 94
    check-cast v3, Luf0;

    .line 95
    .line 96
    iget-object v5, v3, Luf0;->f:Lsf0;

    .line 97
    .line 98
    const/16 v6, 0x20

    .line 99
    .line 100
    if-eqz v5, :cond_1

    .line 101
    .line 102
    sget-object v4, Lxf0;->q0:Ljava/lang/String;

    .line 103
    .line 104
    invoke-virtual {v1, v4}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v1, v6}, Leb2;->writeByte(I)Lsl;

    .line 108
    .line 109
    .line 110
    iget-object v3, v3, Luf0;->i:Ljava/lang/String;

    .line 111
    .line 112
    invoke-virtual {v1, v3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 113
    .line 114
    .line 115
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;

    .line 116
    .line 117
    .line 118
    goto :goto_1

    .line 119
    :cond_1
    sget-object v5, Lxf0;->p0:Ljava/lang/String;

    .line 120
    .line 121
    invoke-virtual {v1, v5}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 122
    .line 123
    .line 124
    invoke-virtual {v1, v6}, Leb2;->writeByte(I)Lsl;

    .line 125
    .line 126
    .line 127
    iget-object v5, v3, Luf0;->i:Ljava/lang/String;

    .line 128
    .line 129
    invoke-virtual {v1, v5}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 130
    .line 131
    .line 132
    iget-object v3, v3, Luf0;->a:[J

    .line 133
    .line 134
    array-length v5, v3

    .line 135
    :goto_2
    if-ge v4, v5, :cond_2

    .line 136
    .line 137
    aget-wide v7, v3, v4

    .line 138
    .line 139
    invoke-virtual {v1, v6}, Leb2;->writeByte(I)Lsl;

    .line 140
    .line 141
    .line 142
    invoke-virtual {v1, v7, v8}, Leb2;->e0(J)Lsl;

    .line 143
    .line 144
    .line 145
    add-int/lit8 v4, v4, 0x1

    .line 146
    .line 147
    goto :goto_2

    .line 148
    :cond_2
    invoke-virtual {v1, v0}, Leb2;->writeByte(I)Lsl;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 149
    .line 150
    .line 151
    goto :goto_1

    .line 152
    :cond_3
    :try_start_4
    invoke-virtual {v1}, Leb2;->close()V

    .line 153
    .line 154
    .line 155
    sget-object v0, Lhw1;->a0:Lhw1;

    .line 156
    .line 157
    iget-object v1, p0, Lxf0;->X:Ljava/io/File;

    .line 158
    .line 159
    invoke-virtual {v0, v1}, Lhw1;->d(Ljava/io/File;)Z

    .line 160
    .line 161
    .line 162
    move-result v1

    .line 163
    if-eqz v1, :cond_4

    .line 164
    .line 165
    iget-object v1, p0, Lxf0;->X:Ljava/io/File;

    .line 166
    .line 167
    iget-object v2, p0, Lxf0;->Z:Ljava/io/File;

    .line 168
    .line 169
    invoke-virtual {v0, v1, v2}, Lhw1;->i(Ljava/io/File;Ljava/io/File;)V

    .line 170
    .line 171
    .line 172
    :cond_4
    iget-object v1, p0, Lxf0;->Y:Ljava/io/File;

    .line 173
    .line 174
    iget-object v2, p0, Lxf0;->X:Ljava/io/File;

    .line 175
    .line 176
    invoke-virtual {v0, v1, v2}, Lhw1;->i(Ljava/io/File;Ljava/io/File;)V

    .line 177
    .line 178
    .line 179
    iget-object v1, p0, Lxf0;->Z:Ljava/io/File;

    .line 180
    .line 181
    invoke-virtual {v0, v1}, Lhw1;->a(Ljava/io/File;)V

    .line 182
    .line 183
    .line 184
    invoke-virtual {p0}, Lxf0;->s()Leb2;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    iput-object v0, p0, Lxf0;->b0:Leb2;

    .line 189
    .line 190
    iput-boolean v4, p0, Lxf0;->e0:Z

    .line 191
    .line 192
    iput-boolean v4, p0, Lxf0;->j0:Z
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 193
    .line 194
    monitor-exit p0

    .line 195
    return-void

    .line 196
    :catchall_0
    move-exception v0

    .line 197
    :try_start_5
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 198
    :catchall_1
    move-exception v2

    .line 199
    :try_start_6
    invoke-static {v1, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 200
    .line 201
    .line 202
    throw v2

    .line 203
    :goto_3
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 204
    throw v0

    .line 205
    :catchall_2
    move-exception v0

    .line 206
    goto :goto_3
.end method
