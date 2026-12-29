.class public final Ly20;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final synthetic f:I


# instance fields
.field public final a:I

.field public final b:I

.field public final c:I

.field public final d:[B

.field public e:I


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Li43;->a:Ljava/util/HashMap;

    .line 2
    .line 3
    return-void
.end method

.method public constructor <init>(I[BII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Ly20;->a:I

    .line 5
    .line 6
    iput p3, p0, Ly20;->b:I

    .line 7
    .line 8
    iput p4, p0, Ly20;->c:I

    .line 9
    .line 10
    iput-object p2, p0, Ly20;->d:[B

    .line 11
    .line 12
    return-void
.end method

.method public static a(I)I
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    if-eq p0, v0, :cond_4

    .line 3
    .line 4
    const/4 v1, 0x2

    .line 5
    if-eq p0, v1, :cond_3

    .line 6
    .line 7
    const/4 v1, 0x6

    .line 8
    if-eq p0, v1, :cond_2

    .line 9
    .line 10
    const/4 v1, 0x7

    .line 11
    if-eq p0, v1, :cond_1

    .line 12
    .line 13
    const/16 v1, 0xa

    .line 14
    .line 15
    if-eq p0, v1, :cond_0

    .line 16
    .line 17
    return v0

    .line 18
    :cond_0
    const/4 p0, 0x4

    .line 19
    return p0

    .line 20
    :cond_1
    const/16 p0, 0x12

    .line 21
    .line 22
    return p0

    .line 23
    :cond_2
    const/16 p0, 0x10

    .line 24
    .line 25
    return p0

    .line 26
    :cond_3
    const/16 p0, 0xd

    .line 27
    .line 28
    return p0

    .line 29
    :cond_4
    const/16 p0, 0x8

    .line 30
    .line 31
    return p0
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    if-eqz p1, :cond_1

    .line 6
    .line 7
    const-class v1, Ly20;

    .line 8
    .line 9
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-ne v1, v2, :cond_1

    .line 14
    .line 15
    check-cast p1, Ly20;

    .line 16
    .line 17
    iget v1, p0, Ly20;->a:I

    .line 18
    .line 19
    iget v2, p1, Ly20;->a:I

    .line 20
    .line 21
    if-ne v1, v2, :cond_1

    .line 22
    .line 23
    iget v1, p0, Ly20;->b:I

    .line 24
    .line 25
    iget v2, p1, Ly20;->b:I

    .line 26
    .line 27
    if-ne v1, v2, :cond_1

    .line 28
    .line 29
    iget v1, p0, Ly20;->c:I

    .line 30
    .line 31
    iget v2, p1, Ly20;->c:I

    .line 32
    .line 33
    if-ne v1, v2, :cond_1

    .line 34
    .line 35
    iget-object p0, p0, Ly20;->d:[B

    .line 36
    .line 37
    iget-object p1, p1, Ly20;->d:[B

    .line 38
    .line 39
    invoke-static {p0, p1}, Ljava/util/Arrays;->equals([B[B)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-eqz p0, :cond_1

    .line 44
    .line 45
    return v0

    .line 46
    :cond_1
    const/4 p0, 0x0

    .line 47
    return p0
.end method

.method public final hashCode()I
    .locals 2

    .line 1
    iget v0, p0, Ly20;->e:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/16 v0, 0x20f

    .line 6
    .line 7
    iget v1, p0, Ly20;->a:I

    .line 8
    .line 9
    add-int/2addr v0, v1

    .line 10
    mul-int/lit8 v0, v0, 0x1f

    .line 11
    .line 12
    iget v1, p0, Ly20;->b:I

    .line 13
    .line 14
    add-int/2addr v0, v1

    .line 15
    mul-int/lit8 v0, v0, 0x1f

    .line 16
    .line 17
    iget v1, p0, Ly20;->c:I

    .line 18
    .line 19
    add-int/2addr v0, v1

    .line 20
    mul-int/lit8 v0, v0, 0x1f

    .line 21
    .line 22
    iget-object v1, p0, Ly20;->d:[B

    .line 23
    .line 24
    invoke-static {v1}, Ljava/util/Arrays;->hashCode([B)I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    add-int/2addr v1, v0

    .line 29
    mul-int/lit8 v1, v1, 0x1f

    .line 30
    .line 31
    add-int/lit8 v1, v1, -0x1

    .line 32
    .line 33
    mul-int/lit8 v1, v1, 0x1f

    .line 34
    .line 35
    add-int/lit8 v1, v1, -0x1

    .line 36
    .line 37
    iput v1, p0, Ly20;->e:I

    .line 38
    .line 39
    return v1

    .line 40
    :cond_0
    return v0
.end method

.method public final toString()Ljava/lang/String;
    .locals 8

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "ColorInfo("

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 v1, 0x6

    .line 9
    const/4 v2, 0x2

    .line 10
    const/4 v3, 0x1

    .line 11
    iget v4, p0, Ly20;->a:I

    .line 12
    .line 13
    const/4 v5, -0x1

    .line 14
    if-eq v4, v5, :cond_3

    .line 15
    .line 16
    if-eq v4, v1, :cond_2

    .line 17
    .line 18
    if-eq v4, v3, :cond_1

    .line 19
    .line 20
    if-eq v4, v2, :cond_0

    .line 21
    .line 22
    const-string v6, "Undefined color space "

    .line 23
    .line 24
    invoke-static {v4, v6}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    const-string v4, "BT601"

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    const-string v4, "BT709"

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_2
    const-string v4, "BT2020"

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_3
    const-string v4, "Unset color space"

    .line 39
    .line 40
    :goto_0
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v4, ", "

    .line 44
    .line 45
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    iget v6, p0, Ly20;->b:I

    .line 49
    .line 50
    if-eq v6, v5, :cond_6

    .line 51
    .line 52
    if-eq v6, v3, :cond_5

    .line 53
    .line 54
    if-eq v6, v2, :cond_4

    .line 55
    .line 56
    const-string v7, "Undefined color range "

    .line 57
    .line 58
    invoke-static {v6, v7}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    goto :goto_1

    .line 63
    :cond_4
    const-string v6, "Limited range"

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_5
    const-string v6, "Full range"

    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_6
    const-string v6, "Unset color range"

    .line 70
    .line 71
    :goto_1
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    iget v6, p0, Ly20;->c:I

    .line 78
    .line 79
    if-eq v6, v5, :cond_d

    .line 80
    .line 81
    const/16 v5, 0xa

    .line 82
    .line 83
    if-eq v6, v5, :cond_c

    .line 84
    .line 85
    if-eq v6, v3, :cond_b

    .line 86
    .line 87
    if-eq v6, v2, :cond_a

    .line 88
    .line 89
    const/4 v2, 0x3

    .line 90
    if-eq v6, v2, :cond_9

    .line 91
    .line 92
    if-eq v6, v1, :cond_8

    .line 93
    .line 94
    const/4 v1, 0x7

    .line 95
    if-eq v6, v1, :cond_7

    .line 96
    .line 97
    const-string v1, "Undefined color transfer "

    .line 98
    .line 99
    invoke-static {v6, v1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    goto :goto_2

    .line 104
    :cond_7
    const-string v1, "HLG"

    .line 105
    .line 106
    goto :goto_2

    .line 107
    :cond_8
    const-string v1, "ST2084 PQ"

    .line 108
    .line 109
    goto :goto_2

    .line 110
    :cond_9
    const-string v1, "SDR SMPTE 170M"

    .line 111
    .line 112
    goto :goto_2

    .line 113
    :cond_a
    const-string v1, "sRGB"

    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_b
    const-string v1, "Linear"

    .line 117
    .line 118
    goto :goto_2

    .line 119
    :cond_c
    const-string v1, "Gamma 2.2"

    .line 120
    .line 121
    goto :goto_2

    .line 122
    :cond_d
    const-string v1, "Unset color transfer"

    .line 123
    .line 124
    :goto_2
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    iget-object p0, p0, Ly20;->d:[B

    .line 131
    .line 132
    if-nez p0, :cond_e

    .line 133
    .line 134
    const/4 v3, 0x0

    .line 135
    :cond_e
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    const-string p0, ", NA, NA)"

    .line 139
    .line 140
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    return-object p0
.end method
