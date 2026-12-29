.class public final Lfv0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final A:Z

.field public final B:I

.field public final C:I

.field public final D:Z

.field public E:I

.field public final a:Ljava/lang/String;

.field public final b:Lvc2;

.field public final c:Ljava/lang/String;

.field public final d:I

.field public final e:I

.field public final f:I

.field public final g:Ljava/lang/String;

.field public final h:Ljava/lang/String;

.field public final i:I

.field public final j:I

.field public final k:Ljava/util/List;

.field public final l:J

.field public final m:I

.field public final n:I

.field public final o:I

.field public final p:I

.field public final q:F

.field public final r:I

.field public final s:F

.field public final t:I

.field public final u:Ly20;

.field public final v:I

.field public final w:I

.field public final x:I

.field public final y:I

.field public final z:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lev0;

    .line 2
    .line 3
    invoke-direct {v0}, Lev0;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lfv0;

    .line 7
    .line 8
    invoke-direct {v1, v0}, Lfv0;-><init>(Lev0;)V

    .line 9
    .line 10
    .line 11
    sget-object v0, Li43;->a:Ljava/util/HashMap;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Lev0;)V
    .locals 6

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lev0;->a:Ljava/lang/String;

    .line 5
    .line 6
    iput-object v0, p0, Lfv0;->a:Ljava/lang/String;

    .line 7
    .line 8
    iget-object v0, p1, Lev0;->c:Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {v0}, Li43;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lfv0;->c:Ljava/lang/String;

    .line 15
    .line 16
    iget-object v1, p1, Lev0;->b:Lvc2;

    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/util/AbstractCollection;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/util/AbstractCollection;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    const/4 v3, 0x0

    .line 26
    const/4 v4, 0x0

    .line 27
    if-nez v2, :cond_2

    .line 28
    .line 29
    iput-object v1, p0, Lfv0;->b:Lvc2;

    .line 30
    .line 31
    invoke-virtual {v1, v4}, Lzd1;->k(I)Lxd1;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    :cond_0
    invoke-virtual {v2}, Lxd1;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    if-eqz v5, :cond_1

    .line 40
    .line 41
    invoke-virtual {v2}, Lxd1;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    check-cast v5, Lck1;

    .line 46
    .line 47
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    invoke-static {v3, v0}, Landroid/text/TextUtils;->equals(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Z

    .line 51
    .line 52
    .line 53
    move-result v5

    .line 54
    if-eqz v5, :cond_0

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    invoke-virtual {v1, v4}, Lvc2;->get(I)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    check-cast v0, Lck1;

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_2
    invoke-virtual {v1}, Ljava/util/AbstractCollection;->isEmpty()Z

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    if-eqz v0, :cond_3

    .line 69
    .line 70
    const/4 v0, 0x1

    .line 71
    goto :goto_0

    .line 72
    :cond_3
    iget v0, v1, Lvc2;->b0:I

    .line 73
    .line 74
    if-gtz v0, :cond_8

    .line 75
    .line 76
    move v0, v4

    .line 77
    :goto_0
    invoke-static {v0}, Lpv3;->i(Z)V

    .line 78
    .line 79
    .line 80
    iput-object v1, p0, Lfv0;->b:Lvc2;

    .line 81
    .line 82
    :goto_1
    iget v0, p1, Lev0;->d:I

    .line 83
    .line 84
    iput v0, p0, Lfv0;->d:I

    .line 85
    .line 86
    iget v1, p1, Lev0;->e:I

    .line 87
    .line 88
    iput v1, p0, Lfv0;->e:I

    .line 89
    .line 90
    const/4 v2, -0x1

    .line 91
    if-eq v1, v2, :cond_4

    .line 92
    .line 93
    move v0, v1

    .line 94
    :cond_4
    iput v0, p0, Lfv0;->f:I

    .line 95
    .line 96
    iget-object v0, p1, Lev0;->f:Ljava/lang/String;

    .line 97
    .line 98
    iput-object v0, p0, Lfv0;->g:Ljava/lang/String;

    .line 99
    .line 100
    iget-object v0, p1, Lev0;->g:Ljava/lang/String;

    .line 101
    .line 102
    iput-object v0, p0, Lfv0;->h:Ljava/lang/String;

    .line 103
    .line 104
    iget v0, p1, Lev0;->h:I

    .line 105
    .line 106
    iput v0, p0, Lfv0;->i:I

    .line 107
    .line 108
    iget v0, p1, Lev0;->i:I

    .line 109
    .line 110
    iput v0, p0, Lfv0;->j:I

    .line 111
    .line 112
    iget-object v0, p1, Lev0;->j:Ljava/util/List;

    .line 113
    .line 114
    if-nez v0, :cond_5

    .line 115
    .line 116
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 117
    .line 118
    :cond_5
    iput-object v0, p0, Lfv0;->k:Ljava/util/List;

    .line 119
    .line 120
    iget-wide v0, p1, Lev0;->k:J

    .line 121
    .line 122
    iput-wide v0, p0, Lfv0;->l:J

    .line 123
    .line 124
    iget v0, p1, Lev0;->l:I

    .line 125
    .line 126
    iput v0, p0, Lfv0;->m:I

    .line 127
    .line 128
    iget v0, p1, Lev0;->m:I

    .line 129
    .line 130
    iput v0, p0, Lfv0;->n:I

    .line 131
    .line 132
    iget v0, p1, Lev0;->n:I

    .line 133
    .line 134
    iput v0, p0, Lfv0;->o:I

    .line 135
    .line 136
    iget v0, p1, Lev0;->o:I

    .line 137
    .line 138
    iput v0, p0, Lfv0;->p:I

    .line 139
    .line 140
    iget v0, p1, Lev0;->p:F

    .line 141
    .line 142
    iput v0, p0, Lfv0;->q:F

    .line 143
    .line 144
    iget v0, p1, Lev0;->q:I

    .line 145
    .line 146
    if-eq v0, v2, :cond_6

    .line 147
    .line 148
    move v4, v0

    .line 149
    :cond_6
    iput v4, p0, Lfv0;->r:I

    .line 150
    .line 151
    iget v0, p1, Lev0;->r:F

    .line 152
    .line 153
    const/high16 v1, -0x40800000    # -1.0f

    .line 154
    .line 155
    cmpl-float v1, v0, v1

    .line 156
    .line 157
    if-nez v1, :cond_7

    .line 158
    .line 159
    const/high16 v0, 0x3f800000    # 1.0f

    .line 160
    .line 161
    :cond_7
    iput v0, p0, Lfv0;->s:F

    .line 162
    .line 163
    iget v0, p1, Lev0;->s:I

    .line 164
    .line 165
    iput v0, p0, Lfv0;->t:I

    .line 166
    .line 167
    iget-object v0, p1, Lev0;->t:Ly20;

    .line 168
    .line 169
    iput-object v0, p0, Lfv0;->u:Ly20;

    .line 170
    .line 171
    iget v0, p1, Lev0;->u:I

    .line 172
    .line 173
    iput v0, p0, Lfv0;->v:I

    .line 174
    .line 175
    iget v0, p1, Lev0;->v:I

    .line 176
    .line 177
    iput v0, p0, Lfv0;->w:I

    .line 178
    .line 179
    iget v0, p1, Lev0;->w:I

    .line 180
    .line 181
    iput v0, p0, Lfv0;->x:I

    .line 182
    .line 183
    iget v0, p1, Lev0;->x:I

    .line 184
    .line 185
    iput v0, p0, Lfv0;->y:I

    .line 186
    .line 187
    iget v0, p1, Lev0;->y:I

    .line 188
    .line 189
    iput v0, p0, Lfv0;->z:I

    .line 190
    .line 191
    iget-boolean v0, p1, Lev0;->z:Z

    .line 192
    .line 193
    iput-boolean v0, p0, Lfv0;->A:Z

    .line 194
    .line 195
    iget v0, p1, Lev0;->A:I

    .line 196
    .line 197
    iput v0, p0, Lfv0;->B:I

    .line 198
    .line 199
    iget v0, p1, Lev0;->B:I

    .line 200
    .line 201
    iput v0, p0, Lfv0;->C:I

    .line 202
    .line 203
    iget-boolean p1, p1, Lev0;->C:Z

    .line 204
    .line 205
    iput-boolean p1, p0, Lfv0;->D:Z

    .line 206
    .line 207
    return-void

    .line 208
    :cond_8
    invoke-virtual {v1, v4}, Lvc2;->get(I)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    check-cast p0, Lck1;

    .line 213
    .line 214
    throw v3
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    const/4 v1, 0x0

    .line 6
    if-eqz p1, :cond_3

    .line 7
    .line 8
    const-class v2, Lfv0;

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    if-ne v2, v3, :cond_3

    .line 15
    .line 16
    check-cast p1, Lfv0;

    .line 17
    .line 18
    iget-object v2, p1, Lfv0;->k:Ljava/util/List;

    .line 19
    .line 20
    iget v3, p0, Lfv0;->E:I

    .line 21
    .line 22
    if-eqz v3, :cond_1

    .line 23
    .line 24
    iget v4, p1, Lfv0;->E:I

    .line 25
    .line 26
    if-eqz v4, :cond_1

    .line 27
    .line 28
    if-ne v3, v4, :cond_3

    .line 29
    .line 30
    :cond_1
    iget v3, p0, Lfv0;->d:I

    .line 31
    .line 32
    iget v4, p1, Lfv0;->d:I

    .line 33
    .line 34
    if-ne v3, v4, :cond_3

    .line 35
    .line 36
    iget v3, p0, Lfv0;->e:I

    .line 37
    .line 38
    iget v4, p1, Lfv0;->e:I

    .line 39
    .line 40
    if-ne v3, v4, :cond_3

    .line 41
    .line 42
    iget v3, p0, Lfv0;->i:I

    .line 43
    .line 44
    iget v4, p1, Lfv0;->i:I

    .line 45
    .line 46
    if-ne v3, v4, :cond_3

    .line 47
    .line 48
    iget-wide v3, p0, Lfv0;->l:J

    .line 49
    .line 50
    iget-wide v5, p1, Lfv0;->l:J

    .line 51
    .line 52
    cmp-long v3, v3, v5

    .line 53
    .line 54
    if-nez v3, :cond_3

    .line 55
    .line 56
    iget v3, p0, Lfv0;->m:I

    .line 57
    .line 58
    iget v4, p1, Lfv0;->m:I

    .line 59
    .line 60
    if-ne v3, v4, :cond_3

    .line 61
    .line 62
    iget v3, p0, Lfv0;->n:I

    .line 63
    .line 64
    iget v4, p1, Lfv0;->n:I

    .line 65
    .line 66
    if-ne v3, v4, :cond_3

    .line 67
    .line 68
    iget v3, p0, Lfv0;->o:I

    .line 69
    .line 70
    iget v4, p1, Lfv0;->o:I

    .line 71
    .line 72
    if-ne v3, v4, :cond_3

    .line 73
    .line 74
    iget v3, p0, Lfv0;->p:I

    .line 75
    .line 76
    iget v4, p1, Lfv0;->p:I

    .line 77
    .line 78
    if-ne v3, v4, :cond_3

    .line 79
    .line 80
    iget v3, p0, Lfv0;->r:I

    .line 81
    .line 82
    iget v4, p1, Lfv0;->r:I

    .line 83
    .line 84
    if-ne v3, v4, :cond_3

    .line 85
    .line 86
    iget v3, p0, Lfv0;->t:I

    .line 87
    .line 88
    iget v4, p1, Lfv0;->t:I

    .line 89
    .line 90
    if-ne v3, v4, :cond_3

    .line 91
    .line 92
    iget v3, p0, Lfv0;->v:I

    .line 93
    .line 94
    iget v4, p1, Lfv0;->v:I

    .line 95
    .line 96
    if-ne v3, v4, :cond_3

    .line 97
    .line 98
    iget v3, p0, Lfv0;->w:I

    .line 99
    .line 100
    iget v4, p1, Lfv0;->w:I

    .line 101
    .line 102
    if-ne v3, v4, :cond_3

    .line 103
    .line 104
    iget v3, p0, Lfv0;->x:I

    .line 105
    .line 106
    iget v4, p1, Lfv0;->x:I

    .line 107
    .line 108
    if-ne v3, v4, :cond_3

    .line 109
    .line 110
    iget v3, p0, Lfv0;->y:I

    .line 111
    .line 112
    iget v4, p1, Lfv0;->y:I

    .line 113
    .line 114
    if-ne v3, v4, :cond_3

    .line 115
    .line 116
    iget v3, p0, Lfv0;->z:I

    .line 117
    .line 118
    iget v4, p1, Lfv0;->z:I

    .line 119
    .line 120
    if-ne v3, v4, :cond_3

    .line 121
    .line 122
    iget v3, p0, Lfv0;->B:I

    .line 123
    .line 124
    iget v4, p1, Lfv0;->B:I

    .line 125
    .line 126
    if-ne v3, v4, :cond_3

    .line 127
    .line 128
    iget v3, p0, Lfv0;->C:I

    .line 129
    .line 130
    iget v4, p1, Lfv0;->C:I

    .line 131
    .line 132
    if-ne v3, v4, :cond_3

    .line 133
    .line 134
    iget-boolean v3, p0, Lfv0;->D:Z

    .line 135
    .line 136
    iget-boolean v4, p1, Lfv0;->D:Z

    .line 137
    .line 138
    if-ne v3, v4, :cond_3

    .line 139
    .line 140
    iget v3, p0, Lfv0;->q:F

    .line 141
    .line 142
    iget v4, p1, Lfv0;->q:F

    .line 143
    .line 144
    invoke-static {v3, v4}, Ljava/lang/Float;->compare(FF)I

    .line 145
    .line 146
    .line 147
    move-result v3

    .line 148
    if-nez v3, :cond_3

    .line 149
    .line 150
    iget v3, p0, Lfv0;->s:F

    .line 151
    .line 152
    iget v4, p1, Lfv0;->s:F

    .line 153
    .line 154
    invoke-static {v3, v4}, Ljava/lang/Float;->compare(FF)I

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    if-nez v3, :cond_3

    .line 159
    .line 160
    iget-object v3, p0, Lfv0;->a:Ljava/lang/String;

    .line 161
    .line 162
    iget-object v4, p1, Lfv0;->a:Ljava/lang/String;

    .line 163
    .line 164
    invoke-static {v3, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v3

    .line 168
    if-eqz v3, :cond_3

    .line 169
    .line 170
    iget-object v3, p0, Lfv0;->b:Lvc2;

    .line 171
    .line 172
    iget-object v4, p1, Lfv0;->b:Lvc2;

    .line 173
    .line 174
    invoke-virtual {v3, v4}, Lzd1;->equals(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v3

    .line 178
    if-eqz v3, :cond_3

    .line 179
    .line 180
    iget-object v3, p0, Lfv0;->g:Ljava/lang/String;

    .line 181
    .line 182
    iget-object v4, p1, Lfv0;->g:Ljava/lang/String;

    .line 183
    .line 184
    invoke-static {v3, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 185
    .line 186
    .line 187
    move-result v3

    .line 188
    if-eqz v3, :cond_3

    .line 189
    .line 190
    iget-object v3, p0, Lfv0;->h:Ljava/lang/String;

    .line 191
    .line 192
    iget-object v4, p1, Lfv0;->h:Ljava/lang/String;

    .line 193
    .line 194
    invoke-static {v3, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 195
    .line 196
    .line 197
    move-result v3

    .line 198
    if-eqz v3, :cond_3

    .line 199
    .line 200
    iget-object v3, p0, Lfv0;->c:Ljava/lang/String;

    .line 201
    .line 202
    iget-object v4, p1, Lfv0;->c:Ljava/lang/String;

    .line 203
    .line 204
    invoke-static {v3, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    move-result v3

    .line 208
    if-eqz v3, :cond_3

    .line 209
    .line 210
    iget-object v3, p0, Lfv0;->u:Ly20;

    .line 211
    .line 212
    iget-object p1, p1, Lfv0;->u:Ly20;

    .line 213
    .line 214
    invoke-static {v3, p1}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 215
    .line 216
    .line 217
    move-result p1

    .line 218
    if-eqz p1, :cond_3

    .line 219
    .line 220
    iget-object p0, p0, Lfv0;->k:Ljava/util/List;

    .line 221
    .line 222
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 223
    .line 224
    .line 225
    move-result p1

    .line 226
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 227
    .line 228
    .line 229
    move-result v3

    .line 230
    if-ne p1, v3, :cond_3

    .line 231
    .line 232
    move p1, v1

    .line 233
    :goto_0
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 234
    .line 235
    .line 236
    move-result v3

    .line 237
    if-ge p1, v3, :cond_2

    .line 238
    .line 239
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 240
    .line 241
    .line 242
    move-result-object v3

    .line 243
    check-cast v3, [B

    .line 244
    .line 245
    invoke-interface {v2, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v4

    .line 249
    check-cast v4, [B

    .line 250
    .line 251
    invoke-static {v3, v4}, Ljava/util/Arrays;->equals([B[B)Z

    .line 252
    .line 253
    .line 254
    move-result v3

    .line 255
    if-eqz v3, :cond_3

    .line 256
    .line 257
    add-int/lit8 p1, p1, 0x1

    .line 258
    .line 259
    goto :goto_0

    .line 260
    :cond_2
    return v0

    .line 261
    :cond_3
    return v1
.end method

.method public final hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lfv0;->E:I

    .line 2
    .line 3
    if-nez v0, :cond_4

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iget-object v1, p0, Lfv0;->a:Ljava/lang/String;

    .line 7
    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    move v1, v0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    invoke-virtual {v1}, Ljava/lang/String;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    :goto_0
    const/16 v2, 0x20f

    .line 17
    .line 18
    add-int/2addr v2, v1

    .line 19
    mul-int/lit16 v2, v2, 0x3c1

    .line 20
    .line 21
    iget-object v1, p0, Lfv0;->b:Lvc2;

    .line 22
    .line 23
    invoke-virtual {v1}, Lzd1;->hashCode()I

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    add-int/2addr v1, v2

    .line 28
    mul-int/lit8 v1, v1, 0x1f

    .line 29
    .line 30
    iget-object v2, p0, Lfv0;->c:Ljava/lang/String;

    .line 31
    .line 32
    if-nez v2, :cond_1

    .line 33
    .line 34
    move v2, v0

    .line 35
    goto :goto_1

    .line 36
    :cond_1
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    :goto_1
    add-int/2addr v1, v2

    .line 41
    const v2, 0xe1781

    .line 42
    .line 43
    .line 44
    mul-int/2addr v1, v2

    .line 45
    iget v3, p0, Lfv0;->d:I

    .line 46
    .line 47
    add-int/2addr v1, v3

    .line 48
    mul-int/lit8 v1, v1, 0x1f

    .line 49
    .line 50
    iget v3, p0, Lfv0;->e:I

    .line 51
    .line 52
    add-int/2addr v1, v3

    .line 53
    mul-int/lit8 v1, v1, 0x1f

    .line 54
    .line 55
    iget-object v3, p0, Lfv0;->g:Ljava/lang/String;

    .line 56
    .line 57
    if-nez v3, :cond_2

    .line 58
    .line 59
    move v3, v0

    .line 60
    goto :goto_2

    .line 61
    :cond_2
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    :goto_2
    add-int/2addr v1, v3

    .line 66
    mul-int/2addr v1, v2

    .line 67
    iget-object v2, p0, Lfv0;->h:Ljava/lang/String;

    .line 68
    .line 69
    if-eqz v2, :cond_3

    .line 70
    .line 71
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    :cond_3
    add-int/2addr v1, v0

    .line 76
    mul-int/lit8 v1, v1, 0x1f

    .line 77
    .line 78
    iget v0, p0, Lfv0;->i:I

    .line 79
    .line 80
    add-int/2addr v1, v0

    .line 81
    mul-int/lit8 v1, v1, 0x1f

    .line 82
    .line 83
    iget-wide v2, p0, Lfv0;->l:J

    .line 84
    .line 85
    long-to-int v0, v2

    .line 86
    add-int/2addr v1, v0

    .line 87
    mul-int/lit8 v1, v1, 0x1f

    .line 88
    .line 89
    iget v0, p0, Lfv0;->m:I

    .line 90
    .line 91
    add-int/2addr v1, v0

    .line 92
    mul-int/lit8 v1, v1, 0x1f

    .line 93
    .line 94
    iget v0, p0, Lfv0;->n:I

    .line 95
    .line 96
    add-int/2addr v1, v0

    .line 97
    mul-int/lit8 v1, v1, 0x1f

    .line 98
    .line 99
    iget v0, p0, Lfv0;->o:I

    .line 100
    .line 101
    add-int/2addr v1, v0

    .line 102
    mul-int/lit8 v1, v1, 0x1f

    .line 103
    .line 104
    iget v0, p0, Lfv0;->p:I

    .line 105
    .line 106
    add-int/2addr v1, v0

    .line 107
    mul-int/lit8 v1, v1, 0x1f

    .line 108
    .line 109
    iget v0, p0, Lfv0;->q:F

    .line 110
    .line 111
    invoke-static {v0}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    add-int/2addr v0, v1

    .line 116
    mul-int/lit8 v0, v0, 0x1f

    .line 117
    .line 118
    iget v1, p0, Lfv0;->r:I

    .line 119
    .line 120
    add-int/2addr v0, v1

    .line 121
    mul-int/lit8 v0, v0, 0x1f

    .line 122
    .line 123
    iget v1, p0, Lfv0;->s:F

    .line 124
    .line 125
    invoke-static {v1}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 126
    .line 127
    .line 128
    move-result v1

    .line 129
    add-int/2addr v1, v0

    .line 130
    mul-int/lit8 v1, v1, 0x1f

    .line 131
    .line 132
    iget v0, p0, Lfv0;->t:I

    .line 133
    .line 134
    add-int/2addr v1, v0

    .line 135
    mul-int/lit8 v1, v1, 0x1f

    .line 136
    .line 137
    iget v0, p0, Lfv0;->v:I

    .line 138
    .line 139
    add-int/2addr v1, v0

    .line 140
    mul-int/lit8 v1, v1, 0x1f

    .line 141
    .line 142
    iget v0, p0, Lfv0;->w:I

    .line 143
    .line 144
    add-int/2addr v1, v0

    .line 145
    mul-int/lit8 v1, v1, 0x1f

    .line 146
    .line 147
    iget v0, p0, Lfv0;->x:I

    .line 148
    .line 149
    add-int/2addr v1, v0

    .line 150
    mul-int/lit8 v1, v1, 0x1f

    .line 151
    .line 152
    iget v0, p0, Lfv0;->y:I

    .line 153
    .line 154
    add-int/2addr v1, v0

    .line 155
    mul-int/lit16 v1, v1, 0x745f

    .line 156
    .line 157
    iget v0, p0, Lfv0;->z:I

    .line 158
    .line 159
    add-int/2addr v1, v0

    .line 160
    mul-int/lit8 v1, v1, 0x1f

    .line 161
    .line 162
    iget v0, p0, Lfv0;->B:I

    .line 163
    .line 164
    add-int/2addr v1, v0

    .line 165
    mul-int/lit8 v1, v1, 0x1f

    .line 166
    .line 167
    iget v0, p0, Lfv0;->C:I

    .line 168
    .line 169
    add-int/2addr v1, v0

    .line 170
    mul-int/lit8 v1, v1, 0x1f

    .line 171
    .line 172
    iget-boolean v0, p0, Lfv0;->D:Z

    .line 173
    .line 174
    add-int/2addr v1, v0

    .line 175
    iput v1, p0, Lfv0;->E:I

    .line 176
    .line 177
    return v1

    .line 178
    :cond_4
    return v0
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Format("

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lfv0;->a:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", null, null, "

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lfv0;->h:Ljava/lang/String;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", "

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v2, p0, Lfv0;->g:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    iget v2, p0, Lfv0;->f:I

    .line 37
    .line 38
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    iget-object v2, p0, Lfv0;->c:Ljava/lang/String;

    .line 45
    .line 46
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v2, ", ["

    .line 50
    .line 51
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    iget v2, p0, Lfv0;->m:I

    .line 55
    .line 56
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    iget v2, p0, Lfv0;->n:I

    .line 63
    .line 64
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    iget v2, p0, Lfv0;->q:F

    .line 71
    .line 72
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    iget-object v2, p0, Lfv0;->u:Ly20;

    .line 79
    .line 80
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string v2, "], ["

    .line 84
    .line 85
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    iget v2, p0, Lfv0;->w:I

    .line 89
    .line 90
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    iget p0, p0, Lfv0;->x:I

    .line 97
    .line 98
    const-string v1, "])"

    .line 99
    .line 100
    invoke-static {v0, p0, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0
.end method
