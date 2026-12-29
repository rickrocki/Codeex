.class public final synthetic Lhl;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function3;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V
    .locals 0

    .line 1
    iput-byte p7, p0, Lhl;->W:B

    .line 2
    .line 3
    invoke-direct/range {p0 .. p6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lhl;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lxu;

    .line 9
    .line 10
    check-cast p2, Lad0;

    .line 11
    .line 12
    check-cast p3, Lq60;

    .line 13
    .line 14
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Ltp;

    .line 17
    .line 18
    instance-of v0, p1, Lvd2;

    .line 19
    .line 20
    sget-object v2, Lq70;->W:Lq70;

    .line 21
    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    check-cast p1, Lvd2;

    .line 25
    .line 26
    invoke-virtual {p0, p1, p2, p3}, Ltp;->h(Lvd2;Lad0;Lq60;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    if-ne p0, v2, :cond_3

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    instance-of p2, p1, Lmd2;

    .line 34
    .line 35
    if-eqz p2, :cond_1

    .line 36
    .line 37
    check-cast p1, Lmd2;

    .line 38
    .line 39
    invoke-virtual {p0, p1, p3}, Ltp;->e(Lmd2;Lq60;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    if-ne p0, v2, :cond_3

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    instance-of p2, p1, Lod2;

    .line 47
    .line 48
    if-eqz p2, :cond_2

    .line 49
    .line 50
    check-cast p1, Lod2;

    .line 51
    .line 52
    invoke-virtual {p0, p1, p3}, Ltp;->g(Lod2;Lq60;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    if-ne p0, v2, :cond_3

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_2
    instance-of p2, p1, Lnd2;

    .line 60
    .line 61
    if-eqz p2, :cond_5

    .line 62
    .line 63
    check-cast p1, Lnd2;

    .line 64
    .line 65
    invoke-virtual {p0, p1, p3}, Ltp;->f(Lnd2;Lq60;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    if-eq p0, v2, :cond_4

    .line 70
    .line 71
    :cond_3
    move-object p0, v1

    .line 72
    :cond_4
    :goto_0
    if-ne p0, v2, :cond_6

    .line 73
    .line 74
    move-object v1, p0

    .line 75
    goto :goto_1

    .line 76
    :cond_5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    invoke-static {}, Lw41;->a()V

    .line 80
    .line 81
    .line 82
    const/4 v1, 0x0

    .line 83
    :cond_6
    :goto_1
    return-object v1

    .line 84
    :pswitch_0
    check-cast p1, Ljava/lang/Throwable;

    .line 85
    .line 86
    check-cast p3, Lg70;

    .line 87
    .line 88
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast p0, Lkl;

    .line 91
    .line 92
    iget-object p0, p0, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 93
    .line 94
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    invoke-static {p0, p2, p3}, Lwu3;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lg70;)V

    .line 98
    .line 99
    .line 100
    return-object v1

    .line 101
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
