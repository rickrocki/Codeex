.class public final Lwr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:B


# direct methods
.method public synthetic constructor <init>(I)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lwr;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static a(Ll12;)Lwr;
    .locals 4

    .line 1
    iget-object v0, p0, Ll12;->a:[B

    .line 2
    .line 3
    iget v1, p0, Ll12;->b:I

    .line 4
    .line 5
    add-int/lit8 v1, v1, 0x2

    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    if-ltz v1, :cond_0

    .line 9
    .line 10
    iget v3, p0, Ll12;->c:I

    .line 11
    .line 12
    if-gt v1, v3, :cond_0

    .line 13
    .line 14
    move v3, v2

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 v3, 0x0

    .line 17
    :goto_0
    invoke-static {v3}, Lpv3;->c(Z)V

    .line 18
    .line 19
    .line 20
    iput v1, p0, Ll12;->b:I

    .line 21
    .line 22
    invoke-virtual {p0, v2}, Ll12;->a(I)V

    .line 23
    .line 24
    .line 25
    iget v1, p0, Ll12;->b:I

    .line 26
    .line 27
    add-int/lit8 v3, v1, 0x1

    .line 28
    .line 29
    iput v3, p0, Ll12;->b:I

    .line 30
    .line 31
    aget-byte v1, v0, v1

    .line 32
    .line 33
    and-int/lit16 v1, v1, 0xff

    .line 34
    .line 35
    shr-int/2addr v1, v2

    .line 36
    invoke-virtual {p0, v2}, Ll12;->a(I)V

    .line 37
    .line 38
    .line 39
    iget v2, p0, Ll12;->b:I

    .line 40
    .line 41
    add-int/lit8 v3, v2, 0x1

    .line 42
    .line 43
    iput v3, p0, Ll12;->b:I

    .line 44
    .line 45
    aget-byte p0, v0, v2

    .line 46
    .line 47
    const/4 p0, 0x4

    .line 48
    if-eq v1, p0, :cond_1

    .line 49
    .line 50
    const/4 p0, 0x5

    .line 51
    if-eq v1, p0, :cond_1

    .line 52
    .line 53
    const/4 p0, 0x7

    .line 54
    if-eq v1, p0, :cond_1

    .line 55
    .line 56
    const/16 p0, 0x8

    .line 57
    .line 58
    if-eq v1, p0, :cond_1

    .line 59
    .line 60
    const/16 p0, 0x9

    .line 61
    .line 62
    if-eq v1, p0, :cond_1

    .line 63
    .line 64
    const/16 p0, 0xa

    .line 65
    .line 66
    if-eq v1, p0, :cond_1

    .line 67
    .line 68
    const/4 p0, 0x0

    .line 69
    return-object p0

    .line 70
    :cond_1
    new-instance p0, Lwr;

    .line 71
    .line 72
    invoke-direct {p0, v1}, Lwr;-><init>(I)V

    .line 73
    .line 74
    .line 75
    return-object p0
.end method
