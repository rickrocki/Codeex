.class public final synthetic Lrl0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lbm0;

.field public final synthetic X:J

.field public final synthetic Y:J


# direct methods
.method public synthetic constructor <init>(Lbm0;JJ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lrl0;->W:Lbm0;

    .line 5
    .line 6
    iput-wide p2, p0, Lrl0;->X:J

    .line 7
    .line 8
    iput-wide p4, p0, Lrl0;->Y:J

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 11

    .line 1
    iget-object v0, p0, Lrl0;->W:Lbm0;

    .line 2
    .line 3
    iget-object v1, v0, Lbm0;->a:Ljava/lang/String;

    .line 4
    .line 5
    iget v2, v0, Lbm0;->E:I

    .line 6
    .line 7
    invoke-static {v2}, Lc70;->w(I)I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    const/4 v3, 0x1

    .line 12
    packed-switch v2, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    iget p0, v0, Lbm0;->E:I

    .line 16
    .line 17
    invoke-static {p0}, Lo50;->y(I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const-string v0, "Unknown state: "

    .line 22
    .line 23
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :pswitch_0
    const-string p0, "Encoder is released"

    .line 32
    .line 33
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :pswitch_1
    invoke-virtual {v0, v3}, Lbm0;->l(I)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :pswitch_2
    iget v2, v0, Lbm0;->E:I

    .line 42
    .line 43
    const/4 v4, 0x4

    .line 44
    invoke-virtual {v0, v4}, Lbm0;->l(I)V

    .line 45
    .line 46
    .line 47
    iget-object v4, v0, Lbm0;->v:Landroid/util/Range;

    .line 48
    .line 49
    invoke-virtual {v4}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    check-cast v4, Ljava/lang/Long;

    .line 54
    .line 55
    invoke-virtual {v4}, Ljava/lang/Long;->longValue()J

    .line 56
    .line 57
    .line 58
    move-result-wide v5

    .line 59
    const-wide v7, 0x7fffffffffffffffL

    .line 60
    .line 61
    .line 62
    .line 63
    .line 64
    cmp-long v7, v5, v7

    .line 65
    .line 66
    if-eqz v7, :cond_4

    .line 67
    .line 68
    const-wide/16 v7, -0x1

    .line 69
    .line 70
    iget-wide v9, p0, Lrl0;->X:J

    .line 71
    .line 72
    cmp-long v7, v9, v7

    .line 73
    .line 74
    if-eqz v7, :cond_0

    .line 75
    .line 76
    cmp-long v7, v9, v5

    .line 77
    .line 78
    if-gez v7, :cond_1

    .line 79
    .line 80
    const-string v7, "The expected stop time is less than the start time. Use current time as stop time."

    .line 81
    .line 82
    invoke-static {v1, v7}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    :cond_0
    iget-wide v9, p0, Lrl0;->Y:J

    .line 86
    .line 87
    :cond_1
    cmp-long p0, v9, v5

    .line 88
    .line 89
    if-ltz p0, :cond_3

    .line 90
    .line 91
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    invoke-static {v4, p0}, Landroid/util/Range;->create(Ljava/lang/Comparable;Ljava/lang/Comparable;)Landroid/util/Range;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    iput-object p0, v0, Lbm0;->v:Landroid/util/Range;

    .line 100
    .line 101
    invoke-static {v9, v10}, Lez3;->b(J)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    const-string v4, "Stop on "

    .line 106
    .line 107
    invoke-virtual {v4, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    invoke-static {v1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    const/4 p0, 0x3

    .line 115
    if-ne v2, p0, :cond_2

    .line 116
    .line 117
    iget-object p0, v0, Lbm0;->x:Ljava/lang/Long;

    .line 118
    .line 119
    if-eqz p0, :cond_2

    .line 120
    .line 121
    invoke-virtual {v0}, Lbm0;->m()V

    .line 122
    .line 123
    .line 124
    return-void

    .line 125
    :cond_2
    iput-boolean v3, v0, Lbm0;->w:Z

    .line 126
    .line 127
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    new-instance v1, Lol0;

    .line 132
    .line 133
    invoke-direct {v1, v0, v3}, Lol0;-><init>(Lbm0;B)V

    .line 134
    .line 135
    .line 136
    sget-object v2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 137
    .line 138
    check-cast p0, Ly21;

    .line 139
    .line 140
    const-wide/16 v3, 0x3e8

    .line 141
    .line 142
    invoke-virtual {p0, v1, v3, v4, v2}, Ly21;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    iput-object p0, v0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 147
    .line 148
    return-void

    .line 149
    :cond_3
    const-string p0, "The start time should be before the stop time."

    .line 150
    .line 151
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    return-void

    .line 155
    :cond_4
    const-string p0, "There should be a \"start\" before \"stop\""

    .line 156
    .line 157
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 158
    .line 159
    .line 160
    :pswitch_3
    return-void

    .line 161
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_3
        :pswitch_1
        :pswitch_1
        :pswitch_0
        :pswitch_3
        :pswitch_0
    .end packed-switch
.end method
