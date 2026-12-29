.class public final Lhs;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lmj3;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lmj3;

    .line 5
    .line 6
    const/16 v1, 0x10

    .line 7
    .line 8
    invoke-direct {v0, v1}, Lmj3;-><init>(B)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lhs;->a:Lmj3;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final a(Landroid/content/Context;Lzd;Lyu;JLuw;Ltk2;)Lag;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, -0x1

    .line 5
    .line 6
    cmp-long v0, p4, v0

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const/4 p4, 0x0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object v0, Lti0;->X:La24;

    .line 13
    .line 14
    sget-object v0, Lwi0;->Y:Lwi0;

    .line 15
    .line 16
    invoke-static {p4, p5, v0}, Lrz3;->g(JLwi0;)J

    .line 17
    .line 18
    .line 19
    move-result-wide p4

    .line 20
    new-instance v0, Lti0;

    .line 21
    .line 22
    invoke-direct {v0, p4, p5}, Lti0;-><init>(J)V

    .line 23
    .line 24
    .line 25
    move-object p4, v0

    .line 26
    :goto_0
    new-instance p5, Lgs;

    .line 27
    .line 28
    invoke-direct {p5, p0, p1, p2, p4}, Lgs;-><init>(Lhs;Landroid/content/Context;Lzd;Lti0;)V

    .line 29
    .line 30
    .line 31
    new-instance p4, Lxt2;

    .line 32
    .line 33
    invoke-direct {p4, p5}, Lxt2;-><init>(Lsy0;)V

    .line 34
    .line 35
    .line 36
    new-instance v3, Lag;

    .line 37
    .line 38
    if-nez p6, :cond_1

    .line 39
    .line 40
    new-instance p5, Lxp;

    .line 41
    .line 42
    const/4 p6, 0x1

    .line 43
    invoke-direct {p5, p6}, Lxp;-><init>(B)V

    .line 44
    .line 45
    .line 46
    new-instance p6, Luw;

    .line 47
    .line 48
    iget-object p5, p5, Lxp;->X:Lcu1;

    .line 49
    .line 50
    invoke-static {p5}, Li02;->d(Lb50;)Li02;

    .line 51
    .line 52
    .line 53
    move-result-object p5

    .line 54
    invoke-direct {p6, p5}, Luw;-><init>(Li02;)V

    .line 55
    .line 56
    .line 57
    :cond_1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 67
    .line 68
    .line 69
    iput-object p4, v3, Lag;->a:Ljava/lang/Object;

    .line 70
    .line 71
    iput-object p3, v3, Lag;->b:Ljava/lang/Object;

    .line 72
    .line 73
    iput-object p7, v3, Lag;->c:Ljava/lang/Object;

    .line 74
    .line 75
    iput-object p6, v3, Lag;->d:Ljava/lang/Object;

    .line 76
    .line 77
    new-instance p3, Lvr;

    .line 78
    .line 79
    invoke-virtual {p4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object p5

    .line 83
    check-cast p5, Lyt;

    .line 84
    .line 85
    invoke-virtual {p4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p4

    .line 89
    check-cast p4, Lyt;

    .line 90
    .line 91
    invoke-virtual {p4}, Lyt;->b()Las;

    .line 92
    .line 93
    .line 94
    move-result-object p4

    .line 95
    invoke-direct {p3, p5, p4}, Lvr;-><init>(Lyt;Las;)V

    .line 96
    .line 97
    .line 98
    iput-object p3, v3, Lag;->e:Ljava/lang/Object;

    .line 99
    .line 100
    new-instance v0, Lgs;

    .line 101
    .line 102
    const/4 v5, 0x0

    .line 103
    iget-object v4, p0, Lhs;->a:Lmj3;

    .line 104
    .line 105
    move-object v1, p1

    .line 106
    move-object v2, p2

    .line 107
    invoke-direct/range {v0 .. v5}, Lgs;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 108
    .line 109
    .line 110
    new-instance p0, Lxt2;

    .line 111
    .line 112
    invoke-direct {p0, v0}, Lxt2;-><init>(Lsy0;)V

    .line 113
    .line 114
    .line 115
    iput-object p0, v3, Lag;->g:Ljava/lang/Object;

    .line 116
    .line 117
    sget-object p1, Lyk0;->W:Lyk0;

    .line 118
    .line 119
    iput-object p1, v3, Lag;->h:Ljava/lang/Object;

    .line 120
    .line 121
    new-instance p1, Ljava/lang/Object;

    .line 122
    .line 123
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 124
    .line 125
    .line 126
    iput-object p1, v3, Lag;->i:Ljava/lang/Object;

    .line 127
    .line 128
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 129
    .line 130
    const/4 p2, 0x0

    .line 131
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 132
    .line 133
    .line 134
    iput-object p1, v3, Lag;->j:Ljava/lang/Object;

    .line 135
    .line 136
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object p0

    .line 140
    check-cast p0, La90;

    .line 141
    .line 142
    invoke-virtual {p0}, La90;->a()Las;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    invoke-virtual {p0}, Las;->a()Ljava/util/ArrayList;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    if-eqz p0, :cond_2

    .line 151
    .line 152
    new-instance p1, Ljava/util/ArrayList;

    .line 153
    .line 154
    const/16 p3, 0xa

    .line 155
    .line 156
    invoke-static {p0, p3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 157
    .line 158
    .line 159
    move-result p3

    .line 160
    invoke-direct {p1, p3}, Ljava/util/ArrayList;-><init>(I)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 164
    .line 165
    .line 166
    move-result p3

    .line 167
    :goto_1
    if-ge p2, p3, :cond_3

    .line 168
    .line 169
    invoke-virtual {p0, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object p4

    .line 173
    add-int/lit8 p2, p2, 0x1

    .line 174
    .line 175
    check-cast p4, Lws;

    .line 176
    .line 177
    iget-object p4, p4, Lws;->a:Ljava/lang/String;

    .line 178
    .line 179
    invoke-virtual {p1, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 180
    .line 181
    .line 182
    goto :goto_1

    .line 183
    :cond_2
    sget-object p1, Lvk0;->W:Lvk0;

    .line 184
    .line 185
    :cond_3
    new-instance p0, Lxz2;

    .line 186
    .line 187
    iget-object p2, v3, Lag;->a:Ljava/lang/Object;

    .line 188
    .line 189
    check-cast p2, Lxt2;

    .line 190
    .line 191
    invoke-virtual {p2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object p2

    .line 195
    check-cast p2, Lyt;

    .line 196
    .line 197
    invoke-virtual {p2}, Lyt;->b()Las;

    .line 198
    .line 199
    .line 200
    move-result-object p2

    .line 201
    invoke-virtual {p2}, Las;->d()Lkn;

    .line 202
    .line 203
    .line 204
    move-result-object p2

    .line 205
    iget-object p2, p2, Lkn;->b:Lzo;

    .line 206
    .line 207
    iget-object p2, p2, Lzo;->l:Lcb2;

    .line 208
    .line 209
    iget-object p3, v2, Lzd;->a:Ljava/util/concurrent/Executor;

    .line 210
    .line 211
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    invoke-static {p3}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 215
    .line 216
    .line 217
    move-result-object p3

    .line 218
    invoke-static {p3}, Lyy3;->a(Lg70;)Ln60;

    .line 219
    .line 220
    .line 221
    move-result-object p3

    .line 222
    invoke-direct {p0, p2, p3, p1, v1}, Lxz2;-><init>(Lcb2;Ln60;Ljava/util/List;Landroid/content/Context;)V

    .line 223
    .line 224
    .line 225
    iput-object p0, v3, Lag;->f:Ljava/lang/Object;

    .line 226
    .line 227
    invoke-virtual {v3, p1}, Lag;->e(Ljava/util/List;)V

    .line 228
    .line 229
    .line 230
    return-object v3
.end method
