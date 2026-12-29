.class public final Lz82;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:La92;

.field public final synthetic Z:Lcom/facebook/react/bridge/ReadableArray;

.field public final synthetic a0:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public constructor <init>(La92;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lz82;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lz82;->Y:La92;

    .line 5
    .line 6
    iput-object p2, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    .line 7
    .line 8
    iput-object p3, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    .line 9
    .line 10
    invoke-direct {p0, v0, p4}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReadableArray;La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V
    .locals 0

    .line 14
    iput-byte p5, p0, Lz82;->W:B

    iput-object p1, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    iput-object p2, p0, Lz82;->Y:La92;

    iput-object p3, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    const/4 p1, 0x1

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 8

    .line 1
    iget-byte v0, p0, Lz82;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v1, Lz82;

    .line 7
    .line 8
    iget-object v4, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    .line 9
    .line 10
    const/4 v6, 0x2

    .line 11
    iget-object v2, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    .line 12
    .line 13
    iget-object v3, p0, Lz82;->Y:La92;

    .line 14
    .line 15
    move-object v5, p1

    .line 16
    invoke-direct/range {v1 .. v6}, Lz82;-><init>(Lcom/facebook/react/bridge/ReadableArray;La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 17
    .line 18
    .line 19
    return-object v1

    .line 20
    :pswitch_0
    move-object v5, p1

    .line 21
    new-instance p1, Lz82;

    .line 22
    .line 23
    iget-object v0, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    .line 24
    .line 25
    iget-object v1, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    .line 26
    .line 27
    iget-object p0, p0, Lz82;->Y:La92;

    .line 28
    .line 29
    invoke-direct {p1, p0, v0, v1, v5}, Lz82;-><init>(La92;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 30
    .line 31
    .line 32
    return-object p1

    .line 33
    :pswitch_1
    move-object v5, p1

    .line 34
    new-instance v2, Lz82;

    .line 35
    .line 36
    move-object v6, v5

    .line 37
    iget-object v5, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    .line 38
    .line 39
    const/4 v7, 0x0

    .line 40
    iget-object v3, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    .line 41
    .line 42
    iget-object v4, p0, Lz82;->Y:La92;

    .line 43
    .line 44
    invoke-direct/range {v2 .. v7}, Lz82;-><init>(Lcom/facebook/react/bridge/ReadableArray;La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 45
    .line 46
    .line 47
    return-object v2

    .line 48
    nop

    .line 49
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lz82;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lz82;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lz82;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lz82;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lz82;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lz82;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lz82;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lz82;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lz82;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lz82;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-byte v0, p0, Lz82;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lz82;->a0:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iget-object v3, p0, Lz82;->Y:La92;

    .line 8
    .line 9
    iget-object v4, p0, Lz82;->Z:Lcom/facebook/react/bridge/ReadableArray;

    .line 10
    .line 11
    const-string v5, "call to \'resume\' before \'invoke\' with coroutine"

    .line 12
    .line 13
    sget-object v6, Lq70;->W:Lq70;

    .line 14
    .line 15
    const/4 v7, 0x1

    .line 16
    const/4 v8, 0x0

    .line 17
    packed-switch v0, :pswitch_data_0

    .line 18
    .line 19
    .line 20
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    iget-boolean v0, p0, Lz82;->X:Z

    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    if-eq v0, v7, :cond_4

    .line 28
    .line 29
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    :goto_0
    move-object v1, v8

    .line 33
    goto :goto_2

    .line 34
    :cond_0
    new-instance p1, Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-interface {v4}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    const/4 v5, 0x0

    .line 44
    :goto_1
    if-ge v5, v0, :cond_3

    .line 45
    .line 46
    invoke-interface {v4, v5}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 47
    .line 48
    .line 49
    move-result-object v9

    .line 50
    if-eqz v9, :cond_2

    .line 51
    .line 52
    const-string v10, "key"

    .line 53
    .line 54
    invoke-interface {v9, v10}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v10

    .line 58
    if-eqz v10, :cond_1

    .line 59
    .line 60
    const-string v11, "value"

    .line 61
    .line 62
    invoke-interface {v9, v11}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v9

    .line 66
    new-instance v11, Lhn0;

    .line 67
    .line 68
    invoke-direct {v11, v10, v9}, Lhn0;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p1, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    add-int/lit8 v5, v5, 0x1

    .line 75
    .line 76
    goto :goto_1

    .line 77
    :cond_1
    const-string p0, "Missing key in map from RN"

    .line 78
    .line 79
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_2
    const-string p0, "Required value was null."

    .line 84
    .line 85
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_3
    iget-object v0, v3, La92;->a:Lrl2;

    .line 90
    .line 91
    iput-boolean v7, p0, Lz82;->X:Z

    .line 92
    .line 93
    iget-object v3, v0, Lrl2;->b:Lzn1;

    .line 94
    .line 95
    new-instance v4, Lql2;

    .line 96
    .line 97
    invoke-direct {v4, p1, v0, v8}, Lql2;-><init>(Ljava/util/ArrayList;Lrl2;Lq60;)V

    .line 98
    .line 99
    .line 100
    invoke-static {v3, v4, p0}, Lux3;->a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object p1

    .line 104
    if-ne p1, v6, :cond_4

    .line 105
    .line 106
    move-object v1, v6

    .line 107
    goto :goto_2

    .line 108
    :cond_4
    check-cast p1, Ljava/util/List;

    .line 109
    .line 110
    invoke-static {p1}, Lf04;->b(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    invoke-interface {v2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 115
    .line 116
    .line 117
    :goto_2
    return-object v1

    .line 118
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    iget-boolean p1, p0, Lz82;->X:Z

    .line 122
    .line 123
    if-eqz p1, :cond_5

    .line 124
    .line 125
    if-eq p1, v7, :cond_7

    .line 126
    .line 127
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    move-object v1, v8

    .line 131
    goto :goto_3

    .line 132
    :cond_5
    iget-object p1, v3, La92;->a:Lrl2;

    .line 133
    .line 134
    invoke-static {v4}, Lf04;->a(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    iput-boolean v7, p0, Lz82;->X:Z

    .line 139
    .line 140
    iget-object v3, p1, Lrl2;->b:Lzn1;

    .line 141
    .line 142
    new-instance v4, Lq80;

    .line 143
    .line 144
    const/4 v5, 0x3

    .line 145
    invoke-direct {v4, p1, v0, v8, v5}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 146
    .line 147
    .line 148
    invoke-static {v3, v4, p0}, Lux3;->a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    if-eq p0, v6, :cond_6

    .line 153
    .line 154
    move-object p0, v1

    .line 155
    :cond_6
    if-ne p0, v6, :cond_7

    .line 156
    .line 157
    move-object v1, v6

    .line 158
    goto :goto_3

    .line 159
    :cond_7
    invoke-interface {v2, v8}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 160
    .line 161
    .line 162
    :goto_3
    return-object v1

    .line 163
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    iget-boolean v0, p0, Lz82;->X:Z

    .line 167
    .line 168
    if-eqz v0, :cond_8

    .line 169
    .line 170
    if-eq v0, v7, :cond_9

    .line 171
    .line 172
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    move-object v1, v8

    .line 176
    goto :goto_4

    .line 177
    :cond_8
    invoke-static {v4}, Lf04;->a(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 178
    .line 179
    .line 180
    move-result-object p1

    .line 181
    iget-object v0, v3, La92;->a:Lrl2;

    .line 182
    .line 183
    iput-boolean v7, p0, Lz82;->X:Z

    .line 184
    .line 185
    iget-object v3, v0, Lrl2;->b:Lzn1;

    .line 186
    .line 187
    new-instance v4, Lql2;

    .line 188
    .line 189
    invoke-direct {v4, v0, p1, v8}, Lql2;-><init>(Lrl2;Ljava/util/ArrayList;Lq60;)V

    .line 190
    .line 191
    .line 192
    invoke-static {v3, v4, p0}, Lux3;->a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    move-result-object p1

    .line 196
    if-ne p1, v6, :cond_9

    .line 197
    .line 198
    move-object v1, v6

    .line 199
    goto :goto_4

    .line 200
    :cond_9
    check-cast p1, Ljava/util/List;

    .line 201
    .line 202
    invoke-static {p1}, Lf04;->b(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 203
    .line 204
    .line 205
    move-result-object p0

    .line 206
    invoke-interface {v2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 207
    .line 208
    .line 209
    :goto_4
    return-object v1

    .line 210
    nop

    .line 211
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
