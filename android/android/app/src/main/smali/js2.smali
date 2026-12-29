.class public final Ljs2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Ljs2;->a:Ljava/util/ArrayList;

    .line 10
    .line 11
    return-void
.end method

.method public static b(Ljava/util/ArrayList;I[II)V
    .locals 4

    .line 1
    array-length v0, p2

    .line 2
    if-lt p3, v0, :cond_0

    .line 3
    .line 4
    invoke-virtual {p2}, [I->clone()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    check-cast p1, [I

    .line 9
    .line 10
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    move v1, v0

    .line 16
    :goto_0
    if-ge v1, p1, :cond_3

    .line 17
    .line 18
    move v2, v0

    .line 19
    :goto_1
    if-ge v2, p3, :cond_1

    .line 20
    .line 21
    aget v3, p2, v2

    .line 22
    .line 23
    if-eq v1, v3, :cond_2

    .line 24
    .line 25
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_1
    aput v1, p2, p3

    .line 29
    .line 30
    add-int/lit8 v2, p3, 0x1

    .line 31
    .line 32
    invoke-static {p0, p1, p2, v2}, Ljs2;->b(Ljava/util/ArrayList;I[II)V

    .line 33
    .line 34
    .line 35
    :cond_2
    add-int/lit8 v1, v1, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_3
    return-void
.end method


# virtual methods
.method public final a(Lns2;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ljs2;->a:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c(Ljava/util/ArrayList;)Ljava/util/List;
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    new-instance p0, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    iget-object p0, p0, Ljs2;->a:Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-ne v0, v1, :cond_6

    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    new-instance v1, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    new-array v2, v0, [I

    .line 35
    .line 36
    const/4 v3, 0x0

    .line 37
    invoke-static {v1, v0, v2, v3}, Ljs2;->b(Ljava/util/ArrayList;I[II)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    new-array v0, v0, [Lns2;

    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    move v4, v3

    .line 51
    :cond_1
    if-ge v4, v2, :cond_6

    .line 52
    .line 53
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v5

    .line 57
    add-int/lit8 v4, v4, 0x1

    .line 58
    .line 59
    check-cast v5, [I

    .line 60
    .line 61
    const/4 v6, 0x1

    .line 62
    move v7, v3

    .line 63
    move v8, v6

    .line 64
    :goto_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 65
    .line 66
    .line 67
    move-result v9

    .line 68
    if-ge v7, v9, :cond_5

    .line 69
    .line 70
    aget v9, v5, v7

    .line 71
    .line 72
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 73
    .line 74
    .line 75
    move-result v10

    .line 76
    if-ge v9, v10, :cond_4

    .line 77
    .line 78
    invoke-virtual {p0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v9

    .line 82
    check-cast v9, Lns2;

    .line 83
    .line 84
    aget v10, v5, v7

    .line 85
    .line 86
    invoke-virtual {p1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v10

    .line 90
    check-cast v10, Lns2;

    .line 91
    .line 92
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    iget-object v11, v10, Lns2;->b:Lks2;

    .line 99
    .line 100
    iget-byte v11, v11, Lks2;->W:B

    .line 101
    .line 102
    iget-object v12, v9, Lns2;->b:Lks2;

    .line 103
    .line 104
    iget-byte v12, v12, Lks2;->W:B

    .line 105
    .line 106
    if-gt v11, v12, :cond_2

    .line 107
    .line 108
    iget-object v11, v10, Lns2;->a:Lms2;

    .line 109
    .line 110
    iget-object v12, v9, Lns2;->a:Lms2;

    .line 111
    .line 112
    if-ne v11, v12, :cond_2

    .line 113
    .line 114
    iget-object v9, v9, Lns2;->c:Ljq2;

    .line 115
    .line 116
    sget-object v11, Ljq2;->X:Ljq2;

    .line 117
    .line 118
    if-eq v9, v11, :cond_3

    .line 119
    .line 120
    iget-object v10, v10, Lns2;->c:Ljq2;

    .line 121
    .line 122
    if-eq v10, v11, :cond_3

    .line 123
    .line 124
    if-eq v10, v9, :cond_3

    .line 125
    .line 126
    :cond_2
    move v9, v3

    .line 127
    goto :goto_1

    .line 128
    :cond_3
    move v9, v6

    .line 129
    :goto_1
    and-int/2addr v8, v9

    .line 130
    if-eqz v8, :cond_5

    .line 131
    .line 132
    aget v9, v5, v7

    .line 133
    .line 134
    invoke-virtual {p0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object v10

    .line 138
    check-cast v10, Lns2;

    .line 139
    .line 140
    aput-object v10, v0, v9

    .line 141
    .line 142
    :cond_4
    add-int/lit8 v7, v7, 0x1

    .line 143
    .line 144
    goto :goto_0

    .line 145
    :cond_5
    if-eqz v8, :cond_1

    .line 146
    .line 147
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    return-object p0

    .line 152
    :cond_6
    const/4 p0, 0x0

    .line 153
    return-object p0
.end method
