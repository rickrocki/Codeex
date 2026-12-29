.class public final Ldp2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lzs0;

.field public final X:Ly33;

.field public final Y:Lju1;

.field public Z:Lv23;

.field public final a0:Ljava/util/LinkedList;


# direct methods
.method public constructor <init>(Lzs0;Ly33;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Ldp2;->W:Lzs0;

    .line 11
    .line 12
    iput-object p2, p0, Ldp2;->X:Ly33;

    .line 13
    .line 14
    new-instance p1, Lju1;

    .line 15
    .line 16
    invoke-direct {p1}, Lju1;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Ldp2;->Y:Lju1;

    .line 20
    .line 21
    new-instance p1, Ljava/util/LinkedList;

    .line 22
    .line 23
    invoke-direct {p1}, Ljava/util/LinkedList;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Ldp2;->a0:Ljava/util/LinkedList;

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final a(Lzo2;Lv23;Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p3, Lcp2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lcp2;

    .line 7
    .line 8
    iget v1, v0, Lcp2;->a0:I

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
    iput v1, v0, Lcp2;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lcp2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lcp2;-><init>(Ldp2;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lcp2;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lcp2;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    const-string v4, "CXCP"

    .line 32
    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v3, :cond_1

    .line 36
    .line 37
    iget-object p2, v0, Lcp2;->X:Lv23;

    .line 38
    .line 39
    iget-object p1, v0, Lcp2;->W:Lzo2;

    .line 40
    .line 41
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-object v2

    .line 51
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result p3

    .line 58
    if-eqz p3, :cond_3

    .line 59
    .line 60
    new-instance p3, Ljava/lang/StringBuilder;

    .line 61
    .line 62
    const-string v1, "StillCaptureRequestControl: submitting "

    .line 63
    .line 64
    invoke-direct {p3, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v1, " at "

    .line 71
    .line 72
    invoke-virtual {p3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p3

    .line 82
    invoke-static {v4, p3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 83
    .line 84
    .line 85
    :cond_3
    iput-object p1, v0, Lcp2;->W:Lzo2;

    .line 86
    .line 87
    iput-object p2, v0, Lcp2;->X:Lv23;

    .line 88
    .line 89
    iput v3, v0, Lcp2;->a0:I

    .line 90
    .line 91
    iget-object p3, p0, Ldp2;->W:Lzs0;

    .line 92
    .line 93
    invoke-virtual {p3, v0}, Lzs0;->c(Ls60;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p3

    .line 97
    sget-object v0, Lq70;->W:Lq70;

    .line 98
    .line 99
    if-ne p3, v0, :cond_4

    .line 100
    .line 101
    return-object v0

    .line 102
    :cond_4
    :goto_1
    check-cast p3, Ljava/lang/Number;

    .line 103
    .line 104
    invoke-virtual {p3}, Ljava/lang/Number;->intValue()I

    .line 105
    .line 106
    .line 107
    move-result p3

    .line 108
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    if-eqz v0, :cond_5

    .line 113
    .line 114
    const-string v0, "StillCaptureRequestControl: Issuing single capture"

    .line 115
    .line 116
    invoke-static {v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 117
    .line 118
    .line 119
    :cond_5
    iget-object v0, p1, Lzo2;->a:Ljava/util/ArrayList;

    .line 120
    .line 121
    iget v1, p1, Lzo2;->b:I

    .line 122
    .line 123
    iget v3, p1, Lzo2;->c:I

    .line 124
    .line 125
    invoke-interface {p2, v0, v1, v3, p3}, Lv23;->e(Ljava/util/ArrayList;III)Ljava/util/List;

    .line 126
    .line 127
    .line 128
    move-result-object p2

    .line 129
    iget-object p0, p0, Ldp2;->X:Ly33;

    .line 130
    .line 131
    iget-object p0, p0, Ly33;->e:Ln60;

    .line 132
    .line 133
    new-instance p3, Lmn;

    .line 134
    .line 135
    const/16 v0, 0x10

    .line 136
    .line 137
    invoke-direct {p3, p2, p1, v2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 138
    .line 139
    .line 140
    const/4 p1, 0x3

    .line 141
    invoke-static {p0, v2, p3, p1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    return-object p0
.end method

.method public final b(Lv23;)V
    .locals 2

    .line 1
    iput-object p1, p0, Ldp2;->Z:Lv23;

    .line 2
    .line 3
    iget-object p1, p0, Ldp2;->X:Ly33;

    .line 4
    .line 5
    iget-object p1, p1, Ly33;->e:Ln60;

    .line 6
    .line 7
    new-instance v0, Lbp2;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, p0, v1}, Lbp2;-><init>(Ldp2;Lq60;)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x3

    .line 14
    invoke-static {p1, v1, v1, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final reset()V
    .locals 3

    .line 1
    iget-object v0, p0, Ldp2;->X:Ly33;

    .line 2
    .line 3
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 4
    .line 5
    new-instance v1, Lon;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    invoke-direct {v1, p0, v2}, Lon;-><init>(Ldp2;Lq60;)V

    .line 9
    .line 10
    .line 11
    const/4 p0, 0x3

    .line 12
    invoke-static {v0, v2, v2, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 13
    .line 14
    .line 15
    return-void
.end method
