.class public final Lio2;
.super Lir1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/widget/PopupWindow$OnDismissListener;
.implements Landroid/view/View$OnKeyListener;


# instance fields
.field public final X:Landroid/content/Context;

.field public final Y:Lwq1;

.field public final Z:Ltq1;

.field public final a0:Z

.field public final b0:I

.field public final c0:I

.field public final d0:Lor1;

.field public final e0:Lc9;

.field public final f0:Lkz;

.field public g0:Ljr1;

.field public h0:Landroid/view/View;

.field public i0:Landroid/view/View;

.field public j0:Lpr1;

.field public k0:Landroid/view/ViewTreeObserver;

.field public l0:Z

.field public m0:Z

.field public n0:I

.field public o0:I

.field public p0:Z


# direct methods
.method public constructor <init>(Landroid/content/Context;Lwq1;Landroid/view/View;IZ)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lc9;

    .line 5
    .line 6
    const/4 v1, 0x3

    .line 7
    invoke-direct {v0, p0, v1}, Lc9;-><init>(Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lio2;->e0:Lc9;

    .line 11
    .line 12
    new-instance v0, Lkz;

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    invoke-direct {v0, p0, v1}, Lkz;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lio2;->f0:Lkz;

    .line 19
    .line 20
    const/4 v0, 0x0

    .line 21
    iput v0, p0, Lio2;->o0:I

    .line 22
    .line 23
    iput-object p1, p0, Lio2;->X:Landroid/content/Context;

    .line 24
    .line 25
    iput-object p2, p0, Lio2;->Y:Lwq1;

    .line 26
    .line 27
    iput-boolean p5, p0, Lio2;->a0:Z

    .line 28
    .line 29
    invoke-static {p1}, Landroid/view/LayoutInflater;->from(Landroid/content/Context;)Landroid/view/LayoutInflater;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    new-instance v2, Ltq1;

    .line 34
    .line 35
    const v3, 0x7f0c0013

    .line 36
    .line 37
    .line 38
    invoke-direct {v2, p2, v0, p5, v3}, Ltq1;-><init>(Lwq1;Landroid/view/LayoutInflater;ZI)V

    .line 39
    .line 40
    .line 41
    iput-object v2, p0, Lio2;->Z:Ltq1;

    .line 42
    .line 43
    iput p4, p0, Lio2;->c0:I

    .line 44
    .line 45
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 46
    .line 47
    .line 48
    move-result-object p5

    .line 49
    invoke-virtual {p5}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    iget v0, v0, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 54
    .line 55
    div-int/2addr v0, v1

    .line 56
    const v1, 0x7f070017

    .line 57
    .line 58
    .line 59
    invoke-virtual {p5, v1}, Landroid/content/res/Resources;->getDimensionPixelSize(I)I

    .line 60
    .line 61
    .line 62
    move-result p5

    .line 63
    invoke-static {v0, p5}, Ljava/lang/Math;->max(II)I

    .line 64
    .line 65
    .line 66
    move-result p5

    .line 67
    iput p5, p0, Lio2;->b0:I

    .line 68
    .line 69
    iput-object p3, p0, Lio2;->h0:Landroid/view/View;

    .line 70
    .line 71
    new-instance p3, Lor1;

    .line 72
    .line 73
    const/4 p5, 0x0

    .line 74
    invoke-direct {p3, p1, p5, p4}, Lmm1;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 75
    .line 76
    .line 77
    iput-object p3, p0, Lio2;->d0:Lor1;

    .line 78
    .line 79
    invoke-virtual {p2, p0, p1}, Lwq1;->b(Lqr1;Landroid/content/Context;)V

    .line 80
    .line 81
    .line 82
    return-void
.end method


# virtual methods
.method public final a(Lwq1;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lio2;->Y:Lwq1;

    .line 2
    .line 3
    if-ne p1, v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lio2;->dismiss()V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lio2;->j0:Lpr1;

    .line 9
    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-interface {p0, p1, p2}, Lpr1;->a(Lwq1;Z)V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method public final b(Lcr2;)Z
    .locals 9

    .line 1
    invoke-virtual {p1}, Lwq1;->hasVisibleItems()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_7

    .line 7
    .line 8
    new-instance v2, Lkr1;

    .line 9
    .line 10
    iget-object v5, p0, Lio2;->i0:Landroid/view/View;

    .line 11
    .line 12
    iget v7, p0, Lio2;->c0:I

    .line 13
    .line 14
    const/4 v8, 0x0

    .line 15
    iget-object v3, p0, Lio2;->X:Landroid/content/Context;

    .line 16
    .line 17
    iget-boolean v6, p0, Lio2;->a0:Z

    .line 18
    .line 19
    move-object v4, p1

    .line 20
    invoke-direct/range {v2 .. v8}, Lkr1;-><init>(Landroid/content/Context;Lwq1;Landroid/view/View;ZII)V

    .line 21
    .line 22
    .line 23
    iget-object p1, p0, Lio2;->j0:Lpr1;

    .line 24
    .line 25
    iput-object p1, v2, Lkr1;->h:Lpr1;

    .line 26
    .line 27
    iget-object v0, v2, Lkr1;->i:Lir1;

    .line 28
    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    invoke-interface {v0, p1}, Lqr1;->e(Lpr1;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    iget-object p1, v4, Lwq1;->f:Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    move v0, v1

    .line 41
    :goto_0
    const/4 v3, 0x1

    .line 42
    if-ge v0, p1, :cond_2

    .line 43
    .line 44
    invoke-virtual {v4, v0}, Lwq1;->getItem(I)Landroid/view/MenuItem;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    invoke-interface {v5}, Landroid/view/MenuItem;->isVisible()Z

    .line 49
    .line 50
    .line 51
    move-result v6

    .line 52
    if-eqz v6, :cond_1

    .line 53
    .line 54
    invoke-interface {v5}, Landroid/view/MenuItem;->getIcon()Landroid/graphics/drawable/Drawable;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    if-eqz v5, :cond_1

    .line 59
    .line 60
    move p1, v3

    .line 61
    goto :goto_1

    .line 62
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_2
    move p1, v1

    .line 66
    :goto_1
    iput-boolean p1, v2, Lkr1;->g:Z

    .line 67
    .line 68
    iget-object v0, v2, Lkr1;->i:Lir1;

    .line 69
    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    invoke-virtual {v0, p1}, Lir1;->m(Z)V

    .line 73
    .line 74
    .line 75
    :cond_3
    iget-object p1, p0, Lio2;->g0:Ljr1;

    .line 76
    .line 77
    iput-object p1, v2, Lkr1;->j:Ljr1;

    .line 78
    .line 79
    const/4 p1, 0x0

    .line 80
    iput-object p1, p0, Lio2;->g0:Ljr1;

    .line 81
    .line 82
    iget-object p1, p0, Lio2;->Y:Lwq1;

    .line 83
    .line 84
    invoke-virtual {p1, v1}, Lwq1;->c(Z)V

    .line 85
    .line 86
    .line 87
    iget-object p1, p0, Lio2;->d0:Lor1;

    .line 88
    .line 89
    iget v0, p1, Lmm1;->b0:I

    .line 90
    .line 91
    invoke-virtual {p1}, Lmm1;->m()I

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    iget v5, p0, Lio2;->o0:I

    .line 96
    .line 97
    iget-object v6, p0, Lio2;->h0:Landroid/view/View;

    .line 98
    .line 99
    invoke-virtual {v6}, Landroid/view/View;->getLayoutDirection()I

    .line 100
    .line 101
    .line 102
    move-result v6

    .line 103
    invoke-static {v5, v6}, Landroid/view/Gravity;->getAbsoluteGravity(II)I

    .line 104
    .line 105
    .line 106
    move-result v5

    .line 107
    and-int/lit8 v5, v5, 0x7

    .line 108
    .line 109
    const/4 v6, 0x5

    .line 110
    if-ne v5, v6, :cond_4

    .line 111
    .line 112
    iget-object v5, p0, Lio2;->h0:Landroid/view/View;

    .line 113
    .line 114
    invoke-virtual {v5}, Landroid/view/View;->getWidth()I

    .line 115
    .line 116
    .line 117
    move-result v5

    .line 118
    add-int/2addr v0, v5

    .line 119
    :cond_4
    invoke-virtual {v2}, Lkr1;->b()Z

    .line 120
    .line 121
    .line 122
    move-result v5

    .line 123
    if-nez v5, :cond_5

    .line 124
    .line 125
    iget-object v5, v2, Lkr1;->e:Landroid/view/View;

    .line 126
    .line 127
    if-eqz v5, :cond_7

    .line 128
    .line 129
    invoke-virtual {v2, v0, p1, v3, v3}, Lkr1;->d(IIZZ)V

    .line 130
    .line 131
    .line 132
    :cond_5
    iget-object p0, p0, Lio2;->j0:Lpr1;

    .line 133
    .line 134
    if-eqz p0, :cond_6

    .line 135
    .line 136
    invoke-interface {p0, v4}, Lpr1;->p(Lwq1;)Z

    .line 137
    .line 138
    .line 139
    :cond_6
    return v3

    .line 140
    :cond_7
    return v1
.end method

.method public final c()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final dismiss()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lio2;->isShowing()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lio2;->d0:Lor1;

    .line 8
    .line 9
    invoke-virtual {p0}, Lmm1;->dismiss()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public final e(Lpr1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lio2;->j0:Lpr1;

    .line 2
    .line 3
    return-void
.end method

.method public final g()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lio2;->m0:Z

    .line 3
    .line 4
    iget-object p0, p0, Lio2;->Z:Ltq1;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Ltq1;->notifyDataSetChanged()V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public final h()Lki0;
    .locals 0

    .line 1
    iget-object p0, p0, Lio2;->d0:Lor1;

    .line 2
    .line 3
    iget-object p0, p0, Lmm1;->Y:Lki0;

    .line 4
    .line 5
    return-object p0
.end method

.method public final isShowing()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lio2;->l0:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lio2;->d0:Lor1;

    .line 6
    .line 7
    iget-object p0, p0, Lmm1;->u0:Lv8;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/widget/PopupWindow;->isShowing()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method public final l(Landroid/view/View;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lio2;->h0:Landroid/view/View;

    .line 2
    .line 3
    return-void
.end method

.method public final m(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lio2;->Z:Ltq1;

    .line 2
    .line 3
    iput-boolean p1, p0, Ltq1;->c:Z

    .line 4
    .line 5
    return-void
.end method

.method public final n(I)V
    .locals 0

    .line 1
    iput p1, p0, Lio2;->o0:I

    .line 2
    .line 3
    return-void
.end method

.method public final o(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lio2;->d0:Lor1;

    .line 2
    .line 3
    iput p1, p0, Lmm1;->b0:I

    .line 4
    .line 5
    return-void
.end method

.method public final onDismiss()V
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lio2;->l0:Z

    .line 3
    .line 4
    iget-object v1, p0, Lio2;->Y:Lwq1;

    .line 5
    .line 6
    invoke-virtual {v1, v0}, Lwq1;->c(Z)V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lio2;->i0:Landroid/view/View;

    .line 20
    .line 21
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iput-object v0, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 26
    .line 27
    :cond_0
    iget-object v0, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 28
    .line 29
    iget-object v1, p0, Lio2;->e0:Lc9;

    .line 30
    .line 31
    invoke-virtual {v0, v1}, Landroid/view/ViewTreeObserver;->removeGlobalOnLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 32
    .line 33
    .line 34
    const/4 v0, 0x0

    .line 35
    iput-object v0, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 36
    .line 37
    :cond_1
    iget-object v0, p0, Lio2;->i0:Landroid/view/View;

    .line 38
    .line 39
    iget-object v1, p0, Lio2;->f0:Lkz;

    .line 40
    .line 41
    invoke-virtual {v0, v1}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 42
    .line 43
    .line 44
    iget-object p0, p0, Lio2;->g0:Ljr1;

    .line 45
    .line 46
    if-eqz p0, :cond_2

    .line 47
    .line 48
    invoke-virtual {p0}, Ljr1;->onDismiss()V

    .line 49
    .line 50
    .line 51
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
    invoke-virtual {p0}, Lio2;->dismiss()V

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
    iput-object p1, p0, Lio2;->g0:Ljr1;

    .line 4
    .line 5
    return-void
.end method

.method public final q(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lio2;->p0:Z

    .line 2
    .line 3
    return-void
.end method

.method public final r(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lio2;->d0:Lor1;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lmm1;->j(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final show()V
    .locals 7

    .line 1
    invoke-virtual {p0}, Lio2;->isShowing()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-boolean v0, p0, Lio2;->l0:Z

    .line 9
    .line 10
    if-nez v0, :cond_7

    .line 11
    .line 12
    iget-object v0, p0, Lio2;->h0:Landroid/view/View;

    .line 13
    .line 14
    if-eqz v0, :cond_7

    .line 15
    .line 16
    iput-object v0, p0, Lio2;->i0:Landroid/view/View;

    .line 17
    .line 18
    iget-object v0, p0, Lio2;->d0:Lor1;

    .line 19
    .line 20
    iget-object v1, v0, Lmm1;->u0:Lv8;

    .line 21
    .line 22
    iget-object v2, v0, Lmm1;->u0:Lv8;

    .line 23
    .line 24
    invoke-virtual {v1, p0}, Landroid/widget/PopupWindow;->setOnDismissListener(Landroid/widget/PopupWindow$OnDismissListener;)V

    .line 25
    .line 26
    .line 27
    iput-object p0, v0, Lmm1;->l0:Landroid/widget/AdapterView$OnItemClickListener;

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    iput-boolean v1, v0, Lmm1;->t0:Z

    .line 31
    .line 32
    invoke-virtual {v2, v1}, Landroid/widget/PopupWindow;->setFocusable(Z)V

    .line 33
    .line 34
    .line 35
    iget-object v3, p0, Lio2;->i0:Landroid/view/View;

    .line 36
    .line 37
    iget-object v4, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 38
    .line 39
    const/4 v5, 0x0

    .line 40
    if-nez v4, :cond_1

    .line 41
    .line 42
    move v4, v1

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    move v4, v5

    .line 45
    :goto_0
    invoke-virtual {v3}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 46
    .line 47
    .line 48
    move-result-object v6

    .line 49
    iput-object v6, p0, Lio2;->k0:Landroid/view/ViewTreeObserver;

    .line 50
    .line 51
    if-eqz v4, :cond_2

    .line 52
    .line 53
    iget-object v4, p0, Lio2;->e0:Lc9;

    .line 54
    .line 55
    invoke-virtual {v6, v4}, Landroid/view/ViewTreeObserver;->addOnGlobalLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 56
    .line 57
    .line 58
    :cond_2
    iget-object v4, p0, Lio2;->f0:Lkz;

    .line 59
    .line 60
    invoke-virtual {v3, v4}, Landroid/view/View;->addOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 61
    .line 62
    .line 63
    iput-object v3, v0, Lmm1;->k0:Landroid/view/View;

    .line 64
    .line 65
    iget v3, p0, Lio2;->o0:I

    .line 66
    .line 67
    iput v3, v0, Lmm1;->h0:I

    .line 68
    .line 69
    iget-boolean v3, p0, Lio2;->m0:Z

    .line 70
    .line 71
    iget-object v4, p0, Lio2;->X:Landroid/content/Context;

    .line 72
    .line 73
    iget-object v6, p0, Lio2;->Z:Ltq1;

    .line 74
    .line 75
    if-nez v3, :cond_3

    .line 76
    .line 77
    iget v3, p0, Lio2;->b0:I

    .line 78
    .line 79
    invoke-static {v6, v4, v3}, Lir1;->k(Landroid/widget/ListAdapter;Landroid/content/Context;I)I

    .line 80
    .line 81
    .line 82
    move-result v3

    .line 83
    iput v3, p0, Lio2;->n0:I

    .line 84
    .line 85
    iput-boolean v1, p0, Lio2;->m0:Z

    .line 86
    .line 87
    :cond_3
    iget v1, p0, Lio2;->n0:I

    .line 88
    .line 89
    invoke-virtual {v0, v1}, Lmm1;->p(I)V

    .line 90
    .line 91
    .line 92
    const/4 v1, 0x2

    .line 93
    invoke-virtual {v2, v1}, Landroid/widget/PopupWindow;->setInputMethodMode(I)V

    .line 94
    .line 95
    .line 96
    iget-object v1, p0, Lir1;->W:Landroid/graphics/Rect;

    .line 97
    .line 98
    const/4 v2, 0x0

    .line 99
    if-eqz v1, :cond_4

    .line 100
    .line 101
    new-instance v3, Landroid/graphics/Rect;

    .line 102
    .line 103
    invoke-direct {v3, v1}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 104
    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_4
    move-object v3, v2

    .line 108
    :goto_1
    iput-object v3, v0, Lmm1;->s0:Landroid/graphics/Rect;

    .line 109
    .line 110
    invoke-virtual {v0}, Lmm1;->show()V

    .line 111
    .line 112
    .line 113
    iget-object v1, v0, Lmm1;->Y:Lki0;

    .line 114
    .line 115
    invoke-virtual {v1, p0}, Landroid/view/View;->setOnKeyListener(Landroid/view/View$OnKeyListener;)V

    .line 116
    .line 117
    .line 118
    iget-boolean v3, p0, Lio2;->p0:Z

    .line 119
    .line 120
    if-eqz v3, :cond_6

    .line 121
    .line 122
    iget-object p0, p0, Lio2;->Y:Lwq1;

    .line 123
    .line 124
    iget-object v3, p0, Lwq1;->m:Ljava/lang/CharSequence;

    .line 125
    .line 126
    if-eqz v3, :cond_6

    .line 127
    .line 128
    invoke-static {v4}, Landroid/view/LayoutInflater;->from(Landroid/content/Context;)Landroid/view/LayoutInflater;

    .line 129
    .line 130
    .line 131
    move-result-object v3

    .line 132
    const v4, 0x7f0c0012

    .line 133
    .line 134
    .line 135
    invoke-virtual {v3, v4, v1, v5}, Landroid/view/LayoutInflater;->inflate(ILandroid/view/ViewGroup;Z)Landroid/view/View;

    .line 136
    .line 137
    .line 138
    move-result-object v3

    .line 139
    check-cast v3, Landroid/widget/FrameLayout;

    .line 140
    .line 141
    const v4, 0x1020016

    .line 142
    .line 143
    .line 144
    invoke-virtual {v3, v4}, Landroid/view/View;->findViewById(I)Landroid/view/View;

    .line 145
    .line 146
    .line 147
    move-result-object v4

    .line 148
    check-cast v4, Landroid/widget/TextView;

    .line 149
    .line 150
    if-eqz v4, :cond_5

    .line 151
    .line 152
    iget-object p0, p0, Lwq1;->m:Ljava/lang/CharSequence;

    .line 153
    .line 154
    invoke-virtual {v4, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 155
    .line 156
    .line 157
    :cond_5
    invoke-virtual {v3, v5}, Landroid/view/View;->setEnabled(Z)V

    .line 158
    .line 159
    .line 160
    invoke-virtual {v1, v3, v2, v5}, Landroid/widget/ListView;->addHeaderView(Landroid/view/View;Ljava/lang/Object;Z)V

    .line 161
    .line 162
    .line 163
    :cond_6
    invoke-virtual {v0, v6}, Lmm1;->n(Landroid/widget/ListAdapter;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v0}, Lmm1;->show()V

    .line 167
    .line 168
    .line 169
    return-void

    .line 170
    :cond_7
    const-string p0, "StandardMenuPopup cannot be used without an anchor"

    .line 171
    .line 172
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    return-void
.end method
