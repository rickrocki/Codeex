.class public final Lqq1;
.super Ljava/io/OutputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lnq1;

.field public X:Lkb0;

.field public Y:I


# direct methods
.method public constructor <init>(Lnq1;I)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/io/OutputStream;-><init>()V

    .line 2
    .line 3
    .line 4
    if-lez p2, :cond_0

    .line 5
    .line 6
    iput-object p1, p0, Lqq1;->W:Lnq1;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput v0, p0, Lqq1;->Y:I

    .line 10
    .line 11
    invoke-virtual {p1, p2}, Lrh;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p2

    .line 15
    sget-object v0, Lx10;->b0:Liw1;

    .line 16
    .line 17
    invoke-static {p2, p1, v0}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    iput-object p1, p0, Lqq1;->X:Lkb0;

    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    const-string p0, "Check failed."

    .line 25
    .line 26
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    throw p0
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lqq1;->X:Lkb0;

    .line 2
    .line 3
    invoke-static {v0}, Lx10;->j(Lx10;)V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iput-object v0, p0, Lqq1;->X:Lkb0;

    .line 8
    .line 9
    const/4 v0, -0x1

    .line 10
    iput v0, p0, Lqq1;->Y:I

    .line 11
    .line 12
    invoke-virtual {p0}, Lqq1;->d()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final d()V
    .locals 0

    .line 1
    :try_start_0
    invoke-super {p0}, Ljava/io/OutputStream;->close()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catch_0
    move-exception p0

    .line 6
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 7
    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    throw p0
.end method

.method public final e()Lpq1;
    .locals 2

    .line 1
    iget-object v0, p0, Lqq1;->X:Lkb0;

    .line 2
    .line 3
    invoke-static {v0}, Lx10;->s(Lx10;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    new-instance v0, Lpq1;

    .line 10
    .line 11
    iget-object v1, p0, Lqq1;->X:Lkb0;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    iget p0, p0, Lqq1;->Y:I

    .line 16
    .line 17
    invoke-direct {v0, v1, p0}, Lpq1;-><init>(Lkb0;I)V

    .line 18
    .line 19
    .line 20
    return-object v0

    .line 21
    :cond_0
    const-string p0, "Required value was null."

    .line 22
    .line 23
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0

    .line 28
    :cond_1
    new-instance p0, Lqh;

    .line 29
    .line 30
    const-string v0, "OutputStream no longer valid"

    .line 31
    .line 32
    invoke-direct {p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    throw p0
.end method

.method public final write(I)V
    .locals 2

    int-to-byte p1, p1

    const/4 v0, 0x1

    .line 160
    new-array v0, v0, [B

    const/4 v1, 0x0

    aput-byte p1, v0, v1

    .line 161
    invoke-virtual {p0, v0}, Ljava/io/OutputStream;->write([B)V

    return-void
.end method

.method public final write([BII)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-ltz p2, :cond_6

    .line 5
    .line 6
    if-ltz p3, :cond_6

    .line 7
    .line 8
    add-int v0, p2, p3

    .line 9
    .line 10
    array-length v1, p1

    .line 11
    if-gt v0, v1, :cond_6

    .line 12
    .line 13
    iget-object v0, p0, Lqq1;->X:Lkb0;

    .line 14
    .line 15
    invoke-static {v0}, Lx10;->s(Lx10;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const-string v1, "OutputStream no longer valid"

    .line 20
    .line 21
    if-eqz v0, :cond_5

    .line 22
    .line 23
    iget v0, p0, Lqq1;->Y:I

    .line 24
    .line 25
    add-int/2addr v0, p3

    .line 26
    iget-object v2, p0, Lqq1;->X:Lkb0;

    .line 27
    .line 28
    invoke-static {v2}, Lx10;->s(Lx10;)Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-eqz v2, :cond_4

    .line 33
    .line 34
    iget-object v1, p0, Lqq1;->X:Lkb0;

    .line 35
    .line 36
    const-string v2, "Required value was null."

    .line 37
    .line 38
    if-eqz v1, :cond_3

    .line 39
    .line 40
    invoke-virtual {v1}, Lx10;->o()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    check-cast v1, Lmq1;

    .line 45
    .line 46
    invoke-interface {v1}, Lmq1;->p()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-le v0, v1, :cond_0

    .line 51
    .line 52
    iget-object v1, p0, Lqq1;->W:Lnq1;

    .line 53
    .line 54
    invoke-virtual {v1, v0}, Lrh;->get(I)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    check-cast v0, Lmq1;

    .line 59
    .line 60
    iget-object v3, p0, Lqq1;->X:Lkb0;

    .line 61
    .line 62
    if-eqz v3, :cond_2

    .line 63
    .line 64
    invoke-virtual {v3}, Lx10;->o()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    check-cast v3, Lmq1;

    .line 69
    .line 70
    iget v4, p0, Lqq1;->Y:I

    .line 71
    .line 72
    invoke-interface {v3, v0, v4}, Lmq1;->e(Lmq1;I)V

    .line 73
    .line 74
    .line 75
    iget-object v3, p0, Lqq1;->X:Lkb0;

    .line 76
    .line 77
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v3}, Lx10;->close()V

    .line 81
    .line 82
    .line 83
    sget-object v3, Lx10;->b0:Liw1;

    .line 84
    .line 85
    invoke-static {v0, v1, v3}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    iput-object v0, p0, Lqq1;->X:Lkb0;

    .line 90
    .line 91
    :cond_0
    iget-object v0, p0, Lqq1;->X:Lkb0;

    .line 92
    .line 93
    if-eqz v0, :cond_1

    .line 94
    .line 95
    invoke-virtual {v0}, Lx10;->o()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    check-cast v0, Lmq1;

    .line 100
    .line 101
    iget v1, p0, Lqq1;->Y:I

    .line 102
    .line 103
    invoke-interface {v0, v1, p1, p2, p3}, Lmq1;->h(I[BII)I

    .line 104
    .line 105
    .line 106
    iget p1, p0, Lqq1;->Y:I

    .line 107
    .line 108
    add-int/2addr p1, p3

    .line 109
    iput p1, p0, Lqq1;->Y:I

    .line 110
    .line 111
    return-void

    .line 112
    :cond_1
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :cond_2
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    return-void

    .line 120
    :cond_3
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    return-void

    .line 124
    :cond_4
    new-instance p0, Lqh;

    .line 125
    .line 126
    invoke-direct {p0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    throw p0

    .line 130
    :cond_5
    new-instance p0, Lqh;

    .line 131
    .line 132
    invoke-direct {p0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    throw p0

    .line 136
    :cond_6
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 137
    .line 138
    array-length p1, p1

    .line 139
    const-string v0, "; regionStart="

    .line 140
    .line 141
    const-string v1, "; regionLength="

    .line 142
    .line 143
    const-string v2, "length="

    .line 144
    .line 145
    invoke-static {v2, v0, p1, p2, v1}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 146
    .line 147
    .line 148
    move-result-object p1

    .line 149
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p1

    .line 156
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    throw p0
.end method
