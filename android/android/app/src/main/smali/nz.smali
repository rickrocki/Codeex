.class public final Lnz;
.super Lir1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnKeyListener;
.implements Landroid/widget/PopupWindow$OnDismissListener;


# instance fields
.field public final X:Landroid/content/Context;

.field public final Y:I

.field public final Z:I

.field public final a0:Z

.field public final b0:Landroid/os/Handler;

.field public final c0:Ljava/util/ArrayList;

.field public final d0:Ljava/util/ArrayList;

.field public final e0:Lc9;

.field public final f0:Lkz;

.field public final g0:Lnu0;

.field public h0:I

.field public i0:I

.field public j0:Landroid/view/View;

.field public k0:Landroid/view/View;

.field public l0:I

.field public m0:Z

.field public n0:Z

.field public o0:I

.field public p0:I

.field public q0:Z

.field public r0:Z

.field public s0:Lpr1;

.field public t0:Landroid/view/ViewTreeObserver;

.field public u0:Ljr1;

.field public v0:Z


# direct methods
.method public constructor <init>(Landroid/content/Context;Landroid/view/View;IZ)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lnz;->c0:Ljava/util/ArrayList;

    .line 10
    .line 11
    new-instance v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 17
    .line 18
    new-instance v0, Lc9;

    .line 19
    .line 20
    const/4 v1, 0x2

    .line 21
    invoke-direct {v0, p0, v1}, Lc9;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lnz;->e0:Lc9;

    .line 25
    .line 26
    new-instance v0, Lkz;

    .line 27
    .line 28
    const/4 v2, 0x0

    .line 29
    invoke-direct {v0, p0, v2}, Lkz;-><init>(Ljava/lang/Object;B)V

    .line 30
    .line 31
    .line 32
    iput-object v0, p0, Lnz;->f0:Lkz;

    .line 33
    .line 34
    new-instance v0, Lnu0;

    .line 35
    .line 36
    const/4 v3, 0x7

    .line 37
    invoke-direct {v0, p0, v3}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 38
    .line 39
    .line 40
    iput-object v0, p0, Lnz;->g0:Lnu0;

    .line 41
    .line 42
    iput v2, p0, Lnz;->h0:I

    .line 43
    .line 44
    iput v2, p0, Lnz;->i0:I

    .line 45
    .line 46
    iput-object p1, p0, Lnz;->X:Landroid/content/Context;

    .line 47
    .line 48
    iput-object p2, p0, Lnz;->j0:Landroid/view/View;

    .line 49
    .line 50
    iput p3, p0, Lnz;->Z:I

    .line 51
    .line 52
    iput-boolean p4, p0, Lnz;->a0:Z

    .line 53
    .line 54
    iput-boolean v2, p0, Lnz;->q0:Z

    .line 55
    .line 56
    invoke-virtual {p2}, Landroid/view/View;->getLayoutDirection()I

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    const/4 p3, 0x1

    .line 61
    if-eq p2, p3, :cond_0

    .line 62
    .line 63
    move v2, p3

    .line 64
    :cond_0
    iput v2, p0, Lnz;->l0:I

    .line 65
    .line 66
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 71
    .line 72
    .line 73
    move-result-object p2

    .line 74
    iget p2, p2, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 75
    .line 76
    div-int/2addr p2, v1

    .line 77
    const p3, 0x7f070017

    .line 78
    .line 79
    .line 80
    invoke-virtual {p1, p3}, Landroid/content/res/Resources;->getDimensionPixelSize(I)I

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    invoke-static {p2, p1}, Ljava/lang/Math;->max(II)I

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    iput p1, p0, Lnz;->Y:I

    .line 89
    .line 90
    new-instance p1, Landroid/os/Handler;

    .line 91
    .line 92
    invoke-direct {p1}, Landroid/os/Handler;-><init>()V

    .line 93
    .line 94
    .line 95
    iput-object p1, p0, Lnz;->b0:Landroid/os/Handler;

    .line 96
    .line 97
    return-void
.end method


