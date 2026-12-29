.class public final Lrx0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;

.field public final a0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lby0;)V
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lrx0;->W:B

    .line 3
    .line 4
    iget-object v1, p1, Lby0;->g:Ljava/util/ArrayList;

    .line 5
    .line 6
    new-instance v2, Ljava/util/ArrayList;

    .line 7
    .line 8
    const/16 v3, 0xa

    .line 9
    .line 10
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 11
    .line 12
    .line 13
    move-result v4

    .line 14
    invoke-direct {v2, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 18
    .line 19
    .line 20
    move-result v4

    .line 21
    move v5, v0

    .line 22
    :goto_0
    if-ge v5, v4, :cond_0

    .line 23
    .line 24
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v6

    .line 28
    add-int/lit8 v5, v5, 0x1

    .line 29
    .line 30
    check-cast v6, Lzx0;

    .line 31
    .line 32
    iget v6, v6, Lzx0;->c:I

    .line 33
    .line 34
    new-instance v7, Lbq2;

    .line 35
    .line 36
    invoke-direct {v7, v6}, Lbq2;-><init>(I)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lrx0;->X:Ljava/lang/Object;

    .line 51
    .line 52
    iput-object v2, p0, Lrx0;->Y:Ljava/lang/Object;

    .line 53
    .line 54
    new-instance p1, Ljava/util/ArrayList;

    .line 55
    .line 56
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    invoke-direct {p1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    move v3, v0

    .line 68
    :goto_1
    if-ge v3, v2, :cond_1

    .line 69
    .line 70
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v4

    .line 74
    add-int/lit8 v3, v3, 0x1

    .line 75
    .line 76
    check-cast v4, Lzx0;

    .line 77
    .line 78
    iget v4, v4, Lzx0;->d:I

    .line 79
    .line 80
    new-instance v5, Lp02;

    .line 81
    .line 82
    invoke-direct {v5, v4}, Lp02;-><init>(I)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {p1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_1
    invoke-static {p1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 90
    .line 91
    .line 92
    invoke-static {v0}, Lfv3;->a(Z)Lvb;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    iput-object p1, p0, Lrx0;->Z:Ljava/lang/Object;

    .line 97
    .line 98
    invoke-static {v0}, Lfv3;->a(Z)Lvb;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    iput-object p1, p0, Lrx0;->a0:Ljava/lang/Object;

    .line 103
    .line 104
    return-void
.end method

.method public constructor <init>(Lxg2;Ljava/lang/String;Lkotlin/jvm/functions/Function2;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lrx0;->W:B

    .line 105
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 106
    iput-object p1, p0, Lrx0;->X:Ljava/lang/Object;

    .line 107
    iput-object p2, p0, Lrx0;->Y:Ljava/lang/Object;

    .line 108
    iput-object p3, p0, Lrx0;->Z:Ljava/lang/Object;

    .line 109
    new-instance p1, Lia;

    const/16 p2, 0x1c

    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 110
    new-instance p2, Lxt2;

    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 111
    iput-object p2, p0, Lrx0;->a0:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lrx0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lrx0;->a0:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast p0, Lxt2;

    .line 9
    .line 10
    invoke-virtual {p0}, Lxt2;->a()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    check-cast p0, Lrr2;

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void

    .line 26
    :pswitch_0
    invoke-virtual {p0}, Lrx0;->d()Z

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    nop

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final d()Z
    .locals 9

    .line 1
    iget-object v0, p0, Lrx0;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lvb;

    .line 4
    .line 5
    invoke-virtual {v0}, Lvb;->a()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_7

    .line 11
    .line 12
    iget-object v0, p0, Lrx0;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v0, Lby0;

    .line 15
    .line 16
    iget-object v0, v0, Lby0;->d:Lyx0;

    .line 17
    .line 18
    iget-object v2, v0, Lg8;->a:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v2, Lwb;

    .line 21
    .line 22
    sget-object v3, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 23
    .line 24
    invoke-virtual {v3, v2}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    const/4 v3, 0x2

    .line 29
    if-nez v2, :cond_0

    .line 30
    .line 31
    iget-object v0, v0, Lg8;->b:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v0, Lp30;

    .line 34
    .line 35
    new-instance v2, Lt02;

    .line 36
    .line 37
    invoke-direct {v2, v3}, Lt02;-><init>(I)V

    .line 38
    .line 39
    .line 40
    new-instance v4, Ls02;

    .line 41
    .line 42
    invoke-direct {v4, v2}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, v4}, Loh1;->T(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    :cond_0
    iget-object v0, p0, Lrx0;->X:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v0, Lby0;

    .line 51
    .line 52
    iget-object v0, v0, Lby0;->g:Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    :goto_0
    if-ge v1, v0, :cond_6

    .line 59
    .line 60
    iget-object v2, p0, Lrx0;->X:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast v2, Lby0;

    .line 63
    .line 64
    iget-object v2, v2, Lby0;->g:Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    check-cast v2, Lzx0;

    .line 71
    .line 72
    iget-object v4, p0, Lrx0;->Y:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v4, Ljava/util/Set;

    .line 75
    .line 76
    iget v5, v2, Lzx0;->c:I

    .line 77
    .line 78
    new-instance v6, Lbq2;

    .line 79
    .line 80
    invoke-direct {v6, v5}, Lbq2;-><init>(I)V

    .line 81
    .line 82
    .line 83
    invoke-interface {v4, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    if-eqz v4, :cond_5

    .line 88
    .line 89
    iget-object v4, v2, Lg8;->a:Ljava/lang/Object;

    .line 90
    .line 91
    check-cast v4, Lwb;

    .line 92
    .line 93
    sget-object v5, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 94
    .line 95
    invoke-virtual {v5, v4}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I

    .line 96
    .line 97
    .line 98
    move-result v4

    .line 99
    if-nez v4, :cond_2

    .line 100
    .line 101
    iget-object v4, v2, Lg8;->b:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v4, Lp30;

    .line 104
    .line 105
    new-instance v5, Lt02;

    .line 106
    .line 107
    invoke-direct {v5, v3}, Lt02;-><init>(I)V

    .line 108
    .line 109
    .line 110
    new-instance v6, Ls02;

    .line 111
    .line 112
    invoke-direct {v6, v5}, Ls02;-><init>(Ljava/lang/Object;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v4, v6}, Loh1;->T(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    iget-object v4, v2, Lg8;->b:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v4, Lp30;

    .line 121
    .line 122
    invoke-virtual {v4}, Loh1;->R()Z

    .line 123
    .line 124
    .line 125
    move-result v5

    .line 126
    const/4 v6, 0x0

    .line 127
    if-eqz v5, :cond_1

    .line 128
    .line 129
    invoke-virtual {v4}, Loh1;->isCancelled()Z

    .line 130
    .line 131
    .line 132
    move-result v5

    .line 133
    if-nez v5, :cond_1

    .line 134
    .line 135
    invoke-virtual {v4}, Loh1;->A()Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    check-cast v4, Ls02;

    .line 140
    .line 141
    iget-object v4, v4, Ls02;->a:Ljava/lang/Object;

    .line 142
    .line 143
    instance-of v5, v4, Lt02;

    .line 144
    .line 145
    if-nez v5, :cond_1

    .line 146
    .line 147
    move-object v6, v4

    .line 148
    :cond_1
    check-cast v6, Lil2;

    .line 149
    .line 150
    if-eqz v6, :cond_2

    .line 151
    .line 152
    invoke-virtual {v6}, Lil2;->close()V

    .line 153
    .line 154
    .line 155
    :cond_2
    iget-object v4, p0, Lrx0;->a0:Ljava/lang/Object;

    .line 156
    .line 157
    check-cast v4, Lvb;

    .line 158
    .line 159
    invoke-virtual {v4}, Lvb;->b()Z

    .line 160
    .line 161
    .line 162
    move-result v4

    .line 163
    if-eqz v4, :cond_5

    .line 164
    .line 165
    iget-object v4, v2, Lzx0;->f:Lwb;

    .line 166
    .line 167
    :cond_3
    iget v5, v4, Lwb;->a:I

    .line 168
    .line 169
    const/high16 v6, -0x80000000

    .line 170
    .line 171
    if-eq v5, v6, :cond_4

    .line 172
    .line 173
    add-int/lit8 v7, v5, -0x1

    .line 174
    .line 175
    goto :goto_1

    .line 176
    :cond_4
    move v7, v6

    .line 177
    :goto_1
    sget-object v8, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 178
    .line 179
    invoke-virtual {v8, v4, v5, v7}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->compareAndSet(Ljava/lang/Object;II)Z

    .line 180
    .line 181
    .line 182
    move-result v5

    .line 183
    if-eqz v5, :cond_3

    .line 184
    .line 185
    if-ne v7, v6, :cond_5

    .line 186
    .line 187
    iget-object v2, v2, Lzx0;->g:Lyb;

    .line 188
    .line 189
    iget-object v2, v2, Lyb;->a:Ljava/lang/Object;

    .line 190
    .line 191
    invoke-static {v2}, Lo50;->u(Ljava/lang/Object;)V

    .line 192
    .line 193
    .line 194
    :cond_5
    add-int/lit8 v1, v1, 0x1

    .line 195
    .line 196
    goto/16 :goto_0

    .line 197
    .line 198
    :cond_6
    const/4 p0, 0x1

    .line 199
    return p0

    .line 200
    :cond_7
    return v1
.end method

.method public final finalize()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lrx0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    invoke-virtual {p0}, Lrx0;->d()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    new-instance v0, Ljava/lang/StringBuilder;

    .line 17
    .line 18
    const-string v1, "Failed to close "

    .line 19
    .line 20
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string p0, "! This indicates a memory leak and could cause the camera to stall, or images to be lost."

    .line 27
    .line 28
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    const-string v0, "CXCP"

    .line 36
    .line 37
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 38
    .line 39
    .line 40
    :cond_0
    return-void

    .line 41
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget-byte v0, p0, Lrx0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Lrx0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lby0;

    .line 14
    .line 15
    invoke-virtual {p0}, Lby0;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
