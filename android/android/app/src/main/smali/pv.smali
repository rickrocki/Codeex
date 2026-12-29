.class public final Lpv;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final j:J

.field public static final k:J


# instance fields
.field public final a:Lmj3;

.field public final b:Lzp;

.field public final c:Lvp;

.field public final d:Laq;

.field public final e:Leq;

.field public final f:Leu2;

.field public final g:Ltt;

.field public final h:Lbx2;

.field public final i:Lp30;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/4 v0, 0x3

    .line 4
    sget-object v1, Lwi0;->Z:Lwi0;

    .line 5
    .line 6
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 7
    .line 8
    .line 9
    move-result-wide v2

    .line 10
    sput-wide v2, Lpv;->j:J

    .line 11
    .line 12
    const/4 v0, 0x2

    .line 13
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    sput-wide v0, Lpv;->k:J

    .line 18
    .line 19
    return-void
.end method

.method public constructor <init>(Lmj3;Lzp;Lvp;Laq;Leq;Leu2;Ltt;Lbx2;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lpv;->a:Lmj3;

    .line 23
    .line 24
    iput-object p2, p0, Lpv;->b:Lzp;

    .line 25
    .line 26
    iput-object p3, p0, Lpv;->c:Lvp;

    .line 27
    .line 28
    iput-object p4, p0, Lpv;->d:Laq;

    .line 29
    .line 30
    iput-object p5, p0, Lpv;->e:Leq;

    .line 31
    .line 32
    iput-object p6, p0, Lpv;->f:Leu2;

    .line 33
    .line 34
    iput-object p7, p0, Lpv;->g:Ltt;

    .line 35
    .line 36
    iput-object p8, p0, Lpv;->h:Lbx2;

    .line 37
    .line 38
    new-instance p1, Lp30;

    .line 39
    .line 40
    invoke-direct {p1}, Lp30;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lpv;->i:Lp30;

    .line 44
    .line 45
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/String;IJLcp;Lmc;Ls60;)Ljava/lang/Object;
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p7

    .line 6
    .line 7
    instance-of v3, v2, Liv;

    .line 8
    .line 9
    if-eqz v3, :cond_0

    .line 10
    .line 11
    move-object v3, v2

    .line 12
    check-cast v3, Liv;

    .line 13
    .line 14
    iget v4, v3, Liv;->d0:I

    .line 15
    .line 16
    const/high16 v5, -0x80000000

    .line 17
    .line 18
    and-int v6, v4, v5

    .line 19
    .line 20
    if-eqz v6, :cond_0

    .line 21
    .line 22
    sub-int/2addr v4, v5

    .line 23
    iput v4, v3, Liv;->d0:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    new-instance v3, Liv;

    .line 27
    .line 28
    invoke-direct {v3, v0, v2}, Liv;-><init>(Lpv;Ls60;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object v2, v3, Liv;->b0:Ljava/lang/Object;

    .line 32
    .line 33
    iget v4, v3, Liv;->d0:I

    .line 34
    .line 35
    const/4 v5, 0x2

    .line 36
    const/4 v6, 0x1

    .line 37
    const/4 v7, 0x0

    .line 38
    sget-object v8, Lq70;->W:Lq70;

    .line 39
    .line 40
    if-eqz v4, :cond_3

    .line 41
    .line 42
    if-eq v4, v6, :cond_2

    .line 43
    .line 44
    if-ne v4, v5, :cond_1

    .line 45
    .line 46
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    return-object v2

    .line 50
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 51
    .line 52
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    return-object v7

    .line 56
    :cond_2
    iget-wide v9, v3, Liv;->a0:J

    .line 57
    .line 58
    iget v1, v3, Liv;->Z:I

    .line 59
    .line 60
    iget-object v4, v3, Liv;->Y:Lmc;

    .line 61
    .line 62
    iget-object v11, v3, Liv;->X:Lcp;

    .line 63
    .line 64
    iget-object v12, v3, Liv;->W:Ljava/lang/String;

    .line 65
    .line 66
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    move/from16 v16, v1

    .line 70
    .line 71
    move-wide/from16 v17, v9

    .line 72
    .line 73
    move-object/from16 v21, v11

    .line 74
    .line 75
    move-object v14, v12

    .line 76
    :goto_1
    move-object/from16 v25, v4

    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_3
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    iput-object v1, v3, Liv;->W:Ljava/lang/String;

    .line 83
    .line 84
    move-object/from16 v2, p5

    .line 85
    .line 86
    iput-object v2, v3, Liv;->X:Lcp;

    .line 87
    .line 88
    move-object/from16 v4, p6

    .line 89
    .line 90
    iput-object v4, v3, Liv;->Y:Lmc;

    .line 91
    .line 92
    move/from16 v9, p2

    .line 93
    .line 94
    iput v9, v3, Liv;->Z:I

    .line 95
    .line 96
    move-wide/from16 v10, p3

    .line 97
    .line 98
    iput-wide v10, v3, Liv;->a0:J

    .line 99
    .line 100
    iput v6, v3, Liv;->d0:I

    .line 101
    .line 102
    iget-object v12, v0, Lpv;->b:Lzp;

    .line 103
    .line 104
    invoke-virtual {v12, v1, v3}, Lzp;->e(Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v12

    .line 108
    if-eq v12, v8, :cond_4

    .line 109
    .line 110
    move-object v14, v1

    .line 111
    move-object/from16 v21, v2

    .line 112
    .line 113
    move/from16 v16, v9

    .line 114
    .line 115
    move-wide/from16 v17, v10

    .line 116
    .line 117
    move-object v2, v12

    .line 118
    goto :goto_1

    .line 119
    :goto_2
    move-object v15, v2

    .line 120
    check-cast v15, Lot;

    .line 121
    .line 122
    new-instance v13, Lb5;

    .line 123
    .line 124
    iget-object v1, v0, Lpv;->g:Ltt;

    .line 125
    .line 126
    iget-object v2, v1, Ltt;->a:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 127
    .line 128
    iget-object v1, v1, Ltt;->b:Lmj3;

    .line 129
    .line 130
    iget-object v4, v0, Lpv;->f:Leu2;

    .line 131
    .line 132
    iget-object v9, v0, Lpv;->c:Lvp;

    .line 133
    .line 134
    iget-object v10, v0, Lpv;->d:Laq;

    .line 135
    .line 136
    iget-object v11, v0, Lpv;->e:Leq;

    .line 137
    .line 138
    iget-object v12, v0, Lpv;->h:Lbx2;

    .line 139
    .line 140
    move-object/from16 v27, v1

    .line 141
    .line 142
    move-object/from16 v26, v2

    .line 143
    .line 144
    move-object/from16 v19, v4

    .line 145
    .line 146
    move-object/from16 v20, v9

    .line 147
    .line 148
    move-object/from16 v22, v10

    .line 149
    .line 150
    move-object/from16 v23, v11

    .line 151
    .line 152
    move-object/from16 v24, v12

    .line 153
    .line 154
    invoke-direct/range {v13 .. v27}, Lb5;-><init>(Ljava/lang/String;Lot;IJLeu2;Lvp;Lcp;Laq;Leq;Lbx2;Lmc;Landroid/hardware/camera2/CameraDevice$StateCallback;Lmj3;)V

    .line 155
    .line 156
    .line 157
    move/from16 v9, v16

    .line 158
    .line 159
    move-wide/from16 v10, v17

    .line 160
    .line 161
    new-instance v1, Lov;

    .line 162
    .line 163
    invoke-direct {v1, v0, v14, v13, v7}, Lov;-><init>(Lpv;Ljava/lang/String;Lb5;Lq60;)V

    .line 164
    .line 165
    .line 166
    iput-object v7, v3, Liv;->W:Ljava/lang/String;

    .line 167
    .line 168
    iput-object v7, v3, Liv;->X:Lcp;

    .line 169
    .line 170
    iput-object v7, v3, Liv;->Y:Lmc;

    .line 171
    .line 172
    iput v9, v3, Liv;->Z:I

    .line 173
    .line 174
    iput-wide v10, v3, Liv;->a0:J

    .line 175
    .line 176
    iput v5, v3, Liv;->d0:I

    .line 177
    .line 178
    new-instance v0, Lhr2;

    .line 179
    .line 180
    invoke-interface {v3}, Lq60;->getContext()Lg70;

    .line 181
    .line 182
    .line 183
    move-result-object v2

    .line 184
    invoke-direct {v0, v3, v2}, Lmi2;-><init>(Lq60;Lg70;)V

    .line 185
    .line 186
    .line 187
    invoke-static {v0, v6, v0, v1}, Lez3;->c(Lmi2;ZLjava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v0

    .line 191
    if-ne v0, v8, :cond_5

    .line 192
    .line 193
    :cond_4
    return-object v8

    .line 194
    :cond_5
    return-object v0
.end method