# virtual methods
.method public final a(Lwq1;Z)V
    .locals 6

    .line 1
    iget-object v0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x0

    .line 8
    move v3, v2

    .line 9
    :goto_0
    if-ge v3, v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v4

    .line 15
    check-cast v4, Lmz;

    .line 16
    .line 17
    iget-object v4, v4, Lmz;->b:Lwq1;

    .line 18
    .line 19
    if-eq p1, v4, :cond_1

    .line 20
    .line 21
    add-int/lit8 v3, v3, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 v3, -0x1

    .line 25
    :cond_1
    if-ltz v3, :cond_a

    .line 26
    .line 27
    add-int/lit8 v1, v3, 0x1

    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    if-ge v1, v4, :cond_2

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    check-cast v1, Lmz;

    .line 40
    .line 41
    iget-object v1, v1, Lmz;->b:Lwq1;

    .line 42
    .line 43
    invoke-virtual {v1, v2}, Lwq1;->c(Z)V

    .line 44
    .line 45
    .line 46
    :cond_2
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    check-cast v1, Lmz;

    .line 51
    .line 52
    iget-object v3, v1, Lmz;->b:Lwq1;

    .line 53
    .line 54
    iget-object v1, v1, Lmz;->a:Lor1;

    .line 55
    .line 56
    iget-object v4, v1, Lmm1;->u0:Lv8;

    .line 57
    .line 58
    invoke-virtual {v3, p0}, Lwq1;->r(Lqr1;)V

    .line 59
    .line 60
    .line 61
    iget-boolean v3, p0, Lnz;->v0:Z

    .line 62
    .line 63
    const/4 v5, 0x0

    .line 64
    if-eqz v3, :cond_3

    .line 65
    .line 66
    invoke-static {v4, v5}, Llr1;->b(Landroid/widget/PopupWindow;Landroid/transition/Transition;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v4, v2}, Landroid/widget/PopupWindow;->setAnimationStyle(I)V

    .line 70
    .line 71
    .line 72
    :cond_3
    invoke-virtual {v1}, Lmm1;->dismiss()V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 76
    .line 77
    .line 78
    move-result v1

    .line 79
    const/4 v3, 0x1

    .line 80
    if-lez v1, :cond_4

    .line 81
    .line 82
    add-int/lit8 v4, v1, -0x1

    .line 83
    .line 84
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    check-cast v4, Lmz;

    .line 89
    .line 90
    iget v4, v4, Lmz;->c:I

    .line 91
    .line 92
    iput v4, p0, Lnz;->l0:I

    .line 93
    .line 94
    goto :goto_2

    .line 95
    :cond_4
    iget-object v4, p0, Lnz;->j0:Landroid/view/View;

    .line 96
    .line 97
    invoke-virtual {v4}, Landroid/view/View;->getLayoutDirection()I

    .line 98
    .line 99
    .line 100
    move-result v4

    .line 101
    if-ne v4, v3, :cond_5

    .line 102
    .line 103
    move v4, v2

    .line 104
    goto :goto_1

    .line 105
    :cond_5
    move v4, v3

    .line 106
    :goto_1
    iput v4, p0, Lnz;->l0:I

    .line 107
    .line 108
    :goto_2
    if-nez v1, :cond_9

    .line 109
    .line 110
    invoke-virtual {p0}, Lnz;->dismiss()V

    .line 111
    .line 112
    .line 113
    iget-object p2, p0, Lnz;->s0:Lpr1;

    .line 114
    .line 115
    if-eqz p2, :cond_6

    .line 116
    .line 117
    invoke-interface {p2, p1, v3}, Lpr1;->a(Lwq1;Z)V

    .line 118
    .line 119
    .line 120
    :cond_6
    iget-object p1, p0, Lnz;->t0:Landroid/view/ViewTreeObserver;

    .line 121
    .line 122
    if-eqz p1, :cond_8

    .line 123
    .line 124
    invoke-virtual {p1}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    if-eqz p1, :cond_7

    .line 129
    .line 130
    iget-object p1, p0, Lnz;->t0:Landroid/view/ViewTreeObserver;

    .line 131
    .line 132
    iget-object p2, p0, Lnz;->e0:Lc9;

    .line 133
    .line 134
    invoke-virtual {p1, p2}, Landroid/view/ViewTreeObserver;->removeGlobalOnLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 135
    .line 136
    .line 137
    :cond_7
    iput-object v5, p0, Lnz;->t0:Landroid/view/ViewTreeObserver;

    .line 138
    .line 139
    :cond_8
    iget-object p1, p0, Lnz;->k0:Landroid/view/View;

    .line 140
    .line 141
    iget-object p2, p0, Lnz;->f0:Lkz;

    .line 142
    .line 143
    invoke-virtual {p1, p2}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 144
    .line 145
    .line 146
    iget-object p0, p0, Lnz;->u0:Ljr1;

    .line 147
    .line 148
    invoke-virtual {p0}, Ljr1;->onDismiss()V

    .line 149
    .line 150
    .line 151
    return-void

    .line 152
    :cond_9
    if-eqz p2, :cond_a

    .line 153
    .line 154
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    check-cast p0, Lmz;

    .line 159
    .line 160
    iget-object p0, p0, Lmz;->b:Lwq1;

    .line 161
    .line 162
    invoke-virtual {p0, v2}, Lwq1;->c(Z)V

    .line 163
    .line 164
    .line 165
    :cond_a
    return-void
.end method

.method public final b(Lcr2;)Z
    .locals 7

    .line 1
    iget-object v0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x0

    .line 8
    move v3, v2

    .line 9
    :cond_0
    const/4 v4, 0x1

    .line 10
    if-ge v3, v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v5

    .line 16
    add-int/lit8 v3, v3, 0x1

    .line 17
    .line 18
    check-cast v5, Lmz;

    .line 19
    .line 20
    iget-object v6, v5, Lmz;->b:Lwq1;

    .line 21
    .line 22
    if-ne p1, v6, :cond_0

    .line 23
    .line 24
    iget-object p0, v5, Lmz;->a:Lor1;

    .line 25
    .line 26
    iget-object p0, p0, Lmm1;->Y:Lki0;

    .line 27
    .line 28
    invoke-virtual {p0}, Landroid/view/View;->requestFocus()Z

    .line 29
    .line 30
    .line 31
    return v4

    .line 32
    :cond_1
    invoke-virtual {p1}, Lwq1;->hasVisibleItems()Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-eqz v0, :cond_3

    .line 37
    .line 38
    invoke-virtual {p0, p1}, Lnz;->j(Lwq1;)V

    .line 39
    .line 40
    .line 41
    iget-object p0, p0, Lnz;->s0:Lpr1;

    .line 42
    .line 43
    if-eqz p0, :cond_2

    .line 44
    .line 45
    invoke-interface {p0, p1}, Lpr1;->p(Lwq1;)Z

    .line 46
    .line 47
    .line 48
    :cond_2
    return v4

    .line 49
    :cond_3
    return v2
