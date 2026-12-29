.class public final Lo90;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Ljava/util/Iterator;

.field public X:Lkl2;

.field public Y:Ljava/lang/Object;

.field public Z:B

.field public synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/util/List;

.field public final synthetic c0:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>(Ljava/util/List;Ljava/util/ArrayList;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lo90;->b0:Ljava/util/List;

    .line 2
    .line 3
    iput-object p2, p0, Lo90;->c0:Ljava/util/ArrayList;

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
    new-instance v0, Lo90;

    .line 2
    .line 3
    iget-object v1, p0, Lo90;->b0:Ljava/util/List;

    .line 4
    .line 5
    iget-object p0, p0, Lo90;->c0:Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-direct {v0, v1, p0, p2}, Lo90;-><init>(Ljava/util/List;Ljava/util/ArrayList;Lq60;)V

    .line 8
    .line 9
    .line 10
    iput-object p1, v0, Lo90;->a0:Ljava/lang/Object;

    .line 11
    .line 12
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p2, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lo90;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lo90;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lo90;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Lo90;->Z:B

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
    iget-object v0, p0, Lo90;->W:Ljava/util/Iterator;

    .line 15
    .line 16
    iget-object v5, p0, Lo90;->a0:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v5, Ljava/util/List;

    .line 19
    .line 20
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 25
    .line 26
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-object v3

    .line 30
    :cond_1
    iget-object v0, p0, Lo90;->Y:Ljava/lang/Object;

    .line 31
    .line 32
    iget-object v5, p0, Lo90;->X:Lkl2;

    .line 33
    .line 34
    iget-object v6, p0, Lo90;->W:Ljava/util/Iterator;

    .line 35
    .line 36
    iget-object v7, p0, Lo90;->a0:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v7, Ljava/util/List;

    .line 39
    .line 40
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    move-object v10, v7

    .line 44
    move-object v7, v5

    .line 45
    move-object v5, v10

    .line 46
    goto :goto_1

    .line 47
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lo90;->a0:Ljava/lang/Object;

    .line 51
    .line 52
    iget-object v0, p0, Lo90;->b0:Ljava/util/List;

    .line 53
    .line 54
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iget-object v5, p0, Lo90;->c0:Ljava/util/ArrayList;

    .line 59
    .line 60
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    if-eqz v6, :cond_6

    .line 65
    .line 66
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v6

    .line 70
    check-cast v6, Lkl2;

    .line 71
    .line 72
    iput-object v5, p0, Lo90;->a0:Ljava/lang/Object;

    .line 73
    .line 74
    iput-object v0, p0, Lo90;->W:Ljava/util/Iterator;

    .line 75
    .line 76
    iput-object v6, p0, Lo90;->X:Lkl2;

    .line 77
    .line 78
    iput-object p1, p0, Lo90;->Y:Ljava/lang/Object;

    .line 79
    .line 80
    iput-byte v2, p0, Lo90;->Z:B

    .line 81
    .line 82
    invoke-virtual {v6, p1, p0}, Lkl2;->a(Ljava/lang/Object;Ls60;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v7

    .line 86
    if-eq v7, v4, :cond_3

    .line 87
    .line 88
    move-object v10, v0

    .line 89
    move-object v0, p1

    .line 90
    move-object p1, v7

    .line 91
    move-object v7, v6

    .line 92
    move-object v6, v10

    .line 93
    :goto_1
    check-cast p1, Ljava/lang/Boolean;

    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 96
    .line 97
    .line 98
    move-result p1

    .line 99
    if-eqz p1, :cond_5

    .line 100
    .line 101
    new-instance p1, Lpo;

    .line 102
    .line 103
    invoke-direct {p1, v7, v3, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 104
    .line 105
    .line 106
    invoke-interface {v5, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    iput-object v5, p0, Lo90;->a0:Ljava/lang/Object;

    .line 110
    .line 111
    iput-object v6, p0, Lo90;->W:Ljava/util/Iterator;

    .line 112
    .line 113
    iput-object v3, p0, Lo90;->X:Lkl2;

    .line 114
    .line 115
    iput-object v3, p0, Lo90;->Y:Ljava/lang/Object;

    .line 116
    .line 117
    iput-byte v1, p0, Lo90;->Z:B

    .line 118
    .line 119
    iget-object p1, v7, Lkl2;->b:Lp22;

    .line 120
    .line 121
    new-instance v8, Lnl2;

    .line 122
    .line 123
    iget-object v9, v7, Lkl2;->d:Lxt2;

    .line 124
    .line 125
    invoke-virtual {v9}, Lxt2;->getValue()Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v9

    .line 129
    check-cast v9, Landroid/content/SharedPreferences;

    .line 130
    .line 131
    iget-object v7, v7, Lkl2;->e:Ljava/util/Set;

    .line 132
    .line 133
    invoke-direct {v8, v9, v7}, Lnl2;-><init>(Landroid/content/SharedPreferences;Ljava/util/Set;)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {p1, v8, v0, p0}, Lp22;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object p1

    .line 140
    if-ne p1, v4, :cond_4

    .line 141
    .line 142
    :cond_3
    return-object v4

    .line 143
    :cond_4
    :goto_2
    move-object v0, v6

    .line 144
    goto :goto_0

    .line 145
    :cond_5
    move-object p1, v0

    .line 146
    goto :goto_2

    .line 147
    :cond_6
    return-object p1
.end method
