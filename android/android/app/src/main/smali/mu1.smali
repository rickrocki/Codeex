.class public final Lmu1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lju1;

.field public X:Lht2;

.field public Y:B

.field public synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Leo2;

.field public final synthetic b0:Lkotlin/jvm/functions/Function2;


# direct methods
.method public constructor <init>(Leo2;Lkotlin/jvm/functions/Function2;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lmu1;->a0:Leo2;

    .line 2
    .line 3
    iput-object p2, p0, Lmu1;->b0:Lkotlin/jvm/functions/Function2;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance v0, Lmu1;

    .line 2
    .line 3
    iget-object v1, p0, Lmu1;->a0:Leo2;

    .line 4
    .line 5
    iget-object p0, p0, Lmu1;->b0:Lkotlin/jvm/functions/Function2;

    .line 6
    .line 7
    invoke-direct {v0, v1, p0, p2}, Lmu1;-><init>(Leo2;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 8
    .line 9
    .line 10
    iput-object p1, v0, Lmu1;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lmu1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lmu1;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lmu1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-object v0, p0, Lmu1;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lp70;

    .line 4
    .line 5
    iget-byte v1, p0, Lmu1;->Y:B

    .line 6
    .line 7
    sget-object v2, Ln13;->a:Ln13;

    .line 8
    .line 9
    const/4 v3, 0x2

    .line 10
    const/4 v4, 0x1

    .line 11
    const/4 v5, 0x0

    .line 12
    sget-object v6, Lq70;->W:Lq70;

    .line 13
    .line 14
    if-eqz v1, :cond_3

    .line 15
    .line 16
    if-eq v1, v4, :cond_1

    .line 17
    .line 18
    if-ne v1, v3, :cond_0

    .line 19
    .line 20
    iget-object p0, p0, Lmu1;->W:Lju1;

    .line 21
    .line 22
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :catchall_0
    move-exception p1

    .line 27
    goto :goto_1

    .line 28
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 29
    .line 30
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-object v5

    .line 34
    :cond_1
    iget-object v0, p0, Lmu1;->X:Lht2;

    .line 35
    .line 36
    check-cast v0, Lkotlin/jvm/functions/Function2;

    .line 37
    .line 38
    iget-object v1, p0, Lmu1;->W:Lju1;

    .line 39
    .line 40
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    :try_start_1
    iput-object v5, p0, Lmu1;->Z:Ljava/lang/Object;

    .line 44
    .line 45
    iput-object v1, p0, Lmu1;->W:Lju1;

    .line 46
    .line 47
    iput-object v5, p0, Lmu1;->X:Lht2;

    .line 48
    .line 49
    iput-byte v3, p0, Lmu1;->Y:B

    .line 50
    .line 51
    invoke-static {v0, p0}, Lyy3;->c(Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 55
    if-ne p0, v6, :cond_2

    .line 56
    .line 57
    return-object v6

    .line 58
    :cond_2
    move-object p0, v1

    .line 59
    :goto_0
    invoke-virtual {p0, v5}, Lju1;->b(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    return-object v2

    .line 63
    :catchall_1
    move-exception p1

    .line 64
    move-object p0, v1

    .line 65
    :goto_1
    invoke-virtual {p0, v5}, Lju1;->b(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    throw p1

    .line 69
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    invoke-interface {v0}, Lp70;->f()Lg70;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    invoke-static {p1}, Lyh3;->a(Lg70;)V

    .line 77
    .line 78
    .line 79
    iget-object p1, p0, Lmu1;->a0:Leo2;

    .line 80
    .line 81
    iget-object p1, p1, Leo2;->X:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p1, Lju1;

    .line 84
    .line 85
    iput-object v5, p0, Lmu1;->Z:Ljava/lang/Object;

    .line 86
    .line 87
    iput-object p1, p0, Lmu1;->W:Lju1;

    .line 88
    .line 89
    iget-object v0, p0, Lmu1;->b0:Lkotlin/jvm/functions/Function2;

    .line 90
    .line 91
    check-cast v0, Lht2;

    .line 92
    .line 93
    iput-object v0, p0, Lmu1;->X:Lht2;

    .line 94
    .line 95
    iput-byte v4, p0, Lmu1;->Y:B

    .line 96
    .line 97
    sget-object v0, Llu1;->W:Llu1;

    .line 98
    .line 99
    invoke-static {v0, p1, p0}, Lvh3;->d(Lkotlin/jvm/functions/Function2;Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    if-eq p1, v6, :cond_4

    .line 104
    .line 105
    invoke-static {p0}, Lvh3;->b(Lq60;)Lq60;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    invoke-interface {p0, v2}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    :cond_4
    return-object v6
.end method
