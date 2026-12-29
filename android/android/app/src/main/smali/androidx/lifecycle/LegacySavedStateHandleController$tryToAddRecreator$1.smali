.class public final Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl1;


# instance fields
.field public final synthetic W:Lyk1;

.field public final synthetic X:Luh2;


# direct methods
.method public constructor <init>(Lyk1;Luh2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;->W:Lyk1;

    .line 5
    .line 6
    iput-object p2, p0, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;->X:Luh2;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final d(Ljl1;Lwk1;)V
    .locals 0

    .line 1
    sget-object p1, Lwk1;->ON_START:Lwk1;

    .line 2
    .line 3
    if-ne p2, p1, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;->W:Lyk1;

    .line 6
    .line 7
    invoke-virtual {p1, p0}, Lyk1;->b(Lil1;)V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Landroidx/lifecycle/LegacySavedStateHandleController$tryToAddRecreator$1;->X:Luh2;

    .line 11
    .line 12
    invoke-virtual {p0}, Luh2;->d()V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method
