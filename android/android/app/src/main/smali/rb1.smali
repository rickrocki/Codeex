.class public final synthetic Lrb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljk2;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lrb1;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lrb1;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a(Llk2;)V
    .locals 6

    .line 1
    iget-byte v0, p0, Lrb1;->a:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-string v2, "SessionConfig onError: error = SESSION_ERROR_SURFACE_NEEDS_RESET"

    .line 5
    .line 6
    iget-object p0, p0, Lrb1;->b:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p0, Lj53;

    .line 12
    .line 13
    iget-boolean p1, p0, Lk23;->a:Z

    .line 14
    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    const-string p1, "VideoCapture"

    .line 18
    .line 19
    invoke-static {p1, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Lk23;->j:Lqf;

    .line 23
    .line 24
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, p1}, Lj53;->U(Lqf;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Lk23;->s()V

    .line 31
    .line 32
    .line 33
    :cond_0
    return-void

    .line 34
    :pswitch_0
    check-cast p0, Lkk2;

    .line 35
    .line 36
    iget-object p0, p0, Lkk2;->n:Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    :goto_0
    if-ge v1, v0, :cond_1

    .line 43
    .line 44
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    add-int/lit8 v1, v1, 0x1

    .line 49
    .line 50
    check-cast v2, Ljk2;

    .line 51
    .line 52
    invoke-interface {v2, p1}, Ljk2;->a(Llk2;)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    return-void

    .line 57
    :pswitch_1
    check-cast p0, Ls42;

    .line 58
    .line 59
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    if-eqz p1, :cond_2

    .line 64
    .line 65
    const-string p1, "Preview"

    .line 66
    .line 67
    invoke-static {p1, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    iget-object p1, p0, Lk23;->i:Lm33;

    .line 71
    .line 72
    check-cast p1, Lu42;

    .line 73
    .line 74
    iget-object v0, p0, Lk23;->j:Lqf;

    .line 75
    .line 76
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    invoke-virtual {p0, p1, v0}, Ls42;->L(Lu42;Lqf;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0}, Lk23;->s()V

    .line 83
    .line 84
    .line 85
    :cond_2
    return-void

    .line 86
    :pswitch_2
    check-cast p0, Lac1;

    .line 87
    .line 88
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    if-eqz p1, :cond_4

    .line 93
    .line 94
    iget-object p1, p0, Lac1;->D:Lru2;

    .line 95
    .line 96
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    invoke-static {}, Lny3;->a()V

    .line 100
    .line 101
    .line 102
    const/4 v0, 0x1

    .line 103
    iput-boolean v0, p1, Lru2;->b0:Z

    .line 104
    .line 105
    iget-object p1, p1, Lru2;->Z:Lxd2;

    .line 106
    .line 107
    if-eqz p1, :cond_3

    .line 108
    .line 109
    invoke-static {}, Lny3;->a()V

    .line 110
    .line 111
    .line 112
    iget-object v2, p1, Lxd2;->d:Lfn;

    .line 113
    .line 114
    iget-object v2, v2, Lfn;->X:Len;

    .line 115
    .line 116
    invoke-virtual {v2}, Ln0;->isDone()Z

    .line 117
    .line 118
    .line 119
    move-result v2

    .line 120
    if-nez v2, :cond_3

    .line 121
    .line 122
    new-instance v2, Lcc1;

    .line 123
    .line 124
    const/4 v3, 0x3

    .line 125
    const-string v4, "The request is aborted silently and retried."

    .line 126
    .line 127
    const/4 v5, 0x0

    .line 128
    invoke-direct {v2, v4, v3, v5}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 129
    .line 130
    .line 131
    invoke-static {}, Lny3;->a()V

    .line 132
    .line 133
    .line 134
    iput-boolean v0, p1, Lxd2;->g:Z

    .line 135
    .line 136
    iget-object v3, p1, Lxd2;->i:Lrz;

    .line 137
    .line 138
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v3, v0}, Lrz;->cancel(Z)Z

    .line 142
    .line 143
    .line 144
    iget-object v3, p1, Lxd2;->e:Lcn;

    .line 145
    .line 146
    invoke-virtual {v3, v2}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 147
    .line 148
    .line 149
    iget-object v2, p1, Lxd2;->f:Lcn;

    .line 150
    .line 151
    invoke-virtual {v2, v5}, Lcn;->b(Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    iget-object v2, p1, Lxd2;->b:Lru2;

    .line 155
    .line 156
    iget-object p1, p1, Lxd2;->a:Lyf;

    .line 157
    .line 158
    invoke-static {}, Lny3;->a()V

    .line 159
    .line 160
    .line 161
    const-string v3, "TakePictureManagerImpl"

    .line 162
    .line 163
    const-string v4, "Add a new request for retrying."

    .line 164
    .line 165
    invoke-static {v3, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    iget-object v3, v2, Lru2;->W:Ljava/util/ArrayDeque;

    .line 169
    .line 170
    invoke-virtual {v3, p1}, Ljava/util/ArrayDeque;->addFirst(Ljava/lang/Object;)V

    .line 171
    .line 172
    .line 173
    invoke-virtual {v2}, Lru2;->b()V

    .line 174
    .line 175
    .line 176
    :cond_3
    invoke-virtual {p0, v0}, Lac1;->J(Z)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {p0}, Lk23;->g()Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object p1

    .line 183
    iget-object v2, p0, Lk23;->i:Lm33;

    .line 184
    .line 185
    check-cast v2, Lbc1;

    .line 186
    .line 187
    iget-object v3, p0, Lk23;->j:Lqf;

    .line 188
    .line 189
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 190
    .line 191
    .line 192
    invoke-virtual {p0, p1, v2, v3}, Lac1;->K(Ljava/lang/String;Lbc1;Lqf;)Lhk2;

    .line 193
    .line 194
    .line 195
    move-result-object p1

    .line 196
    iput-object p1, p0, Lac1;->B:Lhk2;

    .line 197
    .line 198
    invoke-virtual {p1}, Lhk2;->b()Llk2;

    .line 199
    .line 200
    .line 201
    move-result-object p1

    .line 202
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    move-result-object p1

    .line 206
    new-instance v2, Ljava/util/ArrayList;

    .line 207
    .line 208
    invoke-direct {v2, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 209
    .line 210
    .line 211
    aget-object p1, p1, v1

    .line 212
    .line 213
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 217
    .line 218
    .line 219
    invoke-static {v2}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    invoke-virtual {p0, p1}, Lk23;->H(Ljava/util/List;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {p0}, Lk23;->s()V

    .line 227
    .line 228
    .line 229
    iget-object p0, p0, Lac1;->D:Lru2;

    .line 230
    .line 231
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 232
    .line 233
    .line 234
    invoke-static {}, Lny3;->a()V

    .line 235
    .line 236
    .line 237
    iput-boolean v1, p0, Lru2;->b0:Z

    .line 238
    .line 239
    invoke-virtual {p0}, Lru2;->b()V

    .line 240
    .line 241
    .line 242
    :cond_4
    return-void

    .line 243
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
