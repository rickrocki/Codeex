.class public final Ltt0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;

.field public final Z:Lkotlin/jvm/functions/Function2;


# direct methods
.method public constructor <init>(Ljt0;Lg70;)V
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Ltt0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Ltt0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-static {p2}, Lcj3;->e(Lg70;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    iput-object p2, p0, Ltt0;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    new-instance p2, Lmn;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    const/16 v1, 0x13

    .line 19
    .line 20
    invoke-direct {p2, p1, v0, v1}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 21
    .line 22
    .line 23
    iput-object p2, p0, Ltt0;->Z:Lkotlin/jvm/functions/Function2;

    .line 24
    .line 25
    return-void
.end method

.method public constructor <init>(Lmc2;Ljt0;Lkotlin/jvm/functions/Function2;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Ltt0;->W:B

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Ltt0;->X:Ljava/lang/Object;

    iput-object p2, p0, Ltt0;->Y:Ljava/lang/Object;

    iput-object p3, p0, Ltt0;->Z:Lkotlin/jvm/functions/Function2;

    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Ltt0;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    sget-object v2, Lq70;->W:Lq70;

    .line 6
    .line 7
    iget-object v3, p0, Ltt0;->Z:Lkotlin/jvm/functions/Function2;

    .line 8
    .line 9
    iget-object v4, p0, Ltt0;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iget-object v5, p0, Ltt0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    check-cast v5, Lg70;

    .line 17
    .line 18
    check-cast v3, Lmn;

    .line 19
    .line 20
    invoke-static {v5, p1, v4, v3, p2}, Lay3;->b(Lg70;Ljava/lang/Object;Ljava/lang/Object;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-ne p0, v2, :cond_0

    .line 25
    .line 26
    move-object v1, p0

    .line 27
    :cond_0
    return-object v1

    .line 28
    :pswitch_0
    instance-of v0, p2, Lst0;

    .line 29
    .line 30
    if-eqz v0, :cond_1

    .line 31
    .line 32
    move-object v0, p2

    .line 33
    check-cast v0, Lst0;

    .line 34
    .line 35
    iget v6, v0, Lst0;->a0:I

    .line 36
    .line 37
    const/high16 v7, -0x80000000

    .line 38
    .line 39
    and-int v8, v6, v7

    .line 40
    .line 41
    if-eqz v8, :cond_1

    .line 42
    .line 43
    sub-int/2addr v6, v7

    .line 44
    iput v6, v0, Lst0;->a0:I

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    new-instance v0, Lst0;

    .line 48
    .line 49
    invoke-direct {v0, p0, p2}, Lst0;-><init>(Ltt0;Lq60;)V

    .line 50
    .line 51
    .line 52
    :goto_0
    iget-object p2, v0, Lst0;->Y:Ljava/lang/Object;

    .line 53
    .line 54
    iget v6, v0, Lst0;->a0:I

    .line 55
    .line 56
    const/4 v7, 0x0

    .line 57
    const/4 v8, 0x3

    .line 58
    const/4 v9, 0x2

    .line 59
    const/4 v10, 0x1

    .line 60
    if-eqz v6, :cond_4

    .line 61
    .line 62
    if-eq v6, v10, :cond_3

    .line 63
    .line 64
    if-eq v6, v9, :cond_2

    .line 65
    .line 66
    if-eq v6, v8, :cond_3

    .line 67
    .line 68
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 69
    .line 70
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    move-object v1, v7

    .line 74
    goto :goto_3

    .line 75
    :cond_2
    iget-object p1, v0, Lst0;->X:Ljava/lang/Object;

    .line 76
    .line 77
    iget-object p0, v0, Lst0;->W:Ltt0;

    .line 78
    .line 79
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    goto :goto_3

    .line 87
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    check-cast v5, Lmc2;

    .line 91
    .line 92
    iget-boolean p2, v5, Lmc2;->W:Z

    .line 93
    .line 94
    if-eqz p2, :cond_5

    .line 95
    .line 96
    check-cast v4, Ljt0;

    .line 97
    .line 98
    iput v10, v0, Lst0;->a0:I

    .line 99
    .line 100
    invoke-interface {v4, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    if-ne p0, v2, :cond_7

    .line 105
    .line 106
    goto :goto_2

    .line 107
    :cond_5
    iput-object p0, v0, Lst0;->W:Ltt0;

    .line 108
    .line 109
    iput-object p1, v0, Lst0;->X:Ljava/lang/Object;

    .line 110
    .line 111
    iput v9, v0, Lst0;->a0:I

    .line 112
    .line 113
    invoke-interface {v3, p1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object p2

    .line 117
    if-eq p2, v2, :cond_6

    .line 118
    .line 119
    :goto_1
    check-cast p2, Ljava/lang/Boolean;

    .line 120
    .line 121
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 122
    .line 123
    .line 124
    move-result p2

    .line 125
    if-nez p2, :cond_7

    .line 126
    .line 127
    iget-object p2, p0, Ltt0;->X:Ljava/lang/Object;

    .line 128
    .line 129
    check-cast p2, Lmc2;

    .line 130
    .line 131
    iput-boolean v10, p2, Lmc2;->W:Z

    .line 132
    .line 133
    iget-object p0, p0, Ltt0;->Y:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast p0, Ljt0;

    .line 136
    .line 137
    iput-object v7, v0, Lst0;->W:Ltt0;

    .line 138
    .line 139
    iput-object v7, v0, Lst0;->X:Ljava/lang/Object;

    .line 140
    .line 141
    iput v8, v0, Lst0;->a0:I

    .line 142
    .line 143
    invoke-interface {p0, p1, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    if-ne p0, v2, :cond_7

    .line 148
    .line 149
    :cond_6
    :goto_2
    move-object v1, v2

    .line 150
    :cond_7
    :goto_3
    return-object v1

    .line 151
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
