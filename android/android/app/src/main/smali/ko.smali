.class public final Lko;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lko;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lko;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lko;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Lcv;

    .line 7
    .line 8
    iget-object p0, p0, Lko;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lj83;

    .line 11
    .line 12
    iget-object p2, p0, Lj83;->e:Ljava/lang/Object;

    .line 13
    .line 14
    monitor-enter p2

    .line 15
    :try_start_0
    instance-of v0, p1, Lhv;

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    new-instance v0, Ld83;

    .line 20
    .line 21
    check-cast p1, Lhv;

    .line 22
    .line 23
    iget-object p1, p1, Lhv;->a:Lzr;

    .line 24
    .line 25
    check-cast p1, Lv4;

    .line 26
    .line 27
    invoke-direct {v0, p1}, Ld83;-><init>(Lv4;)V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lj83;->g:Ld83;

    .line 31
    .line 32
    new-instance p1, Lhv;

    .line 33
    .line 34
    invoke-direct {p1, v0}, Lhv;-><init>(Lzr;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, p1}, Lj83;->b(Lcv;)V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    invoke-virtual {p0, p1}, Lj83;->b(Lcv;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    :goto_0
    monitor-exit p2

    .line 45
    sget-object p0, Ln13;->a:Ln13;

    .line 46
    .line 47
    return-object p0

    .line 48
    :catchall_0
    move-exception p0

    .line 49
    monitor-exit p2

    .line 50
    throw p0

    .line 51
    :pswitch_0
    iget-object p2, p0, Lko;->X:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast p2, Lpc2;

    .line 54
    .line 55
    iput-object p1, p2, Lpc2;->W:Ljava/lang/Object;

    .line 56
    .line 57
    new-instance p1, Lc;

    .line 58
    .line 59
    invoke-direct {p1, p0}, Lc;-><init>(Ljt0;)V

    .line 60
    .line 61
    .line 62
    throw p1

    .line 63
    :pswitch_1
    check-cast p1, Ln13;

    .line 64
    .line 65
    sget-object p1, Ln13;->a:Ln13;

    .line 66
    .line 67
    iget-object p0, p0, Lko;->X:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p0, Lma0;

    .line 70
    .line 71
    iget-object v0, p0, Lma0;->g:Lna0;

    .line 72
    .line 73
    invoke-virtual {v0}, Lna0;->a()Lpo2;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    instance-of v0, v0, Ljs0;

    .line 78
    .line 79
    if-nez v0, :cond_1

    .line 80
    .line 81
    const/4 v0, 0x1

    .line 82
    invoke-virtual {p0, v0, p2}, Lma0;->g(ZLq60;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    sget-object p2, Lq70;->W:Lq70;

    .line 87
    .line 88
    if-ne p0, p2, :cond_1

    .line 89
    .line 90
    move-object p1, p0

    .line 91
    :cond_1
    return-object p1

    .line 92
    :pswitch_2
    check-cast p1, Lvv;

    .line 93
    .line 94
    iget-object p0, p0, Lko;->X:Ljava/lang/Object;

    .line 95
    .line 96
    check-cast p0, Llo;

    .line 97
    .line 98
    iget-object v0, p0, Llo;->b0:Lso2;

    .line 99
    .line 100
    sget-object v1, Ln13;->a:Ln13;

    .line 101
    .line 102
    instance-of v2, p1, Lrv;

    .line 103
    .line 104
    if-eqz v2, :cond_2

    .line 105
    .line 106
    invoke-virtual {v0, p1, p2}, Lso2;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_2
    instance-of v2, p1, Ltv;

    .line 111
    .line 112
    if-eqz v2, :cond_3

    .line 113
    .line 114
    invoke-virtual {v0, p1, p2}, Lso2;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    goto :goto_1

    .line 118
    :cond_3
    instance-of p1, p1, Lsv;

    .line 119
    .line 120
    if-eqz p1, :cond_4

    .line 121
    .line 122
    iget-object p0, p0, Llo;->d0:Lgl2;

    .line 123
    .line 124
    invoke-virtual {p0, v1, p2}, Lgl2;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    sget-object p1, Lq70;->W:Lq70;

    .line 129
    .line 130
    if-ne p0, p1, :cond_4

    .line 131
    .line 132
    move-object v1, p0

    .line 133
    :cond_4
    :goto_1
    return-object v1

    .line 134
    nop

    .line 135
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
