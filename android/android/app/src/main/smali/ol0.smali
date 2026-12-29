.class public final synthetic Lol0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lbm0;


# direct methods
.method public synthetic constructor <init>(Lbm0;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lol0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lol0;->X:Lbm0;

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
    .locals 3

    .line 1
    iget-byte v0, p0, Lol0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    iget-object p0, p0, Lol0;->X:Lbm0;

    .line 5
    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    iput-boolean v1, p0, Lbm0;->B:Z

    .line 10
    .line 11
    iget-boolean v0, p0, Lbm0;->A:Z

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    iget-boolean v0, p0, Lbm0;->s:Z

    .line 16
    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 20
    .line 21
    const-string v1, "mMediaCodec.stop()"

    .line 22
    .line 23
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 27
    .line 28
    invoke-virtual {v0}, Landroid/media/MediaCodec;->stop()V

    .line 29
    .line 30
    .line 31
    :cond_0
    invoke-virtual {p0}, Lbm0;->i()V

    .line 32
    .line 33
    .line 34
    :cond_1
    return-void

    .line 35
    :pswitch_0
    iget v0, p0, Lbm0;->E:I

    .line 36
    .line 37
    invoke-static {v0}, Lc70;->w(I)I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    packed-switch v0, :pswitch_data_1

    .line 42
    .line 43
    .line 44
    iget p0, p0, Lbm0;->E:I

    .line 45
    .line 46
    invoke-static {p0}, Lo50;->y(I)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    const-string v0, "Unknown state: "

    .line 51
    .line 52
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    goto :goto_0

    .line 60
    :pswitch_1
    const/4 v0, 0x7

    .line 61
    invoke-virtual {p0, v0}, Lbm0;->l(I)V

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :pswitch_2
    invoke-virtual {p0}, Lbm0;->g()V

    .line 66
    .line 67
    .line 68
    :goto_0
    :pswitch_3
    return-void

    .line 69
    :pswitch_4
    iget v0, p0, Lbm0;->E:I

    .line 70
    .line 71
    invoke-static {v0}, Lc70;->w(I)I

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    if-eq v0, v1, :cond_3

    .line 76
    .line 77
    const/4 p0, 0x6

    .line 78
    if-eq v0, p0, :cond_2

    .line 79
    .line 80
    const/16 p0, 0x8

    .line 81
    .line 82
    if-ne v0, p0, :cond_4

    .line 83
    .line 84
    :cond_2
    const-string p0, "Encoder is released"

    .line 85
    .line 86
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_3
    invoke-virtual {p0}, Lbm0;->h()V

    .line 91
    .line 92
    .line 93
    :cond_4
    :goto_1
    return-void

    .line 94
    :pswitch_5
    iget-boolean v0, p0, Lbm0;->w:Z

    .line 95
    .line 96
    if-eqz v0, :cond_5

    .line 97
    .line 98
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 99
    .line 100
    const-string v1, "The data didn\'t reach the expected timestamp before timeout, stop the codec."

    .line 101
    .line 102
    invoke-static {v0, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    const/4 v0, 0x0

    .line 106
    iput-object v0, p0, Lbm0;->x:Ljava/lang/Long;

    .line 107
    .line 108
    invoke-virtual {p0}, Lbm0;->m()V

    .line 109
    .line 110
    .line 111
    const/4 v0, 0x0

    .line 112
    iput-boolean v0, p0, Lbm0;->w:Z

    .line 113
    .line 114
    :cond_5
    return-void

    .line 115
    :pswitch_6
    iget-object v0, p0, Lbm0;->h:Lzj2;

    .line 116
    .line 117
    new-instance v1, Lol0;

    .line 118
    .line 119
    const/4 v2, 0x2

    .line 120
    invoke-direct {v1, p0, v2}, Lol0;-><init>(Lbm0;B)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 124
    .line 125
    .line 126
    return-void

    .line 127
    :pswitch_7
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 128
    .line 129
    const-string v1, "signalEndOfInputStream"

    .line 130
    .line 131
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {p0}, Lbm0;->a()Lom1;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    new-instance v1, La93;

    .line 139
    .line 140
    const/16 v2, 0xe

    .line 141
    .line 142
    invoke-direct {v1, p0, v2}, La93;-><init>(Ljava/lang/Object;B)V

    .line 143
    .line 144
    .line 145
    iget-object p0, p0, Lbm0;->h:Lzj2;

    .line 146
    .line 147
    invoke-static {v0, v1, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 148
    .line 149
    .line 150
    return-void

    .line 151
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_0
    .end packed-switch

    .line 152
    .line 153
    .line 154
    .line 155
    .line 156
    .line 157
    .line 158
    .line 159
    .line 160
    .line 161
    .line 162
    .line 163
    .line 164
    .line 165
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_3
        :pswitch_2
        :pswitch_3
    .end packed-switch
.end method
