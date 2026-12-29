.class public final Lwz2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:[Lkx1;

.field public X:Lxz2;

.field public Y:Lr12;

.field public Z:I

.field public a0:I

.field public b0:I

.field public c0:B

.field public final synthetic d0:[Lkx1;

.field public final synthetic e0:Lxz2;

.field public final synthetic f0:Lr12;


# direct methods
.method public constructor <init>([Lkx1;Lxz2;Lr12;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lwz2;->d0:[Lkx1;

    .line 2
    .line 3
    iput-object p2, p0, Lwz2;->e0:Lxz2;

    .line 4
    .line 5
    iput-object p3, p0, Lwz2;->f0:Lr12;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lwz2;

    .line 2
    .line 3
    iget-object v0, p0, Lwz2;->e0:Lxz2;

    .line 4
    .line 5
    iget-object v1, p0, Lwz2;->f0:Lr12;

    .line 6
    .line 7
    iget-object p0, p0, Lwz2;->d0:[Lkx1;

    .line 8
    .line 9
    invoke-direct {p1, p0, v0, v1, p2}, Lwz2;-><init>([Lkx1;Lxz2;Lr12;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lo12;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lwz2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lwz2;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lwz2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Lwz2;->c0:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x1

    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    if-eq v0, v3, :cond_0

    .line 9
    .line 10
    if-eq v0, v2, :cond_0

    .line 11
    .line 12
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    return-object v1

    .line 18
    :cond_0
    iget v0, p0, Lwz2;->b0:I

    .line 19
    .line 20
    iget v4, p0, Lwz2;->a0:I

    .line 21
    .line 22
    iget v5, p0, Lwz2;->Z:I

    .line 23
    .line 24
    iget-object v6, p0, Lwz2;->Y:Lr12;

    .line 25
    .line 26
    iget-object v7, p0, Lwz2;->X:Lxz2;

    .line 27
    .line 28
    iget-object v8, p0, Lwz2;->W:[Lkx1;

    .line 29
    .line 30
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    goto :goto_2

    .line 34
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    iget-object p1, p0, Lwz2;->d0:[Lkx1;

    .line 38
    .line 39
    array-length v0, p1

    .line 40
    const/4 v4, 0x0

    .line 41
    iget-object v5, p0, Lwz2;->e0:Lxz2;

    .line 42
    .line 43
    iget-object v6, p0, Lwz2;->f0:Lr12;

    .line 44
    .line 45
    move-object v8, p1

    .line 46
    move p1, v4

    .line 47
    move-object v7, v5

    .line 48
    :goto_0
    if-ge v4, v0, :cond_6

    .line 49
    .line 50
    aget-object v5, v8, v4

    .line 51
    .line 52
    add-int/lit8 v9, p1, 0x1

    .line 53
    .line 54
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 55
    .line 56
    .line 57
    move-result v5

    .line 58
    if-eqz v5, :cond_5

    .line 59
    .line 60
    sget-object v10, Lq70;->W:Lq70;

    .line 61
    .line 62
    if-eq v5, v3, :cond_3

    .line 63
    .line 64
    if-ne v5, v2, :cond_2

    .line 65
    .line 66
    iput-object v8, p0, Lwz2;->W:[Lkx1;

    .line 67
    .line 68
    iput-object v7, p0, Lwz2;->X:Lxz2;

    .line 69
    .line 70
    iput-object v6, p0, Lwz2;->Y:Lr12;

    .line 71
    .line 72
    iput v9, p0, Lwz2;->Z:I

    .line 73
    .line 74
    iput v4, p0, Lwz2;->a0:I

    .line 75
    .line 76
    iput v0, p0, Lwz2;->b0:I

    .line 77
    .line 78
    iput-byte v2, p0, Lwz2;->c0:B

    .line 79
    .line 80
    invoke-virtual {v7, v6, p1, p0}, Lxz2;->e(Lq32;ILs60;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    if-ne p1, v10, :cond_4

    .line 85
    .line 86
    goto :goto_1

    .line 87
    :cond_2
    invoke-static {}, Lw41;->a()V

    .line 88
    .line 89
    .line 90
    return-object v1

    .line 91
    :cond_3
    iput-object v8, p0, Lwz2;->W:[Lkx1;

    .line 92
    .line 93
    iput-object v7, p0, Lwz2;->X:Lxz2;

    .line 94
    .line 95
    iput-object v6, p0, Lwz2;->Y:Lr12;

    .line 96
    .line 97
    iput v9, p0, Lwz2;->Z:I

    .line 98
    .line 99
    iput v4, p0, Lwz2;->a0:I

    .line 100
    .line 101
    iput v0, p0, Lwz2;->b0:I

    .line 102
    .line 103
    iput-byte v3, p0, Lwz2;->c0:B

    .line 104
    .line 105
    invoke-virtual {v7, v6, p1, p0}, Lxz2;->d(Lq32;ILs60;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p1

    .line 109
    if-ne p1, v10, :cond_4

    .line 110
    .line 111
    :goto_1
    return-object v10

    .line 112
    :cond_4
    move v5, v9

    .line 113
    :goto_2
    move p1, v5

    .line 114
    goto :goto_3

    .line 115
    :cond_5
    move p1, v9

    .line 116
    :goto_3
    add-int/2addr v4, v3

    .line 117
    goto :goto_0

    .line 118
    :cond_6
    sget-object p0, Ln13;->a:Ln13;

    .line 119
    .line 120
    return-object p0
.end method