.end method

.method public final c()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final dismiss()V
    .locals 3

    .line 1
    iget-object p0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-lez v0, :cond_1

    .line 8
    .line 9
    new-array v1, v0, [Lmz;

    .line 10
    .line 11
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, [Lmz;

    .line 16
    .line 17
    add-int/lit8 v0, v0, -0x1

    .line 18
    .line 19
    :goto_0
    if-ltz v0, :cond_1

    .line 20
    .line 21
    aget-object v1, p0, v0

    .line 22
    .line 23
    iget-object v2, v1, Lmz;->a:Lor1;

    .line 24
    .line 25
    iget-object v2, v2, Lmm1;->u0:Lv8;

    .line 26
    .line 27
    invoke-virtual {v2}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_0

    .line 32
    .line 33
    iget-object v1, v1, Lmz;->a:Lor1;

    .line 34
    .line 35
    invoke-virtual {v1}, Lmm1;->dismiss()V

    .line 36
    .line 37
    .line 38
    :cond_0
    add-int/lit8 v0, v0, -0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method

.method public final e(Lpr1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lnz;->s0:Lpr1;

    .line 2
    .line 3
    return-void
.end method

.method public final g()V
    .locals 4

    .line 1
    iget-object p0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lmz;

    .line 17
    .line 18
    iget-object v2, v2, Lmz;->a:Lor1;

    .line 19
    .line 20
    iget-object v2, v2, Lmm1;->Y:Lki0;

    .line 21
    .line 22
    invoke-virtual {v2}, Landroid/widget/ListView;->getAdapter()Landroid/widget/ListAdapter;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    instance-of v3, v2, Landroid/widget/HeaderViewListAdapter;

    .line 27
    .line 28
    if-eqz v3, :cond_0

    .line 29
    .line 30
    check-cast v2, Landroid/widget/HeaderViewListAdapter;

    .line 31
    .line 32
    invoke-virtual {v2}, Landroid/widget/HeaderViewListAdapter;->getWrappedAdapter()Landroid/widget/ListAdapter;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    check-cast v2, Ltq1;

    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_0
    check-cast v2, Ltq1;

    .line 40
    .line 41
    :goto_1
    invoke-virtual {v2}, Ltq1;->notifyDataSetChanged()V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    return-void
.end method

.method public final h()Lki0;
    .locals 1

    .line 1
    iget-object p0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return-object p0

    .line 11
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    add-int/lit8 v0, v0, -0x1

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lmz;

    .line 22
    .line 23
    iget-object p0, p0, Lmz;->a:Lor1;

    .line 24
    .line 25
    iget-object p0, p0, Lmm1;->Y:Lki0;

    .line 26
    .line 27
    return-object p0
.end method

.method public final isShowing()Z
    .locals 2

    .line 1
    iget-object p0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-lez v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lmz;

    .line 15
    .line 16
    iget-object p0, p0, Lmz;->a:Lor1;

    .line 17
    .line 18
    iget-object p0, p0, Lmm1;->u0:Lv8;

    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_0

    .line 25
    .line 26
    const/4 p0, 0x1

    .line 27
    return p0

    .line 28
    :cond_0
    return v1
.end method

.method public final j(Lwq1;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lnz;->X:Landroid/content/Context;

    .line 2
    .line 3
    invoke-virtual {p1, p0, v0}, Lwq1;->b(Lqr1;Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Lnz;->isShowing()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0, p1}, Lnz;->s(Lwq1;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    iget-object p0, p0, Lnz;->c0:Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final l(Landroid/view/View;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lnz;->j0:Landroid/view/View;

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput-object p1, p0, Lnz;->j0:Landroid/view/View;

    .line 6
    .line 7
    iget v0, p0, Lnz;->h0:I

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/view/View;->getLayoutDirection()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    invoke-static {v0, p1}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    iput p1, p0, Lnz;->i0:I

    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final m(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lnz;->q0:Z

    .line 2
    .line 3
    return-void
.end method

.method public final n(I)V
    .locals 1

    .line 1
    iget v0, p0, Lnz;->h0:I

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lnz;->h0:I

    .line 6
    .line 7
    iget-object v0, p0, Lnz;->j0:Landroid/view/View;

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/view/View;->getLayoutDirection()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-static {p1, v0}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    iput p1, p0, Lnz;->i0:I

    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final o(I)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lnz;->m0:Z

    .line 3
    .line 4
    iput p1, p0, Lnz;->o0:I

    .line 5
    .line 6
    return-void
.end method

.method public final onDismiss()V
    .locals 5

    .line 1
    iget-object p0, p0, Lnz;->d0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    move v2, v1

    .line 9
    :goto_0
    if-ge v2, v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    check-cast v3, Lmz;

    .line 16
    .line 17
    iget-object v4, v3, Lmz;->a:Lor1;

    .line 18
    .line 19
    iget-object v4, v4, Lmm1;->u0:Lv8;

    .line 20
    .line 21
    invoke-virtual {v4}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    if-eqz v4, :cond_1

    .line 26
    .line 27
    add-int/lit8 v2, v2, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 v3, 0x0

    .line 31
    :cond_1
    if-eqz v3, :cond_2

    .line 32
    .line 33
    iget-object p0, v3, Lmz;->b:Lwq1;

    .line 34
    .line 35
    invoke-virtual {p0, v1}, Lwq1;->c(Z)V

    .line 36
    .line 37
    .line 38
    :cond_2
    return-void
.end method

.method public final onKey(Landroid/view/View;ILandroid/view/KeyEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p3}, Landroid/view/KeyEvent;->getAction()I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    const/4 p3, 0x1

    .line 6
    if-ne p1, p3, :cond_0

    .line 7
    .line 8
    const/16 p1, 0x52

    .line 9
    .line 10
    if-ne p2, p1, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Lnz;->dismiss()V

    .line 13
    .line 14
    .line 15
    return p3

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return p0
.end method

.method public final p(Landroid/widget/PopupWindow$OnDismissListener;)V
    .locals 0

    .line 1
    check-cast p1, Ljr1;

    .line 2
    .line 3
    iput-object p1, p0, Lnz;->u0:Ljr1;

    .line 4
    .line 5
    return-void
.end method

.method public final q(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lnz;->r0:Z

    .line 2
    .line 3
    return-void
.end method

.method public final r(I)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lnz;->n0:Z

    .line 3
    .line 4
    iput p1, p0, Lnz;->p0:I

    .line 5
    .line 6
    return-void
.end method

.method public final s(Lwq1;)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lnz;->X:Landroid/content/Context;

    .line 6
    .line 7
    invoke-static {v2}, Landroid/view/LayoutInflater;->from(Landroid/content/Context;)Landroid/view/LayoutInflater;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    new-instance v4, Ltq1;

    .line 12
    .line 13
    iget-boolean v5, v0, Lnz;->a0:Z

    .line 14
    .line 15
    const v6, 0x7f0c000b

    .line 16
    .line 17
    .line 18
    invoke-direct {v4, v1, v3, v5, v6}, Ltq1;-><init>(Lwq1;Landroid/view/LayoutInflater;ZI)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Lnz;->isShowing()Z

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    const/4 v6, 0x1

    .line 26
    if-nez v5, :cond_0

    .line 27
    .line 28
    iget-boolean v5, v0, Lnz;->q0:Z

    .line 29
    .line 30
    if-eqz v5, :cond_0

    .line 31
    .line 32
    iput-boolean v6, v4, Ltq1;->c:Z

    .line 33
    .line 34
    goto :goto_2

    .line 35
    :cond_0
    invoke-virtual {v0}, Lnz;->isShowing()Z

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    if-eqz v5, :cond_3

    .line 40
    .line 41
    iget-object v5, v1, Lwq1;->f:Ljava/util/ArrayList;

    .line 42
    .line 43
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 44
    .line 45
    .line 46
    move-result v5

    .line 47
    const/4 v8, 0x0

    .line 48
    :goto_0
    if-ge v8, v5, :cond_2

    .line 49
    .line 50
    invoke-virtual {v1, v8}, Lwq1;->getItem(I)Landroid/view/MenuItem;

    .line 51
    .line 52
    .line 53
    move-result-object v9

    .line 54
    invoke-interface {v9}, Landroid/view/MenuItem;->isVisible()Z

    .line 55
    .line 56
    .line 57
    move-result v10

    .line 58
    if-eqz v10, :cond_1

    .line 59
    .line 60
    invoke-interface {v9}, Landroid/view/MenuItem;->getIcon()Landroid/graphics/drawable/Drawable;

    .line 61
    .line 62
    .line 63
    move-result-object v9

    .line 64
    if-eqz v9, :cond_1

    .line 65
    .line 66
    move v5, v6

    .line 67
    goto :goto_1

    .line 68
    :cond_1
    add-int/lit8 v8, v8, 0x1

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_2
    const/4 v5, 0x0

    .line 72
    :goto_1
    iput-boolean v5, v4, Ltq1;->c:Z

    .line 73
    .line 74
    :cond_3
    :goto_2
    iget v5, v0, Lnz;->Y:I

    .line 75
    .line 76
    invoke-static {v4, v2, v5}, Lir1;->k(Landroid/widget/ListAdapter;Landroid/content/Context;I)I

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    new-instance v8, Lor1;

    .line 81
    .line 82
    iget v9, v0, Lnz;->Z:I

    .line 83
    .line 84
    const/4 v10, 0x0

    .line 85
    invoke-direct {v8, v2, v10, v9}, Lmm1;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 86
    .line 87
    .line 88
    iget-object v2, v0, Lnz;->g0:Lnu0;

    .line 89
    .line 90
    iput-object v2, v8, Lor1;->x0:Lnu0;

    .line 91
    .line 92
    iput-object v0, v8, Lmm1;->l0:Landroid/widget/AdapterView$OnItemClickListener;

    .line 93
    .line 94
    iget-object v2, v8, Lmm1;->u0:Lv8;

    .line 95
    .line 96
    invoke-virtual {v2, v0}, Landroid/widget/PopupWindow;->setOnDismissListener(Landroid/widget/PopupWindow$OnDismissListener;)V

    .line 97
    .line 98
    .line 99
    iget-object v9, v0, Lnz;->j0:Landroid/view/View;

    .line 100
    .line 101
    iput-object v9, v8, Lmm1;->k0:Landroid/view/View;

    .line 102
    .line 103
    iget v9, v0, Lnz;->i0:I

    .line 104
    .line 105
    iput v9, v8, Lmm1;->h0:I

    .line 106
    .line 107
    iput-boolean v6, v8, Lmm1;->t0:Z

    .line 108
    .line 109
    invoke-virtual {v2, v6}, Landroid/widget/PopupWindow;->setFocusable(Z)V

    .line 110
    .line 111
    .line 112
    const/4 v9, 0x2

    .line 113
    invoke-virtual {v2, v9}, Landroid/widget/PopupWindow;->setInputMethodMode(I)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v8, v4}, Lmm1;->n(Landroid/widget/ListAdapter;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v8, v5}, Lmm1;->p(I)V

    .line 120
    .line 121
    .line 122
    iget v4, v0, Lnz;->i0:I

    .line 123
    .line 124
    iput v4, v8, Lmm1;->h0:I

    .line 125
    .line 126
    iget-object v4, v0, Lnz;->d0:Ljava/util/ArrayList;

    .line 127
    .line 128
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 129
    .line 130
    .line 131
    move-result v11

    .line 132
    if-lez v11, :cond_c

    .line 133
    .line 134
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 135
    .line 136
    .line 137
    move-result v11

    .line 138
    sub-int/2addr v11, v6

    .line 139
    invoke-virtual {v4, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    move-result-object v11

    .line 143
    check-cast v11, Lmz;

    .line 144
    .line 145
    iget-object v12, v11, Lmz;->b:Lwq1;

    .line 146
    .line 147
    iget-object v13, v12, Lwq1;->f:Ljava/util/ArrayList;

    .line 148
    .line 149
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 150
    .line 151
    .line 152
    move-result v13

    .line 153
    const/4 v14, 0x0

    .line 154
    :goto_3
    if-ge v14, v13, :cond_6

    .line 155
    .line 156
    invoke-virtual {v12, v14}, Lwq1;->getItem(I)Landroid/view/MenuItem;

    .line 157
    .line 158
    .line 159
    move-result-object v15

    .line 160
    invoke-interface {v15}, Landroid/view/MenuItem;->hasSubMenu()Z

    .line 161
    .line 162
    .line 163
    move-result v16

    .line 164
    if-eqz v16, :cond_4

    .line 165
    .line 166
    move/from16 v16, v6

    .line 167
    .line 168
    invoke-interface {v15}, Landroid/view/MenuItem;->getSubMenu()Landroid/view/SubMenu;

    .line 169
    .line 170
    .line 171
    move-result-object v6

    .line 172
    if-ne v1, v6, :cond_5

    .line 173
    .line 174
    goto :goto_4

    .line 175
    :cond_4
    move/from16 v16, v6

    .line 176
    .line 177
    :cond_5
    add-int/lit8 v14, v14, 0x1

    .line 178
    .line 179
    move/from16 v6, v16

    .line 180
    .line 181
    goto :goto_3

    .line 182
    :cond_6
    move/from16 v16, v6

    .line 183
    .line 184
    move-object v15, v10

    .line 185
    :goto_4
    if-nez v15, :cond_7

    .line 186
    .line 187
    move-object v6, v10

    .line 188
    goto :goto_7

    .line 189
    :cond_7
    iget-object v6, v11, Lmz;->a:Lor1;

    .line 190
    .line 191
    iget-object v6, v6, Lmm1;->Y:Lki0;

    .line 192
    .line 193
    invoke-virtual {v6}, Landroid/widget/ListView;->getAdapter()Landroid/widget/ListAdapter;

    .line 194
    .line 195
    .line 196
    move-result-object v12

    .line 197
    instance-of v13, v12, Landroid/widget/HeaderViewListAdapter;

    .line 198
    .line 199
    if-eqz v13, :cond_8

    .line 200
    .line 201
    check-cast v12, Landroid/widget/HeaderViewListAdapter;

    .line 202
    .line 203
    invoke-virtual {v12}, Landroid/widget/HeaderViewListAdapter;->getHeadersCount()I

    .line 204
    .line 205
    .line 206
    move-result v13

    .line 207
    invoke-virtual {v12}, Landroid/widget/HeaderViewListAdapter;->getWrappedAdapter()Landroid/widget/ListAdapter;

    .line 208
    .line 209
    .line 210
    move-result-object v12

    .line 211
    check-cast v12, Ltq1;

    .line 212
    .line 213
    goto :goto_5

    .line 214
    :cond_8
    check-cast v12, Ltq1;

    .line 215
    .line 216
    const/4 v13, 0x0

    .line 217
    :goto_5
    invoke-virtual {v12}, Ltq1;->getCount()I

    .line 218
    .line 219
    .line 220
    move-result v14

    .line 221
    const/4 v9, 0x0

    .line 222
    :goto_6
    const/4 v10, -0x1

    .line 223
    if-ge v9, v14, :cond_9

    .line 224
    .line 225
    invoke-virtual {v12, v9}, Ltq1;->b(I)Ldr1;

    .line 226
    .line 227
    .line 228
    move-result-object v7

    .line 229
    if-eq v15, v7, :cond_a

    .line 230
    .line 231
    add-int/lit8 v9, v9, 0x1

    .line 232
    .line 233
    goto :goto_6

    .line 234
    :cond_9
    move v9, v10

    .line 235
    :cond_a
    if-eq v9, v10, :cond_b

    .line 236
    .line 237
    add-int/2addr v9, v13

    .line 238
    invoke-virtual {v6}, Landroid/widget/AdapterView;->getFirstVisiblePosition()I

    .line 239
    .line 240
    .line 241
    move-result v7

    .line 242
    sub-int/2addr v9, v7

    .line 243
    if-ltz v9, :cond_b

    .line 244
    .line 245
    invoke-virtual {v6}, Landroid/view/ViewGroup;->getChildCount()I

    .line 246
    .line 247
    .line 248
    move-result v7

    .line 249
    if-ge v9, v7, :cond_b

    .line 250
    .line 251
    invoke-virtual {v6, v9}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 252
    .line 253
    .line 254
    move-result-object v6

    .line 255
    goto :goto_7

    .line 256
    :cond_b
    const/4 v6, 0x0

    .line 257
    goto :goto_7

    .line 258
    :cond_c
    move/from16 v16, v6

    .line 259
    .line 260
    const/4 v6, 0x0

    .line 261
    const/4 v11, 0x0

    .line 262
    :goto_7
    if-eqz v6, :cond_18

    .line 263
    .line 264
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 265
    .line 266
    const/16 v9, 0x1c

    .line 267
    .line 268
    if-gt v7, v9, :cond_e

    .line 269
    .line 270
    sget-object v7, Lor1;->y0:Ljava/lang/reflect/Method;

    .line 271
    .line 272
    if-eqz v7, :cond_d

    .line 273
    .line 274
    :try_start_0
    sget-object v9, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 275
    .line 276
    filled-new-array {v9}, [Ljava/lang/Object;

    .line 277
    .line 278
    .line 279
    move-result-object v9

    .line 280
    invoke-virtual {v7, v2, v9}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 281
    .line 282
    .line 283
    goto :goto_8

    .line 284
    :catch_0
    const-string v7, "MenuPopupWindow"

    .line 285
    .line 286
    const-string v9, "Could not invoke setTouchModal() on PopupWindow. Oh well."

    .line 287
    .line 288
    invoke-static {v7, v9}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 289
    .line 290
    .line 291
    :cond_d
    :goto_8
    const/4 v7, 0x0

    .line 292
    goto :goto_9

    .line 293
    :cond_e
    const/4 v7, 0x0

    .line 294
    invoke-static {v2, v7}, Lmr1;->a(Landroid/widget/PopupWindow;Z)V

    .line 295
    .line 296
    .line 297
    goto :goto_8

    .line 298
    :goto_9
    invoke-static {v2, v7}, Llr1;->a(Landroid/widget/PopupWindow;Landroid/transition/Transition;)V

    .line 299
    .line 300
    .line 301
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 302
    .line 303
    .line 304
    move-result v2

    .line 305
    add-int/lit8 v2, v2, -0x1

    .line 306
    .line 307
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 308
    .line 309
    .line 310
    move-result-object v2

    .line 311
    check-cast v2, Lmz;

    .line 312
    .line 313
    iget-object v2, v2, Lmz;->a:Lor1;

    .line 314
    .line 315
    iget-object v2, v2, Lmm1;->Y:Lki0;

    .line 316
    .line 317
    const/4 v7, 0x2

    .line 318
    new-array v9, v7, [I

    .line 319
    .line 320
    invoke-virtual {v2, v9}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 321
    .line 322
    .line 323
    new-instance v7, Landroid/graphics/Rect;

    .line 324
    .line 325
    invoke-direct {v7}, Landroid/graphics/Rect;-><init>()V

    .line 326
    .line 327
    .line 328
    iget-object v10, v0, Lnz;->k0:Landroid/view/View;

    .line 329
    .line 330
    invoke-virtual {v10, v7}, Landroid/view/View;->getWindowVisibleDisplayFrame(Landroid/graphics/Rect;)V

    .line 331
    .line 332
    .line 333
    iget v10, v0, Lnz;->l0:I

    .line 334
    .line 335
    move/from16 v12, v16

    .line 336
    .line 337
    const/16 v17, 0x0

    .line 338
    .line 339
    if-ne v10, v12, :cond_f

    .line 340
    .line 341
    aget v9, v9, v17

    .line 342
    .line 343
    invoke-virtual {v2}, Landroid/view/View;->getWidth()I

    .line 344
    .line 345
    .line 346
    move-result v2

    .line 347
    add-int/2addr v2, v9

    .line 348
    add-int/2addr v2, v5

    .line 349
    iget v7, v7, Landroid/graphics/Rect;->right:I

    .line 350
    .line 351
    if-le v2, v7, :cond_10

    .line 352
    .line 353
    move/from16 v2, v17

    .line 354
    .line 355
    :goto_a
    const/4 v12, 0x1

    .line 356
    goto :goto_b

    .line 357
    :cond_f
    aget v2, v9, v17

    .line 358
    .line 359
    sub-int/2addr v2, v5

    .line 360
    if-gez v2, :cond_11

    .line 361
    .line 362
    :cond_10
    const/4 v2, 0x1

    .line 363
    goto :goto_a

    .line 364
    :cond_11
    const/4 v2, 0x0

    .line 365
    goto :goto_a

    .line 366
    :goto_b
    if-ne v2, v12, :cond_12

    .line 367
    .line 368
    const/4 v7, 0x1

    .line 369
    goto :goto_c

    .line 370
    :cond_12
    const/4 v7, 0x0

    .line 371
    :goto_c
    iput v2, v0, Lnz;->l0:I

    .line 372
    .line 373
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 374
    .line 375
    const/16 v9, 0x1a

    .line 376
    .line 377
    const/4 v10, 0x5

    .line 378
    if-lt v2, v9, :cond_13

    .line 379
    .line 380
    iput-object v6, v8, Lmm1;->k0:Landroid/view/View;

    .line 381
    .line 382
    const/4 v2, 0x0

    .line 383
    const/4 v12, 0x0

    .line 384
    goto :goto_d

    .line 385
    :cond_13
    const/4 v2, 0x2

    .line 386
    new-array v9, v2, [I

    .line 387
    .line 388
    iget-object v12, v0, Lnz;->j0:Landroid/view/View;

    .line 389
    .line 390
    invoke-virtual {v12, v9}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 391
    .line 392
    .line 393
    new-array v2, v2, [I

    .line 394
    .line 395
    invoke-virtual {v6, v2}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 396
    .line 397
    .line 398
    iget v12, v0, Lnz;->i0:I

    .line 399
    .line 400
    and-int/lit8 v12, v12, 0x7

    .line 401
    .line 402
    const/16 v17, 0x0

    .line 403
    .line 404
    if-ne v12, v10, :cond_14

    .line 405
    .line 406
    aget v12, v9, v17

    .line 407
    .line 408
    iget-object v13, v0, Lnz;->j0:Landroid/view/View;

    .line 409
    .line 410
    invoke-virtual {v13}, Landroid/view/View;->getWidth()I

    .line 411
    .line 412
    .line 413
    move-result v13

    .line 414
    add-int/2addr v13, v12

    .line 415
    aput v13, v9, v17

    .line 416
    .line 417
    aget v12, v2, v17

    .line 418
    .line 419
    invoke-virtual {v6}, Landroid/view/View;->getWidth()I

    .line 420
    .line 421
    .line 422
    move-result v13

    .line 423
    add-int/2addr v13, v12

    .line 424
    aput v13, v2, v17

    .line 425
    .line 426
    :cond_14
    aget v12, v2, v17

    .line 427
    .line 428
    aget v13, v9, v17

    .line 429
    .line 430
    sub-int/2addr v12, v13

    .line 431
    const/16 v16, 0x1

    .line 432
    .line 433
    aget v2, v2, v16

    .line 434
    .line 435
    aget v9, v9, v16

    .line 436
    .line 437
    sub-int/2addr v2, v9

    .line 438
    :goto_d
    iget v9, v0, Lnz;->i0:I

    .line 439
    .line 440
    and-int/2addr v9, v10

    .line 441
    if-ne v9, v10, :cond_17

    .line 442
    .line 443
    if-eqz v7, :cond_15

    .line 444
    .line 445
    add-int/2addr v12, v5

    .line 446
    goto :goto_e

    .line 447
    :cond_15
    invoke-virtual {v6}, Landroid/view/View;->getWidth()I

    .line 448
    .line 449
    .line 450
    move-result v5

    .line 451
    :cond_16
    sub-int/2addr v12, v5

    .line 452
    goto :goto_e

    .line 453
    :cond_17
    if-eqz v7, :cond_16

    .line 454
    .line 455
    invoke-virtual {v6}, Landroid/view/View;->getWidth()I

    .line 456
    .line 457
    .line 458
    move-result v5

    .line 459
    add-int/2addr v12, v5

    .line 460
    :goto_e
    iput v12, v8, Lmm1;->b0:I

    .line 461
    .line 462
    const/4 v12, 0x1

    .line 463
    iput-boolean v12, v8, Lmm1;->g0:Z

    .line 464
    .line 465
    iput-boolean v12, v8, Lmm1;->f0:Z

    .line 466
    .line 467
    invoke-virtual {v8, v2}, Lmm1;->j(I)V

    .line 468
    .line 469
    .line 470
    goto :goto_10

    .line 471
    :cond_18
    iget-boolean v2, v0, Lnz;->m0:Z

    .line 472
    .line 473
    if-eqz v2, :cond_19

    .line 474
    .line 475
    iget v2, v0, Lnz;->o0:I

    .line 476
    .line 477
    iput v2, v8, Lmm1;->b0:I

    .line 478
    .line 479
    :cond_19
    iget-boolean v2, v0, Lnz;->n0:Z

    .line 480
    .line 481
    if-eqz v2, :cond_1a

    .line 482
    .line 483
    iget v2, v0, Lnz;->p0:I

    .line 484
    .line 485
    invoke-virtual {v8, v2}, Lmm1;->j(I)V

    .line 486
    .line 487
    .line 488
    :cond_1a
    iget-object v2, v0, Lir1;->W:Landroid/graphics/Rect;

    .line 489
    .line 490
    if-eqz v2, :cond_1b

    .line 491
    .line 492
    new-instance v7, Landroid/graphics/Rect;

    .line 493
    .line 494
    invoke-direct {v7, v2}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 495
    .line 496
    .line 497
    goto :goto_f

    .line 498
    :cond_1b
    const/4 v7, 0x0

    .line 499
    :goto_f
    iput-object v7, v8, Lmm1;->s0:Landroid/graphics/Rect;

    .line 500
    .line 501
    :goto_10
    new-instance v2, Lmz;

    .line 502
    .line 503
    iget v5, v0, Lnz;->l0:I

    .line 504
    .line 505
    invoke-direct {v2, v8, v1, v5}, Lmz;-><init>(Lor1;Lwq1;I)V

    .line 506
    .line 507
    .line 508
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 509
    .line 510
    .line 511
    invoke-virtual {v8}, Lmm1;->show()V

    .line 512
    .line 513
    .line 514
    iget-object v2, v8, Lmm1;->Y:Lki0;

    .line 515
    .line 516
    invoke-virtual {v2, v0}, Landroid/view/View;->setOnKeyListener(Landroid/view/View$OnKeyListener;)V

    .line 517
    .line 518
    .line 519
    if-nez v11, :cond_1c

    .line 520
    .line 521
    iget-boolean v0, v0, Lnz;->r0:Z

    .line 522
    .line 523
    if-eqz v0, :cond_1c

    .line 524
    .line 525
    iget-object v0, v1, Lwq1;->m:Ljava/lang/CharSequence;

    .line 526
    .line 527
    if-eqz v0, :cond_1c

    .line 528
    .line 529
    const v0, 0x7f0c0012

    .line 530
    .line 531
    .line 532
    const/4 v7, 0x0

    .line 533
    invoke-virtual {v3, v0, v2, v7}, Landroid/view/LayoutInflater;->inflate(ILandroid/view/ViewGroup;Z)Landroid/view/View;

    .line 534
    .line 535
    .line 536
    move-result-object v0

    .line 537
    check-cast v0, Landroid/widget/FrameLayout;

    .line 538
    .line 539
    const v3, 0x1020016

    .line 540
    .line 541
    .line 542
    invoke-virtual {v0, v3}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 543
    .line 544
    .line 545
    move-result-object v3

    .line 546
    check-cast v3, Landroid/widget/TextView;

    .line 547
    .line 548
    invoke-virtual {v0, v7}, Landroid/view/View;->setEnabled(Z)V

    .line 549
    .line 550
    .line 551
    iget-object v1, v1, Lwq1;->m:Ljava/lang/CharSequence;

    .line 552
    .line 553
    invoke-virtual {v3, v1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 554
    .line 555
    .line 556
    const/4 v1, 0x0

    .line 557
    invoke-virtual {v2, v0, v1, v7}, Landroid/widget/ListView;->addHeaderView(Landroid/view/View;Ljava/lang/Object;Z)V

    .line 558
    .line 559
    .line 560
    invoke-virtual {v8}, Lmm1;->show()V

    .line 561
    .line 562
    .line 563
    :cond_1c
    return-void
.end method

.method public final show()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lnz;->isShowing()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_3

    .line 6
    .line 7
    iget-object v0, p0, Lnz;->c0:Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    const/4 v2, 0x0

    .line 14
    move v3, v2

    .line 15
    :goto_0
    if-ge v3, v1, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    add-int/lit8 v3, v3, 0x1

    .line 22
    .line 23
    check-cast v4, Lwq1;

    .line 24
    .line 25
    invoke-virtual {p0, v4}, Lnz;->s(Lwq1;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    invoke-virtual {v0}, Ljava/util/ArrayList;->clear()V

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Lnz;->j0:Landroid/view/View;

    .line 33
    .line 34
    iput-object v0, p0, Lnz;->k0:Landroid/view/View;

    .line 35
    .line 36
    if-eqz v0, :cond_3

    .line 37
    .line 38
    iget-object v1, p0, Lnz;->t0:Landroid/view/ViewTreeObserver;

    .line 39
    .line 40
    if-nez v1, :cond_1

    .line 41
    .line 42
    const/4 v2, 0x1

    .line 43
    :cond_1
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iput-object v0, p0, Lnz;->t0:Landroid/view/ViewTreeObserver;

    .line 48
    .line 49
    if-eqz v2, :cond_2

    .line 50
    .line 51
    iget-object v1, p0, Lnz;->e0:Lc9;

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Landroid/view/ViewTreeObserver;->addOnGlobalLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 54
    .line 55
    .line 56
    :cond_2
    iget-object v0, p0, Lnz;->k0:Landroid/view/View;

    .line 57
    .line 58
    iget-object p0, p0, Lnz;->f0:Lkz;

    .line 59
    .line 60
    invoke-virtual {v0, p0}, Landroid/view/View;->addOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 61
    .line 62
    .line 63
    :cond_3
    return-void
.end method
