.class public final Landroidx/fragment/app/q;
.super Lhw0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldz1;
.implements Lnz1;
.implements Lhz1;
.implements Liz1;
.implements Lg73;
.implements Laz1;
.implements Ls3;
.implements Lwh2;
.implements Ltw0;
.implements Lyq1;


# instance fields
.field public final synthetic a0:Landroidx/fragment/app/r;


# direct methods
.method public constructor <init>(Landroidx/fragment/app/r;)V
    .locals 0

    .line 1
    iput-object p1, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lhw0;-><init>(Landroidx/fragment/app/r;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Landroidx/fragment/app/Fragment;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroidx/fragment/app/r;->onAttachFragment(Landroidx/fragment/app/Fragment;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final addMenuProvider(Lrr1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->addMenuProvider(Lrr1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final addOnConfigurationChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->addOnConfigurationChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final addOnMultiWindowModeChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->addOnMultiWindowModeChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final addOnPictureInPictureModeChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->addOnPictureInPictureModeChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final addOnTrimMemoryListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->addOnTrimMemoryListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final b(I)Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/app/Activity;->findViewById(I)Landroid/view/View;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final c()Z
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/view/Window;->peekDecorView()Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object p0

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

.method public final getActivityResultRegistry()Landroidx/activity/result/ActivityResultRegistry;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0}, Lh40;->getActivityResultRegistry()Landroidx/activity/result/ActivityResultRegistry;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getLifecycle()Lyk1;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    iget-object p0, p0, Landroidx/fragment/app/r;->mFragmentLifecycleRegistry:Landroidx/lifecycle/a;

    .line 4
    .line 5
    return-object p0
.end method

.method public final getOnBackPressedDispatcher()Landroidx/activity/a;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0}, Lh40;->getOnBackPressedDispatcher()Landroidx/activity/a;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getSavedStateRegistry()Luh2;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0}, Lh40;->getSavedStateRegistry()Luh2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getViewModelStore()Lf73;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0}, Lh40;->getViewModelStore()Lf73;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final removeMenuProvider(Lrr1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->removeMenuProvider(Lrr1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final removeOnConfigurationChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->removeOnConfigurationChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final removeOnMultiWindowModeChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->removeOnMultiWindowModeChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final removeOnPictureInPictureModeChangedListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->removeOnPictureInPictureModeChangedListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final removeOnTrimMemoryListener(Lz50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/q;->a0:Landroidx/fragment/app/r;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lh40;->removeOnTrimMemoryListener(Lz50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
