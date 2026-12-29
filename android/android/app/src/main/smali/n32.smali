.class public final Ln32;
.super Ljava/io/InputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Ljava/io/InputStream;

.field public final X:[B

.field public final Y:Lke2;

.field public Z:I

.field public a0:I

.field public b0:Z


# direct methods
.method public constructor <init>(Ljava/io/InputStream;[BLke2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/io/InputStream;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln32;->W:Ljava/io/InputStream;

    .line 5
    .line 6
    iput-object p2, p0, Ln32;->X:[B

    .line 7
    .line 8
    iput-object p3, p0, Ln32;->Y:Lke2;

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput p1, p0, Ln32;->Z:I

    .line 12
    .line 13
    iput p1, p0, Ln32;->a0:I

    .line 14
    .line 15
    iput-boolean p1, p0, Ln32;->b0:Z

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final available()I
    .locals 2

    .line 1
    iget v0, p0, Ln32;->a0:I

    .line 2
    .line 3
    iget v1, p0, Ln32;->Z:I

    .line 4
    .line 5
    if-gt v0, v1, :cond_0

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
    invoke-static {v0}, Llv3;->f(Z)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0}, Ln32;->d()V

    .line 14
    .line 15
    .line 16
    iget v0, p0, Ln32;->Z:I

    .line 17
    .line 18
    iget v1, p0, Ln32;->a0:I

    .line 19
    .line 20
    sub-int/2addr v0, v1

    .line 21
    iget-object p0, p0, Ln32;->W:Ljava/io/InputStream;

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/io/InputStream;->available()I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    add-int/2addr p0, v0

    .line 28
    return p0
.end method

.method public final close()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Ln32;->b0:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Ln32;->b0:Z

    .line 7
    .line 8
    iget-object v0, p0, Ln32;->Y:Lke2;

    .line 9
    .line 10
    iget-object v1, p0, Ln32;->X:[B

    .line 11
    .line 12
    invoke-interface {v0, v1}, Lke2;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    invoke-super {p0}, Ljava/io/InputStream;->close()V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 0

    .line 1
    iget-boolean p0, p0, Ln32;->b0:Z

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const-string p0, "stream already closed"

    .line 7
    .line 8
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final finalize()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Ln32;->b0:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const-string v0, "PooledByteInputStream"

    .line 6
    .line 7
    const-string v1, "Finalized without closing"

    .line 8
    .line 9
    invoke-static {v0, v1}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Ln32;->close()V

    .line 13
    .line 14
    .line 15
    :cond_0
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final read()I
    .locals 4

    .line 57
    iget v0, p0, Ln32;->a0:I

    iget v1, p0, Ln32;->Z:I

    const/4 v2, 0x0

    if-gt v0, v1, :cond_0

    const/4 v0, 0x1

    goto :goto_0

    :cond_0
    move v0, v2

    :goto_0
    invoke-static {v0}, Llv3;->f(Z)V

    .line 58
    invoke-virtual {p0}, Ln32;->d()V

    .line 59
    iget v0, p0, Ln32;->a0:I

    iget v1, p0, Ln32;->Z:I

    iget-object v3, p0, Ln32;->X:[B

    if-ge v0, v1, :cond_1

    move v2, v0

    goto :goto_1

    .line 60
    :cond_1
    iget-object v0, p0, Ln32;->W:Ljava/io/InputStream;

    invoke-virtual {v0, v3}, Ljava/io/InputStream;->read([B)I

    move-result v0

    if-gtz v0, :cond_2

    const/4 p0, -0x1

    return p0

    .line 61
    :cond_2
    iput v0, p0, Ln32;->Z:I

    .line 62
    iput v2, p0, Ln32;->a0:I

    :goto_1
    add-int/lit8 v0, v2, 0x1

    .line 63
    iput v0, p0, Ln32;->a0:I

    aget-byte p0, v3, v2

    and-int/lit16 p0, p0, 0xff

    return p0
.end method

.method public final read([BII)I
    .locals 4

    .line 1
    iget v0, p0, Ln32;->a0:I

    .line 2
    .line 3
    iget v1, p0, Ln32;->Z:I

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-gt v0, v1, :cond_0

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move v0, v2

    .line 11
    :goto_0
    invoke-static {v0}, Llv3;->f(Z)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Ln32;->d()V

    .line 15
    .line 16
    .line 17
    iget v0, p0, Ln32;->a0:I

    .line 18
    .line 19
    iget v1, p0, Ln32;->Z:I

    .line 20
    .line 21
    iget-object v3, p0, Ln32;->X:[B

    .line 22
    .line 23
    if-ge v0, v1, :cond_1

    .line 24
    .line 25
    move v2, v0

    .line 26
    goto :goto_1

    .line 27
    :cond_1
    iget-object v0, p0, Ln32;->W:Ljava/io/InputStream;

    .line 28
    .line 29
    invoke-virtual {v0, v3}, Ljava/io/InputStream;->read([B)I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-gtz v1, :cond_2

    .line 34
    .line 35
    const/4 p0, -0x1

    .line 36
    return p0

    .line 37
    :cond_2
    iput v1, p0, Ln32;->Z:I

    .line 38
    .line 39
    iput v2, p0, Ln32;->a0:I

    .line 40
    .line 41
    :goto_1
    sub-int/2addr v1, v2

    .line 42
    invoke-static {v1, p3}, Ljava/lang/Math;->min(II)I

    .line 43
    .line 44
    .line 45
    move-result p3

    .line 46
    iget v0, p0, Ln32;->a0:I

    .line 47
    .line 48
    invoke-static {v3, v0, p1, p2, p3}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 49
    .line 50
    .line 51
    iget p1, p0, Ln32;->a0:I

    .line 52
    .line 53
    add-int/2addr p1, p3

    .line 54
    iput p1, p0, Ln32;->a0:I

    .line 55
    .line 56
    return p3
.end method

.method public final skip(J)J
    .locals 5

    .line 1
    iget v0, p0, Ln32;->a0:I

    .line 2
    .line 3
    iget v1, p0, Ln32;->Z:I

    .line 4
    .line 5
    if-gt v0, v1, :cond_0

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
    invoke-static {v0}, Llv3;->f(Z)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0}, Ln32;->d()V

    .line 14
    .line 15
    .line 16
    iget v0, p0, Ln32;->Z:I

    .line 17
    .line 18
    iget v1, p0, Ln32;->a0:I

    .line 19
    .line 20
    sub-int v2, v0, v1

    .line 21
    .line 22
    int-to-long v2, v2

    .line 23
    cmp-long v4, v2, p1

    .line 24
    .line 25
    if-ltz v4, :cond_1

    .line 26
    .line 27
    int-to-long v0, v1

    .line 28
    add-long/2addr v0, p1

    .line 29
    long-to-int v0, v0

    .line 30
    iput v0, p0, Ln32;->a0:I

    .line 31
    .line 32
    return-wide p1

    .line 33
    :cond_1
    iput v0, p0, Ln32;->a0:I

    .line 34
    .line 35
    iget-object p0, p0, Ln32;->W:Ljava/io/InputStream;

    .line 36
    .line 37
    sub-long/2addr p1, v2

    .line 38
    invoke-virtual {p0, p1, p2}, Ljava/io/InputStream;->skip(J)J

    .line 39
    .line 40
    .line 41
    move-result-wide p0

    .line 42
    add-long/2addr p0, v2

    .line 43
    return-wide p0
.end method
