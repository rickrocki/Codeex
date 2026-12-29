.class public final Landroidx/activity/ComponentActivity$4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final synthetic W:Lh40;


# direct methods
.method public constructor <init>(Lh40;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/activity/ComponentActivity$4;->W:Lh40;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 0

    .line 1
    iget-object p1, p0, Landroidx/activity/ComponentActivity$4;->W:Lh40;

    .line 2
    .line 3
    invoke-static {p1}, Lh40;->access$ensureViewModelStore(Lh40;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lh40;->getLifecycle()Lyk1;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1, p0}, Lyk1;->b(Lil1;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method
