.class public final Lao2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:F

.field public b:F

.field public c:Z

.field public final d:La93;

.field public e:Z

.field public f:F

.field public g:F

.field public h:J

.field public i:F

.field public final j:Ljava/util/ArrayList;

.field public final k:Ljava/util/ArrayList;

.field public l:Lbo2;

.field public m:F


# direct methods
.method public constructor <init>(Lht0;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lao2;->a:F

    .line 6
    .line 7
    const v0, 0x7f7fffff    # Float.MAX_VALUE

    .line 8
    .line 9
    .line 10
    iput v0, p0, Lao2;->b:F

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    iput-boolean v1, p0, Lao2;->c:Z

    .line 14
    .line 15
    iput-boolean v1, p0, Lao2;->e:Z

    .line 16
    .line 17
    iput v0, p0, Lao2;->f:F

    .line 18
    .line 19
    const v1, -0x800001

    .line 20
    .line 21
    .line 22
    iput v1, p0, Lao2;->g:F

    .line 23
    .line 24
    const-wide/16 v1, 0x0

    .line 25
    .line 26
    iput-wide v1, p0, Lao2;->h:J

    .line 27
    .line 28
    new-instance v1, Ljava/util/ArrayList;

    .line 29
    .line 30
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 31
    .line 32
    .line 33
    iput-object v1, p0, Lao2;->j:Ljava/util/ArrayList;

    .line 34
    .line 35
    new-instance v1, Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 38
    .line 39
    .line 40
    iput-object v1, p0, Lao2;->k:Ljava/util/ArrayList;

    .line 41
    .line 42
    new-instance v1, La93;

    .line 43
    .line 44
    const/16 v2, 0xd

    .line 45
    .line 46
    invoke-direct {v1, p1, v2}, La93;-><init>(Ljava/lang/Object;B)V

    .line 47
    .line 48
    .line 49
    iput-object v1, p0, Lao2;->d:La93;

    .line 50
    .line 51
    const/high16 p1, 0x3f800000    # 1.0f

    .line 52
    .line 53
    iput p1, p0, Lao2;->i:F

    .line 54
    .line 55
    const/4 p1, 0x0

    .line 56
    iput-object p1, p0, Lao2;->l:Lbo2;

    .line 57
    .line 58
    iput v0, p0, Lao2;->m:F

    .line 59
    .line 60
    return-void
.end method


# virtual methods
.method public final a(F)V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lao2;->e:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lao2;->m:F

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object v0, p0, Lao2;->l:Lbo2;

    .line 9
    .line 10
    if-nez v0, :cond_1

    .line 11
    .line 12
    new-instance v0, Lbo2;

    .line 13
    .line 14
    invoke-direct {v0, p1}, Lbo2;-><init>(F)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lao2;->l:Lbo2;

    .line 18
    .line 19
    :cond_1
    float-to-double v1, p1

    .line 20
    iput-wide v1, v0, Lbo2;->i:D

    .line 21
    .line 22
    double-to-float p1, v1

    .line 23
    float-to-double v1, p1

    .line 24
    iget p1, p0, Lao2;->f:F

    .line 25
    .line 26
    float-to-double v3, p1

    .line 27
    cmpl-double p1, v1, v3

    .line 28
    .line 29
    if-gtz p1, :cond_a

    .line 30
    .line 31
    iget p1, p0, Lao2;->g:F

    .line 32
    .line 33
    float-to-double v3, p1

    .line 34
    cmpg-double p1, v1, v3

    .line 35
    .line 36
    if-ltz p1, :cond_9

    .line 37
    .line 38
    iget p1, p0, Lao2;->i:F

    .line 39
    .line 40
    const/high16 v1, 0x3f400000    # 0.75f

    .line 41
    .line 42
    mul-float/2addr p1, v1

    .line 43
    float-to-double v1, p1

    .line 44
    invoke-static {v1, v2}, Ljava/lang/Math;->abs(D)D

    .line 45
    .line 46
    .line 47
    move-result-wide v1

    .line 48
    iput-wide v1, v0, Lbo2;->d:D

    .line 49
    .line 50
    const-wide v3, 0x404f400000000000L    # 62.5

    .line 51
    .line 52
    .line 53
    .line 54
    .line 55
    mul-double/2addr v1, v3

    .line 56
    iput-wide v1, v0, Lbo2;->e:D

    .line 57
    .line 58
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    if-ne p1, v0, :cond_8

    .line 67
    .line 68
    iget-boolean p1, p0, Lao2;->e:Z

    .line 69
    .line 70
    if-nez p1, :cond_7

    .line 71
    .line 72
    if-nez p1, :cond_7

    .line 73
    .line 74
    const/4 p1, 0x1

    .line 75
    iput-boolean p1, p0, Lao2;->e:Z

    .line 76
    .line 77
    iget-boolean p1, p0, Lao2;->c:Z

    .line 78
    .line 79
    if-nez p1, :cond_2

    .line 80
    .line 81
    iget-object p1, p0, Lao2;->d:La93;

    .line 82
    .line 83
    iget-object p1, p1, La93;->X:Ljava/lang/Object;

    .line 84
    .line 85
    check-cast p1, Lht0;

    .line 86
    .line 87
    iget p1, p1, Lht0;->a:F

    .line 88
    .line 89
    iput p1, p0, Lao2;->b:F

    .line 90
    .line 91
    :cond_2
    iget p1, p0, Lao2;->b:F

    .line 92
    .line 93
    iget v0, p0, Lao2;->f:F

    .line 94
    .line 95
    cmpl-float v0, p1, v0

    .line 96
    .line 97
    if-gtz v0, :cond_6

    .line 98
    .line 99
    iget v0, p0, Lao2;->g:F

    .line 100
    .line 101
    cmpg-float p1, p1, v0

    .line 102
    .line 103
    if-ltz p1, :cond_6

    .line 104
    .line 105
    sget-object p1, Lr6;->f:Ljava/lang/ThreadLocal;

    .line 106
    .line 107
    invoke-virtual {p1}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    if-nez v0, :cond_3

    .line 112
    .line 113
    new-instance v0, Lr6;

    .line 114
    .line 115
    invoke-direct {v0}, Lr6;-><init>()V

    .line 116
    .line 117
    .line 118
    invoke-virtual {p1, v0}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    :cond_3
    invoke-virtual {p1}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    check-cast p1, Lr6;

    .line 126
    .line 127
    iget-object v0, p1, Lr6;->b:Ljava/util/ArrayList;

    .line 128
    .line 129
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 130
    .line 131
    .line 132
    move-result v1

    .line 133
    if-nez v1, :cond_5

    .line 134
    .line 135
    iget-object v1, p1, Lr6;->d:Lag3;

    .line 136
    .line 137
    if-nez v1, :cond_4

    .line 138
    .line 139
    new-instance v1, Lag3;

    .line 140
    .line 141
    iget-object v2, p1, Lr6;->c:Leo2;

    .line 142
    .line 143
    invoke-direct {v1, v2}, Lag3;-><init>(Leo2;)V

    .line 144
    .line 145
    .line 146
    iput-object v1, p1, Lr6;->d:Lag3;

    .line 147
    .line 148
    :cond_4
    iget-object p1, v1, Lag3;->Y:Ljava/lang/Object;

    .line 149
    .line 150
    check-cast p1, Landroid/view/Choreographer;

    .line 151
    .line 152
    iget-object v1, v1, Lag3;->Z:Ljava/lang/Object;

    .line 153
    .line 154
    check-cast v1, Lq6;

    .line 155
    .line 156
    invoke-virtual {p1, v1}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 157
    .line 158
    .line 159
    :cond_5
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result p1

    .line 163
    if-nez p1, :cond_7

    .line 164
    .line 165
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    return-void

    .line 169
    :cond_6
    const-string p0, "Starting value need to be in between min value and max value"

    .line 170
    .line 171
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    :cond_7
    return-void

    .line 175
    :cond_8
    new-instance p0, Landroid/util/AndroidRuntimeException;

    .line 176
    .line 177
    const-string p1, "Animations may only be started on the main thread"

    .line 178
    .line 179
    invoke-direct {p0, p1}, Landroid/util/AndroidRuntimeException;-><init>(Ljava/lang/String;)V

    .line 180
    .line 181
    .line 182
    throw p0

    .line 183
    :cond_9
    const-string p0, "Final position of the spring cannot be less than the min value."

    .line 184
    .line 185
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    return-void

    .line 189
    :cond_a
    const-string p0, "Final position of the spring cannot be greater than the max value."

    .line 190
    .line 191
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    return-void
.end method

.method public final b(F)V
    .locals 7

    .line 1
    iget-object v0, p0, Lao2;->d:La93;

    .line 2
    .line 3
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Lht0;

    .line 6
    .line 7
    iput p1, v0, Lht0;->a:F

    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    :goto_0
    iget-object v0, p0, Lao2;->k:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-ge p1, v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Lcz2;

    .line 29
    .line 30
    iget v1, p0, Lao2;->b:F

    .line 31
    .line 32
    iget-object v2, v0, Lcz2;->h:Lkz2;

    .line 33
    .line 34
    iget-wide v3, v2, Lez2;->r0:J

    .line 35
    .line 36
    const-wide/16 v5, 0x1

    .line 37
    .line 38
    add-long/2addr v3, v5

    .line 39
    float-to-double v5, v1

    .line 40
    invoke-static {v5, v6}, Ljava/lang/Math;->round(D)J

    .line 41
    .line 42
    .line 43
    move-result-wide v5

    .line 44
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->min(JJ)J

    .line 45
    .line 46
    .line 47
    move-result-wide v3

    .line 48
    const-wide/16 v5, -0x1

    .line 49
    .line 50
    invoke-static {v5, v6, v3, v4}, Ljava/lang/Math;->max(JJ)J

    .line 51
    .line 52
    .line 53
    move-result-wide v3

    .line 54
    iget-wide v5, v0, Lcz2;->a:J

    .line 55
    .line 56
    invoke-virtual {v2, v3, v4, v5, v6}, Lkz2;->E(JJ)V

    .line 57
    .line 58
    .line 59
    iput-wide v3, v0, Lcz2;->a:J

    .line 60
    .line 61
    :cond_0
    add-int/lit8 p1, p1, 0x1

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    add-int/lit8 p0, p0, -0x1

    .line 69
    .line 70
    :goto_1
    if-ltz p0, :cond_3

    .line 71
    .line 72
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    if-nez p1, :cond_2

    .line 77
    .line 78
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    :cond_2
    add-int/lit8 p0, p0, -0x1

    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_3
    return-void
.end method
