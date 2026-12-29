.class public Lns0;
.super Landroidx/fragment/app/i;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Landroid/os/Handler;

.field public final X:Ln4;

.field public Y:Lyi;

.field public Z:I

.field public a0:I

.field public b0:Landroid/widget/ImageView;

.field public c0:Landroid/widget/TextView;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Landroidx/fragment/app/i;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/os/Handler;

    .line 5
    .line 6
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lns0;->W:Landroid/os/Handler;

    .line 14
    .line 15
    new-instance v0, Ln4;

    .line 16
    .line 17
    const/16 v1, 0x8

    .line 18
    .line 19
    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lns0;->X:Ln4;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final j(I)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const/4 v1, 0x0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    new-instance v2, Landroid/util/TypedValue;

    .line 15
    .line 16
    invoke-direct {v2}, Landroid/util/TypedValue;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const/4 v3, 0x1

    .line 24
    invoke-virtual {v0, p1, v2, v3}, Landroid/content/res/Resources$Theme;->resolveAttribute(ILandroid/util/TypedValue;Z)Z

    .line 25
    .line 26
    .line 27
    iget v0, v2, Landroid/util/TypedValue;->data:I

    .line 28
    .line 29
    filled-new-array {p1}, [I

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    invoke-virtual {p0, v0, p1}, Landroid/content/Context;->obtainStyledAttributes(I[I)Landroid/content/res/TypedArray;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {p0, v1, v1}, Landroid/content/res/TypedArray;->getColor(II)I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    invoke-virtual {p0}, Landroid/content/res/TypedArray;->recycle()V

    .line 42
    .line 43
    .line 44
    return p1

    .line 45
    :cond_0
    const-string p0, "FingerprintFragment"

    .line 46
    .line 47
    const-string p1, "Unable to get themed color. Context or activity is null."

    .line 48
    .line 49
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 50
    .line 51
    .line 52
    return v1
.end method

.method public final onCancel(Landroid/content/DialogInterface;)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroidx/fragment/app/i;->onCancel(Landroid/content/DialogInterface;)V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lns0;->Y:Lyi;

    .line 5
    .line 6
    iget-object p1, p0, Lyi;->x:Lbu1;

    .line 7
    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    new-instance p1, Lbu1;

    .line 11
    .line 12
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Lyi;->x:Lbu1;

    .line 16
    .line 17
    :cond_0
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 18
    .line 19
    invoke-static {p1, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final onCreate(Landroid/os/Bundle;)V
    .locals 3

    .line 1
    invoke-super {p0, p1}, Landroidx/fragment/app/i;->onCreate(Landroid/os/Bundle;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getActivity()Landroidx/fragment/app/r;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p1, :cond_2

    .line 10
    .line 11
    new-instance v1, Lhi2;

    .line 12
    .line 13
    invoke-direct {v1, p1}, Lhi2;-><init>(Landroidx/fragment/app/r;)V

    .line 14
    .line 15
    .line 16
    const-class p1, Lyi;

    .line 17
    .line 18
    invoke-virtual {v1, p1}, Lhi2;->b(Ljava/lang/Class;)Lb73;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    check-cast p1, Lyi;

    .line 23
    .line 24
    iput-object p1, p0, Lns0;->Y:Lyi;

    .line 25
    .line 26
    iget-object v1, p1, Lyi;->z:Lbu1;

    .line 27
    .line 28
    if-nez v1, :cond_0

    .line 29
    .line 30
    new-instance v1, Lbu1;

    .line 31
    .line 32
    invoke-direct {v1}, Landroidx/lifecycle/b;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object v1, p1, Lyi;->z:Lbu1;

    .line 36
    .line 37
    :cond_0
    new-instance p1, Lks0;

    .line 38
    .line 39
    invoke-direct {p1, p0, v0}, Lks0;-><init>(Landroidx/fragment/app/i;B)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 43
    .line 44
    .line 45
    iget-object p1, p0, Lns0;->Y:Lyi;

    .line 46
    .line 47
    iget-object v1, p1, Lyi;->A:Lbu1;

    .line 48
    .line 49
    if-nez v1, :cond_1

    .line 50
    .line 51
    new-instance v1, Lbu1;

    .line 52
    .line 53
    invoke-direct {v1}, Landroidx/lifecycle/b;-><init>()V

    .line 54
    .line 55
    .line 56
    iput-object v1, p1, Lyi;->A:Lbu1;

    .line 57
    .line 58
    :cond_1
    new-instance p1, Lks0;

    .line 59
    .line 60
    const/4 v2, 0x1

    .line 61
    invoke-direct {p1, p0, v2}, Lks0;-><init>(Landroidx/fragment/app/i;B)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v1, p0, p1}, Landroidx/lifecycle/b;->e(Ljl1;Lnx1;)V

    .line 65
    .line 66
    .line 67
    :cond_2
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 68
    .line 69
    const/16 v1, 0x1a

    .line 70
    .line 71
    if-lt p1, v1, :cond_3

    .line 72
    .line 73
    invoke-static {}, Lms0;->a()I

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    invoke-virtual {p0, p1}, Lns0;->j(I)I

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    iput p1, p0, Lns0;->Z:I

    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_3
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    if-eqz p1, :cond_4

    .line 89
    .line 90
    const v0, 0x7f060021

    .line 91
    .line 92
    .line 93
    invoke-virtual {p1, v0}, Landroid/content/Context;->getColor(I)I

    .line 94
    .line 95
    .line 96
    move-result v0

    .line 97
    :cond_4
    iput v0, p0, Lns0;->Z:I

    .line 98
    .line 99
    :goto_0
    const p1, 0x1010038

    .line 100
    .line 101
    .line 102
    invoke-virtual {p0, p1}, Lns0;->j(I)I

    .line 103
    .line 104
    .line 105
    move-result p1

    .line 106
    iput p1, p0, Lns0;->a0:I

    .line 107
    .line 108
    return-void
.end method

.method public final onCreateDialog(Landroid/os/Bundle;)Landroid/app/Dialog;
    .locals 8

    .line 1
    new-instance p1, Lk4;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroidx/fragment/app/Fragment;->requireContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-direct {p1, v0}, Lk4;-><init>(Landroid/content/Context;)V

    .line 8
    .line 9
    .line 10
    iget-object v0, p1, Lk4;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lg4;

    .line 13
    .line 14
    iget-object v1, p0, Lns0;->Y:Lyi;

    .line 15
    .line 16
    iget-object v1, v1, Lyi;->f:Lsi;

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    iget-object v1, v1, Lsi;->a:Ljava/lang/String;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    move-object v1, v2

    .line 25
    :goto_0
    iput-object v1, v0, Lg4;->d:Ljava/lang/CharSequence;

    .line 26
    .line 27
    iget-object v1, v0, Lg4;->a:Landroid/view/ContextThemeWrapper;

    .line 28
    .line 29
    invoke-static {v1}, Landroid/view/LayoutInflater;->from(Landroid/content/Context;)Landroid/view/LayoutInflater;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    const v3, 0x7f0c0020

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, v3, v2}, Landroid/view/LayoutInflater;->inflate(ILandroid/view/ViewGroup;)Landroid/view/View;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    const v3, 0x7f09008a

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1, v3}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    check-cast v3, Landroid/widget/TextView;

    .line 48
    .line 49
    const/16 v4, 0x8

    .line 50
    .line 51
    const/4 v5, 0x0

    .line 52
    if-eqz v3, :cond_3

    .line 53
    .line 54
    iget-object v6, p0, Lns0;->Y:Lyi;

    .line 55
    .line 56
    iget-object v6, v6, Lyi;->f:Lsi;

    .line 57
    .line 58
    if-eqz v6, :cond_1

    .line 59
    .line 60
    iget-object v6, v6, Lsi;->b:Ljava/lang/String;

    .line 61
    .line 62
    goto :goto_1

    .line 63
    :cond_1
    move-object v6, v2

    .line 64
    :goto_1
    invoke-static {v6}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 65
    .line 66
    .line 67
    move-result v7

    .line 68
    if-eqz v7, :cond_2

    .line 69
    .line 70
    invoke-virtual {v3, v4}, Landroid/view/View;->setVisibility(I)V

    .line 71
    .line 72
    .line 73
    goto :goto_2

    .line 74
    :cond_2
    invoke-virtual {v3, v5}, Landroid/view/View;->setVisibility(I)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v3, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 78
    .line 79
    .line 80
    :cond_3
    :goto_2
    const v3, 0x7f090087

    .line 81
    .line 82
    .line 83
    invoke-virtual {v1, v3}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    check-cast v3, Landroid/widget/TextView;

    .line 88
    .line 89
    if-eqz v3, :cond_6

    .line 90
    .line 91
    iget-object v6, p0, Lns0;->Y:Lyi;

    .line 92
    .line 93
    iget-object v6, v6, Lyi;->f:Lsi;

    .line 94
    .line 95
    if-eqz v6, :cond_4

    .line 96
    .line 97
    iget-object v6, v6, Lsi;->c:Ljava/lang/String;

    .line 98
    .line 99
    goto :goto_3

    .line 100
    :cond_4
    move-object v6, v2

    .line 101
    :goto_3
    invoke-static {v6}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 102
    .line 103
    .line 104
    move-result v7

    .line 105
    if-eqz v7, :cond_5

    .line 106
    .line 107
    invoke-virtual {v3, v4}, Landroid/view/View;->setVisibility(I)V

    .line 108
    .line 109
    .line 110
    goto :goto_4

    .line 111
    :cond_5
    invoke-virtual {v3, v5}, Landroid/view/View;->setVisibility(I)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v3, v6}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 115
    .line 116
    .line 117
    :cond_6
    :goto_4
    const v3, 0x7f090089

    .line 118
    .line 119
    .line 120
    invoke-virtual {v1, v3}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 121
    .line 122
    .line 123
    move-result-object v3

    .line 124
    check-cast v3, Landroid/widget/ImageView;

    .line 125
    .line 126
    iput-object v3, p0, Lns0;->b0:Landroid/widget/ImageView;

    .line 127
    .line 128
    const v3, 0x7f090088

    .line 129
    .line 130
    .line 131
    invoke-virtual {v1, v3}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 132
    .line 133
    .line 134
    move-result-object v3

    .line 135
    check-cast v3, Landroid/widget/TextView;

    .line 136
    .line 137
    iput-object v3, p0, Lns0;->c0:Landroid/widget/TextView;

    .line 138
    .line 139
    iget-object v3, p0, Lns0;->Y:Lyi;

    .line 140
    .line 141
    invoke-virtual {v3}, Lyi;->c()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    invoke-static {v3}, Liv3;->b(I)Z

    .line 146
    .line 147
    .line 148
    move-result v3

    .line 149
    if-eqz v3, :cond_7

    .line 150
    .line 151
    const v2, 0x7f0f0061

    .line 152
    .line 153
    .line 154
    invoke-virtual {p0, v2}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object v2

    .line 158
    goto :goto_5

    .line 159
    :cond_7
    iget-object v3, p0, Lns0;->Y:Lyi;

    .line 160
    .line 161
    iget-object v4, v3, Lyi;->k:Ljava/lang/String;

    .line 162
    .line 163
    if-eqz v4, :cond_8

    .line 164
    .line 165
    move-object v2, v4

    .line 166
    goto :goto_5

    .line 167
    :cond_8
    iget-object v3, v3, Lyi;->f:Lsi;

    .line 168
    .line 169
    if-eqz v3, :cond_9

    .line 170
    .line 171
    iget-object v2, v3, Lsi;->d:Ljava/lang/String;

    .line 172
    .line 173
    if-nez v2, :cond_9

    .line 174
    .line 175
    const-string v2, ""

    .line 176
    .line 177
    :cond_9
    :goto_5
    new-instance v3, Lxi;

    .line 178
    .line 179
    invoke-direct {v3, p0}, Lxi;-><init>(Lns0;)V

    .line 180
    .line 181
    .line 182
    iput-object v2, v0, Lg4;->i:Ljava/lang/CharSequence;

    .line 183
    .line 184
    iput-object v3, v0, Lg4;->j:Landroid/content/DialogInterface$OnClickListener;

    .line 185
    .line 186
    iput-object v1, v0, Lg4;->q:Landroid/view/View;

    .line 187
    .line 188
    invoke-virtual {p1}, Lk4;->a()Ll4;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    invoke-virtual {p0, v5}, Landroid/app/Dialog;->setCanceledOnTouchOutside(Z)V

    .line 193
    .line 194
    .line 195
    return-object p0
.end method

.method public final onPause()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/Fragment;->onPause()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lns0;->W:Landroid/os/Handler;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-virtual {p0, v0}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final onResume()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroidx/fragment/app/Fragment;->onResume()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lns0;->Y:Lyi;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    iput v1, v0, Lyi;->y:I

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    invoke-virtual {v0, v1}, Lyi;->d(I)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lns0;->Y:Lyi;

    .line 14
    .line 15
    const v1, 0x7f0f006c

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, v1}, Landroidx/fragment/app/Fragment;->getString(I)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    iget-object v1, v0, Lyi;->A:Lbu1;

    .line 23
    .line 24
    if-nez v1, :cond_0

    .line 25
    .line 26
    new-instance v1, Lbu1;

    .line 27
    .line 28
    invoke-direct {v1}, Landroidx/lifecycle/b;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object v1, v0, Lyi;->A:Lbu1;

    .line 32
    .line 33
    :cond_0
    invoke-static {v1, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method
