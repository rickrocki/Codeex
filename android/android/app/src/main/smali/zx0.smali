.class public final Lzx0;
.super Lg8;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm02;


# instance fields
.field public final c:I

.field public final d:I

.field public final e:Lwb;

.field public final f:Lwb;

.field public final g:Lyb;

.field public final synthetic h:Lby0;


# direct methods
.method public constructor <init>(Lby0;IILwb;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lzx0;->h:Lby0;

    .line 2
    .line 3
    invoke-direct {p0}, Lg8;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p2, p0, Lzx0;->c:I

    .line 7
    .line 8
    iput p3, p0, Lzx0;->d:I

    .line 9
    .line 10
    iput-object p4, p0, Lzx0;->e:Lwb;

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    invoke-static {p1}, Lfv3;->b(I)Lwb;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    iput-object p1, p0, Lzx0;->f:Lwb;

    .line 18
    .line 19
    const/4 p1, 0x0

    .line 20
    invoke-static {p1}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    iput-object p1, p0, Lzx0;->g:Lyb;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final g(Ljava/lang/Object;)V
    .locals 5

    .line 1
    sget-object v0, Lay0;->Z:Lay0;

    .line 2
    .line 3
    instance-of v1, p1, Lt02;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    move-object v3, p1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move-object v3, v2

    .line 11
    :goto_0
    check-cast v3, Lq02;

    .line 12
    .line 13
    const/4 v4, 0x1

    .line 14
    if-eqz v3, :cond_4

    .line 15
    .line 16
    instance-of p1, v3, Lil2;

    .line 17
    .line 18
    if-eqz p1, :cond_1

    .line 19
    .line 20
    check-cast v3, Lil2;

    .line 21
    .line 22
    invoke-static {v3}, Lil2;->d(Lil2;)Lil2;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    goto :goto_1

    .line 27
    :cond_1
    const-class p1, Lil2;

    .line 28
    .line 29
    invoke-interface {v3, p1}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    check-cast p1, Lil2;

    .line 34
    .line 35
    if-eqz p1, :cond_2

    .line 36
    .line 37
    invoke-static {p1}, Lil2;->d(Lil2;)Lil2;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    goto :goto_1

    .line 42
    :cond_2
    new-instance p1, Lhi2;

    .line 43
    .line 44
    invoke-direct {p1, v3}, Lhi2;-><init>(Lq02;)V

    .line 45
    .line 46
    .line 47
    new-instance v1, Lil2;

    .line 48
    .line 49
    invoke-direct {v1, v3, p1, v2}, Lil2;-><init>(Lq02;Lhi2;Lsy0;)V

    .line 50
    .line 51
    .line 52
    move-object p1, v1

    .line 53
    :goto_1
    iget-object v1, p0, Lg8;->b:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v1, Lp30;

    .line 56
    .line 57
    new-instance v2, Ls02;

    .line 58
    .line 59
    invoke-direct {v2, p1}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v1, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-eqz v1, :cond_3

    .line 67
    .line 68
    const-class v1, Lry2;

    .line 69
    .line 70
    invoke-virtual {p1, v1}, Lil2;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    invoke-static {p1}, Lo50;->u(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    goto :goto_3

    .line 78
    :cond_3
    invoke-virtual {p1}, Lil2;->close()V

    .line 79
    .line 80
    .line 81
    goto :goto_3

    .line 82
    :cond_4
    iget-object v2, p0, Lg8;->b:Ljava/lang/Object;

    .line 83
    .line 84
    check-cast v2, Lp30;

    .line 85
    .line 86
    if-nez v1, :cond_5

    .line 87
    .line 88
    move p1, v4

    .line 89
    goto :goto_2

    .line 90
    :cond_5
    check-cast p1, Lt02;

    .line 91
    .line 92
    iget-byte p1, p1, Lt02;->a:B

    .line 93
    .line 94
    :goto_2
    new-instance v1, Lt02;

    .line 95
    .line 96
    invoke-direct {v1, p1}, Lt02;-><init>(I)V

    .line 97
    .line 98
    .line 99
    new-instance p1, Ls02;

    .line 100
    .line 101
    invoke-direct {p1, v1}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v2, p1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    :goto_3
    iget-object p1, p0, Lzx0;->e:Lwb;

    .line 108
    .line 109
    sget-object v1, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 110
    .line 111
    invoke-virtual {v1, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I

    .line 112
    .line 113
    .line 114
    move-result p1

    .line 115
    if-nez p1, :cond_b

    .line 116
    .line 117
    iget-object p1, p0, Lzx0;->h:Lby0;

    .line 118
    .line 119
    iget-object p1, p1, Lby0;->j:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 120
    .line 121
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 126
    .line 127
    .line 128
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 129
    .line 130
    .line 131
    move-result v2

    .line 132
    if-nez v2, :cond_a

    .line 133
    .line 134
    iget-object p0, p0, Lzx0;->h:Lby0;

    .line 135
    .line 136
    iget-object p1, p0, Lby0;->i:Lwb;

    .line 137
    .line 138
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v1, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    if-nez p1, :cond_b

    .line 146
    .line 147
    iget-object v1, p0, Lby0;->h:Lyb;

    .line 148
    .line 149
    :cond_6
    iget-object p1, v1, Lyb;->a:Ljava/lang/Object;

    .line 150
    .line 151
    move-object v2, p1

    .line 152
    check-cast v2, Lay0;

    .line 153
    .line 154
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    if-eqz v3, :cond_8

    .line 159
    .line 160
    if-ne v3, v4, :cond_7

    .line 161
    .line 162
    move-object v2, v0

    .line 163
    goto :goto_4

    .line 164
    :cond_7
    const-string p1, "! State is "

    .line 165
    .line 166
    const-string v0, " "

    .line 167
    .line 168
    const-string v1, "Unexpected frame state for "

    .line 169
    .line 170
    invoke-static {v1, p0, p1, v2, v0}, Lkk;->o(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 171
    .line 172
    .line 173
    return-void

    .line 174
    :cond_8
    sget-object v2, Lay0;->Y:Lay0;

    .line 175
    .line 176
    :goto_4
    invoke-virtual {v1, p1, v2}, Lyb;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    move-result p1

    .line 180
    if-eqz p1, :cond_6

    .line 181
    .line 182
    iget-object p1, p0, Lby0;->j:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 183
    .line 184
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 189
    .line 190
    .line 191
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 192
    .line 193
    .line 194
    move-result v1

    .line 195
    if-nez v1, :cond_9

    .line 196
    .line 197
    if-ne v2, v0, :cond_b

    .line 198
    .line 199
    iget-object p0, p0, Lby0;->j:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 200
    .line 201
    invoke-virtual {p0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 202
    .line 203
    .line 204
    move-result-object p0

    .line 205
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    .line 207
    .line 208
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 209
    .line 210
    .line 211
    move-result p1

    .line 212
    if-eqz p1, :cond_b

    .line 213
    .line 214
    invoke-static {p0}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 215
    .line 216
    .line 217
    move-result-object p0

    .line 218
    throw p0

    .line 219
    :cond_9
    invoke-static {p1}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 220
    .line 221
    .line 222
    move-result-object p0

    .line 223
    throw p0

    .line 224
    :cond_a
    invoke-static {p1}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 225
    .line 226
    .line 227
    move-result-object p0

    .line 228
    throw p0

    .line 229
    :cond_b
    return-void
.end method
