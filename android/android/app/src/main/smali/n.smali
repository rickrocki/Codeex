.class public final Ln;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Z

.field public final synthetic X:Loa0;

.field public final synthetic Y:Z

.field public final synthetic Z:Lo;


# direct methods
.method public constructor <init>(Lo;ZLoa0;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln;->Z:Lo;

    .line 5
    .line 6
    iput-boolean p2, p0, Ln;->W:Z

    .line 7
    .line 8
    iput-object p3, p0, Ln;->X:Loa0;

    .line 9
    .line 10
    iput-boolean p4, p0, Ln;->Y:Z

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Ln;->W:Z

    .line 2
    .line 3
    iget-object v1, p0, Ln;->X:Loa0;

    .line 4
    .line 5
    iget-object v2, p0, Ln;->Z:Lo;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-interface {v1, v2}, Loa0;->onFailure(Lp90;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget-boolean p0, p0, Ln;->Y:Z

    .line 14
    .line 15
    if-eqz p0, :cond_1

    .line 16
    .line 17
    invoke-interface {v1, v2}, Loa0;->onCancellation(Lp90;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_1
    invoke-interface {v1, v2}, Loa0;->onNewResult(Lp90;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method
