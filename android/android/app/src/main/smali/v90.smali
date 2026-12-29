.class public final Lv90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lhu1;

.field public final synthetic b:Lmc2;

.field public final synthetic c:Lpc2;

.field public final synthetic d:Lma0;


# direct methods
.method public constructor <init>(Lhu1;Lmc2;Lpc2;Lma0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv90;->a:Lhu1;

    .line 5
    .line 6
    iput-object p2, p0, Lv90;->b:Lmc2;

    .line 7
    .line 8
    iput-object p3, p0, Lv90;->c:Lpc2;

    .line 9
    .line 10
    iput-object p4, p0, Lv90;->d:Lma0;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a(Lo90;Ls60;)Ljava/lang/Object;
    .locals 8

    .line 1
    instance-of v0, p2, Lu90;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lu90;

    .line 7
    .line 8
    iget v1, v0, Lu90;->d0:I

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
    iput v1, v0, Lu90;->d0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lu90;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lu90;-><init>(Lv90;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lu90;->b0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lu90;->d0:I

    .line 28
    .line 29
    const/4 v2, 0x3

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
    if-eqz v1, :cond_4

    .line 36
    .line 37
    if-eq v1, v4, :cond_3

    .line 38
    .line 39
    if-eq v1, v3, :cond_2

    .line 40
    .line 41
    if-ne v1, v2, :cond_1

    .line 42
    .line 43
    iget-object p0, v0, Lu90;->Y:Ljava/lang/Object;

    .line 44
    .line 45
    iget-object p1, v0, Lu90;->X:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast p1, Lpc2;

    .line 48
    .line 49
    iget-object v0, v0, Lu90;->W:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast v0, Lhu1;

    .line 52
    .line 53
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    .line 55
    .line 56
    goto/16 :goto_3

    .line 57
    .line 58
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 59
    .line 60
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    return-object v5

    .line 64
    :cond_2
    iget-object p0, v0, Lu90;->Y:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast p0, Lma0;

    .line 67
    .line 68
    iget-object p1, v0, Lu90;->X:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast p1, Lpc2;

    .line 71
    .line 72
    iget-object v1, v0, Lu90;->W:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v1, Lhu1;

    .line 75
    .line 76
    :try_start_1
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 77
    .line 78
    .line 79
    goto :goto_2

    .line 80
    :cond_3
    iget-object p0, v0, Lu90;->a0:Lma0;

    .line 81
    .line 82
    iget-object p1, v0, Lu90;->Z:Lpc2;

    .line 83
    .line 84
    iget-object v1, v0, Lu90;->Y:Ljava/lang/Object;

    .line 85
    .line 86
    check-cast v1, Lmc2;

    .line 87
    .line 88
    iget-object v4, v0, Lu90;->X:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast v4, Lhu1;

    .line 91
    .line 92
    iget-object v7, v0, Lu90;->W:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast v7, Lkotlin/jvm/functions/Function2;

    .line 95
    .line 96
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    move-object p2, v7

    .line 100
    move-object v7, p1

    .line 101
    move-object p1, p2

    .line 102
    move-object p2, v4

    .line 103
    goto :goto_1

    .line 104
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    iput-object p1, v0, Lu90;->W:Ljava/lang/Object;

    .line 108
    .line 109
    iget-object p2, p0, Lv90;->a:Lhu1;

    .line 110
    .line 111
    iput-object p2, v0, Lu90;->X:Ljava/lang/Object;

    .line 112
    .line 113
    iget-object v1, p0, Lv90;->b:Lmc2;

    .line 114
    .line 115
    iput-object v1, v0, Lu90;->Y:Ljava/lang/Object;

    .line 116
    .line 117
    iget-object v7, p0, Lv90;->c:Lpc2;

    .line 118
    .line 119
    iput-object v7, v0, Lu90;->Z:Lpc2;

    .line 120
    .line 121
    iget-object p0, p0, Lv90;->d:Lma0;

    .line 122
    .line 123
    iput-object p0, v0, Lu90;->a0:Lma0;

    .line 124
    .line 125
    iput v4, v0, Lu90;->d0:I

    .line 126
    .line 127
    invoke-interface {p2, v0}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v4

    .line 131
    if-eq v4, v6, :cond_5

    .line 132
    .line 133
    :goto_1
    :try_start_2
    iget-boolean v1, v1, Lmc2;->W:Z

    .line 134
    .line 135
    if-nez v1, :cond_8

    .line 136
    .line 137
    iget-object v1, v7, Lpc2;->W:Ljava/lang/Object;

    .line 138
    .line 139
    iput-object p2, v0, Lu90;->W:Ljava/lang/Object;

    .line 140
    .line 141
    iput-object v7, v0, Lu90;->X:Ljava/lang/Object;

    .line 142
    .line 143
    iput-object p0, v0, Lu90;->Y:Ljava/lang/Object;

    .line 144
    .line 145
    iput-object v5, v0, Lu90;->Z:Lpc2;

    .line 146
    .line 147
    iput-object v5, v0, Lu90;->a0:Lma0;

    .line 148
    .line 149
    iput v3, v0, Lu90;->d0:I

    .line 150
    .line 151
    invoke-interface {p1, v1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 155
    if-eq p1, v6, :cond_5

    .line 156
    .line 157
    move-object v1, p2

    .line 158
    move-object p2, p1

    .line 159
    move-object p1, v7

    .line 160
    :goto_2
    :try_start_3
    iget-object v3, p1, Lpc2;->W:Ljava/lang/Object;

    .line 161
    .line 162
    invoke-static {p2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    move-result v3

    .line 166
    if-nez v3, :cond_7

    .line 167
    .line 168
    iput-object v1, v0, Lu90;->W:Ljava/lang/Object;

    .line 169
    .line 170
    iput-object p1, v0, Lu90;->X:Ljava/lang/Object;

    .line 171
    .line 172
    iput-object p2, v0, Lu90;->Y:Ljava/lang/Object;

    .line 173
    .line 174
    iput v2, v0, Lu90;->d0:I

    .line 175
    .line 176
    const/4 v2, 0x0

    .line 177
    invoke-virtual {p0, p2, v2, v0}, Lma0;->i(Ljava/lang/Object;ZLs60;)Ljava/lang/Object;

    .line 178
    .line 179
    .line 180
    move-result-object p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 181
    if-ne p0, v6, :cond_6

    .line 182
    .line 183
    :cond_5
    return-object v6

    .line 184
    :cond_6
    move-object p0, p2

    .line 185
    move-object v0, v1

    .line 186
    :goto_3
    :try_start_4
    iput-object p0, p1, Lpc2;->W:Ljava/lang/Object;

    .line 187
    .line 188
    goto :goto_4

    .line 189
    :cond_7
    move-object v0, v1

    .line 190
    :goto_4
    iget-object p0, p1, Lpc2;->W:Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 191
    .line 192
    invoke-interface {v0, v5}, Lhu1;->b(Ljava/lang/Object;)V

    .line 193
    .line 194
    .line 195
    return-object p0

    .line 196
    :catchall_0
    move-exception p0

    .line 197
    goto :goto_5

    .line 198
    :catchall_1
    move-exception p0

    .line 199
    move-object v0, v1

    .line 200
    goto :goto_5

    .line 201
    :cond_8
    :try_start_5
    const-string p0, "InitializerApi.updateData should not be called after initialization is complete."

    .line 202
    .line 203
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 204
    .line 205
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    throw p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 209
    :catchall_2
    move-exception p0

    .line 210
    move-object v0, p2

    .line 211
    :goto_5
    invoke-interface {v0, v5}, Lhu1;->b(Ljava/lang/Object;)V

    .line 212
    .line 213
    .line 214
    throw p0
.end method
