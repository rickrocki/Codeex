.class public final Lyy1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lxw;


# instance fields
.field public final W:Luy1;

.field public final synthetic X:Landroidx/activity/a;


# direct methods
.method public constructor <init>(Landroidx/activity/a;Luy1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lyy1;->X:Landroidx/activity/a;

    .line 8
    .line 9
    iput-object p2, p0, Lyy1;->W:Luy1;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final cancel()V
    .locals 4

    .line 1
    iget-object v0, p0, Lyy1;->X:Landroidx/activity/a;

    .line 2
    .line 3
    iget-object v1, v0, Landroidx/activity/a;->b:Lpa;

    .line 4
    .line 5
    iget-object v2, p0, Lyy1;->W:Luy1;

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Lpa;->remove(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    iget-object v1, v0, Landroidx/activity/a;->c:Luy1;

    .line 11
    .line 12
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const/4 v3, 0x0

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    invoke-virtual {v2}, Luy1;->handleOnBackCancelled()V

    .line 20
    .line 21
    .line 22
    iput-object v3, v0, Landroidx/activity/a;->c:Luy1;

    .line 23
    .line 24
    :cond_0
    invoke-virtual {v2, p0}, Luy1;->removeCancellable(Lxw;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v2}, Luy1;->getEnabledChangedCallback$activity_release()Lsy0;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-eqz p0, :cond_1

    .line 32
    .line 33
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    :cond_1
    invoke-virtual {v2, v3}, Luy1;->setEnabledChangedCallback$activity_release(Lsy0;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method
