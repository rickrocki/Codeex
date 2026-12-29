.class public final Lk4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljc2;


# instance fields
.field public W:I

.field public final X:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 31
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    const/4 v0, 0x5

    .line 32
    new-array v0, v0, [Ljava/lang/String;

    iput-object v0, p0, Lk4;->X:Ljava/lang/Object;

    const/4 v0, 0x0

    .line 33
    iput v0, p0, Lk4;->W:I

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {p1, v0}, Ll4;->f(Landroid/content/Context;I)I

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lg4;

    .line 10
    .line 11
    new-instance v2, Landroid/view/ContextThemeWrapper;

    .line 12
    .line 13
    invoke-static {p1, v0}, Ll4;->f(Landroid/content/Context;I)I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-direct {v2, p1, v3}, Landroid/view/ContextThemeWrapper;-><init>(Landroid/content/Context;I)V

    .line 18
    .line 19
    .line 20
    invoke-direct {v1, v2}, Lg4;-><init>(Landroid/view/ContextThemeWrapper;)V

    .line 21
    .line 22
    .line 23
    iput-object v1, p0, Lk4;->X:Ljava/lang/Object;

    .line 24
    .line 25
    iput v0, p0, Lk4;->W:I

    .line 26
    .line 27
    return-void
.end method

.method public constructor <init>(Ljava/util/ArrayList;)V
    .locals 0

    .line 40
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lk4;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lr7;Lhx;)V
    .locals 0

    .line 41
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 42
    iput-object p2, p0, Lk4;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ltf2;I)V
    .locals 0

    .line 37
    iput-object p1, p0, Lk4;->X:Ljava/lang/Object;

    .line 38
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 39
    iput p2, p0, Lk4;->W:I

    return-void
.end method

.method public constructor <init>(Lwt;)V
    .locals 1

    .line 34
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 35
    iput-object p1, p0, Lk4;->X:Ljava/lang/Object;

    .line 36
    invoke-static {}, Ljava/lang/Runtime;->getRuntime()Ljava/lang/Runtime;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Runtime;->availableProcessors()I

    move-result p1

    add-int/lit8 p1, p1, -0x2

    const/4 v0, 0x4

    invoke-static {v0, p1}, Ljava/lang/Math;->max(II)I

    move-result p1

    iput p1, p0, Lk4;->W:I

    return-void
.end method

