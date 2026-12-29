.class public abstract Lmy3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Lx9;)Lw32;
    .locals 8

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    new-instance v0, Lw32;

    .line 8
    .line 9
    invoke-static {p0}, Ll60;->n(Lx9;)Landroid/text/PrecomputedText$Params;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-direct {v0, p0}, Lw32;-><init>(Landroid/text/PrecomputedText$Params;)V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :cond_0
    new-instance v2, Landroid/text/TextPaint;

    .line 18
    .line 19
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    invoke-direct {v2, v3}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 24
    .line 25
    .line 26
    sget-object v3, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_LTR:Landroid/text/TextDirectionHeuristic;

    .line 27
    .line 28
    invoke-virtual {p0}, Landroid/widget/TextView;->getBreakStrategy()I

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    invoke-virtual {p0}, Landroid/widget/TextView;->getHyphenationFrequency()I

    .line 33
    .line 34
    .line 35
    move-result v5

    .line 36
    invoke-virtual {p0}, Landroid/widget/TextView;->getTransformationMethod()Landroid/text/method/TransformationMethod;

    .line 37
    .line 38
    .line 39
    move-result-object v6

    .line 40
    instance-of v6, v6, Landroid/text/method/PasswordTransformationMethod;

    .line 41
    .line 42
    if-eqz v6, :cond_1

    .line 43
    .line 44
    sget-object v3, Landroid/text/TextDirectionHeuristics;->LTR:Landroid/text/TextDirectionHeuristic;

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    const/4 v6, 0x1

    .line 48
    const/4 v7, 0x0

    .line 49
    if-lt v0, v1, :cond_3

    .line 50
    .line 51
    invoke-virtual {p0}, Landroid/widget/TextView;->getInputType()I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    and-int/lit8 v0, v0, 0xf

    .line 56
    .line 57
    const/4 v1, 0x3

    .line 58
    if-ne v0, v1, :cond_3

    .line 59
    .line 60
    invoke-virtual {p0}, Landroid/widget/TextView;->getTextLocale()Ljava/util/Locale;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-static {p0}, Landroid/icu/text/DecimalFormatSymbols;->getInstance(Ljava/util/Locale;)Landroid/icu/text/DecimalFormatSymbols;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-static {p0}, Ll60;->d(Landroid/icu/text/DecimalFormatSymbols;)[Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    aget-object p0, p0, v7

    .line 73
    .line 74
    invoke-virtual {p0, v7}, Ljava/lang/String;->codePointAt(I)I

    .line 75
    .line 76
    .line 77
    move-result p0

    .line 78
    invoke-static {p0}, Ljava/lang/Character;->getDirectionality(I)B

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    if-eq p0, v6, :cond_2

    .line 83
    .line 84
    const/4 v0, 0x2

    .line 85
    if-eq p0, v0, :cond_2

    .line 86
    .line 87
    sget-object v3, Landroid/text/TextDirectionHeuristics;->LTR:Landroid/text/TextDirectionHeuristic;

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_2
    sget-object v3, Landroid/text/TextDirectionHeuristics;->RTL:Landroid/text/TextDirectionHeuristic;

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_3
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 94
    .line 95
    .line 96
    move-result v0

    .line 97
    if-eq v0, v6, :cond_4

    .line 98
    .line 99
    move v6, v7

    .line 100
    :cond_4
    invoke-virtual {p0}, Landroid/view/View;->getTextDirection()I

    .line 101
    .line 102
    .line 103
    move-result p0

    .line 104
    packed-switch p0, :pswitch_data_0

    .line 105
    .line 106
    .line 107
    if-eqz v6, :cond_5

    .line 108
    .line 109
    sget-object v3, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_RTL:Landroid/text/TextDirectionHeuristic;

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :pswitch_0
    sget-object v3, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_RTL:Landroid/text/TextDirectionHeuristic;

    .line 113
    .line 114
    goto :goto_0

    .line 115
    :pswitch_1
    sget-object v3, Landroid/text/TextDirectionHeuristics;->LOCALE:Landroid/text/TextDirectionHeuristic;

    .line 116
    .line 117
    goto :goto_0

    .line 118
    :pswitch_2
    sget-object v3, Landroid/text/TextDirectionHeuristics;->RTL:Landroid/text/TextDirectionHeuristic;

    .line 119
    .line 120
    goto :goto_0

    .line 121
    :pswitch_3
    sget-object v3, Landroid/text/TextDirectionHeuristics;->LTR:Landroid/text/TextDirectionHeuristic;

    .line 122
    .line 123
    goto :goto_0

    .line 124
    :pswitch_4
    sget-object v3, Landroid/text/TextDirectionHeuristics;->ANYRTL_LTR:Landroid/text/TextDirectionHeuristic;

    .line 125
    .line 126
    :cond_5
    :goto_0
    :pswitch_5
    new-instance p0, Lw32;

    .line 127
    .line 128
    invoke-direct {p0, v2, v3, v4, v5}, Lw32;-><init>(Landroid/text/TextPaint;Landroid/text/TextDirectionHeuristic;II)V

    .line 129
    .line 130
    .line 131
    return-object p0

    .line 132
    nop

    .line 133
    :pswitch_data_0
    .packed-switch 0x2
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_5
        :pswitch_0
    .end packed-switch
.end method

.method public static b(Landroid/widget/TextView;I)V
    .locals 3

    .line 1
    if-ltz p1, :cond_3

    .line 2
    .line 3
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 4
    .line 5
    const/16 v1, 0x1c

    .line 6
    .line 7
    if-lt v0, v1, :cond_0

    .line 8
    .line 9
    invoke-static {p0, p1}, Ll60;->r(Landroid/widget/TextView;I)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {p0}, Landroid/widget/TextView;->getIncludeFontPadding()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    iget v0, v0, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    iget v0, v0, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 31
    .line 32
    :goto_0
    invoke-static {v0}, Ljava/lang/Math;->abs(I)I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-le p1, v1, :cond_2

    .line 37
    .line 38
    add-int/2addr p1, v0

    .line 39
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    invoke-virtual {p0, v0, p1, v1, v2}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 52
    .line 53
    .line 54
    :cond_2
    return-void

    .line 55
    :cond_3
    invoke-static {}, Lp42;->a()V

    .line 56
    .line 57
    .line 58
    return-void
.end method

.method public static c(Landroid/widget/TextView;I)V
    .locals 3

    .line 1
    if-ltz p1, :cond_2

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getIncludeFontPadding()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    iget v0, v0, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    iget v0, v0, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 21
    .line 22
    :goto_0
    invoke-static {v0}, Ljava/lang/Math;->abs(I)I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-le p1, v1, :cond_1

    .line 27
    .line 28
    sub-int/2addr p1, v0

    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    invoke-virtual {p0, v0, v1, v2, p1}, Landroid/widget/TextView;->setPadding(IIII)V

    .line 42
    .line 43
    .line 44
    :cond_1
    return-void

    .line 45
    :cond_2
    invoke-static {}, Lp42;->a()V

    .line 46
    .line 47
    .line 48
    return-void
.end method

.method public static d(Landroid/widget/TextView;I)V
    .locals 2

    .line 1
    if-ltz p1, :cond_1

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->getFontMetricsInt(Landroid/graphics/Paint$FontMetricsInt;)I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eq p1, v0, :cond_0

    .line 13
    .line 14
    sub-int/2addr p1, v0

    .line 15
    int-to-float p1, p1

    .line 16
    const/high16 v0, 0x3f800000    # 1.0f

    .line 17
    .line 18
    invoke-virtual {p0, p1, v0}, Landroid/widget/TextView;->setLineSpacing(FF)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    invoke-static {}, Lp42;->a()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public static final e(Ljava/util/List;)Ltu1;
    .locals 9

    .line 1
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_a

    .line 11
    .line 12
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    check-cast v1, Lcom/margelo/nitro/camera/Constraint;

    .line 17
    .line 18
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 19
    .line 20
    if-eqz v3, :cond_1

    .line 21
    .line 22
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 23
    .line 24
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 25
    .line 26
    .line 27
    :goto_0
    move-object v1, v2

    .line 28
    goto :goto_1

    .line 29
    :cond_1
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 30
    .line 31
    if-eqz v3, :cond_2

    .line 32
    .line 33
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 34
    .line 35
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_2
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 40
    .line 41
    if-eqz v3, :cond_3

    .line 42
    .line 43
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 44
    .line 45
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    if-nez v1, :cond_8

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_3
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 53
    .line 54
    if-eqz v3, :cond_4

    .line 55
    .line 56
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 57
    .line 58
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_4
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 63
    .line 64
    if-eqz v3, :cond_5

    .line 65
    .line 66
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 67
    .line 68
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_5
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 73
    .line 74
    if-eqz v3, :cond_6

    .line 75
    .line 76
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 77
    .line 78
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_6
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 83
    .line 84
    if-eqz v3, :cond_7

    .line 85
    .line 86
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 87
    .line 88
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :cond_7
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 93
    .line 94
    if-eqz v3, :cond_9

    .line 95
    .line 96
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 97
    .line 98
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 99
    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_8
    :goto_1
    if-eqz v1, :cond_0

    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_9
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    throw v2

    .line 109
    :cond_a
    move-object v1, v2

    .line 110
    :goto_2
    if-eqz v1, :cond_b

    .line 111
    .line 112
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;->getPreviewStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    move-object v5, v0

    .line 117
    goto :goto_3

    .line 118
    :cond_b
    move-object v5, v2

    .line 119
    :goto_3
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    :cond_c
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 124
    .line 125
    .line 126
    move-result v1

    .line 127
    if-eqz v1, :cond_16

    .line 128
    .line 129
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v1

    .line 133
    check-cast v1, Lcom/margelo/nitro/camera/Constraint;

    .line 134
    .line 135
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 136
    .line 137
    if-eqz v3, :cond_d

    .line 138
    .line 139
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 140
    .line 141
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 142
    .line 143
    .line 144
    :goto_4
    move-object v1, v2

    .line 145
    goto :goto_5

    .line 146
    :cond_d
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 147
    .line 148
    if-eqz v3, :cond_e

    .line 149
    .line 150
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 151
    .line 152
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 153
    .line 154
    .line 155
    move-result-object v1

    .line 156
    if-nez v1, :cond_14

    .line 157
    .line 158
    goto :goto_4

    .line 159
    :cond_e
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 160
    .line 161
    if-eqz v3, :cond_f

    .line 162
    .line 163
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 164
    .line 165
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 166
    .line 167
    .line 168
    goto :goto_4

    .line 169
    :cond_f
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 170
    .line 171
    if-eqz v3, :cond_10

    .line 172
    .line 173
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 174
    .line 175
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 176
    .line 177
    .line 178
    goto :goto_4

    .line 179
    :cond_10
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 180
    .line 181
    if-eqz v3, :cond_11

    .line 182
    .line 183
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 184
    .line 185
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 186
    .line 187
    .line 188
    goto :goto_4

    .line 189
    :cond_11
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 190
    .line 191
    if-eqz v3, :cond_12

    .line 192
    .line 193
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 194
    .line 195
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 196
    .line 197
    .line 198
    goto :goto_4

    .line 199
    :cond_12
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 200
    .line 201
    if-eqz v3, :cond_13

    .line 202
    .line 203
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 204
    .line 205
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 206
    .line 207
    .line 208
    goto :goto_4

    .line 209
    :cond_13
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 210
    .line 211
    if-eqz v3, :cond_15

    .line 212
    .line 213
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 214
    .line 215
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 216
    .line 217
    .line 218
    goto :goto_4

    .line 219
    :cond_14
    :goto_5
    if-eqz v1, :cond_c

    .line 220
    .line 221
    goto :goto_6

    .line 222
    :cond_15
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 223
    .line 224
    .line 225
    throw v2

    .line 226
    :cond_16
    move-object v1, v2

    .line 227
    :goto_6
    if-eqz v1, :cond_17

    .line 228
    .line 229
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;->getVideoStabilizationMode()Lcom/margelo/nitro/camera/TargetStabilizationMode;

    .line 230
    .line 231
    .line 232
    move-result-object v0

    .line 233
    move-object v6, v0

    .line 234
    goto :goto_7

    .line 235
    :cond_17
    move-object v6, v2

    .line 236
    :goto_7
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 237
    .line 238
    .line 239
    move-result-object v0

    .line 240
    :cond_18
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 241
    .line 242
    .line 243
    move-result v1

    .line 244
    if-eqz v1, :cond_22

    .line 245
    .line 246
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 247
    .line 248
    .line 249
    move-result-object v1

    .line 250
    check-cast v1, Lcom/margelo/nitro/camera/Constraint;

    .line 251
    .line 252
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 253
    .line 254
    if-eqz v3, :cond_19

    .line 255
    .line 256
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$First;

    .line 257
    .line 258
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 259
    .line 260
    .line 261
    :goto_8
    move-object v1, v2

    .line 262
    goto :goto_9

    .line 263
    :cond_19
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 264
    .line 265
    if-eqz v3, :cond_1a

    .line 266
    .line 267
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 268
    .line 269
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 270
    .line 271
    .line 272
    goto :goto_8

    .line 273
    :cond_1a
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 274
    .line 275
    if-eqz v3, :cond_1b

    .line 276
    .line 277
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 278
    .line 279
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 280
    .line 281
    .line 282
    goto :goto_8

    .line 283
    :cond_1b
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 284
    .line 285
    if-eqz v3, :cond_1c

    .line 286
    .line 287
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 288
    .line 289
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 290
    .line 291
    .line 292
    goto :goto_8

    .line 293
    :cond_1c
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 294
    .line 295
    if-eqz v3, :cond_1d

    .line 296
    .line 297
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 298
    .line 299
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 300
    .line 301
    .line 302
    move-result-object v1

    .line 303
    if-nez v1, :cond_20

    .line 304
    .line 305
    goto :goto_8

    .line 306
    :cond_1d
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 307
    .line 308
    if-eqz v3, :cond_1e

    .line 309
    .line 310
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 311
    .line 312
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 313
    .line 314
    .line 315
    goto :goto_8

    .line 316
    :cond_1e
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 317
    .line 318
    if-eqz v3, :cond_1f

    .line 319
    .line 320
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 321
    .line 322
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 323
    .line 324
    .line 325
    goto :goto_8

    .line 326
    :cond_1f
    instance-of v3, v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 327
    .line 328
    if-eqz v3, :cond_21

    .line 329
    .line 330
    check-cast v1, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 331
    .line 332
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 333
    .line 334
    .line 335
    goto :goto_8

    .line 336
    :cond_20
    :goto_9
    if-eqz v1, :cond_18

    .line 337
    .line 338
    goto :goto_a

    .line 339
    :cond_21
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 340
    .line 341
    .line 342
    throw v2

    .line 343
    :cond_22
    move-object v1, v2

    .line 344
    :goto_a
    if-eqz v1, :cond_23

    .line 345
    .line 346
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;->getVideoDynamicRange()Lcom/margelo/nitro/camera/TargetDynamicRange;

    .line 347
    .line 348
    .line 349
    move-result-object v0

    .line 350
    move-object v7, v0

    .line 351
    goto :goto_b

    .line 352
    :cond_23
    move-object v7, v2

    .line 353
    :goto_b
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 354
    .line 355
    .line 356
    move-result-object p0

    .line 357
    :cond_24
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 358
    .line 359
    .line 360
    move-result v0

    .line 361
    if-eqz v0, :cond_2e

    .line 362
    .line 363
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 364
    .line 365
    .line 366
    move-result-object v0

    .line 367
    check-cast v0, Lcom/margelo/nitro/camera/Constraint;

    .line 368
    .line 369
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$First;

    .line 370
    .line 371
    if-eqz v1, :cond_25

    .line 372
    .line 373
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$First;

    .line 374
    .line 375
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$First;->a()Lcom/margelo/nitro/camera/FPSConstraint;

    .line 376
    .line 377
    .line 378
    :goto_c
    move-object v0, v2

    .line 379
    goto :goto_d

    .line 380
    :cond_25
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 381
    .line 382
    if-eqz v1, :cond_26

    .line 383
    .line 384
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Second;

    .line 385
    .line 386
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Second;->a()Lcom/margelo/nitro/camera/VideoStabilizationModeConstraint;

    .line 387
    .line 388
    .line 389
    goto :goto_c

    .line 390
    :cond_26
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 391
    .line 392
    if-eqz v1, :cond_27

    .line 393
    .line 394
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Third;

    .line 395
    .line 396
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Third;->a()Lcom/margelo/nitro/camera/PreviewStabilizationModeConstraint;

    .line 397
    .line 398
    .line 399
    goto :goto_c

    .line 400
    :cond_27
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 401
    .line 402
    if-eqz v1, :cond_28

    .line 403
    .line 404
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Fourth;

    .line 405
    .line 406
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Fourth;->a()Lcom/margelo/nitro/camera/ResolutionBiasConstraint;

    .line 407
    .line 408
    .line 409
    goto :goto_c

    .line 410
    :cond_28
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 411
    .line 412
    if-eqz v1, :cond_29

    .line 413
    .line 414
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Fifth;

    .line 415
    .line 416
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Fifth;->a()Lcom/margelo/nitro/camera/VideoDynamicRangeConstraint;

    .line 417
    .line 418
    .line 419
    goto :goto_c

    .line 420
    :cond_29
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 421
    .line 422
    if-eqz v1, :cond_2a

    .line 423
    .line 424
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Sixth;

    .line 425
    .line 426
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Sixth;->a()Lcom/margelo/nitro/camera/PhotoHDRConstraint;

    .line 427
    .line 428
    .line 429
    move-result-object v0

    .line 430
    if-nez v0, :cond_2c

    .line 431
    .line 432
    goto :goto_c

    .line 433
    :cond_2a
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 434
    .line 435
    if-eqz v1, :cond_2b

    .line 436
    .line 437
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Seventh;

    .line 438
    .line 439
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Seventh;->a()Lcom/margelo/nitro/camera/PixelFormatConstraint;

    .line 440
    .line 441
    .line 442
    goto :goto_c

    .line 443
    :cond_2b
    instance-of v1, v0, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 444
    .line 445
    if-eqz v1, :cond_2d

    .line 446
    .line 447
    check-cast v0, Lcom/margelo/nitro/camera/Constraint$Eigth;

    .line 448
    .line 449
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/Constraint$Eigth;->a()Lcom/margelo/nitro/camera/BinnedConstraint;

    .line 450
    .line 451
    .line 452
    goto :goto_c

    .line 453
    :cond_2c
    :goto_d
    if-eqz v0, :cond_24

    .line 454
    .line 455
    goto :goto_e

    .line 456
    :cond_2d
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 457
    .line 458
    .line 459
    throw v2

    .line 460
    :cond_2e
    move-object v0, v2

    .line 461
    :goto_e
    if-eqz v0, :cond_2f

    .line 462
    .line 463
    invoke-virtual {v0}, Lcom/margelo/nitro/camera/PhotoHDRConstraint;->getPhotoHDR()Z

    .line 464
    .line 465
    .line 466
    move-result p0

    .line 467
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 468
    .line 469
    .line 470
    move-result-object v2

    .line 471
    :cond_2f
    move-object v8, v2

    .line 472
    new-instance v3, Ltu1;

    .line 473
    .line 474
    const/4 v4, 0x0

    .line 475
    invoke-direct/range {v3 .. v8}, Ltu1;-><init>(Landroid/util/Range;Lcom/margelo/nitro/camera/TargetStabilizationMode;Lcom/margelo/nitro/camera/TargetStabilizationMode;Lcom/margelo/nitro/camera/TargetDynamicRange;Ljava/lang/Boolean;)V

    .line 476
    .line 477
    .line 478
    return-object v3
.end method

.method public static f(Landroid/view/ActionMode$Callback;)Landroid/view/ActionMode$Callback;
    .locals 2

    .line 1
    instance-of v0, p0, Lnw2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 6
    .line 7
    const/16 v1, 0x1a

    .line 8
    .line 9
    if-lt v0, v1, :cond_0

    .line 10
    .line 11
    check-cast p0, Lnw2;

    .line 12
    .line 13
    iget-object p0, p0, Lnw2;->a:Landroid/view/ActionMode$Callback;

    .line 14
    .line 15
    :cond_0
    return-object p0
.end method

.method public static g(Landroid/view/ActionMode$Callback;Landroid/widget/TextView;)Landroid/view/ActionMode$Callback;
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    const/16 v1, 0x1b

    .line 8
    .line 9
    if-gt v0, v1, :cond_0

    .line 10
    .line 11
    instance-of v0, p0, Lnw2;

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    new-instance v0, Lnw2;

    .line 18
    .line 19
    invoke-direct {v0, p0, p1}, Lnw2;-><init>(Landroid/view/ActionMode$Callback;Landroid/widget/TextView;)V

    .line 20
    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_0
    return-object p0
.end method
