.class public abstract Lx10;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Cloneable;
.implements Ljava/io/Closeable;


# static fields
.field public static final a0:Lhw1;

.field public static final b0:Liw1;


# instance fields
.field public W:Z

.field public final X:Lol2;

.field public final Y:Lw10;

.field public final Z:Ljava/lang/Throwable;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0xa

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lx10;->a0:Lhw1;

    .line 9
    .line 10
    new-instance v0, Liw1;

    .line 11
    .line 12
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lx10;->b0:Liw1;

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>(Ljava/lang/Object;Lke2;Lw10;Ljava/lang/Throwable;Z)V
    .locals 1

    .line 45
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x0

    .line 46
    iput-boolean v0, p0, Lx10;->W:Z

    .line 47
    new-instance v0, Lol2;

    invoke-direct {v0, p1, p2, p5}, Lol2;-><init>(Ljava/lang/Object;Lke2;Z)V

    iput-object v0, p0, Lx10;->X:Lol2;

    .line 48
    iput-object p3, p0, Lx10;->Y:Lw10;

    .line 49
    iput-object p4, p0, Lx10;->Z:Ljava/lang/Throwable;

    return-void
.end method

.method public constructor <init>(Lol2;Lw10;Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lx10;->W:Z

    .line 6
    .line 7
    iput-object p1, p0, Lx10;->X:Lol2;

    .line 8
    .line 9
    monitor-enter p1

    .line 10
    :try_start_0
    monitor-enter p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 11
    :try_start_1
    iget v1, p1, Lol2;->b:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    if-lez v1, :cond_0

    .line 15
    .line 16
    move v0, v2

    .line 17
    :cond_0
    :try_start_2
    monitor-exit p1

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    add-int/2addr v1, v2

    .line 21
    iput v1, p1, Lol2;->b:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 22
    .line 23
    monitor-exit p1

    .line 24
    iput-object p2, p0, Lx10;->Y:Lw10;

    .line 25
    .line 26
    iput-object p3, p0, Lx10;->Z:Ljava/lang/Throwable;

    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    :try_start_3
    new-instance p0, Lqh;

    .line 30
    .line 31
    const-string p2, "Null shared reference"

    .line 32
    .line 33
    invoke-direct {p0, p2}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 37
    :goto_0
    :try_start_4
    monitor-exit p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 38
    :try_start_5
    throw p0

    .line 39
    :catchall_0
    move-exception p0

    .line 40
    goto :goto_0

    .line 41
    :goto_1
    monitor-exit p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 42
    throw p0

    .line 43
    :catchall_1
    move-exception p0

    .line 44
    goto :goto_1
.end method

.method public static h(Lx10;)Lx10;
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Lx10;->e()Lx10;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    return-object p0
.end method

.method public static j(Lx10;)V
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Lx10;->close()V

    .line 4
    .line 5
    .line 6
    :cond_0
    return-void
.end method

.method public static s(Lx10;)Z
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Lx10;->p()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public static v(Ljava/io/Closeable;)Lkb0;
    .locals 2

    .line 1
    sget-object v0, Lx10;->a0:Lhw1;

    .line 2
    .line 3
    sget-object v1, Lx10;->b0:Liw1;

    .line 4
    .line 5
    invoke-static {p0, v0, v1}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public static w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;
    .locals 6

    .line 1
    const/4 v4, 0x0

    .line 2
    if-nez p0, :cond_0

    .line 3
    .line 4
    return-object v4

    .line 5
    :cond_0
    invoke-interface {p2}, Lw10;->i()V

    .line 6
    .line 7
    .line 8
    new-instance v0, Lkb0;

    .line 9
    .line 10
    const/4 v5, 0x1

    .line 11
    move-object v1, p0

    .line 12
    move-object v2, p1

    .line 13
    move-object v3, p2

    .line 14
    invoke-direct/range {v0 .. v5}, Lx10;-><init>(Ljava/lang/Object;Lke2;Lw10;Ljava/lang/Throwable;Z)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method


# virtual methods
.method public final close()V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lx10;->W:Z

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v0, 0x1

    .line 9
    iput-boolean v0, p0, Lx10;->W:Z

    .line 10
    .line 11
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_4

    .line 12
    iget-object v1, p0, Lx10;->X:Lol2;

    .line 13
    .line 14
    monitor-enter v1

    .line 15
    :try_start_1
    monitor-enter v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 16
    :try_start_2
    iget p0, v1, Lol2;->b:I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    if-lez p0, :cond_1

    .line 20
    .line 21
    move v3, v0

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    move v3, v2

    .line 24
    :goto_0
    :try_start_3
    monitor-exit v1

    .line 25
    if-eqz v3, :cond_8

    .line 26
    .line 27
    if-lez p0, :cond_2

    .line 28
    .line 29
    move v2, v0

    .line 30
    :cond_2
    if-eqz v2, :cond_7

    .line 31
    .line 32
    iget p0, v1, Lol2;->b:I

    .line 33
    .line 34
    sub-int/2addr p0, v0

    .line 35
    iput p0, v1, Lol2;->b:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 36
    .line 37
    monitor-exit v1

    .line 38
    if-nez p0, :cond_6

    .line 39
    .line 40
    monitor-enter v1

    .line 41
    :try_start_4
    iget-object p0, v1, Lol2;->a:Ljava/lang/Object;

    .line 42
    .line 43
    const/4 v2, 0x0

    .line 44
    iput-object v2, v1, Lol2;->a:Ljava/lang/Object;

    .line 45
    .line 46
    monitor-exit v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 47
    if-eqz p0, :cond_6

    .line 48
    .line 49
    iget-object v1, v1, Lol2;->c:Lke2;

    .line 50
    .line 51
    if-eqz v1, :cond_3

    .line 52
    .line 53
    invoke-interface {v1, p0}, Lke2;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    :cond_3
    sget-object v1, Lol2;->d:Ljava/util/IdentityHashMap;

    .line 57
    .line 58
    monitor-enter v1

    .line 59
    :try_start_5
    invoke-virtual {v1, p0}, Ljava/util/IdentityHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    check-cast v2, Ljava/lang/Integer;

    .line 64
    .line 65
    if-nez v2, :cond_4

    .line 66
    .line 67
    const-string v0, "SharedReference"

    .line 68
    .line 69
    const-string v2, "No entry in sLiveObjects for value of type %s"

    .line 70
    .line 71
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-static {v0, v2, p0}, Lgq0;->A(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_4
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-ne v3, v0, :cond_5

    .line 88
    .line 89
    invoke-virtual {v1, p0}, Ljava/util/IdentityHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_5
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    sub-int/2addr v2, v0

    .line 98
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    invoke-virtual {v1, p0, v0}, Ljava/util/IdentityHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    :goto_1
    monitor-exit v1

    .line 106
    goto :goto_4

    .line 107
    :goto_2
    monitor-exit v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 108
    throw p0

    .line 109
    :catchall_0
    move-exception p0

    .line 110
    goto :goto_2

    .line 111
    :goto_3
    :try_start_6
    monitor-exit v1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 112
    throw p0

    .line 113
    :catchall_1
    move-exception p0

    .line 114
    goto :goto_3

    .line 115
    :cond_6
    :goto_4
    return-void

    .line 116
    :cond_7
    :try_start_7
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 117
    .line 118
    invoke-direct {p0}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 119
    .line 120
    .line 121
    throw p0

    .line 122
    :cond_8
    new-instance p0, Lqh;

    .line 123
    .line 124
    const-string v0, "Null shared reference"

    .line 125
    .line 126
    invoke-direct {p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 130
    :goto_5
    :try_start_8
    monitor-exit v1
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 131
    :try_start_9
    throw p0

    .line 132
    :catchall_2
    move-exception p0

    .line 133
    goto :goto_5

    .line 134
    :goto_6
    monitor-exit v1
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 135
    throw p0

    .line 136
    :catchall_3
    move-exception p0

    .line 137
    goto :goto_6

    .line 138
    :goto_7
    :try_start_a
    monitor-exit p0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 139
    throw v0

    .line 140
    :catchall_4
    move-exception v0

    .line 141
    goto :goto_7
.end method

.method public abstract d()Lx10;
.end method

.method public final declared-synchronized e()Lx10;
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p0}, Lx10;->p()Z

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lx10;->d()Lx10;

    .line 9
    .line 10
    .line 11
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    monitor-exit p0

    .line 13
    return-object v0

    .line 14
    :cond_0
    monitor-exit p0

    .line 15
    const/4 p0, 0x0

    .line 16
    return-object p0

    .line 17
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 18
    throw v0

    .line 19
    :catchall_0
    move-exception v0

    .line 20
    goto :goto_0
.end method

.method public final declared-synchronized o()Ljava/lang/Object;
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lx10;->W:Z

    .line 3
    .line 4
    xor-int/lit8 v0, v0, 0x1

    .line 5
    .line 6
    invoke-static {v0}, Llv3;->f(Z)V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lx10;->X:Lol2;

    .line 10
    .line 11
    invoke-virtual {v0}, Lol2;->a()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    .line 17
    .line 18
    monitor-exit p0

    .line 19
    return-object v0

    .line 20
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 21
    throw v0

    .line 22
    :catchall_0
    move-exception v0

    .line 23
    goto :goto_0
.end method

.method public final declared-synchronized p()Z
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lx10;->W:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    xor-int/lit8 v0, v0, 0x1

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return v0

    .line 8
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 9
    throw v0

    .line 10
    :catchall_0
    move-exception v0

    .line 11
    goto :goto_0
.end method
