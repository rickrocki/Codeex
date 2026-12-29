.class public final Lkp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lwf2;

.field public final b:Lip2;


# direct methods
.method public constructor <init>(Lwf2;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lkp2;->a:Lwf2;

    .line 5
    .line 6
    new-instance p1, Lip2;

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    invoke-direct {p1, v0}, Lip2;-><init>(B)V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lkp2;->b:Lip2;

    .line 13
    .line 14
    return-void
.end method

.method public static b(Lkp2;Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 12

    .line 1
    instance-of v0, p2, Lfp2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lfp2;

    .line 7
    .line 8
    iget v1, v0, Lfp2;->a0:I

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
    iput v1, v0, Lfp2;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lfp2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lfp2;-><init>(Lkp2;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lfp2;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lfp2;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x2

    .line 31
    const/4 v4, 0x1

    .line 32
    const/4 v5, 0x0

    .line 33
    sget-object v6, Lq70;->W:Lq70;

    .line 34
    .line 35
    if-eqz v1, :cond_3

    .line 36
    .line 37
    if-eq v1, v4, :cond_2

    .line 38
    .line 39
    if-ne v1, v3, :cond_1

    .line 40
    .line 41
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto/16 :goto_6

    .line 45
    .line 46
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    return-object v5

    .line 52
    :cond_2
    iget-object p1, v0, Lfp2;->X:Ljava/util/ArrayList;

    .line 53
    .line 54
    iget-object p0, v0, Lfp2;->W:Lkp2;

    .line 55
    .line 56
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    goto :goto_2

    .line 60
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    new-instance p2, Ljava/util/ArrayList;

    .line 64
    .line 65
    const/16 v1, 0xa

    .line 66
    .line 67
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    invoke-direct {p2, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    move v7, v2

    .line 79
    :goto_1
    if-ge v7, v1, :cond_4

    .line 80
    .line 81
    invoke-virtual {p1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v8

    .line 85
    add-int/lit8 v7, v7, 0x1

    .line 86
    .line 87
    check-cast v8, Lin0;

    .line 88
    .line 89
    iget-object v8, v8, Lin0;->a:Ljava/lang/String;

    .line 90
    .line 91
    invoke-virtual {p2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_4
    iput-object p0, v0, Lfp2;->W:Lkp2;

    .line 96
    .line 97
    iput-object p1, v0, Lfp2;->X:Ljava/util/ArrayList;

    .line 98
    .line 99
    iput v4, v0, Lfp2;->a0:I

    .line 100
    .line 101
    invoke-virtual {p0, p2, v0}, Lkp2;->a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p2

    .line 105
    if-eq p2, v6, :cond_b

    .line 106
    .line 107
    :goto_2
    check-cast p2, Ljava/util/List;

    .line 108
    .line 109
    new-instance v1, Ljava/util/ArrayList;

    .line 110
    .line 111
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 115
    .line 116
    .line 117
    move-result v4

    .line 118
    :goto_3
    if-ge v2, v4, :cond_a

    .line 119
    .line 120
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v7

    .line 124
    add-int/lit8 v2, v2, 0x1

    .line 125
    .line 126
    check-cast v7, Lin0;

    .line 127
    .line 128
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 129
    .line 130
    .line 131
    move-result-object v8

    .line 132
    :cond_5
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 133
    .line 134
    .line 135
    move-result v9

    .line 136
    if-eqz v9, :cond_6

    .line 137
    .line 138
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v9

    .line 142
    move-object v10, v9

    .line 143
    check-cast v10, Lin0;

    .line 144
    .line 145
    iget-object v10, v10, Lin0;->a:Ljava/lang/String;

    .line 146
    .line 147
    iget-object v11, v7, Lin0;->a:Ljava/lang/String;

    .line 148
    .line 149
    invoke-static {v10, v11}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result v10

    .line 153
    if-eqz v10, :cond_5

    .line 154
    .line 155
    goto :goto_4

    .line 156
    :cond_6
    move-object v9, v5

    .line 157
    :goto_4
    check-cast v9, Lin0;

    .line 158
    .line 159
    if-eqz v9, :cond_7

    .line 160
    .line 161
    iget-object v8, v9, Lin0;->b:Ljava/lang/String;

    .line 162
    .line 163
    goto :goto_5

    .line 164
    :cond_7
    move-object v8, v5

    .line 165
    :goto_5
    if-nez v8, :cond_8

    .line 166
    .line 167
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    goto :goto_3

    .line 171
    :cond_8
    iget-object v8, v9, Lin0;->b:Ljava/lang/String;

    .line 172
    .line 173
    if-eqz v8, :cond_9

    .line 174
    .line 175
    :try_start_0
    new-instance v10, Lorg/json/JSONObject;

    .line 176
    .line 177
    invoke-direct {v10, v8}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 178
    .line 179
    .line 180
    iget-object v8, v7, Lin0;->b:Ljava/lang/String;

    .line 181
    .line 182
    if-eqz v8, :cond_9

    .line 183
    .line 184
    :try_start_1
    new-instance v10, Lorg/json/JSONObject;

    .line 185
    .line 186
    invoke-direct {v10, v8}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_1
    .catch Lorg/json/JSONException; {:try_start_1 .. :try_end_1} :catch_0

    .line 187
    .line 188
    .line 189
    new-instance v8, Lorg/json/JSONObject;

    .line 190
    .line 191
    iget-object v9, v9, Lin0;->b:Ljava/lang/String;

    .line 192
    .line 193
    invoke-direct {v8, v9}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 194
    .line 195
    .line 196
    new-instance v9, Lorg/json/JSONObject;

    .line 197
    .line 198
    iget-object v10, v7, Lin0;->b:Ljava/lang/String;

    .line 199
    .line 200
    invoke-direct {v9, v10}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    invoke-static {v8, v9}, Lki3;->d(Lorg/json/JSONObject;Lorg/json/JSONObject;)Lorg/json/JSONObject;

    .line 204
    .line 205
    .line 206
    move-result-object v8

    .line 207
    invoke-virtual {v8}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v8

    .line 211
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    iget-object v7, v7, Lin0;->a:Ljava/lang/String;

    .line 215
    .line 216
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 217
    .line 218
    .line 219
    new-instance v9, Lin0;

    .line 220
    .line 221
    invoke-direct {v9, v7, v8}, Lin0;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    invoke-virtual {v1, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 225
    .line 226
    .line 227
    goto :goto_3

    .line 228
    :catch_0
    :cond_9
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    goto :goto_3

    .line 232
    :cond_a
    iput-object v5, v0, Lfp2;->W:Lkp2;

    .line 233
    .line 234
    iput-object v5, v0, Lfp2;->X:Ljava/util/ArrayList;

    .line 235
    .line 236
    iput v3, v0, Lfp2;->a0:I

    .line 237
    .line 238
    invoke-virtual {p0, v1, v0}, Lkp2;->c(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    if-ne p0, v6, :cond_c

    .line 243
    .line 244
    :cond_b
    return-object v6

    .line 245
    :cond_c
    :goto_6
    sget-object p0, Ln13;->a:Ln13;

    .line 246
    .line 247
    return-object p0
.end method


# virtual methods
.method public final a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "SELECT * FROM Storage WHERE `key` IN ("

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-static {v1, v0}, Lyx3;->a(ILjava/lang/StringBuilder;)V

    .line 16
    .line 17
    .line 18
    const-string v1, ")"

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    new-instance v1, Lhp2;

    .line 28
    .line 29
    const/4 v2, 0x3

    .line 30
    invoke-direct {v1, v0, p1, v2}, Lhp2;-><init>(Ljava/lang/String;Ljava/util/ArrayList;B)V

    .line 31
    .line 32
    .line 33
    iget-object p0, p0, Lkp2;->a:Lwf2;

    .line 34
    .line 35
    const/4 p1, 0x1

    .line 36
    invoke-static {p2, p0, v1, p1, p1}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method

.method public final c(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 2

    .line 1
    new-instance v0, Lpj;

    .line 2
    .line 3
    const/16 v1, 0x11

    .line 4
    .line 5
    invoke-direct {v0, p0, p1, v1}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lkp2;->a:Lwf2;

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-static {p2, p0, v0, p1, v1}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    sget-object p1, Lq70;->W:Lq70;

    .line 17
    .line 18
    if-ne p0, p1, :cond_0

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 22
    .line 23
    return-object p0
.end method
