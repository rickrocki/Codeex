.class public final Lxs1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ldt1;

.field public final b:I

.field public final c:I

.field public final d:B

.field public final e:Lxs1;

.field public final f:I


# direct methods
.method public constructor <init>(Lsf0;Ldt1;IIILxs1;Lv43;)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lxs1;->a:Ldt1;

    .line 5
    .line 6
    iput p3, p0, Lxs1;->b:I

    .line 7
    .line 8
    sget-object v0, Ldt1;->a0:Ldt1;

    .line 9
    .line 10
    if-eq p2, v0, :cond_0

    .line 11
    .line 12
    if-eqz p6, :cond_0

    .line 13
    .line 14
    iget v1, p6, Lxs1;->c:I

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move v1, p4

    .line 18
    :goto_0
    iput v1, p0, Lxs1;->c:I

    .line 19
    .line 20
    iput-byte p5, p0, Lxs1;->d:B

    .line 21
    .line 22
    iput-object p6, p0, Lxs1;->e:Lxs1;

    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    if-eqz p6, :cond_1

    .line 26
    .line 27
    iget v3, p6, Lxs1;->f:I

    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_1
    move v3, v2

    .line 31
    :goto_1
    const/4 v4, 0x1

    .line 32
    if-ne p2, v0, :cond_2

    .line 33
    .line 34
    if-nez p6, :cond_2

    .line 35
    .line 36
    if-nez v1, :cond_3

    .line 37
    .line 38
    :cond_2
    if-eqz p6, :cond_4

    .line 39
    .line 40
    iget v0, p6, Lxs1;->c:I

    .line 41
    .line 42
    if-eq v1, v0, :cond_4

    .line 43
    .line 44
    :cond_3
    move v2, v4

    .line 45
    :cond_4
    const/4 v0, 0x4

    .line 46
    if-eqz p6, :cond_5

    .line 47
    .line 48
    iget-object p6, p6, Lxs1;->a:Ldt1;

    .line 49
    .line 50
    if-ne p2, p6, :cond_5

    .line 51
    .line 52
    if-eqz v2, :cond_6

    .line 53
    .line 54
    :cond_5
    invoke-virtual {p2, p7}, Ldt1;->a(Lv43;)I

    .line 55
    .line 56
    .line 57
    move-result p6

    .line 58
    add-int/2addr p6, v0

    .line 59
    add-int/2addr v3, p6

    .line 60
    :cond_6
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 61
    .line 62
    .line 63
    move-result p2

    .line 64
    const/4 p6, 0x2

    .line 65
    if-eq p2, v4, :cond_a

    .line 66
    .line 67
    const/4 p7, 0x6

    .line 68
    if-eq p2, p6, :cond_8

    .line 69
    .line 70
    if-eq p2, v0, :cond_7

    .line 71
    .line 72
    if-ne p2, p7, :cond_d

    .line 73
    .line 74
    add-int/lit8 v3, v3, 0xd

    .line 75
    .line 76
    goto :goto_3

    .line 77
    :cond_7
    iget-object p2, p1, Lsf0;->c:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast p2, Loj0;

    .line 80
    .line 81
    iget-object p1, p1, Lsf0;->b:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p1, Ljava/lang/String;

    .line 84
    .line 85
    add-int/2addr p5, p3

    .line 86
    invoke-virtual {p1, p3, p5}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    iget-object p2, p2, Loj0;->a:[Ljava/nio/charset/CharsetEncoder;

    .line 91
    .line 92
    aget-object p2, p2, p4

    .line 93
    .line 94
    invoke-virtual {p2}, Ljava/nio/charset/CharsetEncoder;->charset()Ljava/nio/charset/Charset;

    .line 95
    .line 96
    .line 97
    move-result-object p2

    .line 98
    invoke-virtual {p1, p2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    array-length p1, p1

    .line 103
    shl-int/lit8 p1, p1, 0x3

    .line 104
    .line 105
    add-int/2addr v3, p1

    .line 106
    if-eqz v2, :cond_d

    .line 107
    .line 108
    add-int/lit8 v3, v3, 0xc

    .line 109
    .line 110
    goto :goto_3

    .line 111
    :cond_8
    if-eq p5, v4, :cond_9

    .line 112
    .line 113
    const/16 p7, 0xb

    .line 114
    .line 115
    :cond_9
    add-int/2addr v3, p7

    .line 116
    goto :goto_3

    .line 117
    :cond_a
    if-eq p5, v4, :cond_c

    .line 118
    .line 119
    if-ne p5, p6, :cond_b

    .line 120
    .line 121
    const/4 v0, 0x7

    .line 122
    goto :goto_2

    .line 123
    :cond_b
    const/16 v0, 0xa

    .line 124
    .line 125
    :cond_c
    :goto_2
    add-int/2addr v3, v0

    .line 126
    :cond_d
    :goto_3
    iput v3, p0, Lxs1;->f:I

    .line 127
    .line 128
    return-void
.end method
