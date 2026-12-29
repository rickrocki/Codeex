.class public final synthetic Lxb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ldc2;


# direct methods
.method public synthetic constructor <init>(Ldc2;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lxb2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lxb2;->X:Ldc2;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 8

    .line 1
    iget-byte v0, p0, Lxb2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object p0, p0, Lxb2;->X:Ldc2;

    .line 5
    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Ldc2;->C:Lct2;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-object v2, p0, Ldc2;->D:Ljx2;

    .line 14
    .line 15
    invoke-virtual {p0, v0, v2, v1}, Ldc2;->k(Lct2;Ljx2;Z)V

    .line 16
    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const-string p0, "surface request is required to retry initialization."

    .line 20
    .line 21
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    :goto_0
    return-void

    .line 25
    :pswitch_0
    const-string v0, "PendingRecording is not handled, active recording = "

    .line 26
    .line 27
    const-string v2, "tryServicePendingRecording on state: "

    .line 28
    .line 29
    iget-object v3, p0, Ldc2;->j:Ljava/lang/Object;

    .line 30
    .line 31
    monitor-enter v3

    .line 32
    :try_start_0
    const-string v4, "Recorder"

    .line 33
    .line 34
    new-instance v5, Ljava/lang/StringBuilder;

    .line 35
    .line 36
    invoke-direct {v5, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    iget-object v2, p0, Ldc2;->o:Lcc2;

    .line 40
    .line 41
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-static {v4, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    iget-object v2, p0, Ldc2;->o:Lcc2;

    .line 52
    .line 53
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    const/4 v4, 0x1

    .line 58
    const/4 v5, 0x0

    .line 59
    if-eq v2, v4, :cond_1

    .line 60
    .line 61
    const/4 v6, 0x2

    .line 62
    if-eq v2, v6, :cond_2

    .line 63
    .line 64
    move v2, v1

    .line 65
    :goto_1
    move-object v0, v5

    .line 66
    move-object v4, v0

    .line 67
    goto :goto_2

    .line 68
    :cond_1
    move v4, v1

    .line 69
    :cond_2
    iget v2, p0, Ldc2;->r0:I

    .line 70
    .line 71
    const/4 v6, 0x3

    .line 72
    if-ne v2, v6, :cond_3

    .line 73
    .line 74
    iget-object v0, p0, Ldc2;->s:Lhf;

    .line 75
    .line 76
    iput-object v5, p0, Ldc2;->s:Lhf;

    .line 77
    .line 78
    invoke-virtual {p0}, Ldc2;->D()V

    .line 79
    .line 80
    .line 81
    sget-object v1, Ldc2;->y0:Ljava/lang/RuntimeException;

    .line 82
    .line 83
    const/4 v2, 0x4

    .line 84
    move v7, v4

    .line 85
    move-object v4, v1

    .line 86
    move v1, v7

    .line 87
    goto :goto_2

    .line 88
    :cond_3
    iget-object v2, p0, Ldc2;->r:Lhf;

    .line 89
    .line 90
    if-nez v2, :cond_4

    .line 91
    .line 92
    iget-boolean v2, p0, Ldc2;->e0:Z

    .line 93
    .line 94
    if-nez v2, :cond_4

    .line 95
    .line 96
    iget-object v0, p0, Ldc2;->J:Lbm0;

    .line 97
    .line 98
    if-eqz v0, :cond_5

    .line 99
    .line 100
    iget-object v0, p0, Ldc2;->o:Lcc2;

    .line 101
    .line 102
    invoke-virtual {p0, v0}, Ldc2;->v(Lcc2;)Lhf;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    move v2, v1

    .line 107
    move v1, v4

    .line 108
    move-object v4, v5

    .line 109
    move-object v5, v0

    .line 110
    move-object v0, v4

    .line 111
    goto :goto_2

    .line 112
    :cond_4
    const-string v2, "Recorder"

    .line 113
    .line 114
    new-instance v6, Ljava/lang/StringBuilder;

    .line 115
    .line 116
    invoke-direct {v6, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    iget-object v0, p0, Ldc2;->r:Lhf;

    .line 120
    .line 121
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    const-string v0, ", need reset flag = "

    .line 125
    .line 126
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    iget-boolean v0, p0, Ldc2;->e0:Z

    .line 130
    .line 131
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    invoke-static {v2, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    :cond_5
    move v2, v1

    .line 142
    move v1, v4

    .line 143
    goto :goto_1

    .line 144
    :goto_2
    monitor-exit v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 145
    if-eqz v5, :cond_6

    .line 146
    .line 147
    invoke-virtual {p0, v5, v1}, Ldc2;->N(Lhf;Z)V

    .line 148
    .line 149
    .line 150
    goto :goto_3

    .line 151
    :cond_6
    if-eqz v0, :cond_7

    .line 152
    .line 153
    invoke-virtual {p0, v0, v2, v4}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 154
    .line 155
    .line 156
    :cond_7
    :goto_3
    return-void

    .line 157
    :goto_4
    :try_start_1
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 158
    throw p0

    .line 159
    :catchall_0
    move-exception p0

    .line 160
    goto :goto_4

    .line 161
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
