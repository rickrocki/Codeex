.class public final Lvx;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:B

.field public final synthetic X:Ljava/util/List;

.field public final synthetic Y:Luy;

.field public final synthetic Z:Z

.field public final synthetic a0:I

.field public b0:Ljava/lang/AutoCloseable;


# direct methods
.method public constructor <init>(Ljava/util/List;Lq60;Luy;ZI)V
    .locals 0

    .line 1
    iput-object p1, p0, Lvx;->X:Ljava/util/List;

    .line 2
    .line 3
    iput-object p3, p0, Lvx;->Y:Luy;

    .line 4
    .line 5
    iput-boolean p4, p0, Lvx;->Z:Z

    .line 6
    .line 7
    iput p5, p0, Lvx;->a0:I

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6

    .line 1
    new-instance v0, Lvx;

    .line 2
    .line 3
    iget-boolean v4, p0, Lvx;->Z:Z

    .line 4
    .line 5
    iget v5, p0, Lvx;->a0:I

    .line 6
    .line 7
    iget-object v1, p0, Lvx;->X:Ljava/util/List;

    .line 8
    .line 9
    iget-object v3, p0, Lvx;->Y:Luy;

    .line 10
    .line 11
    move-object v2, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lvx;-><init>(Ljava/util/List;Lq60;Luy;ZI)V

    .line 13
    .line 14
    .line 15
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
    invoke-virtual {p0, p1, p2}, Lvx;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lvx;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lvx;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte v0, p0, Lvx;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lvx;->Y:Luy;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    const/4 v3, 0x3

    .line 7
    const/4 v4, 0x2

    .line 8
    const/4 v5, 0x1

    .line 9
    const-string v6, "CXCP"

    .line 10
    .line 11
    const/4 v7, 0x0

    .line 12
    sget-object v8, Lq70;->W:Lq70;

    .line 13
    .line 14
    if-eqz v0, :cond_4

    .line 15
    .line 16
    if-eq v0, v5, :cond_3

    .line 17
    .line 18
    if-eq v0, v4, :cond_2

    .line 19
    .line 20
    if-eq v0, v3, :cond_1

    .line 21
    .line 22
    if-ne v0, v2, :cond_0

    .line 23
    .line 24
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    goto/16 :goto_3

    .line 28
    .line 29
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 30
    .line 31
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    return-object v7

    .line 35
    :cond_1
    iget-object v0, p0, Lvx;->b0:Ljava/lang/AutoCloseable;

    .line 36
    .line 37
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    .line 39
    .line 40
    goto :goto_2

    .line 41
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    if-eqz p1, :cond_5

    .line 57
    .line 58
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal"

    .line 59
    .line 60
    invoke-static {v6, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    :cond_5
    iput-byte v5, p0, Lvx;->W:B

    .line 64
    .line 65
    iget-object p1, p0, Lvx;->X:Ljava/util/List;

    .line 66
    .line 67
    invoke-static {p1, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    if-eq p1, v8, :cond_c

    .line 72
    .line 73
    :goto_0
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    if-eqz p1, :cond_6

    .line 78
    .line 79
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal done"

    .line 80
    .line 81
    invoke-static {v6, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 82
    .line 83
    .line 84
    :cond_6
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    if-eqz p1, :cond_7

    .line 89
    .line 90
    const-string p1, "CapturePipeline#aePreCaptureApplyCapture: Acquiring session for unlocking 3A"

    .line 91
    .line 92
    invoke-static {v6, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 93
    .line 94
    .line 95
    :cond_7
    iget-object p1, v1, Luy;->j:Lo23;

    .line 96
    .line 97
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    iput-byte v4, p0, Lvx;->W:B

    .line 102
    .line 103
    invoke-virtual {p1, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object p1

    .line 107
    if-eq p1, v8, :cond_c

    .line 108
    .line 109
    :goto_1
    move-object v0, p1

    .line 110
    check-cast v0, Ljava/lang/AutoCloseable;

    .line 111
    .line 112
    :try_start_1
    move-object p1, v0

    .line 113
    check-cast p1, Lus;

    .line 114
    .line 115
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 116
    .line 117
    .line 118
    move-result v4

    .line 119
    if-eqz v4, :cond_8

    .line 120
    .line 121
    const-string v4, "CapturePipeline#aePreCaptureApplyCapture: Unlocking 3A"

    .line 122
    .line 123
    invoke-static {v6, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 124
    .line 125
    .line 126
    :cond_8
    iget v4, p0, Lvx;->a0:I

    .line 127
    .line 128
    if-eqz v4, :cond_9

    .line 129
    .line 130
    const/4 v5, 0x0

    .line 131
    :cond_9
    iput-object v0, p0, Lvx;->b0:Ljava/lang/AutoCloseable;

    .line 132
    .line 133
    iput-byte v3, p0, Lvx;->W:B

    .line 134
    .line 135
    invoke-virtual {p1, v5}, Lus;->v(Z)Lp30;

    .line 136
    .line 137
    .line 138
    move-result-object p1

    .line 139
    if-eq p1, v8, :cond_c

    .line 140
    .line 141
    :goto_2
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    if-eqz p1, :cond_a

    .line 146
    .line 147
    const-string p1, "CapturePipeline#aePreCaptureApplyCapture: Unlocking 3A done"

    .line 148
    .line 149
    invoke-static {v6, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 150
    .line 151
    .line 152
    :cond_a
    invoke-static {v0, v7}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 153
    .line 154
    .line 155
    iget-boolean p1, p0, Lvx;->Z:Z

    .line 156
    .line 157
    if-eqz p1, :cond_e

    .line 158
    .line 159
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 160
    .line 161
    .line 162
    move-result p1

    .line 163
    if-eqz p1, :cond_b

    .line 164
    .line 165
    const-string p1, "CapturePipeline#aePreCaptureApplyCapture: Restoring LLB after flash"

    .line 166
    .line 167
    invoke-static {v6, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 168
    .line 169
    .line 170
    :cond_b
    iget-object p1, v1, Luy;->k:Llo1;

    .line 171
    .line 172
    if-eqz p1, :cond_d

    .line 173
    .line 174
    invoke-virtual {p1}, Llo1;->e()Lp30;

    .line 175
    .line 176
    .line 177
    move-result-object p1

    .line 178
    iput-object v7, p0, Lvx;->b0:Ljava/lang/AutoCloseable;

    .line 179
    .line 180
    iput-byte v2, p0, Lvx;->W:B

    .line 181
    .line 182
    invoke-virtual {p1, p0}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    if-ne p0, v8, :cond_d

    .line 187
    .line 188
    :cond_c
    return-object v8

    .line 189
    :cond_d
    :goto_3
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 190
    .line 191
    .line 192
    move-result p0

    .line 193
    if-eqz p0, :cond_e

    .line 194
    .line 195
    const-string p0, "CapturePipeline#aePreCaptureApplyCapture: Restoring LLB after flash done"

    .line 196
    .line 197
    invoke-static {v6, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 198
    .line 199
    .line 200
    :cond_e
    sget-object p0, Ln13;->a:Ln13;

    .line 201
    .line 202
    return-object p0

    .line 203
    :catchall_0
    move-exception p0

    .line 204
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 205
    :catchall_1
    move-exception p1

    .line 206
    invoke-static {v0, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 207
    .line 208
    .line 209
    throw p1
.end method
