.class public final Los0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Loa0;


# instance fields
.field public final synthetic a:Lps0;


# direct methods
.method public constructor <init>(Lps0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Los0;->a:Lps0;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final onCancellation(Lp90;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final onFailure(Lp90;)V
    .locals 0

    .line 1
    iget-object p0, p0, Los0;->a:Lps0;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lps0;->n(Lp90;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onNewResult(Lp90;)V
    .locals 3

    .line 1
    invoke-interface {p1}, Lp90;->a()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Los0;->a:Lps0;

    .line 8
    .line 9
    check-cast p1, Lo;

    .line 10
    .line 11
    invoke-virtual {p1}, Lo;->f()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    monitor-enter v0

    .line 16
    :try_start_0
    iget-object v1, v0, Lps0;->i:Lp90;

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    if-ne p1, v1, :cond_1

    .line 20
    .line 21
    iget-object v1, v0, Lps0;->j:Lo;

    .line 22
    .line 23
    if-eq p1, v1, :cond_1

    .line 24
    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    if-nez p0, :cond_0

    .line 28
    .line 29
    move-object v1, v2

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    iput-object p1, v0, Lps0;->j:Lo;

    .line 32
    .line 33
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 34
    invoke-static {v1}, Lps0;->m(Lp90;)V

    .line 35
    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_1
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 39
    :goto_1
    monitor-enter v0

    .line 40
    :try_start_2
    iget-object p0, v0, Lps0;->j:Lo;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 41
    .line 42
    monitor-exit v0

    .line 43
    if-ne p1, p0, :cond_3

    .line 44
    .line 45
    invoke-virtual {p1}, Lo;->f()Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    iget-object p1, p1, Lo;->a:Ljava/util/HashMap;

    .line 50
    .line 51
    invoke-virtual {v0, v2, p0, p1}, Lo;->j(Ljava/lang/Object;ZLjava/util/HashMap;)Z

    .line 52
    .line 53
    .line 54
    return-void

    .line 55
    :goto_2
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 56
    throw p0

    .line 57
    :catchall_0
    move-exception p0

    .line 58
    goto :goto_2

    .line 59
    :goto_3
    :try_start_4
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 60
    throw p0

    .line 61
    :catchall_1
    move-exception p0

    .line 62
    goto :goto_3

    .line 63
    :cond_2
    move-object v0, p1

    .line 64
    check-cast v0, Lo;

    .line 65
    .line 66
    invoke-virtual {v0}, Lo;->f()Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    iget-object p0, p0, Los0;->a:Lps0;

    .line 73
    .line 74
    invoke-virtual {p0, p1}, Lps0;->n(Lp90;)V

    .line 75
    .line 76
    .line 77
    :cond_3
    return-void
.end method

.method public final onProgressUpdate(Lp90;)V
    .locals 1

    .line 1
    iget-object p0, p0, Los0;->a:Lps0;

    .line 2
    .line 3
    invoke-virtual {p0}, Lo;->d()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    check-cast p1, Lo;

    .line 8
    .line 9
    invoke-virtual {p1}, Lo;->d()F

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    invoke-static {v0, p1}, Ljava/lang/Math;->max(FF)F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    invoke-virtual {p0, p1}, Lo;->i(F)V

    .line 18
    .line 19
    .line 20
    return-void
.end method
