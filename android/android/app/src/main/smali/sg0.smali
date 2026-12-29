.class public final Lsg0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljt0;

.field public final synthetic Y:Lpc2;


# direct methods
.method public constructor <init>(Ljt0;Lpc2;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lsg0;->W:B

    .line 12
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lsg0;->X:Ljt0;

    iput-object p2, p0, Lsg0;->Y:Lpc2;

    return-void
.end method

.method public constructor <init>(Ltg0;Lpc2;Ljt0;)V
    .locals 0

    .line 1
    const/4 p1, 0x0

    .line 2
    iput-byte p1, p0, Lsg0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lsg0;->Y:Lpc2;

    .line 8
    .line 9
    iput-object p3, p0, Lsg0;->X:Ljt0;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Lsg0;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lsg0;->X:Ljt0;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const-string v4, "call to \'resume\' before \'invoke\' with coroutine"

    .line 9
    .line 10
    sget-object v5, Lq70;->W:Lq70;

    .line 11
    .line 12
    const/high16 v6, -0x80000000

    .line 13
    .line 14
    const/4 v7, 0x1

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    instance-of v0, p2, Lrt0;

    .line 19
    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    move-object v0, p2

    .line 23
    check-cast v0, Lrt0;

    .line 24
    .line 25
    iget v8, v0, Lrt0;->Z:I

    .line 26
    .line 27
    and-int v9, v8, v6

    .line 28
    .line 29
    if-eqz v9, :cond_0

    .line 30
    .line 31
    sub-int/2addr v8, v6

    .line 32
    iput v8, v0, Lrt0;->Z:I

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    new-instance v0, Lrt0;

    .line 36
    .line 37
    invoke-direct {v0, p0, p2}, Lrt0;-><init>(Lsg0;Lq60;)V

    .line 38
    .line 39
    .line 40
    :goto_0
    iget-object p2, v0, Lrt0;->X:Ljava/lang/Object;

    .line 41
    .line 42
    iget v6, v0, Lrt0;->Z:I

    .line 43
    .line 44
    if-eqz v6, :cond_2

    .line 45
    .line 46
    if-ne v6, v7, :cond_1

    .line 47
    .line 48
    iget-object p0, v0, Lrt0;->W:Lsg0;

    .line 49
    .line 50
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_1
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    move-object v1, v3

    .line 58
    goto :goto_1

    .line 59
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    :try_start_1
    iput-object p0, v0, Lrt0;->W:Lsg0;

    .line 63
    .line 64
    iput v7, v0, Lrt0;->Z:I

    .line 65
    .line 66
    invoke-interface {v2, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 70
    if-ne p0, v5, :cond_3

    .line 71
    .line 72
    move-object v1, v5

    .line 73
    :cond_3
    :goto_1
    return-object v1

    .line 74
    :catchall_0
    move-exception p1

    .line 75
    iget-object p0, p0, Lsg0;->Y:Lpc2;

    .line 76
    .line 77
    iput-object p1, p0, Lpc2;->W:Ljava/lang/Object;

    .line 78
    .line 79
    throw p1

    .line 80
    :pswitch_0
    instance-of v0, p2, Lrg0;

    .line 81
    .line 82
    if-eqz v0, :cond_4

    .line 83
    .line 84
    move-object v0, p2

    .line 85
    check-cast v0, Lrg0;

    .line 86
    .line 87
    iget v8, v0, Lrg0;->Y:I

    .line 88
    .line 89
    and-int v9, v8, v6

    .line 90
    .line 91
    if-eqz v9, :cond_4

    .line 92
    .line 93
    sub-int/2addr v8, v6

    .line 94
    iput v8, v0, Lrg0;->Y:I

    .line 95
    .line 96
    goto :goto_2

    .line 97
    :cond_4
    new-instance v0, Lrg0;

    .line 98
    .line 99
    invoke-direct {v0, p0, p2}, Lrg0;-><init>(Lsg0;Lq60;)V

    .line 100
    .line 101
    .line 102
    :goto_2
    iget-object p2, v0, Lrg0;->W:Ljava/lang/Object;

    .line 103
    .line 104
    iget v6, v0, Lrg0;->Y:I

    .line 105
    .line 106
    if-eqz v6, :cond_6

    .line 107
    .line 108
    if-ne v6, v7, :cond_5

    .line 109
    .line 110
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 111
    .line 112
    .line 113
    goto :goto_3

    .line 114
    :cond_5
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    move-object v1, v3

    .line 118
    goto :goto_3

    .line 119
    :cond_6
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    iget-object p0, p0, Lsg0;->Y:Lpc2;

    .line 123
    .line 124
    iget-object p2, p0, Lpc2;->W:Ljava/lang/Object;

    .line 125
    .line 126
    sget-object v3, Lbi3;->a:Lou0;

    .line 127
    .line 128
    if-eq p2, v3, :cond_7

    .line 129
    .line 130
    invoke-static {p2, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    move-result p2

    .line 134
    if-nez p2, :cond_8

    .line 135
    .line 136
    :cond_7
    iput-object p1, p0, Lpc2;->W:Ljava/lang/Object;

    .line 137
    .line 138
    iput v7, v0, Lrg0;->Y:I

    .line 139
    .line 140
    invoke-interface {v2, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    if-ne p0, v5, :cond_8

    .line 145
    .line 146
    move-object v1, v5

    .line 147
    :cond_8
    :goto_3
    return-object v1

    .line 148
    nop

    .line 149
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
