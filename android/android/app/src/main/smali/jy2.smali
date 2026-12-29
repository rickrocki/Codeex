.class public final Ljy2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkr2;


# instance fields
.field public W:Ljava/lang/Object;

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;

.field public b0:Ljava/lang/Object;

.field public c0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lgt;Ljava/util/HashSet;)V
    .locals 6

    .line 1
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ldt;->H()Landroid/graphics/Rect;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-static {v0}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    new-instance v1, Las2;

    .line 18
    .line 19
    invoke-direct {v1, p1, v0}, Las2;-><init>(Ldt;Landroid/util/Size;)V

    .line 20
    .line 21
    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    new-instance v2, Ljava/util/HashMap;

    .line 26
    .line 27
    invoke-direct {v2}, Ljava/util/HashMap;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object v2, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 31
    .line 32
    iput-object v0, p0, Ljy2;->W:Ljava/lang/Object;

    .line 33
    .line 34
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    int-to-double v2, v2

    .line 39
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    int-to-double v4, v4

    .line 44
    div-double/2addr v2, v4

    .line 45
    const-wide v4, 0x3ff8a2345cc04426L    # 1.539600717839002

    .line 46
    .line 47
    .line 48
    .line 49
    .line 50
    cmpl-double v2, v2, v4

    .line 51
    .line 52
    if-lez v2, :cond_0

    .line 53
    .line 54
    sget-object v2, Llb;->c:Landroid/util/Rational;

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_0
    sget-object v2, Llb;->a:Landroid/util/Rational;

    .line 58
    .line 59
    :goto_0
    new-instance v3, Ljava/lang/StringBuilder;

    .line 60
    .line 61
    const-string v4, "The closer aspect ratio to the sensor size ("

    .line 62
    .line 63
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v0, ") is "

    .line 70
    .line 71
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v0, "."

    .line 78
    .line 79
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    const-string v3, "ResolutionsMerger"

    .line 87
    .line 88
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    iput-object v2, p0, Ljy2;->X:Ljava/lang/Object;

    .line 92
    .line 93
    sget-object v0, Llb;->a:Landroid/util/Rational;

    .line 94
    .line 95
    invoke-virtual {v2, v0}, Landroid/util/Rational;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-eqz v3, :cond_1

    .line 100
    .line 101
    sget-object v0, Llb;->c:Landroid/util/Rational;

    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_1
    sget-object v3, Llb;->c:Landroid/util/Rational;

    .line 105
    .line 106
    invoke-virtual {v2, v3}, Landroid/util/Rational;->equals(Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    move-result v3

    .line 110
    if-eqz v3, :cond_2

    .line 111
    .line 112
    :goto_1
    iput-object v0, p0, Ljy2;->Y:Ljava/lang/Object;

    .line 113
    .line 114
    iput-object p1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 115
    .line 116
    iput-object p2, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 117
    .line 118
    iput-object v1, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 119
    .line 120
    return-void

    .line 121
    :cond_2
    const-string p0, "Invalid sensor aspect-ratio: "

    .line 122
    .line 123
    invoke-static {v2, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    const/4 p0, 0x0

    .line 127
    throw p0
.end method

.method public static c(Landroid/util/Size;Landroid/util/Size;)Landroid/graphics/Rect;
    .locals 4

    .line 1
    invoke-static {p1}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-static {p0}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1}, Landroid/util/Rational;->floatValue()F

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-virtual {p0}, Landroid/util/Rational;->floatValue()F

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    cmpl-float v2, v2, v3

    .line 26
    .line 27
    const/4 v3, 0x0

    .line 28
    if-nez v2, :cond_0

    .line 29
    .line 30
    new-instance p0, Landroid/graphics/RectF;

    .line 31
    .line 32
    int-to-float p1, v0

    .line 33
    int-to-float v0, v1

    .line 34
    invoke-direct {p0, v3, v3, p1, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 35
    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_0
    invoke-virtual {p1}, Landroid/util/Rational;->floatValue()F

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    invoke-virtual {p0}, Landroid/util/Rational;->floatValue()F

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    cmpl-float p0, v2, p0

    .line 47
    .line 48
    const/high16 v2, 0x40000000    # 2.0f

    .line 49
    .line 50
    if-lez p0, :cond_1

    .line 51
    .line 52
    int-to-float p0, v0

    .line 53
    invoke-virtual {p1}, Landroid/util/Rational;->floatValue()F

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    div-float p1, p0, p1

    .line 58
    .line 59
    int-to-float v0, v1

    .line 60
    sub-float/2addr v0, p1

    .line 61
    div-float/2addr v0, v2

    .line 62
    new-instance v1, Landroid/graphics/RectF;

    .line 63
    .line 64
    add-float/2addr p1, v0

    .line 65
    invoke-direct {v1, v3, v0, p0, p1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 66
    .line 67
    .line 68
    :goto_0
    move-object p0, v1

    .line 69
    goto :goto_1

    .line 70
    :cond_1
    int-to-float p0, v1

    .line 71
    invoke-virtual {p1}, Landroid/util/Rational;->floatValue()F

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    mul-float/2addr p1, p0

    .line 76
    int-to-float v0, v0

    .line 77
    sub-float/2addr v0, p1

    .line 78
    div-float/2addr v0, v2

    .line 79
    new-instance v1, Landroid/graphics/RectF;

    .line 80
    .line 81
    add-float/2addr p1, v0

    .line 82
    invoke-direct {v1, v0, v3, p1, p0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 83
    .line 84
    .line 85
    goto :goto_0

    .line 86
    :goto_1
    new-instance p1, Landroid/graphics/Rect;

    .line 87
    .line 88
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 89
    .line 90
    .line 91
    invoke-virtual {p0, p1}, Landroid/graphics/RectF;->round(Landroid/graphics/Rect;)V

    .line 92
    .line 93
    .line 94
    return-object p1
.end method

.method public static f(Landroid/util/Size;Landroid/util/Size;)Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-gt v0, v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-gt p0, p1, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x1

    .line 24
    return p0
.end method

.method public static l(Landroid/util/Size;)Landroid/util/Rational;
    .locals 2

    .line 1
    new-instance v0, Landroid/util/Rational;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    invoke-direct {v0, v1, p0}, Landroid/util/Rational;-><init>(II)V

    .line 12
    .line 13
    .line 14
    return-object v0
.end method


# virtual methods
.method public final a()Lrd;
    .locals 11

    .line 1
    iget-object v0, p0, Ljy2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-string v0, " mimeType"

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const-string v0, ""

    .line 11
    .line 12
    :goto_0
    iget-object v1, p0, Ljy2;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Ljx2;

    .line 15
    .line 16
    if-nez v1, :cond_1

    .line 17
    .line 18
    const-string v1, " inputTimebase"

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :cond_1
    iget-object v1, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v1, Ljava/lang/Integer;

    .line 27
    .line 28
    if-nez v1, :cond_2

    .line 29
    .line 30
    const-string v1, " bitrate"

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    :cond_2
    iget-object v1, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v1, Ljava/lang/Integer;

    .line 39
    .line 40
    if-nez v1, :cond_3

    .line 41
    .line 42
    const-string v1, " captureSampleRate"

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    :cond_3
    iget-object v1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v1, Ljava/lang/Integer;

    .line 51
    .line 52
    if-nez v1, :cond_4

    .line 53
    .line 54
    const-string v1, " encodeSampleRate"

    .line 55
    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    :cond_4
    iget-object v1, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast v1, Ljava/lang/Integer;

    .line 63
    .line 64
    if-nez v1, :cond_5

    .line 65
    .line 66
    const-string v1, " channelCount"

    .line 67
    .line 68
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    :cond_5
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    const/4 v2, 0x0

    .line 77
    if-eqz v1, :cond_7

    .line 78
    .line 79
    new-instance v3, Lrd;

    .line 80
    .line 81
    iget-object v0, p0, Ljy2;->W:Ljava/lang/Object;

    .line 82
    .line 83
    move-object v4, v0

    .line 84
    check-cast v4, Ljava/lang/String;

    .line 85
    .line 86
    iget-object v0, p0, Ljy2;->X:Ljava/lang/Object;

    .line 87
    .line 88
    check-cast v0, Ljava/lang/Integer;

    .line 89
    .line 90
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    iget-object v0, p0, Ljy2;->Y:Ljava/lang/Object;

    .line 95
    .line 96
    move-object v6, v0

    .line 97
    check-cast v6, Ljx2;

    .line 98
    .line 99
    iget-object v0, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 100
    .line 101
    check-cast v0, Ljava/lang/Integer;

    .line 102
    .line 103
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 104
    .line 105
    .line 106
    move-result v7

    .line 107
    iget-object v0, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 108
    .line 109
    check-cast v0, Ljava/lang/Integer;

    .line 110
    .line 111
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 112
    .line 113
    .line 114
    move-result v8

    .line 115
    iget-object v0, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 116
    .line 117
    check-cast v0, Ljava/lang/Integer;

    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 120
    .line 121
    .line 122
    move-result v9

    .line 123
    iget-object p0, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast p0, Ljava/lang/Integer;

    .line 126
    .line 127
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 128
    .line 129
    .line 130
    move-result v10

    .line 131
    invoke-direct/range {v3 .. v10}, Lrd;-><init>(Ljava/lang/String;ILjx2;IIII)V

    .line 132
    .line 133
    .line 134
    const-string p0, "audio/mp4a-latm"

    .line 135
    .line 136
    invoke-static {v4, p0}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result p0

    .line 140
    if-eqz p0, :cond_6

    .line 141
    .line 142
    const/4 p0, -0x1

    .line 143
    if-ne v5, p0, :cond_6

    .line 144
    .line 145
    const-string p0, "Encoder mime set to AAC, but no AAC profile was provided."

    .line 146
    .line 147
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    return-object v2

    .line 151
    :cond_6
    return-object v3

    .line 152
    :cond_7
    const-string p0, "Missing required properties:"

    .line 153
    .line 154
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 159
    .line 160
    .line 161
    return-object v2
.end method

.method public final b()Lqf;
    .locals 10

    .line 1
    iget-object v0, p0, Ljy2;->W:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/util/Size;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-string v0, " resolution"

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const-string v0, ""

    .line 11
    .line 12
    :goto_0
    iget-object v1, p0, Ljy2;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Landroid/util/Size;

    .line 15
    .line 16
    if-nez v1, :cond_1

    .line 17
    .line 18
    const-string v1, " originalConfiguredResolution"

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :cond_1
    iget-object v1, p0, Ljy2;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v1, Lzi0;

    .line 27
    .line 28
    if-nez v1, :cond_2

    .line 29
    .line 30
    const-string v1, " dynamicRange"

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    :cond_2
    iget-object v1, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v1, Ljava/lang/Integer;

    .line 39
    .line 40
    if-nez v1, :cond_3

    .line 41
    .line 42
    const-string v1, " sessionType"

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    :cond_3
    iget-object v1, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v1, Landroid/util/Range;

    .line 51
    .line 52
    if-nez v1, :cond_4

    .line 53
    .line 54
    const-string v1, " expectedFrameRateRange"

    .line 55
    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    :cond_4
    iget-object v1, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast v1, Ljava/lang/Boolean;

    .line 63
    .line 64
    if-nez v1, :cond_5

    .line 65
    .line 66
    const-string v1, " zslDisabled"

    .line 67
    .line 68
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    :cond_5
    invoke-virtual {v0}, Ljava/lang/String;->isEmpty()Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-eqz v1, :cond_6

    .line 77
    .line 78
    new-instance v2, Lqf;

    .line 79
    .line 80
    iget-object v0, p0, Ljy2;->W:Ljava/lang/Object;

    .line 81
    .line 82
    move-object v3, v0

    .line 83
    check-cast v3, Landroid/util/Size;

    .line 84
    .line 85
    iget-object v0, p0, Ljy2;->X:Ljava/lang/Object;

    .line 86
    .line 87
    move-object v4, v0

    .line 88
    check-cast v4, Landroid/util/Size;

    .line 89
    .line 90
    iget-object v0, p0, Ljy2;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    move-object v5, v0

    .line 93
    check-cast v5, Lzi0;

    .line 94
    .line 95
    iget-object v0, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v0, Ljava/lang/Integer;

    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 100
    .line 101
    .line 102
    move-result v6

    .line 103
    iget-object v0, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 104
    .line 105
    move-object v7, v0

    .line 106
    check-cast v7, Landroid/util/Range;

    .line 107
    .line 108
    iget-object v0, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 109
    .line 110
    move-object v8, v0

    .line 111
    check-cast v8, Lyp;

    .line 112
    .line 113
    iget-object p0, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 114
    .line 115
    check-cast p0, Ljava/lang/Boolean;

    .line 116
    .line 117
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 118
    .line 119
    .line 120
    move-result v9

    .line 121
    invoke-direct/range {v2 .. v9}, Lqf;-><init>(Landroid/util/Size;Landroid/util/Size;Lzi0;ILandroid/util/Range;Lyp;Z)V

    .line 122
    .line 123
    .line 124
    return-object v2

    .line 125
    :cond_6
    const-string p0, "Missing required properties:"

    .line 126
    .line 127
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    const/4 p0, 0x0

    .line 135
    return-object p0
.end method

.method public final d(Lm33;Landroid/graphics/Rect;IZ)Lo42;
    .locals 5

    .line 1
    invoke-static {p3}, Lwy2;->d(I)Z

    .line 2
    .line 3
    .line 4
    move-result p3

    .line 5
    if-eqz p3, :cond_0

    .line 6
    .line 7
    new-instance p3, Landroid/graphics/Rect;

    .line 8
    .line 9
    iget v0, p2, Landroid/graphics/Rect;->top:I

    .line 10
    .line 11
    iget v1, p2, Landroid/graphics/Rect;->left:I

    .line 12
    .line 13
    iget v2, p2, Landroid/graphics/Rect;->bottom:I

    .line 14
    .line 15
    iget p2, p2, Landroid/graphics/Rect;->right:I

    .line 16
    .line 17
    invoke-direct {p3, v0, v1, v2, p2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 18
    .line 19
    .line 20
    const/4 p2, 0x1

    .line 21
    move-object v4, p3

    .line 22
    move p3, p2

    .line 23
    move-object p2, v4

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 p3, 0x0

    .line 26
    :goto_0
    if-eqz p4, :cond_3

    .line 27
    .line 28
    invoke-static {p2}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 29
    .line 30
    .line 31
    move-result-object p4

    .line 32
    invoke-virtual {p0, p1}, Ljy2;->e(Lm33;)Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    if-eqz p1, :cond_2

    .line 45
    .line 46
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    check-cast p1, Landroid/util/Size;

    .line 51
    .line 52
    invoke-static {p1, p4}, Ljy2;->c(Landroid/util/Size;Landroid/util/Size;)Landroid/graphics/Rect;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-static {v0}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-static {v0, p4}, Ljy2;->f(Landroid/util/Size;Landroid/util/Size;)Z

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    if-nez v1, :cond_1

    .line 65
    .line 66
    invoke-static {p1, v0}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    goto :goto_1

    .line 71
    :cond_2
    invoke-static {p4, p4}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    :goto_1
    iget-object p1, p0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast p1, Landroid/util/Size;

    .line 78
    .line 79
    iget-object p0, p0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast p0, Landroid/util/Size;

    .line 82
    .line 83
    goto :goto_3

    .line 84
    :cond_3
    invoke-static {p2}, Lwy2;->g(Landroid/graphics/Rect;)Landroid/util/Size;

    .line 85
    .line 86
    .line 87
    move-result-object p2

    .line 88
    invoke-virtual {p0, p1}, Ljy2;->e(Lm33;)Ljava/util/List;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 93
    .line 94
    .line 95
    move-result-object p4

    .line 96
    :cond_4
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    if-eqz v0, :cond_6

    .line 101
    .line 102
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    check-cast v0, Landroid/util/Size;

    .line 107
    .line 108
    sget-object v1, Llb;->a:Landroid/util/Rational;

    .line 109
    .line 110
    sget-object v2, Ldn2;->c:Landroid/util/Size;

    .line 111
    .line 112
    invoke-static {p2, v1, v2}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 113
    .line 114
    .line 115
    move-result v3

    .line 116
    if-nez v3, :cond_5

    .line 117
    .line 118
    sget-object v1, Llb;->c:Landroid/util/Rational;

    .line 119
    .line 120
    invoke-static {p2, v1, v2}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 121
    .line 122
    .line 123
    move-result v2

    .line 124
    if-nez v2, :cond_5

    .line 125
    .line 126
    invoke-static {p2}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    :cond_5
    invoke-virtual {p0, v1, v0}, Ljy2;->g(Landroid/util/Rational;Landroid/util/Size;)Z

    .line 131
    .line 132
    .line 133
    move-result v1

    .line 134
    if-nez v1, :cond_4

    .line 135
    .line 136
    invoke-static {v0, p2}, Ljy2;->f(Landroid/util/Size;Landroid/util/Size;)Z

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-nez v1, :cond_4

    .line 141
    .line 142
    move-object p1, v0

    .line 143
    goto :goto_2

    .line 144
    :cond_6
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    :cond_7
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 149
    .line 150
    .line 151
    move-result p1

    .line 152
    if-eqz p1, :cond_8

    .line 153
    .line 154
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    check-cast p1, Landroid/util/Size;

    .line 159
    .line 160
    invoke-static {p1, p2}, Ljy2;->f(Landroid/util/Size;Landroid/util/Size;)Z

    .line 161
    .line 162
    .line 163
    move-result p4

    .line 164
    if-nez p4, :cond_7

    .line 165
    .line 166
    goto :goto_2

    .line 167
    :cond_8
    move-object p1, p2

    .line 168
    :goto_2
    invoke-static {p2, p1}, Ljy2;->c(Landroid/util/Size;Landroid/util/Size;)Landroid/graphics/Rect;

    .line 169
    .line 170
    .line 171
    move-result-object p2

    .line 172
    move-object p0, p1

    .line 173
    :goto_3
    new-instance p4, Lo42;

    .line 174
    .line 175
    invoke-direct {p4, p2, p0, p1}, Lo42;-><init>(Landroid/graphics/Rect;Landroid/util/Size;Landroid/util/Size;)V

    .line 176
    .line 177
    .line 178
    if-eqz p3, :cond_9

    .line 179
    .line 180
    new-instance p3, Lo42;

    .line 181
    .line 182
    new-instance p4, Landroid/graphics/Rect;

    .line 183
    .line 184
    iget v0, p2, Landroid/graphics/Rect;->top:I

    .line 185
    .line 186
    iget v1, p2, Landroid/graphics/Rect;->left:I

    .line 187
    .line 188
    iget v2, p2, Landroid/graphics/Rect;->bottom:I

    .line 189
    .line 190
    iget p2, p2, Landroid/graphics/Rect;->right:I

    .line 191
    .line 192
    invoke-direct {p4, v0, v1, v2, p2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 193
    .line 194
    .line 195
    new-instance p2, Landroid/util/Size;

    .line 196
    .line 197
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 198
    .line 199
    .line 200
    move-result v0

    .line 201
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 202
    .line 203
    .line 204
    move-result p0

    .line 205
    invoke-direct {p2, v0, p0}, Landroid/util/Size;-><init>(II)V

    .line 206
    .line 207
    .line 208
    invoke-direct {p3, p4, p2, p1}, Lo42;-><init>(Landroid/graphics/Rect;Landroid/util/Size;Landroid/util/Size;)V

    .line 209
    .line 210
    .line 211
    return-object p3

    .line 212
    :cond_9
    return-object p4
.end method

.method public final e(Lm33;)Ljava/util/List;
    .locals 9

    .line 1
    iget-object v0, p0, Ljy2;->c0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    iget-object v1, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/util/HashSet;

    .line 8
    .line 9
    invoke-virtual {v1, p1}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    if-eqz v1, :cond_7

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Ljava/util/List;

    .line 27
    .line 28
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_0
    iget-object p0, p0, Ljy2;->a0:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast p0, Las2;

    .line 35
    .line 36
    invoke-virtual {p0, p1}, Las2;->b(Lm33;)Ljava/util/List;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    new-instance v1, Ljava/util/HashMap;

    .line 41
    .line 42
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 43
    .line 44
    .line 45
    new-instance v3, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    :cond_1
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    if-eqz v4, :cond_6

    .line 59
    .line 60
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v4

    .line 64
    check-cast v4, Landroid/util/Size;

    .line 65
    .line 66
    invoke-virtual {v1}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 67
    .line 68
    .line 69
    move-result-object v5

    .line 70
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 71
    .line 72
    .line 73
    move-result-object v5

    .line 74
    :cond_2
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 75
    .line 76
    .line 77
    move-result v6

    .line 78
    if-eqz v6, :cond_3

    .line 79
    .line 80
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v6

    .line 84
    check-cast v6, Landroid/util/Rational;

    .line 85
    .line 86
    sget-object v7, Llb;->a:Landroid/util/Rational;

    .line 87
    .line 88
    sget-object v7, Ldn2;->c:Landroid/util/Size;

    .line 89
    .line 90
    invoke-static {v4, v6, v7}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 91
    .line 92
    .line 93
    move-result v7

    .line 94
    if-eqz v7, :cond_2

    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_3
    move-object v6, v2

    .line 98
    :goto_1
    if-eqz v6, :cond_4

    .line 99
    .line 100
    invoke-virtual {v1, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v5

    .line 104
    check-cast v5, Landroid/util/Size;

    .line 105
    .line 106
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 110
    .line 111
    .line 112
    move-result v7

    .line 113
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 114
    .line 115
    .line 116
    move-result v8

    .line 117
    if-gt v7, v8, :cond_1

    .line 118
    .line 119
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 120
    .line 121
    .line 122
    move-result v7

    .line 123
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 124
    .line 125
    .line 126
    move-result v8

    .line 127
    if-gt v7, v8, :cond_1

    .line 128
    .line 129
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 130
    .line 131
    .line 132
    move-result v7

    .line 133
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 134
    .line 135
    .line 136
    move-result v8

    .line 137
    if-ne v7, v8, :cond_5

    .line 138
    .line 139
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 140
    .line 141
    .line 142
    move-result v7

    .line 143
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 144
    .line 145
    .line 146
    move-result v5

    .line 147
    if-ne v7, v5, :cond_5

    .line 148
    .line 149
    goto :goto_0

    .line 150
    :cond_4
    invoke-static {v4}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 151
    .line 152
    .line 153
    move-result-object v6

    .line 154
    :cond_5
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 155
    .line 156
    .line 157
    invoke-virtual {v1, v6, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    goto :goto_0

    .line 161
    :cond_6
    invoke-virtual {v0, p1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    return-object v3

    .line 165
    :cond_7
    const-string p0, "Invalid child config: "

    .line 166
    .line 167
    invoke-static {p1, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    return-object v2
.end method

.method public final g(Landroid/util/Rational;Landroid/util/Size;)Z
    .locals 3

    .line 1
    iget-object p0, p0, Ljy2;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/util/Rational;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Landroid/util/Rational;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_2

    .line 10
    .line 11
    sget-object v0, Llb;->a:Landroid/util/Rational;

    .line 12
    .line 13
    sget-object v0, Ldn2;->c:Landroid/util/Size;

    .line 14
    .line 15
    invoke-static {p2, p1, v0}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_2

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/util/Rational;->floatValue()F

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    invoke-virtual {p1}, Landroid/util/Rational;->floatValue()F

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    sget-object v1, Llb;->a:Landroid/util/Rational;

    .line 30
    .line 31
    invoke-static {p2, v1, v0}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-nez v2, :cond_0

    .line 36
    .line 37
    sget-object v1, Llb;->c:Landroid/util/Rational;

    .line 38
    .line 39
    invoke-static {p2, v1, v0}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    if-nez v0, :cond_0

    .line 44
    .line 45
    invoke-static {p2}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    :cond_0
    invoke-virtual {v1}, Landroid/util/Rational;->floatValue()F

    .line 50
    .line 51
    .line 52
    move-result p2

    .line 53
    cmpl-float p0, p0, p1

    .line 54
    .line 55
    if-eqz p0, :cond_2

    .line 56
    .line 57
    cmpl-float v0, p1, p2

    .line 58
    .line 59
    if-eqz v0, :cond_2

    .line 60
    .line 61
    if-lez p0, :cond_1

    .line 62
    .line 63
    cmpg-float p0, p1, p2

    .line 64
    .line 65
    if-gez p0, :cond_2

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_1
    if-lez v0, :cond_2

    .line 69
    .line 70
    :goto_0
    const/4 p0, 0x1

    .line 71
    return p0

    .line 72
    :cond_2
    const/4 p0, 0x0

    .line 73
    return p0
.end method

.method public final get()Ljava/lang/Object;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Ljy2;->W:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Ljava/lang/String;

    .line 6
    .line 7
    iget-object v2, v0, Ljy2;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v2, Landroid/util/Size;

    .line 10
    .line 11
    iget-object v3, v0, Ljy2;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v3, Lje;

    .line 14
    .line 15
    sget-object v4, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 16
    .line 17
    iget-object v4, v0, Ljy2;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v4, Ld63;

    .line 20
    .line 21
    iget-object v5, v0, Ljy2;->c0:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v5, Landroid/util/Range;

    .line 24
    .line 25
    invoke-static {v4, v5}, Lm53;->b(Ld63;Landroid/util/Range;)Llx;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    iget v6, v5, Llx;->a:I

    .line 30
    .line 31
    iget v7, v5, Llx;->b:I

    .line 32
    .line 33
    const-string v8, "fps. Encode frame rate = "

    .line 34
    .line 35
    const-string v9, "fps."

    .line 36
    .line 37
    const-string v10, "Resolved VIDEO frame rates: Capture frame rate = "

    .line 38
    .line 39
    invoke-static {v10, v8, v6, v7, v9}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v8

    .line 43
    const-string v9, "VidEncVdPrflRslvr"

    .line 44
    .line 45
    invoke-static {v9, v8}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    iget v4, v4, Ld63;->b:I

    .line 49
    .line 50
    if-nez v4, :cond_0

    .line 51
    .line 52
    const-string v4, "Using resolved VIDEO bitrate from EncoderProfiles"

    .line 53
    .line 54
    invoke-static {v9, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    iget v10, v3, Lje;->c:I

    .line 58
    .line 59
    iget-object v4, v0, Ljy2;->b0:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v4, Lzi0;

    .line 62
    .line 63
    iget v11, v4, Lzi0;->b:I

    .line 64
    .line 65
    iget v12, v3, Lje;->h:I

    .line 66
    .line 67
    iget v13, v5, Llx;->b:I

    .line 68
    .line 69
    iget v14, v3, Lje;->d:I

    .line 70
    .line 71
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 72
    .line 73
    .line 74
    move-result v15

    .line 75
    iget v4, v3, Lje;->e:I

    .line 76
    .line 77
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 78
    .line 79
    .line 80
    move-result v17

    .line 81
    iget v5, v3, Lje;->f:I

    .line 82
    .line 83
    move/from16 v16, v4

    .line 84
    .line 85
    move/from16 v18, v5

    .line 86
    .line 87
    invoke-static/range {v10 .. v18}, Lm53;->c(IIIIIIIII)I

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    :cond_0
    iget v3, v3, Lje;->g:I

    .line 92
    .line 93
    invoke-static {v3, v1}, Lm53;->a(ILjava/lang/String;)Lcg;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    invoke-static {}, Lbg;->d()Lag;

    .line 98
    .line 99
    .line 100
    move-result-object v8

    .line 101
    iput-object v1, v8, Lag;->a:Ljava/lang/Object;

    .line 102
    .line 103
    iget-object v0, v0, Ljy2;->X:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast v0, Ljx2;

    .line 106
    .line 107
    const/4 v1, 0x0

    .line 108
    if-eqz v0, :cond_2

    .line 109
    .line 110
    iput-object v0, v8, Lag;->h:Ljava/lang/Object;

    .line 111
    .line 112
    if-eqz v2, :cond_1

    .line 113
    .line 114
    iput-object v2, v8, Lag;->i:Ljava/lang/Object;

    .line 115
    .line 116
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    iput-object v0, v8, Lag;->g:Ljava/lang/Object;

    .line 121
    .line 122
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    iput-object v0, v8, Lag;->d:Ljava/lang/Object;

    .line 127
    .line 128
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    iput-object v0, v8, Lag;->e:Ljava/lang/Object;

    .line 133
    .line 134
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    iput-object v0, v8, Lag;->b:Ljava/lang/Object;

    .line 139
    .line 140
    iput-object v5, v8, Lag;->j:Ljava/lang/Object;

    .line 141
    .line 142
    invoke-virtual {v8}, Lag;->a()Lbg;

    .line 143
    .line 144
    .line 145
    move-result-object v0

    .line 146
    return-object v0

    .line 147
    :cond_1
    const-string v0, "Null resolution"

    .line 148
    .line 149
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-object v1

    .line 153
    :cond_2
    const-string v0, "Null inputTimebase"

    .line 154
    .line 155
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    return-object v1
.end method

.method public final h(Lzf;I)V
    .locals 39

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v4, p1

    .line 4
    .line 5
    iget-object v0, v1, Ljy2;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v0, Lfs1;

    .line 8
    .line 9
    iget-object v2, v4, Lzf;->a:Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {v0, v2}, Lfs1;->a(Ljava/lang/String;)Lnz2;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iget-object v2, v1, Ljy2;->b0:Ljava/lang/Object;

    .line 16
    .line 17
    move-object v6, v2

    .line 18
    check-cast v6, Lah2;

    .line 19
    .line 20
    new-instance v2, Ltk2;

    .line 21
    .line 22
    const/16 v3, 0x9

    .line 23
    .line 24
    const/4 v5, 0x0

    .line 25
    invoke-direct {v2, v1, v4, v3, v5}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v6, v2}, Lah2;->j(Lwt2;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    move-object v3, v2

    .line 33
    check-cast v3, Ljava/lang/Iterable;

    .line 34
    .line 35
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-nez v2, :cond_0

    .line 44
    .line 45
    return-void

    .line 46
    :cond_0
    const/4 v2, 0x3

    .line 47
    const-wide/16 v7, -0x1

    .line 48
    .line 49
    if-nez v0, :cond_1

    .line 50
    .line 51
    const-string v0, "Uploader"

    .line 52
    .line 53
    const-string v5, "Unknown backend for %s, deleting event batch for it..."

    .line 54
    .line 55
    invoke-static {v0, v5, v4}, Laj3;->a(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    new-instance v0, Lvd;

    .line 59
    .line 60
    invoke-direct {v0, v2, v7, v8}, Lvd;-><init>(IJ)V

    .line 61
    .line 62
    .line 63
    move-object/from16 v27, v3

    .line 64
    .line 65
    :goto_0
    move-object v2, v0

    .line 66
    goto/16 :goto_c

    .line 67
    .line 68
    :cond_1
    new-instance v9, Ljava/util/ArrayList;

    .line 69
    .line 70
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 71
    .line 72
    .line 73
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 74
    .line 75
    .line 76
    move-result-object v10

    .line 77
    :goto_1
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 78
    .line 79
    .line 80
    move-result v11

    .line 81
    if-eqz v11, :cond_2

    .line 82
    .line 83
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v11

    .line 87
    check-cast v11, Lcf;

    .line 88
    .line 89
    iget-object v11, v11, Lcf;->c:Lle;

    .line 90
    .line 91
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_2
    iget-object v10, v4, Lzf;->b:[B

    .line 96
    .line 97
    check-cast v0, Lpz;

    .line 98
    .line 99
    const-string v11, "CctTransportBackend"

    .line 100
    .line 101
    new-instance v12, Ljava/util/HashMap;

    .line 102
    .line 103
    invoke-direct {v12}, Ljava/util/HashMap;-><init>()V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 107
    .line 108
    .line 109
    move-result v13

    .line 110
    move v14, v5

    .line 111
    :goto_2
    if-ge v14, v13, :cond_4

    .line 112
    .line 113
    invoke-virtual {v9, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v15

    .line 117
    add-int/lit8 v14, v14, 0x1

    .line 118
    .line 119
    check-cast v15, Lle;

    .line 120
    .line 121
    iget-object v2, v15, Lle;->a:Ljava/lang/String;

    .line 122
    .line 123
    invoke-virtual {v12, v2}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result v16

    .line 127
    if-nez v16, :cond_3

    .line 128
    .line 129
    new-instance v7, Ljava/util/ArrayList;

    .line 130
    .line 131
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v7, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    invoke-virtual {v12, v2, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    goto :goto_2

    .line 141
    :cond_3
    invoke-virtual {v12, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v2

    .line 145
    check-cast v2, Ljava/util/List;

    .line 146
    .line 147
    invoke-interface {v2, v15}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    goto :goto_2

    .line 151
    :cond_4
    new-instance v2, Ljava/util/ArrayList;

    .line 152
    .line 153
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v12}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 157
    .line 158
    .line 159
    move-result-object v7

    .line 160
    invoke-interface {v7}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 161
    .line 162
    .line 163
    move-result-object v7

    .line 164
    :goto_3
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 165
    .line 166
    .line 167
    move-result v8

    .line 168
    const-string v9, "TransportRuntime.CctTransportBackend"

    .line 169
    .line 170
    const/4 v12, 0x0

    .line 171
    if-eqz v8, :cond_e

    .line 172
    .line 173
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object v8

    .line 177
    check-cast v8, Ljava/util/Map$Entry;

    .line 178
    .line 179
    invoke-interface {v8}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v13

    .line 183
    check-cast v13, Ljava/util/List;

    .line 184
    .line 185
    invoke-interface {v13, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object v13

    .line 189
    check-cast v13, Lle;

    .line 190
    .line 191
    sget-object v14, Ls72;->W:Ls72;

    .line 192
    .line 193
    iget-object v14, v0, Lpz;->f:Lp10;

    .line 194
    .line 195
    invoke-interface {v14}, Lp10;->e()J

    .line 196
    .line 197
    .line 198
    move-result-wide v18

    .line 199
    iget-object v14, v0, Lpz;->e:Lp10;

    .line 200
    .line 201
    invoke-interface {v14}, Lp10;->e()J

    .line 202
    .line 203
    .line 204
    move-result-wide v20

    .line 205
    const-string v14, "sdk-version"

    .line 206
    .line 207
    invoke-virtual {v13, v14}, Lle;->b(Ljava/lang/String;)I

    .line 208
    .line 209
    .line 210
    move-result v14

    .line 211
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 212
    .line 213
    .line 214
    move-result-object v23

    .line 215
    const-string v14, "model"

    .line 216
    .line 217
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object v24

    .line 221
    const-string v14, "hardware"

    .line 222
    .line 223
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object v25

    .line 227
    const-string v14, "device"

    .line 228
    .line 229
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object v26

    .line 233
    const-string v14, "product"

    .line 234
    .line 235
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 236
    .line 237
    .line 238
    move-result-object v27

    .line 239
    const-string v14, "os-uild"

    .line 240
    .line 241
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v28

    .line 245
    const-string v14, "manufacturer"

    .line 246
    .line 247
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v29

    .line 251
    const-string v14, "fingerprint"

    .line 252
    .line 253
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v30

    .line 257
    const-string v14, "country"

    .line 258
    .line 259
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v32

    .line 263
    const-string v14, "locale"

    .line 264
    .line 265
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 266
    .line 267
    .line 268
    move-result-object v31

    .line 269
    const-string v14, "mcc_mnc"

    .line 270
    .line 271
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 272
    .line 273
    .line 274
    move-result-object v33

    .line 275
    const-string v14, "application_build"

    .line 276
    .line 277
    invoke-virtual {v13, v14}, Lle;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object v34

    .line 281
    new-instance v22, Lpd;

    .line 282
    .line 283
    invoke-direct/range {v22 .. v34}, Lpd;-><init>(Ljava/lang/Integer;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 284
    .line 285
    .line 286
    move-object/from16 v13, v22

    .line 287
    .line 288
    new-instance v14, Lbe;

    .line 289
    .line 290
    invoke-direct {v14, v13}, Lbe;-><init>(Lpd;)V

    .line 291
    .line 292
    .line 293
    :try_start_0
    invoke-interface {v8}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    move-result-object v13

    .line 297
    check-cast v13, Ljava/lang/String;

    .line 298
    .line 299
    invoke-static {v13}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 300
    .line 301
    .line 302
    move-result v13

    .line 303
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 304
    .line 305
    .line 306
    move-result-object v13
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 307
    move-object/from16 v24, v12

    .line 308
    .line 309
    move-object/from16 v23, v13

    .line 310
    .line 311
    goto :goto_4

    .line 312
    :catch_0
    invoke-interface {v8}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object v13

    .line 316
    check-cast v13, Ljava/lang/String;

    .line 317
    .line 318
    move-object/from16 v23, v12

    .line 319
    .line 320
    move-object/from16 v24, v13

    .line 321
    .line 322
    :goto_4
    new-instance v12, Ljava/util/ArrayList;

    .line 323
    .line 324
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 325
    .line 326
    .line 327
    invoke-interface {v8}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 328
    .line 329
    .line 330
    move-result-object v8

    .line 331
    check-cast v8, Ljava/util/List;

    .line 332
    .line 333
    invoke-interface {v8}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 334
    .line 335
    .line 336
    move-result-object v8

    .line 337
    :goto_5
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 338
    .line 339
    .line 340
    move-result v13

    .line 341
    if-eqz v13, :cond_d

    .line 342
    .line 343
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 344
    .line 345
    .line 346
    move-result-object v13

    .line 347
    check-cast v13, Lle;

    .line 348
    .line 349
    iget-object v15, v13, Lle;->c:Lfl0;

    .line 350
    .line 351
    iget-object v5, v15, Lfl0;->a:Lkm0;

    .line 352
    .line 353
    iget-object v15, v15, Lfl0;->b:[B

    .line 354
    .line 355
    new-instance v1, Lkm0;

    .line 356
    .line 357
    move-object/from16 v27, v3

    .line 358
    .line 359
    const-string v3, "proto"

    .line 360
    .line 361
    invoke-direct {v1, v3}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 362
    .line 363
    .line 364
    invoke-virtual {v5, v1}, Lkm0;->equals(Ljava/lang/Object;)Z

    .line 365
    .line 366
    .line 367
    move-result v1

    .line 368
    if-eqz v1, :cond_5

    .line 369
    .line 370
    new-instance v1, Ljy2;

    .line 371
    .line 372
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 373
    .line 374
    .line 375
    iput-object v15, v1, Ljy2;->Z:Ljava/lang/Object;

    .line 376
    .line 377
    goto :goto_6

    .line 378
    :cond_5
    new-instance v1, Lkm0;

    .line 379
    .line 380
    const-string v3, "json"

    .line 381
    .line 382
    invoke-direct {v1, v3}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 383
    .line 384
    .line 385
    invoke-virtual {v5, v1}, Lkm0;->equals(Ljava/lang/Object;)Z

    .line 386
    .line 387
    .line 388
    move-result v1

    .line 389
    if-eqz v1, :cond_c

    .line 390
    .line 391
    new-instance v1, Ljava/lang/String;

    .line 392
    .line 393
    const-string v3, "UTF-8"

    .line 394
    .line 395
    invoke-static {v3}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 396
    .line 397
    .line 398
    move-result-object v3

    .line 399
    invoke-direct {v1, v15, v3}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 400
    .line 401
    .line 402
    new-instance v3, Ljy2;

    .line 403
    .line 404
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 405
    .line 406
    .line 407
    iput-object v1, v3, Ljy2;->a0:Ljava/lang/Object;

    .line 408
    .line 409
    move-object v1, v3

    .line 410
    :goto_6
    iget-wide v3, v13, Lle;->d:J

    .line 411
    .line 412
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 413
    .line 414
    .line 415
    move-result-object v3

    .line 416
    iput-object v3, v1, Ljy2;->W:Ljava/lang/Object;

    .line 417
    .line 418
    iget-wide v3, v13, Lle;->e:J

    .line 419
    .line 420
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 421
    .line 422
    .line 423
    move-result-object v3

    .line 424
    iput-object v3, v1, Ljy2;->Y:Ljava/lang/Object;

    .line 425
    .line 426
    const-string v3, "tz-offset"

    .line 427
    .line 428
    iget-object v4, v13, Lle;->f:Ljava/util/HashMap;

    .line 429
    .line 430
    invoke-virtual {v4, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 431
    .line 432
    .line 433
    move-result-object v3

    .line 434
    check-cast v3, Ljava/lang/String;

    .line 435
    .line 436
    if-nez v3, :cond_6

    .line 437
    .line 438
    const-wide/16 v3, 0x0

    .line 439
    .line 440
    goto :goto_7

    .line 441
    :cond_6
    invoke-static {v3}, Ljava/lang/Long;->valueOf(Ljava/lang/String;)Ljava/lang/Long;

    .line 442
    .line 443
    .line 444
    move-result-object v3

    .line 445
    invoke-virtual {v3}, Ljava/lang/Long;->longValue()J

    .line 446
    .line 447
    .line 448
    move-result-wide v3

    .line 449
    :goto_7
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 450
    .line 451
    .line 452
    move-result-object v3

    .line 453
    iput-object v3, v1, Ljy2;->b0:Ljava/lang/Object;

    .line 454
    .line 455
    const-string v3, "net-type"

    .line 456
    .line 457
    invoke-virtual {v13, v3}, Lle;->b(Ljava/lang/String;)I

    .line 458
    .line 459
    .line 460
    move-result v3

    .line 461
    sget-object v4, Luv1;->W:Landroid/util/SparseArray;

    .line 462
    .line 463
    invoke-virtual {v4, v3}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    move-result-object v3

    .line 467
    check-cast v3, Luv1;

    .line 468
    .line 469
    const-string v4, "mobile-subtype"

    .line 470
    .line 471
    invoke-virtual {v13, v4}, Lle;->b(Ljava/lang/String;)I

    .line 472
    .line 473
    .line 474
    move-result v4

    .line 475
    sget-object v5, Ltv1;->W:Landroid/util/SparseArray;

    .line 476
    .line 477
    invoke-virtual {v5, v4}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 478
    .line 479
    .line 480
    move-result-object v4

    .line 481
    check-cast v4, Ltv1;

    .line 482
    .line 483
    new-instance v5, Lye;

    .line 484
    .line 485
    invoke-direct {v5, v3, v4}, Lye;-><init>(Luv1;Ltv1;)V

    .line 486
    .line 487
    .line 488
    iput-object v5, v1, Ljy2;->c0:Ljava/lang/Object;

    .line 489
    .line 490
    iget-object v3, v13, Lle;->b:Ljava/lang/Integer;

    .line 491
    .line 492
    if-eqz v3, :cond_7

    .line 493
    .line 494
    iput-object v3, v1, Ljy2;->X:Ljava/lang/Object;

    .line 495
    .line 496
    :cond_7
    iget-object v3, v1, Ljy2;->W:Ljava/lang/Object;

    .line 497
    .line 498
    check-cast v3, Ljava/lang/Long;

    .line 499
    .line 500
    if-nez v3, :cond_8

    .line 501
    .line 502
    const-string v3, " eventTimeMs"

    .line 503
    .line 504
    goto :goto_8

    .line 505
    :cond_8
    const-string v3, ""

    .line 506
    .line 507
    :goto_8
    iget-object v4, v1, Ljy2;->Y:Ljava/lang/Object;

    .line 508
    .line 509
    check-cast v4, Ljava/lang/Long;

    .line 510
    .line 511
    if-nez v4, :cond_9

    .line 512
    .line 513
    const-string v4, " eventUptimeMs"

    .line 514
    .line 515
    invoke-virtual {v3, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 516
    .line 517
    .line 518
    move-result-object v3

    .line 519
    :cond_9
    iget-object v4, v1, Ljy2;->b0:Ljava/lang/Object;

    .line 520
    .line 521
    check-cast v4, Ljava/lang/Long;

    .line 522
    .line 523
    if-nez v4, :cond_a

    .line 524
    .line 525
    const-string v4, " timezoneOffsetSeconds"

    .line 526
    .line 527
    invoke-virtual {v3, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 528
    .line 529
    .line 530
    move-result-object v3

    .line 531
    :cond_a
    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    .line 532
    .line 533
    .line 534
    move-result v4

    .line 535
    if-eqz v4, :cond_b

    .line 536
    .line 537
    new-instance v28, Lve;

    .line 538
    .line 539
    iget-object v3, v1, Ljy2;->W:Ljava/lang/Object;

    .line 540
    .line 541
    check-cast v3, Ljava/lang/Long;

    .line 542
    .line 543
    invoke-virtual {v3}, Ljava/lang/Long;->longValue()J

    .line 544
    .line 545
    .line 546
    move-result-wide v29

    .line 547
    iget-object v3, v1, Ljy2;->X:Ljava/lang/Object;

    .line 548
    .line 549
    move-object/from16 v31, v3

    .line 550
    .line 551
    check-cast v31, Ljava/lang/Integer;

    .line 552
    .line 553
    iget-object v3, v1, Ljy2;->Y:Ljava/lang/Object;

    .line 554
    .line 555
    check-cast v3, Ljava/lang/Long;

    .line 556
    .line 557
    invoke-virtual {v3}, Ljava/lang/Long;->longValue()J

    .line 558
    .line 559
    .line 560
    move-result-wide v32

    .line 561
    iget-object v3, v1, Ljy2;->Z:Ljava/lang/Object;

    .line 562
    .line 563
    move-object/from16 v34, v3

    .line 564
    .line 565
    check-cast v34, [B

    .line 566
    .line 567
    iget-object v3, v1, Ljy2;->a0:Ljava/lang/Object;

    .line 568
    .line 569
    move-object/from16 v35, v3

    .line 570
    .line 571
    check-cast v35, Ljava/lang/String;

    .line 572
    .line 573
    iget-object v3, v1, Ljy2;->b0:Ljava/lang/Object;

    .line 574
    .line 575
    check-cast v3, Ljava/lang/Long;

    .line 576
    .line 577
    invoke-virtual {v3}, Ljava/lang/Long;->longValue()J

    .line 578
    .line 579
    .line 580
    move-result-wide v36

    .line 581
    iget-object v1, v1, Ljy2;->c0:Ljava/lang/Object;

    .line 582
    .line 583
    move-object/from16 v38, v1

    .line 584
    .line 585
    check-cast v38, Lye;

    .line 586
    .line 587
    invoke-direct/range {v28 .. v38}, Lve;-><init>(JLjava/lang/Integer;J[BLjava/lang/String;JLye;)V

    .line 588
    .line 589
    .line 590
    move-object/from16 v1, v28

    .line 591
    .line 592
    invoke-virtual {v12, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 593
    .line 594
    .line 595
    :goto_9
    move-object/from16 v3, v27

    .line 596
    .line 597
    goto/16 :goto_5

    .line 598
    .line 599
    :cond_b
    const-string v0, "Missing required properties:"

    .line 600
    .line 601
    invoke-virtual {v0, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 602
    .line 603
    .line 604
    move-result-object v0

    .line 605
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 606
    .line 607
    .line 608
    return-void

    .line 609
    :cond_c
    new-instance v1, Ljava/lang/StringBuilder;

    .line 610
    .line 611
    const-string v3, "Received event of unsupported encoding "

    .line 612
    .line 613
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 614
    .line 615
    .line 616
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 617
    .line 618
    .line 619
    const-string v3, ". Skipping..."

    .line 620
    .line 621
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 622
    .line 623
    .line 624
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 625
    .line 626
    .line 627
    move-result-object v1

    .line 628
    invoke-static {v9, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 629
    .line 630
    .line 631
    goto :goto_9

    .line 632
    :cond_d
    new-instance v17, Lwe;

    .line 633
    .line 634
    move-object/from16 v25, v12

    .line 635
    .line 636
    move-object/from16 v22, v14

    .line 637
    .line 638
    invoke-direct/range {v17 .. v25}, Lwe;-><init>(JJLbe;Ljava/lang/Integer;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 639
    .line 640
    .line 641
    move-object/from16 v1, v17

    .line 642
    .line 643
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 644
    .line 645
    .line 646
    const/4 v5, 0x0

    .line 647
    goto/16 :goto_3

    .line 648
    .line 649
    :cond_e
    move-object/from16 v27, v3

    .line 650
    .line 651
    new-instance v1, Lwd;

    .line 652
    .line 653
    invoke-direct {v1, v2}, Lwd;-><init>(Ljava/util/ArrayList;)V

    .line 654
    .line 655
    .line 656
    iget-object v2, v0, Lpz;->d:Ljava/net/URL;

    .line 657
    .line 658
    if-eqz v10, :cond_10

    .line 659
    .line 660
    :try_start_1
    invoke-static {v10}, Lhm;->a([B)Lhm;

    .line 661
    .line 662
    .line 663
    move-result-object v2

    .line 664
    iget-object v3, v2, Lhm;->b:Ljava/lang/String;

    .line 665
    .line 666
    if-nez v3, :cond_f

    .line 667
    .line 668
    move-object v3, v12

    .line 669
    :cond_f
    iget-object v2, v2, Lhm;->a:Ljava/lang/String;

    .line 670
    .line 671
    invoke-static {v2}, Lpz;->b(Ljava/lang/String;)Ljava/net/URL;

    .line 672
    .line 673
    .line 674
    move-result-object v2
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 675
    goto :goto_a

    .line 676
    :catch_1
    new-instance v0, Lvd;

    .line 677
    .line 678
    const/4 v1, 0x3

    .line 679
    const-wide/16 v2, -0x1

    .line 680
    .line 681
    invoke-direct {v0, v1, v2, v3}, Lvd;-><init>(IJ)V

    .line 682
    .line 683
    .line 684
    goto/16 :goto_0

    .line 685
    .line 686
    :cond_10
    move-object v3, v12

    .line 687
    :goto_a
    const/4 v4, 0x2

    .line 688
    :try_start_2
    new-instance v5, Lag3;

    .line 689
    .line 690
    const/4 v7, 0x4

    .line 691
    invoke-direct {v5, v2, v1, v3, v7}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 692
    .line 693
    .line 694
    new-instance v1, Leo2;

    .line 695
    .line 696
    const/4 v2, 0x7

    .line 697
    invoke-direct {v1, v0, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 698
    .line 699
    .line 700
    const/4 v0, 0x5

    .line 701
    :cond_11
    invoke-virtual {v1, v5}, Leo2;->g(Lag3;)Loz;

    .line 702
    .line 703
    .line 704
    move-result-object v2

    .line 705
    iget-object v3, v2, Loz;->c:Ljava/lang/Object;

    .line 706
    .line 707
    check-cast v3, Ljava/net/URL;

    .line 708
    .line 709
    if-eqz v3, :cond_12

    .line 710
    .line 711
    const-string v8, "Following redirect to: %s"

    .line 712
    .line 713
    invoke-static {v11, v8, v3}, Laj3;->a(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;)V

    .line 714
    .line 715
    .line 716
    new-instance v8, Lag3;

    .line 717
    .line 718
    iget-object v10, v5, Lag3;->Y:Ljava/lang/Object;

    .line 719
    .line 720
    check-cast v10, Lwd;

    .line 721
    .line 722
    iget-object v5, v5, Lag3;->Z:Ljava/lang/Object;

    .line 723
    .line 724
    check-cast v5, Ljava/lang/String;

    .line 725
    .line 726
    invoke-direct {v8, v3, v10, v5, v7}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 727
    .line 728
    .line 729
    move-object v5, v8

    .line 730
    goto :goto_b

    .line 731
    :cond_12
    move-object v5, v12

    .line 732
    :goto_b
    const/4 v3, 0x1

    .line 733
    if-eqz v5, :cond_13

    .line 734
    .line 735
    add-int/lit8 v0, v0, -0x1

    .line 736
    .line 737
    if-ge v0, v3, :cond_11

    .line 738
    .line 739
    :cond_13
    iget v0, v2, Loz;->a:I

    .line 740
    .line 741
    const/16 v1, 0xc8

    .line 742
    .line 743
    if-ne v0, v1, :cond_14

    .line 744
    .line 745
    iget-wide v0, v2, Loz;->b:J

    .line 746
    .line 747
    new-instance v2, Lvd;

    .line 748
    .line 749
    invoke-direct {v2, v3, v0, v1}, Lvd;-><init>(IJ)V

    .line 750
    .line 751
    .line 752
    move-object v0, v2

    .line 753
    goto/16 :goto_0

    .line 754
    .line 755
    :cond_14
    const/16 v1, 0x1f4

    .line 756
    .line 757
    if-ge v0, v1, :cond_15

    .line 758
    .line 759
    const/16 v1, 0x194

    .line 760
    .line 761
    if-eq v0, v1, :cond_15

    .line 762
    .line 763
    new-instance v0, Lvd;

    .line 764
    .line 765
    const/4 v1, 0x3

    .line 766
    const-wide/16 v2, -0x1

    .line 767
    .line 768
    invoke-direct {v0, v1, v2, v3}, Lvd;-><init>(IJ)V

    .line 769
    .line 770
    .line 771
    goto/16 :goto_0

    .line 772
    .line 773
    :cond_15
    const-wide/16 v2, -0x1

    .line 774
    .line 775
    new-instance v0, Lvd;

    .line 776
    .line 777
    invoke-direct {v0, v4, v2, v3}, Lvd;-><init>(IJ)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_2

    .line 778
    .line 779
    .line 780
    goto/16 :goto_0

    .line 781
    .line 782
    :catch_2
    move-exception v0

    .line 783
    const-string v1, "Could not make request to the backend"

    .line 784
    .line 785
    invoke-static {v9, v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 786
    .line 787
    .line 788
    new-instance v0, Lvd;

    .line 789
    .line 790
    const-wide/16 v2, -0x1

    .line 791
    .line 792
    invoke-direct {v0, v4, v2, v3}, Lvd;-><init>(IJ)V

    .line 793
    .line 794
    .line 795
    goto/16 :goto_0

    .line 796
    .line 797
    :goto_c
    new-instance v0, Lhx;

    .line 798
    .line 799
    move-object/from16 v1, p0

    .line 800
    .line 801
    move-object/from16 v4, p1

    .line 802
    .line 803
    move/from16 v5, p2

    .line 804
    .line 805
    move-object/from16 v3, v27

    .line 806
    .line 807
    invoke-direct/range {v0 .. v5}, Lhx;-><init>(Ljy2;Lvd;Ljava/lang/Iterable;Lzf;I)V

    .line 808
    .line 809
    .line 810
    invoke-virtual {v6, v0}, Lah2;->j(Lwt2;)Ljava/lang/Object;

    .line 811
    .line 812
    .line 813
    return-void
.end method

.method public final i(Ljava/util/List;Z)Ljava/util/ArrayList;
    .locals 7

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Llb;->a:Landroid/util/Rational;

    .line 7
    .line 8
    new-instance v2, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    sget-object v2, Llb;->c:Landroid/util/Rational;

    .line 17
    .line 18
    new-instance v3, Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, v2, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    new-instance v3, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    const/4 v2, 0x0

    .line 46
    if-eqz v1, :cond_4

    .line 47
    .line 48
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    check-cast v1, Landroid/util/Size;

    .line 53
    .line 54
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    if-lez v4, :cond_0

    .line 59
    .line 60
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 61
    .line 62
    .line 63
    move-result v4

    .line 64
    :cond_1
    if-ge v2, v4, :cond_2

    .line 65
    .line 66
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v5

    .line 70
    add-int/lit8 v2, v2, 0x1

    .line 71
    .line 72
    check-cast v5, Landroid/util/Rational;

    .line 73
    .line 74
    sget-object v6, Ldn2;->c:Landroid/util/Size;

    .line 75
    .line 76
    invoke-static {v1, v5, v6}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 77
    .line 78
    .line 79
    move-result v6

    .line 80
    if-eqz v6, :cond_1

    .line 81
    .line 82
    invoke-virtual {v0, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v2

    .line 86
    check-cast v2, Ljava/util/List;

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_2
    const/4 v2, 0x0

    .line 90
    :goto_1
    if-nez v2, :cond_3

    .line 91
    .line 92
    new-instance v2, Ljava/util/ArrayList;

    .line 93
    .line 94
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 95
    .line 96
    .line 97
    invoke-static {v1}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 98
    .line 99
    .line 100
    move-result-object v4

    .line 101
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    invoke-virtual {v0, v4, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    :cond_3
    invoke-interface {v2, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_4
    new-instance p1, Ljava/util/ArrayList;

    .line 112
    .line 113
    invoke-virtual {v0}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 114
    .line 115
    .line 116
    move-result-object v1

    .line 117
    invoke-direct {p1, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 118
    .line 119
    .line 120
    iget-object v1, p0, Ljy2;->W:Ljava/lang/Object;

    .line 121
    .line 122
    check-cast v1, Landroid/util/Size;

    .line 123
    .line 124
    invoke-static {v1}, Ljy2;->l(Landroid/util/Size;)Landroid/util/Rational;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    new-instance v3, Lfe2;

    .line 129
    .line 130
    invoke-direct {v3, v1, v2}, Lfe2;-><init>(Ljava/lang/Object;B)V

    .line 131
    .line 132
    .line 133
    invoke-static {p1, v3}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 134
    .line 135
    .line 136
    new-instance v1, Ljava/util/ArrayList;

    .line 137
    .line 138
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 139
    .line 140
    .line 141
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    :cond_5
    :goto_2
    if-ge v2, v3, :cond_6

    .line 146
    .line 147
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object v4

    .line 151
    add-int/lit8 v2, v2, 0x1

    .line 152
    .line 153
    check-cast v4, Landroid/util/Rational;

    .line 154
    .line 155
    sget-object v5, Llb;->c:Landroid/util/Rational;

    .line 156
    .line 157
    invoke-virtual {v4, v5}, Landroid/util/Rational;->equals(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    move-result v5

    .line 161
    if-nez v5, :cond_5

    .line 162
    .line 163
    sget-object v5, Llb;->a:Landroid/util/Rational;

    .line 164
    .line 165
    invoke-virtual {v4, v5}, Landroid/util/Rational;->equals(Ljava/lang/Object;)Z

    .line 166
    .line 167
    .line 168
    move-result v5

    .line 169
    if-nez v5, :cond_5

    .line 170
    .line 171
    invoke-virtual {v0, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    move-result-object v5

    .line 175
    check-cast v5, Ljava/util/List;

    .line 176
    .line 177
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 178
    .line 179
    .line 180
    invoke-virtual {p0, v4, v5, p2}, Ljy2;->j(Landroid/util/Rational;Ljava/util/List;Z)Ljava/util/ArrayList;

    .line 181
    .line 182
    .line 183
    move-result-object v4

    .line 184
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 185
    .line 186
    .line 187
    goto :goto_2

    .line 188
    :cond_6
    return-object v1
.end method

.method public final j(Landroid/util/Rational;Ljava/util/List;Z)Ljava/util/ArrayList;
    .locals 11

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    :cond_0
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Landroid/util/Size;

    .line 21
    .line 22
    sget-object v2, Llb;->a:Landroid/util/Rational;

    .line 23
    .line 24
    sget-object v2, Ldn2;->c:Landroid/util/Size;

    .line 25
    .line 26
    invoke-static {v1, p1, v2}, Llb;->a(Landroid/util/Size;Landroid/util/Rational;Landroid/util/Size;)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-eqz v2, :cond_0

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    new-instance p2, Lo30;

    .line 37
    .line 38
    const/4 v1, 0x1

    .line 39
    invoke-direct {p2, v1}, Lo30;-><init>(Z)V

    .line 40
    .line 41
    .line 42
    invoke-static {v0, p2}, Ljava/util/Collections;->sort(Ljava/util/List;Ljava/util/Comparator;)V

    .line 43
    .line 44
    .line 45
    new-instance p2, Ljava/util/HashSet;

    .line 46
    .line 47
    invoke-direct {p2, v0}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 48
    .line 49
    .line 50
    iget-object v2, p0, Ljy2;->Z:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v2, Ljava/util/HashSet;

    .line 53
    .line 54
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 55
    .line 56
    .line 57
    move-result-object v2

    .line 58
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 59
    .line 60
    .line 61
    move-result v3

    .line 62
    const/4 v4, 0x0

    .line 63
    if-eqz v3, :cond_10

    .line 64
    .line 65
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    check-cast v3, Lm33;

    .line 70
    .line 71
    invoke-virtual {p0, v3}, Ljy2;->e(Lm33;)Ljava/util/List;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    if-nez p3, :cond_4

    .line 76
    .line 77
    new-instance v5, Ljava/util/ArrayList;

    .line 78
    .line 79
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 80
    .line 81
    .line 82
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 83
    .line 84
    .line 85
    move-result-object v3

    .line 86
    :cond_2
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 87
    .line 88
    .line 89
    move-result v6

    .line 90
    if-eqz v6, :cond_3

    .line 91
    .line 92
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object v6

    .line 96
    check-cast v6, Landroid/util/Size;

    .line 97
    .line 98
    invoke-virtual {p0, p1, v6}, Ljy2;->g(Landroid/util/Rational;Landroid/util/Size;)Z

    .line 99
    .line 100
    .line 101
    move-result v7

    .line 102
    if-nez v7, :cond_2

    .line 103
    .line 104
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    goto :goto_2

    .line 108
    :cond_3
    move-object v3, v5

    .line 109
    :cond_4
    invoke-interface {v3}, Ljava/util/List;->isEmpty()Z

    .line 110
    .line 111
    .line 112
    move-result v5

    .line 113
    if-eqz v5, :cond_5

    .line 114
    .line 115
    new-instance p0, Ljava/util/ArrayList;

    .line 116
    .line 117
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 118
    .line 119
    .line 120
    return-object p0

    .line 121
    :cond_5
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 122
    .line 123
    .line 124
    move-result v5

    .line 125
    if-nez v5, :cond_9

    .line 126
    .line 127
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    if-nez v5, :cond_9

    .line 132
    .line 133
    new-instance v5, Ljava/util/ArrayList;

    .line 134
    .line 135
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 136
    .line 137
    .line 138
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 139
    .line 140
    .line 141
    move-result v6

    .line 142
    move v7, v4

    .line 143
    :cond_6
    :goto_3
    if-ge v7, v6, :cond_8

    .line 144
    .line 145
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v8

    .line 149
    add-int/lit8 v7, v7, 0x1

    .line 150
    .line 151
    check-cast v8, Landroid/util/Size;

    .line 152
    .line 153
    invoke-interface {v3}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 154
    .line 155
    .line 156
    move-result-object v9

    .line 157
    :cond_7
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 158
    .line 159
    .line 160
    move-result v10

    .line 161
    if-eqz v10, :cond_6

    .line 162
    .line 163
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object v10

    .line 167
    check-cast v10, Landroid/util/Size;

    .line 168
    .line 169
    invoke-static {v10, v8}, Ljy2;->f(Landroid/util/Size;Landroid/util/Size;)Z

    .line 170
    .line 171
    .line 172
    move-result v10

    .line 173
    if-nez v10, :cond_7

    .line 174
    .line 175
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    goto :goto_3

    .line 179
    :cond_8
    move-object v0, v5

    .line 180
    goto :goto_4

    .line 181
    :cond_9
    new-instance v0, Ljava/util/ArrayList;

    .line 182
    .line 183
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 184
    .line 185
    .line 186
    :goto_4
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 187
    .line 188
    .line 189
    move-result v5

    .line 190
    if-nez v5, :cond_e

    .line 191
    .line 192
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 193
    .line 194
    .line 195
    move-result v5

    .line 196
    if-nez v5, :cond_e

    .line 197
    .line 198
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 199
    .line 200
    .line 201
    move-result v5

    .line 202
    if-eqz v5, :cond_a

    .line 203
    .line 204
    move-object v5, v0

    .line 205
    goto :goto_5

    .line 206
    :cond_a
    new-instance v5, Ljava/util/ArrayList;

    .line 207
    .line 208
    new-instance v6, Ljava/util/LinkedHashSet;

    .line 209
    .line 210
    invoke-direct {v6, v0}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    .line 211
    .line 212
    .line 213
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 214
    .line 215
    .line 216
    :goto_5
    new-instance v6, Ljava/util/ArrayList;

    .line 217
    .line 218
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 219
    .line 220
    .line 221
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 222
    .line 223
    .line 224
    move-result v7

    .line 225
    :goto_6
    if-ge v4, v7, :cond_d

    .line 226
    .line 227
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move-result-object v8

    .line 231
    add-int/lit8 v4, v4, 0x1

    .line 232
    .line 233
    check-cast v8, Landroid/util/Size;

    .line 234
    .line 235
    invoke-interface {v3}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 236
    .line 237
    .line 238
    move-result-object v9

    .line 239
    :cond_b
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 240
    .line 241
    .line 242
    move-result v10

    .line 243
    if-eqz v10, :cond_c

    .line 244
    .line 245
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v10

    .line 249
    check-cast v10, Landroid/util/Size;

    .line 250
    .line 251
    invoke-static {v10, v8}, Ljy2;->f(Landroid/util/Size;Landroid/util/Size;)Z

    .line 252
    .line 253
    .line 254
    move-result v10

    .line 255
    if-eqz v10, :cond_b

    .line 256
    .line 257
    goto :goto_6

    .line 258
    :cond_c
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    goto :goto_6

    .line 262
    :cond_d
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 263
    .line 264
    .line 265
    move-result v3

    .line 266
    if-nez v3, :cond_f

    .line 267
    .line 268
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 269
    .line 270
    .line 271
    move-result v3

    .line 272
    sub-int/2addr v3, v1

    .line 273
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    goto :goto_7

    .line 277
    :cond_e
    new-instance v6, Ljava/util/ArrayList;

    .line 278
    .line 279
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 280
    .line 281
    .line 282
    :cond_f
    :goto_7
    invoke-interface {p2, v6}, Ljava/util/Set;->retainAll(Ljava/util/Collection;)Z

    .line 283
    .line 284
    .line 285
    goto/16 :goto_1

    .line 286
    .line 287
    :cond_10
    new-instance p0, Ljava/util/ArrayList;

    .line 288
    .line 289
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 290
    .line 291
    .line 292
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 293
    .line 294
    .line 295
    move-result p1

    .line 296
    :cond_11
    :goto_8
    if-ge v4, p1, :cond_12

    .line 297
    .line 298
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    move-result-object p3

    .line 302
    add-int/lit8 v4, v4, 0x1

    .line 303
    .line 304
    check-cast p3, Landroid/util/Size;

    .line 305
    .line 306
    invoke-virtual {p2, p3}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 307
    .line 308
    .line 309
    move-result v1

    .line 310
    if-nez v1, :cond_11

    .line 311
    .line 312
    invoke-virtual {p0, p3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 313
    .line 314
    .line 315
    goto :goto_8

    .line 316
    :cond_12
    return-object p0
.end method

.method public final k(Landroid/util/Size;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    iput-object p1, p0, Ljy2;->W:Ljava/lang/Object;

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const-string p0, "Null resolution"

    .line 7
    .line 8
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
