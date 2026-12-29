.class public final Lou2;
.super Ljava/io/FilterInputStream;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:[B

.field public X:I

.field public Y:I


# direct methods
.method public constructor <init>(Ljava/io/InputStream;[B)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Ljava/io/FilterInputStream;-><init>(Ljava/io/InputStream;)V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lou2;->W:[B

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final mark(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Ljava/io/FilterInputStream;->in:Ljava/io/InputStream;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/io/InputStream;->markSupported()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-super {p0, p1}, Ljava/io/FilterInputStream;->mark(I)V

    .line 10
    .line 11
    .line 12
    iget p1, p0, Lou2;->X:I

    .line 13
    .line 14
    iput p1, p0, Lou2;->Y:I

    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public final read()I
    .locals 4

    .line 52
    iget-object v0, p0, Ljava/io/FilterInputStream;->in:Ljava/io/InputStream;

    invoke-virtual {v0}, Ljava/io/InputStream;->read()I

    move-result v0

    const/4 v1, -0x1

    if-eq v0, v1, :cond_0

    return v0

    .line 53
    :cond_0
    iget v0, p0, Lou2;->X:I

    iget-object v2, p0, Lou2;->W:[B

    array-length v3, v2

    if-lt v0, v3, :cond_1

    return v1

    :cond_1
    add-int/lit8 v1, v0, 0x1

    .line 54
    iput v1, p0, Lou2;->X:I

    aget-byte p0, v2, v0

    and-int/lit16 p0, p0, 0xff

    return p0
.end method

.method public final read([B)I
    .locals 2

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 51
    array-length v1, p1

    invoke-virtual {p0, p1, v0, v1}, Lou2;->read([BII)I

    move-result p0

    return p0
.end method

.method public final read([BII)I
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ljava/io/FilterInputStream;->in:Ljava/io/InputStream;

    .line 5
    .line 6
    invoke-virtual {v0, p1, p2, p3}, Ljava/io/InputStream;->read([BII)I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, -0x1

    .line 11
    if-eq v0, v1, :cond_0

    .line 12
    .line 13
    return v0

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    if-nez p3, :cond_1

    .line 16
    .line 17
    return v0

    .line 18
    :cond_1
    :goto_0
    if-ge v0, p3, :cond_3

    .line 19
    .line 20
    iget v2, p0, Lou2;->X:I

    .line 21
    .line 22
    iget-object v3, p0, Lou2;->W:[B

    .line 23
    .line 24
    array-length v4, v3

    .line 25
    if-lt v2, v4, :cond_2

    .line 26
    .line 27
    move v2, v1

    .line 28
    goto :goto_1

    .line 29
    :cond_2
    add-int/lit8 v4, v2, 0x1

    .line 30
    .line 31
    iput v4, p0, Lou2;->X:I

    .line 32
    .line 33
    aget-byte v2, v3, v2

    .line 34
    .line 35
    and-int/lit16 v2, v2, 0xff

    .line 36
    .line 37
    :goto_1
    if-eq v2, v1, :cond_3

    .line 38
    .line 39
    add-int v3, p2, v0

    .line 40
    .line 41
    int-to-byte v2, v2

    .line 42
    aput-byte v2, p1, v3

    .line 43
    .line 44
    add-int/lit8 v0, v0, 0x1

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_3
    if-lez v0, :cond_4

    .line 48
    .line 49
    return v0

    .line 50
    :cond_4
    return v1
.end method

.method public final reset()V
    .locals 1

    .line 1
    iget-object v0, p0, Ljava/io/FilterInputStream;->in:Ljava/io/InputStream;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/io/InputStream;->markSupported()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Ljava/io/FilterInputStream;->in:Ljava/io/InputStream;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/io/InputStream;->reset()V

    .line 12
    .line 13
    .line 14
    iget v0, p0, Lou2;->Y:I

    .line 15
    .line 16
    iput v0, p0, Lou2;->X:I

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const-string p0, "mark is not supported"

    .line 20
    .line 21
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method