.method public varargs constructor <init>([Ljc2;)V
    .locals 0

    .line 28
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    iput-object p1, p0, Lk4;->X:Ljava/lang/Object;

    const/4 p1, 0x0

    .line 30
    iput p1, p0, Lk4;->W:I

    return-void
.end method

.method public static b(Ljava/lang/String;)V
    .locals 7

    .line 1
    const-string v0, ":memory:"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_5

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x1

    .line 14
    sub-int/2addr v0, v1

    .line 15
    const/4 v2, 0x0

    .line 16
    move v3, v2

    .line 17
    move v4, v3

    .line 18
    :goto_0
    if-gt v3, v0, :cond_4

    .line 19
    .line 20
    if-nez v4, :cond_0

    .line 21
    .line 22
    move v5, v3

    .line 23
    goto :goto_1

    .line 24
    :cond_0
    move v5, v0

    .line 25
    :goto_1
    invoke-virtual {p0, v5}, Ljava/lang/String;->charAt(I)C

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    const/16 v6, 0x20

    .line 30
    .line 31
    invoke-static {v5, v6}, Lag1;->g(II)I

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    if-gtz v5, :cond_1

    .line 36
    .line 37
    move v5, v1

    .line 38
    goto :goto_2

    .line 39
    :cond_1
    move v5, v2

    .line 40
    :goto_2
    if-nez v4, :cond_3

    .line 41
    .line 42
    if-nez v5, :cond_2

    .line 43
    .line 44
    move v4, v1

    .line 45
    goto :goto_0

    .line 46
    :cond_2
    add-int/lit8 v3, v3, 0x1

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_3
    if-eqz v5, :cond_4

    .line 50
    .line 51
    add-int/lit8 v0, v0, -0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_4
    add-int/2addr v0, v1

    .line 55
    invoke-virtual {p0, v3, v0}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-eqz v0, :cond_5

    .line 68
    .line 69
    const-string v0, "deleting the database file: "

    .line 70
    .line 71
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    const-string v1, "SupportSQLite"

    .line 76
    .line 77
    invoke-static {v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 78
    .line 79
    .line 80
    :try_start_0
    new-instance v0, Ljava/io/File;

    .line 81
    .line 82
    invoke-direct {v0, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-static {v0}, Landroid/database/sqlite/SQLiteDatabase;->deleteDatabase(Ljava/io/File;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :catch_0
    move-exception p0

    .line 90
    const-string v0, "delete failed: "

    .line 91
    .line 92
    invoke-static {v1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 93
    .line 94
    .line 95
    :cond_5
    return-void
.end method


# virtual methods
.method public final a()Ll4;
    .locals 11

    .line 1
    new-instance v0, Ll4;

    .line 2
    .line 3
    iget-object v1, p0, Lk4;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lg4;

    .line 6
    .line 7
    iget-object v2, v1, Lg4;->a:Landroid/view/ContextThemeWrapper;

    .line 8
    .line 9
    iget p0, p0, Lk4;->W:I

    .line 10
    .line 11
    invoke-direct {v0, v2, p0}, Ll4;-><init>(Landroid/view/ContextThemeWrapper;I)V

    .line 12
    .line 13
    .line 14
    iget-object p0, v1, Lg4;->e:Landroid/view/View;

    .line 15
    .line 16
    iget-object v3, v0, Ll4;->b0:Lj4;

    .line 17
    .line 18
    const/4 v4, 0x0

    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    iput-object p0, v3, Lj4;->w:Landroid/view/View;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iget-object p0, v1, Lg4;->d:Ljava/lang/CharSequence;

    .line 25
    .line 26
    if-eqz p0, :cond_1

    .line 27
    .line 28
    iput-object p0, v3, Lj4;->d:Ljava/lang/CharSequence;

    .line 29
    .line 30
    iget-object v5, v3, Lj4;->u:Landroid/widget/TextView;

    .line 31
    .line 32
    if-eqz v5, :cond_1

    .line 33
    .line 34
    invoke-virtual {v5, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 35
    .line 36
    .line 37
    :cond_1
    iget-object p0, v1, Lg4;->c:Landroid/graphics/drawable/Drawable;

    .line 38
    .line 39
    if-eqz p0, :cond_2

    .line 40
    .line 41
    iput-object p0, v3, Lj4;->s:Landroid/graphics/drawable/Drawable;

    .line 42
    .line 43
    iget-object v5, v3, Lj4;->t:Landroid/widget/ImageView;

    .line 44
    .line 45
    if-eqz v5, :cond_2

    .line 46
    .line 47
    invoke-virtual {v5, v4}, Landroid/widget/ImageView;->setVisibility(I)V

    .line 48
    .line 49
    .line 50
    iget-object v5, v3, Lj4;->t:Landroid/widget/ImageView;

    .line 51
    .line 52
    invoke-virtual {v5, p0}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 53
    .line 54
    .line 55
    :cond_2
    :goto_0
    iget-object p0, v1, Lg4;->f:Ljava/lang/String;

    .line 56
    .line 57
    if-eqz p0, :cond_3

    .line 58
    .line 59
    iput-object p0, v3, Lj4;->e:Ljava/lang/String;

    .line 60
    .line 61
    iget-object v5, v3, Lj4;->v:Landroid/widget/TextView;

    .line 62
    .line 63
    if-eqz v5, :cond_3

    .line 64
    .line 65
    invoke-virtual {v5, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 66
    .line 67
    .line 68
    :cond_3
    iget-object p0, v1, Lg4;->g:Ljava/lang/String;

    .line 69
    .line 70
    if-eqz p0, :cond_4

    .line 71
    .line 72
    const/4 v5, -0x1

    .line 73
    iget-object v6, v1, Lg4;->h:Landroid/content/DialogInterface$OnClickListener;

    .line 74
    .line 75
    invoke-virtual {v3, v5, p0, v6}, Lj4;->c(ILjava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)V

    .line 76
    .line 77
    .line 78
    :cond_4
    iget-object p0, v1, Lg4;->i:Ljava/lang/CharSequence;

    .line 79
    .line 80
    if-eqz p0, :cond_5

    .line 81
    .line 82
    const/4 v5, -0x2

    .line 83
    iget-object v6, v1, Lg4;->j:Landroid/content/DialogInterface$OnClickListener;

    .line 84
    .line 85
    invoke-virtual {v3, v5, p0, v6}, Lj4;->c(ILjava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)V

    .line 86
    .line 87
    .line 88
    :cond_5
    iget-object p0, v1, Lg4;->k:Ljava/lang/String;

    .line 89
    .line 90
    if-eqz p0, :cond_6

    .line 91
    .line 92
    const/4 v5, -0x3

    .line 93
    iget-object v6, v1, Lg4;->l:Landroid/content/DialogInterface$OnClickListener;

    .line 94
    .line 95
    invoke-virtual {v3, v5, p0, v6}, Lj4;->c(ILjava/lang/CharSequence;Landroid/content/DialogInterface$OnClickListener;)V

    .line 96
    .line 97
    .line 98
    :cond_6
    iget-object p0, v1, Lg4;->n:[Ljava/lang/CharSequence;

    .line 99
    .line 100
    const/4 v5, 0x1

    .line 101
    const/4 v6, 0x0

    .line 102
    if-nez p0, :cond_7

    .line 103
    .line 104
    iget-object p0, v1, Lg4;->o:Landroid/widget/ListAdapter;

    .line 105
    .line 106
    if-eqz p0, :cond_c

    .line 107
    .line 108
    :cond_7
    iget-object p0, v1, Lg4;->b:Landroid/view/LayoutInflater;

    .line 109
    .line 110
    iget v7, v3, Lj4;->A:I

    .line 111
    .line 112
    invoke-virtual {p0, v7, v6}, Landroid/view/LayoutInflater;->inflate(ILandroid/view/ViewGroup;)Landroid/view/View;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    check-cast p0, Landroidx/appcompat/app/AlertController$RecycleListView;

    .line 117
    .line 118
    iget-boolean v7, v1, Lg4;->r:Z

    .line 119
    .line 120
    if-eqz v7, :cond_8

    .line 121
    .line 122
    iget v7, v3, Lj4;->B:I

    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_8
    iget v7, v3, Lj4;->C:I

    .line 126
    .line 127
    :goto_1
    iget-object v8, v1, Lg4;->o:Landroid/widget/ListAdapter;

    .line 128
    .line 129
    if-nez v8, :cond_9

    .line 130
    .line 131
    new-instance v8, Li4;

    .line 132
    .line 133
    const v9, 0x1020014

    .line 134
    .line 135
    .line 136
    iget-object v10, v1, Lg4;->n:[Ljava/lang/CharSequence;

    .line 137
    .line 138
    invoke-direct {v8, v2, v7, v9, v10}, Landroid/widget/ArrayAdapter;-><init>(Landroid/content/Context;II[Ljava/lang/Object;)V

    .line 139
    .line 140
    .line 141
    :cond_9
    iput-object v8, v3, Lj4;->x:Landroid/widget/ListAdapter;

    .line 142
    .line 143
    iget v2, v1, Lg4;->s:I

    .line 144
    .line 145
    iput v2, v3, Lj4;->y:I

    .line 146
    .line 147
    iget-object v2, v1, Lg4;->p:Landroid/content/DialogInterface$OnClickListener;

    .line 148
    .line 149
    if-eqz v2, :cond_a

    .line 150
    .line 151
    new-instance v2, Lf4;

    .line 152
    .line 153
    invoke-direct {v2, v1, v3}, Lf4;-><init>(Lg4;Lj4;)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {p0, v2}, Landroid/widget/AdapterView;->setOnItemClickListener(Landroid/widget/AdapterView$OnItemClickListener;)V

    .line 157
    .line 158
    .line 159
    :cond_a
    iget-boolean v2, v1, Lg4;->r:Z

    .line 160
    .line 161
    if-eqz v2, :cond_b

    .line 162
    .line 163
    invoke-virtual {p0, v5}, Landroid/widget/AbsListView;->setChoiceMode(I)V

    .line 164
    .line 165
    .line 166
    :cond_b
    iput-object p0, v3, Lj4;->f:Landroidx/appcompat/app/AlertController$RecycleListView;

    .line 167
    .line 168
    :cond_c
    iget-object p0, v1, Lg4;->q:Landroid/view/View;

    .line 169
    .line 170
    if-eqz p0, :cond_d

    .line 171
    .line 172
    iput-object p0, v3, Lj4;->g:Landroid/view/View;

    .line 173
    .line 174
    iput-boolean v4, v3, Lj4;->h:Z

    .line 175
    .line 176
    :cond_d
    invoke-virtual {v0, v5}, Landroid/app/Dialog;->setCancelable(Z)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v0, v5}, Landroid/app/Dialog;->setCanceledOnTouchOutside(Z)V

    .line 180
    .line 181
    .line 182
    invoke-virtual {v0, v6}, Landroid/app/Dialog;->setOnCancelListener(Landroid/content/DialogInterface$OnCancelListener;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v0, v6}, Landroid/app/Dialog;->setOnDismissListener(Landroid/content/DialogInterface$OnDismissListener;)V

    .line 186
    .line 187
    .line 188
    iget-object p0, v1, Lg4;->m:Lxq1;

    .line 189
    .line 190
    if-eqz p0, :cond_e

    .line 191
    .line 192
    invoke-virtual {v0, p0}, Landroid/app/Dialog;->setOnKeyListener(Landroid/content/DialogInterface$OnKeyListener;)V

    .line 193
    .line 194
    .line 195
    :cond_e
    return-object v0
.end method

.method public final c()Z
    .locals 1

    .line 1
    iget v0, p0, Lk4;->W:I

    .line 2
    .line 3
    iget-object p0, p0, Lk4;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-ge v0, p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public final d(Lhy0;II)V
    .locals 1

    .line 1
    iget-object p0, p0, Lk4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ltf2;

    .line 4
    .line 5
    new-instance v0, Lrr2;

    .line 6
    .line 7
    invoke-direct {v0, p1}, Lrr2;-><init>(Lhy0;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, v0, p2, p3}, Ltf2;->d(Lrr2;II)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final e()Lgi1;
    .locals 9

    .line 1
    iget-object v0, p0, Lk4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lhx;

    .line 4
    .line 5
    invoke-virtual {v0}, Lhx;->v()B

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x1

    .line 10
    if-ne v1, v2, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0, v2}, Lk4;->i(Z)Lzi1;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :cond_0
    const/4 v3, 0x0

    .line 18
    if-nez v1, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0, v3}, Lk4;->i(Z)Lzi1;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :cond_1
    const/4 v4, 0x6

    .line 26
    const/4 v5, 0x0

    .line 27
    if-ne v1, v4, :cond_b

    .line 28
    .line 29
    iget v1, p0, Lk4;->W:I

    .line 30
    .line 31
    add-int/2addr v1, v2

    .line 32
    iput v1, p0, Lk4;->W:I

    .line 33
    .line 34
    const/16 v2, 0xc8

    .line 35
    .line 36
    if-ne v1, v2, :cond_5

    .line 37
    .line 38
    new-instance v0, Lfj1;

    .line 39
    .line 40
    invoke-direct {v0, p0, v5}, Lfj1;-><init>(Lk4;Lq60;)V

    .line 41
    .line 42
    .line 43
    new-instance v1, Lgb0;

    .line 44
    .line 45
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    iput-object v0, v1, Lgb0;->W:Lfj1;

    .line 49
    .line 50
    iput-object v1, v1, Lgb0;->X:Lq60;

    .line 51
    .line 52
    sget-object v2, Lro1;->b:Lq70;

    .line 53
    .line 54
    iput-object v2, v1, Lgb0;->Y:Ljava/lang/Object;

    .line 55
    .line 56
    :cond_2
    :goto_0
    iget-object v0, v1, Lgb0;->Y:Ljava/lang/Object;

    .line 57
    .line 58
    iget-object v3, v1, Lgb0;->X:Lq60;

    .line 59
    .line 60
    if-nez v3, :cond_3

    .line 61
    .line 62
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    check-cast v0, Lgi1;

    .line 66
    .line 67
    goto/16 :goto_2

    .line 68
    .line 69
    :cond_3
    invoke-static {v2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-eqz v4, :cond_4

    .line 74
    .line 75
    :try_start_0
    iget-object v0, v1, Lgb0;->W:Lfj1;

    .line 76
    .line 77
    const/4 v4, 0x3

    .line 78
    invoke-static {v4, v0}, Lc03;->c(ILjava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    new-instance v4, Lfj1;

    .line 82
    .line 83
    iget-object v0, v0, Lfj1;->Y:Lk4;

    .line 84
    .line 85
    invoke-direct {v4, v0, v3}, Lfj1;-><init>(Lk4;Lq60;)V

    .line 86
    .line 87
    .line 88
    iput-object v1, v4, Lfj1;->X:Lgb0;

    .line 89
    .line 90
    sget-object v0, Ln13;->a:Ln13;

    .line 91
    .line 92
    invoke-virtual {v4, v0}, Lfj1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 96
    sget-object v4, Lq70;->W:Lq70;

    .line 97
    .line 98
    if-eq v0, v4, :cond_2

    .line 99
    .line 100
    invoke-interface {v3, v0}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    goto :goto_0

    .line 104
    :catchall_0
    move-exception v0

    .line 105
    new-instance v4, Lye2;

    .line 106
    .line 107
    invoke-direct {v4, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 108
    .line 109
    .line 110
    invoke-interface {v3, v4}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 111
    .line 112
    .line 113
    goto :goto_0

    .line 114
    :cond_4
    iput-object v2, v1, Lgb0;->Y:Ljava/lang/Object;

    .line 115
    .line 116
    invoke-interface {v3, v0}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    goto :goto_0

    .line 120
    :cond_5
    invoke-virtual {v0, v4}, Lhx;->l(B)B

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    invoke-virtual {v0}, Lhx;->v()B

    .line 125
    .line 126
    .line 127
    move-result v2

    .line 128
    const/4 v6, 0x4

    .line 129
    if-eq v2, v6, :cond_a

    .line 130
    .line 131
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 132
    .line 133
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 134
    .line 135
    .line 136
    :cond_6
    invoke-virtual {v0}, Lhx;->h()Z

    .line 137
    .line 138
    .line 139
    move-result v7

    .line 140
    const/4 v8, 0x7

    .line 141
    if-eqz v7, :cond_7

    .line 142
    .line 143
    invoke-virtual {v0}, Lhx;->o()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v1

    .line 147
    const/4 v7, 0x5

    .line 148
    invoke-virtual {v0, v7}, Lhx;->l(B)B

    .line 149
    .line 150
    .line 151
    invoke-virtual {p0}, Lk4;->e()Lgi1;

    .line 152
    .line 153
    .line 154
    move-result-object v7

    .line 155
    invoke-interface {v2, v1, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    invoke-virtual {v0}, Lhx;->k()B

    .line 159
    .line 160
    .line 161
    move-result v1

    .line 162
    if-eq v1, v6, :cond_6

    .line 163
    .line 164
    if-eq v1, v8, :cond_7

    .line 165
    .line 166
    const-string p0, "Expected end of the object or comma"

    .line 167
    .line 168
    invoke-static {v0, p0, v3, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 169
    .line 170
    .line 171
    throw v5

    .line 172
    :cond_7
    if-ne v1, v4, :cond_8

    .line 173
    .line 174
    invoke-virtual {v0, v8}, Lhx;->l(B)B

    .line 175
    .line 176
    .line 177
    goto :goto_1

    .line 178
    :cond_8
    if-eq v1, v6, :cond_9

    .line 179
    .line 180
    :goto_1
    new-instance v0, Lvi1;

    .line 181
    .line 182
    invoke-direct {v0, v2}, Lvi1;-><init>(Ljava/util/Map;)V

    .line 183
    .line 184
    .line 185
    :goto_2
    iget v1, p0, Lk4;->W:I

    .line 186
    .line 187
    add-int/lit8 v1, v1, -0x1

    .line 188
    .line 189
    iput v1, p0, Lk4;->W:I

    .line 190
    .line 191
    return-object v0

    .line 192
    :cond_9
    const-string p0, "object"

    .line 193
    .line 194
    invoke-static {v0, p0}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 195
    .line 196
    .line 197
    throw v5

    .line 198
    :cond_a
    const-string p0, "Unexpected leading comma"

    .line 199
    .line 200
    invoke-static {v0, p0, v3, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 201
    .line 202
    .line 203
    throw v5

    .line 204
    :cond_b
    const/16 v2, 0x8

    .line 205
    .line 206
    if-ne v1, v2, :cond_c

    .line 207
    .line 208
    invoke-virtual {p0}, Lk4;->f()Lth1;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    return-object p0

    .line 213
    :cond_c
    invoke-static {v1}, Loj3;->d(B)Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object p0

    .line 217
    const-string v1, "Cannot read Json element because of unexpected "

    .line 218
    .line 219
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p0

    .line 223
    invoke-static {v0, p0, v3, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 224
    .line 225
    .line 226
    throw v5
.end method

.method public final f()Lth1;
    .locals 8

    .line 1
    iget-object v0, p0, Lk4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lhx;

    .line 4
    .line 5
    invoke-virtual {v0}, Lhx;->k()B

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {v0}, Lhx;->v()B

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/4 v3, 0x0

    .line 14
    const/4 v4, 0x0

    .line 15
    const/4 v5, 0x4

    .line 16
    if-eq v2, v5, :cond_5

    .line 17
    .line 18
    new-instance v2, Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 21
    .line 22
    .line 23
    :cond_0
    invoke-virtual {v0}, Lhx;->h()Z

    .line 24
    .line 25
    .line 26
    move-result v6

    .line 27
    const/16 v7, 0x9

    .line 28
    .line 29
    if-eqz v6, :cond_2

    .line 30
    .line 31
    invoke-virtual {p0}, Lk4;->e()Lgi1;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0}, Lhx;->k()B

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eq v1, v5, :cond_0

    .line 43
    .line 44
    if-ne v1, v7, :cond_1

    .line 45
    .line 46
    const/4 v6, 0x1

    .line 47
    goto :goto_0

    .line 48
    :cond_1
    move v6, v3

    .line 49
    :goto_0
    iget v7, v0, Lhx;->X:I

    .line 50
    .line 51
    if-nez v6, :cond_0

    .line 52
    .line 53
    const-string p0, "Expected end of the array or comma"

    .line 54
    .line 55
    invoke-static {v0, p0, v7, v4, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 56
    .line 57
    .line 58
    throw v4

    .line 59
    :cond_2
    const/16 p0, 0x8

    .line 60
    .line 61
    if-ne v1, p0, :cond_3

    .line 62
    .line 63
    invoke-virtual {v0, v7}, Lhx;->l(B)B

    .line 64
    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_3
    if-eq v1, v5, :cond_4

    .line 68
    .line 69
    :goto_1
    new-instance p0, Lth1;

    .line 70
    .line 71
    invoke-direct {p0, v2}, Lth1;-><init>(Ljava/util/List;)V

    .line 72
    .line 73
    .line 74
    return-object p0

    .line 75
    :cond_4
    const-string p0, "array"

    .line 76
    .line 77
    invoke-static {v0, p0}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    throw v4

    .line 81
    :cond_5
    const-string p0, "Unexpected leading comma"

    .line 82
    .line 83
    const/4 v1, 0x6

    .line 84
    invoke-static {v0, p0, v3, v4, v1}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 85
    .line 86
    .line 87
    throw v4
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 3

    .line 1
    :cond_0
    iget v0, p0, Lk4;->W:I

    .line 2
    .line 3
    iget-object v1, p0, Lk4;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, [Ljc2;

    .line 6
    .line 7
    const/16 v2, 0x8

    .line 8
    .line 9
    if-ge v0, v2, :cond_1

    .line 10
    .line 11
    add-int/lit8 v2, v0, 0x1

    .line 12
    .line 13
    iput v2, p0, Lk4;->W:I

    .line 14
    .line 15
    aget-object v0, v1, v0

    .line 16
    .line 17
    invoke-interface {v0, p1, p2}, Ljc2;->g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_1
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method public final h(Lgb0;Leh;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-object v0, p0, Lk4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lhx;

    .line 4
    .line 5
    instance-of v1, p2, Lgj1;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    move-object v1, p2

    .line 10
    check-cast v1, Lgj1;

    .line 11
    .line 12
    iget v2, v1, Lgj1;->c0:I

    .line 13
    .line 14
    const/high16 v3, -0x80000000

    .line 15
    .line 16
    and-int v4, v2, v3

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    sub-int/2addr v2, v3

    .line 21
    iput v2, v1, Lgj1;->c0:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Lgj1;

    .line 25
    .line 26
    invoke-direct {v1, p0, p2}, Lgj1;-><init>(Lk4;Leh;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object p2, v1, Lgj1;->a0:Ljava/lang/Object;

    .line 30
    .line 31
    iget v2, v1, Lgj1;->c0:I

    .line 32
    .line 33
    const/4 v3, 0x0

    .line 34
    const/4 v4, 0x0

    .line 35
    const/4 v5, 0x6

    .line 36
    const/4 v6, 0x7

    .line 37
    const/4 v7, 0x4

    .line 38
    const/4 v8, 0x1

    .line 39
    if-eqz v2, :cond_3

    .line 40
    .line 41
    if-ne v2, v8, :cond_2

    .line 42
    .line 43
    iget-object p0, v1, Lgj1;->Z:Ljava/lang/String;

    .line 44
    .line 45
    iget-object p1, v1, Lgj1;->Y:Ljava/util/LinkedHashMap;

    .line 46
    .line 47
    iget-object v0, v1, Lgj1;->X:Lk4;

    .line 48
    .line 49
    iget-object v2, v1, Lgj1;->W:Lgb0;

    .line 50
    .line 51
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    check-cast p2, Lgi1;

    .line 55
    .line 56
    invoke-interface {p1, p0, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    iget-object p0, v0, Lk4;->X:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast p0, Lhx;

    .line 62
    .line 63
    invoke-virtual {p0}, Lhx;->k()B

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    if-eq p0, v7, :cond_1

    .line 68
    .line 69
    if-eq p0, v6, :cond_5

    .line 70
    .line 71
    iget-object p0, v0, Lk4;->X:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast p0, Lhx;

    .line 74
    .line 75
    const-string p1, "Expected end of the object or comma"

    .line 76
    .line 77
    invoke-static {p0, p1, v3, v4, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 78
    .line 79
    .line 80
    throw v4

    .line 81
    :cond_1
    move p2, p0

    .line 82
    move-object p0, v0

    .line 83
    move-object v0, p1

    .line 84
    move-object p1, v2

    .line 85
    goto :goto_1

    .line 86
    :cond_2
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 87
    .line 88
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    return-object v4

    .line 92
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v0, v5}, Lhx;->l(B)B

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    invoke-virtual {v0}, Lhx;->v()B

    .line 100
    .line 101
    .line 102
    move-result v2

    .line 103
    if-eq v2, v7, :cond_8

    .line 104
    .line 105
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 106
    .line 107
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 108
    .line 109
    .line 110
    :goto_1
    iget-object v2, p0, Lk4;->X:Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v2, Lhx;

    .line 113
    .line 114
    invoke-virtual {v2}, Lhx;->h()Z

    .line 115
    .line 116
    .line 117
    move-result v3

    .line 118
    if-eqz v3, :cond_4

    .line 119
    .line 120
    invoke-virtual {v2}, Lhx;->o()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p2

    .line 124
    const/4 v3, 0x5

    .line 125
    invoke-virtual {v2, v3}, Lhx;->l(B)B

    .line 126
    .line 127
    .line 128
    iput-object p1, v1, Lgj1;->W:Lgb0;

    .line 129
    .line 130
    iput-object p0, v1, Lgj1;->X:Lk4;

    .line 131
    .line 132
    iput-object v0, v1, Lgj1;->Y:Ljava/util/LinkedHashMap;

    .line 133
    .line 134
    iput-object p2, v1, Lgj1;->Z:Ljava/lang/String;

    .line 135
    .line 136
    iput v8, v1, Lgj1;->c0:I

    .line 137
    .line 138
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    iput-object v1, p1, Lgb0;->X:Lq60;

    .line 142
    .line 143
    sget-object p0, Lq70;->W:Lq70;

    .line 144
    .line 145
    return-object p0

    .line 146
    :cond_4
    move-object p1, v0

    .line 147
    move-object v0, p0

    .line 148
    move p0, p2

    .line 149
    :cond_5
    iget-object p2, v0, Lk4;->X:Ljava/lang/Object;

    .line 150
    .line 151
    check-cast p2, Lhx;

    .line 152
    .line 153
    if-ne p0, v5, :cond_6

    .line 154
    .line 155
    invoke-virtual {p2, v6}, Lhx;->l(B)B

    .line 156
    .line 157
    .line 158
    goto :goto_2

    .line 159
    :cond_6
    if-eq p0, v7, :cond_7

    .line 160
    .line 161
    :goto_2
    new-instance p0, Lvi1;

    .line 162
    .line 163
    invoke-direct {p0, p1}, Lvi1;-><init>(Ljava/util/Map;)V

    .line 164
    .line 165
    .line 166
    return-object p0

    .line 167
    :cond_7
    const-string p0, "object"

    .line 168
    .line 169
    invoke-static {p2, p0}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    throw v4

    .line 173
    :cond_8
    const-string p0, "Unexpected leading comma"

    .line 174
    .line 175
    invoke-static {v0, p0, v3, v4, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 176
    .line 177
    .line 178
    throw v4
.end method

.method public final i(Z)Lzi1;
    .locals 1

    .line 1
    iget-object p0, p0, Lk4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lhx;

    .line 4
    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    invoke-virtual {p0}, Lhx;->o()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    :goto_0
    if-nez p1, :cond_1

    .line 17
    .line 18
    const-string v0, "null"

    .line 19
    .line 20
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    sget-object p0, Lsi1;->INSTANCE:Lsi1;

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    new-instance v0, Lpi1;

    .line 30
    .line 31
    invoke-direct {v0, p0, p1}, Lpi1;-><init>(Ljava/lang/String;Z)V

    .line 32
    .line 33
    .line 34
    return-object v0
.end method

.method public final declared-synchronized j(Ljava/lang/String;)Z
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lk4;->X:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, [Ljava/lang/String;

    .line 5
    .line 6
    array-length v1, v0

    .line 7
    const/4 v2, 0x0

    .line 8
    move v3, v2

    .line 9
    :goto_0
    if-ge v3, v1, :cond_1

    .line 10
    .line 11
    aget-object v4, v0, v3

    .line 12
    .line 13
    invoke-virtual {p1, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v4
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    if-eqz v4, :cond_0

    .line 18
    .line 19
    monitor-exit p0

    .line 20
    return v2

    .line 21
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    :try_start_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string v1, "Recording new base apk path: "

    .line 27
    .line 28
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, "\n"

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, v0}, Lk4;->k(Ljava/lang/StringBuilder;)V

    .line 40
    .line 41
    .line 42
    const-string v1, "SoLoader"

    .line 43
    .line 44
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-static {v1, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lk4;->X:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v0, [Ljava/lang/String;

    .line 54
    .line 55
    iget v1, p0, Lk4;->W:I

    .line 56
    .line 57
    array-length v2, v0

    .line 58
    rem-int v2, v1, v2

    .line 59
    .line 60
    aput-object p1, v0, v2

    .line 61
    .line 62
    const/4 p1, 0x1

    .line 63
    add-int/2addr v1, p1

    .line 64
    iput v1, p0, Lk4;->W:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 65
    .line 66
    monitor-exit p0

    .line 67
    return p1

    .line 68
    :goto_1
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 69
    throw p1

    .line 70
    :catchall_0
    move-exception p1

    .line 71
    goto :goto_1
.end method

.method public final declared-synchronized k(Ljava/lang/StringBuilder;)V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    const-string v0, "Previously recorded "

    .line 3
    .line 4
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lk4;->W:I

    .line 8
    .line 9
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    const-string v0, " base apk paths."

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    iget v0, p0, Lk4;->W:I

    .line 18
    .line 19
    if-lez v0, :cond_0

    .line 20
    .line 21
    const-string v0, " Most recent ones:"

    .line 22
    .line 23
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    :cond_0
    const/4 v0, 0x0

    .line 27
    :goto_0
    iget-object v1, p0, Lk4;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v1, [Ljava/lang/String;

    .line 30
    .line 31
    array-length v2, v1

    .line 32
    if-ge v0, v2, :cond_3

    .line 33
    .line 34
    iget v2, p0, Lk4;->W:I

    .line 35
    .line 36
    sub-int/2addr v2, v0

    .line 37
    add-int/lit8 v2, v2, -0x1

    .line 38
    .line 39
    if-ltz v2, :cond_2

    .line 40
    .line 41
    array-length v3, v1

    .line 42
    rem-int/2addr v2, v3

    .line 43
    aget-object v1, v1, v2

    .line 44
    .line 45
    const-string v2, "\n"

    .line 46
    .line 47
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v2, " ("

    .line 54
    .line 55
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    new-instance v2, Ljava/io/File;

    .line 59
    .line 60
    invoke-direct {v2, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-eqz v1, :cond_1

    .line 68
    .line 69
    const-string v1, "exists"

    .line 70
    .line 71
    goto :goto_1

    .line 72
    :cond_1
    const-string v1, "does not exist"

    .line 73
    .line 74
    :goto_1
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v1, ")"

    .line 78
    .line 79
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 80
    .line 81
    .line 82
    :cond_2
    add-int/lit8 v0, v0, 0x1

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_3
    monitor-exit p0

    .line 86
    return-void

    .line 87
    :goto_2
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 88
    throw p1

    .line 89
    :catchall_0
    move-exception p1

    .line 90
    goto :goto_2
.end method
