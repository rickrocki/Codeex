.class public final Lql2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Lrl2;

.field public Y:Z

.field public final synthetic Z:Ljava/util/ArrayList;

.field public final synthetic a0:Lrl2;


# direct methods
.method public constructor <init>(Ljava/util/ArrayList;Lrl2;Lq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lql2;->W:B

    .line 13
    iput-object p1, p0, Lql2;->Z:Ljava/util/ArrayList;

    iput-object p2, p0, Lql2;->a0:Lrl2;

    invoke-direct {p0, v0, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lrl2;Ljava/util/ArrayList;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lql2;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lql2;->a0:Lrl2;

    .line 5
    .line 6
    iput-object p2, p0, Lql2;->Z:Ljava/util/ArrayList;

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lql2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lql2;->a0:Lrl2;

    .line 4
    .line 5
    iget-object p0, p0, Lql2;->Z:Ljava/util/ArrayList;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v0, Lql2;

    .line 11
    .line 12
    invoke-direct {v0, p0, v1, p1}, Lql2;-><init>(Ljava/util/ArrayList;Lrl2;Lq60;)V

    .line 13
    .line 14
    .line 15
    return-object v0

    .line 16
    :pswitch_0
    new-instance v0, Lql2;

    .line 17
    .line 18
    invoke-direct {v0, v1, p0, p1}, Lql2;-><init>(Lrl2;Ljava/util/ArrayList;Lq60;)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lql2;->W:B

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
    invoke-virtual {p0, p1}, Lql2;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lql2;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lql2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lql2;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lql2;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lql2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-byte v0, p0, Lql2;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lql2;->a0:Lrl2;

    .line 4
    .line 5
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 6
    .line 7
    sget-object v3, Lq70;->W:Lq70;

    .line 8
    .line 9
    const/4 v4, 0x1

    .line 10
    iget-object v5, p0, Lql2;->Z:Ljava/util/ArrayList;

    .line 11
    .line 12
    const/4 v6, 0x0

    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    iget-boolean v0, p0, Lql2;->Y:Z

    .line 17
    .line 18
    const/4 v7, 0x0

    .line 19
    const/16 v8, 0xa

    .line 20
    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    if-ne v0, v4, :cond_0

    .line 24
    .line 25
    iget-object v1, p0, Lql2;->X:Lrl2;

    .line 26
    .line 27
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_0
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    move-object v3, v6

    .line 35
    goto :goto_3

    .line 36
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    new-instance p1, Ljava/util/ArrayList;

    .line 40
    .line 41
    invoke-static {v5, v8}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-direct {p1, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    move v2, v7

    .line 53
    :goto_0
    if-ge v2, v0, :cond_2

    .line 54
    .line 55
    invoke-virtual {v5, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v9

    .line 59
    add-int/lit8 v2, v2, 0x1

    .line 60
    .line 61
    check-cast v9, Lhn0;

    .line 62
    .line 63
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    new-instance v10, Lmp2;

    .line 67
    .line 68
    iget-object v11, v9, Lhn0;->a:Ljava/lang/String;

    .line 69
    .line 70
    iget-object v9, v9, Lhn0;->b:Ljava/lang/String;

    .line 71
    .line 72
    invoke-direct {v10, v11, v9}, Lmp2;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_2
    iget-object v0, v1, Lrl2;->a:Ljp2;

    .line 80
    .line 81
    iput-object v1, p0, Lql2;->X:Lrl2;

    .line 82
    .line 83
    iput-boolean v4, p0, Lql2;->Y:Z

    .line 84
    .line 85
    iget-object v2, v0, Ljp2;->a:Lwf2;

    .line 86
    .line 87
    new-instance v4, Lq80;

    .line 88
    .line 89
    const/4 v9, 0x5

    .line 90
    invoke-direct {v4, v0, p1, v6, v9}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 91
    .line 92
    .line 93
    invoke-static {v2, v4, p0}, Lbz3;->g(Lwf2;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    if-eq p1, v3, :cond_4

    .line 98
    .line 99
    :goto_1
    check-cast p1, Ljava/util/List;

    .line 100
    .line 101
    new-instance p0, Ljava/util/ArrayList;

    .line 102
    .line 103
    invoke-static {v5, v8}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    :goto_2
    if-ge v7, v0, :cond_3

    .line 115
    .line 116
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    add-int/lit8 v7, v7, 0x1

    .line 121
    .line 122
    check-cast v2, Lhn0;

    .line 123
    .line 124
    iget-object v2, v2, Lhn0;->a:Ljava/lang/String;

    .line 125
    .line 126
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    goto :goto_2

    .line 130
    :cond_3
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    invoke-static {p0, p1}, Lrl2;->a(Ljava/util/ArrayList;Ljava/util/List;)Ljava/util/ArrayList;

    .line 134
    .line 135
    .line 136
    move-result-object v3

    .line 137
    :cond_4
    :goto_3
    return-object v3

    .line 138
    :pswitch_0
    iget-boolean v0, p0, Lql2;->Y:Z

    .line 139
    .line 140
    if-eqz v0, :cond_6

    .line 141
    .line 142
    if-ne v0, v4, :cond_5

    .line 143
    .line 144
    iget-object v1, p0, Lql2;->X:Lrl2;

    .line 145
    .line 146
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 147
    .line 148
    .line 149
    goto :goto_4

    .line 150
    :cond_5
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    move-object v3, v6

    .line 154
    goto :goto_5

    .line 155
    :cond_6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 156
    .line 157
    .line 158
    iget-object p1, v1, Lrl2;->a:Ljp2;

    .line 159
    .line 160
    iput-object v1, p0, Lql2;->X:Lrl2;

    .line 161
    .line 162
    iput-boolean v4, p0, Lql2;->Y:Z

    .line 163
    .line 164
    invoke-virtual {p1, v5, p0}, Ljp2;->a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object p1

    .line 168
    if-eq p1, v3, :cond_7

    .line 169
    .line 170
    :goto_4
    check-cast p1, Ljava/util/List;

    .line 171
    .line 172
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 173
    .line 174
    .line 175
    invoke-static {v5, p1}, Lrl2;->a(Ljava/util/ArrayList;Ljava/util/List;)Ljava/util/ArrayList;

    .line 176
    .line 177
    .line 178
    move-result-object v3

    .line 179
    :cond_7
    :goto_5
    return-object v3

    .line 180
    nop

    .line 181
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
