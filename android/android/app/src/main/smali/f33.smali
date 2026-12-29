.class public final Lf33;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final synthetic W:Lj33;


# direct methods
.method public constructor <init>(Lj33;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lf33;->W:Lj33;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final v(Ltd2;JLm5;)V
    .locals 1

    .line 1
    iget-object p2, p0, Lf33;->W:Lj33;

    .line 2
    .line 3
    iget-object p2, p2, Lj33;->q:Lwb;

    .line 4
    .line 5
    iget p2, p2, Lwb;->a:I

    .line 6
    .line 7
    if-eqz p2, :cond_2

    .line 8
    .line 9
    sget-object p2, Lnu2;->b:Lds1;

    .line 10
    .line 11
    invoke-interface {p1, p2}, Les1;->e(Lds1;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    check-cast p1, Ljava/lang/Integer;

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-object p2, p0, Lf33;->W:Lj33;

    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    iget-object p3, p2, Lj33;->c:Ljava/lang/Object;

    .line 26
    .line 27
    monitor-enter p3

    .line 28
    :try_start_0
    iget-object p2, p2, Lj33;->f:Lpa;

    .line 29
    .line 30
    :goto_0
    invoke-virtual {p2}, Lpa;->isEmpty()Z

    .line 31
    .line 32
    .line 33
    move-result p4

    .line 34
    if-nez p4, :cond_1

    .line 35
    .line 36
    invoke-virtual {p2}, Lpa;->first()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p4

    .line 40
    check-cast p4, Lg33;

    .line 41
    .line 42
    iget p4, p4, Lg33;->a:I

    .line 43
    .line 44
    if-gt p4, p1, :cond_1

    .line 45
    .line 46
    invoke-virtual {p2}, Lpa;->first()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p4

    .line 50
    check-cast p4, Lg33;

    .line 51
    .line 52
    iget-object p4, p4, Lg33;->b:Lp30;

    .line 53
    .line 54
    sget-object v0, Ln13;->a:Ln13;

    .line 55
    .line 56
    invoke-virtual {p4, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    invoke-virtual {p2}, Lpa;->isEmpty()Z

    .line 60
    .line 61
    .line 62
    move-result p4

    .line 63
    if-nez p4, :cond_0

    .line 64
    .line 65
    const/4 p4, 0x0

    .line 66
    invoke-virtual {p2, p4}, Lc0;->remove(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    iget-object p4, p0, Lf33;->W:Lj33;

    .line 70
    .line 71
    iget-object p4, p4, Lj33;->q:Lwb;

    .line 72
    .line 73
    invoke-virtual {p4}, Lwb;->a()I

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_0
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 78
    .line 79
    const-string p1, "List is empty."

    .line 80
    .line 81
    invoke-direct {p0, p1}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    throw p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    :cond_1
    monitor-exit p3

    .line 86
    return-void

    .line 87
    :catchall_0
    move-exception p0

    .line 88
    monitor-exit p3

    .line 89
    throw p0

    .line 90
    :cond_2
    return-void
.end method

.method public final z(Ltd2;JLqd2;)V
    .locals 3

    .line 1
    iget-object p2, p0, Lf33;->W:Lj33;

    .line 2
    .line 3
    iget-object p2, p2, Lj33;->q:Lwb;

    .line 4
    .line 5
    iget p2, p2, Lwb;->a:I

    .line 6
    .line 7
    if-eqz p2, :cond_2

    .line 8
    .line 9
    const-string p2, "Failed in framework level"

    .line 10
    .line 11
    const-string p3, " with CaptureFailure.reason = "

    .line 12
    .line 13
    sget-object v0, Lnu2;->b:Lds1;

    .line 14
    .line 15
    invoke-interface {p1, v0}, Les1;->e(Lds1;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Ljava/lang/Integer;

    .line 20
    .line 21
    if-eqz p1, :cond_2

    .line 22
    .line 23
    iget-object v0, p0, Lf33;->W:Lj33;

    .line 24
    .line 25
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    iget-object v1, v0, Lj33;->c:Ljava/lang/Object;

    .line 30
    .line 31
    monitor-enter v1

    .line 32
    :try_start_0
    iget-object v0, v0, Lj33;->f:Lpa;

    .line 33
    .line 34
    invoke-interface {p4}, Lqd2;->M()I

    .line 35
    .line 36
    .line 37
    move-result p4

    .line 38
    new-instance v2, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    invoke-direct {v2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v2, p4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p3

    .line 50
    invoke-virtual {p2, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    new-instance p3, Ljava/lang/Throwable;

    .line 55
    .line 56
    invoke-direct {p3, p2}, Ljava/lang/Throwable;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    :goto_0
    invoke-virtual {v0}, Lpa;->isEmpty()Z

    .line 60
    .line 61
    .line 62
    move-result p2

    .line 63
    if-nez p2, :cond_1

    .line 64
    .line 65
    invoke-virtual {v0}, Lpa;->first()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    check-cast p2, Lg33;

    .line 70
    .line 71
    iget p2, p2, Lg33;->a:I

    .line 72
    .line 73
    if-gt p2, p1, :cond_1

    .line 74
    .line 75
    invoke-virtual {v0}, Lpa;->first()Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p2

    .line 79
    check-cast p2, Lg33;

    .line 80
    .line 81
    iget-object p2, p2, Lg33;->b:Lp30;

    .line 82
    .line 83
    invoke-virtual {p2, p3}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0}, Lpa;->isEmpty()Z

    .line 87
    .line 88
    .line 89
    move-result p2

    .line 90
    if-nez p2, :cond_0

    .line 91
    .line 92
    const/4 p2, 0x0

    .line 93
    invoke-virtual {v0, p2}, Lc0;->remove(I)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    iget-object p2, p0, Lf33;->W:Lj33;

    .line 97
    .line 98
    iget-object p2, p2, Lj33;->q:Lwb;

    .line 99
    .line 100
    invoke-virtual {p2}, Lwb;->a()I

    .line 101
    .line 102
    .line 103
    goto :goto_0

    .line 104
    :cond_0
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 105
    .line 106
    const-string p1, "List is empty."

    .line 107
    .line 108
    invoke-direct {p0, p1}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    throw p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 112
    :cond_1
    monitor-exit v1

    .line 113
    return-void

    .line 114
    :catchall_0
    move-exception p0

    .line 115
    monitor-exit v1

    .line 116
    throw p0

    .line 117
    :cond_2
    return-void
.end method
