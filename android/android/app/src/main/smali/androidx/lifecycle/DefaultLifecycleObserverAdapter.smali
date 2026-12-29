.class public final Landroidx/lifecycle/DefaultLifecycleObserverAdapter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final W:Lbc0;

.field public final X:Lgl1;


# direct methods
.method public constructor <init>(Lbc0;Lgl1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;->W:Lbc0;

    .line 5
    .line 6
    iput-object p2, p0, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;->X:Lgl1;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 2

    .line 1
    sget-object v0, Lcc0;->a:[I

    .line 2
    .line 3
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    aget v0, v0, v1

    .line 8
    .line 9
    const/4 v1, 0x3

    .line 10
    if-eq v0, v1, :cond_0

    .line 11
    .line 12
    const/4 v1, 0x7

    .line 13
    if-ne v0, v1, :cond_1

    .line 14
    .line 15
    const-string p0, "ON_ANY must not been send by anybody"

    .line 16
    .line 17
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-object v0, p0, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;->W:Lbc0;

    .line 22
    .line 23
    invoke-interface {v0, p1}, Lbc0;->onResume(Ljl1;)V

    .line 24
    .line 25
    .line 26
    :cond_1
    iget-object p0, p0, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;->X:Lgl1;

    .line 27
    .line 28
    if-eqz p0, :cond_2

    .line 29
    .line 30
    invoke-interface {p0, p1, p2}, Lgl1;->d(Ljl1;Lwk1;)V

    .line 31
    .line 32
    .line 33
    :cond_2
    return-void
.end method
