.class Landroidx/lifecycle/LiveData$LifecycleBoundObserver;
.super Lsm1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lsm1;",
        "Lgl1;"
    }
.end annotation


# instance fields
.field public final a0:Ljl1;

.field public final synthetic b0:Landroidx/lifecycle/b;


# direct methods
.method public constructor <init>(Landroidx/lifecycle/b;Ljl1;Lnx1;)V
    .locals 0

    .line 1
    iput-object p1, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->b0:Landroidx/lifecycle/b;

    .line 2
    .line 3
    invoke-direct {p0, p1, p3}, Lsm1;-><init>(Landroidx/lifecycle/b;Lnx1;)V

    .line 4
    .line 5
    .line 6
    iput-object p2, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->a0:Ljl1;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 1

    .line 1
    iget-object v0, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->a0:Ljl1;

    .line 2
    .line 3
    invoke-interface {v0}, Ljl1;->getLifecycle()Lyk1;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0, p0}, Lyk1;->b(Lil1;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final c(Ljl1;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->a0:Ljl1;

    .line 2
    .line 3
    if-ne p0, p1, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public final d(Ljl1;Lwk1;)V
    .locals 2

    .line 1
    iget-object p1, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->a0:Ljl1;

    .line 2
    .line 3
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    check-cast p2, Landroidx/lifecycle/a;

    .line 8
    .line 9
    iget-object p2, p2, Landroidx/lifecycle/a;->b:Lxk1;

    .line 10
    .line 11
    sget-object v0, Lxk1;->W:Lxk1;

    .line 12
    .line 13
    if-ne p2, v0, :cond_0

    .line 14
    .line 15
    iget-object p1, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->b0:Landroidx/lifecycle/b;

    .line 16
    .line 17
    iget-object p0, p0, Lsm1;->W:Lnx1;

    .line 18
    .line 19
    invoke-virtual {p1, p0}, Landroidx/lifecycle/b;->i(Lnx1;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    const/4 v0, 0x0

    .line 24
    :goto_0
    if-eq v0, p2, :cond_1

    .line 25
    .line 26
    invoke-virtual {p0}, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->e()Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    invoke-virtual {p0, v0}, Lsm1;->a(Z)V

    .line 31
    .line 32
    .line 33
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    check-cast v0, Landroidx/lifecycle/a;

    .line 38
    .line 39
    iget-object v0, v0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 40
    .line 41
    move-object v1, v0

    .line 42
    move-object v0, p2

    .line 43
    move-object p2, v1

    .line 44
    goto :goto_0

    .line 45
    :cond_1
    return-void
.end method

.method public final e()Z
    .locals 1

    .line 1
    iget-object p0, p0, Landroidx/lifecycle/LiveData$LifecycleBoundObserver;->a0:Ljl1;

    .line 2
    .line 3
    invoke-interface {p0}, Ljl1;->getLifecycle()Lyk1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Landroidx/lifecycle/a;

    .line 8
    .line 9
    iget-object p0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 10
    .line 11
    sget-object v0, Lxk1;->Z:Lxk1;

    .line 12
    .line 13
    invoke-virtual {p0, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-ltz p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method
