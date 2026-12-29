.class public final synthetic Lvb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ldc2;

.field public final synthetic Y:Lhf;


# direct methods
.method public synthetic constructor <init>(Ldc2;Lhf;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lvb2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lvb2;->X:Ldc2;

    .line 4
    .line 5
    iput-object p2, p0, Lvb2;->Y:Lhf;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 12

    .line 1
    iget-byte v0, p0, Lvb2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lvb2;->X:Ldc2;

    .line 7
    .line 8
    iget-object p0, p0, Lvb2;->Y:Lhf;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ldc2;->y(Lhf;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    iget-object v0, p0, Lvb2;->X:Ldc2;

    .line 15
    .line 16
    iget-object p0, p0, Lvb2;->Y:Lhf;

    .line 17
    .line 18
    iget-object v1, v0, Ldc2;->u:Lhf;

    .line 19
    .line 20
    if-ne v1, p0, :cond_3

    .line 21
    .line 22
    iget-boolean v1, v0, Ldc2;->v:Z

    .line 23
    .line 24
    if-nez v1, :cond_3

    .line 25
    .line 26
    iget-object v1, v0, Ldc2;->n:Lew1;

    .line 27
    .line 28
    invoke-virtual {v1}, Lew1;->n()J

    .line 29
    .line 30
    .line 31
    move-result-wide v1

    .line 32
    iget-object p0, p0, Lhf;->Y:Lu12;

    .line 33
    .line 34
    const-string v3, "Resume on "

    .line 35
    .line 36
    iget-object v4, p0, Lu12;->a:Ljava/lang/Object;

    .line 37
    .line 38
    monitor-enter v4

    .line 39
    :try_start_0
    iget-object v5, p0, Lu12;->b:Ljava/util/ArrayList;

    .line 40
    .line 41
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 42
    .line 43
    .line 44
    move-result v5

    .line 45
    const/4 v6, 0x1

    .line 46
    if-nez v5, :cond_0

    .line 47
    .line 48
    iget-object v5, p0, Lu12;->b:Ljava/util/ArrayList;

    .line 49
    .line 50
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 51
    .line 52
    .line 53
    move-result v5

    .line 54
    sub-int/2addr v5, v6

    .line 55
    iget-object v7, p0, Lu12;->b:Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-virtual {v7, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    check-cast v7, Landroid/util/Range;

    .line 62
    .line 63
    invoke-virtual {v7}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 64
    .line 65
    .line 66
    move-result-object v8

    .line 67
    check-cast v8, Ljava/lang/Long;

    .line 68
    .line 69
    if-eqz v8, :cond_0

    .line 70
    .line 71
    invoke-virtual {v8}, Ljava/lang/Long;->longValue()J

    .line 72
    .line 73
    .line 74
    move-result-wide v8

    .line 75
    const-wide v10, 0x7fffffffffffffffL

    .line 76
    .line 77
    .line 78
    .line 79
    .line 80
    cmp-long v8, v8, v10

    .line 81
    .line 82
    if-nez v8, :cond_0

    .line 83
    .line 84
    invoke-virtual {v7}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 85
    .line 86
    .line 87
    move-result-object v7

    .line 88
    check-cast v7, Ljava/lang/Long;

    .line 89
    .line 90
    iget-object p0, p0, Lu12;->b:Ljava/util/ArrayList;

    .line 91
    .line 92
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 93
    .line 94
    .line 95
    move-result-object v8

    .line 96
    invoke-static {v7, v8}, Landroid/util/Range;->create(Ljava/lang/Comparable;Ljava/lang/Comparable;)Landroid/util/Range;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    invoke-virtual {p0, v5, v8}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    const-string p0, "PauseResumeDataProc"

    .line 107
    .line 108
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    .line 112
    .line 113
    .line 114
    move-result-wide v7

    .line 115
    sub-long v7, v1, v7

    .line 116
    .line 117
    new-instance v5, Ljava/lang/StringBuilder;

    .line 118
    .line 119
    invoke-direct {v5, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {v5, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string v3, " us, current paused duration = "

    .line 126
    .line 127
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v5, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string v3, " us"

    .line 134
    .line 135
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v3

    .line 142
    invoke-static {p0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 143
    .line 144
    .line 145
    :cond_0
    monitor-exit v4

    .line 146
    invoke-virtual {v0}, Ldc2;->t()Z

    .line 147
    .line 148
    .line 149
    move-result p0

    .line 150
    if-eqz p0, :cond_1

    .line 151
    .line 152
    iget-object p0, v0, Ldc2;->L:Lbm0;

    .line 153
    .line 154
    invoke-virtual {p0, v1, v2}, Lbm0;->n(J)V

    .line 155
    .line 156
    .line 157
    :cond_1
    iget-object p0, v0, Ldc2;->J:Lbm0;

    .line 158
    .line 159
    if-eqz p0, :cond_2

    .line 160
    .line 161
    invoke-virtual {p0, v1, v2}, Lbm0;->n(J)V

    .line 162
    .line 163
    .line 164
    iget-object p0, v0, Ldc2;->u:Lhf;

    .line 165
    .line 166
    iget-object v1, p0, Lhf;->e0:Lir0;

    .line 167
    .line 168
    invoke-virtual {v0}, Ldc2;->o()Ljf;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    new-instance v2, Ly53;

    .line 173
    .line 174
    invoke-direct {v2, v1, v0}, Lb63;-><init>(Lir0;Ljf;)V

    .line 175
    .line 176
    .line 177
    invoke-virtual {p0, v2, v6}, Lhf;->o(Lb63;Z)V

    .line 178
    .line 179
    .line 180
    goto :goto_0

    .line 181
    :cond_2
    iput-boolean v6, v0, Ldc2;->k0:Z

    .line 182
    .line 183
    goto :goto_0

    .line 184
    :catchall_0
    move-exception p0

    .line 185
    monitor-exit v4

    .line 186
    throw p0

    .line 187
    :cond_3
    :goto_0
    return-void

    .line 188
    nop

    .line 189
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
