.class public final Lz2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lw2;
.implements Ljava/io/Closeable;


# instance fields
.field public final W:Lfq;

.field public final X:Lv2;

.field public Y:Z

.field public final Z:Ljava/util/List;

.field public a0:Lyd;

.field public final b0:Ly2;


# direct methods
.method public constructor <init>(Lfq;Lv2;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lz2;->W:Lfq;

    .line 5
    .line 6
    iput-object p2, p0, Lz2;->X:Lv2;

    .line 7
    .line 8
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 9
    .line 10
    .line 11
    move-result-object p2

    .line 12
    iput-object p2, p0, Lz2;->Z:Ljava/util/List;

    .line 13
    .line 14
    new-instance p2, Ly2;

    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    invoke-direct {p2, p0, v0}, Ly2;-><init>(Ljava/lang/Object;B)V

    .line 18
    .line 19
    .line 20
    iput-object p2, p0, Lz2;->b0:Ly2;

    .line 21
    .line 22
    invoke-interface {p1}, Lfq;->a()Lzs;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-interface {v1}, Lzs;->h()Landroidx/lifecycle/b;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {v1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    check-cast v1, Lxd;

    .line 35
    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    iget v1, v1, Lxd;->a:I

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move v1, v0

    .line 42
    :goto_0
    const/4 v2, 0x3

    .line 43
    if-ne v1, v2, :cond_1

    .line 44
    .line 45
    const/4 v0, 0x1

    .line 46
    :cond_1
    iput-boolean v0, p0, Lz2;->Y:Z

    .line 47
    .line 48
    invoke-interface {p1}, Lfq;->a()Lzs;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-interface {p0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-virtual {p0, p2}, Landroidx/lifecycle/b;->f(Lnx1;)V

    .line 57
    .line 58
    .line 59
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lz2;->W:Lfq;

    .line 2
    .line 3
    invoke-interface {v0}, Lfq;->a()Lzs;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iget-object p0, p0, Lz2;->b0:Ly2;

    .line 12
    .line 13
    invoke-virtual {v0, p0}, Landroidx/lifecycle/b;->i(Lnx1;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final isRunning()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lz2;->Y:Z

    .line 2
    .line 3
    return p0
.end method
