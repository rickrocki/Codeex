.class public final Lnn0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lpn0;

.field public X:I

.field public Y:Lqn0;

.field public Z:Lv23;


# direct methods
.method public constructor <init>(Lpn0;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lnn0;->W:Lpn0;

    .line 8
    .line 9
    new-instance v0, Lqn0;

    .line 10
    .line 11
    iget-boolean v1, p1, Lpn0;->d:Z

    .line 12
    .line 13
    iget v2, p0, Lnn0;->X:I

    .line 14
    .line 15
    iget-object v3, p1, Lpn0;->c:Landroid/util/Range;

    .line 16
    .line 17
    iget-object p1, p1, Lpn0;->e:Landroid/util/Rational;

    .line 18
    .line 19
    invoke-direct {v0, v1, v2, v3, p1}, Lqn0;-><init>(ZILandroid/util/Range;Landroid/util/Rational;)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lnn0;->Y:Lqn0;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final a(IZ)Lp30;
    .locals 6

    .line 1
    iget-object v0, p0, Lnn0;->W:Lpn0;

    .line 2
    .line 3
    iget-boolean v1, v0, Lpn0;->d:Z

    .line 4
    .line 5
    iget-object v2, v0, Lpn0;->c:Landroid/util/Range;

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 10
    .line 11
    const-string p1, "ExposureCompensation is not supported"

    .line 12
    .line 13
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    new-instance p1, Lp30;

    .line 17
    .line 18
    invoke-direct {p1}, Lp30;-><init>()V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 22
    .line 23
    .line 24
    return-object p1

    .line 25
    :cond_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v2, v1}, Landroid/util/Range;->contains(Ljava/lang/Comparable;)Z

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-nez v1, :cond_1

    .line 34
    .line 35
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 36
    .line 37
    invoke-virtual {v2}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    invoke-virtual {v2}, Landroid/util/Range;->getLower()Ljava/lang/Comparable;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    new-instance v1, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    const-string v2, "Requested ExposureCompensation "

    .line 48
    .line 49
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string p1, " is not within valid range ["

    .line 56
    .line 57
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string p1, " .. "

    .line 64
    .line 65
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string p1, "]"

    .line 72
    .line 73
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    new-instance p1, Lp30;

    .line 84
    .line 85
    invoke-direct {p1}, Lp30;-><init>()V

    .line 86
    .line 87
    .line 88
    invoke-virtual {p1, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 89
    .line 90
    .line 91
    return-object p1

    .line 92
    :cond_1
    iget-object v1, p0, Lnn0;->Z:Lv23;

    .line 93
    .line 94
    if-eqz v1, :cond_5

    .line 95
    .line 96
    iput p1, p0, Lnn0;->X:I

    .line 97
    .line 98
    iget-object v2, p0, Lnn0;->Y:Lqn0;

    .line 99
    .line 100
    iget-boolean v3, v2, Lqn0;->a:Z

    .line 101
    .line 102
    iget-object v4, v2, Lqn0;->c:Landroid/util/Range;

    .line 103
    .line 104
    iget-object v2, v2, Lqn0;->d:Landroid/util/Rational;

    .line 105
    .line 106
    new-instance v5, Lqn0;

    .line 107
    .line 108
    invoke-direct {v5, v3, p1, v4, v2}, Lqn0;-><init>(ZILandroid/util/Range;Landroid/util/Rational;)V

    .line 109
    .line 110
    .line 111
    iput-object v5, p0, Lnn0;->Y:Lqn0;

    .line 112
    .line 113
    iget-object p0, v0, Lpn0;->b:Lm30;

    .line 114
    .line 115
    new-instance v2, Lp30;

    .line 116
    .line 117
    invoke-direct {v2}, Lp30;-><init>()V

    .line 118
    .line 119
    .line 120
    iget-object v3, v0, Lpn0;->f:Lp30;

    .line 121
    .line 122
    if-eqz v3, :cond_3

    .line 123
    .line 124
    if-eqz p2, :cond_2

    .line 125
    .line 126
    const-string p2, "Cancelled by another setExposureCompensationIndex()"

    .line 127
    .line 128
    invoke-static {v3, p2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    goto :goto_0

    .line 132
    :cond_2
    invoke-static {v2, v3}, Lpy3;->e(Lad0;Lp30;)V

    .line 133
    .line 134
    .line 135
    :cond_3
    :goto_0
    iput-object v2, v0, Lpn0;->f:Lp30;

    .line 136
    .line 137
    iget-object p2, v0, Lpn0;->g:Lon0;

    .line 138
    .line 139
    if-eqz p2, :cond_4

    .line 140
    .line 141
    invoke-virtual {p0, p2}, Lm30;->b(Lfd2;)V

    .line 142
    .line 143
    .line 144
    const/4 p2, 0x0

    .line 145
    iput-object p2, v0, Lpn0;->g:Lon0;

    .line 146
    .line 147
    :cond_4
    sget-object p2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_EXPOSURE_COMPENSATION:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 148
    .line 149
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 150
    .line 151
    .line 152
    move-result-object v3

    .line 153
    invoke-static {p2, v3}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 154
    .line 155
    .line 156
    move-result-object p2

    .line 157
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 158
    .line 159
    .line 160
    sget-object v3, Lt23;->b:La50;

    .line 161
    .line 162
    invoke-interface {v1, p2, v3}, Lv23;->j(Ljava/util/Map;La50;)Lad0;

    .line 163
    .line 164
    .line 165
    new-instance p2, Lon0;

    .line 166
    .line 167
    invoke-direct {p2, p1, v2}, Lon0;-><init>(ILp30;)V

    .line 168
    .line 169
    .line 170
    iget-object p1, v0, Lpn0;->a:Ly33;

    .line 171
    .line 172
    iget-object p1, p1, Ly33;->d:Lx33;

    .line 173
    .line 174
    invoke-virtual {p0, p2, p1}, Lm30;->a(Lfd2;Ljava/util/concurrent/Executor;)V

    .line 175
    .line 176
    .line 177
    new-instance p0, Lpj;

    .line 178
    .line 179
    const/4 p1, 0x5

    .line 180
    invoke-direct {p0, v0, p2, p1}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v2, p0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 184
    .line 185
    .line 186
    iput-object p2, v0, Lpn0;->g:Lon0;

    .line 187
    .line 188
    return-object v2

    .line 189
    :cond_5
    new-instance p0, Ljr;

    .line 190
    .line 191
    const-string p1, "Camera is not active."

    .line 192
    .line 193
    const/4 p2, 0x0

    .line 194
    invoke-direct {p0, p1, p2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 195
    .line 196
    .line 197
    iget-object p1, v0, Lpn0;->f:Lp30;

    .line 198
    .line 199
    if-eqz p1, :cond_6

    .line 200
    .line 201
    invoke-virtual {p1, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 202
    .line 203
    .line 204
    :cond_6
    new-instance p1, Lp30;

    .line 205
    .line 206
    invoke-direct {p1}, Lp30;-><init>()V

    .line 207
    .line 208
    .line 209
    invoke-virtual {p1, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 210
    .line 211
    .line 212
    return-object p1
.end method

.method public final b(Lv23;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lnn0;->Z:Lv23;

    .line 2
    .line 3
    iget p1, p0, Lnn0;->X:I

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, p1, v0}, Lnn0;->a(IZ)Lp30;

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final reset()V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    iput v0, p0, Lnn0;->X:I

    .line 3
    .line 4
    iget-object v1, p0, Lnn0;->Y:Lqn0;

    .line 5
    .line 6
    iget-boolean v2, v1, Lqn0;->a:Z

    .line 7
    .line 8
    iget-object v3, v1, Lqn0;->c:Landroid/util/Range;

    .line 9
    .line 10
    iget-object v1, v1, Lqn0;->d:Landroid/util/Rational;

    .line 11
    .line 12
    new-instance v4, Lqn0;

    .line 13
    .line 14
    invoke-direct {v4, v2, v0, v3, v1}, Lqn0;-><init>(ZILandroid/util/Range;Landroid/util/Rational;)V

    .line 15
    .line 16
    .line 17
    iput-object v4, p0, Lnn0;->Y:Lqn0;

    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    invoke-virtual {p0, v0, v1}, Lnn0;->a(IZ)Lp30;

    .line 21
    .line 22
    .line 23
    return-void
.end method
