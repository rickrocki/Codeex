.class public final synthetic Lpf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lqf0;

.field public final synthetic Y:Lrf0;


# direct methods
.method public synthetic constructor <init>(Lqf0;Lrf0;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lpf0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lpf0;->X:Lqf0;

    .line 4
    .line 5
    iput-object p2, p0, Lpf0;->Y:Lrf0;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 13

    .line 1
    iget-byte v0, p0, Lpf0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object v2, p0, Lpf0;->Y:Lrf0;

    .line 5
    .line 6
    iget-object p0, p0, Lpf0;->X:Lqf0;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    iget-object v0, v2, Lrf0;->b:Lcl1;

    .line 12
    .line 13
    iget-object p0, p0, Lqf0;->e:Lkotlin/Lazy;

    .line 14
    .line 15
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Ljava/util/Map;

    .line 20
    .line 21
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    invoke-interface {p0}, Ljava/util/Map;->size()I

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    invoke-static {v4}, Lfp1;->d(I)I

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    invoke-direct {v3, v4}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 32
    .line 33
    .line 34
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    if-eqz v4, :cond_0

    .line 47
    .line 48
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v4

    .line 52
    check-cast v4, Ljava/util/Map$Entry;

    .line 53
    .line 54
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    move-object v7, v4

    .line 63
    check-cast v7, Lag0;

    .line 64
    .line 65
    new-instance v6, Lrl;

    .line 66
    .line 67
    invoke-virtual {v0, v1}, Lcl1;->j(I)Ltl0;

    .line 68
    .line 69
    .line 70
    move-result-object v8

    .line 71
    iget-object v4, v0, Lcl1;->c0:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast v4, Lxt2;

    .line 74
    .line 75
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    move-object v9, v4

    .line 80
    check-cast v9, Lp32;

    .line 81
    .line 82
    iget-object v4, v2, Lrf0;->c:Lpe;

    .line 83
    .line 84
    iget-object v4, v4, Lpe;->W:Ljava/lang/Object;

    .line 85
    .line 86
    move-object v10, v4

    .line 87
    check-cast v10, Ljava/util/concurrent/ExecutorService;

    .line 88
    .line 89
    iget-object v12, v2, Lrf0;->d:Lgw1;

    .line 90
    .line 91
    move-object v11, v10

    .line 92
    invoke-direct/range {v6 .. v12}, Lrl;-><init>(Lag0;Ltl0;Lp32;Ljava/util/concurrent/ExecutorService;Ljava/util/concurrent/ExecutorService;Lgw1;)V

    .line 93
    .line 94
    .line 95
    invoke-interface {v3, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    goto :goto_0

    .line 99
    :cond_0
    new-instance p0, Lbe1;

    .line 100
    .line 101
    invoke-direct {p0, v3}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 102
    .line 103
    .line 104
    return-object p0

    .line 105
    :pswitch_0
    new-instance v4, Lrl;

    .line 106
    .line 107
    iget-object p0, p0, Lqf0;->c:Lkotlin/Lazy;

    .line 108
    .line 109
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    move-object v5, p0

    .line 114
    check-cast v5, Lag0;

    .line 115
    .line 116
    iget-object p0, v2, Lrf0;->b:Lcl1;

    .line 117
    .line 118
    invoke-virtual {p0, v1}, Lcl1;->j(I)Ltl0;

    .line 119
    .line 120
    .line 121
    move-result-object v6

    .line 122
    iget-object p0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast p0, Lxt2;

    .line 125
    .line 126
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    move-object v7, p0

    .line 131
    check-cast v7, Lp32;

    .line 132
    .line 133
    iget-object p0, v2, Lrf0;->c:Lpe;

    .line 134
    .line 135
    iget-object p0, p0, Lpe;->W:Ljava/lang/Object;

    .line 136
    .line 137
    move-object v8, p0

    .line 138
    check-cast v8, Ljava/util/concurrent/ExecutorService;

    .line 139
    .line 140
    iget-object v10, v2, Lrf0;->d:Lgw1;

    .line 141
    .line 142
    move-object v9, v8

    .line 143
    invoke-direct/range {v4 .. v10}, Lrl;-><init>(Lag0;Ltl0;Lp32;Ljava/util/concurrent/ExecutorService;Ljava/util/concurrent/ExecutorService;Lgw1;)V

    .line 144
    .line 145
    .line 146
    return-object v4

    .line 147
    :pswitch_1
    new-instance v5, Lrl;

    .line 148
    .line 149
    iget-object p0, p0, Lqf0;->a:Lkotlin/Lazy;

    .line 150
    .line 151
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    move-object v6, p0

    .line 156
    check-cast v6, Lag0;

    .line 157
    .line 158
    iget-object p0, v2, Lrf0;->b:Lcl1;

    .line 159
    .line 160
    invoke-virtual {p0, v1}, Lcl1;->j(I)Ltl0;

    .line 161
    .line 162
    .line 163
    move-result-object v7

    .line 164
    iget-object p0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 165
    .line 166
    check-cast p0, Lxt2;

    .line 167
    .line 168
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object p0

    .line 172
    move-object v8, p0

    .line 173
    check-cast v8, Lp32;

    .line 174
    .line 175
    iget-object p0, v2, Lrf0;->c:Lpe;

    .line 176
    .line 177
    iget-object p0, p0, Lpe;->W:Ljava/lang/Object;

    .line 178
    .line 179
    move-object v9, p0

    .line 180
    check-cast v9, Ljava/util/concurrent/ExecutorService;

    .line 181
    .line 182
    iget-object v11, v2, Lrf0;->d:Lgw1;

    .line 183
    .line 184
    move-object v10, v9

    .line 185
    invoke-direct/range {v5 .. v11}, Lrl;-><init>(Lag0;Ltl0;Lp32;Ljava/util/concurrent/ExecutorService;Ljava/util/concurrent/ExecutorService;Lgw1;)V

    .line 186
    .line 187
    .line 188
    return-object v5

    .line 189
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
