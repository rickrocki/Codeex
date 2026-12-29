.class public final Landroidx/activity/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/Runnable;

.field public final b:Lpa;

.field public c:Luy1;

.field public final d:Landroid/window/OnBackInvokedCallback;

.field public e:Landroid/window/OnBackInvokedDispatcher;

.field public f:Z

.field public g:Z


# direct methods
.method public constructor <init>(Ljava/lang/Runnable;)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/activity/a;->a:Ljava/lang/Runnable;

    .line 5
    .line 6
    new-instance p1, Lpa;

    .line 7
    .line 8
    invoke-direct {p1}, Lpa;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Landroidx/activity/a;->b:Lpa;

    .line 12
    .line 13
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 14
    .line 15
    const/16 v0, 0x21

    .line 16
    .line 17
    if-lt p1, v0, :cond_1

    .line 18
    .line 19
    const/16 v0, 0x22

    .line 20
    .line 21
    const/4 v1, 0x1

    .line 22
    if-lt p1, v0, :cond_0

    .line 23
    .line 24
    new-instance p1, Lvy1;

    .line 25
    .line 26
    const/4 v0, 0x0

    .line 27
    invoke-direct {p1, p0, v0}, Lvy1;-><init>(Landroidx/activity/a;B)V

    .line 28
    .line 29
    .line 30
    new-instance v2, Lvy1;

    .line 31
    .line 32
    invoke-direct {v2, p0, v1}, Lvy1;-><init>(Landroidx/activity/a;B)V

    .line 33
    .line 34
    .line 35
    new-instance v3, Lwy1;

    .line 36
    .line 37
    invoke-direct {v3, p0, v0}, Lwy1;-><init>(Landroidx/activity/a;B)V

    .line 38
    .line 39
    .line 40
    new-instance v0, Lwy1;

    .line 41
    .line 42
    invoke-direct {v0, p0, v1}, Lwy1;-><init>(Landroidx/activity/a;B)V

    .line 43
    .line 44
    .line 45
    new-instance v1, Lxy1;

    .line 46
    .line 47
    invoke-direct {v1, p1, v2, v3, v0}, Lxy1;-><init>(Lvy1;Lvy1;Lwy1;Lwy1;)V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    new-instance p1, Lwy1;

    .line 52
    .line 53
    const/4 v0, 0x2

    .line 54
    invoke-direct {p1, p0, v0}, Lwy1;-><init>(Landroidx/activity/a;B)V

    .line 55
    .line 56
    .line 57
    new-instance v0, Lb8;

    .line 58
    .line 59
    invoke-direct {v0, p1, v1}, Lb8;-><init>(Ljava/lang/Object;B)V

    .line 60
    .line 61
    .line 62
    move-object v1, v0

    .line 63
    :goto_0
    iput-object v1, p0, Landroidx/activity/a;->d:Landroid/window/OnBackInvokedCallback;

    .line 64
    .line 65
    :cond_1
    return-void
.end method


# virtual methods
.method public final a(Ljl1;Luy1;)V
    .locals 9

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    move-object v0, p1

    .line 9
    check-cast v0, Landroidx/lifecycle/a;

    .line 10
    .line 11
    iget-object v0, v0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 12
    .line 13
    sget-object v1, Lxk1;->W:Lxk1;

    .line 14
    .line 15
    if-ne v0, v1, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    new-instance v0, Landroidx/activity/OnBackPressedDispatcher$LifecycleOnBackPressedCancellable;

    .line 19
    .line 20
    invoke-direct {v0, p0, p1, p2}, Landroidx/activity/OnBackPressedDispatcher$LifecycleOnBackPressedCancellable;-><init>(Landroidx/activity/a;Lyk1;Luy1;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p2, v0}, Luy1;->addCancellable(Lxw;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0}, Landroidx/activity/a;->f()V

    .line 27
    .line 28
    .line 29
    new-instance v1, Lzy1;

    .line 30
    .line 31
    const/4 v7, 0x0

    .line 32
    const/4 v8, 0x0

    .line 33
    const/4 v2, 0x0

    .line 34
    const-class v4, Landroidx/activity/a;

    .line 35
    .line 36
    const-string v5, "updateEnabledCallbacks"

    .line 37
    .line 38
    const-string v6, "updateEnabledCallbacks()V"

    .line 39
    .line 40
    move-object v3, p0

    .line 41
    invoke-direct/range {v1 .. v8}, Lzy1;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p2, v1}, Luy1;->setEnabledChangedCallback$activity_release(Lsy0;)V

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method public final b(Luy1;)Lyy1;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Landroidx/activity/a;->b:Lpa;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    new-instance v0, Lyy1;

    .line 10
    .line 11
    invoke-direct {v0, p0, p1}, Lyy1;-><init>(Landroidx/activity/a;Luy1;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1, v0}, Luy1;->addCancellable(Lxw;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0}, Landroidx/activity/a;->f()V

    .line 18
    .line 19
    .line 20
    new-instance v1, Lzy1;

    .line 21
    .line 22
    const/4 v7, 0x0

    .line 23
    const/4 v8, 0x1

    .line 24
    const/4 v2, 0x0

    .line 25
    const-class v4, Landroidx/activity/a;

    .line 26
    .line 27
    const-string v5, "updateEnabledCallbacks"

    .line 28
    .line 29
    const-string v6, "updateEnabledCallbacks()V"

    .line 30
    .line 31
    move-object v3, p0

    .line 32
    invoke-direct/range {v1 .. v8}, Lzy1;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p1, v1}, Luy1;->setEnabledChangedCallback$activity_release(Lsy0;)V

    .line 36
    .line 37
    .line 38
    return-object v0
