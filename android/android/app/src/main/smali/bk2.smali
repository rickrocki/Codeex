.class public final Lbk2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lak2;
.implements Lrm;


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:Lmx3;

.field public final c:I

.field public final d:Ljava/util/List;

.field public final e:Ljava/util/HashSet;

.field public final f:[Ljava/lang/String;

.field public final g:[Lak2;

.field public final h:[Ljava/util/List;

.field public final i:[Z

.field public final j:Ljava/util/Map;

.field public final k:[Lak2;

.field public final l:Lxt2;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lmx3;ILjava/util/List;Li10;)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lbk2;->a:Ljava/lang/String;

    .line 5
    .line 6
    iput-object p2, p0, Lbk2;->b:Lmx3;

    .line 7
    .line 8
    iput p3, p0, Lbk2;->c:I

    .line 9
    .line 10
    iget-object p1, p5, Li10;->b:Ljava/util/List;

    .line 11
    .line 12
    iput-object p1, p0, Lbk2;->d:Ljava/util/List;

    .line 13
    .line 14
    iget-object p1, p5, Li10;->c:Ljava/util/ArrayList;

    .line 15
    .line 16
    new-instance p2, Ljava/util/HashSet;

    .line 17
    .line 18
    const/16 p3, 0xc

    .line 19
    .line 20
    invoke-static {p1, p3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 21
    .line 22
    .line 23
    move-result p3

    .line 24
    invoke-static {p3}, Lfp1;->d(I)I

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    invoke-direct {p2, p3}, Ljava/util/HashSet;-><init>(I)V

    .line 29
    .line 30
    .line 31
    invoke-static {p1, p2}, Lp20;->U(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 32
    .line 33
    .line 34
    iput-object p2, p0, Lbk2;->e:Ljava/util/HashSet;

    .line 35
    .line 36
    const/4 p2, 0x0

    .line 37
    new-array p3, p2, [Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {p1, p3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    check-cast p1, [Ljava/lang/String;

    .line 44
    .line 45
    iput-object p1, p0, Lbk2;->f:[Ljava/lang/String;

    .line 46
    .line 47
    iget-object p1, p5, Li10;->e:Ljava/util/ArrayList;

    .line 48
    .line 49
    invoke-static {p1}, Lci3;->a(Ljava/util/List;)[Lak2;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    iput-object p1, p0, Lbk2;->g:[Lak2;

    .line 54
    .line 55
    iget-object p1, p5, Li10;->f:Ljava/util/ArrayList;

    .line 56
    .line 57
    new-array p3, p2, [Ljava/util/List;

    .line 58
    .line 59
    invoke-virtual {p1, p3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    check-cast p1, [Ljava/util/List;

    .line 64
    .line 65
    iput-object p1, p0, Lbk2;->h:[Ljava/util/List;

    .line 66
    .line 67
    iget-object p1, p5, Li10;->g:Ljava/util/ArrayList;

    .line 68
    .line 69
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result p3

    .line 73
    new-array p3, p3, [Z

    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 76
    .line 77
    .line 78
    move-result p5

    .line 79
    move v0, p2

    .line 80
    move v1, v0

    .line 81
    :goto_0
    if-ge v1, p5, :cond_0

    .line 82
    .line 83
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    add-int/lit8 v1, v1, 0x1

    .line 88
    .line 89
    check-cast v2, Ljava/lang/Boolean;

    .line 90
    .line 91
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    add-int/lit8 v3, v0, 0x1

    .line 96
    .line 97
    aput-boolean v2, p3, v0

    .line 98
    .line 99
    move v0, v3

    .line 100
    goto :goto_0

    .line 101
    :cond_0
    iput-object p3, p0, Lbk2;->i:[Z

    .line 102
    .line 103
    iget-object p1, p0, Lbk2;->f:[Ljava/lang/String;

    .line 104
    .line 105
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    new-instance p3, Lpe1;

    .line 109
    .line 110
    new-instance p5, Lia;

    .line 111
    .line 112
    const/4 v0, 0x1

    .line 113
    invoke-direct {p5, p1, v0}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 114
    .line 115
    .line 116
    invoke-direct {p3, p5, p2}, Lpe1;-><init>(Ljava/lang/Object;B)V

    .line 117
    .line 118
    .line 119
    new-instance p1, Ljava/util/ArrayList;

    .line 120
    .line 121
    const/16 p2, 0xa

    .line 122
    .line 123
    invoke-static {p3, p2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 124
    .line 125
    .line 126
    move-result p2

    .line 127
    invoke-direct {p1, p2}, Ljava/util/ArrayList;-><init>(I)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {p3}, Lpe1;->iterator()Ljava/util/Iterator;

    .line 131
    .line 132
    .line 133
    move-result-object p2

    .line 134
    :goto_1
    move-object p3, p2

    .line 135
    check-cast p3, Lli0;

    .line 136
    .line 137
    iget-object p5, p3, Lli0;->X:Ljava/util/Iterator;

    .line 138
    .line 139
    invoke-interface {p5}, Ljava/util/Iterator;->hasNext()Z

    .line 140
    .line 141
    .line 142
    move-result p5

    .line 143
    if-eqz p5, :cond_1

    .line 144
    .line 145
    invoke-virtual {p3}, Lli0;->next()Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object p3

    .line 149
    check-cast p3, Loe1;

    .line 150
    .line 151
    iget-object p5, p3, Loe1;->b:Ljava/lang/Object;

    .line 152
    .line 153
    iget p3, p3, Loe1;->a:I

    .line 154
    .line 155
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 156
    .line 157
    .line 158
    move-result-object p3

    .line 159
    new-instance v0, Li12;

    .line 160
    .line 161
    invoke-direct {v0, p5, p3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    goto :goto_1

    .line 168
    :cond_1
    invoke-static {p1}, Lfp1;->j(Ljava/util/ArrayList;)Ljava/util/Map;

    .line 169
    .line 170
    .line 171
    move-result-object p1

    .line 172
    iput-object p1, p0, Lbk2;->j:Ljava/util/Map;

    .line 173
    .line 174
    invoke-static {p4}, Lci3;->a(Ljava/util/List;)[Lak2;

    .line 175
    .line 176
    .line 177
    move-result-object p1

    .line 178
    iput-object p1, p0, Lbk2;->k:[Lak2;

    .line 179
    .line 180
    new-instance p1, Lh32;

    .line 181
    .line 182
    const/4 p2, 0x6

    .line 183
    invoke-direct {p1, p0, p2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 184
    .line 185
    .line 186
    new-instance p2, Lxt2;

    .line 187
    .line 188
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 189
    .line 190
    .line 191
    iput-object p2, p0, Lbk2;->l:Lxt2;

    .line 192
    .line 193
    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->a:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final b()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->e:Ljava/util/HashSet;

    .line 2
    .line 3
    return-object p0
.end method

.method public final c()V
    .locals 0

    .line 1
    return-void
.end method

.method public final d(Ljava/lang/String;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lbk2;->j:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Ljava/lang/Integer;

    .line 11
    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, -0x3

    .line 20
    return p0
.end method

.method public final e()Lmx3;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->b:Lmx3;

    .line 2
    .line 3
    return-object p0
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 6

    .line 1
    if-eq p0, p1, :cond_2

    .line 2
    .line 3
    instance-of v0, p1, Lbk2;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v0, p1

    .line 9
    check-cast v0, Lak2;

    .line 10
    .line 11
    invoke-interface {v0}, Lak2;->a()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    iget-object v3, p0, Lbk2;->a:Ljava/lang/String;

    .line 16
    .line 17
    invoke-virtual {v3, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    check-cast p1, Lbk2;

    .line 24
    .line 25
    iget-object v2, p0, Lbk2;->k:[Lak2;

    .line 26
    .line 27
    iget-object p1, p1, Lbk2;->k:[Lak2;

    .line 28
    .line 29
    invoke-static {v2, p1}, Ljava/util/Arrays;->equals([Ljava/lang/Object;[Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    if-eqz p1, :cond_0

    .line 34
    .line 35
    invoke-interface {v0}, Lak2;->f()I

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    iget v2, p0, Lbk2;->c:I

    .line 40
    .line 41
    if-ne v2, p1, :cond_0

    .line 42
    .line 43
    move p1, v1

    .line 44
    :goto_0
    if-ge p1, v2, :cond_2

    .line 45
    .line 46
    iget-object v3, p0, Lbk2;->g:[Lak2;

    .line 47
    .line 48
    aget-object v4, v3, p1

    .line 49
    .line 50
    invoke-interface {v4}, Lak2;->a()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    invoke-interface {v0, p1}, Lak2;->i(I)Lak2;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    invoke-interface {v5}, Lak2;->a()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v4

    .line 66
    if-eqz v4, :cond_0

    .line 67
    .line 68
    aget-object v3, v3, p1

    .line 69
    .line 70
    invoke-interface {v3}, Lak2;->e()Lmx3;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    invoke-interface {v0, p1}, Lak2;->i(I)Lak2;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    invoke-interface {v4}, Lak2;->e()Lmx3;

    .line 79
    .line 80
    .line 81
    move-result-object v4

    .line 82
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    if-nez v3, :cond_1

    .line 87
    .line 88
    :cond_0
    return v1

    .line 89
    :cond_1
    add-int/lit8 p1, p1, 0x1

    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_2
    const/4 p0, 0x1

    .line 93
    return p0
.end method

.method public final f()I
    .locals 0

    .line 1
    iget p0, p0, Lbk2;->c:I

    .line 2
    .line 3
    return p0
.end method

.method public final g(I)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->f:[Ljava/lang/String;

    .line 2
    .line 3
    aget-object p0, p0, p1

    .line 4
    .line 5
    return-object p0
.end method

.method public final getAnnotations()Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->d:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final h(I)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->h:[Ljava/util/List;

    .line 2
    .line 3
    aget-object p0, p0, p1

    .line 4
    .line 5
    return-object p0
.end method

.method public final hashCode()I
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->l:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Number;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final i(I)Lak2;
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->g:[Lak2;

    .line 2
    .line 3
    aget-object p0, p0, p1

    .line 4
    .line 5
    return-object p0
.end method

.method public final isInline()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final j(I)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lbk2;->i:[Z

    .line 2
    .line 3
    aget-boolean p0, p0, p1

    .line 4
    .line 5
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    iget v1, p0, Lbk2;->c:I

    .line 3
    .line 4
    invoke-static {v0, v1}, Lhw3;->i(II)Lof1;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    iget-object v0, p0, Lbk2;->a:Ljava/lang/String;

    .line 9
    .line 10
    const-string v1, "("

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    new-instance v6, Lk92;

    .line 17
    .line 18
    const/4 v0, 0x6

    .line 19
    invoke-direct {v6, p0, v0}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    const/16 v7, 0x18

    .line 23
    .line 24
    const-string v3, ", "

    .line 25
    .line 26
    const-string v5, ")"

    .line 27
    .line 28
    invoke-static/range {v2 .. v7}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
