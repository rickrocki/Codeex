.class public final Le83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgt;


# instance fields
.field public final W:Lgt;

.field public final X:Lt3;

.field public final Y:Lh83;

.field public final Z:Lf83;


# direct methods
.method public constructor <init>(Lgt;Lf83;Lnu0;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Le83;->W:Lgt;

    .line 5
    .line 6
    iput-object p2, p0, Le83;->Z:Lf83;

    .line 7
    .line 8
    new-instance p2, Lt3;

    .line 9
    .line 10
    invoke-interface {p1}, Lgt;->i()Lpr;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-direct {p2, v0, p3}, Lt3;-><init>(Lpr;Lnu0;)V

    .line 15
    .line 16
    .line 17
    iput-object p2, p0, Le83;->X:Lt3;

    .line 18
    .line 19
    new-instance p2, Lh83;

    .line 20
    .line 21
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-direct {p2, p1}, Lh83;-><init>(Ldt;)V

    .line 26
    .line 27
    .line 28
    iput-object p2, p0, Le83;->Y:Lh83;

    .line 29
    .line 30
    return-void
.end method


# virtual methods
.method public final c()Lom1;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "Operation not supported by VirtualCamera."

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final d(Lk23;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Le83;->Z:Lf83;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lf83;->d(Lk23;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final g(Lk23;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Le83;->Z:Lf83;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lf83;->g(Lk23;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final h()Lix1;
    .locals 0

    .line 1
    iget-object p0, p0, Le83;->W:Lgt;

    .line 2
    .line 3
    invoke-interface {p0}, Lgt;->h()Lix1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final i()Lpr;
    .locals 0

    .line 1
    iget-object p0, p0, Le83;->X:Lt3;

    .line 2
    .line 3
    return-object p0
.end method

.method public final k(Lk23;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Le83;->Z:Lf83;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lf83;->k(Lk23;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final n(Ljava/util/ArrayList;)V
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "Operation not supported by VirtualCamera."

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final o(Ljava/util/ArrayList;)V
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "Operation not supported by VirtualCamera."

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final q()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final s()Ldt;
    .locals 0

    .line 1
    iget-object p0, p0, Le83;->Y:Lh83;

    .line 2
    .line 3
    return-object p0
.end method

.method public final t(Lk23;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Le83;->Z:Lf83;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lf83;->t(Lk23;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method
