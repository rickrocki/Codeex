.class public final Ljv;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ljv;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ljv;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    iget-byte p1, p0, Ljv;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Ljv;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Ljv;

    .line 9
    .line 10
    check-cast p0, Lu11;

    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    invoke-direct {p1, p0, p2, v0}, Ljv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p1

    .line 17
    :pswitch_0
    new-instance p1, Ljv;

    .line 18
    .line 19
    check-cast p0, Lpv;

    .line 20
    .line 21
    const/4 v0, 0x0

    .line 22
    invoke-direct {p1, p0, p2, v0}, Ljv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 23
    .line 24
    .line 25
    return-object p1

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ljv;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Ljv;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Ljv;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Ljv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Ljv;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Ljv;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Ljv;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Ljv;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 5
    .line 6
    sget-object v3, Lq70;->W:Lq70;

    .line 7
    .line 8
    const/4 v4, 0x1

    .line 9
    const/4 v5, 0x2

    .line 10
    iget-object v6, p0, Ljv;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    sget-object v7, Ln13;->a:Ln13;

    .line 13
    .line 14
    packed-switch v0, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    check-cast v6, Lu11;

    .line 18
    .line 19
    iget-byte v0, p0, Ljv;->X:B

    .line 20
    .line 21
    if-eqz v0, :cond_2

    .line 22
    .line 23
    if-eq v0, v4, :cond_1

    .line 24
    .line 25
    if-ne v0, v5, :cond_0

    .line 26
    .line 27
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_0
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    goto :goto_2

    .line 35
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    iget-object p1, v6, Lu11;->a:Lhx;

    .line 43
    .line 44
    if-eqz p1, :cond_3

    .line 45
    .line 46
    iput-byte v4, p0, Ljv;->X:B

    .line 47
    .line 48
    invoke-virtual {p1}, Lhx;->y()Ln13;

    .line 49
    .line 50
    .line 51
    if-eq v7, v3, :cond_4

    .line 52
    .line 53
    :cond_3
    :goto_0
    iget-object p1, v6, Lu11;->b:Lhx;

    .line 54
    .line 55
    if-eqz p1, :cond_5

    .line 56
    .line 57
    iput-byte v5, p0, Ljv;->X:B

    .line 58
    .line 59
    invoke-virtual {p1}, Lhx;->y()Ln13;

    .line 60
    .line 61
    .line 62
    if-ne v7, v3, :cond_5

    .line 63
    .line 64
    :cond_4
    move-object v1, v3

    .line 65
    goto :goto_2

    .line 66
    :cond_5
    :goto_1
    move-object v1, v7

    .line 67
    :goto_2
    return-object v1

    .line 68
    :pswitch_0
    iget-byte v0, p0, Ljv;->X:B

    .line 69
    .line 70
    if-eqz v0, :cond_8

    .line 71
    .line 72
    if-eq v0, v4, :cond_7

    .line 73
    .line 74
    if-ne v0, v5, :cond_6

    .line 75
    .line 76
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    goto :goto_4

    .line 80
    :cond_6
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    goto :goto_5

    .line 84
    :cond_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    goto :goto_3

    .line 88
    :cond_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    check-cast v6, Lpv;

    .line 92
    .line 93
    iget-object p1, v6, Lpv;->i:Lp30;

    .line 94
    .line 95
    iput-byte v4, p0, Ljv;->X:B

    .line 96
    .line 97
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    if-eq p1, v3, :cond_9

    .line 102
    .line 103
    :goto_3
    sget-wide v0, Lpv;->k:J

    .line 104
    .line 105
    iput-byte v5, p0, Ljv;->X:B

    .line 106
    .line 107
    invoke-static {v0, v1, p0}, Lhz3;->b(JLht2;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object p0

    .line 111
    if-ne p0, v3, :cond_a

    .line 112
    .line 113
    :cond_9
    move-object v1, v3

    .line 114
    goto :goto_5

    .line 115
    :cond_a
    :goto_4
    move-object v1, v7

    .line 116
    :goto_5
    return-object v1

    .line 117
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
