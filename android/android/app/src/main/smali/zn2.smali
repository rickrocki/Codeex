.class public final Lzn2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Iterator;


# instance fields
.field public W:I

.field public X:Ljava/lang/String;

.field public final Y:Ljava/lang/CharSequence;

.field public Z:I

.field public a0:I

.field public final synthetic b0:Leo2;


# direct methods
.method public constructor <init>(Leo2;Lfw1;Ljava/lang/CharSequence;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lzn2;->b0:Leo2;

    .line 5
    .line 6
    const/4 p1, 0x2

    .line 7
    iput p1, p0, Lzn2;->W:I

    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    iput p1, p0, Lzn2;->Z:I

    .line 11
    .line 12
    const p1, 0x7fffffff

    .line 13
    .line 14
    .line 15
    iput p1, p0, Lzn2;->a0:I

    .line 16
    .line 17
    iput-object p3, p0, Lzn2;->Y:Ljava/lang/CharSequence;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final hasNext()Z
    .locals 10

    .line 1
    iget v0, p0, Lzn2;->W:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    const/4 v3, 0x4

    .line 6
    if-eq v0, v3, :cond_0

    .line 7
    .line 8
    move v0, v2

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move v0, v1

    .line 11
    :goto_0
    invoke-static {v0}, Lpv3;->i(Z)V

    .line 12
    .line 13
    .line 14
    iget v0, p0, Lzn2;->W:I

    .line 15
    .line 16
    invoke-static {v0}, Lc70;->w(I)I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_c

    .line 21
    .line 22
    const/4 v4, 0x2

    .line 23
    if-eq v0, v4, :cond_b

    .line 24
    .line 25
    iput v3, p0, Lzn2;->W:I

    .line 26
    .line 27
    iget v0, p0, Lzn2;->Z:I

    .line 28
    .line 29
    :cond_1
    :goto_1
    iget v3, p0, Lzn2;->Z:I

    .line 30
    .line 31
    const/4 v4, -0x1

    .line 32
    const/4 v5, 0x3

    .line 33
    if-eq v3, v4, :cond_a

    .line 34
    .line 35
    iget-object v6, p0, Lzn2;->b0:Leo2;

    .line 36
    .line 37
    iget-object v6, v6, Leo2;->X:Ljava/lang/Object;

    .line 38
    .line 39
    iget-object v6, p0, Lzn2;->Y:Ljava/lang/CharSequence;

    .line 40
    .line 41
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 42
    .line 43
    .line 44
    move-result v7

    .line 45
    invoke-static {v3, v7}, Lpv3;->f(II)V

    .line 46
    .line 47
    .line 48
    :goto_2
    if-ge v3, v7, :cond_3

    .line 49
    .line 50
    invoke-interface {v6, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 51
    .line 52
    .line 53
    move-result v8

    .line 54
    const/16 v9, 0x2e

    .line 55
    .line 56
    if-ne v8, v9, :cond_2

    .line 57
    .line 58
    move v8, v2

    .line 59
    goto :goto_3

    .line 60
    :cond_2
    move v8, v1

    .line 61
    :goto_3
    if-nez v8, :cond_4

    .line 62
    .line 63
    add-int/lit8 v3, v3, 0x1

    .line 64
    .line 65
    goto :goto_2

    .line 66
    :cond_3
    move v3, v4

    .line 67
    :cond_4
    if-ne v3, v4, :cond_5

    .line 68
    .line 69
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 70
    .line 71
    .line 72
    move-result v3

    .line 73
    iput v4, p0, Lzn2;->Z:I

    .line 74
    .line 75
    move v7, v4

    .line 76
    goto :goto_4

    .line 77
    :cond_5
    add-int/lit8 v7, v3, 0x1

    .line 78
    .line 79
    iput v7, p0, Lzn2;->Z:I

    .line 80
    .line 81
    :goto_4
    if-ne v7, v0, :cond_6

    .line 82
    .line 83
    add-int/lit8 v7, v7, 0x1

    .line 84
    .line 85
    iput v7, p0, Lzn2;->Z:I

    .line 86
    .line 87
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 88
    .line 89
    .line 90
    move-result v3

    .line 91
    if-le v7, v3, :cond_1

    .line 92
    .line 93
    iput v4, p0, Lzn2;->Z:I

    .line 94
    .line 95
    goto :goto_1

    .line 96
    :cond_6
    if-ge v0, v3, :cond_7

    .line 97
    .line 98
    invoke-interface {v6, v0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 99
    .line 100
    .line 101
    add-int/lit8 v7, v3, -0x1

    .line 102
    .line 103
    invoke-interface {v6, v7}, Ljava/lang/CharSequence;->charAt(I)C

    .line 104
    .line 105
    .line 106
    :cond_7
    iget v7, p0, Lzn2;->a0:I

    .line 107
    .line 108
    if-ne v7, v2, :cond_8

    .line 109
    .line 110
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 111
    .line 112
    .line 113
    move-result v3

    .line 114
    iput v4, p0, Lzn2;->Z:I

    .line 115
    .line 116
    if-le v3, v0, :cond_9

    .line 117
    .line 118
    add-int/lit8 v4, v3, -0x1

    .line 119
    .line 120
    invoke-interface {v6, v4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 121
    .line 122
    .line 123
    goto :goto_5

    .line 124
    :cond_8
    sub-int/2addr v7, v2

    .line 125
    iput v7, p0, Lzn2;->a0:I

    .line 126
    .line 127
    :cond_9
    :goto_5
    invoke-interface {v6, v0, v3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    invoke-interface {v0}, Ljava/lang/CharSequence;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v0

    .line 135
    goto :goto_6

    .line 136
    :cond_a
    iput v5, p0, Lzn2;->W:I

    .line 137
    .line 138
    const/4 v0, 0x0

    .line 139
    :goto_6
    iput-object v0, p0, Lzn2;->X:Ljava/lang/String;

    .line 140
    .line 141
    iget v0, p0, Lzn2;->W:I

    .line 142
    .line 143
    if-eq v0, v5, :cond_b

    .line 144
    .line 145
    iput v2, p0, Lzn2;->W:I

    .line 146
    .line 147
    return v2

    .line 148
    :cond_b
    return v1

    .line 149
    :cond_c
    return v2
.end method

.method public final next()Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lzn2;->hasNext()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x2

    .line 8
    iput v0, p0, Lzn2;->W:I

    .line 9
    .line 10
    iget-object v0, p0, Lzn2;->X:Ljava/lang/String;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    iput-object v1, p0, Lzn2;->X:Ljava/lang/String;

    .line 14
    .line 15
    return-object v0

    .line 16
    :cond_0
    invoke-static {}, Lw41;->i()V

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return-object p0
.end method

.method public final remove()V
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/UnsupportedOperationException;-><init>()V

    .line 4
    .line 5
    .line 6
    throw p0
.end method
