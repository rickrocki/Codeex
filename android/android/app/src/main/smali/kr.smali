.class public final Lkr;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lcn;

.field public X:B

.field public final synthetic Y:Lcn;

.field public final synthetic Z:Ls23;

.field public final synthetic a0:I

.field public final synthetic b0:Lmr;

.field public c0:Ls23;

.field public d0:I


# direct methods
.method public constructor <init>(Lcn;Lq60;Ls23;ILmr;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkr;->Y:Lcn;

    .line 2
    .line 3
    iput-object p3, p0, Lkr;->Z:Ls23;

    .line 4
    .line 5
    iput p4, p0, Lkr;->a0:I

    .line 6
    .line 7
    iput-object p5, p0, Lkr;->b0:Lmr;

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
    .locals 6

    .line 1
    new-instance v0, Lkr;

    .line 2
    .line 3
    iget v4, p0, Lkr;->a0:I

    .line 4
    .line 5
    iget-object v5, p0, Lkr;->b0:Lmr;

    .line 6
    .line 7
    iget-object v1, p0, Lkr;->Y:Lcn;

    .line 8
    .line 9
    iget-object v3, p0, Lkr;->Z:Ls23;

    .line 10
    .line 11
    move-object v2, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lkr;-><init>(Lcn;Lq60;Ls23;ILmr;)V

    .line 13
    .line 14
    .line 15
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
    invoke-virtual {p0, p1, p2}, Lkr;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lkr;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lkr;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-byte v0, p0, Lkr;->X:B

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x1

    .line 5
    const/4 v3, 0x0

    .line 6
    sget-object v4, Lq70;->W:Lq70;

    .line 7
    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    if-eq v0, v2, :cond_1

    .line 11
    .line 12
    if-ne v0, v1, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lkr;->W:Lcn;

    .line 15
    .line 16
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    goto :goto_1

    .line 20
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 21
    .line 22
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-object v3

    .line 26
    :cond_1
    iget v0, p0, Lkr;->d0:I

    .line 27
    .line 28
    iget-object v2, p0, Lkr;->c0:Ls23;

    .line 29
    .line 30
    iget-object v5, p0, Lkr;->W:Lcn;

    .line 31
    .line 32
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    move v6, v0

    .line 36
    move-object v0, v5

    .line 37
    goto :goto_0

    .line 38
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    iget-object p1, p0, Lkr;->b0:Lmr;

    .line 42
    .line 43
    iget-object p1, p1, Lmr;->d:Lzs0;

    .line 44
    .line 45
    iget-object v0, p0, Lkr;->Y:Lcn;

    .line 46
    .line 47
    iput-object v0, p0, Lkr;->W:Lcn;

    .line 48
    .line 49
    iget-object v5, p0, Lkr;->Z:Ls23;

    .line 50
    .line 51
    iput-object v5, p0, Lkr;->c0:Ls23;

    .line 52
    .line 53
    iget v6, p0, Lkr;->a0:I

    .line 54
    .line 55
    iput v6, p0, Lkr;->d0:I

    .line 56
    .line 57
    iput-byte v2, p0, Lkr;->X:B

    .line 58
    .line 59
    invoke-virtual {p1, p0}, Lzs0;->c(Ls60;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    if-eq p1, v4, :cond_3

    .line 64
    .line 65
    move-object v2, v5

    .line 66
    :goto_0
    check-cast p1, Ljava/lang/Number;

    .line 67
    .line 68
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    iput-object v0, p0, Lkr;->W:Lcn;

    .line 73
    .line 74
    iput-object v3, p0, Lkr;->c0:Ls23;

    .line 75
    .line 76
    iput-byte v1, p0, Lkr;->X:B

    .line 77
    .line 78
    iget-object p0, v2, Ls23;->k:Lxt2;

    .line 79
    .line 80
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    check-cast p0, Lqx;

    .line 85
    .line 86
    invoke-interface {p0, v6, p1}, Lqx;->c(II)Ley;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    if-ne p1, v4, :cond_4

    .line 91
    .line 92
    :cond_3
    return-object v4

    .line 93
    :cond_4
    move-object p0, v0

    .line 94
    :goto_1
    invoke-virtual {p0, p1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    sget-object p0, Ln13;->a:Ln13;

    .line 98
    .line 99
    return-object p0
.end method
