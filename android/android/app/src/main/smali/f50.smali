.class public final Lf50;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltf1;


# static fields
.field public static final a:Lf50;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lf50;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lf50;->a:Lf50;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final intercept(Lsf1;)Lqe2;
    .locals 9

    .line 1
    check-cast p1, Lob2;

    .line 2
    .line 3
    iget-object p0, p1, Lob2;->b:Ljb2;

    .line 4
    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    iget-boolean v0, p0, Ljb2;->h0:Z

    .line 7
    .line 8
    if-eqz v0, :cond_3

    .line 9
    .line 10
    iget-boolean v0, p0, Ljb2;->g0:Z

    .line 11
    .line 12
    if-nez v0, :cond_2

    .line 13
    .line 14
    iget-boolean v0, p0, Ljb2;->f0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 15
    .line 16
    if-nez v0, :cond_1

    .line 17
    .line 18
    monitor-exit p0

    .line 19
    iget-object v1, p0, Ljb2;->b0:Lgo0;

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Ljb2;->l0:Loy1;

    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    :try_start_1
    iget v2, p1, Lob2;->g:I

    .line 30
    .line 31
    iget v3, p1, Lob2;->h:I

    .line 32
    .line 33
    iget v4, p1, Lob2;->i:I

    .line 34
    .line 35
    iget v5, v0, Loy1;->x0:I

    .line 36
    .line 37
    iget-boolean v6, v0, Loy1;->b0:Z

    .line 38
    .line 39
    iget-object v7, p1, Lob2;->f:Lgd2;

    .line 40
    .line 41
    iget-object v7, v7, Lgd2;->c:Ljava/lang/String;

    .line 42
    .line 43
    const-string v8, "GET"

    .line 44
    .line 45
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v7

    .line 49
    const/4 v8, 0x1

    .line 50
    xor-int/2addr v7, v8

    .line 51
    invoke-virtual/range {v1 .. v7}, Lgo0;->a(IIIIZZ)Lnb2;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    invoke-virtual {v2, v0, p1}, Lnb2;->j(Loy1;Lob2;)Lfo0;

    .line 56
    .line 57
    .line 58
    move-result-object v0
    :try_end_1
    .catch Ltg2; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 59
    new-instance v2, Lp4;

    .line 60
    .line 61
    iget-object v3, p0, Ljb2;->X:Lwn0;

    .line 62
    .line 63
    invoke-direct {v2, p0, v3, v1, v0}, Lp4;-><init>(Ljb2;Lwn0;Lgo0;Lfo0;)V

    .line 64
    .line 65
    .line 66
    iput-object v2, p0, Ljb2;->e0:Lp4;

    .line 67
    .line 68
    iput-object v2, p0, Ljb2;->j0:Lp4;

    .line 69
    .line 70
    monitor-enter p0

    .line 71
    :try_start_2
    iput-boolean v8, p0, Ljb2;->f0:Z

    .line 72
    .line 73
    iput-boolean v8, p0, Ljb2;->g0:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 74
    .line 75
    monitor-exit p0

    .line 76
    iget-boolean p0, p0, Ljb2;->i0:Z

    .line 77
    .line 78
    const/4 v0, 0x0

    .line 79
    if-nez p0, :cond_0

    .line 80
    .line 81
    const/4 p0, 0x0

    .line 82
    const/16 v1, 0x3d

    .line 83
    .line 84
    invoke-static {p1, p0, v2, v0, v1}, Lob2;->a(Lob2;ILp4;Lgd2;I)Lob2;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    iget-object p1, p1, Lob2;->f:Lgd2;

    .line 89
    .line 90
    invoke-virtual {p0, p1}, Lob2;->b(Lgd2;)Lqe2;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    return-object p0

    .line 95
    :cond_0
    const-string p0, "Canceled"

    .line 96
    .line 97
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    return-object v0

    .line 101
    :catchall_0
    move-exception v0

    .line 102
    move-object p1, v0

    .line 103
    monitor-exit p0

    .line 104
    throw p1

    .line 105
    :catch_0
    move-exception v0

    .line 106
    move-object p0, v0

    .line 107
    invoke-virtual {v1, p0}, Lgo0;->b(Ljava/io/IOException;)V

    .line 108
    .line 109
    .line 110
    new-instance p1, Ltg2;

    .line 111
    .line 112
    invoke-direct {p1, p0}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 113
    .line 114
    .line 115
    throw p1

    .line 116
    :catch_1
    move-exception v0

    .line 117
    move-object p0, v0

    .line 118
    iget-object p1, p0, Ltg2;->W:Ljava/io/IOException;

    .line 119
    .line 120
    invoke-virtual {v1, p1}, Lgo0;->b(Ljava/io/IOException;)V

    .line 121
    .line 122
    .line 123
    throw p0

    .line 124
    :cond_1
    :try_start_3
    const-string p1, "Check failed."

    .line 125
    .line 126
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 127
    .line 128
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    throw v0

    .line 132
    :cond_2
    const-string p1, "Check failed."

    .line 133
    .line 134
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 135
    .line 136
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    throw v0

    .line 140
    :cond_3
    const-string p1, "released"

    .line 141
    .line 142
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 143
    .line 144
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 148
    :catchall_1
    move-exception v0

    .line 149
    move-object p1, v0

    .line 150
    monitor-exit p0

    .line 151
    throw p1
.end method
