.class public final Lo32;
.super Ljava/io/InputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lpq1;

.field public X:I

.field public Y:I


# direct methods
.method public constructor <init>(Lpq1;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/io/InputStream;-><init>()V

    .line 2
    .line 3
    .line 4
    monitor-enter p1

    .line 5
    :try_start_0
    iget-object v0, p1, Lpq1;->X:Lx10;

    .line 6
    .line 7
    invoke-static {v0}, Lx10;->s(Lx10;)Z

    .line 8
    .line 9
    .line 10
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    monitor-exit p1

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    iput-object p1, p0, Lo32;->W:Lpq1;

    .line 15
    .line 16
    const/4 p1, 0x0

    .line 17
    iput p1, p0, Lo32;->X:I

    .line 18
    .line 19
    iput p1, p0, Lo32;->Y:I

    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-static {}, Lp42;->a()V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    throw p0

    .line 27
    :goto_0
    :try_start_1
    monitor-exit p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 28
    throw p0

    .line 29
    :catchall_0
    move-exception p0

    .line 30
    goto :goto_0
.end method


# virtual methods
.method public final available()I
    .locals 2

    .line 1
    iget-object v0, p0, Lo32;->W:Lpq1;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {v0}, Lpq1;->d()V

    .line 5
    .line 6
    .line 7
    iget v1, v0, Lpq1;->W:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    monitor-exit v0

    .line 10
    iget p0, p0, Lo32;->X:I

    .line 11
    .line 12
    sub-int/2addr v1, p0

    .line 13
    return v1

    .line 14
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 15
    throw p0

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    goto :goto_0
.end method

.method public final mark(I)V
    .locals 0

    .line 1
    iget p1, p0, Lo32;->X:I

    .line 2
    .line 3
    iput p1, p0, Lo32;->Y:I

    .line 4
    .line 5
    return-void
.end method

.method public final markSupported()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final read()I
    .locals 2

    .line 68
    invoke-virtual {p0}, Lo32;->available()I

    move-result v0

    if-gtz v0, :cond_0

    const/4 p0, -0x1

    return p0

    .line 69
    :cond_0
    iget v0, p0, Lo32;->X:I

    add-int/lit8 v1, v0, 0x1

    iput v1, p0, Lo32;->X:I

    iget-object p0, p0, Lo32;->W:Lpq1;

    invoke-virtual {p0, v0}, Lpq1;->e(I)B

    move-result p0

    and-int/lit16 p0, p0, 0xff

    return p0
.end method

.method public final read([B)I
    .locals 2

    const/4 v0, 0x0

    .line 67
    array-length v1, p1

    invoke-virtual {p0, p1, v0, v1}, Lo32;->read([BII)I

    move-result p0

    return p0
.end method

.method public final read([BII)I
    .locals 3

    .line 1
    if-ltz p2, :cond_2

    .line 2
    .line 3
    if-ltz p3, :cond_2

    .line 4
    .line 5
    add-int v0, p2, p3

    .line 6
    .line 7
    array-length v1, p1

    .line 8
    if-gt v0, v1, :cond_2

    .line 9
    .line 10
    invoke-virtual {p0}, Lo32;->available()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-gtz v0, :cond_0

    .line 15
    .line 16
    const/4 p0, -0x1

    .line 17
    return p0

    .line 18
    :cond_0
    if-gtz p3, :cond_1

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    return p0

    .line 22
    :cond_1
    invoke-static {v0, p3}, Ljava/lang/Math;->min(II)I

    .line 23
    .line 24
    .line 25
    move-result p3

    .line 26
    iget-object v0, p0, Lo32;->W:Lpq1;

    .line 27
    .line 28
    iget v1, p0, Lo32;->X:I

    .line 29
    .line 30
    invoke-virtual {v0, v1, p1, p2, p3}, Lpq1;->h(I[BII)V

    .line 31
    .line 32
    .line 33
    iget p1, p0, Lo32;->X:I

    .line 34
    .line 35
    add-int/2addr p1, p3

    .line 36
    iput p1, p0, Lo32;->X:I

    .line 37
    .line 38
    return p3

    .line 39
    :cond_2
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 40
    .line 41
    new-instance v0, Ljava/lang/StringBuilder;

    .line 42
    .line 43
    const-string v1, "length="

    .line 44
    .line 45
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    array-length p1, p1

    .line 49
    const-string v1, "; regionStart="

    .line 50
    .line 51
    const-string v2, "; regionLength="

    .line 52
    .line 53
    invoke-static {v0, p1, v1, p2, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    throw p0
.end method

.method public final reset()V
    .locals 1

    .line 1
    iget v0, p0, Lo32;->Y:I

    .line 2
    .line 3
    iput v0, p0, Lo32;->X:I

    .line 4
    .line 5
    return-void
.end method

.method public final skip(J)J
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    if-ltz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const/4 v0, 0x0

    .line 10
    :goto_0
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-static {v0}, Llv3;->b(Ljava/lang/Boolean;)V

    .line 15
    .line 16
    .line 17
    long-to-int p1, p1

    .line 18
    invoke-virtual {p0}, Lo32;->available()I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    invoke-static {p1, p2}, Ljava/lang/Math;->min(II)I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    iget p2, p0, Lo32;->X:I

    .line 27
    .line 28
    add-int/2addr p2, p1

    .line 29
    iput p2, p0, Lo32;->X:I

    .line 30
    .line 31
    int-to-long p0, p1

    .line 32
    return-wide p0
.end method
