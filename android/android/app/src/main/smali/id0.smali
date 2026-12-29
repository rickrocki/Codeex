.class public final Lid0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lnd0;

.field public final synthetic Z:Ljava/util/Map;

.field public final synthetic a0:La50;


# direct methods
.method public synthetic constructor <init>(Lnd0;Lq60;Ljava/util/Map;La50;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lid0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lid0;->Y:Lnd0;

    .line 4
    .line 5
    iput-object p3, p0, Lid0;->Z:Ljava/util/Map;

    .line 6
    .line 7
    iput-object p4, p0, Lid0;->a0:La50;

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
    .locals 7

    .line 1
    iget-byte p1, p0, Lid0;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v0, Lid0;

    .line 7
    .line 8
    iget-object v4, p0, Lid0;->a0:La50;

    .line 9
    .line 10
    const/4 v5, 0x1

    .line 11
    iget-object v1, p0, Lid0;->Y:Lnd0;

    .line 12
    .line 13
    iget-object v3, p0, Lid0;->Z:Ljava/util/Map;

    .line 14
    .line 15
    move-object v2, p2

    .line 16
    invoke-direct/range {v0 .. v5}, Lid0;-><init>(Lnd0;Lq60;Ljava/util/Map;La50;B)V

    .line 17
    .line 18
    .line 19
    return-object v0

    .line 20
    :pswitch_0
    move-object v2, p2

    .line 21
    new-instance v1, Lid0;

    .line 22
    .line 23
    iget-object v5, p0, Lid0;->a0:La50;

    .line 24
    .line 25
    const/4 v6, 0x0

    .line 26
    move-object v3, v2

    .line 27
    iget-object v2, p0, Lid0;->Y:Lnd0;

    .line 28
    .line 29
    iget-object v4, p0, Lid0;->Z:Ljava/util/Map;

    .line 30
    .line 31
    invoke-direct/range {v1 .. v6}, Lid0;-><init>(Lnd0;Lq60;Ljava/util/Map;La50;B)V

    .line 32
    .line 33
    .line 34
    return-object v1

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lid0;->W:B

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
    invoke-virtual {p0, p1, p2}, Lid0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lid0;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lid0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lid0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lid0;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lid0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-byte v0, p0, Lid0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lid0;->a0:La50;

    .line 4
    .line 5
    iget-object v2, p0, Lid0;->Z:Ljava/util/Map;

    .line 6
    .line 7
    iget-object v3, p0, Lid0;->Y:Lnd0;

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    const-string v5, "call to \'resume\' before \'invoke\' with coroutine"

    .line 11
    .line 12
    sget-object v6, Lq70;->W:Lq70;

    .line 13
    .line 14
    const/4 v7, 0x1

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    iget-boolean v0, p0, Lid0;->X:Z

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    if-ne v0, v7, :cond_0

    .line 23
    .line 24
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    move-object p1, v4

    .line 32
    goto :goto_0

    .line 33
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3}, Lnd0;->m()Le33;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-virtual {p1, v2, v1}, Le33;->k(Ljava/util/Map;La50;)Lad0;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    iput-boolean v7, p0, Lid0;->X:Z

    .line 45
    .line 46
    invoke-interface {p1, p0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    if-ne p1, v6, :cond_2

    .line 51
    .line 52
    move-object p1, v6

    .line 53
    :cond_2
    :goto_0
    return-object p1

    .line 54
    :pswitch_0
    iget-boolean v0, p0, Lid0;->X:Z

    .line 55
    .line 56
    if-eqz v0, :cond_4

    .line 57
    .line 58
    if-ne v0, v7, :cond_3

    .line 59
    .line 60
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_3
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    move-object p1, v4

    .line 68
    goto :goto_1

    .line 69
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v3}, Lnd0;->m()Le33;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    invoke-virtual {p1, v2, v1}, Le33;->j(Ljava/util/Map;La50;)Lad0;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    iput-boolean v7, p0, Lid0;->X:Z

    .line 81
    .line 82
    check-cast p1, Lp30;

    .line 83
    .line 84
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    if-ne p1, v6, :cond_5

    .line 89
    .line 90
    move-object p1, v6

    .line 91
    :cond_5
    :goto_1
    return-object p1

    .line 92
    nop

    .line 93
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
