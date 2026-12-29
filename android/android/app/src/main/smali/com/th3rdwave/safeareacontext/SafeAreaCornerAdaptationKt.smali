.class public final Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final ARC_45_DEGREES:F = 0.29289323f


# direct methods
.method public static final getCornerAdaptedInsets(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Lcom/th3rdwave/safeareacontext/EdgeInsets;",
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;",
            "Lcom/th3rdwave/safeareacontext/CornerAdaptation;",
            ")",
            "Lcom/th3rdwave/safeareacontext/EdgeInsets;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->NONE:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 11
    .line 12
    if-eq p3, v0, :cond_0

    .line 13
    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 17
    .line 18
    const/16 v1, 0x1f

    .line 19
    .line 20
    if-lt v0, v1, :cond_0

    .line 21
    .line 22
    invoke-static {p0, p1, p2, p3}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :cond_0
    return-object p1
.end method

.method private static final getCornerAdaptedInsetsS(Landroid/view/View;Lcom/th3rdwave/safeareacontext/EdgeInsets;Ljava/util/List;Lcom/th3rdwave/safeareacontext/CornerAdaptation;)Lcom/th3rdwave/safeareacontext/EdgeInsets;
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Lcom/th3rdwave/safeareacontext/EdgeInsets;",
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;",
            "Lcom/th3rdwave/safeareacontext/CornerAdaptation;",
            ")",
            "Lcom/th3rdwave/safeareacontext/EdgeInsets;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x2

    .line 2
    new-array v0, v0, [I

    .line 3
    .line 4
    move-object/from16 v1, p0

    .line 5
    .line 6
    invoke-virtual {v1, v0}, Landroid/view/View;->getLocationInWindow([I)V

    .line 7
    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    aget v2, v0, v2

    .line 11
    .line 12
    int-to-float v4, v2

    .line 13
    const/4 v2, 0x1

    .line 14
    aget v0, v0, v2

    .line 15
    .line 16
    int-to-float v6, v0

    .line 17
    invoke-virtual {v1}, Landroid/view/View;->getWidth()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    int-to-float v0, v0

    .line 22
    add-float v5, v4, v0

    .line 23
    .line 24
    invoke-virtual {v1}, Landroid/view/View;->getHeight()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    int-to-float v0, v0

    .line 29
    add-float v7, v6, v0

    .line 30
    .line 31
    invoke-virtual {v1}, Landroid/view/View;->getWidth()I

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    invoke-virtual {v1}, Landroid/view/View;->getHeight()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-static {v0, v1}, Ljava/lang/Math;->min(II)I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    int-to-float v0, v0

    .line 44
    const/high16 v1, 0x40000000    # 2.0f

    .line 45
    .line 46
    div-float v8, v0, v1

    .line 47
    .line 48
    sget-object v0, Lcom/th3rdwave/safeareacontext/CornerAdaptation;->VERTICAL:Lcom/th3rdwave/safeareacontext/CornerAdaptation;

    .line 49
    .line 50
    move-object/from16 v1, p3

    .line 51
    .line 52
    if-ne v1, v0, :cond_0

    .line 53
    .line 54
    invoke-virtual/range {p1 .. p1}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->getTop()F

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    const/4 v9, 0x0

    .line 59
    move-object/from16 v3, p2

    .line 60
    .line 61
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    const/4 v9, 0x1

    .line 66
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    invoke-static {v1, v2}, Ljava/lang/Math;->max(FF)F

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 75
    .line 76
    .line 77
    move-result v10

    .line 78
    invoke-virtual/range {p1 .. p1}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->getBottom()F

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    const/4 v9, 0x3

    .line 83
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    const/4 v9, 0x2

    .line 88
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    invoke-static {v1, v2}, Ljava/lang/Math;->max(FF)F

    .line 93
    .line 94
    .line 95
    move-result v1

    .line 96
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 97
    .line 98
    .line 99
    move-result v12

    .line 100
    const/16 v14, 0xa

    .line 101
    .line 102
    const/4 v15, 0x0

    .line 103
    const/4 v11, 0x0

    .line 104
    const/4 v13, 0x0

    .line 105
    move-object/from16 v9, p1

    .line 106
    .line 107
    invoke-static/range {v9 .. v15}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->copy$default(Lcom/th3rdwave/safeareacontext/EdgeInsets;FFFFILjava/lang/Object;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    return-object v0

    .line 112
    :cond_0
    invoke-virtual/range {p1 .. p1}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->getLeft()F

    .line 113
    .line 114
    .line 115
    move-result v0

    .line 116
    const/4 v9, 0x0

    .line 117
    move-object/from16 v3, p2

    .line 118
    .line 119
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    const/4 v9, 0x3

    .line 124
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 125
    .line 126
    .line 127
    move-result v2

    .line 128
    invoke-static {v1, v2}, Ljava/lang/Math;->max(FF)F

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    invoke-static {v0, v1}, Ljava/lang/Math;->max(FF)F

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    invoke-virtual/range {p1 .. p1}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->getRight()F

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    const/4 v9, 0x1

    .line 141
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 142
    .line 143
    .line 144
    move-result v2

    .line 145
    const/4 v9, 0x2

    .line 146
    invoke-static/range {v3 .. v9}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F

    .line 147
    .line 148
    .line 149
    move-result v3

    .line 150
    invoke-static {v2, v3}, Ljava/lang/Math;->max(FF)F

    .line 151
    .line 152
    .line 153
    move-result v2

    .line 154
    invoke-static {v1, v2}, Ljava/lang/Math;->max(FF)F

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    const/4 v6, 0x5

    .line 159
    const/4 v7, 0x0

    .line 160
    const/4 v2, 0x0

    .line 161
    const/4 v4, 0x0

    .line 162
    move-object/from16 v1, p1

    .line 163
    .line 164
    move v5, v0

    .line 165
    invoke-static/range {v1 .. v7}, Lcom/th3rdwave/safeareacontext/EdgeInsets;->copy$default(Lcom/th3rdwave/safeareacontext/EdgeInsets;FFFFILjava/lang/Object;)Lcom/th3rdwave/safeareacontext/EdgeInsets;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    return-object v0
.end method

.method private static final getCornerAdaptedInsetsS$cornerInset(Ljava/util/List;FFFFFI)F
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;FFFFFI)F"
        }
    .end annotation

    .line 1
    invoke-interface {p0, p6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-static {p0}, Lmg2;->i(Ljava/lang/Object;)Landroid/view/RoundedCorner;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const/4 v0, 0x0

    .line 10
    if-nez p0, :cond_0

    .line 11
    .line 12
    return v0

    .line 13
    :cond_0
    invoke-static {p0}, Lpe0;->A(Landroid/view/RoundedCorner;)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    int-to-float v1, v1

    .line 18
    invoke-static {p0}, Lmg2;->b(Landroid/view/RoundedCorner;)Landroid/graphics/Point;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    if-eqz p6, :cond_1

    .line 26
    .line 27
    const/4 v2, 0x3

    .line 28
    if-eq p6, v2, :cond_1

    .line 29
    .line 30
    iget p1, p0, Landroid/graphics/Point;->x:I

    .line 31
    .line 32
    int-to-float p1, p1

    .line 33
    add-float/2addr p1, v1

    .line 34
    :goto_0
    sub-float/2addr p1, p2

    .line 35
    goto :goto_1

    .line 36
    :cond_1
    iget p2, p0, Landroid/graphics/Point;->x:I

    .line 37
    .line 38
    int-to-float p2, p2

    .line 39
    sub-float/2addr p2, v1

    .line 40
    goto :goto_0

    .line 41
    :goto_1
    if-eqz p6, :cond_2

    .line 42
    .line 43
    const/4 p2, 0x1

    .line 44
    if-eq p6, p2, :cond_2

    .line 45
    .line 46
    iget p0, p0, Landroid/graphics/Point;->y:I

    .line 47
    .line 48
    int-to-float p0, p0

    .line 49
    add-float/2addr p0, v1

    .line 50
    sub-float/2addr p0, p4

    .line 51
    goto :goto_2

    .line 52
    :cond_2
    iget p0, p0, Landroid/graphics/Point;->y:I

    .line 53
    .line 54
    int-to-float p0, p0

    .line 55
    sub-float/2addr p0, v1

    .line 56
    sub-float p0, p3, p0

    .line 57
    .line 58
    :goto_2
    invoke-static {p1, p0}, Ljava/lang/Math;->max(FF)F

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    sub-float/2addr v1, p0

    .line 63
    invoke-static {v1, p5}, Ljava/lang/Math;->min(FF)F

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    invoke-static {p0, v0}, Ljava/lang/Math;->max(FF)F

    .line 68
    .line 69
    .line 70
    move-result p0

    .line 71
    sget p1, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->ARC_45_DEGREES:F

    .line 72
    .line 73
    mul-float/2addr p0, p1

    .line 74
    invoke-static {p0}, Lhj3;->b(F)I

    .line 75
    .line 76
    .line 77
    move-result p0

    .line 78
    int-to-float p0, p0

    .line 79
    return p0
.end method

.method public static final getRoundedCorners(Landroid/view/View;)Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            ")",
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1f

    .line 7
    .line 8
    if-ge v0, v1, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    return-object p0

    .line 12
    :cond_0
    invoke-static {p0}, Lcom/th3rdwave/safeareacontext/SafeAreaCornerAdaptationKt;->getRoundedCornersS(Landroid/view/View;)Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private static final getRoundedCornersS(Landroid/view/View;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            ")",
            "Ljava/util/List<",
            "Landroid/view/RoundedCorner;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getRootWindowInsets()Landroid/view/WindowInsets;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    new-instance v0, Ljava/util/ArrayList;

    .line 10
    .line 11
    const/4 v1, 0x4

    .line 12
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 13
    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    :goto_0
    if-ge v2, v1, :cond_1

    .line 17
    .line 18
    invoke-static {p0, v2}, Lmg2;->h(Landroid/view/WindowInsets;I)Landroid/view/RoundedCorner;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    return-object v0
.end method
