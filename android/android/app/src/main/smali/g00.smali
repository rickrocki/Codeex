.class public final Lg00;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:Lpc2;

.field public final synthetic X:Lp70;

.field public final synthetic Y:Lh00;

.field public final synthetic Z:Ljt0;


# direct methods
.method public constructor <init>(Lpc2;Lp70;Lh00;Ljt0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lg00;->W:Lpc2;

    .line 5
    .line 6
    iput-object p2, p0, Lg00;->X:Lp70;

    .line 7
    .line 8
    iput-object p3, p0, Lg00;->Y:Lh00;

    .line 9
    .line 10
    iput-object p4, p0, Lg00;->Z:Ljt0;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p2, Lf00;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lf00;

    .line 7
    .line 8
    iget v1, v0, Lf00;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lf00;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lf00;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lf00;-><init>(Lg00;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lf00;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lf00;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    iget-object p1, v0, Lf00;->X:Ljava/lang/Object;

    .line 36
    .line 37
    iget-object p0, v0, Lf00;->W:Lg00;

    .line 38
    .line 39
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v2

    .line 49
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    iget-object p2, p0, Lg00;->W:Lpc2;

    .line 53
    .line 54
    iget-object p2, p2, Lpc2;->W:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast p2, Lzg1;

    .line 57
    .line 58
    if-eqz p2, :cond_3

    .line 59
    .line 60
    new-instance v1, Ls00;

    .line 61
    .line 62
    const-string v4, "Child of the scoped flow was cancelled"

    .line 63
    .line 64
    invoke-direct {v1, v4}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    invoke-interface {p2, v1}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 68
    .line 69
    .line 70
    iput-object p0, v0, Lf00;->W:Lg00;

    .line 71
    .line 72
    iput-object p1, v0, Lf00;->X:Ljava/lang/Object;

    .line 73
    .line 74
    iput v3, v0, Lf00;->a0:I

    .line 75
    .line 76
    invoke-interface {p2, v0}, Lzg1;->p(Lq60;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    sget-object v0, Lq70;->W:Lq70;

    .line 81
    .line 82
    if-ne p2, v0, :cond_3

    .line 83
    .line 84
    return-object v0

    .line 85
    :cond_3
    :goto_1
    iget-object p2, p0, Lg00;->W:Lpc2;

    .line 86
    .line 87
    iget-object v0, p0, Lg00;->X:Lp70;

    .line 88
    .line 89
    new-instance v1, Le00;

    .line 90
    .line 91
    iget-object v4, p0, Lg00;->Y:Lh00;

    .line 92
    .line 93
    iget-object p0, p0, Lg00;->Z:Ljt0;

    .line 94
    .line 95
    invoke-direct {v1, v4, p0, p1, v2}, Le00;-><init>(Lh00;Ljt0;Ljava/lang/Object;Lq60;)V

    .line 96
    .line 97
    .line 98
    sget-object p0, Ls70;->Z:Ls70;

    .line 99
    .line 100
    invoke-static {v0, v2, p0, v1, v3}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    iput-object p0, p2, Lpc2;->W:Ljava/lang/Object;

    .line 105
    .line 106
    sget-object p0, Ln13;->a:Ln13;

    .line 107
    .line 108
    return-object p0
.end method
