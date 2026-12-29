.class public final Lcu;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Ldu;


# direct methods
.method public synthetic constructor <init>(Ldu;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lcu;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lcu;->Y:Ldu;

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
    iget-byte p1, p0, Lcu;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lcu;->Y:Ldu;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lcu;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    invoke-direct {p1, p0, p2, v0}, Lcu;-><init>(Ldu;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :pswitch_0
    new-instance p1, Lcu;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-direct {p1, p0, p2, v0}, Lcu;-><init>(Ldu;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lcu;->W:B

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
    invoke-virtual {p0, p1, p2}, Lcu;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lcu;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lcu;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lcu;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lcu;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lcu;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-byte v0, p0, Lcu;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lcu;->Y:Ldu;

    .line 4
    .line 5
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 6
    .line 7
    sget-object v3, Lq70;->W:Lq70;

    .line 8
    .line 9
    const/4 v4, 0x1

    .line 10
    const/4 v5, 0x0

    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    iget-boolean v0, p0, Lcu;->X:Z

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    if-ne v0, v4, :cond_0

    .line 19
    .line 20
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    move-object p1, v5

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    sget-wide v6, Ldu;->h:J

    .line 33
    .line 34
    new-instance p1, Lcu;

    .line 35
    .line 36
    const/4 v0, 0x0

    .line 37
    invoke-direct {p1, v1, v5, v0}, Lcu;-><init>(Ldu;Lq60;B)V

    .line 38
    .line 39
    .line 40
    iput-boolean v4, p0, Lcu;->X:Z

    .line 41
    .line 42
    invoke-static {v6, v7}, Lhz3;->e(J)J

    .line 43
    .line 44
    .line 45
    move-result-wide v0

    .line 46
    invoke-static {v0, v1, p1, p0}, Lvy3;->d(JLkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    if-ne p1, v3, :cond_2

    .line 51
    .line 52
    move-object p1, v3

    .line 53
    :cond_2
    :goto_0
    return-object p1

    .line 54
    :pswitch_0
    iget-boolean v0, p0, Lcu;->X:Z

    .line 55
    .line 56
    sget-object v6, Ln13;->a:Ln13;

    .line 57
    .line 58
    if-eqz v0, :cond_5

    .line 59
    .line 60
    if-ne v0, v4, :cond_4

    .line 61
    .line 62
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    :cond_3
    move-object v3, v6

    .line 66
    goto :goto_1

    .line 67
    :cond_4
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    move-object v3, v5

    .line 71
    goto :goto_1

    .line 72
    :cond_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    const-string p1, "CXCP"

    .line 76
    .line 77
    const-string v0, "Cancelling CameraPipe root Job..."

    .line 78
    .line 79
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 80
    .line 81
    .line 82
    iget-object p1, v1, Ldu;->a:Lzg1;

    .line 83
    .line 84
    iput-boolean v4, p0, Lcu;->X:Z

    .line 85
    .line 86
    invoke-interface {p1, v5}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 87
    .line 88
    .line 89
    invoke-interface {p1, p0}, Lzg1;->p(Lq60;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    if-eq p0, v3, :cond_6

    .line 94
    .line 95
    move-object p0, v6

    .line 96
    :cond_6
    if-ne p0, v3, :cond_3

    .line 97
    .line 98
    :goto_1
    return-object v3

    .line 99
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
