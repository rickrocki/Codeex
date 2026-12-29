.class public final Lkj2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lww;
.implements Lw83;


# static fields
.field public static final synthetic b0:J


# instance fields
.field public final W:Lg70;

.field public X:Ljava/util/ArrayList;

.field public Y:Ljava/lang/Object;

.field public Z:I

.field public a0:Ljava/lang/Object;

.field private volatile synthetic state$volatile:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    const-class v1, Lkj2;

    .line 4
    .line 5
    const-string v2, "state$volatile"

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v0, v1}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    sput-wide v0, Lkj2;->b0:J

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>(Lg70;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lkj2;->W:Lg70;

    .line 5
    .line 6
    sget-object p1, Lri3;->a:Lou0;

    .line 7
    .line 8
    iput-object p1, p0, Lkj2;->state$volatile:Ljava/lang/Object;

    .line 9
    .line 10
    new-instance p1, Ljava/util/ArrayList;

    .line 11
    .line 12
    const/4 v0, 0x2

    .line 13
    invoke-direct {p1, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 17
    .line 18
    const/4 p1, -0x1

    .line 19
    iput p1, p0, Lkj2;->Z:I

    .line 20
    .line 21
    sget-object p1, Lri3;->d:Lou0;

    .line 22
    .line 23
    iput-object p1, p0, Lkj2;->a0:Ljava/lang/Object;

    .line 24
    .line 25
    return-void
.end method

.method public static c(Lkj2;Ls60;)Ljava/lang/Object;
    .locals 3

    .line 1
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    sget-wide v1, Lkj2;->b0:J

    .line 4
    .line 5
    invoke-virtual {v0, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    instance-of v0, v0, Lij2;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lkj2;->b(Ls60;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    invoke-virtual {p0, p1}, Lkj2;->d(Ls60;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method


# virtual methods
.method public final a(Lfj2;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkj2;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    iput p2, p0, Lkj2;->Z:I

    .line 4
    .line 5
    return-void
.end method

.method public final b(Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    sget-wide v1, Lkj2;->b0:J

    .line 4
    .line 5
    invoke-virtual {v0, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast v0, Lij2;

    .line 13
    .line 14
    iget-object v3, v0, Lij2;->d:Ljava/lang/Object;

    .line 15
    .line 16
    iget-object v4, p0, Lkj2;->a0:Ljava/lang/Object;

    .line 17
    .line 18
    iget-object v5, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 19
    .line 20
    if-eqz v5, :cond_2

    .line 21
    .line 22
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 23
    .line 24
    .line 25
    move-result v6

    .line 26
    const/4 v7, 0x0

    .line 27
    :cond_0
    :goto_0
    if-ge v7, v6, :cond_1

    .line 28
    .line 29
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v8

    .line 33
    add-int/lit8 v7, v7, 0x1

    .line 34
    .line 35
    check-cast v8, Lij2;

    .line 36
    .line 37
    if-eq v8, v0, :cond_0

    .line 38
    .line 39
    invoke-virtual {v8}, Lij2;->b()V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    sget-object v5, Lri3;->b:Lou0;

    .line 44
    .line 45
    sget-object v6, Lfb;->a:Lsun/misc/Unsafe;

    .line 46
    .line 47
    invoke-virtual {v6, p0, v1, v2, v5}, Lsun/misc/Unsafe;->putObjectVolatile(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    sget-object v1, Lri3;->d:Lou0;

    .line 51
    .line 52
    iput-object v1, p0, Lkj2;->a0:Ljava/lang/Object;

    .line 53
    .line 54
    const/4 v1, 0x0

    .line 55
    iput-object v1, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 56
    .line 57
    :cond_2
    iget-object p0, v0, Lij2;->c:Lkotlin/jvm/functions/Function3;

    .line 58
    .line 59
    iget-object v1, v0, Lij2;->a:Ljava/lang/Object;

    .line 60
    .line 61
    invoke-interface {p0, v1, v3, v4}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    iget-object v0, v0, Lij2;->e:Lht2;

    .line 66
    .line 67
    sget-object v1, Lri3;->e:Lou0;

    .line 68
    .line 69
    if-ne v3, v1, :cond_3

    .line 70
    .line 71
    check-cast v0, Lkotlin/jvm/functions/Function1;

    .line 72
    .line 73
    invoke-interface {v0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0

    .line 78
    :cond_3
    check-cast v0, Lkotlin/jvm/functions/Function2;

    .line 79
    .line 80
    invoke-interface {v0, p0, p1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    return-object p0
.end method

.method public final d(Ls60;)Ljava/lang/Object;
    .locals 15

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    instance-of v2, v0, Ljj2;

    .line 4
    .line 5
    if-eqz v2, :cond_0

    .line 6
    .line 7
    move-object v2, v0

    .line 8
    check-cast v2, Ljj2;

    .line 9
    .line 10
    iget v3, v2, Ljj2;->Z:I

    .line 11
    .line 12
    const/high16 v4, -0x80000000

    .line 13
    .line 14
    and-int v5, v3, v4

    .line 15
    .line 16
    if-eqz v5, :cond_0

    .line 17
    .line 18
    sub-int/2addr v3, v4

    .line 19
    iput v3, v2, Ljj2;->Z:I

    .line 20
    .line 21
    :goto_0
    move-object v6, v2

    .line 22
    goto :goto_1

    .line 23
    :cond_0
    new-instance v2, Ljj2;

    .line 24
    .line 25
    invoke-direct {v2, p0, v0}, Ljj2;-><init>(Lkj2;Ls60;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :goto_1
    iget-object v0, v6, Ljj2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v6, Ljj2;->Z:I

    .line 32
    .line 33
    sget-object v7, Lq70;->W:Lq70;

    .line 34
    .line 35
    const/4 v8, 0x0

    .line 36
    const/4 v9, 0x2

    .line 37
    const/4 v10, 0x1

    .line 38
    if-eqz v2, :cond_3

    .line 39
    .line 40
    if-eq v2, v10, :cond_2

    .line 41
    .line 42
    if-ne v2, v9, :cond_1

    .line 43
    .line 44
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return-object v0

    .line 48
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 49
    .line 50
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-object v8

    .line 54
    :cond_2
    iget-object v1, v6, Ljj2;->W:Lkj2;

    .line 55
    .line 56
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    goto/16 :goto_6

    .line 60
    .line 61
    :cond_3
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    iput-object p0, v6, Ljj2;->W:Lkj2;

    .line 65
    .line 66
    iput v10, v6, Ljj2;->Z:I

    .line 67
    .line 68
    new-instance v5, Lzw;

    .line 69
    .line 70
    invoke-static {v6}, Lvh3;->b(Lq60;)Lq60;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-direct {v5, v10, v0}, Lzw;-><init>(ILq60;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v5}, Lzw;->t()V

    .line 78
    .line 79
    .line 80
    :goto_2
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 81
    .line 82
    sget-wide v11, Lkj2;->b0:J

    .line 83
    .line 84
    invoke-virtual {v0, p0, v11, v12}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    sget-object v13, Ln13;->a:Ln13;

    .line 89
    .line 90
    move-object v0, v5

    .line 91
    sget-object v5, Lri3;->a:Lou0;

    .line 92
    .line 93
    if-ne v4, v5, :cond_5

    .line 94
    .line 95
    move-object v5, v0

    .line 96
    :goto_3
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 97
    .line 98
    sget-wide v2, Lkj2;->b0:J

    .line 99
    .line 100
    move-object v1, p0

    .line 101
    invoke-virtual/range {v0 .. v5}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    move-result v2

    .line 105
    move-object v14, v5

    .line 106
    if-eqz v2, :cond_4

    .line 107
    .line 108
    invoke-virtual {v14, p0}, Lzw;->w(Lqw1;)V

    .line 109
    .line 110
    .line 111
    goto :goto_5

    .line 112
    :cond_4
    invoke-virtual {v0, p0, v11, v12}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    if-ne v0, v4, :cond_8

    .line 117
    .line 118
    move-object v5, v14

    .line 119
    goto :goto_3

    .line 120
    :cond_5
    move-object v14, v0

    .line 121
    instance-of v0, v4, Ljava/util/List;

    .line 122
    .line 123
    if-eqz v0, :cond_9

    .line 124
    .line 125
    :cond_6
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 126
    .line 127
    sget-wide v2, Lkj2;->b0:J

    .line 128
    .line 129
    move-object v1, p0

    .line 130
    invoke-virtual/range {v0 .. v5}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    move-result v2

    .line 134
    if-eqz v2, :cond_7

    .line 135
    .line 136
    check-cast v4, Ljava/lang/Iterable;

    .line 137
    .line 138
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    :goto_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 143
    .line 144
    .line 145
    move-result v2

    .line 146
    if-eqz v2, :cond_8

    .line 147
    .line 148
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v2

    .line 152
    invoke-virtual {p0, v2}, Lkj2;->e(Ljava/lang/Object;)Lij2;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    iput-object v8, v2, Lij2;->g:Ljava/lang/Object;

    .line 160
    .line 161
    const/4 v3, -0x1

    .line 162
    iput v3, v2, Lij2;->h:I

    .line 163
    .line 164
    invoke-virtual {p0, v2, v10}, Lkj2;->h(Lij2;Z)V

    .line 165
    .line 166
    .line 167
    goto :goto_4

    .line 168
    :cond_7
    invoke-virtual {v0, p0, v11, v12}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    if-eq v0, v4, :cond_6

    .line 173
    .line 174
    :cond_8
    move-object v5, v14

    .line 175
    goto :goto_2

    .line 176
    :cond_9
    instance-of v0, v4, Lij2;

    .line 177
    .line 178
    if-eqz v0, :cond_d

    .line 179
    .line 180
    check-cast v4, Lij2;

    .line 181
    .line 182
    iget-object v0, p0, Lkj2;->a0:Ljava/lang/Object;

    .line 183
    .line 184
    invoke-virtual {v4, p0, v0}, Lij2;->a(Lkj2;Ljava/lang/Object;)Lkotlin/jvm/functions/Function3;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    invoke-virtual {v14, v13, v0}, Lzw;->c(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)V

    .line 189
    .line 190
    .line 191
    :goto_5
    invoke-virtual {v14}, Lzw;->r()Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    if-ne v0, v7, :cond_a

    .line 196
    .line 197
    move-object v13, v0

    .line 198
    :cond_a
    if-eq v13, v7, :cond_b

    .line 199
    .line 200
    move-object v1, p0

    .line 201
    :goto_6
    iput-object v8, v6, Ljj2;->W:Lkj2;

    .line 202
    .line 203
    iput v9, v6, Ljj2;->Z:I

    .line 204
    .line 205
    invoke-virtual {v1, v6}, Lkj2;->b(Ls60;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v0

    .line 209
    if-ne v0, v7, :cond_c

    .line 210
    .line 211
    :cond_b
    return-object v7

    .line 212
    :cond_c
    return-object v0

    .line 213
    :cond_d
    const-string v0, "unexpected state: "

    .line 214
    .line 215
    invoke-static {v4, v0}, Lkk;->m(Ljava/lang/Object;Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    return-object v8
.end method

.method public final e(Ljava/lang/Object;)Lij2;
    .locals 5

    .line 1
    iget-object p0, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-nez p0, :cond_0

    .line 5
    .line 6
    return-object v0

    .line 7
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const/4 v2, 0x0

    .line 12
    :cond_1
    if-ge v2, v1, :cond_2

    .line 13
    .line 14
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    add-int/lit8 v2, v2, 0x1

    .line 19
    .line 20
    move-object v4, v3

    .line 21
    check-cast v4, Lij2;

    .line 22
    .line 23
    iget-object v4, v4, Lij2;->a:Ljava/lang/Object;

    .line 24
    .line 25
    if-ne v4, p1, :cond_1

    .line 26
    .line 27
    move-object v0, v3

    .line 28
    :cond_2
    check-cast v0, Lij2;

    .line 29
    .line 30
    if-eqz v0, :cond_3

    .line 31
    .line 32
    return-object v0

    .line 33
    :cond_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 34
    .line 35
    new-instance v0, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v1, "Clause with object "

    .line 38
    .line 39
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string p1, " is not found"

    .line 46
    .line 47
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    throw p0
.end method

.method public final f(Lpe;Lkotlin/jvm/functions/Function2;)V
    .locals 8

    .line 1
    new-instance v0, Lij2;

    .line 2
    .line 3
    iget-object v2, p1, Lpe;->W:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v1, p1, Lpe;->X:Ljava/lang/Object;

    .line 6
    .line 7
    move-object v3, v1

    .line 8
    check-cast v3, Lkotlin/jvm/functions/Function3;

    .line 9
    .line 10
    iget-object v1, p1, Lpe;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    move-object v4, v1

    .line 13
    check-cast v4, Lkotlin/jvm/functions/Function3;

    .line 14
    .line 15
    iget-object p1, p1, Lpe;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    move-object v7, p1

    .line 18
    check-cast v7, Ldl;

    .line 19
    .line 20
    move-object v6, p2

    .line 21
    check-cast v6, Lht2;

    .line 22
    .line 23
    const/4 v5, 0x0

    .line 24
    move-object v1, p0

    .line 25
    invoke-direct/range {v0 .. v7}, Lij2;-><init>(Lkj2;Ljava/lang/Object;Lkotlin/jvm/functions/Function3;Lkotlin/jvm/functions/Function3;Ljava/lang/Object;Lht2;Ldl;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    invoke-virtual {v1, v0, p0}, Lkj2;->h(Lij2;Z)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public final g(Ltl0;Lkotlin/jvm/functions/Function1;)V
    .locals 8

    .line 1
    new-instance v0, Lij2;

    .line 2
    .line 3
    iget-object v1, p1, Ltl0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    move-object v2, v1

    .line 6
    check-cast v2, Loh1;

    .line 7
    .line 8
    iget-object p1, p1, Ltl0;->Y:Ljava/lang/Object;

    .line 9
    .line 10
    move-object v3, p1

    .line 11
    check-cast v3, Lkotlin/jvm/functions/Function3;

    .line 12
    .line 13
    const/4 v7, 0x0

    .line 14
    move-object v6, p2

    .line 15
    check-cast v6, Lht2;

    .line 16
    .line 17
    sget-object v4, Llj2;->W:Llj2;

    .line 18
    .line 19
    sget-object v5, Lri3;->e:Lou0;

    .line 20
    .line 21
    move-object v1, p0

    .line 22
    invoke-direct/range {v0 .. v7}, Lij2;-><init>(Lkj2;Ljava/lang/Object;Lkotlin/jvm/functions/Function3;Lkotlin/jvm/functions/Function3;Ljava/lang/Object;Lht2;Ldl;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    invoke-virtual {v1, v0, p0}, Lkj2;->h(Lij2;Z)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final h(Lij2;Z)V
    .locals 7

    .line 1
    iget-object v0, p1, Lij2;->a:Ljava/lang/Object;

    .line 2
    .line 3
    sget-object v1, Lfb;->a:Lsun/misc/Unsafe;

    .line 4
    .line 5
    sget-wide v2, Lkj2;->b0:J

    .line 6
    .line 7
    invoke-virtual {v1, p0, v2, v3}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    instance-of v1, v1, Lij2;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    if-nez p2, :cond_2

    .line 17
    .line 18
    iget-object v1, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    if-nez v4, :cond_2

    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    const/4 v5, 0x0

    .line 34
    :cond_1
    if-ge v5, v4, :cond_2

    .line 35
    .line 36
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v6

    .line 40
    add-int/lit8 v5, v5, 0x1

    .line 41
    .line 42
    check-cast v6, Lij2;

    .line 43
    .line 44
    iget-object v6, v6, Lij2;->a:Ljava/lang/Object;

    .line 45
    .line 46
    if-ne v6, v0, :cond_1

    .line 47
    .line 48
    const-string p0, "Cannot use select clauses on the same object: "

    .line 49
    .line 50
    invoke-static {v0, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_2
    iget-object v1, p1, Lij2;->b:Lkotlin/jvm/functions/Function3;

    .line 55
    .line 56
    iget-object v4, p1, Lij2;->d:Ljava/lang/Object;

    .line 57
    .line 58
    invoke-interface {v1, v0, p0, v4}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    iget-object v0, p0, Lkj2;->a0:Ljava/lang/Object;

    .line 62
    .line 63
    sget-object v1, Lri3;->d:Lou0;

    .line 64
    .line 65
    if-ne v0, v1, :cond_4

    .line 66
    .line 67
    if-nez p2, :cond_3

    .line 68
    .line 69
    iget-object p2, p0, Lkj2;->X:Ljava/util/ArrayList;

    .line 70
    .line 71
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    invoke-virtual {p2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    :cond_3
    iget-object p2, p0, Lkj2;->Y:Ljava/lang/Object;

    .line 78
    .line 79
    iput-object p2, p1, Lij2;->g:Ljava/lang/Object;

    .line 80
    .line 81
    iget p2, p0, Lkj2;->Z:I

    .line 82
    .line 83
    iput p2, p1, Lij2;->h:I

    .line 84
    .line 85
    const/4 p1, 0x0

    .line 86
    iput-object p1, p0, Lkj2;->Y:Ljava/lang/Object;

    .line 87
    .line 88
    const/4 p1, -0x1

    .line 89
    iput p1, p0, Lkj2;->Z:I

    .line 90
    .line 91
    return-void

    .line 92
    :cond_4
    sget-object p2, Lfb;->a:Lsun/misc/Unsafe;

    .line 93
    .line 94
    invoke-virtual {p2, p0, v2, v3, p1}, Lsun/misc/Unsafe;->putObjectVolatile(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    return-void
.end method

.method public final i(Ljava/lang/Object;Ljava/lang/Object;)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lkj2;->j(Ljava/lang/Object;Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final invoke(Ljava/lang/Throwable;)V
    .locals 8

    .line 1
    :goto_0
    sget-object p1, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    sget-wide v0, Lkj2;->b0:J

    .line 4
    .line 5
    invoke-virtual {p1, p0, v0, v1}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v6

    .line 9
    sget-object p1, Lri3;->b:Lou0;

    .line 10
    .line 11
    if-eq v6, p1, :cond_0

    .line 12
    .line 13
    :goto_1
    sget-object v2, Lfb;->a:Lsun/misc/Unsafe;

    .line 14
    .line 15
    sget-wide v4, Lkj2;->b0:J

    .line 16
    .line 17
    sget-object v7, Lri3;->c:Lou0;

    .line 18
    .line 19
    move-object v3, p0

    .line 20
    invoke-virtual/range {v2 .. v7}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_3

    .line 25
    .line 26
    iget-object p0, v3, Lkj2;->X:Ljava/util/ArrayList;

    .line 27
    .line 28
    if-nez p0, :cond_1

    .line 29
    .line 30
    :cond_0
    return-void

    .line 31
    :cond_1
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    const/4 v0, 0x0

    .line 36
    :goto_2
    if-ge v0, p1, :cond_2

    .line 37
    .line 38
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    add-int/lit8 v0, v0, 0x1

    .line 43
    .line 44
    check-cast v1, Lij2;

    .line 45
    .line 46
    invoke-virtual {v1}, Lij2;->b()V

    .line 47
    .line 48
    .line 49
    goto :goto_2

    .line 50
    :cond_2
    sget-object p0, Lri3;->d:Lou0;

    .line 51
    .line 52
    iput-object p0, v3, Lkj2;->a0:Ljava/lang/Object;

    .line 53
    .line 54
    const/4 p0, 0x0

    .line 55
    iput-object p0, v3, Lkj2;->X:Ljava/util/ArrayList;

    .line 56
    .line 57
    return-void

    .line 58
    :cond_3
    invoke-virtual {v2, v3, v0, v1}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    if-eq p0, v6, :cond_4

    .line 63
    .line 64
    move-object p0, v3

    .line 65
    goto :goto_0

    .line 66
    :cond_4
    move-object p0, v3

    .line 67
    goto :goto_1
.end method

.method public final j(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 11

    .line 1
    :cond_0
    :goto_0
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    sget-wide v1, Lkj2;->b0:J

    .line 4
    .line 5
    invoke-virtual {v0, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v7

    .line 9
    instance-of v0, v7, Lyw;

    .line 10
    .line 11
    const/4 v9, 0x0

    .line 12
    const/4 v10, 0x2

    .line 13
    if-eqz v0, :cond_3

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lkj2;->e(Ljava/lang/Object;)Lij2;

    .line 16
    .line 17
    .line 18
    move-result-object v8

    .line 19
    if-eqz v8, :cond_0

    .line 20
    .line 21
    invoke-virtual {v8, p0, p2}, Lij2;->a(Lkj2;Ljava/lang/Object;)Lkotlin/jvm/functions/Function3;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    :goto_1
    sget-object v3, Lfb;->a:Lsun/misc/Unsafe;

    .line 26
    .line 27
    sget-wide v5, Lkj2;->b0:J

    .line 28
    .line 29
    move-object v4, p0

    .line 30
    invoke-virtual/range {v3 .. v8}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    if-eqz p0, :cond_2

    .line 35
    .line 36
    check-cast v7, Lyw;

    .line 37
    .line 38
    iput-object p2, v4, Lkj2;->a0:Ljava/lang/Object;

    .line 39
    .line 40
    sget-object p0, Ln13;->a:Ln13;

    .line 41
    .line 42
    invoke-interface {v7, p0, v0}, Lyw;->b(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)Lou0;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-nez p0, :cond_1

    .line 47
    .line 48
    sget-object p0, Lri3;->d:Lou0;

    .line 49
    .line 50
    iput-object p0, v4, Lkj2;->a0:Ljava/lang/Object;

    .line 51
    .line 52
    return v10

    .line 53
    :cond_1
    invoke-interface {v7, p0}, Lyw;->i(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    return v9

    .line 57
    :cond_2
    invoke-virtual {v3, v4, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    if-ne p0, v7, :cond_a

    .line 62
    .line 63
    move-object p0, v4

    .line 64
    goto :goto_1

    .line 65
    :cond_3
    move-object v4, p0

    .line 66
    sget-object p0, Lri3;->b:Lou0;

    .line 67
    .line 68
    invoke-static {v7, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    if-nez p0, :cond_c

    .line 73
    .line 74
    instance-of p0, v7, Lij2;

    .line 75
    .line 76
    if-nez p0, :cond_c

    .line 77
    .line 78
    sget-object p0, Lri3;->c:Lou0;

    .line 79
    .line 80
    invoke-static {v7, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    if-eqz p0, :cond_4

    .line 85
    .line 86
    return v10

    .line 87
    :cond_4
    sget-object p0, Lri3;->a:Lou0;

    .line 88
    .line 89
    invoke-static {v7, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    if-eqz p0, :cond_6

    .line 94
    .line 95
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 96
    .line 97
    .line 98
    move-result-object v8

    .line 99
    :cond_5
    sget-object v3, Lfb;->a:Lsun/misc/Unsafe;

    .line 100
    .line 101
    sget-wide v5, Lkj2;->b0:J

    .line 102
    .line 103
    invoke-virtual/range {v3 .. v8}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    if-nez p0, :cond_8

    .line 108
    .line 109
    invoke-virtual {v3, v4, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    if-eq p0, v7, :cond_5

    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_6
    instance-of p0, v7, Ljava/util/List;

    .line 117
    .line 118
    if-eqz p0, :cond_b

    .line 119
    .line 120
    move-object p0, v7

    .line 121
    check-cast p0, Ljava/util/Collection;

    .line 122
    .line 123
    invoke-static {p1, p0}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 124
    .line 125
    .line 126
    move-result-object v8

    .line 127
    :cond_7
    sget-object v3, Lfb;->a:Lsun/misc/Unsafe;

    .line 128
    .line 129
    sget-wide v5, Lkj2;->b0:J

    .line 130
    .line 131
    invoke-virtual/range {v3 .. v8}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result p0

    .line 135
    if-eqz p0, :cond_9

    .line 136
    .line 137
    :cond_8
    const/4 p0, 0x1

    .line 138
    return p0

    .line 139
    :cond_9
    invoke-virtual {v3, v4, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    move-result-object p0

    .line 143
    if-eq p0, v7, :cond_7

    .line 144
    .line 145
    :cond_a
    :goto_2
    move-object p0, v4

    .line 146
    goto/16 :goto_0

    .line 147
    .line 148
    :cond_b
    const-string p0, "Unexpected state: "

    .line 149
    .line 150
    invoke-static {v7, p0}, Lkk;->m(Ljava/lang/Object;Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    return v9

    .line 154
    :cond_c
    const/4 p0, 0x3

    .line 155
    return p0
.end method
