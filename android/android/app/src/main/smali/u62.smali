.class public final Lu62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:B

.field public b:I

.field public c:I

.field public d:I

.field public e:I

.field public f:I

.field public g:Z

.field public final h:Ll01;


# direct methods
.method public constructor <init>(Ll01;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lu62;->h:Ll01;

    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    iput p1, p0, Lu62;->c:I

    .line 8
    .line 9
    iput p1, p0, Lu62;->b:I

    .line 10
    .line 11
    iput p1, p0, Lu62;->d:I

    .line 12
    .line 13
    iput p1, p0, Lu62;->f:I

    .line 14
    .line 15
    iput p1, p0, Lu62;->e:I

    .line 16
    .line 17
    iput-byte p1, p0, Lu62;->a:B

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a(Ln32;)Z
    .locals 11

    .line 1
    iget v0, p0, Lu62;->e:I

    .line 2
    .line 3
    :goto_0
    :try_start_0
    iget-byte v1, p0, Lu62;->a:B

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x6

    .line 7
    const/4 v4, 0x1

    .line 8
    if-eq v1, v3, :cond_12

    .line 9
    .line 10
    invoke-virtual {p1}, Ln32;->read()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    const/4 v5, -0x1

    .line 15
    if-eq v1, v5, :cond_12

    .line 16
    .line 17
    iget v5, p0, Lu62;->c:I

    .line 18
    .line 19
    add-int/lit8 v6, v5, 0x1

    .line 20
    .line 21
    iput v6, p0, Lu62;->c:I

    .line 22
    .line 23
    iget-boolean v6, p0, Lu62;->g:Z

    .line 24
    .line 25
    if-eqz v6, :cond_0

    .line 26
    .line 27
    iput-byte v3, p0, Lu62;->a:B

    .line 28
    .line 29
    iput-boolean v2, p0, Lu62;->g:Z

    .line 30
    .line 31
    return v2

    .line 32
    :cond_0
    iget-byte v6, p0, Lu62;->a:B

    .line 33
    .line 34
    const/16 v7, 0xff

    .line 35
    .line 36
    if-eqz v6, :cond_f

    .line 37
    .line 38
    const/16 v8, 0xd8

    .line 39
    .line 40
    const/4 v9, 0x2

    .line 41
    if-eq v6, v4, :cond_d

    .line 42
    .line 43
    const/4 v3, 0x3

    .line 44
    if-eq v6, v9, :cond_c

    .line 45
    .line 46
    const/4 v10, 0x4

    .line 47
    if-eq v6, v3, :cond_3

    .line 48
    .line 49
    const/4 v3, 0x5

    .line 50
    if-eq v6, v10, :cond_2

    .line 51
    .line 52
    if-eq v6, v3, :cond_1

    .line 53
    .line 54
    invoke-static {v2}, Llv3;->f(Z)V

    .line 55
    .line 56
    .line 57
    goto/16 :goto_1

    .line 58
    .line 59
    :cond_1
    iget v2, p0, Lu62;->b:I

    .line 60
    .line 61
    shl-int/lit8 v2, v2, 0x8

    .line 62
    .line 63
    add-int/2addr v2, v1

    .line 64
    sub-int/2addr v2, v9

    .line 65
    int-to-long v3, v2

    .line 66
    invoke-static {p1, v3, v4}, Lwx3;->b(Ln32;J)V

    .line 67
    .line 68
    .line 69
    iget v3, p0, Lu62;->c:I

    .line 70
    .line 71
    add-int/2addr v3, v2

    .line 72
    iput v3, p0, Lu62;->c:I

    .line 73
    .line 74
    iput-byte v9, p0, Lu62;->a:B

    .line 75
    .line 76
    goto/16 :goto_1

    .line 77
    .line 78
    :cond_2
    iput-byte v3, p0, Lu62;->a:B

    .line 79
    .line 80
    goto :goto_1

    .line 81
    :cond_3
    if-ne v1, v7, :cond_4

    .line 82
    .line 83
    iput-byte v3, p0, Lu62;->a:B

    .line 84
    .line 85
    goto :goto_1

    .line 86
    :cond_4
    if-nez v1, :cond_5

    .line 87
    .line 88
    iput-byte v9, p0, Lu62;->a:B

    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_5
    const/16 v2, 0xd9

    .line 92
    .line 93
    if-ne v1, v2, :cond_7

    .line 94
    .line 95
    iput-boolean v4, p0, Lu62;->g:Z

    .line 96
    .line 97
    add-int/lit8 v5, v5, -0x1

    .line 98
    .line 99
    iget v2, p0, Lu62;->d:I

    .line 100
    .line 101
    if-lez v2, :cond_6

    .line 102
    .line 103
    iput v5, p0, Lu62;->f:I

    .line 104
    .line 105
    :cond_6
    add-int/lit8 v3, v2, 0x1

    .line 106
    .line 107
    iput v3, p0, Lu62;->d:I

    .line 108
    .line 109
    iput v2, p0, Lu62;->e:I

    .line 110
    .line 111
    iput-byte v9, p0, Lu62;->a:B

    .line 112
    .line 113
    goto :goto_1

    .line 114
    :cond_7
    const/16 v3, 0xda

    .line 115
    .line 116
    if-ne v1, v3, :cond_9

    .line 117
    .line 118
    add-int/lit8 v5, v5, -0x1

    .line 119
    .line 120
    iget v3, p0, Lu62;->d:I

    .line 121
    .line 122
    if-lez v3, :cond_8

    .line 123
    .line 124
    iput v5, p0, Lu62;->f:I

    .line 125
    .line 126
    :cond_8
    add-int/lit8 v5, v3, 0x1

    .line 127
    .line 128
    iput v5, p0, Lu62;->d:I

    .line 129
    .line 130
    iput v3, p0, Lu62;->e:I

    .line 131
    .line 132
    :cond_9
    if-eq v1, v4, :cond_b

    .line 133
    .line 134
    const/16 v3, 0xd0

    .line 135
    .line 136
    if-lt v1, v3, :cond_a

    .line 137
    .line 138
    const/16 v3, 0xd7

    .line 139
    .line 140
    if-le v1, v3, :cond_b

    .line 141
    .line 142
    :cond_a
    if-eq v1, v2, :cond_b

    .line 143
    .line 144
    if-eq v1, v8, :cond_b

    .line 145
    .line 146
    iput-byte v10, p0, Lu62;->a:B

    .line 147
    .line 148
    goto :goto_1

    .line 149
    :cond_b
    iput-byte v9, p0, Lu62;->a:B

    .line 150
    .line 151
    goto :goto_1

    .line 152
    :cond_c
    if-ne v1, v7, :cond_11

    .line 153
    .line 154
    iput-byte v3, p0, Lu62;->a:B

    .line 155
    .line 156
    goto :goto_1

    .line 157
    :cond_d
    if-ne v1, v8, :cond_e

    .line 158
    .line 159
    iput-byte v9, p0, Lu62;->a:B

    .line 160
    .line 161
    goto :goto_1

    .line 162
    :cond_e
    iput-byte v3, p0, Lu62;->a:B

    .line 163
    .line 164
    goto :goto_1

    .line 165
    :cond_f
    if-ne v1, v7, :cond_10

    .line 166
    .line 167
    iput-byte v4, p0, Lu62;->a:B

    .line 168
    .line 169
    goto :goto_1

    .line 170
    :cond_10
    iput-byte v3, p0, Lu62;->a:B

    .line 171
    .line 172
    :cond_11
    :goto_1
    iput v1, p0, Lu62;->b:I
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 173
    .line 174
    goto/16 :goto_0

    .line 175
    .line 176
    :cond_12
    iget-byte p1, p0, Lu62;->a:B

    .line 177
    .line 178
    if-eq p1, v3, :cond_13

    .line 179
    .line 180
    iget p0, p0, Lu62;->e:I

    .line 181
    .line 182
    if-eq p0, v0, :cond_13

    .line 183
    .line 184
    return v4

    .line 185
    :cond_13
    return v2

    .line 186
    :catch_0
    move-exception p0

    .line 187
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 188
    .line 189
    .line 190
    const/4 p0, 0x0

    .line 191
    throw p0
.end method

.method public final b(Ldl0;)Z
    .locals 3

    .line 1
    iget-byte v0, p0, Lu62;->a:B

    .line 2
    .line 3
    const/4 v1, 0x6

    .line 4
    if-eq v0, v1, :cond_0

    .line 5
    .line 6
    invoke-virtual {p1}, Ldl0;->p()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iget v1, p0, Lu62;->c:I

    .line 11
    .line 12
    if-gt v0, v1, :cond_1

    .line 13
    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return p0

    .line 16
    :cond_1
    new-instance v0, Ln32;

    .line 17
    .line 18
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    const/16 v1, 0x4000

    .line 26
    .line 27
    iget-object v2, p0, Lu62;->h:Ll01;

    .line 28
    .line 29
    invoke-virtual {v2, v1}, Lrh;->get(I)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    check-cast v1, [B

    .line 34
    .line 35
    invoke-direct {v0, p1, v1, v2}, Ln32;-><init>(Ljava/io/InputStream;[BLke2;)V

    .line 36
    .line 37
    .line 38
    :try_start_0
    iget p1, p0, Lu62;->c:I

    .line 39
    .line 40
    int-to-long v1, p1

    .line 41
    invoke-static {v0, v1, v2}, Lwx3;->b(Ln32;J)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0, v0}, Lu62;->a(Ln32;)Z

    .line 45
    .line 46
    .line 47
    move-result p0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    invoke-static {v0}, Ly10;->a(Ljava/io/InputStream;)V

    .line 49
    .line 50
    .line 51
    return p0

    .line 52
    :catch_0
    move-exception p0

    .line 53
    :try_start_1
    invoke-static {p0}, Lpy3;->d(Ljava/lang/Throwable;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 58
    :catchall_0
    move-exception p0

    .line 59
    invoke-static {v0}, Ly10;->a(Ljava/io/InputStream;)V

    .line 60
    .line 61
    .line 62
    throw p0
.end method
