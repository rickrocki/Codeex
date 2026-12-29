.class public final Ljo2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function3;


# instance fields
.field public W:B

.field public synthetic X:Ljt0;

.field public synthetic Y:I

.field public final synthetic Z:Lko2;


# direct methods
.method public constructor <init>(Lko2;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ljo2;->Z:Lko2;

    .line 2
    .line 3
    const/4 p1, 0x3

    .line 4
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    check-cast p1, Ljt0;

    .line 2
    .line 3
    check-cast p2, Ljava/lang/Number;

    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    check-cast p3, Lq60;

    .line 10
    .line 11
    new-instance v0, Ljo2;

    .line 12
    .line 13
    iget-object p0, p0, Ljo2;->Z:Lko2;

    .line 14
    .line 15
    invoke-direct {v0, p0, p3}, Ljo2;-><init>(Lko2;Lq60;)V

    .line 16
    .line 17
    .line 18
    iput-object p1, v0, Ljo2;->X:Ljt0;

    .line 19
    .line 20
    iput p2, v0, Ljo2;->Y:I

    .line 21
    .line 22
    sget-object p0, Ln13;->a:Ln13;

    .line 23
    .line 24
    invoke-virtual {v0, p0}, Ljo2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Ljo2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x5

    .line 5
    const/4 v3, 0x4

    .line 6
    const/4 v4, 0x3

    .line 7
    const/4 v5, 0x2

    .line 8
    const/4 v6, 0x1

    .line 9
    sget-object v7, Lq70;->W:Lq70;

    .line 10
    .line 11
    if-eqz v0, :cond_4

    .line 12
    .line 13
    if-eq v0, v6, :cond_3

    .line 14
    .line 15
    if-eq v0, v5, :cond_2

    .line 16
    .line 17
    if-eq v0, v4, :cond_1

    .line 18
    .line 19
    if-eq v0, v3, :cond_0

    .line 20
    .line 21
    if-eq v0, v2, :cond_3

    .line 22
    .line 23
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 24
    .line 25
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-object v1

    .line 29
    :cond_0
    iget-object v0, p0, Ljo2;->X:Ljt0;

    .line 30
    .line 31
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    goto :goto_2

    .line 35
    :cond_1
    iget-object v0, p0, Ljo2;->X:Ljt0;

    .line 36
    .line 37
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_2
    iget-object v0, p0, Ljo2;->X:Ljt0;

    .line 42
    .line 43
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    goto :goto_4

    .line 51
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Ljo2;->X:Ljt0;

    .line 55
    .line 56
    iget p1, p0, Ljo2;->Y:I

    .line 57
    .line 58
    if-lez p1, :cond_5

    .line 59
    .line 60
    iput-byte v6, p0, Ljo2;->W:B

    .line 61
    .line 62
    sget-object p1, Ltl2;->W:Ltl2;

    .line 63
    .line 64
    invoke-interface {v0, p1, p0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    if-ne p0, v7, :cond_7

    .line 69
    .line 70
    goto :goto_3

    .line 71
    :cond_5
    iput-object v0, p0, Ljo2;->X:Ljt0;

    .line 72
    .line 73
    iput-byte v5, p0, Ljo2;->W:B

    .line 74
    .line 75
    const-wide/16 v5, 0x0

    .line 76
    .line 77
    invoke-static {v5, v6, p0}, Lhz3;->a(JLht2;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    if-eq p1, v7, :cond_6

    .line 82
    .line 83
    :goto_0
    iput-object v0, p0, Ljo2;->X:Ljt0;

    .line 84
    .line 85
    iput-byte v4, p0, Ljo2;->W:B

    .line 86
    .line 87
    sget-object p1, Ltl2;->X:Ltl2;

    .line 88
    .line 89
    invoke-interface {v0, p1, p0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    if-eq p1, v7, :cond_6

    .line 94
    .line 95
    :goto_1
    iput-object v0, p0, Ljo2;->X:Ljt0;

    .line 96
    .line 97
    iput-byte v3, p0, Ljo2;->W:B

    .line 98
    .line 99
    const-wide v3, 0x7fffffffffffffffL

    .line 100
    .line 101
    .line 102
    .line 103
    .line 104
    invoke-static {v3, v4, p0}, Lhz3;->a(JLht2;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    if-eq p1, v7, :cond_6

    .line 109
    .line 110
    :goto_2
    iput-object v1, p0, Ljo2;->X:Ljt0;

    .line 111
    .line 112
    iput-byte v2, p0, Ljo2;->W:B

    .line 113
    .line 114
    sget-object p1, Ltl2;->Y:Ltl2;

    .line 115
    .line 116
    invoke-interface {v0, p1, p0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    if-ne p0, v7, :cond_7

    .line 121
    .line 122
    :cond_6
    :goto_3
    return-object v7

    .line 123
    :cond_7
    :goto_4
    sget-object p0, Ln13;->a:Ln13;

    .line 124
    .line 125
    return-object p0
.end method
