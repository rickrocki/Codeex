.class public final Lt9;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroid/widget/TextView;

.field public b:Lk50;

.field public c:Lk50;

.field public d:Lk50;

.field public e:Lk50;

.field public f:Lk50;

.field public g:Lk50;

.field public h:Lk50;

.field public final i:Lca;

.field public j:I

.field public k:I

.field public l:Landroid/graphics/Typeface;

.field public m:Z


# direct methods
.method public constructor <init>(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lt9;->j:I

    .line 6
    .line 7
    const/4 v0, -0x1

    .line 8
    iput v0, p0, Lt9;->k:I

    .line 9
    .line 10
    iput-object p1, p0, Lt9;->a:Landroid/widget/TextView;

    .line 11
    .line 12
    new-instance v0, Lca;

    .line 13
    .line 14
    invoke-direct {v0, p1}, Lca;-><init>(Landroid/widget/TextView;)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lt9;->i:Lca;

    .line 18
    .line 19
    return-void
.end method

.method public static c(Landroid/content/Context;Lm8;I)Lk50;
    .locals 1

    .line 1
    monitor-enter p1

    .line 2
    :try_start_0
    iget-object v0, p1, Lm8;->a:Lje2;

    .line 3
    .line 4
    invoke-virtual {v0, p0, p2}, Lje2;->g(Landroid/content/Context;I)Landroid/content/res/ColorStateList;

    .line 5
    .line 6
    .line 7
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    monitor-exit p1

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    new-instance p1, Lk50;

    .line 12
    .line 13
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    const/4 p2, 0x1

    .line 17
    iput-boolean p2, p1, Lk50;->b:Z

    .line 18
    .line 19
    iput-object p0, p1, Lk50;->c:Ljava/lang/Object;

    .line 20
    .line 21
    return-object p1

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return-object p0

    .line 24
    :goto_0
    :try_start_1
    monitor-exit p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 25
    throw p0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    goto :goto_0
.end method

.method public static h(Landroid/view/inputmethod/EditorInfo;Landroid/view/inputmethod/InputConnection;Landroid/widget/TextView;)V
    .locals 11

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1e

    .line 4
    .line 5
    if-ge v0, v1, :cond_a

    .line 6
    .line 7
    if-eqz p1, :cond_a

    .line 8
    .line 9
    invoke-virtual {p2}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    if-lt v0, v1, :cond_0

    .line 14
    .line 15
    invoke-static {p0, p1}, Lb1;->h(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    if-lt v0, v1, :cond_1

    .line 23
    .line 24
    invoke-static {p0, p1}, Lb1;->h(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_1
    iget p2, p0, Landroid/view/inputmethod/EditorInfo;->initialSelStart:I

    .line 29
    .line 30
    iget v0, p0, Landroid/view/inputmethod/EditorInfo;->initialSelEnd:I

    .line 31
    .line 32
    if-gt p2, v0, :cond_2

    .line 33
    .line 34
    move v10, v0

    .line 35
    move v0, p2

    .line 36
    move p2, v10

    .line 37
    :cond_2
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    const/4 v2, 0x0

    .line 42
    const/4 v3, 0x0

    .line 43
    if-ltz v0, :cond_9

    .line 44
    .line 45
    if-gt p2, v1, :cond_9

    .line 46
    .line 47
    iget v4, p0, Landroid/view/inputmethod/EditorInfo;->inputType:I

    .line 48
    .line 49
    and-int/lit16 v4, v4, 0xfff

    .line 50
    .line 51
    const/16 v5, 0x81

    .line 52
    .line 53
    if-eq v4, v5, :cond_8

    .line 54
    .line 55
    const/16 v5, 0xe1

    .line 56
    .line 57
    if-eq v4, v5, :cond_8

    .line 58
    .line 59
    const/16 v5, 0x12

    .line 60
    .line 61
    if-eq v4, v5, :cond_8

    .line 62
    .line 63
    const/16 v3, 0x800

    .line 64
    .line 65
    if-gt v1, v3, :cond_3

    .line 66
    .line 67
    invoke-static {p0, p1, v0, p2}, Leq1;->c(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;II)V

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :cond_3
    sub-int v1, p2, v0

    .line 72
    .line 73
    const/16 v3, 0x400

    .line 74
    .line 75
    if-le v1, v3, :cond_4

    .line 76
    .line 77
    move v3, v2

    .line 78
    goto :goto_0

    .line 79
    :cond_4
    move v3, v1

    .line 80
    :goto_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 81
    .line 82
    .line 83
    move-result v4

    .line 84
    sub-int/2addr v4, p2

    .line 85
    rsub-int v5, v3, 0x800

    .line 86
    .line 87
    const-wide v6, 0x3fe999999999999aL    # 0.8

    .line 88
    .line 89
    .line 90
    .line 91
    .line 92
    int-to-double v8, v5

    .line 93
    mul-double/2addr v8, v6

    .line 94
    double-to-int v6, v8

    .line 95
    invoke-static {v0, v6}, Ljava/lang/Math;->min(II)I

    .line 96
    .line 97
    .line 98
    move-result v6

    .line 99
    sub-int v6, v5, v6

    .line 100
    .line 101
    invoke-static {v4, v6}, Ljava/lang/Math;->min(II)I

    .line 102
    .line 103
    .line 104
    move-result v4

    .line 105
    sub-int/2addr v5, v4

    .line 106
    invoke-static {v0, v5}, Ljava/lang/Math;->min(II)I

    .line 107
    .line 108
    .line 109
    move-result v5

    .line 110
    sub-int/2addr v0, v5

    .line 111
    invoke-interface {p1, v0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 112
    .line 113
    .line 114
    move-result v6

    .line 115
    invoke-static {v6}, Ljava/lang/Character;->isLowSurrogate(C)Z

    .line 116
    .line 117
    .line 118
    move-result v6

    .line 119
    if-eqz v6, :cond_5

    .line 120
    .line 121
    add-int/lit8 v0, v0, 0x1

    .line 122
    .line 123
    add-int/lit8 v5, v5, -0x1

    .line 124
    .line 125
    :cond_5
    add-int v6, p2, v4

    .line 126
    .line 127
    const/4 v7, 0x1

    .line 128
    sub-int/2addr v6, v7

    .line 129
    invoke-interface {p1, v6}, Ljava/lang/CharSequence;->charAt(I)C

    .line 130
    .line 131
    .line 132
    move-result v6

    .line 133
    invoke-static {v6}, Ljava/lang/Character;->isHighSurrogate(C)Z

    .line 134
    .line 135
    .line 136
    move-result v6

    .line 137
    if-eqz v6, :cond_6

    .line 138
    .line 139
    add-int/lit8 v4, v4, -0x1

    .line 140
    .line 141
    :cond_6
    add-int v6, v5, v3

    .line 142
    .line 143
    add-int v8, v6, v4

    .line 144
    .line 145
    if-eq v3, v1, :cond_7

    .line 146
    .line 147
    add-int v1, v0, v5

    .line 148
    .line 149
    invoke-interface {p1, v0, v1}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    add-int/2addr v4, p2

    .line 154
    invoke-interface {p1, p2, v4}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    const/4 p2, 0x2

    .line 159
    new-array p2, p2, [Ljava/lang/CharSequence;

    .line 160
    .line 161
    aput-object v0, p2, v2

    .line 162
    .line 163
    aput-object p1, p2, v7

    .line 164
    .line 165
    invoke-static {p2}, Landroid/text/TextUtils;->concat([Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    goto :goto_1

    .line 170
    :cond_7
    add-int/2addr v8, v0

    .line 171
    invoke-interface {p1, v0, v8}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 172
    .line 173
    .line 174
    move-result-object p1

    .line 175
    :goto_1
    invoke-static {p0, p1, v5, v6}, Leq1;->c(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;II)V

    .line 176
    .line 177
    .line 178
    return-void

    .line 179
    :cond_8
    invoke-static {p0, v3, v2, v2}, Leq1;->c(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;II)V

    .line 180
    .line 181
    .line 182
    return-void

    .line 183
    :cond_9
    invoke-static {p0, v3, v2, v2}, Leq1;->c(Landroid/view/inputmethod/EditorInfo;Ljava/lang/CharSequence;II)V

    .line 184
    .line 185
    .line 186
    :cond_a
    return-void
.end method


# virtual methods
.method public final a(Landroid/graphics/drawable/Drawable;Lk50;)V
    .locals 1

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lt9;->a:Landroid/widget/TextView;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getDrawableState()[I

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object v0, Lm8;->b:Landroid/graphics/PorterDuff$Mode;

    .line 12
    .line 13
    invoke-static {p1, p2, p0}, Lje2;->i(Landroid/graphics/drawable/Drawable;Lk50;[I)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public final b()V
    .locals 6

    .line 1
    iget-object v0, p0, Lt9;->b:Lk50;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const/4 v2, 0x0

    .line 5
    iget-object v3, p0, Lt9;->a:Landroid/widget/TextView;

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lt9;->c:Lk50;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    iget-object v0, p0, Lt9;->d:Lk50;

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lt9;->e:Lk50;

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    :cond_0
    invoke-virtual {v3}, Landroid/widget/TextView;->getCompoundDrawables()[Landroid/graphics/drawable/Drawable;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    aget-object v4, v0, v2

    .line 26
    .line 27
    iget-object v5, p0, Lt9;->b:Lk50;

    .line 28
    .line 29
    invoke-virtual {p0, v4, v5}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 30
    .line 31
    .line 32
    const/4 v4, 0x1

    .line 33
    aget-object v4, v0, v4

    .line 34
    .line 35
    iget-object v5, p0, Lt9;->c:Lk50;

    .line 36
    .line 37
    invoke-virtual {p0, v4, v5}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 38
    .line 39
    .line 40
    aget-object v4, v0, v1

    .line 41
    .line 42
    iget-object v5, p0, Lt9;->d:Lk50;

    .line 43
    .line 44
    invoke-virtual {p0, v4, v5}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 45
    .line 46
    .line 47
    const/4 v4, 0x3

    .line 48
    aget-object v0, v0, v4

    .line 49
    .line 50
    iget-object v4, p0, Lt9;->e:Lk50;

    .line 51
    .line 52
    invoke-virtual {p0, v0, v4}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 53
    .line 54
    .line 55
    :cond_1
    iget-object v0, p0, Lt9;->f:Lk50;

    .line 56
    .line 57
    if-nez v0, :cond_2

    .line 58
    .line 59
    iget-object v0, p0, Lt9;->g:Lk50;

    .line 60
    .line 61
    if-nez v0, :cond_2

    .line 62
    .line 63
    return-void

    .line 64
    :cond_2
    invoke-virtual {v3}, Landroid/widget/TextView;->getCompoundDrawablesRelative()[Landroid/graphics/drawable/Drawable;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    aget-object v2, v0, v2

    .line 69
    .line 70
    iget-object v3, p0, Lt9;->f:Lk50;

    .line 71
    .line 72
    invoke-virtual {p0, v2, v3}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 73
    .line 74
    .line 75
    aget-object v0, v0, v1

    .line 76
    .line 77
    iget-object v1, p0, Lt9;->g:Lk50;

    .line 78
    .line 79
    invoke-virtual {p0, v0, v1}, Lt9;->a(Landroid/graphics/drawable/Drawable;Lk50;)V

    .line 80
    .line 81
    .line 82
    return-void
.end method

.method public final d()Landroid/content/res/ColorStateList;
    .locals 0

    .line 1
    iget-object p0, p0, Lt9;->h:Lk50;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lk50;->c:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Landroid/content/res/ColorStateList;

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return-object p0
.end method

.method public final e()Landroid/graphics/PorterDuff$Mode;
    .locals 0

    .line 1
    iget-object p0, p0, Lt9;->h:Lk50;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lk50;->d:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Landroid/graphics/PorterDuff$Mode;

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return-object p0
.end method

.method public final f(Landroid/util/AttributeSet;I)V
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v3, p1

    .line 4
    .line 5
    move/from16 v5, p2

    .line 6
    .line 7
    iget-object v1, v0, Lt9;->a:Landroid/widget/TextView;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v7

    .line 13
    invoke-static {}, Lm8;->a()Lm8;

    .line 14
    .line 15
    .line 16
    move-result-object v8

    .line 17
    sget-object v2, Lm82;->h:[I

    .line 18
    .line 19
    invoke-static {v7, v3, v2, v5}, Lhi2;->j(Landroid/content/Context;Landroid/util/AttributeSet;[II)Lhi2;

    .line 20
    .line 21
    .line 22
    move-result-object v9

    .line 23
    move-object v3, v2

    .line 24
    invoke-virtual {v1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    iget-object v4, v9, Lhi2;->Y:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v4, Landroid/content/res/TypedArray;

    .line 31
    .line 32
    move v6, v5

    .line 33
    move-object v5, v4

    .line 34
    move-object/from16 v4, p1

    .line 35
    .line 36
    invoke-static/range {v1 .. v6}, Lu63;->l(Landroid/view/View;Landroid/content/Context;[ILandroid/util/AttributeSet;Landroid/content/res/TypedArray;I)V

    .line 37
    .line 38
    .line 39
    move-object v3, v4

    .line 40
    move v5, v6

    .line 41
    move-object v6, v1

    .line 42
    iget-object v1, v9, Lhi2;->Y:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v1, Landroid/content/res/TypedArray;

    .line 45
    .line 46
    const/4 v10, 0x0

    .line 47
    const/4 v11, -0x1

    .line 48
    invoke-virtual {v1, v10, v11}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    const/4 v12, 0x3

    .line 53
    invoke-virtual {v1, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 54
    .line 55
    .line 56
    move-result v4

    .line 57
    if-eqz v4, :cond_0

    .line 58
    .line 59
    invoke-virtual {v1, v12, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 60
    .line 61
    .line 62
    move-result v4

    .line 63
    invoke-static {v7, v8, v4}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    iput-object v4, v0, Lt9;->b:Lk50;

    .line 68
    .line 69
    :cond_0
    const/4 v13, 0x1

    .line 70
    invoke-virtual {v1, v13}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    if-eqz v4, :cond_1

    .line 75
    .line 76
    invoke-virtual {v1, v13, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    invoke-static {v7, v8, v4}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 81
    .line 82
    .line 83
    move-result-object v4

    .line 84
    iput-object v4, v0, Lt9;->c:Lk50;

    .line 85
    .line 86
    :cond_1
    const/4 v14, 0x4

    .line 87
    invoke-virtual {v1, v14}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-eqz v4, :cond_2

    .line 92
    .line 93
    invoke-virtual {v1, v14, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    invoke-static {v7, v8, v4}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 98
    .line 99
    .line 100
    move-result-object v4

    .line 101
    iput-object v4, v0, Lt9;->d:Lk50;

    .line 102
    .line 103
    :cond_2
    const/4 v15, 0x2

    .line 104
    invoke-virtual {v1, v15}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 105
    .line 106
    .line 107
    move-result v4

    .line 108
    if-eqz v4, :cond_3

    .line 109
    .line 110
    invoke-virtual {v1, v15, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 111
    .line 112
    .line 113
    move-result v4

    .line 114
    invoke-static {v7, v8, v4}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    iput-object v4, v0, Lt9;->e:Lk50;

    .line 119
    .line 120
    :cond_3
    const/4 v4, 0x5

    .line 121
    invoke-virtual {v1, v4}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 122
    .line 123
    .line 124
    move-result v16

    .line 125
    if-eqz v16, :cond_4

    .line 126
    .line 127
    invoke-virtual {v1, v4, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 128
    .line 129
    .line 130
    move-result v12

    .line 131
    invoke-static {v7, v8, v12}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 132
    .line 133
    .line 134
    move-result-object v12

    .line 135
    iput-object v12, v0, Lt9;->f:Lk50;

    .line 136
    .line 137
    :cond_4
    const/4 v12, 0x6

    .line 138
    invoke-virtual {v1, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 139
    .line 140
    .line 141
    move-result v17

    .line 142
    if-eqz v17, :cond_5

    .line 143
    .line 144
    invoke-virtual {v1, v12, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 145
    .line 146
    .line 147
    move-result v1

    .line 148
    invoke-static {v7, v8, v1}, Lt9;->c(Landroid/content/Context;Lm8;I)Lk50;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    iput-object v1, v0, Lt9;->g:Lk50;

    .line 153
    .line 154
    :cond_5
    invoke-virtual {v9}, Lhi2;->l()V

    .line 155
    .line 156
    .line 157
    invoke-virtual {v6}, Landroid/widget/TextView;->getTransformationMethod()Landroid/text/method/TransformationMethod;

    .line 158
    .line 159
    .line 160
    move-result-object v1

    .line 161
    instance-of v1, v1, Landroid/text/method/PasswordTransformationMethod;

    .line 162
    .line 163
    const/16 v9, 0x1a

    .line 164
    .line 165
    sget-object v4, Lm82;->w:[I

    .line 166
    .line 167
    const/16 v12, 0xe

    .line 168
    .line 169
    const/16 v13, 0xd

    .line 170
    .line 171
    const/16 v15, 0xf

    .line 172
    .line 173
    if-eq v2, v11, :cond_9

    .line 174
    .line 175
    new-instance v14, Lhi2;

    .line 176
    .line 177
    invoke-virtual {v7, v2, v4}, Landroid/content/Context;->obtainStyledAttributes(I[I)Landroid/content/res/TypedArray;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    invoke-direct {v14, v7, v2}, Lhi2;-><init>(Landroid/content/Context;Landroid/content/res/TypedArray;)V

    .line 182
    .line 183
    .line 184
    if-nez v1, :cond_6

    .line 185
    .line 186
    invoke-virtual {v2, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 187
    .line 188
    .line 189
    move-result v20

    .line 190
    if-eqz v20, :cond_6

    .line 191
    .line 192
    invoke-virtual {v2, v12, v10}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 193
    .line 194
    .line 195
    move-result v20

    .line 196
    move/from16 v21, v20

    .line 197
    .line 198
    const/16 v20, 0x1

    .line 199
    .line 200
    goto :goto_0

    .line 201
    :cond_6
    move/from16 v20, v10

    .line 202
    .line 203
    move/from16 v21, v20

    .line 204
    .line 205
    :goto_0
    invoke-virtual {v0, v7, v14}, Lt9;->n(Landroid/content/Context;Lhi2;)V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v2, v15}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 209
    .line 210
    .line 211
    move-result v22

    .line 212
    if-eqz v22, :cond_7

    .line 213
    .line 214
    invoke-virtual {v2, v15}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v22

    .line 218
    goto :goto_1

    .line 219
    :cond_7
    const/16 v22, 0x0

    .line 220
    .line 221
    :goto_1
    sget v11, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 222
    .line 223
    if-lt v11, v9, :cond_8

    .line 224
    .line 225
    invoke-virtual {v2, v13}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 226
    .line 227
    .line 228
    move-result v11

    .line 229
    if-eqz v11, :cond_8

    .line 230
    .line 231
    invoke-virtual {v2, v13}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 232
    .line 233
    .line 234
    move-result-object v2

    .line 235
    goto :goto_2

    .line 236
    :cond_8
    const/4 v2, 0x0

    .line 237
    :goto_2
    invoke-virtual {v14}, Lhi2;->l()V

    .line 238
    .line 239
    .line 240
    goto :goto_3

    .line 241
    :cond_9
    move/from16 v20, v10

    .line 242
    .line 243
    move/from16 v21, v20

    .line 244
    .line 245
    const/4 v2, 0x0

    .line 246
    const/16 v22, 0x0

    .line 247
    .line 248
    :goto_3
    new-instance v11, Lhi2;

    .line 249
    .line 250
    invoke-virtual {v7, v3, v4, v5, v10}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 251
    .line 252
    .line 253
    move-result-object v4

    .line 254
    invoke-direct {v11, v7, v4}, Lhi2;-><init>(Landroid/content/Context;Landroid/content/res/TypedArray;)V

    .line 255
    .line 256
    .line 257
    if-nez v1, :cond_a

    .line 258
    .line 259
    invoke-virtual {v4, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 260
    .line 261
    .line 262
    move-result v14

    .line 263
    if-eqz v14, :cond_a

    .line 264
    .line 265
    invoke-virtual {v4, v12, v10}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 266
    .line 267
    .line 268
    move-result v21

    .line 269
    const/16 v20, 0x1

    .line 270
    .line 271
    :cond_a
    move/from16 v12, v21

    .line 272
    .line 273
    invoke-virtual {v4, v15}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 274
    .line 275
    .line 276
    move-result v14

    .line 277
    if-eqz v14, :cond_b

    .line 278
    .line 279
    invoke-virtual {v4, v15}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 280
    .line 281
    .line 282
    move-result-object v22

    .line 283
    :cond_b
    sget v14, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 284
    .line 285
    if-lt v14, v9, :cond_c

    .line 286
    .line 287
    invoke-virtual {v4, v13}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 288
    .line 289
    .line 290
    move-result v9

    .line 291
    if-eqz v9, :cond_c

    .line 292
    .line 293
    invoke-virtual {v4, v13}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 294
    .line 295
    .line 296
    move-result-object v2

    .line 297
    :cond_c
    const/16 v9, 0x1c

    .line 298
    .line 299
    if-lt v14, v9, :cond_d

    .line 300
    .line 301
    invoke-virtual {v4, v10}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 302
    .line 303
    .line 304
    move-result v9

    .line 305
    if-eqz v9, :cond_d

    .line 306
    .line 307
    const/4 v9, -0x1

    .line 308
    invoke-virtual {v4, v10, v9}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 309
    .line 310
    .line 311
    move-result v4

    .line 312
    if-nez v4, :cond_d

    .line 313
    .line 314
    const/4 v4, 0x0

    .line 315
    invoke-virtual {v6, v10, v4}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 316
    .line 317
    .line 318
    :cond_d
    invoke-virtual {v0, v7, v11}, Lt9;->n(Landroid/content/Context;Lhi2;)V

    .line 319
    .line 320
    .line 321
    invoke-virtual {v11}, Lhi2;->l()V

    .line 322
    .line 323
    .line 324
    if-nez v1, :cond_e

    .line 325
    .line 326
    if-eqz v20, :cond_e

    .line 327
    .line 328
    invoke-virtual {v6, v12}, Landroid/widget/TextView;->setAllCaps(Z)V

    .line 329
    .line 330
    .line 331
    :cond_e
    iget-object v1, v0, Lt9;->l:Landroid/graphics/Typeface;

    .line 332
    .line 333
    if-eqz v1, :cond_10

    .line 334
    .line 335
    iget v4, v0, Lt9;->k:I

    .line 336
    .line 337
    const/4 v9, -0x1

    .line 338
    if-ne v4, v9, :cond_f

    .line 339
    .line 340
    iget v4, v0, Lt9;->j:I

    .line 341
    .line 342
    invoke-virtual {v6, v1, v4}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 343
    .line 344
    .line 345
    goto :goto_4

    .line 346
    :cond_f
    invoke-virtual {v6, v1}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 347
    .line 348
    .line 349
    :cond_10
    :goto_4
    if-eqz v2, :cond_11

    .line 350
    .line 351
    invoke-static {v6, v2}, Lr9;->d(Landroid/widget/TextView;Ljava/lang/String;)Z

    .line 352
    .line 353
    .line 354
    :cond_11
    if-eqz v22, :cond_12

    .line 355
    .line 356
    invoke-static/range {v22 .. v22}, Lq9;->a(Ljava/lang/String;)Landroid/os/LocaleList;

    .line 357
    .line 358
    .line 359
    move-result-object v1

    .line 360
    invoke-static {v6, v1}, Lq9;->b(Landroid/widget/TextView;Landroid/os/LocaleList;)V

    .line 361
    .line 362
    .line 363
    :cond_12
    iget-object v9, v0, Lt9;->i:Lca;

    .line 364
    .line 365
    iget-object v11, v9, Lca;->j:Landroid/content/Context;

    .line 366
    .line 367
    sget-object v2, Lm82;->i:[I

    .line 368
    .line 369
    invoke-virtual {v11, v3, v2, v5, v10}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 370
    .line 371
    .line 372
    move-result-object v4

    .line 373
    iget-object v0, v9, Lca;->i:Landroid/widget/TextView;

    .line 374
    .line 375
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 376
    .line 377
    .line 378
    move-result-object v1

    .line 379
    const/4 v12, 0x5

    .line 380
    invoke-static/range {v0 .. v5}, Lu63;->l(Landroid/view/View;Landroid/content/Context;[ILandroid/util/AttributeSet;Landroid/content/res/TypedArray;I)V

    .line 381
    .line 382
    .line 383
    invoke-virtual {v4, v12}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 384
    .line 385
    .line 386
    move-result v0

    .line 387
    if-eqz v0, :cond_13

    .line 388
    .line 389
    invoke-virtual {v4, v12, v10}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 390
    .line 391
    .line 392
    move-result v0

    .line 393
    iput v0, v9, Lca;->a:I

    .line 394
    .line 395
    :cond_13
    const/4 v0, 0x4

    .line 396
    invoke-virtual {v4, v0}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 397
    .line 398
    .line 399
    move-result v1

    .line 400
    const/high16 v5, -0x40800000    # -1.0f

    .line 401
    .line 402
    if-eqz v1, :cond_14

    .line 403
    .line 404
    invoke-virtual {v4, v0, v5}, Landroid/content/res/TypedArray;->getDimension(IF)F

    .line 405
    .line 406
    .line 407
    move-result v0

    .line 408
    :goto_5
    const/4 v1, 0x2

    .line 409
    goto :goto_6

    .line 410
    :cond_14
    move v0, v5

    .line 411
    goto :goto_5

    .line 412
    :goto_6
    invoke-virtual {v4, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 413
    .line 414
    .line 415
    move-result v14

    .line 416
    if-eqz v14, :cond_15

    .line 417
    .line 418
    invoke-virtual {v4, v1, v5}, Landroid/content/res/TypedArray;->getDimension(IF)F

    .line 419
    .line 420
    .line 421
    move-result v14

    .line 422
    :goto_7
    const/4 v1, 0x1

    .line 423
    goto :goto_8

    .line 424
    :cond_15
    move v14, v5

    .line 425
    goto :goto_7

    .line 426
    :goto_8
    invoke-virtual {v4, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 427
    .line 428
    .line 429
    move-result v17

    .line 430
    if-eqz v17, :cond_16

    .line 431
    .line 432
    invoke-virtual {v4, v1, v5}, Landroid/content/res/TypedArray;->getDimension(IF)F

    .line 433
    .line 434
    .line 435
    move-result v17

    .line 436
    :goto_9
    const/4 v1, 0x3

    .line 437
    goto :goto_a

    .line 438
    :cond_16
    move/from16 v17, v5

    .line 439
    .line 440
    goto :goto_9

    .line 441
    :goto_a
    invoke-virtual {v4, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 442
    .line 443
    .line 444
    move-result v16

    .line 445
    move/from16 p0, v5

    .line 446
    .line 447
    if-eqz v16, :cond_19

    .line 448
    .line 449
    invoke-virtual {v4, v1, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 450
    .line 451
    .line 452
    move-result v5

    .line 453
    if-lez v5, :cond_19

    .line 454
    .line 455
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->getResources()Landroid/content/res/Resources;

    .line 456
    .line 457
    .line 458
    move-result-object v1

    .line 459
    invoke-virtual {v1, v5}, Landroid/content/res/Resources;->obtainTypedArray(I)Landroid/content/res/TypedArray;

    .line 460
    .line 461
    .line 462
    move-result-object v1

    .line 463
    invoke-virtual {v1}, Landroid/content/res/TypedArray;->length()I

    .line 464
    .line 465
    .line 466
    move-result v5

    .line 467
    new-array v12, v5, [I

    .line 468
    .line 469
    if-lez v5, :cond_18

    .line 470
    .line 471
    move v15, v10

    .line 472
    :goto_b
    if-ge v15, v5, :cond_17

    .line 473
    .line 474
    const/4 v13, -0x1

    .line 475
    invoke-virtual {v1, v15, v13}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 476
    .line 477
    .line 478
    move-result v22

    .line 479
    aput v22, v12, v15

    .line 480
    .line 481
    add-int/lit8 v15, v15, 0x1

    .line 482
    .line 483
    goto :goto_b

    .line 484
    :cond_17
    invoke-static {v12}, Lca;->b([I)[I

    .line 485
    .line 486
    .line 487
    move-result-object v5

    .line 488
    iput-object v5, v9, Lca;->f:[I

    .line 489
    .line 490
    invoke-virtual {v9}, Lca;->i()Z

    .line 491
    .line 492
    .line 493
    :cond_18
    invoke-virtual {v1}, Landroid/content/res/TypedArray;->recycle()V

    .line 494
    .line 495
    .line 496
    :cond_19
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 497
    .line 498
    .line 499
    invoke-virtual {v9}, Lca;->j()Z

    .line 500
    .line 501
    .line 502
    move-result v1

    .line 503
    if-eqz v1, :cond_1e

    .line 504
    .line 505
    iget v1, v9, Lca;->a:I

    .line 506
    .line 507
    const/4 v4, 0x1

    .line 508
    if-ne v1, v4, :cond_1f

    .line 509
    .line 510
    iget-boolean v1, v9, Lca;->g:Z

    .line 511
    .line 512
    if-nez v1, :cond_1d

    .line 513
    .line 514
    invoke-virtual {v11}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 515
    .line 516
    .line 517
    move-result-object v1

    .line 518
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 519
    .line 520
    .line 521
    move-result-object v1

    .line 522
    cmpl-float v4, v14, p0

    .line 523
    .line 524
    if-nez v4, :cond_1a

    .line 525
    .line 526
    const/high16 v4, 0x41400000    # 12.0f

    .line 527
    .line 528
    const/4 v5, 0x2

    .line 529
    invoke-static {v5, v4, v1}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 530
    .line 531
    .line 532
    move-result v14

    .line 533
    goto :goto_c

    .line 534
    :cond_1a
    const/4 v5, 0x2

    .line 535
    :goto_c
    cmpl-float v4, v17, p0

    .line 536
    .line 537
    if-nez v4, :cond_1b

    .line 538
    .line 539
    const/high16 v4, 0x42e00000    # 112.0f

    .line 540
    .line 541
    invoke-static {v5, v4, v1}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 542
    .line 543
    .line 544
    move-result v17

    .line 545
    :cond_1b
    move/from16 v1, v17

    .line 546
    .line 547
    cmpl-float v4, v0, p0

    .line 548
    .line 549
    if-nez v4, :cond_1c

    .line 550
    .line 551
    const/high16 v0, 0x3f800000    # 1.0f

    .line 552
    .line 553
    :cond_1c
    invoke-virtual {v9, v14, v1, v0}, Lca;->k(FFF)V

    .line 554
    .line 555
    .line 556
    :cond_1d
    invoke-virtual {v9}, Lca;->h()Z

    .line 557
    .line 558
    .line 559
    goto :goto_d

    .line 560
    :cond_1e
    iput v10, v9, Lca;->a:I

    .line 561
    .line 562
    :cond_1f
    :goto_d
    sget-boolean v0, Ly73;->c:Z

    .line 563
    .line 564
    if-eqz v0, :cond_21

    .line 565
    .line 566
    iget v0, v9, Lca;->a:I

    .line 567
    .line 568
    if-eqz v0, :cond_21

    .line 569
    .line 570
    iget-object v0, v9, Lca;->f:[I

    .line 571
    .line 572
    array-length v1, v0

    .line 573
    if-lez v1, :cond_21

    .line 574
    .line 575
    invoke-static {v6}, Lr9;->a(Landroid/widget/TextView;)I

    .line 576
    .line 577
    .line 578
    move-result v1

    .line 579
    int-to-float v1, v1

    .line 580
    cmpl-float v1, v1, p0

    .line 581
    .line 582
    if-eqz v1, :cond_20

    .line 583
    .line 584
    iget v0, v9, Lca;->d:F

    .line 585
    .line 586
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 587
    .line 588
    .line 589
    move-result v0

    .line 590
    iget v1, v9, Lca;->e:F

    .line 591
    .line 592
    invoke-static {v1}, Ljava/lang/Math;->round(F)I

    .line 593
    .line 594
    .line 595
    move-result v1

    .line 596
    iget v4, v9, Lca;->c:F

    .line 597
    .line 598
    invoke-static {v4}, Ljava/lang/Math;->round(F)I

    .line 599
    .line 600
    .line 601
    move-result v4

    .line 602
    invoke-static {v6, v0, v1, v4, v10}, Lr9;->b(Landroid/widget/TextView;IIII)V

    .line 603
    .line 604
    .line 605
    goto :goto_e

    .line 606
    :cond_20
    invoke-static {v6, v0, v10}, Lr9;->c(Landroid/widget/TextView;[II)V

    .line 607
    .line 608
    .line 609
    :cond_21
    :goto_e
    invoke-virtual {v7, v3, v2}, Landroid/content/Context;->obtainStyledAttributes(Landroid/util/AttributeSet;[I)Landroid/content/res/TypedArray;

    .line 610
    .line 611
    .line 612
    move-result-object v0

    .line 613
    const/16 v1, 0x8

    .line 614
    .line 615
    const/4 v9, -0x1

    .line 616
    invoke-virtual {v0, v1, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 617
    .line 618
    .line 619
    move-result v1

    .line 620
    if-eq v1, v9, :cond_22

    .line 621
    .line 622
    invoke-virtual {v8, v7, v1}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 623
    .line 624
    .line 625
    move-result-object v1

    .line 626
    :goto_f
    const/16 v2, 0xd

    .line 627
    .line 628
    goto :goto_10

    .line 629
    :cond_22
    const/4 v1, 0x0

    .line 630
    goto :goto_f

    .line 631
    :goto_10
    invoke-virtual {v0, v2, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 632
    .line 633
    .line 634
    move-result v2

    .line 635
    if-eq v2, v9, :cond_23

    .line 636
    .line 637
    invoke-virtual {v8, v7, v2}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 638
    .line 639
    .line 640
    move-result-object v2

    .line 641
    goto :goto_11

    .line 642
    :cond_23
    const/4 v2, 0x0

    .line 643
    :goto_11
    const/16 v3, 0x9

    .line 644
    .line 645
    invoke-virtual {v0, v3, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 646
    .line 647
    .line 648
    move-result v3

    .line 649
    if-eq v3, v9, :cond_24

    .line 650
    .line 651
    invoke-virtual {v8, v7, v3}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 652
    .line 653
    .line 654
    move-result-object v3

    .line 655
    :goto_12
    const/4 v4, 0x6

    .line 656
    goto :goto_13

    .line 657
    :cond_24
    const/4 v3, 0x0

    .line 658
    goto :goto_12

    .line 659
    :goto_13
    invoke-virtual {v0, v4, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 660
    .line 661
    .line 662
    move-result v4

    .line 663
    if-eq v4, v9, :cond_25

    .line 664
    .line 665
    invoke-virtual {v8, v7, v4}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 666
    .line 667
    .line 668
    move-result-object v4

    .line 669
    goto :goto_14

    .line 670
    :cond_25
    const/4 v4, 0x0

    .line 671
    :goto_14
    const/16 v5, 0xa

    .line 672
    .line 673
    invoke-virtual {v0, v5, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 674
    .line 675
    .line 676
    move-result v5

    .line 677
    if-eq v5, v9, :cond_26

    .line 678
    .line 679
    invoke-virtual {v8, v7, v5}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 680
    .line 681
    .line 682
    move-result-object v5

    .line 683
    goto :goto_15

    .line 684
    :cond_26
    const/4 v5, 0x0

    .line 685
    :goto_15
    const/4 v11, 0x7

    .line 686
    invoke-virtual {v0, v11, v9}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 687
    .line 688
    .line 689
    move-result v11

    .line 690
    if-eq v11, v9, :cond_27

    .line 691
    .line 692
    invoke-virtual {v8, v7, v11}, Lm8;->b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 693
    .line 694
    .line 695
    move-result-object v8

    .line 696
    goto :goto_16

    .line 697
    :cond_27
    const/4 v8, 0x0

    .line 698
    :goto_16
    if-nez v5, :cond_30

    .line 699
    .line 700
    if-nez v8, :cond_30

    .line 701
    .line 702
    if-nez v1, :cond_28

    .line 703
    .line 704
    if-nez v2, :cond_28

    .line 705
    .line 706
    if-nez v3, :cond_28

    .line 707
    .line 708
    if-eqz v4, :cond_35

    .line 709
    .line 710
    :cond_28
    invoke-virtual {v6}, Landroid/widget/TextView;->getCompoundDrawablesRelative()[Landroid/graphics/drawable/Drawable;

    .line 711
    .line 712
    .line 713
    move-result-object v5

    .line 714
    aget-object v8, v5, v10

    .line 715
    .line 716
    if-nez v8, :cond_2d

    .line 717
    .line 718
    const/16 v19, 0x2

    .line 719
    .line 720
    aget-object v9, v5, v19

    .line 721
    .line 722
    if-nez v9, :cond_2d

    .line 723
    .line 724
    invoke-virtual {v6}, Landroid/widget/TextView;->getCompoundDrawables()[Landroid/graphics/drawable/Drawable;

    .line 725
    .line 726
    .line 727
    move-result-object v5

    .line 728
    if-nez v1, :cond_29

    .line 729
    .line 730
    aget-object v1, v5, v10

    .line 731
    .line 732
    :cond_29
    if-nez v2, :cond_2a

    .line 733
    .line 734
    const/16 v18, 0x1

    .line 735
    .line 736
    aget-object v2, v5, v18

    .line 737
    .line 738
    :cond_2a
    if-nez v3, :cond_2b

    .line 739
    .line 740
    const/16 v19, 0x2

    .line 741
    .line 742
    aget-object v3, v5, v19

    .line 743
    .line 744
    :cond_2b
    if-nez v4, :cond_2c

    .line 745
    .line 746
    const/16 v16, 0x3

    .line 747
    .line 748
    aget-object v4, v5, v16

    .line 749
    .line 750
    :cond_2c
    invoke-virtual {v6, v1, v2, v3, v4}, Landroid/widget/TextView;->setCompoundDrawablesWithIntrinsicBounds(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;)V

    .line 751
    .line 752
    .line 753
    goto :goto_19

    .line 754
    :cond_2d
    const/16 v16, 0x3

    .line 755
    .line 756
    if-nez v2, :cond_2e

    .line 757
    .line 758
    const/16 v18, 0x1

    .line 759
    .line 760
    aget-object v2, v5, v18

    .line 761
    .line 762
    :cond_2e
    if-eqz v4, :cond_2f

    .line 763
    .line 764
    :goto_17
    const/16 v19, 0x2

    .line 765
    .line 766
    goto :goto_18

    .line 767
    :cond_2f
    aget-object v4, v5, v16

    .line 768
    .line 769
    goto :goto_17

    .line 770
    :goto_18
    aget-object v1, v5, v19

    .line 771
    .line 772
    invoke-virtual {v6, v8, v2, v1, v4}, Landroid/widget/TextView;->setCompoundDrawablesRelativeWithIntrinsicBounds(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;)V

    .line 773
    .line 774
    .line 775
    goto :goto_19

    .line 776
    :cond_30
    invoke-virtual {v6}, Landroid/widget/TextView;->getCompoundDrawablesRelative()[Landroid/graphics/drawable/Drawable;

    .line 777
    .line 778
    .line 779
    move-result-object v1

    .line 780
    if-nez v5, :cond_31

    .line 781
    .line 782
    aget-object v5, v1, v10

    .line 783
    .line 784
    :cond_31
    if-nez v2, :cond_32

    .line 785
    .line 786
    const/16 v18, 0x1

    .line 787
    .line 788
    aget-object v2, v1, v18

    .line 789
    .line 790
    :cond_32
    if-nez v8, :cond_33

    .line 791
    .line 792
    const/16 v19, 0x2

    .line 793
    .line 794
    aget-object v8, v1, v19

    .line 795
    .line 796
    :cond_33
    if-nez v4, :cond_34

    .line 797
    .line 798
    const/16 v16, 0x3

    .line 799
    .line 800
    aget-object v4, v1, v16

    .line 801
    .line 802
    :cond_34
    invoke-virtual {v6, v5, v2, v8, v4}, Landroid/widget/TextView;->setCompoundDrawablesRelativeWithIntrinsicBounds(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;)V

    .line 803
    .line 804
    .line 805
    :cond_35
    :goto_19
    const/16 v1, 0xb

    .line 806
    .line 807
    invoke-virtual {v0, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 808
    .line 809
    .line 810
    move-result v2

    .line 811
    if-eqz v2, :cond_38

    .line 812
    .line 813
    invoke-virtual {v0, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 814
    .line 815
    .line 816
    move-result v2

    .line 817
    if-eqz v2, :cond_36

    .line 818
    .line 819
    invoke-virtual {v0, v1, v10}, Landroid/content/res/TypedArray;->getResourceId(II)I

    .line 820
    .line 821
    .line 822
    move-result v2

    .line 823
    if-eqz v2, :cond_36

    .line 824
    .line 825
    invoke-static {v7, v2}, Luj3;->c(Landroid/content/Context;I)Landroid/content/res/ColorStateList;

    .line 826
    .line 827
    .line 828
    move-result-object v2

    .line 829
    if-nez v2, :cond_37

    .line 830
    .line 831
    :cond_36
    invoke-virtual {v0, v1}, Landroid/content/res/TypedArray;->getColorStateList(I)Landroid/content/res/ColorStateList;

    .line 832
    .line 833
    .line 834
    move-result-object v2

    .line 835
    :cond_37
    invoke-virtual {v6, v2}, Landroid/widget/TextView;->setCompoundDrawableTintList(Landroid/content/res/ColorStateList;)V

    .line 836
    .line 837
    .line 838
    :cond_38
    const/16 v1, 0xc

    .line 839
    .line 840
    invoke-virtual {v0, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 841
    .line 842
    .line 843
    move-result v2

    .line 844
    const/4 v9, -0x1

    .line 845
    if-eqz v2, :cond_39

    .line 846
    .line 847
    invoke-virtual {v0, v1, v9}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 848
    .line 849
    .line 850
    move-result v1

    .line 851
    const/4 v2, 0x0

    .line 852
    invoke-static {v1, v2}, Lqh0;->c(ILandroid/graphics/PorterDuff$Mode;)Landroid/graphics/PorterDuff$Mode;

    .line 853
    .line 854
    .line 855
    move-result-object v1

    .line 856
    invoke-virtual {v6, v1}, Landroid/widget/TextView;->setCompoundDrawableTintMode(Landroid/graphics/PorterDuff$Mode;)V

    .line 857
    .line 858
    .line 859
    :cond_39
    const/16 v1, 0xf

    .line 860
    .line 861
    invoke-virtual {v0, v1, v9}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 862
    .line 863
    .line 864
    move-result v1

    .line 865
    const/16 v2, 0x12

    .line 866
    .line 867
    invoke-virtual {v0, v2, v9}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 868
    .line 869
    .line 870
    move-result v2

    .line 871
    const/16 v3, 0x13

    .line 872
    .line 873
    invoke-virtual {v0, v3}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 874
    .line 875
    .line 876
    move-result v4

    .line 877
    if-eqz v4, :cond_3b

    .line 878
    .line 879
    invoke-virtual {v0, v3}, Landroid/content/res/TypedArray;->peekValue(I)Landroid/util/TypedValue;

    .line 880
    .line 881
    .line 882
    move-result-object v4

    .line 883
    if-eqz v4, :cond_3a

    .line 884
    .line 885
    iget v5, v4, Landroid/util/TypedValue;->type:I

    .line 886
    .line 887
    const/4 v12, 0x5

    .line 888
    if-ne v5, v12, :cond_3a

    .line 889
    .line 890
    iget v3, v4, Landroid/util/TypedValue;->data:I

    .line 891
    .line 892
    and-int/lit8 v9, v3, 0xf

    .line 893
    .line 894
    invoke-static {v3}, Landroid/util/TypedValue;->complexToFloat(I)F

    .line 895
    .line 896
    .line 897
    move-result v3

    .line 898
    move v4, v9

    .line 899
    const/4 v9, -0x1

    .line 900
    goto :goto_1b

    .line 901
    :cond_3a
    const/4 v9, -0x1

    .line 902
    invoke-virtual {v0, v3, v9}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 903
    .line 904
    .line 905
    move-result v3

    .line 906
    int-to-float v3, v3

    .line 907
    :goto_1a
    move v4, v9

    .line 908
    goto :goto_1b

    .line 909
    :cond_3b
    const/4 v9, -0x1

    .line 910
    move/from16 v3, p0

    .line 911
    .line 912
    goto :goto_1a

    .line 913
    :goto_1b
    invoke-virtual {v0}, Landroid/content/res/TypedArray;->recycle()V

    .line 914
    .line 915
    .line 916
    if-eq v1, v9, :cond_3c

    .line 917
    .line 918
    invoke-static {v6, v1}, Lmy3;->b(Landroid/widget/TextView;I)V

    .line 919
    .line 920
    .line 921
    :cond_3c
    if-eq v2, v9, :cond_3d

    .line 922
    .line 923
    invoke-static {v6, v2}, Lmy3;->c(Landroid/widget/TextView;I)V

    .line 924
    .line 925
    .line 926
    :cond_3d
    cmpl-float v0, v3, p0

    .line 927
    .line 928
    if-eqz v0, :cond_40

    .line 929
    .line 930
    if-ne v4, v9, :cond_3e

    .line 931
    .line 932
    float-to-int v0, v3

    .line 933
    invoke-static {v6, v0}, Lmy3;->d(Landroid/widget/TextView;I)V

    .line 934
    .line 935
    .line 936
    return-void

    .line 937
    :cond_3e
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 938
    .line 939
    const/16 v1, 0x22

    .line 940
    .line 941
    if-lt v0, v1, :cond_3f

    .line 942
    .line 943
    invoke-static {v6, v4, v3}, Ld1;->l(Landroid/widget/TextView;IF)V

    .line 944
    .line 945
    .line 946
    return-void

    .line 947
    :cond_3f
    invoke-virtual {v6}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 948
    .line 949
    .line 950
    move-result-object v0

    .line 951
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 952
    .line 953
    .line 954
    move-result-object v0

    .line 955
    invoke-static {v4, v3, v0}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 956
    .line 957
    .line 958
    move-result v0

    .line 959
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 960
    .line 961
    .line 962
    move-result v0

    .line 963
    invoke-static {v6, v0}, Lmy3;->d(Landroid/widget/TextView;I)V

    .line 964
    .line 965
    .line 966
    :cond_40
    return-void
.end method

.method public final g(Landroid/content/Context;I)V
    .locals 5

    .line 1
    new-instance v0, Lhi2;

    .line 2
    .line 3
    sget-object v1, Lm82;->w:[I

    .line 4
    .line 5
    invoke-virtual {p1, p2, v1}, Landroid/content/Context;->obtainStyledAttributes(I[I)Landroid/content/res/TypedArray;

    .line 6
    .line 7
    .line 8
    move-result-object p2

    .line 9
    invoke-direct {v0, p1, p2}, Lhi2;-><init>(Landroid/content/Context;Landroid/content/res/TypedArray;)V

    .line 10
    .line 11
    .line 12
    const/16 v1, 0xe

    .line 13
    .line 14
    invoke-virtual {p2, v1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    const/4 v3, 0x0

    .line 19
    iget-object v4, p0, Lt9;->a:Landroid/widget/TextView;

    .line 20
    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    invoke-virtual {p2, v1, v3}, Landroid/content/res/TypedArray;->getBoolean(IZ)Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    invoke-virtual {v4, v1}, Landroid/widget/TextView;->setAllCaps(Z)V

    .line 28
    .line 29
    .line 30
    :cond_0
    invoke-virtual {p2, v3}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    const/4 v1, -0x1

    .line 37
    invoke-virtual {p2, v3, v1}, Landroid/content/res/TypedArray;->getDimensionPixelSize(II)I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_1

    .line 42
    .line 43
    const/4 v1, 0x0

    .line 44
    invoke-virtual {v4, v3, v1}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 45
    .line 46
    .line 47
    :cond_1
    invoke-virtual {p0, p1, v0}, Lt9;->n(Landroid/content/Context;Lhi2;)V

    .line 48
    .line 49
    .line 50
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 51
    .line 52
    const/16 v1, 0x1a

    .line 53
    .line 54
    if-lt p1, v1, :cond_2

    .line 55
    .line 56
    const/16 p1, 0xd

    .line 57
    .line 58
    invoke-virtual {p2, p1}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    if-eqz v1, :cond_2

    .line 63
    .line 64
    invoke-virtual {p2, p1}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    if-eqz p1, :cond_2

    .line 69
    .line 70
    invoke-static {v4, p1}, Lr9;->d(Landroid/widget/TextView;Ljava/lang/String;)Z

    .line 71
    .line 72
    .line 73
    :cond_2
    invoke-virtual {v0}, Lhi2;->l()V

    .line 74
    .line 75
    .line 76
    iget-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 77
    .line 78
    if-eqz p1, :cond_3

    .line 79
    .line 80
    iget p0, p0, Lt9;->j:I

    .line 81
    .line 82
    invoke-virtual {v4, p1, p0}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;I)V

    .line 83
    .line 84
    .line 85
    :cond_3
    return-void
.end method

.method public final i(IIII)V
    .locals 1

    .line 1
    iget-object p0, p0, Lt9;->i:Lca;

    .line 2
    .line 3
    invoke-virtual {p0}, Lca;->j()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lca;->j:Landroid/content/Context;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    int-to-float p1, p1

    .line 20
    invoke-static {p4, p1, v0}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    int-to-float p2, p2

    .line 25
    invoke-static {p4, p2, v0}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    int-to-float p3, p3

    .line 30
    invoke-static {p4, p3, v0}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 31
    .line 32
    .line 33
    move-result p3

    .line 34
    invoke-virtual {p0, p1, p2, p3}, Lca;->k(FFF)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0}, Lca;->h()Z

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    if-eqz p1, :cond_0

    .line 42
    .line 43
    invoke-virtual {p0}, Lca;->a()V

    .line 44
    .line 45
    .line 46
    :cond_0
    return-void
.end method

.method public final j([II)V
    .locals 5

    .line 1
    iget-object p0, p0, Lt9;->i:Lca;

    .line 2
    .line 3
    invoke-virtual {p0}, Lca;->j()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_4

    .line 8
    .line 9
    array-length v0, p1

    .line 10
    const/4 v1, 0x0

    .line 11
    if-lez v0, :cond_2

    .line 12
    .line 13
    new-array v2, v0, [I

    .line 14
    .line 15
    if-nez p2, :cond_0

    .line 16
    .line 17
    invoke-static {p1, v0}, Ljava/util/Arrays;->copyOf([II)[I

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    goto :goto_1

    .line 22
    :cond_0
    iget-object v3, p0, Lca;->j:Landroid/content/Context;

    .line 23
    .line 24
    invoke-virtual {v3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-virtual {v3}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    :goto_0
    if-ge v1, v0, :cond_1

    .line 33
    .line 34
    aget v4, p1, v1

    .line 35
    .line 36
    int-to-float v4, v4

    .line 37
    invoke-static {p2, v4, v3}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    invoke-static {v4}, Ljava/lang/Math;->round(F)I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    aput v4, v2, v1

    .line 46
    .line 47
    add-int/lit8 v1, v1, 0x1

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    :goto_1
    invoke-static {v2}, Lca;->b([I)[I

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    iput-object p2, p0, Lca;->f:[I

    .line 55
    .line 56
    invoke-virtual {p0}, Lca;->i()Z

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    if-nez p2, :cond_3

    .line 61
    .line 62
    const-string p0, "None of the preset sizes is valid: "

    .line 63
    .line 64
    invoke-static {p1}, Ljava/util/Arrays;->toString([I)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    invoke-static {p1, p0}, Lkk;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-void

    .line 72
    :cond_2
    iput-boolean v1, p0, Lca;->g:Z

    .line 73
    .line 74
    :cond_3
    invoke-virtual {p0}, Lca;->h()Z

    .line 75
    .line 76
    .line 77
    move-result p1

    .line 78
    if-eqz p1, :cond_4

    .line 79
    .line 80
    invoke-virtual {p0}, Lca;->a()V

    .line 81
    .line 82
    .line 83
    :cond_4
    return-void
.end method

.method public final k(I)V
    .locals 3

    .line 1
    iget-object p0, p0, Lt9;->i:Lca;

    .line 2
    .line 3
    invoke-virtual {p0}, Lca;->j()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    if-eqz p1, :cond_1

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    if-ne p1, v0, :cond_0

    .line 13
    .line 14
    iget-object p1, p0, Lca;->j:Landroid/content/Context;

    .line 15
    .line 16
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    const/high16 v0, 0x41400000    # 12.0f

    .line 25
    .line 26
    const/4 v1, 0x2

    .line 27
    invoke-static {v1, v0, p1}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    const/high16 v2, 0x42e00000    # 112.0f

    .line 32
    .line 33
    invoke-static {v1, v2, p1}, Landroid/util/TypedValue;->applyDimension(IFLandroid/util/DisplayMetrics;)F

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    const/high16 v1, 0x3f800000    # 1.0f

    .line 38
    .line 39
    invoke-virtual {p0, v0, p1, v1}, Lca;->k(FFF)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0}, Lca;->h()Z

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    if-eqz p1, :cond_2

    .line 47
    .line 48
    invoke-virtual {p0}, Lca;->a()V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :cond_0
    const-string p0, "Unknown auto-size text type: "

    .line 53
    .line 54
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :cond_1
    const/4 p1, 0x0

    .line 63
    iput p1, p0, Lca;->a:I

    .line 64
    .line 65
    const/high16 v0, -0x40800000    # -1.0f

    .line 66
    .line 67
    iput v0, p0, Lca;->d:F

    .line 68
    .line 69
    iput v0, p0, Lca;->e:F

    .line 70
    .line 71
    iput v0, p0, Lca;->c:F

    .line 72
    .line 73
    new-array v0, p1, [I

    .line 74
    .line 75
    iput-object v0, p0, Lca;->f:[I

    .line 76
    .line 77
    iput-boolean p1, p0, Lca;->b:Z

    .line 78
    .line 79
    :cond_2
    return-void
.end method

.method public final l(Landroid/content/res/ColorStateList;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lt9;->h:Lk50;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lk50;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lt9;->h:Lk50;

    .line 11
    .line 12
    :cond_0
    move-object v1, v0

    .line 13
    iput-object p1, v0, Lk50;->c:Ljava/lang/Object;

    .line 14
    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    const/4 p1, 0x1

    .line 18
    goto :goto_0

    .line 19
    :cond_1
    const/4 p1, 0x0

    .line 20
    :goto_0
    iput-boolean p1, v0, Lk50;->b:Z

    .line 21
    .line 22
    iput-object v1, p0, Lt9;->b:Lk50;

    .line 23
    .line 24
    iput-object v1, p0, Lt9;->c:Lk50;

    .line 25
    .line 26
    iput-object v1, p0, Lt9;->d:Lk50;

    .line 27
    .line 28
    iput-object v1, p0, Lt9;->e:Lk50;

    .line 29
    .line 30
    iput-object v1, p0, Lt9;->f:Lk50;

    .line 31
    .line 32
    iput-object v1, p0, Lt9;->g:Lk50;

    .line 33
    .line 34
    return-void
.end method

.method public final m(Landroid/graphics/PorterDuff$Mode;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lt9;->h:Lk50;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lk50;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lt9;->h:Lk50;

    .line 11
    .line 12
    :cond_0
    move-object v1, v0

    .line 13
    iput-object p1, v0, Lk50;->d:Ljava/lang/Object;

    .line 14
    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    const/4 p1, 0x1

    .line 18
    goto :goto_0

    .line 19
    :cond_1
    const/4 p1, 0x0

    .line 20
    :goto_0
    iput-boolean p1, v0, Lk50;->a:Z

    .line 21
    .line 22
    iput-object v1, p0, Lt9;->b:Lk50;

    .line 23
    .line 24
    iput-object v1, p0, Lt9;->c:Lk50;

    .line 25
    .line 26
    iput-object v1, p0, Lt9;->d:Lk50;

    .line 27
    .line 28
    iput-object v1, p0, Lt9;->e:Lk50;

    .line 29
    .line 30
    iput-object v1, p0, Lt9;->f:Lk50;

    .line 31
    .line 32
    iput-object v1, p0, Lt9;->g:Lk50;

    .line 33
    .line 34
    return-void
.end method

.method public final n(Landroid/content/Context;Lhi2;)V
    .locals 11

    .line 1
    iget v0, p0, Lt9;->j:I

    .line 2
    .line 3
    iget-object v1, p2, Lhi2;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Landroid/content/res/TypedArray;

    .line 6
    .line 7
    const/4 v2, 0x2

    .line 8
    invoke-virtual {v1, v2, v0}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    iput v0, p0, Lt9;->j:I

    .line 13
    .line 14
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 15
    .line 16
    const/4 v3, -0x1

    .line 17
    const/16 v4, 0x1c

    .line 18
    .line 19
    if-lt v0, v4, :cond_0

    .line 20
    .line 21
    const/16 v5, 0xb

    .line 22
    .line 23
    invoke-virtual {v1, v5, v3}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    iput v5, p0, Lt9;->k:I

    .line 28
    .line 29
    if-eq v5, v3, :cond_0

    .line 30
    .line 31
    iget v5, p0, Lt9;->j:I

    .line 32
    .line 33
    and-int/2addr v5, v2

    .line 34
    iput v5, p0, Lt9;->j:I

    .line 35
    .line 36
    :cond_0
    const/16 v5, 0xa

    .line 37
    .line 38
    invoke-virtual {v1, v5}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    const/4 v7, 0x1

    .line 43
    const/16 v8, 0xc

    .line 44
    .line 45
    const/4 v9, 0x0

    .line 46
    if-nez v6, :cond_3

    .line 47
    .line 48
    invoke-virtual {v1, v8}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 49
    .line 50
    .line 51
    move-result v6

    .line 52
    if-nez v6, :cond_3

    .line 53
    .line 54
    invoke-virtual {v1, v7}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-eqz p1, :cond_c

    .line 59
    .line 60
    iput-boolean v9, p0, Lt9;->m:Z

    .line 61
    .line 62
    invoke-virtual {v1, v7, v7}, Landroid/content/res/TypedArray;->getInt(II)I

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    if-eq p1, v7, :cond_2

    .line 67
    .line 68
    if-eq p1, v2, :cond_1

    .line 69
    .line 70
    const/4 p2, 0x3

    .line 71
    if-ne p1, p2, :cond_c

    .line 72
    .line 73
    sget-object p1, Landroid/graphics/Typeface;->MONOSPACE:Landroid/graphics/Typeface;

    .line 74
    .line 75
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 76
    .line 77
    return-void

    .line 78
    :cond_1
    sget-object p1, Landroid/graphics/Typeface;->SERIF:Landroid/graphics/Typeface;

    .line 79
    .line 80
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 81
    .line 82
    return-void

    .line 83
    :cond_2
    sget-object p1, Landroid/graphics/Typeface;->SANS_SERIF:Landroid/graphics/Typeface;

    .line 84
    .line 85
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 86
    .line 87
    return-void

    .line 88
    :cond_3
    const/4 v6, 0x0

    .line 89
    iput-object v6, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 90
    .line 91
    invoke-virtual {v1, v8}, Landroid/content/res/TypedArray;->hasValue(I)Z

    .line 92
    .line 93
    .line 94
    move-result v6

    .line 95
    if-eqz v6, :cond_4

    .line 96
    .line 97
    move v5, v8

    .line 98
    :cond_4
    iget v6, p0, Lt9;->k:I

    .line 99
    .line 100
    iget v8, p0, Lt9;->j:I

    .line 101
    .line 102
    invoke-virtual {p1}, Landroid/content/Context;->isRestricted()Z

    .line 103
    .line 104
    .line 105
    move-result p1

    .line 106
    if-nez p1, :cond_9

    .line 107
    .line 108
    new-instance p1, Ljava/lang/ref/WeakReference;

    .line 109
    .line 110
    iget-object v10, p0, Lt9;->a:Landroid/widget/TextView;

    .line 111
    .line 112
    invoke-direct {p1, v10}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 113
    .line 114
    .line 115
    new-instance v10, Lo9;

    .line 116
    .line 117
    invoke-direct {v10, p0, v6, v8, p1}, Lo9;-><init>(Lt9;IILjava/lang/ref/WeakReference;)V

    .line 118
    .line 119
    .line 120
    :try_start_0
    iget p1, p0, Lt9;->j:I

    .line 121
    .line 122
    invoke-virtual {p2, v5, p1, v10}, Lhi2;->h(IILo9;)Landroid/graphics/Typeface;

    .line 123
    .line 124
    .line 125
    move-result-object p1

    .line 126
    if-eqz p1, :cond_7

    .line 127
    .line 128
    if-lt v0, v4, :cond_6

    .line 129
    .line 130
    iget p2, p0, Lt9;->k:I

    .line 131
    .line 132
    if-eq p2, v3, :cond_6

    .line 133
    .line 134
    invoke-static {p1, v9}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    iget p2, p0, Lt9;->k:I

    .line 139
    .line 140
    iget v0, p0, Lt9;->j:I

    .line 141
    .line 142
    and-int/2addr v0, v2

    .line 143
    if-eqz v0, :cond_5

    .line 144
    .line 145
    move v0, v7

    .line 146
    goto :goto_0

    .line 147
    :cond_5
    move v0, v9

    .line 148
    :goto_0
    invoke-static {p1, p2, v0}, Ls9;->a(Landroid/graphics/Typeface;IZ)Landroid/graphics/Typeface;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_6
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 156
    .line 157
    :cond_7
    :goto_1
    iget-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 158
    .line 159
    if-nez p1, :cond_8

    .line 160
    .line 161
    move p1, v7

    .line 162
    goto :goto_2

    .line 163
    :cond_8
    move p1, v9

    .line 164
    :goto_2
    iput-boolean p1, p0, Lt9;->m:Z
    :try_end_0
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Landroid/content/res/Resources$NotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 165
    .line 166
    :catch_0
    :cond_9
    iget-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 167
    .line 168
    if-nez p1, :cond_c

    .line 169
    .line 170
    invoke-virtual {v1, v5}, Landroid/content/res/TypedArray;->getString(I)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object p1

    .line 174
    if-eqz p1, :cond_c

    .line 175
    .line 176
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 177
    .line 178
    if-lt p2, v4, :cond_b

    .line 179
    .line 180
    iget p2, p0, Lt9;->k:I

    .line 181
    .line 182
    if-eq p2, v3, :cond_b

    .line 183
    .line 184
    invoke-static {p1, v9}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    iget p2, p0, Lt9;->k:I

    .line 189
    .line 190
    iget v0, p0, Lt9;->j:I

    .line 191
    .line 192
    and-int/2addr v0, v2

    .line 193
    if-nez v0, :cond_a

    .line 194
    .line 195
    move v7, v9

    .line 196
    :cond_a
    invoke-static {p1, p2, v7}, Ls9;->a(Landroid/graphics/Typeface;IZ)Landroid/graphics/Typeface;

    .line 197
    .line 198
    .line 199
    move-result-object p1

    .line 200
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 201
    .line 202
    goto :goto_3

    .line 203
    :cond_b
    iget p2, p0, Lt9;->j:I

    .line 204
    .line 205
    invoke-static {p1, p2}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    iput-object p1, p0, Lt9;->l:Landroid/graphics/Typeface;

    .line 210
    .line 211
    :cond_c
    :goto_3
    return-void
.end method
