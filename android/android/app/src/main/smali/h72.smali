.class public final Lh72;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lpc2;

.field public X:Lpc2;

.field public Y:Lpc2;

.field public Z:Z

.field public synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ll8;


# direct methods
.method public constructor <init>(Ll8;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lh72;->b0:Ll8;

    .line 2
    .line 3
    const/4 p1, 0x2

    .line 4
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    new-instance v0, Lh72;

    .line 2
    .line 3
    iget-object p0, p0, Lh72;->b0:Ll8;

    .line 4
    .line 5
    invoke-direct {v0, p0, p2}, Lh72;-><init>(Ll8;Lq60;)V

    .line 6
    .line 7
    .line 8
    iput-object p1, v0, Lh72;->a0:Ljava/lang/Object;

    .line 9
    .line 10
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lh72;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lh72;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lh72;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-object v1, p0, Lh72;->b0:Ll8;

    .line 2
    .line 3
    iget-object v0, v1, Ll8;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    move-object v6, v0

    .line 6
    check-cast v6, Lpa;

    .line 7
    .line 8
    iget-object v0, p0, Lh72;->a0:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Lp70;

    .line 11
    .line 12
    iget-boolean v2, p0, Lh72;->Z:Z

    .line 13
    .line 14
    const-string v7, "CXCP"

    .line 15
    .line 16
    const/4 v8, 0x1

    .line 17
    const/4 v4, 0x0

    .line 18
    if-eqz v2, :cond_1

    .line 19
    .line 20
    if-ne v2, v8, :cond_0

    .line 21
    .line 22
    iget-object v2, p0, Lh72;->Y:Lpc2;

    .line 23
    .line 24
    iget-object v3, p0, Lh72;->X:Lpc2;

    .line 25
    .line 26
    iget-object v5, p0, Lh72;->W:Lpc2;

    .line 27
    .line 28
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    .line 31
    goto :goto_1

    .line 32
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 33
    .line 34
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x0

    .line 38
    return-object p0

    .line 39
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    new-instance p1, Lpc2;

    .line 43
    .line 44
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 45
    .line 46
    .line 47
    new-instance v2, Lpc2;

    .line 48
    .line 49
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 50
    .line 51
    .line 52
    new-instance v3, Lpc2;

    .line 53
    .line 54
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 55
    .line 56
    .line 57
    move-object v5, v3

    .line 58
    move-object v3, v2

    .line 59
    move-object v2, v5

    .line 60
    move-object v5, p1

    .line 61
    :goto_0
    invoke-static {v0}, Lyy3;->e(Lp70;)Z

    .line 62
    .line 63
    .line 64
    move-result p1

    .line 65
    if-eqz p1, :cond_4

    .line 66
    .line 67
    :try_start_1
    new-instance p1, Lkj2;

    .line 68
    .line 69
    invoke-interface {p0}, Lq60;->getContext()Lg70;

    .line 70
    .line 71
    .line 72
    move-result-object v9

    .line 73
    invoke-direct {p1, v9}, Lkj2;-><init>(Lg70;)V

    .line 74
    .line 75
    .line 76
    iget-object v9, v1, Ll8;->a0:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v9, Lkl;

    .line 79
    .line 80
    invoke-virtual {v9}, Lkl;->m()Lpe;

    .line 81
    .line 82
    .line 83
    move-result-object v9

    .line 84
    new-instance v10, Lf72;

    .line 85
    .line 86
    invoke-direct {v10, v1, v5, v3, v4}, Lf72;-><init>(Ll8;Lpc2;Lpc2;Lq60;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p1, v9, v10}, Lkj2;->f(Lpe;Lkotlin/jvm/functions/Function2;)V

    .line 90
    .line 91
    .line 92
    iget-object v9, v2, Lpc2;->W:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast v9, Lad0;

    .line 95
    .line 96
    if-eqz v9, :cond_2

    .line 97
    .line 98
    invoke-interface {v9}, Lad0;->j()Lpe;

    .line 99
    .line 100
    .line 101
    move-result-object v9

    .line 102
    new-instance v10, Lg72;

    .line 103
    .line 104
    invoke-direct {v10, v5, v3, v2, v4}, Lg72;-><init>(Lpc2;Lpc2;Lpc2;Lq60;)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {p1, v9, v10}, Lkj2;->f(Lpe;Lkotlin/jvm/functions/Function2;)V

    .line 108
    .line 109
    .line 110
    :cond_2
    iput-object v0, p0, Lh72;->a0:Ljava/lang/Object;

    .line 111
    .line 112
    iput-object v5, p0, Lh72;->W:Lpc2;

    .line 113
    .line 114
    iput-object v3, p0, Lh72;->X:Lpc2;

    .line 115
    .line 116
    iput-object v2, p0, Lh72;->Y:Lpc2;

    .line 117
    .line 118
    iput-boolean v8, p0, Lh72;->Z:Z

    .line 119
    .line 120
    invoke-static {p1, p0}, Lkj2;->c(Lkj2;Ls60;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object p1
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 124
    sget-object v9, Lq70;->W:Lq70;

    .line 125
    .line 126
    if-ne p1, v9, :cond_3

    .line 127
    .line 128
    return-object v9

    .line 129
    :cond_3
    :goto_1
    move-object p1, v0

    .line 130
    move-object v9, v2

    .line 131
    move-object v10, v3

    .line 132
    move-object v11, v5

    .line 133
    invoke-virtual {v6}, Lpa;->isEmpty()Z

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    if-nez v0, :cond_6

    .line 138
    .line 139
    iget-object v0, v9, Lpc2;->W:Ljava/lang/Object;

    .line 140
    .line 141
    if-nez v0, :cond_6

    .line 142
    .line 143
    invoke-virtual {v6}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object v2

    .line 147
    new-instance v3, Lp30;

    .line 148
    .line 149
    invoke-direct {v3}, Lp30;-><init>()V

    .line 150
    .line 151
    .line 152
    new-instance v0, Lon;

    .line 153
    .line 154
    const/16 v5, 0x8

    .line 155
    .line 156
    invoke-direct/range {v0 .. v5}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 157
    .line 158
    .line 159
    const/4 v5, 0x3

    .line 160
    invoke-static {p1, v4, v0, v5}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 161
    .line 162
    .line 163
    move-result-object v0

    .line 164
    invoke-virtual {v0}, Loh1;->isCancelled()Z

    .line 165
    .line 166
    .line 167
    move-result v5

    .line 168
    if-eqz v5, :cond_5

    .line 169
    .line 170
    iget-object p0, v11, Lpc2;->W:Ljava/lang/Object;

    .line 171
    .line 172
    new-instance p1, Ljava/lang/StringBuilder;

    .line 173
    .line 174
    const-string v0, "Unable to process "

    .line 175
    .line 176
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    const-string p0, " due to Job cancellation"

    .line 183
    .line 184
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 185
    .line 186
    .line 187
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object p0

    .line 191
    invoke-static {v7, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 192
    .line 193
    .line 194
    :cond_4
    :goto_2
    move-object p0, v4

    .line 195
    goto :goto_3

    .line 196
    :cond_5
    iput-object v2, v11, Lpc2;->W:Ljava/lang/Object;

    .line 197
    .line 198
    iput-object v3, v10, Lpc2;->W:Ljava/lang/Object;

    .line 199
    .line 200
    iput-object v0, v9, Lpc2;->W:Ljava/lang/Object;

    .line 201
    .line 202
    :cond_6
    move-object v0, p1

    .line 203
    move-object v2, v9

    .line 204
    move-object v3, v10

    .line 205
    move-object v5, v11

    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :catchall_0
    move-exception v0

    .line 209
    move-object p0, v0

    .line 210
    const-string p1, "Encountered exception during processing"

    .line 211
    .line 212
    invoke-static {v7, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 213
    .line 214
    .line 215
    goto :goto_3

    .line 216
    :catch_0
    const-string p0, "PruningProcessingQueue: Scope cancelled"

    .line 217
    .line 218
    invoke-static {v7, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 219
    .line 220
    .line 221
    goto :goto_2

    .line 222
    :goto_3
    invoke-virtual {v1, p0}, Ll8;->e(Ljava/lang/Throwable;)V

    .line 223
    .line 224
    .line 225
    if-nez p0, :cond_7

    .line 226
    .line 227
    return-object v4

    .line 228
    :cond_7
    throw p0
.end method
