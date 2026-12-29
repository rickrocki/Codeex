.class public final Lon;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ldp2;Lq60;)V
    .locals 1

    const/16 v0, 0x9

    iput-byte v0, p0, Lon;->W:B

    .line 15
    iput-object p1, p0, Lon;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 17
    iput-byte p5, p0, Lon;->W:B

    iput-object p1, p0, Lon;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lon;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lon;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 16
    iput-byte p4, p0, Lon;->W:B

    iput-object p1, p0, Lon;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lon;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lnd0;Lq60;Lyp;Ljava/util/Map;)V
    .locals 1

    .line 1
    const/4 v0, 0x5

    .line 2
    iput-byte v0, p0, Lon;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lon;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p3, p0, Lon;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    iput-object p4, p0, Lon;->a0:Ljava/lang/Object;

    .line 9
    .line 10
    const/4 p1, 0x2

    .line 11
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 9

    .line 1
    iget-byte v0, p0, Lon;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lon;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lon;

    .line 9
    .line 10
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lby2;

    .line 13
    .line 14
    check-cast v1, Landroid/app/Activity;

    .line 15
    .line 16
    const/16 v2, 0xa

    .line 17
    .line 18
    invoke-direct {v0, p0, v1, p2, v2}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 19
    .line 20
    .line 21
    iput-object p1, v0, Lon;->Z:Ljava/lang/Object;

    .line 22
    .line 23
    return-object v0

    .line 24
    :pswitch_0
    new-instance p0, Lon;

    .line 25
    .line 26
    check-cast v1, Ldp2;

    .line 27
    .line 28
    invoke-direct {p0, v1, p2}, Lon;-><init>(Ldp2;Lq60;)V

    .line 29
    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_1
    new-instance v2, Lon;

    .line 33
    .line 34
    iget-object p1, p0, Lon;->Z:Ljava/lang/Object;

    .line 35
    .line 36
    move-object v3, p1

    .line 37
    check-cast v3, Ll8;

    .line 38
    .line 39
    iget-object v4, p0, Lon;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    move-object v5, v1

    .line 42
    check-cast v5, Lp30;

    .line 43
    .line 44
    const/16 v7, 0x8

    .line 45
    .line 46
    move-object v6, p2

    .line 47
    invoke-direct/range {v2 .. v7}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 48
    .line 49
    .line 50
    return-object v2

    .line 51
    :pswitch_2
    move-object v7, p2

    .line 52
    new-instance p2, Lon;

    .line 53
    .line 54
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast p0, Lxz2;

    .line 57
    .line 58
    check-cast v1, Lmc2;

    .line 59
    .line 60
    const/4 v0, 0x7

    .line 61
    invoke-direct {p2, p0, v1, v7, v0}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 62
    .line 63
    .line 64
    iput-object p1, p2, Lon;->Z:Ljava/lang/Object;

    .line 65
    .line 66
    return-object p2

    .line 67
    :pswitch_3
    move-object v7, p2

    .line 68
    new-instance p2, Lon;

    .line 69
    .line 70
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast p0, Lit0;

    .line 73
    .line 74
    check-cast v1, Lgl2;

    .line 75
    .line 76
    const/4 v0, 0x6

    .line 77
    invoke-direct {p2, p0, v1, v7, v0}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 78
    .line 79
    .line 80
    iput-object p1, p2, Lon;->Z:Ljava/lang/Object;

    .line 81
    .line 82
    return-object p2

    .line 83
    :pswitch_4
    move-object v7, p2

    .line 84
    new-instance p1, Lon;

    .line 85
    .line 86
    iget-object p2, p0, Lon;->Z:Ljava/lang/Object;

    .line 87
    .line 88
    check-cast p2, Lnd0;

    .line 89
    .line 90
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p0, Lyp;

    .line 93
    .line 94
    check-cast v1, Ljava/util/Map;

    .line 95
    .line 96
    invoke-direct {p1, p2, v7, p0, v1}, Lon;-><init>(Lnd0;Lq60;Lyp;Ljava/util/Map;)V

    .line 97
    .line 98
    .line 99
    return-object p1

    .line 100
    :pswitch_5
    move-object v7, p2

    .line 101
    new-instance p2, Lon;

    .line 102
    .line 103
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast p0, Lma0;

    .line 106
    .line 107
    check-cast v1, Lkotlin/jvm/functions/Function2;

    .line 108
    .line 109
    const/4 v0, 0x4

    .line 110
    invoke-direct {p2, p0, v1, v7, v0}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 111
    .line 112
    .line 113
    iput-object p1, p2, Lon;->Z:Ljava/lang/Object;

    .line 114
    .line 115
    return-object p2

    .line 116
    :pswitch_6
    move-object v7, p2

    .line 117
    new-instance p2, Lon;

    .line 118
    .line 119
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 120
    .line 121
    check-cast p0, Lsj2;

    .line 122
    .line 123
    const/4 v0, 0x3

    .line 124
    invoke-direct {p2, p0, v1, v7, v0}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 125
    .line 126
    .line 127
    iput-object p1, p2, Lon;->Z:Ljava/lang/Object;

    .line 128
    .line 129
    return-object p2

    .line 130
    :pswitch_7
    move-object v7, p2

    .line 131
    new-instance p2, Lon;

    .line 132
    .line 133
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast p0, Ljt0;

    .line 136
    .line 137
    check-cast v1, Lb00;

    .line 138
    .line 139
    const/4 v0, 0x2

    .line 140
    invoke-direct {p2, p0, v1, v7, v0}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 141
    .line 142
    .line 143
    iput-object p1, p2, Lon;->Z:Ljava/lang/Object;

    .line 144
    .line 145
    return-object p2

    .line 146
    :pswitch_8
    move-object v7, p2

    .line 147
    new-instance v3, Lon;

    .line 148
    .line 149
    iget-object p1, p0, Lon;->Z:Ljava/lang/Object;

    .line 150
    .line 151
    move-object v4, p1

    .line 152
    check-cast v4, Lpv;

    .line 153
    .line 154
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 155
    .line 156
    move-object v5, p0

    .line 157
    check-cast v5, Ljava/lang/String;

    .line 158
    .line 159
    move-object v6, v1

    .line 160
    check-cast v6, Lb5;

    .line 161
    .line 162
    const/4 v8, 0x1

    .line 163
    invoke-direct/range {v3 .. v8}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 164
    .line 165
    .line 166
    return-object v3

    .line 167
    :pswitch_9
    move-object v7, p2

    .line 168
    new-instance v3, Lon;

    .line 169
    .line 170
    iget-object p1, p0, Lon;->Z:Ljava/lang/Object;

    .line 171
    .line 172
    move-object v4, p1

    .line 173
    check-cast v4, Lpe;

    .line 174
    .line 175
    iget-object p0, p0, Lon;->Y:Ljava/lang/Object;

    .line 176
    .line 177
    move-object v5, p0

    .line 178
    check-cast v5, Ljava/lang/String;

    .line 179
    .line 180
    move-object v6, v1

    .line 181
    check-cast v6, Lsn;

    .line 182
    .line 183
    const/4 v8, 0x0

    .line 184
    invoke-direct/range {v3 .. v8}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 185
    .line 186
    .line 187
    return-object v3

    .line 188
    nop

    .line 189
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lon;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lj62;

    .line 9
    .line 10
    check-cast p2, Lq60;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lon;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    check-cast p1, Lp70;

    .line 24
    .line 25
    check-cast p2, Lq60;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lon;

    .line 32
    .line 33
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_1
    check-cast p1, Lp70;

    .line 39
    .line 40
    check-cast p2, Lq60;

    .line 41
    .line 42
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Lon;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_2
    check-cast p1, Ljava/util/List;

    .line 54
    .line 55
    check-cast p2, Lq60;

    .line 56
    .line 57
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    check-cast p0, Lon;

    .line 62
    .line 63
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0

    .line 68
    :pswitch_3
    check-cast p1, Ltl2;

    .line 69
    .line 70
    check-cast p2, Lq60;

    .line 71
    .line 72
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    check-cast p0, Lon;

    .line 77
    .line 78
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0

    .line 83
    :pswitch_4
    check-cast p1, Lp70;

    .line 84
    .line 85
    check-cast p2, Lq60;

    .line 86
    .line 87
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    check-cast p0, Lon;

    .line 92
    .line 93
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    return-object p0

    .line 98
    :pswitch_5
    check-cast p1, Lp70;

    .line 99
    .line 100
    check-cast p2, Lq60;

    .line 101
    .line 102
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    check-cast p0, Lon;

    .line 107
    .line 108
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    return-object p0

    .line 113
    :pswitch_6
    check-cast p1, Lp70;

    .line 114
    .line 115
    check-cast p2, Lq60;

    .line 116
    .line 117
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    check-cast p0, Lon;

    .line 122
    .line 123
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    return-object p0

    .line 128
    :pswitch_7
    check-cast p1, Lp70;

    .line 129
    .line 130
    check-cast p2, Lq60;

    .line 131
    .line 132
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    check-cast p0, Lon;

    .line 137
    .line 138
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    return-object p0

    .line 143
    :pswitch_8
    check-cast p1, Lp70;

    .line 144
    .line 145
    check-cast p2, Lq60;

    .line 146
    .line 147
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    check-cast p0, Lon;

    .line 152
    .line 153
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object p0

    .line 157
    return-object p0

    .line 158
    :pswitch_9
    check-cast p1, Lp70;

    .line 159
    .line 160
    check-cast p2, Lq60;

    .line 161
    .line 162
    invoke-virtual {p0, p1, p2}, Lon;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 163
    .line 164
    .line 165
    move-result-object p0

    .line 166
    check-cast p0, Lon;

    .line 167
    .line 168
    invoke-virtual {p0, v1}, Lon;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object p0

    .line 172
    return-object p0

    .line 173
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lon;->W:B

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    const/4 v3, 0x5

    .line 7
    const/4 v4, 0x0

    .line 8
    const/4 v5, 0x2

    .line 9
    const/4 v6, 0x1

    .line 10
    const/4 v7, 0x0

    .line 11
    packed-switch v1, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    iget-object v1, v0, Lon;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v1, Lby2;

    .line 17
    .line 18
    sget-object v2, Lq70;->W:Lq70;

    .line 19
    .line 20
    iget-boolean v8, v0, Lon;->X:Z

    .line 21
    .line 22
    if-eqz v8, :cond_1

    .line 23
    .line 24
    if-ne v8, v6, :cond_0

    .line 25
    .line 26
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 31
    .line 32
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    goto :goto_1

    .line 36
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    iget-object v7, v0, Lon;->Z:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v7, Lj62;

    .line 42
    .line 43
    new-instance v8, Lwb2;

    .line 44
    .line 45
    invoke-direct {v8, v7, v3}, Lwb2;-><init>(Ljava/lang/Object;B)V

    .line 46
    .line 47
    .line 48
    iget-object v3, v1, Lby2;->W:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v3, Lt93;

    .line 51
    .line 52
    iget-object v9, v0, Lon;->a0:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v9, Landroid/app/Activity;

    .line 55
    .line 56
    new-instance v10, Lla;

    .line 57
    .line 58
    invoke-direct {v10, v5}, Lla;-><init>(B)V

    .line 59
    .line 60
    .line 61
    invoke-interface {v3, v9, v10, v8}, Lt93;->b(Landroid/content/Context;Lla;Lwb2;)V

    .line 62
    .line 63
    .line 64
    new-instance v3, Lca3;

    .line 65
    .line 66
    invoke-direct {v3, v1, v8, v4}, Lca3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 67
    .line 68
    .line 69
    iput-boolean v6, v0, Lon;->X:Z

    .line 70
    .line 71
    invoke-static {v7, v3, v0}, Lxv3;->a(Lj62;Lsy0;Ls60;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    if-ne v0, v2, :cond_2

    .line 76
    .line 77
    move-object v7, v2

    .line 78
    goto :goto_1

    .line 79
    :cond_2
    :goto_0
    sget-object v7, Ln13;->a:Ln13;

    .line 80
    .line 81
    :goto_1
    return-object v7

    .line 82
    :pswitch_0
    sget-object v1, Lq70;->W:Lq70;

    .line 83
    .line 84
    iget-boolean v3, v0, Lon;->X:Z

    .line 85
    .line 86
    if-eqz v3, :cond_4

    .line 87
    .line 88
    if-ne v3, v6, :cond_3

    .line 89
    .line 90
    iget-object v1, v0, Lon;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast v1, Ldp2;

    .line 93
    .line 94
    iget-object v0, v0, Lon;->Z:Ljava/lang/Object;

    .line 95
    .line 96
    check-cast v0, Lju1;

    .line 97
    .line 98
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    move-object v4, v0

    .line 102
    goto :goto_2

    .line 103
    :cond_3
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 104
    .line 105
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    goto :goto_3

    .line 109
    :cond_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    iget-object v3, v0, Lon;->a0:Ljava/lang/Object;

    .line 113
    .line 114
    check-cast v3, Ldp2;

    .line 115
    .line 116
    iget-object v4, v3, Ldp2;->Y:Lju1;

    .line 117
    .line 118
    iput-object v4, v0, Lon;->Z:Ljava/lang/Object;

    .line 119
    .line 120
    iput-object v3, v0, Lon;->Y:Ljava/lang/Object;

    .line 121
    .line 122
    iput-boolean v6, v0, Lon;->X:Z

    .line 123
    .line 124
    invoke-virtual {v4, v0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    if-ne v0, v1, :cond_5

    .line 129
    .line 130
    move-object v7, v1

    .line 131
    goto :goto_3

    .line 132
    :cond_5
    move-object v1, v3

    .line 133
    :cond_6
    :goto_2
    :try_start_0
    iget-object v0, v1, Ldp2;->a0:Ljava/util/LinkedList;

    .line 134
    .line 135
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 136
    .line 137
    .line 138
    move-result v0

    .line 139
    if-nez v0, :cond_7

    .line 140
    .line 141
    iget-object v0, v1, Ldp2;->a0:Ljava/util/LinkedList;

    .line 142
    .line 143
    invoke-virtual {v0}, Ljava/util/LinkedList;->poll()Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    check-cast v0, Lzo2;

    .line 148
    .line 149
    if-eqz v0, :cond_6

    .line 150
    .line 151
    iget-object v0, v0, Lzo2;->d:Lp30;

    .line 152
    .line 153
    new-instance v3, Lcc1;

    .line 154
    .line 155
    const-string v5, "Capture request is cancelled due to a reset"

    .line 156
    .line 157
    invoke-direct {v3, v5, v2, v7}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 158
    .line 159
    .line 160
    invoke-virtual {v0, v3}, Lp30;->g0(Ljava/lang/Throwable;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 161
    .line 162
    .line 163
    goto :goto_2

    .line 164
    :cond_7
    invoke-interface {v4, v7}, Lhu1;->b(Ljava/lang/Object;)V

    .line 165
    .line 166
    .line 167
    sget-object v7, Ln13;->a:Ln13;

    .line 168
    .line 169
    :goto_3
    return-object v7

    .line 170
    :catchall_0
    move-exception v0

    .line 171
    invoke-interface {v4, v7}, Lhu1;->b(Ljava/lang/Object;)V

    .line 172
    .line 173
    .line 174
    throw v0

    .line 175
    :pswitch_1
    iget-object v1, v0, Lon;->Y:Ljava/lang/Object;

    .line 176
    .line 177
    sget-object v2, Lq70;->W:Lq70;

    .line 178
    .line 179
    iget-boolean v3, v0, Lon;->X:Z

    .line 180
    .line 181
    if-eqz v3, :cond_9

    .line 182
    .line 183
    if-ne v3, v6, :cond_8

    .line 184
    .line 185
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 186
    .line 187
    .line 188
    goto :goto_4

    .line 189
    :cond_8
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 190
    .line 191
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    goto :goto_5

    .line 195
    :cond_9
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    const-string v3, "CXCP"

    .line 199
    .line 200
    new-instance v4, Ljava/lang/StringBuilder;

    .line 201
    .line 202
    const-string v5, "PruningProcessingQueue: Processing "

    .line 203
    .line 204
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 208
    .line 209
    .line 210
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object v4

    .line 214
    invoke-static {v3, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 215
    .line 216
    .line 217
    iget-object v3, v0, Lon;->Z:Ljava/lang/Object;

    .line 218
    .line 219
    check-cast v3, Ll8;

    .line 220
    .line 221
    iget-object v3, v3, Ll8;->Y:Ljava/lang/Object;

    .line 222
    .line 223
    check-cast v3, Lhl;

    .line 224
    .line 225
    iget-object v4, v0, Lon;->a0:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast v4, Lp30;

    .line 228
    .line 229
    iput-boolean v6, v0, Lon;->X:Z

    .line 230
    .line 231
    invoke-virtual {v3, v1, v4, v0}, Lhl;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    move-result-object v0

    .line 235
    if-ne v0, v2, :cond_a

    .line 236
    .line 237
    move-object v7, v2

    .line 238
    goto :goto_5

    .line 239
    :cond_a
    :goto_4
    sget-object v7, Ln13;->a:Ln13;

    .line 240
    .line 241
    :goto_5
    return-object v7

    .line 242
    :pswitch_2
    iget-object v1, v0, Lon;->a0:Ljava/lang/Object;

    .line 243
    .line 244
    check-cast v1, Lmc2;

    .line 245
    .line 246
    iget-object v2, v0, Lon;->Y:Ljava/lang/Object;

    .line 247
    .line 248
    check-cast v2, Lxz2;

    .line 249
    .line 250
    const-string v3, "PipePresenceSrc"

    .line 251
    .line 252
    iget-object v5, v0, Lon;->Z:Ljava/lang/Object;

    .line 253
    .line 254
    move-object v8, v5

    .line 255
    check-cast v8, Ljava/util/List;

    .line 256
    .line 257
    sget-object v5, Lq70;->W:Lq70;

    .line 258
    .line 259
    iget-boolean v9, v0, Lon;->X:Z

    .line 260
    .line 261
    if-eqz v9, :cond_c

    .line 262
    .line 263
    if-ne v9, v6, :cond_b

    .line 264
    .line 265
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 266
    .line 267
    .line 268
    goto :goto_6

    .line 269
    :cond_b
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 270
    .line 271
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    goto :goto_8

    .line 275
    :cond_c
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 276
    .line 277
    .line 278
    const/4 v12, 0x0

    .line 279
    const/16 v13, 0x3f

    .line 280
    .line 281
    const/4 v9, 0x0

    .line 282
    const/4 v10, 0x0

    .line 283
    const/4 v11, 0x0

    .line 284
    invoke-static/range {v8 .. v13}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v9

    .line 288
    const-string v10, "Flow emitted new camera set: "

    .line 289
    .line 290
    invoke-virtual {v10, v9}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 291
    .line 292
    .line 293
    move-result-object v9

    .line 294
    invoke-static {v3, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 295
    .line 296
    .line 297
    iget-object v9, v2, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 298
    .line 299
    invoke-virtual {v9}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 300
    .line 301
    .line 302
    move-result v9

    .line 303
    if-eqz v9, :cond_f

    .line 304
    .line 305
    iget-boolean v9, v1, Lmc2;->W:Z

    .line 306
    .line 307
    if-eqz v9, :cond_e

    .line 308
    .line 309
    const-string v8, "Handling first camera set, triggering fresh query."

    .line 310
    .line 311
    invoke-static {v3, v8}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 312
    .line 313
    .line 314
    invoke-virtual {v2}, Lxz2;->p()Lom1;

    .line 315
    .line 316
    .line 317
    move-result-object v2

    .line 318
    iput-object v7, v0, Lon;->Z:Ljava/lang/Object;

    .line 319
    .line 320
    iput-boolean v6, v0, Lon;->X:Z

    .line 321
    .line 322
    invoke-static {v2, v0}, Lti3;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 323
    .line 324
    .line 325
    move-result-object v0

    .line 326
    if-ne v0, v5, :cond_d

    .line 327
    .line 328
    move-object v7, v5

    .line 329
    goto :goto_8

    .line 330
    :cond_d
    :goto_6
    iput-boolean v4, v1, Lmc2;->W:Z

    .line 331
    .line 332
    goto :goto_7

    .line 333
    :cond_e
    invoke-virtual {v2, v8, v7}, Lxz2;->h(Ljava/util/List;Ljava/lang/Throwable;)V

    .line 334
    .line 335
    .line 336
    goto :goto_7

    .line 337
    :cond_f
    const-string v0, "Ignoring camera update because monitoring is stopped."

    .line 338
    .line 339
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 340
    .line 341
    .line 342
    move-result v0

    .line 343
    new-instance v1, Ljava/lang/Integer;

    .line 344
    .line 345
    invoke-direct {v1, v0}, Ljava/lang/Integer;-><init>(I)V

    .line 346
    .line 347
    .line 348
    :goto_7
    sget-object v7, Ln13;->a:Ln13;

    .line 349
    .line 350
    :goto_8
    return-object v7

    .line 351
    :pswitch_3
    iget-object v1, v0, Lon;->a0:Ljava/lang/Object;

    .line 352
    .line 353
    move-object v8, v1

    .line 354
    check-cast v8, Lgl2;

    .line 355
    .line 356
    sget-object v1, Lq70;->W:Lq70;

    .line 357
    .line 358
    iget-boolean v2, v0, Lon;->X:Z

    .line 359
    .line 360
    if-eqz v2, :cond_11

    .line 361
    .line 362
    if-ne v2, v6, :cond_10

    .line 363
    .line 364
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 365
    .line 366
    .line 367
    goto :goto_9

    .line 368
    :cond_10
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 369
    .line 370
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 371
    .line 372
    .line 373
    goto :goto_a

    .line 374
    :cond_11
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 375
    .line 376
    .line 377
    iget-object v2, v0, Lon;->Z:Ljava/lang/Object;

    .line 378
    .line 379
    check-cast v2, Ltl2;

    .line 380
    .line 381
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 382
    .line 383
    .line 384
    move-result v2

    .line 385
    if-eqz v2, :cond_13

    .line 386
    .line 387
    if-eq v2, v6, :cond_14

    .line 388
    .line 389
    if-ne v2, v5, :cond_12

    .line 390
    .line 391
    monitor-enter v8

    .line 392
    :try_start_1
    invoke-virtual {v8}, Lgl2;->n()J

    .line 393
    .line 394
    .line 395
    move-result-wide v0

    .line 396
    iget v2, v8, Lgl2;->g0:I

    .line 397
    .line 398
    int-to-long v2, v2

    .line 399
    add-long v9, v0, v2

    .line 400
    .line 401
    iget-wide v11, v8, Lgl2;->f0:J

    .line 402
    .line 403
    invoke-virtual {v8}, Lgl2;->n()J

    .line 404
    .line 405
    .line 406
    move-result-wide v0

    .line 407
    iget v2, v8, Lgl2;->g0:I

    .line 408
    .line 409
    int-to-long v2, v2

    .line 410
    add-long v13, v0, v2

    .line 411
    .line 412
    invoke-virtual {v8}, Lgl2;->n()J

    .line 413
    .line 414
    .line 415
    move-result-wide v0

    .line 416
    iget v2, v8, Lgl2;->g0:I

    .line 417
    .line 418
    int-to-long v2, v2

    .line 419
    add-long/2addr v0, v2

    .line 420
    iget v2, v8, Lgl2;->h0:I

    .line 421
    .line 422
    int-to-long v2, v2

    .line 423
    add-long v15, v0, v2

    .line 424
    .line 425
    invoke-virtual/range {v8 .. v16}, Lgl2;->t(JJJJ)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 426
    .line 427
    .line 428
    monitor-exit v8

    .line 429
    goto :goto_9

    .line 430
    :catchall_1
    move-exception v0

    .line 431
    monitor-exit v8

    .line 432
    throw v0

    .line 433
    :cond_12
    invoke-static {}, Lw41;->a()V

    .line 434
    .line 435
    .line 436
    goto :goto_a

    .line 437
    :cond_13
    iget-object v2, v0, Lon;->Y:Ljava/lang/Object;

    .line 438
    .line 439
    check-cast v2, Lit0;

    .line 440
    .line 441
    iput-boolean v6, v0, Lon;->X:Z

    .line 442
    .line 443
    invoke-interface {v2, v8, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 444
    .line 445
    .line 446
    move-result-object v0

    .line 447
    if-ne v0, v1, :cond_14

    .line 448
    .line 449
    move-object v7, v1

    .line 450
    goto :goto_a

    .line 451
    :cond_14
    :goto_9
    sget-object v7, Ln13;->a:Ln13;

    .line 452
    .line 453
    :goto_a
    return-object v7

    .line 454
    :pswitch_4
    sget-object v1, Lq70;->W:Lq70;

    .line 455
    .line 456
    iget-boolean v2, v0, Lon;->X:Z

    .line 457
    .line 458
    if-eqz v2, :cond_16

    .line 459
    .line 460
    if-ne v2, v6, :cond_15

    .line 461
    .line 462
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 463
    .line 464
    .line 465
    move-object/from16 v0, p1

    .line 466
    .line 467
    goto :goto_b

    .line 468
    :cond_15
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 469
    .line 470
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 471
    .line 472
    .line 473
    move-object v0, v7

    .line 474
    goto :goto_b

    .line 475
    :cond_16
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 476
    .line 477
    .line 478
    iget-object v2, v0, Lon;->Z:Ljava/lang/Object;

    .line 479
    .line 480
    check-cast v2, Lnd0;

    .line 481
    .line 482
    invoke-virtual {v2}, Lnd0;->m()Le33;

    .line 483
    .line 484
    .line 485
    move-result-object v2

    .line 486
    iget-object v3, v0, Lon;->Y:Ljava/lang/Object;

    .line 487
    .line 488
    check-cast v3, Lyp;

    .line 489
    .line 490
    iget-object v4, v0, Lon;->a0:Ljava/lang/Object;

    .line 491
    .line 492
    check-cast v4, Ljava/util/Map;

    .line 493
    .line 494
    invoke-virtual {v2, v3, v4}, Le33;->f(Lyp;Ljava/util/Map;)Lad0;

    .line 495
    .line 496
    .line 497
    move-result-object v2

    .line 498
    iput-boolean v6, v0, Lon;->X:Z

    .line 499
    .line 500
    check-cast v2, Lp30;

    .line 501
    .line 502
    invoke-virtual {v2, v0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 503
    .line 504
    .line 505
    move-result-object v0

    .line 506
    if-ne v0, v1, :cond_17

    .line 507
    .line 508
    move-object v0, v1

    .line 509
    :cond_17
    :goto_b
    return-object v0

    .line 510
    :pswitch_5
    iget-object v1, v0, Lon;->Y:Ljava/lang/Object;

    .line 511
    .line 512
    check-cast v1, Lma0;

    .line 513
    .line 514
    sget-object v3, Lq70;->W:Lq70;

    .line 515
    .line 516
    iget-boolean v4, v0, Lon;->X:Z

    .line 517
    .line 518
    if-eqz v4, :cond_19

    .line 519
    .line 520
    if-ne v4, v6, :cond_18

    .line 521
    .line 522
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 523
    .line 524
    .line 525
    move-object/from16 v7, p1

    .line 526
    .line 527
    goto/16 :goto_c

    .line 528
    .line 529
    :cond_18
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 530
    .line 531
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 532
    .line 533
    .line 534
    goto/16 :goto_c

    .line 535
    .line 536
    :cond_19
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 537
    .line 538
    .line 539
    iget-object v4, v0, Lon;->Z:Ljava/lang/Object;

    .line 540
    .line 541
    check-cast v4, Lp70;

    .line 542
    .line 543
    new-instance v8, Lp30;

    .line 544
    .line 545
    invoke-direct {v8}, Lp30;-><init>()V

    .line 546
    .line 547
    .line 548
    iget-object v9, v1, Lma0;->g:Lna0;

    .line 549
    .line 550
    invoke-virtual {v9}, Lna0;->a()Lpo2;

    .line 551
    .line 552
    .line 553
    move-result-object v9

    .line 554
    instance-of v10, v9, Ll90;

    .line 555
    .line 556
    if-eqz v10, :cond_1a

    .line 557
    .line 558
    new-instance v10, Lkw1;

    .line 559
    .line 560
    check-cast v9, Ll90;

    .line 561
    .line 562
    iget v9, v9, Lpo2;->a:I

    .line 563
    .line 564
    invoke-direct {v10, v9}, Lpo2;-><init>(I)V

    .line 565
    .line 566
    .line 567
    move-object v9, v10

    .line 568
    :cond_1a
    new-instance v10, Lvr1;

    .line 569
    .line 570
    iget-object v11, v0, Lon;->a0:Ljava/lang/Object;

    .line 571
    .line 572
    check-cast v11, Lkotlin/jvm/functions/Function2;

    .line 573
    .line 574
    invoke-interface {v4}, Lp70;->f()Lg70;

    .line 575
    .line 576
    .line 577
    move-result-object v4

    .line 578
    invoke-direct {v10, v11, v8, v9, v4}, Lvr1;-><init>(Lkotlin/jvm/functions/Function2;Lp30;Lpo2;Lg70;)V

    .line 579
    .line 580
    .line 581
    iget-object v1, v1, Lma0;->k:Lpe;

    .line 582
    .line 583
    iget-object v4, v1, Lpe;->Y:Ljava/lang/Object;

    .line 584
    .line 585
    check-cast v4, Lkl;

    .line 586
    .line 587
    invoke-interface {v4, v10}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 588
    .line 589
    .line 590
    move-result-object v4

    .line 591
    instance-of v9, v4, Li00;

    .line 592
    .line 593
    if-eqz v9, :cond_1c

    .line 594
    .line 595
    check-cast v4, Li00;

    .line 596
    .line 597
    iget-object v0, v4, Li00;->a:Ljava/lang/Throwable;

    .line 598
    .line 599
    if-nez v0, :cond_1b

    .line 600
    .line 601
    new-instance v0, Lb20;

    .line 602
    .line 603
    const-string v1, "Channel was closed normally"

    .line 604
    .line 605
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 606
    .line 607
    .line 608
    :cond_1b
    throw v0

    .line 609
    :cond_1c
    instance-of v4, v4, Lj00;

    .line 610
    .line 611
    if-nez v4, :cond_1f

    .line 612
    .line 613
    iget-object v4, v1, Lpe;->Z:Ljava/lang/Object;

    .line 614
    .line 615
    check-cast v4, Lnu0;

    .line 616
    .line 617
    iget-object v4, v4, Lnu0;->X:Ljava/lang/Object;

    .line 618
    .line 619
    check-cast v4, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 620
    .line 621
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->getAndIncrement()I

    .line 622
    .line 623
    .line 624
    move-result v4

    .line 625
    if-nez v4, :cond_1d

    .line 626
    .line 627
    iget-object v4, v1, Lpe;->W:Ljava/lang/Object;

    .line 628
    .line 629
    check-cast v4, Lp70;

    .line 630
    .line 631
    new-instance v9, Lwy;

    .line 632
    .line 633
    invoke-direct {v9, v1, v7, v5}, Lwy;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 634
    .line 635
    .line 636
    invoke-static {v4, v7, v7, v9, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 637
    .line 638
    .line 639
    :cond_1d
    iput-boolean v6, v0, Lon;->X:Z

    .line 640
    .line 641
    invoke-virtual {v8, v0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 642
    .line 643
    .line 644
    move-result-object v0

    .line 645
    if-ne v0, v3, :cond_1e

    .line 646
    .line 647
    move-object v7, v3

    .line 648
    goto :goto_c

    .line 649
    :cond_1e
    move-object v7, v0

    .line 650
    goto :goto_c

    .line 651
    :cond_1f
    const-string v0, "Check failed."

    .line 652
    .line 653
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 654
    .line 655
    .line 656
    :goto_c
    return-object v7

    .line 657
    :pswitch_6
    sget-object v1, Ln13;->a:Ln13;

    .line 658
    .line 659
    sget-object v2, Lq70;->W:Lq70;

    .line 660
    .line 661
    iget-boolean v3, v0, Lon;->X:Z

    .line 662
    .line 663
    if-eqz v3, :cond_21

    .line 664
    .line 665
    if-ne v3, v6, :cond_20

    .line 666
    .line 667
    :try_start_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 668
    .line 669
    .line 670
    goto :goto_d

    .line 671
    :cond_20
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 672
    .line 673
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 674
    .line 675
    .line 676
    goto :goto_f

    .line 677
    :cond_21
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 678
    .line 679
    .line 680
    iget-object v3, v0, Lon;->Z:Ljava/lang/Object;

    .line 681
    .line 682
    check-cast v3, Lp70;

    .line 683
    .line 684
    iget-object v3, v0, Lon;->Y:Ljava/lang/Object;

    .line 685
    .line 686
    check-cast v3, Lsj2;

    .line 687
    .line 688
    iget-object v4, v0, Lon;->a0:Ljava/lang/Object;

    .line 689
    .line 690
    :try_start_3
    iput-boolean v6, v0, Lon;->X:Z

    .line 691
    .line 692
    invoke-interface {v3, v0, v4}, Lsj2;->a(Lq60;Ljava/lang/Object;)Ljava/lang/Object;

    .line 693
    .line 694
    .line 695
    move-result-object v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 696
    if-ne v0, v2, :cond_22

    .line 697
    .line 698
    move-object v7, v2

    .line 699
    goto :goto_f

    .line 700
    :cond_22
    :goto_d
    move-object v2, v1

    .line 701
    goto :goto_e

    .line 702
    :catchall_2
    move-exception v0

    .line 703
    new-instance v2, Lye2;

    .line 704
    .line 705
    invoke-direct {v2, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 706
    .line 707
    .line 708
    :goto_e
    instance-of v0, v2, Lye2;

    .line 709
    .line 710
    if-eqz v0, :cond_23

    .line 711
    .line 712
    invoke-static {v2}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 713
    .line 714
    .line 715
    move-result-object v0

    .line 716
    new-instance v1, Li00;

    .line 717
    .line 718
    invoke-direct {v1, v0}, Li00;-><init>(Ljava/lang/Throwable;)V

    .line 719
    .line 720
    .line 721
    :cond_23
    new-instance v7, Lk00;

    .line 722
    .line 723
    invoke-direct {v7, v1}, Lk00;-><init>(Ljava/lang/Object;)V

    .line 724
    .line 725
    .line 726
    :goto_f
    return-object v7

    .line 727
    :pswitch_7
    sget-object v1, Ln13;->a:Ln13;

    .line 728
    .line 729
    sget-object v2, Lq70;->W:Lq70;

    .line 730
    .line 731
    iget-boolean v4, v0, Lon;->X:Z

    .line 732
    .line 733
    if-eqz v4, :cond_26

    .line 734
    .line 735
    if-ne v4, v6, :cond_25

    .line 736
    .line 737
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 738
    .line 739
    .line 740
    :cond_24
    move-object v7, v1

    .line 741
    goto :goto_10

    .line 742
    :cond_25
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 743
    .line 744
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 745
    .line 746
    .line 747
    goto :goto_10

    .line 748
    :cond_26
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 749
    .line 750
    .line 751
    iget-object v4, v0, Lon;->Z:Ljava/lang/Object;

    .line 752
    .line 753
    check-cast v4, Lp70;

    .line 754
    .line 755
    iget-object v5, v0, Lon;->Y:Ljava/lang/Object;

    .line 756
    .line 757
    check-cast v5, Ljt0;

    .line 758
    .line 759
    iget-object v8, v0, Lon;->a0:Ljava/lang/Object;

    .line 760
    .line 761
    check-cast v8, Lb00;

    .line 762
    .line 763
    iget-object v9, v8, Lb00;->W:Lg70;

    .line 764
    .line 765
    iget v10, v8, Lb00;->X:I

    .line 766
    .line 767
    const/4 v11, -0x3

    .line 768
    if-ne v10, v11, :cond_27

    .line 769
    .line 770
    const/4 v10, -0x2

    .line 771
    :cond_27
    iget-object v11, v8, Lb00;->Y:Lyk;

    .line 772
    .line 773
    sget-object v12, Ls70;->Y:Ls70;

    .line 774
    .line 775
    new-instance v13, Lmn;

    .line 776
    .line 777
    invoke-direct {v13, v8, v7, v3}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 778
    .line 779
    .line 780
    const/4 v3, 0x4

    .line 781
    invoke-static {v10, v11, v7, v3}, Lsq2;->a(ILyk;Lkotlin/jvm/functions/Function1;I)Lkl;

    .line 782
    .line 783
    .line 784
    move-result-object v3

    .line 785
    invoke-static {v4, v9}, Lvy3;->b(Lp70;Lg70;)Lg70;

    .line 786
    .line 787
    .line 788
    move-result-object v4

    .line 789
    new-instance v7, Lj62;

    .line 790
    .line 791
    invoke-direct {v7, v4, v3}, Lj62;-><init>(Lg70;Lkl;)V

    .line 792
    .line 793
    .line 794
    invoke-virtual {v7, v12, v7, v13}, Ll;->i0(Ls70;Ll;Lkotlin/jvm/functions/Function2;)V

    .line 795
    .line 796
    .line 797
    iput-boolean v6, v0, Lon;->X:Z

    .line 798
    .line 799
    invoke-static {v5, v7, v6, v0}, Lz04;->a(Ljt0;Lj62;ZLs60;)Ljava/lang/Object;

    .line 800
    .line 801
    .line 802
    move-result-object v0

    .line 803
    if-eq v0, v2, :cond_28

    .line 804
    .line 805
    move-object v0, v1

    .line 806
    :cond_28
    if-ne v0, v2, :cond_24

    .line 807
    .line 808
    move-object v7, v2

    .line 809
    :goto_10
    return-object v7

    .line 810
    :pswitch_8
    iget-object v1, v0, Lon;->a0:Ljava/lang/Object;

    .line 811
    .line 812
    check-cast v1, Lb5;

    .line 813
    .line 814
    iget-object v2, v0, Lon;->Y:Ljava/lang/Object;

    .line 815
    .line 816
    check-cast v2, Ljava/lang/String;

    .line 817
    .line 818
    sget-object v3, Lq70;->W:Lq70;

    .line 819
    .line 820
    iget-boolean v4, v0, Lon;->X:Z

    .line 821
    .line 822
    if-eqz v4, :cond_2a

    .line 823
    .line 824
    if-ne v4, v6, :cond_29

    .line 825
    .line 826
    :try_start_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 827
    .line 828
    .line 829
    goto :goto_11

    .line 830
    :cond_29
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 831
    .line 832
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 833
    .line 834
    .line 835
    goto :goto_11

    .line 836
    :cond_2a
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 837
    .line 838
    .line 839
    :try_start_5
    iget-object v4, v0, Lon;->Z:Ljava/lang/Object;

    .line 840
    .line 841
    check-cast v4, Lpv;

    .line 842
    .line 843
    iget-object v4, v4, Lpv;->a:Lmj3;

    .line 844
    .line 845
    iput-boolean v6, v0, Lon;->X:Z

    .line 846
    .line 847
    invoke-virtual {v4, v2, v1}, Lmj3;->z(Ljava/lang/String;Landroid/hardware/camera2/CameraDevice$StateCallback;)V

    .line 848
    .line 849
    .line 850
    sget-object v0, Ln13;->a:Ln13;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_0

    .line 851
    .line 852
    if-ne v0, v3, :cond_2c

    .line 853
    .line 854
    move-object v7, v3

    .line 855
    goto :goto_11

    .line 856
    :catch_0
    move-exception v0

    .line 857
    const-string v3, "CXCP"

    .line 858
    .line 859
    invoke-static {v2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 860
    .line 861
    .line 862
    move-result-object v2

    .line 863
    const-string v4, "Failed to open "

    .line 864
    .line 865
    invoke-virtual {v4, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 866
    .line 867
    .line 868
    move-result-object v2

    .line 869
    invoke-static {v3, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 870
    .line 871
    .line 872
    invoke-static {v0}, Lhx3;->a(Ljava/lang/Exception;)I

    .line 873
    .line 874
    .line 875
    move-result v2

    .line 876
    if-eqz v2, :cond_2b

    .line 877
    .line 878
    new-instance v3, Lz4;

    .line 879
    .line 880
    sget-object v4, Lz10;->b0:Lz10;

    .line 881
    .line 882
    new-instance v6, Lbs;

    .line 883
    .line 884
    invoke-direct {v6, v2}, Lbs;-><init>(I)V

    .line 885
    .line 886
    .line 887
    invoke-direct {v3, v4, v6, v0, v5}, Lz4;-><init>(Lz10;Lbs;Ljava/lang/Exception;I)V

    .line 888
    .line 889
    .line 890
    invoke-virtual {v1, v7, v3}, Lb5;->c(Landroid/hardware/camera2/CameraDevice;Lz4;)V

    .line 891
    .line 892
    .line 893
    :cond_2b
    invoke-static {v0}, Lhx3;->a(Ljava/lang/Exception;)I

    .line 894
    .line 895
    .line 896
    :cond_2c
    :goto_11
    return-object v7

    .line 897
    :pswitch_9
    sget-object v1, Lq70;->W:Lq70;

    .line 898
    .line 899
    iget-boolean v2, v0, Lon;->X:Z

    .line 900
    .line 901
    if-eqz v2, :cond_2e

    .line 902
    .line 903
    if-ne v2, v6, :cond_2d

    .line 904
    .line 905
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 906
    .line 907
    .line 908
    goto :goto_12

    .line 909
    :cond_2d
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 910
    .line 911
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 912
    .line 913
    .line 914
    goto :goto_13

    .line 915
    :cond_2e
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 916
    .line 917
    .line 918
    iget-object v2, v0, Lon;->Z:Ljava/lang/Object;

    .line 919
    .line 920
    check-cast v2, Lpe;

    .line 921
    .line 922
    iget-object v2, v2, Lpe;->Z:Ljava/lang/Object;

    .line 923
    .line 924
    check-cast v2, Lbn;

    .line 925
    .line 926
    new-instance v3, Lnn;

    .line 927
    .line 928
    iget-object v5, v0, Lon;->Y:Ljava/lang/Object;

    .line 929
    .line 930
    check-cast v5, Ljava/lang/String;

    .line 931
    .line 932
    iget-object v7, v0, Lon;->a0:Ljava/lang/Object;

    .line 933
    .line 934
    check-cast v7, Lsn;

    .line 935
    .line 936
    invoke-direct {v3, v5, v7, v4}, Lnn;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 937
    .line 938
    .line 939
    iput-boolean v6, v0, Lon;->X:Z

    .line 940
    .line 941
    invoke-virtual {v2, v3, v0}, Lb00;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 942
    .line 943
    .line 944
    move-result-object v0

    .line 945
    if-ne v0, v1, :cond_2f

    .line 946
    .line 947
    move-object v7, v1

    .line 948
    goto :goto_13

    .line 949
    :cond_2f
    :goto_12
    sget-object v7, Ln13;->a:Ln13;

    .line 950
    .line 951
    :goto_13
    return-object v7

    .line 952
    nop

    .line 953
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
