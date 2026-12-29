.class public final Lbf2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ly11;


# instance fields
.field public final W:Lkotlin/jvm/functions/Function1;

.field public final X:Ljava/lang/Integer;

.field public final Y:Ljava/lang/Long;

.field public final Z:Lp30;

.field public final a0:Lp30;

.field public volatile b0:Lxx0;

.field public volatile c0:Lxx0;

.field public volatile d0:Ljava/lang/Long;

.field public e0:Lud2;


# direct methods
.method public constructor <init>(Ljava/util/Map;)V
    .locals 2

    .line 28
    new-instance v0, Lk92;

    const/4 v1, 0x4

    invoke-direct {v0, p1, v1}, Lk92;-><init>(Ljava/lang/Object;B)V

    const/4 p1, 0x0

    .line 29
    invoke-direct {p0, v0, p1, p1}, Lbf2;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V

    return-void
.end method

.method public constructor <init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Integer;Ljava/lang/Long;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lbf2;->W:Lkotlin/jvm/functions/Function1;

    .line 8
    .line 9
    iput-object p2, p0, Lbf2;->X:Ljava/lang/Integer;

    .line 10
    .line 11
    iput-object p3, p0, Lbf2;->Y:Ljava/lang/Long;

    .line 12
    .line 13
    new-instance p1, Lp30;

    .line 14
    .line 15
    invoke-direct {p1}, Lp30;-><init>()V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lbf2;->Z:Lp30;

    .line 19
    .line 20
    new-instance p1, Lp30;

    .line 21
    .line 22
    invoke-direct {p1}, Lp30;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Lbf2;->a0:Lp30;

    .line 26
    .line 27
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object v1, p0, Lbf2;->a0:Lp30;

    .line 3
    .line 4
    invoke-virtual {v1, v0}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Laf2;

    .line 8
    .line 9
    const/4 v2, 0x3

    .line 10
    const/4 v3, 0x2

    .line 11
    invoke-direct {v0, v2, v1, v3}, Laf2;-><init>(ILad0;I)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lbf2;->Z:Lp30;

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final b()V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object v1, p0, Lbf2;->a0:Lp30;

    .line 3
    .line 4
    invoke-virtual {v1, v0}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Laf2;

    .line 8
    .line 9
    const/4 v2, 0x3

    .line 10
    const/4 v3, 0x2

    .line 11
    invoke-direct {v0, v2, v1, v3}, Laf2;-><init>(ILad0;I)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lbf2;->Z:Lp30;

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final c()V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object v1, p0, Lbf2;->a0:Lp30;

    .line 3
    .line 4
    invoke-virtual {v1, v0}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Laf2;

    .line 8
    .line 9
    const/4 v2, 0x3

    .line 10
    const/4 v3, 0x2

    .line 11
    invoke-direct {v0, v2, v1, v3}, Laf2;-><init>(ILad0;I)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lbf2;->Z:Lp30;

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final d(JLn5;)Z
    .locals 7

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lbf2;->e0:Lud2;

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    const/4 v2, 0x1

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-wide v3, v0, Lud2;->a:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    cmp-long p1, p1, v3

    .line 11
    .line 12
    if-ltz p1, :cond_0

    .line 13
    .line 14
    move p1, v2

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    move p1, v1

    .line 17
    :goto_0
    monitor-exit p0

    .line 18
    if-nez p1, :cond_1

    .line 19
    .line 20
    return v1

    .line 21
    :cond_1
    sget-object p1, Landroid/hardware/camera2/CaptureResult;->SENSOR_TIMESTAMP:Landroid/hardware/camera2/CaptureResult$Key;

    .line 22
    .line 23
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    iget-object p2, p3, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 30
    .line 31
    invoke-virtual {p2, p1}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    check-cast p1, Ljava/lang/Long;

    .line 36
    .line 37
    iget-object p2, p3, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 38
    .line 39
    invoke-virtual {p2}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 40
    .line 41
    .line 42
    move-result-wide v3

    .line 43
    if-eqz p1, :cond_2

    .line 44
    .line 45
    iget-object p2, p0, Lbf2;->d0:Ljava/lang/Long;

    .line 46
    .line 47
    if-nez p2, :cond_2

    .line 48
    .line 49
    iput-object p1, p0, Lbf2;->d0:Ljava/lang/Long;

    .line 50
    .line 51
    :cond_2
    iget-object p2, p0, Lbf2;->d0:Ljava/lang/Long;

    .line 52
    .line 53
    iget-object v0, p0, Lbf2;->Y:Ljava/lang/Long;

    .line 54
    .line 55
    if-eqz v0, :cond_3

    .line 56
    .line 57
    if-eqz p2, :cond_3

    .line 58
    .line 59
    if-eqz p1, :cond_3

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Long;->longValue()J

    .line 62
    .line 63
    .line 64
    move-result-wide v5

    .line 65
    invoke-virtual {p2}, Ljava/lang/Long;->longValue()J

    .line 66
    .line 67
    .line 68
    move-result-wide p1

    .line 69
    sub-long/2addr v5, p1

    .line 70
    iget-object p1, p0, Lbf2;->Y:Ljava/lang/Long;

    .line 71
    .line 72
    invoke-virtual {p1}, Ljava/lang/Long;->longValue()J

    .line 73
    .line 74
    .line 75
    move-result-wide p1

    .line 76
    cmp-long p1, v5, p1

    .line 77
    .line 78
    if-lez p1, :cond_3

    .line 79
    .line 80
    new-instance p1, Lxx0;

    .line 81
    .line 82
    invoke-direct {p1, v3, v4}, Lxx0;-><init>(J)V

    .line 83
    .line 84
    .line 85
    iput-object p1, p0, Lbf2;->b0:Lxx0;

    .line 86
    .line 87
    iget-object p1, p0, Lbf2;->Z:Lp30;

    .line 88
    .line 89
    new-instance p2, Laf2;

    .line 90
    .line 91
    const/4 v0, 0x2

    .line 92
    iget-object p0, p0, Lbf2;->a0:Lp30;

    .line 93
    .line 94
    invoke-direct {p2, v0, p3, p0}, Laf2;-><init>(ILn5;Lad0;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {p1, p2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_3
    iget-object p1, p0, Lbf2;->c0:Lxx0;

    .line 102
    .line 103
    if-nez p1, :cond_4

    .line 104
    .line 105
    new-instance p1, Lxx0;

    .line 106
    .line 107
    invoke-direct {p1, v3, v4}, Lxx0;-><init>(J)V

    .line 108
    .line 109
    .line 110
    iput-object p1, p0, Lbf2;->c0:Lxx0;

    .line 111
    .line 112
    :cond_4
    iget-object p1, p0, Lbf2;->c0:Lxx0;

    .line 113
    .line 114
    if-eqz p1, :cond_5

    .line 115
    .line 116
    iget-object p2, p0, Lbf2;->X:Ljava/lang/Integer;

    .line 117
    .line 118
    if-eqz p2, :cond_5

    .line 119
    .line 120
    iget-wide v5, p1, Lxx0;->a:J

    .line 121
    .line 122
    sub-long v5, v3, v5

    .line 123
    .line 124
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    int-to-long p1, p1

    .line 129
    cmp-long p1, v5, p1

    .line 130
    .line 131
    if-lez p1, :cond_5

    .line 132
    .line 133
    new-instance p1, Lxx0;

    .line 134
    .line 135
    invoke-direct {p1, v3, v4}, Lxx0;-><init>(J)V

    .line 136
    .line 137
    .line 138
    iput-object p1, p0, Lbf2;->b0:Lxx0;

    .line 139
    .line 140
    iget-object p1, p0, Lbf2;->Z:Lp30;

    .line 141
    .line 142
    new-instance p2, Laf2;

    .line 143
    .line 144
    iget-object p0, p0, Lbf2;->a0:Lp30;

    .line 145
    .line 146
    invoke-direct {p2, v2, p3, p0}, Laf2;-><init>(ILn5;Lad0;)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {p1, p2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    :goto_1
    return v2

    .line 153
    :cond_5
    iget-object p1, p0, Lbf2;->W:Lkotlin/jvm/functions/Function1;

    .line 154
    .line 155
    invoke-interface {p1, p3}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    move-result-object p1

    .line 159
    check-cast p1, Ljava/lang/Boolean;

    .line 160
    .line 161
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 162
    .line 163
    .line 164
    move-result p1

    .line 165
    if-eqz p1, :cond_6

    .line 166
    .line 167
    iget-object p1, p3, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 168
    .line 169
    invoke-virtual {p1}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 170
    .line 171
    .line 172
    move-result-wide p1

    .line 173
    new-instance v0, Lxx0;

    .line 174
    .line 175
    invoke-direct {v0, p1, p2}, Lxx0;-><init>(J)V

    .line 176
    .line 177
    .line 178
    iput-object v0, p0, Lbf2;->b0:Lxx0;

    .line 179
    .line 180
    iget-object p1, p0, Lbf2;->Z:Lp30;

    .line 181
    .line 182
    new-instance p2, Laf2;

    .line 183
    .line 184
    iget-object p0, p0, Lbf2;->a0:Lp30;

    .line 185
    .line 186
    invoke-direct {p2, v1, p3, p0}, Laf2;-><init>(ILn5;Lad0;)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {p1, p2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    return v2

    .line 193
    :cond_6
    return v1

    .line 194
    :catchall_0
    move-exception p1

    .line 195
    monitor-exit p0

    .line 196
    throw p1
.end method
