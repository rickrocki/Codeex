.class public final Ljp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lwf2;

.field public final b:Lip2;


# direct methods
.method public constructor <init>(Lwf2;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ljp2;->a:Lwf2;

    .line 5
    .line 6
    new-instance p1, Lip2;

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    invoke-direct {p1, v0}, Lip2;-><init>(B)V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Ljp2;->b:Lip2;

    .line 13
    .line 14
    return-void
.end method

.method public static b(Ljp2;Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 8

    .line 1
    instance-of v0, p2, Lgp2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lgp2;

    .line 7
    .line 8
    iget v1, v0, Lgp2;->a0:I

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
    iput v1, v0, Lgp2;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lgp2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lgp2;-><init>(Ljp2;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lgp2;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lgp2;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x0

    .line 31
    const/4 v4, 0x2

    .line 32
    const/4 v5, 0x1

    .line 33
    sget-object v6, Lq70;->W:Lq70;

    .line 34
    .line 35
    if-eqz v1, :cond_3

    .line 36
    .line 37
    if-eq v1, v5, :cond_2

    .line 38
    .line 39
    if-ne v1, v4, :cond_1

    .line 40
    .line 41
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    return-object p2

    .line 45
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-object v3

    .line 51
    :cond_2
    iget-object p1, v0, Lgp2;->X:Ljava/util/ArrayList;

    .line 52
    .line 53
    iget-object p0, v0, Lgp2;->W:Ljp2;

    .line 54
    .line 55
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    iput-object p0, v0, Lgp2;->W:Ljp2;

    .line 63
    .line 64
    iput-object p1, v0, Lgp2;->X:Ljava/util/ArrayList;

    .line 65
    .line 66
    iput v5, v0, Lgp2;->a0:I

    .line 67
    .line 68
    iget-object p2, p0, Ljp2;->a:Lwf2;

    .line 69
    .line 70
    new-instance v1, Lpj;

    .line 71
    .line 72
    const/16 v7, 0x10

    .line 73
    .line 74
    invoke-direct {v1, p0, p1, v7}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 75
    .line 76
    .line 77
    invoke-static {v0, p2, v1, v2, v5}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object p2

    .line 81
    if-eq p2, v6, :cond_4

    .line 82
    .line 83
    sget-object p2, Ln13;->a:Ln13;

    .line 84
    .line 85
    :cond_4
    if-eq p2, v6, :cond_6

    .line 86
    .line 87
    :goto_1
    new-instance p2, Ljava/util/ArrayList;

    .line 88
    .line 89
    const/16 v1, 0xa

    .line 90
    .line 91
    invoke-static {p1, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    invoke-direct {p2, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    :goto_2
    if-ge v2, v1, :cond_5

    .line 103
    .line 104
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v5

    .line 108
    add-int/lit8 v2, v2, 0x1

    .line 109
    .line 110
    check-cast v5, Lmp2;

    .line 111
    .line 112
    iget-object v5, v5, Lmp2;->a:Ljava/lang/String;

    .line 113
    .line 114
    invoke-virtual {p2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 115
    .line 116
    .line 117
    goto :goto_2

    .line 118
    :cond_5
    iput-object v3, v0, Lgp2;->W:Ljp2;

    .line 119
    .line 120
    iput-object v3, v0, Lgp2;->X:Ljava/util/ArrayList;

    .line 121
    .line 122
    iput v4, v0, Lgp2;->a0:I

    .line 123
    .line 124
    invoke-virtual {p0, p2, v0}, Ljp2;->a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    if-ne p0, v6, :cond_7

    .line 129
    .line 130
    :cond_6
    return-object v6

    .line 131
    :cond_7
    return-object p0
.end method


# virtual methods
.method public final a(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "SELECT * FROM entries WHERE `key` IN ("

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-static {v1, v0}, Lyx3;->a(ILjava/lang/StringBuilder;)V

    .line 16
    .line 17
    .line 18
    const-string v1, ")"

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    new-instance v1, Lhp2;

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    invoke-direct {v1, v0, p1, v2}, Lhp2;-><init>(Ljava/lang/String;Ljava/util/ArrayList;B)V

    .line 31
    .line 32
    .line 33
    iget-object p0, p0, Ljp2;->a:Lwf2;

    .line 34
    .line 35
    const/4 p1, 0x1

    .line 36
    invoke-static {p2, p0, v1, p1, v2}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method