.end method

.method public final c()V
    .locals 4

    .line 1
    iget-object v0, p0, Landroidx/activity/a;->c:Luy1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_2

    .line 5
    .line 6
    iget-object v0, p0, Landroidx/activity/a;->b:Lpa;

    .line 7
    .line 8
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    invoke-interface {v0, v2}, Ljava/util/List;->listIterator(I)Ljava/util/ListIterator;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    :cond_0
    invoke-interface {v0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    invoke-interface {v0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    move-object v3, v2

    .line 27
    check-cast v3, Luy1;

    .line 28
    .line 29
    invoke-virtual {v3}, Luy1;->isEnabled()Z

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-eqz v3, :cond_0

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    move-object v2, v1

    .line 37
    :goto_0
    move-object v0, v2

    .line 38
    check-cast v0, Luy1;

    .line 39
    .line 40
    :cond_2
    iput-object v1, p0, Landroidx/activity/a;->c:Luy1;

    .line 41
    .line 42
    if-eqz v0, :cond_3

    .line 43
    .line 44
    invoke-virtual {v0}, Luy1;->handleOnBackCancelled()V

    .line 45
    .line 46
    .line 47
    :cond_3
    return-void
.end method

.method public final d()V
    .locals 4

    .line 1
    iget-object v0, p0, Landroidx/activity/a;->c:Luy1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_2

    .line 5
    .line 6
    iget-object v0, p0, Landroidx/activity/a;->b:Lpa;

    .line 7
    .line 8
    invoke-virtual {v0}, Lpa;->b()I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    invoke-virtual {v0, v2}, Ljava/util/AbstractList;->listIterator(I)Ljava/util/ListIterator;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    :cond_0
    invoke-interface {v0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    invoke-interface {v0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    move-object v3, v2

    .line 27
    check-cast v3, Luy1;

    .line 28
    .line 29
    invoke-virtual {v3}, Luy1;->isEnabled()Z

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-eqz v3, :cond_0

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    move-object v2, v1

    .line 37
    :goto_0
    move-object v0, v2

    .line 38
    check-cast v0, Luy1;

    .line 39
    .line 40
    :cond_2
    iput-object v1, p0, Landroidx/activity/a;->c:Luy1;

    .line 41
    .line 42
    if-eqz v0, :cond_3

    .line 43
    .line 44
    invoke-virtual {v0}, Luy1;->handleOnBackPressed()V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :cond_3
    iget-object p0, p0, Landroidx/activity/a;->a:Ljava/lang/Runnable;

    .line 49
    .line 50
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public final e(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Landroidx/activity/a;->e:Landroid/window/OnBackInvokedDispatcher;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-object v1, p0, Landroidx/activity/a;->d:Landroid/window/OnBackInvokedCallback;

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    iget-boolean v2, p0, Landroidx/activity/a;->f:Z

    .line 10
    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    if-nez v2, :cond_1

    .line 14
    .line 15
    invoke-static {v0, v1}, Lc1;->k(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    const/4 p1, 0x1

    .line 19
    iput-boolean p1, p0, Landroidx/activity/a;->f:Z

    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    if-eqz v2, :cond_1

    .line 23
    .line 24
    invoke-static {v0, v1}, Lc1;->l(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    const/4 p1, 0x0

    .line 28
    iput-boolean p1, p0, Landroidx/activity/a;->f:Z

    .line 29
    .line 30
    :cond_1
    return-void
.end method

.method public final f()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Landroidx/activity/a;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object v2, p0, Landroidx/activity/a;->b:Lpa;

    .line 5
    .line 6
    if-eqz v2, :cond_0

    .line 7
    .line 8
    invoke-virtual {v2}, Lpa;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result v3

    .line 12
    if-nez v3, :cond_2

    .line 13
    .line 14
    :cond_0
    invoke-virtual {v2}, Ljava/util/AbstractList;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    :cond_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    if-eqz v3, :cond_2

    .line 23
    .line 24
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    check-cast v3, Luy1;

    .line 29
    .line 30
    invoke-virtual {v3}, Luy1;->isEnabled()Z

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    if-eqz v3, :cond_1

    .line 35
    .line 36
    const/4 v1, 0x1

    .line 37
    :cond_2
    iput-boolean v1, p0, Landroidx/activity/a;->g:Z

    .line 38
    .line 39
    if-eq v1, v0, :cond_3

    .line 40
    .line 41
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 42
    .line 43
    const/16 v2, 0x21

    .line 44
    .line 45
    if-lt v0, v2, :cond_3

    .line 46
    .line 47
    invoke-virtual {p0, v1}, Landroidx/activity/a;->e(Z)V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void
.end method
