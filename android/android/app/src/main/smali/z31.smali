.class public final Lz31;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfo0;


# instance fields
.field public a:B

.field public final b:Li31;

.field public c:Lh31;

.field public final d:Loy1;

.field public final e:Lnb2;

.field public final f:Lfb2;

.field public final g:Leb2;


# direct methods
.method public constructor <init>(Loy1;Lnb2;Lfb2;Leb2;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lz31;->d:Loy1;

    .line 11
    .line 12
    iput-object p2, p0, Lz31;->e:Lnb2;

    .line 13
    .line 14
    iput-object p3, p0, Lz31;->f:Lfb2;

    .line 15
    .line 16
    iput-object p4, p0, Lz31;->g:Leb2;

    .line 17
    .line 18
    new-instance p1, Li31;

    .line 19
    .line 20
    invoke-direct {p1, p3}, Li31;-><init>(Lfb2;)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lz31;->b:Li31;

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final a(Lqe2;)Lsn2;
    .locals 9

    .line 1
    invoke-static {p1}, Lv41;->a(Lqe2;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-wide/16 v0, 0x0

    .line 8
    .line 9
    invoke-virtual {p0, v0, v1}, Lz31;->i(J)Lx31;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    const-string v0, "Transfer-Encoding"

    .line 15
    .line 16
    iget-object v1, p1, Lqe2;->c0:Lh31;

    .line 17
    .line 18
    invoke-virtual {v1, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const/4 v1, 0x0

    .line 23
    if-nez v0, :cond_1

    .line 24
    .line 25
    move-object v0, v1

    .line 26
    :cond_1
    const-string v2, "chunked"

    .line 27
    .line 28
    invoke-virtual {v2, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    const-string v2, "state: "

    .line 33
    .line 34
    const/4 v3, 0x5

    .line 35
    const/4 v4, 0x4

    .line 36
    if-eqz v0, :cond_3

    .line 37
    .line 38
    iget-object p1, p1, Lqe2;->X:Lgd2;

    .line 39
    .line 40
    iget-object p1, p1, Lgd2;->b:Ly41;

    .line 41
    .line 42
    iget-byte v0, p0, Lz31;->a:B

    .line 43
    .line 44
    if-ne v0, v4, :cond_2

    .line 45
    .line 46
    iput-byte v3, p0, Lz31;->a:B

    .line 47
    .line 48
    new-instance v0, Lw31;

    .line 49
    .line 50
    invoke-direct {v0, p0, p1}, Lw31;-><init>(Lz31;Ly41;)V

    .line 51
    .line 52
    .line 53
    return-object v0

    .line 54
    :cond_2
    iget-byte p0, p0, Lz31;->a:B

    .line 55
    .line 56
    invoke-static {p0, v2}, Lp42;->b(ILjava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-object v1

    .line 60
    :cond_3
    invoke-static {p1}, Lh43;->j(Lqe2;)J

    .line 61
    .line 62
    .line 63
    move-result-wide v5

    .line 64
    const-wide/16 v7, -0x1

    .line 65
    .line 66
    cmp-long p1, v5, v7

    .line 67
    .line 68
    if-eqz p1, :cond_4

    .line 69
    .line 70
    invoke-virtual {p0, v5, v6}, Lz31;->i(J)Lx31;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    return-object p0

    .line 75
    :cond_4
    iget-byte p1, p0, Lz31;->a:B

    .line 76
    .line 77
    if-ne p1, v4, :cond_5

    .line 78
    .line 79
    iput-byte v3, p0, Lz31;->a:B

    .line 80
    .line 81
    iget-object p1, p0, Lz31;->e:Lnb2;

    .line 82
    .line 83
    invoke-virtual {p1}, Lnb2;->k()V

    .line 84
    .line 85
    .line 86
    new-instance p1, Ly31;

    .line 87
    .line 88
    invoke-direct {p1, p0}, Lu31;-><init>(Lz31;)V

    .line 89
    .line 90
    .line 91
    return-object p1

    .line 92
    :cond_5
    iget-byte p0, p0, Lz31;->a:B

    .line 93
    .line 94
    invoke-static {p0, v2}, Lp42;->b(ILjava/lang/String;)V

    .line 95
    .line 96
    .line 97
    return-object v1
.end method

.method public final b(Lgd2;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lz31;->e:Lnb2;

    .line 5
    .line 6
    iget-object v0, v0, Lnb2;->q:Lsg2;

    .line 7
    .line 8
    iget-object v0, v0, Lsg2;->b:Ljava/net/Proxy;

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    new-instance v1, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 20
    .line 21
    .line 22
    iget-object v2, p1, Lgd2;->c:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const/16 v2, 0x20

    .line 28
    .line 29
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    iget-object v2, p1, Lgd2;->b:Ly41;

    .line 33
    .line 34
    iget-boolean v3, v2, Ly41;->a:Z

    .line 35
    .line 36
    if-nez v3, :cond_0

    .line 37
    .line 38
    sget-object v3, Ljava/net/Proxy$Type;->HTTP:Ljava/net/Proxy$Type;

    .line 39
    .line 40
    if-ne v0, v3, :cond_0

    .line 41
    .line 42
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_0
    invoke-virtual {v2}, Ly41;->b()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-virtual {v2}, Ly41;->d()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    if-eqz v2, :cond_1

    .line 55
    .line 56
    new-instance v3, Ljava/lang/StringBuilder;

    .line 57
    .line 58
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    const/16 v0, 0x3f

    .line 62
    .line 63
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    :cond_1
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    :goto_0
    const-string v0, " HTTP/1.1"

    .line 77
    .line 78
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    iget-object p1, p1, Lgd2;->d:Lh31;

    .line 86
    .line 87
    invoke-virtual {p0, p1, v0}, Lz31;->j(Lh31;Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    return-void
.end method

.method public final c()V
    .locals 0

    .line 1
    iget-object p0, p0, Lz31;->g:Leb2;

    .line 2
    .line 3
    invoke-virtual {p0}, Leb2;->flush()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final cancel()V
    .locals 0

    .line 1
    iget-object p0, p0, Lz31;->e:Lnb2;

    .line 2
    .line 3
    iget-object p0, p0, Lnb2;->b:Ljava/net/Socket;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-static {p0}, Lh43;->d(Ljava/net/Socket;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final d(Lqe2;)J
    .locals 1

    .line 1
    invoke-static {p1}, Lv41;->a(Lqe2;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-wide/16 p0, 0x0

    .line 8
    .line 9
    return-wide p0

    .line 10
    :cond_0
    iget-object p0, p1, Lqe2;->c0:Lh31;

    .line 11
    .line 12
    const-string v0, "Transfer-Encoding"

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    if-nez p0, :cond_1

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    :cond_1
    const-string v0, "chunked"

    .line 22
    .line 23
    invoke-virtual {v0, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-eqz p0, :cond_2

    .line 28
    .line 29
    const-wide/16 p0, -0x1

    .line 30
    .line 31
    return-wide p0

    .line 32
    :cond_2
    invoke-static {p1}, Lh43;->j(Lqe2;)J

    .line 33
    .line 34
    .line 35
    move-result-wide p0

    .line 36
    return-wide p0
.end method

.method public final e(Lgd2;J)Lcn2;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lgd2;->e:Lld2;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Lld2;->isDuplex()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    new-instance p0, Ljava/net/ProtocolException;

    .line 15
    .line 16
    const-string p1, "Duplex connections are not supported for HTTP/1"

    .line 17
    .line 18
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    throw p0

    .line 22
    :cond_0
    const-string v0, "Transfer-Encoding"

    .line 23
    .line 24
    iget-object p1, p1, Lgd2;->d:Lh31;

    .line 25
    .line 26
    invoke-virtual {p1, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    const-string v0, "chunked"

    .line 31
    .line 32
    invoke-virtual {v0, p1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    const/4 v0, 0x0

    .line 37
    const-string v1, "state: "

    .line 38
    .line 39
    const/4 v2, 0x2

    .line 40
    const/4 v3, 0x1

    .line 41
    if-eqz p1, :cond_2

    .line 42
    .line 43
    iget-byte p1, p0, Lz31;->a:B

    .line 44
    .line 45
    if-ne p1, v3, :cond_1

    .line 46
    .line 47
    iput-byte v2, p0, Lz31;->a:B

    .line 48
    .line 49
    new-instance p1, Lv31;

    .line 50
    .line 51
    invoke-direct {p1, p0}, Lv31;-><init>(Lz31;)V

    .line 52
    .line 53
    .line 54
    return-object p1

    .line 55
    :cond_1
    iget-byte p0, p0, Lz31;->a:B

    .line 56
    .line 57
    invoke-static {p0, v1}, Lp42;->b(ILjava/lang/String;)V

    .line 58
    .line 59
    .line 60
    return-object v0

    .line 61
    :cond_2
    const-wide/16 v4, -0x1

    .line 62
    .line 63
    cmp-long p1, p2, v4

    .line 64
    .line 65
    if-eqz p1, :cond_4

    .line 66
    .line 67
    iget-byte p1, p0, Lz31;->a:B

    .line 68
    .line 69
    if-ne p1, v3, :cond_3

    .line 70
    .line 71
    iput-byte v2, p0, Lz31;->a:B

    .line 72
    .line 73
    new-instance p1, Lod0;

    .line 74
    .line 75
    invoke-direct {p1, p0}, Lod0;-><init>(Lz31;)V

    .line 76
    .line 77
    .line 78
    return-object p1

    .line 79
    :cond_3
    iget-byte p0, p0, Lz31;->a:B

    .line 80
    .line 81
    invoke-static {p0, v1}, Lp42;->b(ILjava/lang/String;)V

    .line 82
    .line 83
    .line 84
    return-object v0

    .line 85
    :cond_4
    const-string p0, "Cannot stream a request body without chunked encoding or a known content length!"

    .line 86
    .line 87
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    return-object v0
.end method

.method public final f(Z)Lpe2;
    .locals 12

    .line 1
    iget-object v0, p0, Lz31;->b:Li31;

    .line 2
    .line 3
    iget-object v1, v0, Li31;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lfb2;

    .line 6
    .line 7
    iget-byte v2, p0, Lz31;->a:B

    .line 8
    .line 9
    const/4 v3, 0x1

    .line 10
    const/4 v4, 0x0

    .line 11
    const/4 v5, 0x3

    .line 12
    if-eq v2, v3, :cond_0

    .line 13
    .line 14
    if-eq v2, v5, :cond_0

    .line 15
    .line 16
    const-string p1, "state: "

    .line 17
    .line 18
    iget-byte p0, p0, Lz31;->a:B

    .line 19
    .line 20
    invoke-static {p0, p1}, Lp42;->b(ILjava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-object v4

    .line 24
    :cond_0
    :try_start_0
    iget-wide v2, v0, Li31;->W:J

    .line 25
    .line 26
    invoke-virtual {v1, v2, v3}, Lfb2;->w(J)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    iget-wide v6, v0, Li31;->W:J

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    int-to-long v8, v3

    .line 37
    sub-long/2addr v6, v8

    .line 38
    iput-wide v6, v0, Li31;->W:J

    .line 39
    .line 40
    invoke-static {v2}, Lrx3;->b(Ljava/lang/String;)Lcc;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    iget v3, v2, Lcc;->X:I

    .line 45
    .line 46
    new-instance v6, Lpe2;

    .line 47
    .line 48
    invoke-direct {v6}, Lpe2;-><init>()V

    .line 49
    .line 50
    .line 51
    iget-object v7, v2, Lcc;->Z:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v7, Lc72;

    .line 54
    .line 55
    iput-object v7, v6, Lpe2;->b:Lc72;

    .line 56
    .line 57
    iput v3, v6, Lpe2;->c:I

    .line 58
    .line 59
    iget-object v2, v2, Lcc;->Y:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v2, Ljava/lang/String;

    .line 62
    .line 63
    iput-object v2, v6, Lpe2;->d:Ljava/lang/String;

    .line 64
    .line 65
    new-instance v2, Lg31;

    .line 66
    .line 67
    const/4 v7, 0x0

    .line 68
    invoke-direct {v2, v7}, Lg31;-><init>(B)V

    .line 69
    .line 70
    .line 71
    :goto_0
    iget-wide v7, v0, Li31;->W:J

    .line 72
    .line 73
    invoke-virtual {v1, v7, v8}, Lfb2;->w(J)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v7

    .line 77
    iget-wide v8, v0, Li31;->W:J

    .line 78
    .line 79
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 80
    .line 81
    .line 82
    move-result v10

    .line 83
    int-to-long v10, v10

    .line 84
    sub-long/2addr v8, v10

    .line 85
    iput-wide v8, v0, Li31;->W:J

    .line 86
    .line 87
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 88
    .line 89
    .line 90
    move-result v8

    .line 91
    if-nez v8, :cond_3

    .line 92
    .line 93
    invoke-virtual {v2}, Lg31;->e()Lh31;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    invoke-virtual {v0}, Lh31;->e()Lg31;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    iput-object v0, v6, Lpe2;->f:Lg31;

    .line 102
    .line 103
    const/16 v0, 0x64

    .line 104
    .line 105
    if-eqz p1, :cond_1

    .line 106
    .line 107
    if-ne v3, v0, :cond_1

    .line 108
    .line 109
    return-object v4

    .line 110
    :cond_1
    if-ne v3, v0, :cond_2

    .line 111
    .line 112
    iput-byte v5, p0, Lz31;->a:B

    .line 113
    .line 114
    return-object v6

    .line 115
    :cond_2
    const/4 p1, 0x4

    .line 116
    iput-byte p1, p0, Lz31;->a:B

    .line 117
    .line 118
    return-object v6

    .line 119
    :cond_3
    invoke-virtual {v2, v7}, Lg31;->c(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/io/EOFException; {:try_start_0 .. :try_end_0} :catch_0

    .line 120
    .line 121
    .line 122
    goto :goto_0

    .line 123
    :catch_0
    move-exception p1

    .line 124
    iget-object p0, p0, Lz31;->e:Lnb2;

    .line 125
    .line 126
    iget-object p0, p0, Lnb2;->q:Lsg2;

    .line 127
    .line 128
    iget-object p0, p0, Lsg2;->a:Ly3;

    .line 129
    .line 130
    iget-object p0, p0, Ly3;->a:Ly41;

    .line 131
    .line 132
    invoke-virtual {p0}, Ly41;->f()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    new-instance v0, Ljava/io/IOException;

    .line 137
    .line 138
    const-string v1, "unexpected end of stream on "

    .line 139
    .line 140
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    invoke-direct {v0, p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 145
    .line 146
    .line 147
    throw v0
.end method

.method public final g()Lnb2;
    .locals 0

    .line 1
    iget-object p0, p0, Lz31;->e:Lnb2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final h()V
    .locals 0

    .line 1
    iget-object p0, p0, Lz31;->g:Leb2;

    .line 2
    .line 3
    invoke-virtual {p0}, Leb2;->flush()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final i(J)Lx31;
    .locals 2

    .line 1
    iget-byte v0, p0, Lz31;->a:B

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    if-ne v0, v1, :cond_0

    .line 5
    .line 6
    const/4 v0, 0x5

    .line 7
    iput-byte v0, p0, Lz31;->a:B

    .line 8
    .line 9
    new-instance v0, Lx31;

    .line 10
    .line 11
    invoke-direct {v0, p0, p1, p2}, Lx31;-><init>(Lz31;J)V

    .line 12
    .line 13
    .line 14
    return-object v0

    .line 15
    :cond_0
    const-string p1, "state: "

    .line 16
    .line 17
    iget-byte p0, p0, Lz31;->a:B

    .line 18
    .line 19
    invoke-static {p0, p1}, Lp42;->b(ILjava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    return-object p0
.end method

.method public final j(Lh31;Ljava/lang/String;)V
    .locals 4

    .line 1
    iget-byte v0, p0, Lz31;->a:B

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lz31;->g:Leb2;

    .line 6
    .line 7
    invoke-virtual {v0, p2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 8
    .line 9
    .line 10
    const-string p2, "\r\n"

    .line 11
    .line 12
    invoke-virtual {v0, p2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Lh31;->size()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    const/4 v2, 0x0

    .line 20
    :goto_0
    if-ge v2, v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {p1, v2}, Lh31;->c(I)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-virtual {v0, v3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 27
    .line 28
    .line 29
    const-string v3, ": "

    .line 30
    .line 31
    invoke-virtual {v0, v3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1, v2}, Lh31;->f(I)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-interface {v0, v3}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 39
    .line 40
    .line 41
    invoke-interface {v0, p2}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 42
    .line 43
    .line 44
    add-int/lit8 v2, v2, 0x1

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    invoke-virtual {v0, p2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 48
    .line 49
    .line 50
    const/4 p1, 0x1

    .line 51
    iput-byte p1, p0, Lz31;->a:B

    .line 52
    .line 53
    return-void

    .line 54
    :cond_1
    const-string p1, "state: "

    .line 55
    .line 56
    iget-byte p0, p0, Lz31;->a:B

    .line 57
    .line 58
    invoke-static {p0, p1}, Lp42;->b(ILjava/lang/String;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method
