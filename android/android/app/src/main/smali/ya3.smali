.class public Lya3;
.super Lxa3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public s:Lhf1;

.field public t:Lhf1;

.field public u:Lhf1;


# direct methods
.method public constructor <init>(Lhb3;Landroid/view/WindowInsets;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lxa3;-><init>(Lhb3;Landroid/view/WindowInsets;)V

    .line 2
    .line 3
    .line 4
    const/4 p1, 0x0

    .line 5
    iput-object p1, p0, Lya3;->s:Lhf1;

    .line 6
    .line 7
    iput-object p1, p0, Lya3;->t:Lhf1;

    .line 8
    .line 9
    iput-object p1, p0, Lya3;->u:Lhf1;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public i()Lhf1;
    .locals 1

    .line 1
    iget-object v0, p0, Lya3;->t:Lhf1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lva3;->c:Landroid/view/WindowInsets;

    .line 6
    .line 7
    invoke-static {v0}, Lna3;->h(Landroid/view/WindowInsets;)Landroid/graphics/Insets;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Lhf1;->c(Landroid/graphics/Insets;)Lhf1;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iput-object v0, p0, Lya3;->t:Lhf1;

    .line 16
    .line 17
    :cond_0
    return-object v0
.end method

.method public k()Lhf1;
    .locals 1

    .line 1
    iget-object v0, p0, Lya3;->s:Lhf1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lva3;->c:Landroid/view/WindowInsets;

    .line 6
    .line 7
    invoke-static {v0}, Lna3;->i(Landroid/view/WindowInsets;)Landroid/graphics/Insets;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Lhf1;->c(Landroid/graphics/Insets;)Lhf1;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iput-object v0, p0, Lya3;->s:Lhf1;

    .line 16
    .line 17
    :cond_0
    return-object v0
.end method

.method public m()Lhf1;
    .locals 1

    .line 1
    iget-object v0, p0, Lya3;->u:Lhf1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lva3;->c:Landroid/view/WindowInsets;

    .line 6
    .line 7
    invoke-static {v0}, Lna3;->a(Landroid/view/WindowInsets;)Landroid/graphics/Insets;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Lhf1;->c(Landroid/graphics/Insets;)Lhf1;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iput-object v0, p0, Lya3;->u:Lhf1;

    .line 16
    .line 17
    :cond_0
    return-object v0
.end method

.method public p(IIII)Lhb3;
    .locals 0

    .line 1
    iget-object p0, p0, Lva3;->c:Landroid/view/WindowInsets;

    .line 2
    .line 3
    invoke-static {p0, p1, p2, p3, p4}, Lna3;->d(Landroid/view/WindowInsets;IIII)Landroid/view/WindowInsets;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 p1, 0x0

    .line 8
    invoke-static {p1, p0}, Lhb3;->c(Landroid/view/View;Landroid/view/WindowInsets;)Lhb3;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public w(Lhf1;)V
    .locals 0

    .line 1
    return-void
.end method
