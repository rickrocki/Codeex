.class public final Lob2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsf1;


# instance fields
.field public a:I

.field public final b:Ljb2;

.field public final c:Ljava/util/ArrayList;

.field public final d:I

.field public final e:Lp4;

.field public final f:Lgd2;

.field public final g:I

.field public final h:I

.field public final i:I


# direct methods
.method public constructor <init>(Ljb2;Ljava/util/ArrayList;ILp4;Lgd2;III)V
    .locals 0

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lob2;->b:Ljb2;

    .line 8
    .line 9
    iput-object p2, p0, Lob2;->c:Ljava/util/ArrayList;

    .line 10
    .line 11
    iput p3, p0, Lob2;->d:I

    .line 12
    .line 13
    iput-object p4, p0, Lob2;->e:Lp4;

    .line 14
    .line 15
    iput-object p5, p0, Lob2;->f:Lgd2;

    .line 16
    .line 17
    iput p6, p0, Lob2;->g:I

    .line 18
    .line 19
    iput p7, p0, Lob2;->h:I

    .line 20
    .line 21
    iput p8, p0, Lob2;->i:I

    .line 22
    .line 23
    return-void
.end method

.method public static a(Lob2;ILp4;Lgd2;I)Lob2;
    .locals 9

    .line 1
    and-int/lit8 v0, p4, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lob2;->d:I

    .line 6
    .line 7
    :cond_0
    move v3, p1

    .line 8
    and-int/lit8 p1, p4, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-object p2, p0, Lob2;->e:Lp4;

    .line 13
    .line 14
    :cond_1
    move-object v4, p2

    .line 15
    and-int/lit8 p4, p4, 0x4

    .line 16
    .line 17
    if-eqz p4, :cond_2

    .line 18
    .line 19
    iget-object p3, p0, Lob2;->f:Lgd2;

    .line 20
    .line 21
    :cond_2
    move-object v5, p3

    .line 22
    iget v6, p0, Lob2;->g:I

    .line 23
    .line 24
    iget v7, p0, Lob2;->h:I

    .line 25
    .line 26
    iget v8, p0, Lob2;->i:I

    .line 27
    .line 28
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    new-instance v0, Lob2;

    .line 32
    .line 33
    iget-object v1, p0, Lob2;->b:Ljb2;

    .line 34
    .line 35
    iget-object v2, p0, Lob2;->c:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-direct/range {v0 .. v8}, Lob2;-><init>(Ljb2;Ljava/util/ArrayList;ILp4;Lgd2;III)V

    .line 38
    .line 39
    .line 40
    return-object v0
.end method


# virtual methods
.method public final b(Lgd2;)Lqe2;
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lob2;->c:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    iget v3, p0, Lob2;->d:I

    .line 12
    .line 13
    if-ge v3, v1, :cond_5

    .line 14
    .line 15
    iget v1, p0, Lob2;->a:I

    .line 16
    .line 17
    const/4 v4, 0x1

    .line 18
    add-int/2addr v1, v4

    .line 19
    iput v1, p0, Lob2;->a:I

    .line 20
    .line 21
    const-string v1, " must call proceed() exactly once"

    .line 22
    .line 23
    iget-object v5, p0, Lob2;->e:Lp4;

    .line 24
    .line 25
    const-string v6, "network interceptor "

    .line 26
    .line 27
    if-eqz v5, :cond_1

    .line 28
    .line 29
    iget-object v7, v5, Lp4;->a0:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v7, Lgo0;

    .line 32
    .line 33
    iget-object v8, p1, Lgd2;->b:Ly41;

    .line 34
    .line 35
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    iget-object v7, v7, Lgo0;->h:Ly3;

    .line 42
    .line 43
    iget-object v7, v7, Ly3;->a:Ly41;

    .line 44
    .line 45
    iget v9, v8, Ly41;->f:I

    .line 46
    .line 47
    iget v10, v7, Ly41;->f:I

    .line 48
    .line 49
    if-ne v9, v10, :cond_0

    .line 50
    .line 51
    iget-object v8, v8, Ly41;->e:Ljava/lang/String;

    .line 52
    .line 53
    iget-object v7, v7, Ly41;->e:Ljava/lang/String;

    .line 54
    .line 55
    invoke-static {v8, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v7

    .line 59
    if-eqz v7, :cond_0

    .line 60
    .line 61
    iget v7, p0, Lob2;->a:I

    .line 62
    .line 63
    if-eq v7, v4, :cond_1

    .line 64
    .line 65
    sub-int/2addr v3, v4

    .line 66
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    check-cast p0, Ltf1;

    .line 71
    .line 72
    invoke-static {p0, v1, v6}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    return-object v2

    .line 76
    :cond_0
    sub-int/2addr v3, v4

    .line 77
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    check-cast p0, Ltf1;

    .line 82
    .line 83
    const-string p1, " must retain the same host and port"

    .line 84
    .line 85
    invoke-static {p0, p1, v6}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    return-object v2

    .line 89
    :cond_1
    add-int/lit8 v7, v3, 0x1

    .line 90
    .line 91
    const/16 v8, 0x3a

    .line 92
    .line 93
    invoke-static {p0, v7, v2, p1, v8}, Lob2;->a(Lob2;ILp4;Lgd2;I)Lob2;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    check-cast p1, Ltf1;

    .line 102
    .line 103
    invoke-interface {p1, p0}, Ltf1;->intercept(Lsf1;)Lqe2;

    .line 104
    .line 105
    .line 106
    move-result-object v3

    .line 107
    const-string v8, "interceptor "

    .line 108
    .line 109
    if-eqz v3, :cond_4

    .line 110
    .line 111
    if-eqz v5, :cond_2

    .line 112
    .line 113
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-ge v7, v0, :cond_2

    .line 118
    .line 119
    iget p0, p0, Lob2;->a:I

    .line 120
    .line 121
    if-eq p0, v4, :cond_2

    .line 122
    .line 123
    invoke-static {p1, v1, v6}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    return-object v2

    .line 127
    :cond_2
    iget-object p0, v3, Lqe2;->d0:Lte2;

    .line 128
    .line 129
    if-eqz p0, :cond_3

    .line 130
    .line 131
    return-object v3

    .line 132
    :cond_3
    const-string p0, " returned a response with no body"

    .line 133
    .line 134
    invoke-static {p1, p0, v8}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    return-object v2

    .line 138
    :cond_4
    new-instance p0, Ljava/lang/NullPointerException;

    .line 139
    .line 140
    new-instance v0, Ljava/lang/StringBuilder;

    .line 141
    .line 142
    invoke-direct {v0, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 146
    .line 147
    .line 148
    const-string p1, " returned null"

    .line 149
    .line 150
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    invoke-direct {p0, p1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 158
    .line 159
    .line 160
    throw p0

    .line 161
    :cond_5
    const-string p0, "Check failed."

    .line 162
    .line 163
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    return-object v2
.end method
