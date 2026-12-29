.class public final Lnq0;
.super Ljava/io/OutputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:[B

.field public X:I


# virtual methods
.method public final write(I)V
    .locals 4

    .line 38
    iget v0, p0, Lnq0;->X:I

    const/4 v1, 0x1

    add-int/2addr v0, v1

    .line 39
    iget-object v2, p0, Lnq0;->W:[B

    array-length v3, v2

    if-le v0, v3, :cond_2

    .line 40
    array-length v2, v2

    if-lt v2, v1, :cond_0

    move v1, v2

    :cond_0
    :goto_0
    if-ge v1, v0, :cond_1

    shl-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 41
    :cond_1
    iget-object v2, p0, Lnq0;->W:[B

    invoke-static {v2, v1}, Ljava/util/Arrays;->copyOf([BI)[B

    move-result-object v2

    iput-object v2, p0, Lnq0;->W:[B

    .line 42
    :cond_2
    iget v1, p0, Lnq0;->X:I

    int-to-byte p1, p1

    aput-byte p1, v2, v1

    .line 43
    iput v0, p0, Lnq0;->X:I

    return-void
.end method

.method public final write([BII)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lnq0;->X:I

    .line 5
    .line 6
    add-int/2addr v0, p3

    .line 7
    iget-object v1, p0, Lnq0;->W:[B

    .line 8
    .line 9
    array-length v2, v1

    .line 10
    if-le v0, v2, :cond_2

    .line 11
    .line 12
    array-length v1, v1

    .line 13
    const/4 v2, 0x1

    .line 14
    if-ge v1, v2, :cond_0

    .line 15
    .line 16
    move v1, v2

    .line 17
    :cond_0
    :goto_0
    if-ge v1, v0, :cond_1

    .line 18
    .line 19
    shl-int/lit8 v1, v1, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    iget-object v2, p0, Lnq0;->W:[B

    .line 23
    .line 24
    invoke-static {v2, v1}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    iput-object v1, p0, Lnq0;->W:[B

    .line 29
    .line 30
    :cond_2
    iget v2, p0, Lnq0;->X:I

    .line 31
    .line 32
    invoke-static {p1, p2, v1, v2, p3}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 33
    .line 34
    .line 35
    iput v0, p0, Lnq0;->X:I

    .line 36
    .line 37
    return-void
.end method
