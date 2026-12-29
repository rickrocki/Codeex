.class public final Lao;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final G:J

.field public static final H:J

.field public static final synthetic I:I


# instance fields
.field public A:Lj83;

.field public B:Lhz;

.field public C:Ljava/util/Map;

.field public D:Lgo2;

.field public E:Lgo2;

.field public F:Lgo2;

.field public final a:Lps;

.field public final b:Ljs;

.field public final c:Lp70;

.field public final d:Lbx2;

.field public final e:Lnq2;

.field public final f:Leu2;

.field public final g:Laq;

.field public final h:Ltp;

.field public final i:Leq;

.field public final j:Llo;

.field public final k:Laq2;

.field public final l:Lbw;

.field public final m:Lus2;

.field public final n:Lbz;

.field public final o:Lcd0;

.field public final p:Lf21;

.field public final q:Lkn;

.field public final r:Ljava/lang/Object;

.field public s:Z

.field public t:Lgx3;

.field public u:Lvv;

.field public v:Lbs;

.field public w:Lqx2;

.field public x:Lzg1;

.field public final y:Ly40;

.field public final z:Lp30;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/16 v0, 0x2bc

    .line 4
    .line 5
    sget-object v1, Lwi0;->Y:Lwi0;

    .line 6
    .line 7
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 8
    .line 9
    .line 10
    move-result-wide v2

    .line 11
    sput-wide v2, Lao;->G:J

    .line 12
    .line 13
    const/16 v0, 0xc8

    .line 14
    .line 15
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 16
    .line 17
    .line 18
    move-result-wide v0

    .line 19
    sput-wide v0, Lao;->H:J

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Lps;Ljs;Lp70;Lbx2;Lnq2;Leu2;Laq;Ltp;Leq;Llo;Lz40;Laq2;Lbw;Lus2;Lbz;Lcd0;Lf21;Lkn;)V
    .locals 2

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual/range {p15 .. p15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, Lao;->a:Lps;

    .line 38
    .line 39
    iput-object p2, p0, Lao;->b:Ljs;

    .line 40
    .line 41
    iput-object p3, p0, Lao;->c:Lp70;

    .line 42
    .line 43
    iput-object p4, p0, Lao;->d:Lbx2;

    .line 44
    .line 45
    iput-object p5, p0, Lao;->e:Lnq2;

    .line 46
    .line 47
    iput-object p6, p0, Lao;->f:Leu2;

    .line 48
    .line 49
    iput-object p7, p0, Lao;->g:Laq;

    .line 50
    .line 51
    iput-object p8, p0, Lao;->h:Ltp;

    .line 52
    .line 53
    iput-object p9, p0, Lao;->i:Leq;

    .line 54
    .line 55
    iput-object p10, p0, Lao;->j:Llo;

    .line 56
    .line 57
    iput-object p12, p0, Lao;->k:Laq2;

    .line 58
    .line 59
    iput-object p13, p0, Lao;->l:Lbw;

    .line 60
    .line 61
    move-object/from16 p3, p14

    .line 62
    .line 63
    iput-object p3, p0, Lao;->m:Lus2;

    .line 64
    .line 65
    move-object/from16 p3, p15

    .line 66
    .line 67
    iput-object p3, p0, Lao;->n:Lbz;

    .line 68
    .line 69
    move-object/from16 p3, p16

    .line 70
    .line 71
    iput-object p3, p0, Lao;->o:Lcd0;

    .line 72
    .line 73
    move-object/from16 p3, p17

    .line 74
    .line 75
    iput-object p3, p0, Lao;->p:Lf21;

    .line 76
    .line 77
    move-object/from16 p3, p18

    .line 78
    .line 79
    iput-object p3, p0, Lao;->q:Lkn;

    .line 80
    .line 81
    new-instance p3, Ljava/lang/Object;

    .line 82
    .line 83
    invoke-direct {p3}, Ljava/lang/Object;-><init>()V

    .line 84
    .line 85
    .line 86
    iput-object p3, p0, Lao;->r:Ljava/lang/Object;

    .line 87
    .line 88
    const/4 p3, 0x1

    .line 89
    iput-boolean p3, p0, Lao;->s:Z

    .line 90
    .line 91
    sget-object p4, Lrr;->f:Lrr;

    .line 92
    .line 93
    iput-object p4, p0, Lao;->t:Lgx3;

    .line 94
    .line 95
    new-instance p4, Ltv;

    .line 96
    .line 97
    iget-object p5, p2, Ljs;->a:Ljava/lang/String;

    .line 98
    .line 99
    invoke-direct {p4, p5}, Ltv;-><init>(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    iput-object p4, p0, Lao;->u:Lvv;

    .line 103
    .line 104
    iget-object p2, p2, Ljs;->p:Lv40;

    .line 105
    .line 106
    const/4 p4, 0x0

    .line 107
    if-eqz p2, :cond_5

    .line 108
    .line 109
    iget-object p5, p11, Lz40;->a:Ljava/lang/Object;

    .line 110
    .line 111
    monitor-enter p5

    .line 112
    :try_start_0
    iget-object p6, p11, Lz40;->b:Ljava/util/LinkedHashMap;

    .line 113
    .line 114
    invoke-interface {p6, p2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result p6

    .line 118
    if-eqz p6, :cond_4

    .line 119
    .line 120
    iget-object p6, p11, Lz40;->c:Ljava/util/LinkedHashSet;

    .line 121
    .line 122
    invoke-interface {p6, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 123
    .line 124
    .line 125
    iget-object p1, p2, Lv40;->a:Ljava/util/Set;

    .line 126
    .line 127
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 128
    .line 129
    .line 130
    move-result p6

    .line 131
    if-nez p6, :cond_2

    .line 132
    .line 133
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    :cond_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 138
    .line 139
    .line 140
    move-result p6

    .line 141
    if-eqz p6, :cond_2

    .line 142
    .line 143
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p6

    .line 147
    check-cast p6, Lps;

    .line 148
    .line 149
    iget-object v1, p11, Lz40;->c:Ljava/util/LinkedHashSet;

    .line 150
    .line 151
    invoke-interface {v1, p6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    move-result p6

    .line 155
    if-eqz p6, :cond_0

    .line 156
    .line 157
    iget-object p1, p11, Lz40;->b:Ljava/util/LinkedHashMap;

    .line 158
    .line 159
    invoke-virtual {p1, p2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object p1

    .line 163
    if-eqz p1, :cond_1

    .line 164
    .line 165
    check-cast p1, Ly40;

    .line 166
    .line 167
    goto :goto_0

    .line 168
    :cond_1
    const-string p0, "Required value was null."

    .line 169
    .line 170
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 171
    .line 172
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    throw p1

    .line 176
    :cond_2
    iget-object p1, p11, Lz40;->b:Ljava/util/LinkedHashMap;

    .line 177
    .line 178
    invoke-interface {p1, p2}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object p1

    .line 182
    if-eqz p1, :cond_3

    .line 183
    .line 184
    check-cast p1, Ly40;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 185
    .line 186
    :goto_0
    monitor-exit p5

    .line 187
    goto :goto_1

    .line 188
    :cond_3
    :try_start_1
    const-string p0, "Required value was null."

    .line 189
    .line 190
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 191
    .line 192
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    throw p1

    .line 196
    :cond_4
    new-instance p6, Ly40;

    .line 197
    .line 198
    invoke-direct {p6}, Ly40;-><init>()V

    .line 199
    .line 200
    .line 201
    iget-object v1, p11, Lz40;->b:Ljava/util/LinkedHashMap;

    .line 202
    .line 203
    invoke-interface {v1, p2, p6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    iget-object v0, p11, Lz40;->c:Ljava/util/LinkedHashSet;

    .line 207
    .line 208
    iget-object p2, p2, Lv40;->a:Ljava/util/Set;

    .line 209
    .line 210
    invoke-static {p2, p1}, Lwk2;->g(Ljava/util/Set;Ljava/lang/Object;)Ljava/util/LinkedHashSet;

    .line 211
    .line 212
    .line 213
    move-result-object p1

    .line 214
    invoke-interface {v0, p1}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 215
    .line 216
    .line 217
    monitor-exit p5

    .line 218
    move-object p1, p6

    .line 219
    goto :goto_1

    .line 220
    :catchall_0
    move-exception v0

    .line 221
    move-object p0, v0

    .line 222
    monitor-exit p5

    .line 223
    throw p0

    .line 224
    :cond_5
    move-object p1, p4

    .line 225
    :goto_1
    iput-object p1, p0, Lao;->y:Ly40;

    .line 226
    .line 227
    new-instance p1, Lp30;

    .line 228
    .line 229
    invoke-direct {p1}, Lp30;-><init>()V

    .line 230
    .line 231
    .line 232
    iput-object p1, p0, Lao;->z:Lp30;

    .line 233
    .line 234
    iget-object p1, p0, Lao;->c:Lp70;

    .line 235
    .line 236
    new-instance p2, Lxn;

    .line 237
    .line 238
    const/4 p5, 0x0

    .line 239
    invoke-direct {p2, p0, p4, p5}, Lxn;-><init>(Lao;Lq60;B)V

    .line 240
    .line 241
    .line 242
    const/4 p5, 0x3

    .line 243
    invoke-static {p1, p4, p4, p2, p5}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 244
    .line 245
    .line 246
    move-result-object p1

    .line 247
    iput-object p1, p0, Lao;->E:Lgo2;

    .line 248
    .line 249
    iget-object p1, p0, Lao;->c:Lp70;

    .line 250
    .line 251
    new-instance p2, Lxn;

    .line 252
    .line 253
    invoke-direct {p2, p0, p4, p3}, Lxn;-><init>(Lao;Lq60;B)V

    .line 254
    .line 255
    .line 256
    invoke-static {p1, p4, p4, p2, p5}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 257
    .line 258
    .line 259
    move-result-object p1

    .line 260
    iput-object p1, p0, Lao;->F:Lgo2;

    .line 261
    .line 262
    return-void
.end method


# virtual methods
.method public final a(Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p1, Lyn;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lyn;

    .line 7
    .line 8
    iget v1, v0, Lyn;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lyn;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lyn;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lyn;-><init>(Lao;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lyn;->W:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Lyn;->Y:I

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    if-eqz v2, :cond_2

    .line 33
    .line 34
    if-ne v2, v3, :cond_1

    .line 35
    .line 36
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    goto :goto_2

    .line 40
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 41
    .line 42
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    return-object p0

    .line 47
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    const-string p1, "CXCP"

    .line 51
    .line 52
    new-instance v2, Ljava/lang/StringBuilder;

    .line 53
    .line 54
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string v4, "#awaitClosed"

    .line 61
    .line 62
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    invoke-static {p1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 70
    .line 71
    .line 72
    iget-object p1, p0, Lao;->r:Ljava/lang/Object;

    .line 73
    .line 74
    monitor-enter p1

    .line 75
    :try_start_0
    iget-object v2, p0, Lao;->t:Lgx3;

    .line 76
    .line 77
    sget-object v4, Lrr;->a:Lrr;

    .line 78
    .line 79
    invoke-virtual {v2, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    if-eqz v2, :cond_3

    .line 84
    .line 85
    const-string v0, "CXCP"

    .line 86
    .line 87
    new-instance v1, Ljava/lang/StringBuilder;

    .line 88
    .line 89
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string p0, "#awaitClosed: Controller is already closed."

    .line 96
    .line 97
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 105
    .line 106
    .line 107
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_3
    iget-object v2, p0, Lao;->t:Lgx3;

    .line 111
    .line 112
    sget-object v4, Lrr;->b:Lrr;

    .line 113
    .line 114
    invoke-virtual {v2, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    move-result v2

    .line 118
    if-nez v2, :cond_4

    .line 119
    .line 120
    const-string v0, "CXCP"

    .line 121
    .line 122
    new-instance v1, Ljava/lang/StringBuilder;

    .line 123
    .line 124
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string p0, "#awaitClosed: Controller isn\'t closing!"

    .line 131
    .line 132
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object p0

    .line 139
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 140
    .line 141
    .line 142
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 143
    .line 144
    :goto_1
    monitor-exit p1

    .line 145
    return-object p0

    .line 146
    :cond_4
    monitor-exit p1

    .line 147
    iget-object p0, p0, Lao;->z:Lp30;

    .line 148
    .line 149
    iput v3, v0, Lyn;->Y:I

    .line 150
    .line 151
    invoke-virtual {p0, v0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    if-ne p0, v1, :cond_5

    .line 156
    .line 157
    return-object v1

    .line 158
    :cond_5
    :goto_2
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 159
    .line 160
    return-object p0

    .line 161
    :catchall_0
    move-exception p0

    .line 162
    monitor-exit p1

    .line 163
    throw p0
.end method

.method public final b(Lhz;Lj83;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lao;->i:Leq;

    .line 2
    .line 3
    iget-object v1, p0, Lao;->a:Lps;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v2, v0, Leq;->b:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v2

    .line 11
    :try_start_0
    iget-object v3, v0, Leq;->e:Ljava/util/LinkedHashSet;

    .line 12
    .line 13
    invoke-interface {v3, v1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    iget-object v1, v0, Leq;->e:Ljava/util/LinkedHashSet;

    .line 17
    .line 18
    invoke-interface {v1}, Ljava/util/Set;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    const/4 v3, 0x0

    .line 23
    const/4 v4, 0x3

    .line 24
    const/4 v5, 0x0

    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    iget-object v1, v0, Leq;->d:Ljava/util/LinkedHashSet;

    .line 28
    .line 29
    invoke-interface {v1}, Ljava/util/Set;->isEmpty()Z

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    iget-object v1, v0, Leq;->a:Lbx2;

    .line 36
    .line 37
    iget-object v1, v1, Lbx2;->a:Ln60;

    .line 38
    .line 39
    new-instance v6, Ldq;

    .line 40
    .line 41
    invoke-direct {v6, v0, v5, v3}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 42
    .line 43
    .line 44
    invoke-static {v1, v5, v5, v6, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    .line 46
    .line 47
    :cond_0
    monitor-exit v2

    .line 48
    iget-object v0, p0, Lao;->c:Lp70;

    .line 49
    .line 50
    new-instance v1, Llc;

    .line 51
    .line 52
    const/4 v2, 0x2

    .line 53
    invoke-direct {v1, p1, p2, v5, v2}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 54
    .line 55
    .line 56
    invoke-static {v0, v5, v5, v1, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    iget-object p2, p0, Lao;->t:Lgx3;

    .line 61
    .line 62
    sget-object v0, Lrr;->b:Lrr;

    .line 63
    .line 64
    invoke-virtual {p2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    if-eqz p2, :cond_1

    .line 69
    .line 70
    new-instance p2, Lvn;

    .line 71
    .line 72
    invoke-direct {p2, p0, v3}, Lvn;-><init>(Lao;B)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p1, p2}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 76
    .line 77
    .line 78
    :cond_1
    return-void

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v2

    .line 81
    throw p0
.end method

.method public final c()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lao;->t:Lgx3;

    .line 2
    .line 3
    sget-object v1, Lrr;->b:Lrr;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lao;->t:Lgx3;

    .line 12
    .line 13
    sget-object v0, Lrr;->a:Lrr;

    .line 14
    .line 15
    invoke-virtual {p0, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x1

    .line 24
    return p0
.end method

.method public final d(Lvv;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lao;->r:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0}, Lao;->c()Z

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-nez v1, :cond_3

    .line 9
    .line 10
    instance-of v1, p1, Lrv;

    .line 11
    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    iput-object p1, p0, Lao;->u:Lvv;

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    instance-of v1, p1, Ltv;

    .line 18
    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    iput-object p1, p0, Lao;->u:Lvv;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    instance-of p1, p1, Lsv;

    .line 25
    .line 26
    if-eqz p1, :cond_2

    .line 27
    .line 28
    iget-object p1, p0, Lao;->f:Leu2;

    .line 29
    .line 30
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 34
    .line 35
    .line 36
    move-result-wide v1

    .line 37
    new-instance p1, Lqx2;

    .line 38
    .line 39
    invoke-direct {p1, v1, v2}, Lqx2;-><init>(J)V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Lao;->w:Lqx2;

    .line 43
    .line 44
    :cond_2
    :goto_0
    invoke-virtual {p0}, Lao;->g()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    .line 46
    .line 47
    :cond_3
    monitor-exit v0

    .line 48
    return-void

    .line 49
    :catchall_0
    move-exception p0

    .line 50
    monitor-exit v0

    .line 51
    throw p0
.end method

.method public final e()V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Lao;->c()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    const-string v1, "CXCP"

    .line 10
    .line 11
    new-instance v2, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v3, "Ignoring start(): "

    .line 14
    .line 15
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, " is already closed"

    .line 22
    .line 23
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    iget-object v1, v0, Lao;->t:Lgx3;

    .line 35
    .line 36
    sget-object v2, Lrr;->e:Lrr;

    .line 37
    .line 38
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eqz v1, :cond_1

    .line 43
    .line 44
    const-string v1, "CXCP"

    .line 45
    .line 46
    new-instance v2, Ljava/lang/StringBuilder;

    .line 47
    .line 48
    const-string v3, "Ignoring start(): "

    .line 49
    .line 50
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string v0, " is already started"

    .line 57
    .line 58
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-static {v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_1
    iget-object v1, v0, Lao;->i:Leq;

    .line 70
    .line 71
    iget-object v3, v0, Lao;->a:Lps;

    .line 72
    .line 73
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    iget-object v4, v1, Leq;->b:Ljava/lang/Object;

    .line 77
    .line 78
    monitor-enter v4

    .line 79
    :try_start_0
    iget-object v1, v1, Leq;->e:Ljava/util/LinkedHashSet;

    .line 80
    .line 81
    invoke-interface {v1, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 82
    .line 83
    .line 84
    monitor-exit v4

    .line 85
    const/4 v1, 0x0

    .line 86
    iput-object v1, v0, Lao;->v:Lbs;

    .line 87
    .line 88
    iget-object v3, v0, Lao;->b:Ljs;

    .line 89
    .line 90
    iget-object v4, v3, Ljs;->a:Ljava/lang/String;

    .line 91
    .line 92
    iget-object v3, v3, Ljs;->p:Lv40;

    .line 93
    .line 94
    if-eqz v3, :cond_2

    .line 95
    .line 96
    iget-object v3, v3, Lv40;->b:Ljava/util/Set;

    .line 97
    .line 98
    goto :goto_0

    .line 99
    :cond_2
    new-instance v3, Lws;

    .line 100
    .line 101
    invoke-direct {v3, v4}, Lws;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-static {v3}, Lwk2;->j(Ljava/lang/Object;)Ljava/util/Set;

    .line 105
    .line 106
    .line 107
    move-result-object v3

    .line 108
    :goto_0
    iget-object v5, v0, Lao;->h:Ltp;

    .line 109
    .line 110
    new-instance v6, Lws;

    .line 111
    .line 112
    invoke-direct {v6, v4}, Lws;-><init>(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    invoke-static {v3, v6}, Lwk2;->g(Ljava/util/Set;Ljava/lang/Object;)Ljava/util/LinkedHashSet;

    .line 116
    .line 117
    .line 118
    move-result-object v3

    .line 119
    invoke-static {v3}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 120
    .line 121
    .line 122
    move-result-object v3

    .line 123
    iget-object v6, v0, Lao;->p:Lf21;

    .line 124
    .line 125
    new-instance v7, Lvn;

    .line 126
    .line 127
    const/4 v8, 0x1

    .line 128
    invoke-direct {v7, v0, v8}, Lvn;-><init>(Lao;B)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 135
    .line 136
    .line 137
    new-instance v8, Lj83;

    .line 138
    .line 139
    iget-object v9, v5, Ltp;->e:Ln60;

    .line 140
    .line 141
    invoke-direct {v8, v4, v6, v9}, Lj83;-><init>(Ljava/lang/String;Lf21;Ln60;)V

    .line 142
    .line 143
    .line 144
    iget-object v5, v5, Ltp;->f:Ll8;

    .line 145
    .line 146
    new-instance v9, Lvd2;

    .line 147
    .line 148
    invoke-direct {v9, v8, v3, v6, v7}, Lvd2;-><init>(Lj83;Ljava/util/List;Lf21;Lvn;)V

    .line 149
    .line 150
    .line 151
    iget-object v3, v5, Ll8;->a0:Ljava/lang/Object;

    .line 152
    .line 153
    check-cast v3, Lkl;

    .line 154
    .line 155
    invoke-interface {v3, v9}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    move-result-object v3

    .line 159
    instance-of v3, v3, Lj00;

    .line 160
    .line 161
    if-eqz v3, :cond_3

    .line 162
    .line 163
    const-string v3, "CXCP"

    .line 164
    .line 165
    invoke-static {v4}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v4

    .line 169
    new-instance v5, Ljava/lang/StringBuilder;

    .line 170
    .line 171
    const-string v7, "Camera open request failed for "

    .line 172
    .line 173
    invoke-direct {v5, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 177
    .line 178
    .line 179
    const-string v4, "!"

    .line 180
    .line 181
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 182
    .line 183
    .line 184
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v4

    .line 188
    invoke-static {v3, v4}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 189
    .line 190
    .line 191
    new-instance v3, Lj21;

    .line 192
    .line 193
    const/16 v4, 0xc

    .line 194
    .line 195
    const/4 v5, 0x0

    .line 196
    invoke-direct {v3, v4, v5}, Lj21;-><init>(IZ)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {v6, v3}, Lf21;->a(Lj21;)V

    .line 200
    .line 201
    .line 202
    move-object v8, v1

    .line 203
    :cond_3
    if-nez v8, :cond_4

    .line 204
    .line 205
    const-string v1, "CXCP"

    .line 206
    .line 207
    new-instance v2, Ljava/lang/StringBuilder;

    .line 208
    .line 209
    const-string v3, "Failed to start "

    .line 210
    .line 211
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 212
    .line 213
    .line 214
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    const-string v0, ": Open request submission failed"

    .line 218
    .line 219
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 220
    .line 221
    .line 222
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v0

    .line 226
    invoke-static {v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 227
    .line 228
    .line 229
    return-void

    .line 230
    :cond_4
    iget-object v3, v0, Lao;->A:Lj83;

    .line 231
    .line 232
    if-nez v3, :cond_8

    .line 233
    .line 234
    iget-object v3, v0, Lao;->B:Lhz;

    .line 235
    .line 236
    if-nez v3, :cond_7

    .line 237
    .line 238
    iput-object v8, v0, Lao;->A:Lj83;

    .line 239
    .line 240
    new-instance v9, Lhz;

    .line 241
    .line 242
    iget-object v10, v0, Lao;->p:Lf21;

    .line 243
    .line 244
    iget-object v11, v0, Lao;->n:Lbz;

    .line 245
    .line 246
    iget-object v12, v0, Lao;->o:Lcd0;

    .line 247
    .line 248
    iget-object v13, v0, Lao;->l:Lbw;

    .line 249
    .line 250
    iget-object v14, v0, Lao;->f:Leu2;

    .line 251
    .line 252
    iget-object v3, v0, Lao;->b:Ljs;

    .line 253
    .line 254
    iget-object v15, v3, Ljs;->n:Lls;

    .line 255
    .line 256
    iget-object v3, v0, Lao;->y:Ly40;

    .line 257
    .line 258
    iget-object v4, v0, Lao;->k:Laq2;

    .line 259
    .line 260
    iget-object v5, v0, Lao;->e:Lnq2;

    .line 261
    .line 262
    iget-object v6, v0, Lao;->d:Lbx2;

    .line 263
    .line 264
    iget-object v7, v0, Lao;->c:Lp70;

    .line 265
    .line 266
    move-object/from16 v16, v3

    .line 267
    .line 268
    move-object/from16 v17, v4

    .line 269
    .line 270
    move-object/from16 v18, v5

    .line 271
    .line 272
    move-object/from16 v19, v6

    .line 273
    .line 274
    move-object/from16 v20, v7

    .line 275
    .line 276
    invoke-direct/range {v9 .. v20}, Lhz;-><init>(Lf21;Lbz;Lcd0;Lbw;Leu2;Lls;Ly40;Laq2;Lnq2;Lbx2;Lp70;)V

    .line 277
    .line 278
    .line 279
    iput-object v9, v0, Lao;->B:Lhz;

    .line 280
    .line 281
    iget-object v3, v0, Lao;->C:Ljava/util/Map;

    .line 282
    .line 283
    if-eqz v3, :cond_5

    .line 284
    .line 285
    invoke-virtual {v9, v3}, Lhz;->j(Ljava/util/Map;)V

    .line 286
    .line 287
    .line 288
    :cond_5
    iput-object v2, v0, Lao;->t:Lgx3;

    .line 289
    .line 290
    const-string v2, "CXCP"

    .line 291
    .line 292
    new-instance v3, Ljava/lang/StringBuilder;

    .line 293
    .line 294
    const-string v4, "Started "

    .line 295
    .line 296
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 300
    .line 301
    .line 302
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object v3

    .line 306
    invoke-static {v2, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 307
    .line 308
    .line 309
    iget-object v2, v0, Lao;->D:Lgo2;

    .line 310
    .line 311
    if-eqz v2, :cond_6

    .line 312
    .line 313
    invoke-virtual {v2, v1}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 314
    .line 315
    .line 316
    :cond_6
    iget-object v2, v0, Lao;->c:Lp70;

    .line 317
    .line 318
    new-instance v3, Lxn;

    .line 319
    .line 320
    const/4 v4, 0x2

    .line 321
    invoke-direct {v3, v0, v1, v4}, Lxn;-><init>(Lao;Lq60;B)V

    .line 322
    .line 323
    .line 324
    const/4 v4, 0x3

    .line 325
    invoke-static {v2, v1, v1, v3, v4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 326
    .line 327
    .line 328
    move-result-object v1

    .line 329
    iput-object v1, v0, Lao;->D:Lgo2;

    .line 330
    .line 331
    return-void

    .line 332
    :cond_7
    const-string v0, "Check failed."

    .line 333
    .line 334
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 335
    .line 336
    .line 337
    return-void

    .line 338
    :cond_8
    const-string v0, "Check failed."

    .line 339
    .line 340
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 341
    .line 342
    .line 343
    return-void

    .line 344
    :catchall_0
    move-exception v0

    .line 345
    monitor-exit v4

    .line 346
    throw v0
.end method

.method public final f()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lao;->c()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const-string v1, "Ignoring stop(): "

    .line 6
    .line 7
    const-string v2, "CXCP"

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string p0, " is already closed"

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-static {v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_0
    iget-object v0, p0, Lao;->t:Lgx3;

    .line 33
    .line 34
    sget-object v3, Lrr;->g:Lrr;

    .line 35
    .line 36
    invoke-virtual {v0, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    if-nez v0, :cond_1

    .line 41
    .line 42
    iget-object v0, p0, Lao;->t:Lgx3;

    .line 43
    .line 44
    sget-object v4, Lrr;->f:Lrr;

    .line 45
    .line 46
    invoke-virtual {v0, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-nez v0, :cond_1

    .line 51
    .line 52
    iget-object v0, p0, Lao;->A:Lj83;

    .line 53
    .line 54
    iget-object v1, p0, Lao;->B:Lhz;

    .line 55
    .line 56
    const/4 v4, 0x0

    .line 57
    iput-object v4, p0, Lao;->A:Lj83;

    .line 58
    .line 59
    iput-object v4, p0, Lao;->B:Lhz;

    .line 60
    .line 61
    iput-object v3, p0, Lao;->t:Lgx3;

    .line 62
    .line 63
    new-instance v3, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    const-string v4, "Stopping "

    .line 66
    .line 67
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v3

    .line 77
    invoke-static {v2, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 78
    .line 79
    .line 80
    invoke-virtual {p0, v1, v0}, Lao;->b(Lhz;Lj83;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 85
    .line 86
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    const-string p0, " already stopping or stopped"

    .line 93
    .line 94
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    invoke-static {v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 102
    .line 103
    .line 104
    return-void
.end method

.method public final g()V
    .locals 11

    .line 1
    iget-object v0, p0, Lao;->f:Leu2;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    iget-object v2, p0, Lao;->t:Lgx3;

    .line 11
    .line 12
    iget-object v3, p0, Lao;->v:Lbs;

    .line 13
    .line 14
    iget-object v4, p0, Lao;->u:Lvv;

    .line 15
    .line 16
    iget-object v5, p0, Lao;->w:Lqx2;

    .line 17
    .line 18
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    instance-of v4, v4, Lrv;

    .line 22
    .line 23
    const/4 v6, 0x3

    .line 24
    const/4 v7, 0x0

    .line 25
    const/4 v8, 0x1

    .line 26
    if-eqz v4, :cond_1

    .line 27
    .line 28
    if-eqz v3, :cond_0

    .line 29
    .line 30
    iget v4, v3, Lbs;->a:I

    .line 31
    .line 32
    if-eq v4, v6, :cond_1

    .line 33
    .line 34
    :cond_0
    move v4, v8

    .line 35
    goto :goto_0

    .line 36
    :cond_1
    move v4, v7

    .line 37
    :goto_0
    if-eqz v5, :cond_2

    .line 38
    .line 39
    iget-wide v9, v5, Lqx2;->a:J

    .line 40
    .line 41
    sget-object v5, Lti0;->X:La24;

    .line 42
    .line 43
    sub-long/2addr v0, v9

    .line 44
    sget-object v5, Lwi0;->X:Lwi0;

    .line 45
    .line 46
    invoke-static {v0, v1, v5}, Lrz3;->g(JLwi0;)J

    .line 47
    .line 48
    .line 49
    move-result-wide v0

    .line 50
    sget-wide v9, Lao;->H:J

    .line 51
    .line 52
    invoke-static {v0, v1, v9, v10}, Lti0;->c(JJ)I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-lez v0, :cond_3

    .line 57
    .line 58
    :cond_2
    move v8, v7

    .line 59
    :cond_3
    sget-object v0, Lrr;->c:Lrr;

    .line 60
    .line 61
    invoke-virtual {v2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    if-eqz v0, :cond_4

    .line 66
    .line 67
    if-nez v4, :cond_6

    .line 68
    .line 69
    if-nez v8, :cond_6

    .line 70
    .line 71
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 72
    .line 73
    const/16 v1, 0x1d

    .line 74
    .line 75
    if-gt v1, v0, :cond_9

    .line 76
    .line 77
    const/16 v1, 0x21

    .line 78
    .line 79
    if-ge v0, v1, :cond_9

    .line 80
    .line 81
    const-string v0, "CXCP"

    .line 82
    .line 83
    const-string v1, "Quirk for multi-resume activated: Kicking off restart."

    .line 84
    .line 85
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 86
    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_4
    sget-object v0, Lrr;->d:Lrr;

    .line 90
    .line 91
    invoke-virtual {v2, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v0

    .line 95
    if-eqz v0, :cond_9

    .line 96
    .line 97
    if-eqz v4, :cond_9

    .line 98
    .line 99
    if-eqz v3, :cond_5

    .line 100
    .line 101
    iget v0, v3, Lbs;->a:I

    .line 102
    .line 103
    const/16 v1, 0x9

    .line 104
    .line 105
    if-eq v0, v1, :cond_9

    .line 106
    .line 107
    :cond_5
    if-eqz v3, :cond_6

    .line 108
    .line 109
    iget v0, v3, Lbs;->a:I

    .line 110
    .line 111
    const/16 v1, 0x8

    .line 112
    .line 113
    if-eq v0, v1, :cond_9

    .line 114
    .line 115
    :cond_6
    :goto_1
    iget-object v0, p0, Lao;->b:Ljs;

    .line 116
    .line 117
    iget-object v0, v0, Ljs;->n:Lls;

    .line 118
    .line 119
    iget-boolean v0, v0, Lls;->f:Z

    .line 120
    .line 121
    if-eqz v0, :cond_7

    .line 122
    .line 123
    sget-wide v0, Lao;->G:J

    .line 124
    .line 125
    goto :goto_2

    .line 126
    :cond_7
    sget-object v0, Lti0;->X:La24;

    .line 127
    .line 128
    sget-object v0, Lwi0;->Y:Lwi0;

    .line 129
    .line 130
    invoke-static {v7, v0}, Lrz3;->f(ILwi0;)J

    .line 131
    .line 132
    .line 133
    move-result-wide v0

    .line 134
    :goto_2
    iget-object v2, p0, Lao;->x:Lzg1;

    .line 135
    .line 136
    const/4 v3, 0x0

    .line 137
    if-eqz v2, :cond_8

    .line 138
    .line 139
    invoke-interface {v2, v3}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 140
    .line 141
    .line 142
    :cond_8
    new-instance v2, Lzn;

    .line 143
    .line 144
    invoke-direct {v2, v0, v1, p0, v3}, Lzn;-><init>(JLao;Lq60;)V

    .line 145
    .line 146
    .line 147
    iget-object v0, p0, Lao;->c:Lp70;

    .line 148
    .line 149
    invoke-static {v0, v3, v3, v2, v6}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    iput-object v0, p0, Lao;->x:Lzg1;

    .line 154
    .line 155
    :cond_9
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Camera2CameraController("

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lao;->a:Lps;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p0, ")"

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
