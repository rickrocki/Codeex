.class public abstract Lc00;
.super Lb00;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final Z:Lit0;


# direct methods
.method public constructor <init>(ILyk;Lg70;Lit0;)V
    .locals 0

    .line 1
    invoke-direct {p0, p3, p1, p2}, Lb00;-><init>(Lg70;ILyk;)V

    .line 2
    .line 3
    .line 4
    iput-object p4, p0, Lc00;->Z:Lit0;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Lj62;Lq60;)Ljava/lang/Object;
    .locals 1

    .line 1
    new-instance v0, Ltj2;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Ltj2;-><init>(Lj62;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, v0, p2}, Lc00;->d(Ljt0;Lq60;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    sget-object p1, Lq70;->W:Lq70;

    .line 11
    .line 12
    if-ne p0, p1, :cond_0

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 16
    .line 17
    return-object p0
.end method

.method public d(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lc00;->Z:Lit0;

    .line 2
    .line 3
    invoke-interface {p0, p1, p2}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    sget-object p1, Lq70;->W:Lq70;

    .line 8
    .line 9
    if-ne p0, p1, :cond_0

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget v0, p0, Lb00;->X:I

    .line 2
    .line 3
    const/4 v1, -0x3

    .line 4
    sget-object v2, Lq70;->W:Lq70;

    .line 5
    .line 6
    if-ne v0, v1, :cond_3

    .line 7
    .line 8
    invoke-interface {p2}, Lq60;->getContext()Lg70;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 13
    .line 14
    new-instance v3, Ld30;

    .line 15
    .line 16
    const/4 v4, 0x2

    .line 17
    invoke-direct {v3, v4}, Ld30;-><init>(B)V

    .line 18
    .line 19
    .line 20
    iget-object v4, p0, Lb00;->W:Lg70;

    .line 21
    .line 22
    invoke-interface {v4, v1, v3}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Ljava/lang/Boolean;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_0

    .line 33
    .line 34
    invoke-interface {v0, v4}, Lg70;->E(Lg70;)Lg70;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const/4 v1, 0x0

    .line 40
    invoke-static {v0, v4, v1}, Lvy3;->a(Lg70;Lg70;Z)Lg70;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    :goto_0
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    if-eqz v3, :cond_1

    .line 49
    .line 50
    invoke-virtual {p0, p1, p2}, Lc00;->d(Ljt0;Lq60;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    if-ne p0, v2, :cond_4

    .line 55
    .line 56
    return-object p0

    .line 57
    :cond_1
    sget-object v3, Lhw1;->Z:Lhw1;

    .line 58
    .line 59
    invoke-interface {v1, v3}, Lg70;->J(Lf70;)Le70;

    .line 60
    .line 61
    .line 62
    move-result-object v4

    .line 63
    invoke-interface {v0, v3}, Lg70;->J(Lf70;)Le70;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    invoke-static {v4, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    if-eqz v0, :cond_3

    .line 72
    .line 73
    invoke-interface {p2}, Lq60;->getContext()Lg70;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    instance-of v3, p1, Ltj2;

    .line 78
    .line 79
    if-nez v3, :cond_2

    .line 80
    .line 81
    instance-of v3, p1, Lpw1;

    .line 82
    .line 83
    if-nez v3, :cond_2

    .line 84
    .line 85
    new-instance v3, Ltt0;

    .line 86
    .line 87
    invoke-direct {v3, p1, v0}, Ltt0;-><init>(Ljt0;Lg70;)V

    .line 88
    .line 89
    .line 90
    move-object p1, v3

    .line 91
    :cond_2
    new-instance v0, Lmn;

    .line 92
    .line 93
    const/4 v3, 0x0

    .line 94
    const/4 v4, 0x6

    .line 95
    invoke-direct {v0, p0, v3, v4}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 96
    .line 97
    .line 98
    invoke-static {v1}, Lcj3;->e(Lg70;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-static {v1, p1, p0, v0, p2}, Lay3;->b(Lg70;Ljava/lang/Object;Ljava/lang/Object;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    if-ne p0, v2, :cond_4

    .line 107
    .line 108
    return-object p0

    .line 109
    :cond_3
    invoke-super {p0, p1, p2}, Lb00;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    if-ne p0, v2, :cond_4

    .line 114
    .line 115
    return-object p0

    .line 116
    :cond_4
    sget-object p0, Ln13;->a:Ln13;

    .line 117
    .line 118
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lc00;->Z:Lit0;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    const-string v1, " -> "

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    invoke-super {p0}, Lb00;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0
.end method
