.class public final Landroidx/lifecycle/SavedStateHandleAttacher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final W:Lqh2;


# direct methods
.method public constructor <init>(Lqh2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/lifecycle/SavedStateHandleAttacher;->W:Lqh2;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 1

    .line 1
    sget-object v0, Lwk1;->ON_CREATE:Lwk1;

    .line 2
    .line 3
    if-ne p2, v0, :cond_0

    .line 4
    .line 5
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p1, p0}, Lyk1;->b(Lil1;)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Landroidx/lifecycle/SavedStateHandleAttacher;->W:Lqh2;

    .line 13
    .line 14
    invoke-virtual {p0}, Lqh2;->b()V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    const-string p0, "Next event must be ON_CREATE, it was "

    .line 19
    .line 20
    invoke-static {p2, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method
