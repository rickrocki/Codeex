.class public final Ly93;
.super Lm2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luq1;


# instance fields
.field public final Y:Landroid/content/Context;

.field public final Z:Lwq1;

.field public a0:Lmj3;

.field public b0:Ljava/lang/ref/WeakReference;

.field public final synthetic c0:Lz93;


# direct methods
.method public constructor <init>(Lz93;Landroid/content/Context;Lmj3;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ly93;->c0:Lz93;

    .line 5
    .line 6
    iput-object p2, p0, Ly93;->Y:Landroid/content/Context;

    .line 7
    .line 8
    iput-object p3, p0, Ly93;->a0:Lmj3;

    .line 9
    .line 10
    new-instance p1, Lwq1;

    .line 11
    .line 12
    invoke-direct {p1, p2}, Lwq1;-><init>(Landroid/content/Context;)V

    .line 13
    .line 14
    .line 15
    const/4 p2, 0x1

    .line 16
    iput-boolean p2, p1, Lwq1;->l:Z

    .line 17
    .line 18
    iput-object p1, p0, Ly93;->Z:Lwq1;

    .line 19
    .line 20
    iput-object p0, p1, Lwq1;->e:Luq1;

    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final C(Lwq1;)V
    .locals 0

    .line 1
    iget-object p1, p0, Ly93;->a0:Lmj3;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ly93;->g()V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 9
    .line 10
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 11
    .line 12
    iget-object p0, p0, Landroidx/appcompat/widget/ActionBarContextView;->c0:Lh2;

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lh2;->l()Z

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final a()V
    .locals 3

    .line 1
    iget-object v0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object v1, v0, Lz93;->i:Ly93;

    .line 4
    .line 5
    if-eq v1, p0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-boolean v1, v0, Lz93;->p:Z

    .line 9
    .line 10
    if-eqz v1, :cond_1

    .line 11
    .line 12
    iput-object p0, v0, Lz93;->j:Ly93;

    .line 13
    .line 14
    iget-object v1, p0, Ly93;->a0:Lmj3;

    .line 15
    .line 16
    iput-object v1, v0, Lz93;->k:Lmj3;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_1
    iget-object v1, p0, Ly93;->a0:Lmj3;

    .line 20
    .line 21
    invoke-virtual {v1, p0}, Lmj3;->e(Lm2;)V

    .line 22
    .line 23
    .line 24
    :goto_0
    const/4 v1, 0x0

    .line 25
    iput-object v1, p0, Ly93;->a0:Lmj3;

    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    invoke-virtual {v0, p0}, Lz93;->p(Z)V

    .line 29
    .line 30
    .line 31
    iget-object p0, v0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 32
    .line 33
    iget-object v2, p0, Landroidx/appcompat/widget/ActionBarContextView;->j0:Landroid/view/View;

    .line 34
    .line 35
    if-nez v2, :cond_2

    .line 36
    .line 37
    invoke-virtual {p0}, Landroidx/appcompat/widget/ActionBarContextView;->e()V

    .line 38
    .line 39
    .line 40
    :cond_2
    iget-object p0, v0, Lz93;->c:Landroidx/appcompat/widget/ActionBarOverlayLayout;

    .line 41
    .line 42
    iget-boolean v2, v0, Lz93;->u:Z

    .line 43
    .line 44
    invoke-virtual {p0, v2}, Landroidx/appcompat/widget/ActionBarOverlayLayout;->setHideOnContentScrollEnabled(Z)V

    .line 45
    .line 46
    .line 47
    iput-object v1, v0, Lz93;->i:Ly93;

    .line 48
    .line 49
    return-void
.end method

.method public final b()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->b0:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Landroid/view/View;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return-object p0
.end method

.method public final c()Lwq1;
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->Z:Lwq1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final d()Landroid/view/MenuInflater;
    .locals 1

    .line 1
    new-instance v0, Lpr2;

    .line 2
    .line 3
    iget-object p0, p0, Ly93;->Y:Landroid/content/Context;

    .line 4
    .line 5
    invoke-direct {v0, p0}, Lpr2;-><init>(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method public final e()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroidx/appcompat/widget/ActionBarContextView;->getSubtitle()Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final f()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroidx/appcompat/widget/ActionBarContextView;->getTitle()Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final g()V
    .locals 2

    .line 1
    iget-object v0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object v0, v0, Lz93;->i:Ly93;

    .line 4
    .line 5
    if-eq v0, p0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object v0, p0, Ly93;->Z:Lwq1;

    .line 9
    .line 10
    invoke-virtual {v0}, Lwq1;->w()V

    .line 11
    .line 12
    .line 13
    :try_start_0
    iget-object v1, p0, Ly93;->a0:Lmj3;

    .line 14
    .line 15
    invoke-virtual {v1, p0, v0}, Lmj3;->i(Lm2;Lwq1;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Lwq1;->v()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    invoke-virtual {v0}, Lwq1;->v()V

    .line 24
    .line 25
    .line 26
    throw p0
.end method

.method public final h()Z
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    iget-boolean p0, p0, Landroidx/appcompat/widget/ActionBarContextView;->r0:Z

    .line 6
    .line 7
    return p0
.end method

.method public final i(Landroid/view/View;)V
    .locals 1

    .line 1
    iget-object v0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object v0, v0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Landroidx/appcompat/widget/ActionBarContextView;->setCustomView(Landroid/view/View;)V

    .line 6
    .line 7
    .line 8
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 9
    .line 10
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Ly93;->b0:Ljava/lang/ref/WeakReference;

    .line 14
    .line 15
    return-void
.end method

.method public final j(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object v0, v0, Lz93;->a:Landroid/content/Context;

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0, p1}, Landroid/content/res/Resources;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p0, p1}, Ly93;->k(Ljava/lang/CharSequence;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final k(Ljava/lang/CharSequence;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Landroidx/appcompat/widget/ActionBarContextView;->setSubtitle(Ljava/lang/CharSequence;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final l(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object v0, v0, Lz93;->a:Landroid/content/Context;

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0, p1}, Landroid/content/res/Resources;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p0, p1}, Ly93;->n(Ljava/lang/CharSequence;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final m(Lwq1;Landroid/view/MenuItem;)Z
    .locals 0

    .line 1
    iget-object p1, p0, Ly93;->a0:Lmj3;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    iget-object p1, p1, Lmj3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p1, Ll2;

    .line 8
    .line 9
    invoke-interface {p1, p0, p2}, Ll2;->b(Lm2;Landroid/view/MenuItem;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return p0
.end method

.method public final n(Ljava/lang/CharSequence;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 2
    .line 3
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Landroidx/appcompat/widget/ActionBarContextView;->setTitle(Ljava/lang/CharSequence;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final o(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lm2;->X:Z

    .line 2
    .line 3
    iget-object p0, p0, Ly93;->c0:Lz93;

    .line 4
    .line 5
    iget-object p0, p0, Lz93;->f:Landroidx/appcompat/widget/ActionBarContextView;

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Landroidx/appcompat/widget/ActionBarContextView;->setTitleOptional(Z)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
