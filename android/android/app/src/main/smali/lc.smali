.class public final Llc;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 13
    iput-byte p4, p0, Llc;->W:B

    iput-object p1, p0, Llc;->Y:Ljava/lang/Object;

    iput-object p2, p0, Llc;->X:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 12
    iput-byte p3, p0, Llc;->W:B

    iput-object p1, p0, Llc;->X:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lkotlin/jvm/functions/Function1;Lq60;)V
    .locals 1

    const/4 v0, 0x4

    iput-byte v0, p0, Llc;->W:B

    .line 14
    iput-object p1, p0, Llc;->X:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Lq60;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Llc;->W:B

    .line 2
    .line 3
    iput-object p2, p0, Llc;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p3, p0, Llc;->X:Ljava/lang/Object;

    .line 6
    .line 7
    const/4 p2, 0x2

    .line 8
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Llc;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Llc;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Llc;

    .line 9
    .line 10
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lok2;

    .line 13
    .line 14
    check-cast v1, Lyc0;

    .line 15
    .line 16
    const/16 v0, 0xe

    .line 17
    .line 18
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :pswitch_0
    new-instance p1, Llc;

    .line 23
    .line 24
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Loo2;

    .line 27
    .line 28
    check-cast v1, Loc2;

    .line 29
    .line 30
    const/16 v0, 0xd

    .line 31
    .line 32
    invoke-direct {p1, p2, p0, v1, v0}, Llc;-><init>(Lq60;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 33
    .line 34
    .line 35
    return-object p1

    .line 36
    :pswitch_1
    new-instance p1, Llc;

    .line 37
    .line 38
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast p0, Ljava/util/Set;

    .line 41
    .line 42
    check-cast v1, Loo2;

    .line 43
    .line 44
    const/16 v0, 0xc

    .line 45
    .line 46
    invoke-direct {p1, p2, p0, v1, v0}, Llc;-><init>(Lq60;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 47
    .line 48
    .line 49
    return-object p1

    .line 50
    :pswitch_2
    new-instance p0, Llc;

    .line 51
    .line 52
    check-cast v1, Ljava/util/Set;

    .line 53
    .line 54
    const/16 v0, 0xb

    .line 55
    .line 56
    invoke-direct {p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 57
    .line 58
    .line 59
    iput-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 60
    .line 61
    return-object p0

    .line 62
    :pswitch_3
    new-instance p1, Llc;

    .line 63
    .line 64
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast p0, Lxz2;

    .line 67
    .line 68
    check-cast v1, Lcn;

    .line 69
    .line 70
    const/16 v0, 0xa

    .line 71
    .line 72
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 73
    .line 74
    .line 75
    return-object p1

    .line 76
    :pswitch_4
    new-instance p1, Llc;

    .line 77
    .line 78
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast p0, Llo1;

    .line 81
    .line 82
    check-cast v1, Ljava/util/List;

    .line 83
    .line 84
    const/16 v0, 0x9

    .line 85
    .line 86
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 87
    .line 88
    .line 89
    return-object p1

    .line 90
    :pswitch_5
    new-instance p1, Llc;

    .line 91
    .line 92
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast p0, Lc91;

    .line 95
    .line 96
    check-cast v1, Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 97
    .line 98
    const/16 v0, 0x8

    .line 99
    .line 100
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 101
    .line 102
    .line 103
    return-object p1

    .line 104
    :pswitch_6
    new-instance p1, Llc;

    .line 105
    .line 106
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 107
    .line 108
    check-cast p0, Lc91;

    .line 109
    .line 110
    check-cast v1, Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 111
    .line 112
    const/4 v0, 0x7

    .line 113
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 114
    .line 115
    .line 116
    return-object p1

    .line 117
    :pswitch_7
    new-instance p1, Llc;

    .line 118
    .line 119
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 120
    .line 121
    check-cast p0, Lcom/margelo/nitro/image/HybridImageView;

    .line 122
    .line 123
    check-cast v1, Lcom/margelo/nitro/image/HybridImage;

    .line 124
    .line 125
    const/4 v0, 0x6

    .line 126
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 127
    .line 128
    .line 129
    return-object p1

    .line 130
    :pswitch_8
    new-instance p0, Llc;

    .line 131
    .line 132
    check-cast v1, Ll90;

    .line 133
    .line 134
    const/4 v0, 0x5

    .line 135
    invoke-direct {p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 136
    .line 137
    .line 138
    iput-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 139
    .line 140
    return-object p0

    .line 141
    :pswitch_9
    new-instance p0, Llc;

    .line 142
    .line 143
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 144
    .line 145
    invoke-direct {p0, v1, p2}, Llc;-><init>(Lkotlin/jvm/functions/Function1;Lq60;)V

    .line 146
    .line 147
    .line 148
    iput-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 149
    .line 150
    return-object p0

    .line 151
    :pswitch_a
    new-instance p1, Llc;

    .line 152
    .line 153
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 154
    .line 155
    check-cast p0, Lzp;

    .line 156
    .line 157
    check-cast v1, Ljava/lang/String;

    .line 158
    .line 159
    const/4 v0, 0x3

    .line 160
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 161
    .line 162
    .line 163
    return-object p1

    .line 164
    :pswitch_b
    new-instance p1, Llc;

    .line 165
    .line 166
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast p0, Lhz;

    .line 169
    .line 170
    check-cast v1, Lj83;

    .line 171
    .line 172
    const/4 v0, 0x2

    .line 173
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 174
    .line 175
    .line 176
    return-object p1

    .line 177
    :pswitch_c
    new-instance p1, Llc;

    .line 178
    .line 179
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 180
    .line 181
    check-cast p0, Lmc;

    .line 182
    .line 183
    check-cast v1, Lnc;

    .line 184
    .line 185
    const/4 v0, 0x1

    .line 186
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 187
    .line 188
    .line 189
    return-object p1

    .line 190
    :pswitch_d
    new-instance p1, Llc;

    .line 191
    .line 192
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 193
    .line 194
    check-cast p0, Lv4;

    .line 195
    .line 196
    check-cast v1, Lnc;

    .line 197
    .line 198
    const/4 v0, 0x0

    .line 199
    invoke-direct {p1, p0, v1, p2, v0}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 200
    .line 201
    .line 202
    return-object p1

    .line 203
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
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
    iget-byte v0, p0, Llc;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lp70;

    .line 9
    .line 10
    check-cast p2, Lq60;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Llc;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-object v1

    .line 22
    :pswitch_0
    check-cast p1, Lp70;

    .line 23
    .line 24
    check-cast p2, Lq60;

    .line 25
    .line 26
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    check-cast p0, Llc;

    .line 31
    .line 32
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    return-object v1

    .line 36
    :pswitch_1
    check-cast p1, Lp70;

    .line 37
    .line 38
    check-cast p2, Lq60;

    .line 39
    .line 40
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    check-cast p0, Llc;

    .line 45
    .line 46
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    return-object v1

    .line 50
    :pswitch_2
    check-cast p1, Lf42;

    .line 51
    .line 52
    check-cast p2, Lq60;

    .line 53
    .line 54
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Llc;

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :pswitch_3
    check-cast p1, Lp70;

    .line 66
    .line 67
    check-cast p2, Lq60;

    .line 68
    .line 69
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    check-cast p0, Llc;

    .line 74
    .line 75
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    return-object v1

    .line 79
    :pswitch_4
    check-cast p1, Lp70;

    .line 80
    .line 81
    check-cast p2, Lq60;

    .line 82
    .line 83
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    check-cast p0, Llc;

    .line 88
    .line 89
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    return-object p0

    .line 94
    :pswitch_5
    check-cast p1, Lp70;

    .line 95
    .line 96
    check-cast p2, Lq60;

    .line 97
    .line 98
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    check-cast p0, Llc;

    .line 103
    .line 104
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    return-object v1

    .line 108
    :pswitch_6
    check-cast p1, Lp70;

    .line 109
    .line 110
    check-cast p2, Lq60;

    .line 111
    .line 112
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    check-cast p0, Llc;

    .line 117
    .line 118
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    return-object v1

    .line 122
    :pswitch_7
    check-cast p1, Lp70;

    .line 123
    .line 124
    check-cast p2, Lq60;

    .line 125
    .line 126
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    check-cast p0, Llc;

    .line 131
    .line 132
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    return-object v1

    .line 136
    :pswitch_8
    check-cast p1, Lpo2;

    .line 137
    .line 138
    check-cast p2, Lq60;

    .line 139
    .line 140
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    check-cast p0, Llc;

    .line 145
    .line 146
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p0

    .line 150
    return-object p0

    .line 151
    :pswitch_9
    check-cast p1, Lo12;

    .line 152
    .line 153
    check-cast p2, Lq60;

    .line 154
    .line 155
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    check-cast p0, Llc;

    .line 160
    .line 161
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    return-object p0

    .line 166
    :pswitch_a
    check-cast p1, Lp70;

    .line 167
    .line 168
    check-cast p2, Lq60;

    .line 169
    .line 170
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 171
    .line 172
    .line 173
    move-result-object p0

    .line 174
    check-cast p0, Llc;

    .line 175
    .line 176
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    move-result-object p0

    .line 180
    return-object p0

    .line 181
    :pswitch_b
    check-cast p1, Lp70;

    .line 182
    .line 183
    check-cast p2, Lq60;

    .line 184
    .line 185
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 186
    .line 187
    .line 188
    move-result-object p0

    .line 189
    check-cast p0, Llc;

    .line 190
    .line 191
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    return-object v1

    .line 195
    :pswitch_c
    check-cast p1, Lp70;

    .line 196
    .line 197
    check-cast p2, Lq60;

    .line 198
    .line 199
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 200
    .line 201
    .line 202
    move-result-object p0

    .line 203
    check-cast p0, Llc;

    .line 204
    .line 205
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    return-object v1

    .line 209
    :pswitch_d
    check-cast p1, Lp70;

    .line 210
    .line 211
    check-cast p2, Lq60;

    .line 212
    .line 213
    invoke-virtual {p0, p1, p2}, Llc;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 214
    .line 215
    .line 216
    move-result-object p0

    .line 217
    check-cast p0, Llc;

    .line 218
    .line 219
    invoke-virtual {p0, v1}, Llc;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    return-object v1

    .line 223
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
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
    .locals 10

    .line 1
    iget-byte v0, p0, Llc;->W:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x0

    .line 5
    const/4 v3, 0x0

    .line 6
    const/4 v4, 0x1

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p1, Lok2;

    .line 16
    .line 17
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p0, Lyc0;

    .line 20
    .line 21
    iget-object p0, p0, Lyc0;->W:Lzc0;

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1, p0}, Lok2;->b(Lzc0;)V

    .line 27
    .line 28
    .line 29
    sget-object p0, Ln13;->a:Ln13;

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p1, Loo2;

    .line 38
    .line 39
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p0, Loc2;

    .line 42
    .line 43
    iget-wide v0, p0, Loc2;->W:J

    .line 44
    .line 45
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    iget-object v5, p1, Loo2;->a0:Lv23;

    .line 50
    .line 51
    if-nez v5, :cond_0

    .line 52
    .line 53
    new-instance p0, Ljr;

    .line 54
    .line 55
    const-string v0, "Camera is not active."

    .line 56
    .line 57
    invoke-direct {p0, v0, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p1, p0}, Loo2;->c(Ljava/lang/Exception;)V

    .line 61
    .line 62
    .line 63
    goto/16 :goto_3

    .line 64
    .line 65
    :cond_0
    iget-object v6, p1, Loo2;->Z:Ljava/lang/Object;

    .line 66
    .line 67
    monitor-enter v6

    .line 68
    :try_start_0
    iget-wide v7, p1, Loo2;->c0:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 69
    .line 70
    cmp-long v0, v0, v7

    .line 71
    .line 72
    if-nez v0, :cond_1

    .line 73
    .line 74
    move v0, v4

    .line 75
    goto :goto_0

    .line 76
    :cond_1
    move v0, v3

    .line 77
    :goto_0
    monitor-exit v6

    .line 78
    if-eqz v0, :cond_c

    .line 79
    .line 80
    iget-object v0, p1, Loo2;->Z:Ljava/lang/Object;

    .line 81
    .line 82
    monitor-enter v0

    .line 83
    :try_start_1
    iget v1, p1, Loo2;->d0:I

    .line 84
    .line 85
    iget v6, p1, Loo2;->e0:I

    .line 86
    .line 87
    iget-boolean v7, p1, Loo2;->f0:Z

    .line 88
    .line 89
    iget-object v8, p1, Loo2;->g0:Ljava/lang/Integer;

    .line 90
    .line 91
    if-nez v8, :cond_2

    .line 92
    .line 93
    iget-object v8, p1, Loo2;->h0:Ljava/lang/Integer;

    .line 94
    .line 95
    if-eqz v8, :cond_3

    .line 96
    .line 97
    :cond_2
    move-object v2, v8

    .line 98
    :cond_3
    iget-object v8, p1, Loo2;->i0:Ljava/lang/Integer;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 99
    .line 100
    monitor-exit v0

    .line 101
    invoke-virtual {p1, v1, v7, v2}, Loo2;->d(IZLjava/lang/Integer;)I

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    const/4 v1, 0x4

    .line 106
    if-eqz v8, :cond_4

    .line 107
    .line 108
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 109
    .line 110
    .line 111
    move-result v2

    .line 112
    goto :goto_1

    .line 113
    :cond_4
    if-eq v6, v4, :cond_5

    .line 114
    .line 115
    const/4 v2, 0x3

    .line 116
    if-eq v6, v2, :cond_6

    .line 117
    .line 118
    :cond_5
    move v2, v1

    .line 119
    :cond_6
    :goto_1
    sget-object v6, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 120
    .line 121
    iget-object v7, p1, Loo2;->W:Lxt;

    .line 122
    .line 123
    iget-object v7, v7, Lxt;->b:Lot;

    .line 124
    .line 125
    invoke-static {v7, v0}, Lwk2;->e(Lot;I)I

    .line 126
    .line 127
    .line 128
    move-result v0

    .line 129
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    new-instance v7, Li12;

    .line 134
    .line 135
    invoke-direct {v7, v6, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 136
    .line 137
    .line 138
    sget-object v0, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AF_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 139
    .line 140
    iget-object v6, p1, Loo2;->W:Lxt;

    .line 141
    .line 142
    iget-object v6, v6, Lxt;->b:Lot;

    .line 143
    .line 144
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 145
    .line 146
    .line 147
    invoke-static {v6}, Lwk2;->c(Lot;)Lcb;

    .line 148
    .line 149
    .line 150
    move-result-object v8

    .line 151
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 152
    .line 153
    .line 154
    move-result-object v9

    .line 155
    invoke-virtual {v8, v9}, Lcb;->contains(Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    move-result v8

    .line 159
    if-eqz v8, :cond_7

    .line 160
    .line 161
    move v1, v2

    .line 162
    goto :goto_2

    .line 163
    :cond_7
    invoke-static {v6}, Lwk2;->c(Lot;)Lcb;

    .line 164
    .line 165
    .line 166
    move-result-object v2

    .line 167
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 168
    .line 169
    .line 170
    move-result-object v8

    .line 171
    invoke-virtual {v2, v8}, Lcb;->contains(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v2

    .line 175
    if-nez v2, :cond_9

    .line 176
    .line 177
    invoke-static {v6}, Lwk2;->c(Lot;)Lcb;

    .line 178
    .line 179
    .line 180
    move-result-object v1

    .line 181
    invoke-virtual {v1, p0}, Lcb;->contains(Ljava/lang/Object;)Z

    .line 182
    .line 183
    .line 184
    move-result v1

    .line 185
    if-eqz v1, :cond_8

    .line 186
    .line 187
    move v1, v4

    .line 188
    goto :goto_2

    .line 189
    :cond_8
    move v1, v3

    .line 190
    :cond_9
    :goto_2
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 191
    .line 192
    .line 193
    move-result-object v1

    .line 194
    new-instance v2, Li12;

    .line 195
    .line 196
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 197
    .line 198
    .line 199
    sget-object v0, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AWB_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 200
    .line 201
    iget-object v1, p1, Loo2;->W:Lxt;

    .line 202
    .line 203
    iget-object v1, v1, Lxt;->b:Lot;

    .line 204
    .line 205
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    .line 207
    .line 208
    invoke-static {v1}, Lwk2;->d(Lot;)Lcb;

    .line 209
    .line 210
    .line 211
    move-result-object v6

    .line 212
    invoke-virtual {v6, p0}, Lcb;->contains(Ljava/lang/Object;)Z

    .line 213
    .line 214
    .line 215
    move-result v6

    .line 216
    if-nez v6, :cond_a

    .line 217
    .line 218
    invoke-static {v1}, Lwk2;->d(Lot;)Lcb;

    .line 219
    .line 220
    .line 221
    move-result-object v1

    .line 222
    invoke-virtual {v1, p0}, Lcb;->contains(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    move-result p0

    .line 226
    if-eqz p0, :cond_b

    .line 227
    .line 228
    :cond_a
    move v3, v4

    .line 229
    :cond_b
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 230
    .line 231
    .line 232
    move-result-object p0

    .line 233
    new-instance v1, Li12;

    .line 234
    .line 235
    invoke-direct {v1, v0, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 236
    .line 237
    .line 238
    filled-new-array {v7, v2, v1}, [Li12;

    .line 239
    .line 240
    .line 241
    move-result-object p0

    .line 242
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 243
    .line 244
    .line 245
    move-result-object p0

    .line 246
    :try_start_2
    sget-object v0, Lt23;->b:La50;

    .line 247
    .line 248
    invoke-interface {v5, p0, v0}, Lv23;->k(Ljava/util/Map;La50;)Lad0;

    .line 249
    .line 250
    .line 251
    move-result-object p0

    .line 252
    iget-object v0, p1, Loo2;->Z:Ljava/lang/Object;

    .line 253
    .line 254
    monitor-enter v0
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 255
    :try_start_3
    iget-object v1, p1, Loo2;->b0:Ljava/util/ArrayList;

    .line 256
    .line 257
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 258
    .line 259
    .line 260
    move-result-object v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 261
    :try_start_4
    monitor-exit v0

    .line 262
    new-instance v0, Lpj;

    .line 263
    .line 264
    const/16 v2, 0xf

    .line 265
    .line 266
    invoke-direct {v0, v1, p1, v2}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 267
    .line 268
    .line 269
    check-cast p0, Loh1;

    .line 270
    .line 271
    invoke-virtual {p0, v0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 272
    .line 273
    .line 274
    goto :goto_3

    .line 275
    :catchall_0
    move-exception p0

    .line 276
    monitor-exit v0

    .line 277
    throw p0
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 278
    :catch_0
    move-exception p0

    .line 279
    invoke-virtual {p1, p0}, Loo2;->c(Ljava/lang/Exception;)V

    .line 280
    .line 281
    .line 282
    :cond_c
    :goto_3
    sget-object p0, Ln13;->a:Ln13;

    .line 283
    .line 284
    return-object p0

    .line 285
    :catchall_1
    move-exception p0

    .line 286
    monitor-exit v0

    .line 287
    throw p0

    .line 288
    :catchall_2
    move-exception p0

    .line 289
    monitor-exit v6

    .line 290
    throw p0

    .line 291
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 292
    .line 293
    .line 294
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 295
    .line 296
    check-cast p1, Ljava/util/Set;

    .line 297
    .line 298
    invoke-interface {p1}, Ljava/util/Set;->isEmpty()Z

    .line 299
    .line 300
    .line 301
    move-result p1

    .line 302
    if-nez p1, :cond_11

    .line 303
    .line 304
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 305
    .line 306
    check-cast p1, Ljava/util/Set;

    .line 307
    .line 308
    new-instance v0, Lok2;

    .line 309
    .line 310
    invoke-direct {v0, p1, v4}, Lok2;-><init>(Ljava/util/Collection;Z)V

    .line 311
    .line 312
    .line 313
    iget-object p1, v0, Lok2;->d:Lxt2;

    .line 314
    .line 315
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 316
    .line 317
    .line 318
    move-result-object p1

    .line 319
    check-cast p1, Lkk2;

    .line 320
    .line 321
    invoke-virtual {p1}, Lkk2;->c()Z

    .line 322
    .line 323
    .line 324
    move-result p1

    .line 325
    if-eqz p1, :cond_d

    .line 326
    .line 327
    invoke-virtual {v0}, Lok2;->a()Llk2;

    .line 328
    .line 329
    .line 330
    move-result-object p1

    .line 331
    goto :goto_4

    .line 332
    :cond_d
    move-object p1, v2

    .line 333
    :goto_4
    if-eqz p1, :cond_f

    .line 334
    .line 335
    iget-object p1, p1, Llk2;->g:Lix;

    .line 336
    .line 337
    iget p1, p1, Lix;->c:I

    .line 338
    .line 339
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 340
    .line 341
    .line 342
    move-result-object v0

    .line 343
    const/4 v1, -0x1

    .line 344
    if-eq p1, v1, :cond_e

    .line 345
    .line 346
    move-object v2, v0

    .line 347
    :cond_e
    if-eqz v2, :cond_f

    .line 348
    .line 349
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 350
    .line 351
    .line 352
    move-result p1

    .line 353
    goto :goto_5

    .line 354
    :cond_f
    move p1, v4

    .line 355
    :goto_5
    iget-object v0, p0, Llc;->X:Ljava/lang/Object;

    .line 356
    .line 357
    check-cast v0, Loo2;

    .line 358
    .line 359
    iget-object v0, v0, Loo2;->Z:Ljava/lang/Object;

    .line 360
    .line 361
    monitor-enter v0

    .line 362
    :try_start_5
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 363
    .line 364
    check-cast p0, Loo2;

    .line 365
    .line 366
    iget v1, p0, Loo2;->e0:I

    .line 367
    .line 368
    if-eq v1, p1, :cond_10

    .line 369
    .line 370
    iput p1, p0, Loo2;->e0:I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 371
    .line 372
    move v3, v4

    .line 373
    :cond_10
    monitor-exit v0

    .line 374
    if-eqz v3, :cond_11

    .line 375
    .line 376
    invoke-virtual {p0}, Loo2;->f()Lp30;

    .line 377
    .line 378
    .line 379
    goto :goto_6

    .line 380
    :catchall_3
    move-exception p0

    .line 381
    monitor-exit v0

    .line 382
    throw p0

    .line 383
    :cond_11
    :goto_6
    sget-object p0, Ln13;->a:Ln13;

    .line 384
    .line 385
    return-object p0

    .line 386
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 387
    .line 388
    .line 389
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 390
    .line 391
    check-cast p1, Lf42;

    .line 392
    .line 393
    invoke-virtual {p1}, Lf42;->a()Ljava/util/Map;

    .line 394
    .line 395
    .line 396
    move-result-object p1

    .line 397
    invoke-interface {p1}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 398
    .line 399
    .line 400
    move-result-object p1

    .line 401
    new-instance v0, Ljava/util/ArrayList;

    .line 402
    .line 403
    const/16 v1, 0xa

    .line 404
    .line 405
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 406
    .line 407
    .line 408
    move-result v1

    .line 409
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 410
    .line 411
    .line 412
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 413
    .line 414
    .line 415
    move-result-object p1

    .line 416
    :goto_7
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 417
    .line 418
    .line 419
    move-result v1

    .line 420
    if-eqz v1, :cond_12

    .line 421
    .line 422
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 423
    .line 424
    .line 425
    move-result-object v1

    .line 426
    check-cast v1, Ld42;

    .line 427
    .line 428
    iget-object v1, v1, Ld42;->a:Ljava/lang/String;

    .line 429
    .line 430
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 431
    .line 432
    .line 433
    goto :goto_7

    .line 434
    :cond_12
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 435
    .line 436
    check-cast p0, Ljava/util/Set;

    .line 437
    .line 438
    sget-object p1, Lll2;->a:Ljava/util/LinkedHashSet;

    .line 439
    .line 440
    if-eq p0, p1, :cond_14

    .line 441
    .line 442
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 443
    .line 444
    .line 445
    move-result p1

    .line 446
    if-nez p1, :cond_15

    .line 447
    .line 448
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 449
    .line 450
    .line 451
    move-result-object p0

    .line 452
    :cond_13
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 453
    .line 454
    .line 455
    move-result p1

    .line 456
    if-eqz p1, :cond_15

    .line 457
    .line 458
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    move-result-object p1

    .line 462
    check-cast p1, Ljava/lang/String;

    .line 463
    .line 464
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 465
    .line 466
    .line 467
    move-result p1

    .line 468
    if-nez p1, :cond_13

    .line 469
    .line 470
    :cond_14
    move v3, v4

    .line 471
    :cond_15
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 472
    .line 473
    .line 474
    move-result-object p0

    .line 475
    return-object p0

    .line 476
    :pswitch_3
    iget-object v0, p0, Llc;->X:Ljava/lang/Object;

    .line 477
    .line 478
    check-cast v0, Lcn;

    .line 479
    .line 480
    const-string v1, "PipePresenceSrc"

    .line 481
    .line 482
    iget-object p0, p0, Llc;->Y:Ljava/lang/Object;

    .line 483
    .line 484
    check-cast p0, Lxz2;

    .line 485
    .line 486
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 487
    .line 488
    .line 489
    :try_start_6
    iget-object p1, p0, Lxz2;->f0:Ljava/lang/Object;

    .line 490
    .line 491
    check-cast p1, Landroid/hardware/camera2/CameraManager;

    .line 492
    .line 493
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraManager;->getCameraIdList()[Ljava/lang/String;

    .line 494
    .line 495
    .line 496
    move-result-object p1

    .line 497
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 498
    .line 499
    .line 500
    new-instance v4, Ljava/util/ArrayList;

    .line 501
    .line 502
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 503
    .line 504
    .line 505
    array-length v5, p1

    .line 506
    :goto_8
    if-ge v3, v5, :cond_17

    .line 507
    .line 508
    aget-object v6, p1, v3
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_2

    .line 509
    .line 510
    :try_start_7
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 511
    .line 512
    .line 513
    invoke-static {v6}, Ljx3;->a(Ljava/lang/String;)Lys;

    .line 514
    .line 515
    .line 516
    move-result-object v6
    :try_end_7
    .catch Ljava/lang/IllegalArgumentException; {:try_start_7 .. :try_end_7} :catch_1
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_2

    .line 517
    goto :goto_9

    .line 518
    :catch_1
    move-exception v7

    .line 519
    :try_start_8
    new-instance v8, Ljava/lang/StringBuilder;

    .line 520
    .line 521
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 522
    .line 523
    .line 524
    const-string v9, "Could not create CameraIdentifier for system ID: "

    .line 525
    .line 526
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 527
    .line 528
    .line 529
    invoke-virtual {v8, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 530
    .line 531
    .line 532
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 533
    .line 534
    .line 535
    move-result-object v6

    .line 536
    invoke-static {v1, v6, v7}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 537
    .line 538
    .line 539
    move-object v6, v2

    .line 540
    :goto_9
    if-eqz v6, :cond_16

    .line 541
    .line 542
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 543
    .line 544
    .line 545
    :cond_16
    add-int/lit8 v3, v3, 0x1

    .line 546
    .line 547
    goto :goto_8

    .line 548
    :cond_17
    new-instance p1, Ljava/lang/StringBuilder;

    .line 549
    .line 550
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 551
    .line 552
    .line 553
    const-string v3, "[FetchData] Refreshed camera list from hardware: "

    .line 554
    .line 555
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 556
    .line 557
    .line 558
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 559
    .line 560
    .line 561
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 562
    .line 563
    .line 564
    move-result-object p1

    .line 565
    invoke-static {v1, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 566
    .line 567
    .line 568
    invoke-virtual {p0, v4, v2}, Lxz2;->h(Ljava/util/List;Ljava/lang/Throwable;)V

    .line 569
    .line 570
    .line 571
    invoke-virtual {v0, v4}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_8
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_2

    .line 572
    .line 573
    .line 574
    goto :goto_a

    .line 575
    :catch_2
    move-exception p1

    .line 576
    const-string v3, "[FetchData] Failed to refresh camera list from hardware."

    .line 577
    .line 578
    invoke-static {v1, v3, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 579
    .line 580
    .line 581
    invoke-virtual {p0, v2, p1}, Lxz2;->h(Ljava/util/List;Ljava/lang/Throwable;)V

    .line 582
    .line 583
    .line 584
    invoke-virtual {v0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 585
    .line 586
    .line 587
    :goto_a
    sget-object p0, Ln13;->a:Ln13;

    .line 588
    .line 589
    return-object p0

    .line 590
    :pswitch_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 591
    .line 592
    .line 593
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 594
    .line 595
    check-cast p0, Ljava/util/List;

    .line 596
    .line 597
    new-instance p1, Lkk2;

    .line 598
    .line 599
    invoke-direct {p1}, Lkk2;-><init>()V

    .line 600
    .line 601
    .line 602
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 603
    .line 604
    .line 605
    move-result-object p0

    .line 606
    :goto_b
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 607
    .line 608
    .line 609
    move-result v0

    .line 610
    if-eqz v0, :cond_18

    .line 611
    .line 612
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 613
    .line 614
    .line 615
    move-result-object v0

    .line 616
    check-cast v0, Lk23;

    .line 617
    .line 618
    iget-object v0, v0, Lk23;->t:Llk2;

    .line 619
    .line 620
    invoke-virtual {p1, v0}, Lkk2;->a(Llk2;)V

    .line 621
    .line 622
    .line 623
    goto :goto_b

    .line 624
    :cond_18
    invoke-virtual {p1}, Lkk2;->b()Llk2;

    .line 625
    .line 626
    .line 627
    move-result-object p0

    .line 628
    iget-object p0, p0, Llk2;->g:Lix;

    .line 629
    .line 630
    invoke-virtual {p0}, Lix;->a()Landroid/util/Range;

    .line 631
    .line 632
    .line 633
    move-result-object p0

    .line 634
    invoke-virtual {p0}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 635
    .line 636
    .line 637
    move-result-object p0

    .line 638
    check-cast p0, Ljava/lang/Number;

    .line 639
    .line 640
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 641
    .line 642
    .line 643
    move-result p0

    .line 644
    const/16 p1, 0x1e

    .line 645
    .line 646
    if-le p0, p1, :cond_19

    .line 647
    .line 648
    move v3, v4

    .line 649
    :cond_19
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 650
    .line 651
    .line 652
    move-result-object p0

    .line 653
    return-object p0

    .line 654
    :pswitch_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 655
    .line 656
    .line 657
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 658
    .line 659
    check-cast p1, Lc91;

    .line 660
    .line 661
    iget-object p1, p1, Lc91;->W:Lh52;

    .line 662
    .line 663
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 664
    .line 665
    check-cast p0, Lcom/margelo/nitro/camera/PreviewResizeMode;

    .line 666
    .line 667
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 668
    .line 669
    .line 670
    sget-object v0, Lz42;->a:[I

    .line 671
    .line 672
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 673
    .line 674
    .line 675
    move-result v3

    .line 676
    aget v0, v0, v3

    .line 677
    .line 678
    if-eq v0, v4, :cond_1b

    .line 679
    .line 680
    if-ne v0, v1, :cond_1a

    .line 681
    .line 682
    sget-object p0, Lf52;->Z:Lf52;

    .line 683
    .line 684
    goto :goto_c

    .line 685
    :cond_1a
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 686
    .line 687
    .line 688
    throw v2

    .line 689
    :cond_1b
    sget-object p0, Lf52;->X:Lf52;

    .line 690
    .line 691
    :goto_c
    invoke-virtual {p1, p0}, Lh52;->setScaleType(Lf52;)V

    .line 692
    .line 693
    .line 694
    sget-object p0, Ln13;->a:Ln13;

    .line 695
    .line 696
    return-object p0

    .line 697
    :pswitch_6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 698
    .line 699
    .line 700
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 701
    .line 702
    check-cast p1, Lc91;

    .line 703
    .line 704
    iget-object v0, p1, Lc91;->W:Lh52;

    .line 705
    .line 706
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 707
    .line 708
    check-cast p0, Lcom/margelo/nitro/camera/PreviewImplementationMode;

    .line 709
    .line 710
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 711
    .line 712
    .line 713
    sget-object v3, Lw42;->a:[I

    .line 714
    .line 715
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 716
    .line 717
    .line 718
    move-result v5

    .line 719
    aget v3, v3, v5

    .line 720
    .line 721
    if-eq v3, v4, :cond_1d

    .line 722
    .line 723
    if-ne v3, v1, :cond_1c

    .line 724
    .line 725
    sget-object p0, Le52;->Y:Le52;

    .line 726
    .line 727
    goto :goto_d

    .line 728
    :cond_1c
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 729
    .line 730
    .line 731
    throw v2

    .line 732
    :cond_1d
    sget-object p0, Le52;->X:Le52;

    .line 733
    .line 734
    :goto_d
    invoke-virtual {v0, p0}, Lh52;->setImplementationMode(Le52;)V

    .line 735
    .line 736
    .line 737
    iget-object p0, p1, Lc91;->Y:Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;

    .line 738
    .line 739
    if-eqz p0, :cond_1e

    .line 740
    .line 741
    invoke-virtual {p1, p0}, Lc91;->l(Lcom/margelo/nitro/camera/HybridCameraPreviewOutputSpec;)V

    .line 742
    .line 743
    .line 744
    :cond_1e
    sget-object p0, Ln13;->a:Ln13;

    .line 745
    .line 746
    return-object p0

    .line 747
    :pswitch_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 748
    .line 749
    .line 750
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 751
    .line 752
    check-cast p1, Lcom/margelo/nitro/image/HybridImageView;

    .line 753
    .line 754
    invoke-virtual {p1}, Lcom/margelo/nitro/image/HybridImageView;->getImageView()Le80;

    .line 755
    .line 756
    .line 757
    move-result-object p1

    .line 758
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 759
    .line 760
    check-cast p0, Lcom/margelo/nitro/image/HybridImage;

    .line 761
    .line 762
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImage;->getBitmap()Landroid/graphics/Bitmap;

    .line 763
    .line 764
    .line 765
    move-result-object p0

    .line 766
    invoke-virtual {p1, p0}, Lt8;->setImageBitmap(Landroid/graphics/Bitmap;)V

    .line 767
    .line 768
    .line 769
    sget-object p0, Ln13;->a:Ln13;

    .line 770
    .line 771
    return-object p0

    .line 772
    :pswitch_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 773
    .line 774
    .line 775
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 776
    .line 777
    check-cast p1, Lpo2;

    .line 778
    .line 779
    instance-of v0, p1, Ll90;

    .line 780
    .line 781
    if-eqz v0, :cond_1f

    .line 782
    .line 783
    check-cast p1, Ll90;

    .line 784
    .line 785
    iget p1, p1, Lpo2;->a:I

    .line 786
    .line 787
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 788
    .line 789
    check-cast p0, Ll90;

    .line 790
    .line 791
    iget p0, p0, Lpo2;->a:I

    .line 792
    .line 793
    if-gt p1, p0, :cond_1f

    .line 794
    .line 795
    move v3, v4

    .line 796
    :cond_1f
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 797
    .line 798
    .line 799
    move-result-object p0

    .line 800
    return-object p0

    .line 801
    :pswitch_9
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 802
    .line 803
    .line 804
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 805
    .line 806
    check-cast p1, Lo12;

    .line 807
    .line 808
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 809
    .line 810
    .line 811
    check-cast p1, Lf92;

    .line 812
    .line 813
    invoke-interface {p1}, Lf92;->b()Lrr2;

    .line 814
    .line 815
    .line 816
    move-result-object p1

    .line 817
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 818
    .line 819
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 820
    .line 821
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 822
    .line 823
    .line 824
    move-result-object p0

    .line 825
    return-object p0

    .line 826
    :pswitch_a
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 827
    .line 828
    .line 829
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 830
    .line 831
    check-cast p1, Lzp;

    .line 832
    .line 833
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 834
    .line 835
    check-cast p0, Ljava/lang/String;

    .line 836
    .line 837
    invoke-virtual {p1, p0}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 838
    .line 839
    .line 840
    move-result-object p0

    .line 841
    return-object p0

    .line 842
    :pswitch_b
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 843
    .line 844
    .line 845
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 846
    .line 847
    check-cast p1, Lhz;

    .line 848
    .line 849
    if-eqz p1, :cond_20

    .line 850
    .line 851
    invoke-virtual {p1}, Lhz;->n()V

    .line 852
    .line 853
    .line 854
    :cond_20
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 855
    .line 856
    check-cast p0, Lj83;

    .line 857
    .line 858
    if-eqz p0, :cond_21

    .line 859
    .line 860
    invoke-virtual {p0, v2}, Lj83;->a(Lbs;)V

    .line 861
    .line 862
    .line 863
    :cond_21
    sget-object p0, Ln13;->a:Ln13;

    .line 864
    .line 865
    return-object p0

    .line 866
    :pswitch_c
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 867
    .line 868
    .line 869
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 870
    .line 871
    check-cast p1, Lmc;

    .line 872
    .line 873
    iget-object p1, p1, Lmc;->e:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 874
    .line 875
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 876
    .line 877
    .line 878
    move-result-object p1

    .line 879
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 880
    .line 881
    .line 882
    :goto_e
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 883
    .line 884
    .line 885
    move-result v0

    .line 886
    if-eqz v0, :cond_22

    .line 887
    .line 888
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 889
    .line 890
    .line 891
    move-result-object v0

    .line 892
    check-cast v0, Lzr;

    .line 893
    .line 894
    iget-object v1, p0, Llc;->X:Ljava/lang/Object;

    .line 895
    .line 896
    check-cast v1, Lnc;

    .line 897
    .line 898
    iget-byte v1, v1, Lnc;->a:B

    .line 899
    .line 900
    invoke-interface {v0, v1}, Lzr;->F(I)V

    .line 901
    .line 902
    .line 903
    goto :goto_e

    .line 904
    :cond_22
    sget-object p0, Ln13;->a:Ln13;

    .line 905
    .line 906
    return-object p0

    .line 907
    :pswitch_d
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 908
    .line 909
    .line 910
    iget-object p1, p0, Llc;->Y:Ljava/lang/Object;

    .line 911
    .line 912
    check-cast p1, Lv4;

    .line 913
    .line 914
    iget-object p0, p0, Llc;->X:Ljava/lang/Object;

    .line 915
    .line 916
    check-cast p0, Lnc;

    .line 917
    .line 918
    iget-byte p0, p0, Lnc;->a:B

    .line 919
    .line 920
    invoke-virtual {p1, p0}, Lv4;->F(I)V

    .line 921
    .line 922
    .line 923
    sget-object p0, Ln13;->a:Ln13;

    .line 924
    .line 925
    return-object p0

    .line 926
    nop

    .line 927
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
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
