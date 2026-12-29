.class Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lil1;


# instance fields
.field public final W:Landroidx/camera/lifecycle/a;

.field public final X:Ljl1;


# direct methods
.method public constructor <init>(Ljl1;Landroidx/camera/lifecycle/a;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;->X:Ljl1;

    .line 5
    .line 6
    iput-object p2, p0, Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;->W:Landroidx/camera/lifecycle/a;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onDestroy(Ljl1;)V
    .locals 0
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_DESTROY:Lwk1;
    .end annotation

    .line 1
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;->W:Landroidx/camera/lifecycle/a;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroidx/camera/lifecycle/a;->l(Ljl1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onStart(Ljl1;)V
    .locals 0
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_START:Lwk1;
    .end annotation

    .line 1
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;->W:Landroidx/camera/lifecycle/a;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroidx/camera/lifecycle/a;->g(Ljl1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onStop(Ljl1;)V
    .locals 0
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_STOP:Lwk1;
    .end annotation

    .line 1
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCameraRepository$LifecycleCameraRepositoryObserver;->W:Landroidx/camera/lifecycle/a;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroidx/camera/lifecycle/a;->h(Ljl1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
