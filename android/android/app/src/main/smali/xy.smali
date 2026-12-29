.class public final Lxy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lqx;


# static fields
.field public static final f:Z


# instance fields
.field public final a:Ljavax/inject/Provider;

.field public final b:Ly33;

.field public final c:Lly2;

.field public final d:Lxt2;

.field public final e:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-class v0, Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;

    .line 2
    .line 3
    invoke-static {}, Lxe0;->a()Lf82;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v0, 0x0

    .line 16
    :goto_0
    sput-boolean v0, Lxy;->f:Z

    .line 17
    .line 18
    return-void
.end method

.method public constructor <init>(Lxt;Ljavax/inject/Provider;Ly33;Lly2;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p2, p0, Lxy;->a:Ljavax/inject/Provider;

    .line 17
    .line 18
    iput-object p3, p0, Lxy;->b:Ly33;

    .line 19
    .line 20
    iput-object p4, p0, Lxy;->c:Lly2;

    .line 21
    .line 22
    new-instance p2, Lia;

    .line 23
    .line 24
    const/4 p3, 0x6

    .line 25
    invoke-direct {p2, p1, p3}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 26
    .line 27
    .line 28
    new-instance p1, Lxt2;

    .line 29
    .line 30
    invoke-direct {p1, p2}, Lxt2;-><init>(Lsy0;)V

    .line 31
    .line 32
    .line 33
    iput-object p1, p0, Lxy;->d:Lxt2;

    .line 34
    .line 35
    new-instance p1, Lia;

    .line 36
    .line 37
    const/4 p2, 0x7

    .line 38
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 39
    .line 40
    .line 41
    new-instance p2, Lxt2;

    .line 42
    .line 43
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 44
    .line 45
    .line 46
    iput-object p2, p0, Lxy;->e:Lxt2;

    .line 47
    .line 48
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/ArrayList;ILyp;IIILs60;)Ljava/lang/Object;
    .locals 14

    .line 1
    move-object/from16 v0, p7

    .line 2
    .line 3
    instance-of v1, v0, Lvy;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, v0

    .line 8
    check-cast v1, Lvy;

    .line 9
    .line 10
    iget v2, v1, Lvy;->Z:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Lvy;->Z:I

    .line 20
    .line 21
    :goto_0
    move-object v9, v1

    .line 22
    goto :goto_1

    .line 23
    :cond_0
    new-instance v1, Lvy;

    .line 24
    .line 25
    invoke-direct {v1, p0, v0}, Lvy;-><init>(Lxy;Ls60;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :goto_1
    iget-object v0, v9, Lvy;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v1, v9, Lvy;->Z:I

    .line 32
    .line 33
    const/4 v10, 0x3

    .line 34
    const/4 v11, 0x0

    .line 35
    const/4 v12, 0x0

    .line 36
    const/4 v2, 0x1

    .line 37
    if-eqz v1, :cond_2

    .line 38
    .line 39
    if-ne v1, v2, :cond_1

    .line 40
    .line 41
    iget-boolean p1, v9, Lvy;->W:Z

    .line 42
    .line 43
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto/16 :goto_4

    .line 47
    .line 48
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 49
    .line 50
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-object v12

    .line 54
    :cond_2
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    if-eqz p1, :cond_3

    .line 58
    .line 59
    invoke-virtual {p1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-nez v0, :cond_8

    .line 64
    .line 65
    :cond_3
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    move v1, v11

    .line 70
    :cond_4
    if-ge v1, v0, :cond_8

    .line 71
    .line 72
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v3

    .line 76
    add-int/lit8 v1, v1, 0x1

    .line 77
    .line 78
    check-cast v3, Lix;

    .line 79
    .line 80
    iget-object v4, p0, Lxy;->d:Lxt2;

    .line 81
    .line 82
    invoke-virtual {v4}, Lxt2;->getValue()Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    check-cast v4, Ljava/lang/Boolean;

    .line 87
    .line 88
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    iget v3, v3, Lix;->c:I

    .line 96
    .line 97
    const/4 v5, 0x2

    .line 98
    const/4 v6, -0x1

    .line 99
    move/from16 v7, p2

    .line 100
    .line 101
    if-ne v7, v10, :cond_5

    .line 102
    .line 103
    if-nez v4, :cond_5

    .line 104
    .line 105
    const/4 v4, 0x4

    .line 106
    goto :goto_2

    .line 107
    :cond_5
    if-eq v3, v6, :cond_6

    .line 108
    .line 109
    const/4 v4, 0x5

    .line 110
    if-eq v3, v4, :cond_6

    .line 111
    .line 112
    move v4, v6

    .line 113
    goto :goto_2

    .line 114
    :cond_6
    move v4, v5

    .line 115
    :goto_2
    if-eq v4, v6, :cond_7

    .line 116
    .line 117
    move v3, v4

    .line 118
    :cond_7
    if-ne v3, v5, :cond_4

    .line 119
    .line 120
    iget-object v0, p0, Lxy;->c:Lly2;

    .line 121
    .line 122
    iget-object v0, v0, Lly2;->a0:Lbu1;

    .line 123
    .line 124
    invoke-virtual {v0}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    check-cast v0, Ljava/lang/Integer;

    .line 129
    .line 130
    if-eqz v0, :cond_9

    .line 131
    .line 132
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    if-ne v0, v2, :cond_9

    .line 137
    .line 138
    move v0, v2

    .line 139
    goto :goto_3

    .line 140
    :cond_8
    move/from16 v7, p2

    .line 141
    .line 142
    :cond_9
    move v0, v11

    .line 143
    :goto_3
    iget-object v1, p0, Lxy;->e:Lxt2;

    .line 144
    .line 145
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v1

    .line 149
    check-cast v1, Luy;

    .line 150
    .line 151
    iput-boolean v0, v9, Lvy;->W:Z

    .line 152
    .line 153
    iput v2, v9, Lvy;->Z:I

    .line 154
    .line 155
    move-object v3, p1

    .line 156
    move-object/from16 v5, p3

    .line 157
    .line 158
    move/from16 v6, p4

    .line 159
    .line 160
    move/from16 v8, p6

    .line 161
    .line 162
    move-object v2, v1

    .line 163
    move v4, v7

    .line 164
    move/from16 v7, p5

    .line 165
    .line 166
    invoke-virtual/range {v2 .. v9}, Luy;->a(Ljava/util/ArrayList;ILyp;IIILs60;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    sget-object v1, Lq70;->W:Lq70;

    .line 171
    .line 172
    if-ne p1, v1, :cond_a

    .line 173
    .line 174
    return-object v1

    .line 175
    :cond_a
    move v13, v0

    .line 176
    move-object v0, p1

    .line 177
    move p1, v13

    .line 178
    :goto_4
    check-cast v0, Ljava/util/List;

    .line 179
    .line 180
    if-eqz p1, :cond_b

    .line 181
    .line 182
    iget-object p1, p0, Lxy;->b:Ly33;

    .line 183
    .line 184
    iget-object p1, p1, Ly33;->e:Ln60;

    .line 185
    .line 186
    new-instance v1, Lwy;

    .line 187
    .line 188
    invoke-direct {v1, v0, p0, v12, v11}, Lwy;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 189
    .line 190
    .line 191
    invoke-static {p1, v12, v12, v1, v10}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 192
    .line 193
    .line 194
    :cond_b
    return-object v0
.end method

.method public final b(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lxy;->e:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Luy;

    .line 8
    .line 9
    iput p1, p0, Luy;->n:I

    .line 10
    .line 11
    return-void
.end method

.method public final c(II)Ley;
    .locals 1

    .line 1
    iget-object p0, p0, Lxy;->e:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Luy;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance v0, Ley;

    .line 13
    .line 14
    invoke-direct {v0, p0, p1, p2}, Ley;-><init>(Luy;II)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method
