.class public final Leo0;
.super Luv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:J

.field public X:Z

.field public Y:Z

.field public Z:Z

.field public final a0:J

.field public final synthetic b0:Lp4;


# direct methods
.method public constructor <init>(Lp4;Lsn2;J)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Leo0;->b0:Lp4;

    .line 5
    .line 6
    invoke-direct {p0, p2}, Luv0;-><init>(Lsn2;)V

    .line 7
    .line 8
    .line 9
    iput-wide p3, p0, Leo0;->a0:J

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Leo0;->X:Z

    .line 13
    .line 14
    const-wide/16 p1, 0x0

    .line 15
    .line 16
    cmp-long p1, p3, p1

    .line 17
    .line 18
    if-nez p1, :cond_0

    .line 19
    .line 20
    const/4 p1, 0x0

    .line 21
    invoke-virtual {p0, p1}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;

    .line 22
    .line 23
    .line 24
    :cond_0
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Leo0;->Z:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Leo0;->Z:Z

    .line 8
    .line 9
    :try_start_0
    invoke-super {p0}, Luv0;->close()V

    .line 10
    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-virtual {p0, v0}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :catch_0
    move-exception v0

    .line 18
    invoke-virtual {p0, v0}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    throw p0
.end method

.method public final d(Ljava/io/IOException;)Ljava/io/IOException;
    .locals 8

    .line 1
    iget-boolean v0, p0, Leo0;->Y:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object p1

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Leo0;->Y:Z

    .line 8
    .line 9
    if-nez p1, :cond_1

    .line 10
    .line 11
    iget-boolean v0, p0, Leo0;->X:Z

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    iput-boolean v0, p0, Leo0;->X:Z

    .line 17
    .line 18
    iget-object v0, p0, Leo0;->b0:Lp4;

    .line 19
    .line 20
    iget-object v1, v0, Lp4;->Z:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v1, Lwn0;

    .line 23
    .line 24
    iget-object v0, v0, Lp4;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Ljb2;

    .line 27
    .line 28
    invoke-virtual {v1, v0}, Lwn0;->responseBodyStart(Lvm;)V

    .line 29
    .line 30
    .line 31
    :cond_1
    iget-wide v3, p0, Leo0;->W:J

    .line 32
    .line 33
    const/4 v5, 0x1

    .line 34
    const/4 v6, 0x0

    .line 35
    iget-object v2, p0, Leo0;->b0:Lp4;

    .line 36
    .line 37
    move-object v7, p1

    .line 38
    invoke-virtual/range {v2 .. v7}, Lp4;->a(JZZLjava/io/IOException;)Ljava/io/IOException;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method

.method public final read(Luk;J)J
    .locals 8

    .line 1
    const-string v0, "expected "

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-boolean v1, p0, Leo0;->Z:Z

    .line 7
    .line 8
    if-nez v1, :cond_4

    .line 9
    .line 10
    :try_start_0
    invoke-virtual {p0}, Luv0;->delegate()Lsn2;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v1, p1, p2, p3}, Lsn2;->read(Luk;J)J

    .line 15
    .line 16
    .line 17
    move-result-wide p1

    .line 18
    iget-boolean p3, p0, Leo0;->X:Z

    .line 19
    .line 20
    if-eqz p3, :cond_0

    .line 21
    .line 22
    const/4 p3, 0x0

    .line 23
    iput-boolean p3, p0, Leo0;->X:Z

    .line 24
    .line 25
    iget-object p3, p0, Leo0;->b0:Lp4;

    .line 26
    .line 27
    iget-object v1, p3, Lp4;->Z:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v1, Lwn0;

    .line 30
    .line 31
    iget-object p3, p3, Lp4;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p3, Ljb2;

    .line 34
    .line 35
    invoke-virtual {v1, p3}, Lwn0;->responseBodyStart(Lvm;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    const-wide/16 v1, -0x1

    .line 39
    .line 40
    cmp-long p3, p1, v1

    .line 41
    .line 42
    const/4 v3, 0x0

    .line 43
    if-nez p3, :cond_1

    .line 44
    .line 45
    invoke-virtual {p0, v3}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;

    .line 46
    .line 47
    .line 48
    return-wide v1

    .line 49
    :cond_1
    iget-wide v4, p0, Leo0;->W:J
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 50
    .line 51
    add-long/2addr v4, p1

    .line 52
    iget-wide v6, p0, Leo0;->a0:J

    .line 53
    .line 54
    cmp-long p3, v6, v1

    .line 55
    .line 56
    if-eqz p3, :cond_2

    .line 57
    .line 58
    cmp-long p3, v4, v6

    .line 59
    .line 60
    if-lez p3, :cond_2

    .line 61
    .line 62
    :try_start_1
    new-instance p1, Ljava/net/ProtocolException;

    .line 63
    .line 64
    new-instance p2, Ljava/lang/StringBuilder;

    .line 65
    .line 66
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p2, v6, v7}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    const-string p3, " bytes but received "

    .line 73
    .line 74
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {p2, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    invoke-direct {p1, p2}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    throw p1

    .line 88
    :cond_2
    iput-wide v4, p0, Leo0;->W:J

    .line 89
    .line 90
    cmp-long p3, v4, v6

    .line 91
    .line 92
    if-nez p3, :cond_3

    .line 93
    .line 94
    invoke-virtual {p0, v3}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 95
    .line 96
    .line 97
    :cond_3
    return-wide p1

    .line 98
    :catch_0
    move-exception p1

    .line 99
    invoke-virtual {p0, p1}, Leo0;->d(Ljava/io/IOException;)Ljava/io/IOException;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    throw p0

    .line 104
    :cond_4
    const-string p0, "closed"

    .line 105
    .line 106
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    const-wide/16 p0, 0x0

    .line 110
    .line 111
    return-wide p0
.end method
