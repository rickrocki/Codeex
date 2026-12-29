.class public final Lla0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lnc2;

.field public X:B

.field public synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Lnc2;

.field public final synthetic a0:Lma0;

.field public final synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Z


# direct methods
.method public constructor <init>(Lnc2;Lma0;Ljava/lang/Object;ZLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lla0;->Z:Lnc2;

    .line 2
    .line 3
    iput-object p2, p0, Lla0;->a0:Lma0;

    .line 4
    .line 5
    iput-object p3, p0, Lla0;->b0:Ljava/lang/Object;

    .line 6
    .line 7
    iput-boolean p4, p0, Lla0;->c0:Z

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6

    .line 1
    new-instance v0, Lla0;

    .line 2
    .line 3
    iget-object v3, p0, Lla0;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-boolean v4, p0, Lla0;->c0:Z

    .line 6
    .line 7
    iget-object v1, p0, Lla0;->Z:Lnc2;

    .line 8
    .line 9
    iget-object v2, p0, Lla0;->a0:Lma0;

    .line 10
    .line 11
    move-object v5, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lla0;-><init>(Lnc2;Lma0;Ljava/lang/Object;ZLq60;)V

    .line 13
    .line 14
    .line 15
    iput-object p1, v0, Lla0;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lfs0;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lla0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lla0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lla0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte v0, p0, Lla0;->X:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lla0;->b0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lla0;->a0:Lma0;

    .line 8
    .line 9
    iget-object v4, p0, Lla0;->Z:Lnc2;

    .line 10
    .line 11
    const/4 v5, 0x2

    .line 12
    const/4 v6, 0x1

    .line 13
    const/4 v7, 0x0

    .line 14
    sget-object v8, Lq70;->W:Lq70;

    .line 15
    .line 16
    if-eqz v0, :cond_2

    .line 17
    .line 18
    if-eq v0, v6, :cond_1

    .line 19
    .line 20
    if-ne v0, v5, :cond_0

    .line 21
    .line 22
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    goto :goto_1

    .line 26
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 27
    .line 28
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-object v7

    .line 32
    :cond_1
    iget-object v0, p0, Lla0;->W:Lnc2;

    .line 33
    .line 34
    iget-object v6, p0, Lla0;->Y:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v6, Lfs0;

    .line 37
    .line 38
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    iget-object p1, p0, Lla0;->Y:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast p1, Lfs0;

    .line 48
    .line 49
    invoke-virtual {v3}, Lma0;->c()Lan2;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    iput-object p1, p0, Lla0;->Y:Ljava/lang/Object;

    .line 54
    .line 55
    iput-object v4, p0, Lla0;->W:Lnc2;

    .line 56
    .line 57
    iput-byte v6, p0, Lla0;->X:B

    .line 58
    .line 59
    iget-object v0, v0, Lan2;->b:Lnu0;

    .line 60
    .line 61
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast v0, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 64
    .line 65
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicInteger;->incrementAndGet()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    new-instance v6, Ljava/lang/Integer;

    .line 70
    .line 71
    invoke-direct {v6, v0}, Ljava/lang/Integer;-><init>(I)V

    .line 72
    .line 73
    .line 74
    if-eq v6, v8, :cond_4

    .line 75
    .line 76
    move-object v0, v6

    .line 77
    move-object v6, p1

    .line 78
    move-object p1, v0

    .line 79
    move-object v0, v4

    .line 80
    :goto_0
    check-cast p1, Ljava/lang/Number;

    .line 81
    .line 82
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 83
    .line 84
    .line 85
    move-result p1

    .line 86
    iput p1, v0, Lnc2;->W:I

    .line 87
    .line 88
    iput-object v7, p0, Lla0;->Y:Ljava/lang/Object;

    .line 89
    .line 90
    iput-object v7, p0, Lla0;->W:Lnc2;

    .line 91
    .line 92
    iput-byte v5, p0, Lla0;->X:B

    .line 93
    .line 94
    iget-object p1, v6, Lmr0;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 95
    .line 96
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    if-nez p1, :cond_8

    .line 101
    .line 102
    iget-object p1, v6, Lmr0;->a:Ljava/io/File;

    .line 103
    .line 104
    new-instance v0, Les0;

    .line 105
    .line 106
    invoke-direct {v0, v6, v2, v7}, Les0;-><init>(Lfs0;Ljava/lang/Object;Lq60;)V

    .line 107
    .line 108
    .line 109
    invoke-static {p1, v0, p0}, Ls04;->a(Ljava/io/File;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    if-eq p1, v8, :cond_3

    .line 114
    .line 115
    move-object p1, v1

    .line 116
    :cond_3
    if-ne p1, v8, :cond_5

    .line 117
    .line 118
    :cond_4
    return-object v8

    .line 119
    :cond_5
    :goto_1
    iget-boolean p0, p0, Lla0;->c0:Z

    .line 120
    .line 121
    if-eqz p0, :cond_7

    .line 122
    .line 123
    iget-object p0, v3, Lma0;->g:Lna0;

    .line 124
    .line 125
    new-instance p1, Ll90;

    .line 126
    .line 127
    if-eqz v2, :cond_6

    .line 128
    .line 129
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    goto :goto_2

    .line 134
    :cond_6
    const/4 v0, 0x0

    .line 135
    :goto_2
    iget v3, v4, Lnc2;->W:I

    .line 136
    .line 137
    invoke-direct {p1, v2, v0, v3}, Ll90;-><init>(Ljava/lang/Object;II)V

    .line 138
    .line 139
    .line 140
    invoke-virtual {p0, p1}, Lna0;->b(Lpo2;)V

    .line 141
    .line 142
    .line 143
    :cond_7
    return-object v1

    .line 144
    :cond_8
    const-string p0, "This scope has already been closed."

    .line 145
    .line 146
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    return-object v7
.end method
