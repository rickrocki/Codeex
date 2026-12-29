.class public final Lhx2;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Li62;

.field public final d:I

.field public final e:Lce2;

.field public final synthetic f:Lx3;


# direct methods
.method public constructor <init>(Lx3;Ly50;Li62;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lhx2;->f:Lx3;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 4
    .line 5
    .line 6
    iput-object p3, p0, Lhx2;->c:Li62;

    .line 7
    .line 8
    iput p4, p0, Lhx2;->d:I

    .line 9
    .line 10
    check-cast p3, Lth;

    .line 11
    .line 12
    iget-object p1, p3, Lth;->a:Lld1;

    .line 13
    .line 14
    invoke-virtual {p1}, Lld1;->getResizeOptions()Lce2;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    iput-object p1, p0, Lhx2;->e:Lce2;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final d(Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    iget v0, p0, Lhx2;->d:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iget-object v1, p0, Lhx2;->c:Li62;

    .line 6
    .line 7
    iget-object v2, p0, Lhx2;->f:Lx3;

    .line 8
    .line 9
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 10
    .line 11
    invoke-virtual {v2, v0, p0, v1}, Lx3;->c(ILy50;Li62;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    check-cast p0, Ldh;

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 3

    .line 1
    check-cast p2, Ldl0;

    .line 2
    .line 3
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    if-eqz p2, :cond_1

    .line 7
    .line 8
    and-int/lit8 v2, p1, 0x1

    .line 9
    .line 10
    if-ne v2, v1, :cond_0

    .line 11
    .line 12
    iget-object v2, p0, Lhx2;->e:Lce2;

    .line 13
    .line 14
    invoke-static {p2, v2}, Lqy3;->c(Ldl0;Lce2;)Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-eqz v2, :cond_1

    .line 19
    .line 20
    :cond_0
    check-cast v0, Ldh;

    .line 21
    .line 22
    invoke-virtual {v0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_1
    and-int/2addr p1, v1

    .line 27
    if-ne p1, v1, :cond_2

    .line 28
    .line 29
    invoke-static {p2}, Ldl0;->e(Ldl0;)V

    .line 30
    .line 31
    .line 32
    iget p1, p0, Lhx2;->d:I

    .line 33
    .line 34
    add-int/2addr p1, v1

    .line 35
    iget-object p2, p0, Lhx2;->c:Li62;

    .line 36
    .line 37
    iget-object p0, p0, Lhx2;->f:Lx3;

    .line 38
    .line 39
    invoke-virtual {p0, p1, v0, p2}, Lx3;->c(ILy50;Li62;)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-nez p0, :cond_2

    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    check-cast v0, Ldh;

    .line 47
    .line 48
    invoke-virtual {v0, v1, p0}, Ldh;->e(ILjava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    :cond_2
    return-void
.end method
