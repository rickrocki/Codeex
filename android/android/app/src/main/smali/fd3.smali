.class public final Lfd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lbd3;

.field public final X:Las;

.field public final Y:Lzf1;

.field public final Z:F

.field public final a0:F

.field public final b0:Lxt2;

.field public final c0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final d0:Lxt2;

.field public e0:Z

.field public final f0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final g0:Lbb2;

.field public h0:Lv23;

.field public i0:Lp30;


# direct methods
.method public constructor <init>(Lbd3;Las;Lzf1;Lpq;Ly33;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lfd3;->W:Lbd3;

    .line 8
    .line 9
    iput-object p2, p0, Lfd3;->X:Las;

    .line 10
    .line 11
    iput-object p3, p0, Lfd3;->Y:Lzf1;

    .line 12
    .line 13
    invoke-interface {p1}, Lbd3;->k()F

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    iput p2, p0, Lfd3;->Z:F

    .line 18
    .line 19
    invoke-interface {p1}, Lbd3;->c()F

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput p1, p0, Lfd3;->a0:F

    .line 24
    .line 25
    new-instance p1, Lcd3;

    .line 26
    .line 27
    const/4 p2, 0x0

    .line 28
    invoke-direct {p1, p0, p2}, Lcd3;-><init>(Lfd3;B)V

    .line 29
    .line 30
    .line 31
    new-instance p2, Lxt2;

    .line 32
    .line 33
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 34
    .line 35
    .line 36
    iput-object p2, p0, Lfd3;->b0:Lxt2;

    .line 37
    .line 38
    new-instance p1, Ljava/util/concurrent/atomic/AtomicReference;

    .line 39
    .line 40
    invoke-virtual {p2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p2

    .line 44
    check-cast p2, Lgd3;

    .line 45
    .line 46
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Lfd3;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 50
    .line 51
    new-instance p1, Lcd3;

    .line 52
    .line 53
    const/4 p2, 0x1

    .line 54
    invoke-direct {p1, p0, p2}, Lcd3;-><init>(Lfd3;B)V

    .line 55
    .line 56
    .line 57
    new-instance p2, Lxt2;

    .line 58
    .line 59
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 60
    .line 61
    .line 62
    iput-object p2, p0, Lfd3;->d0:Lxt2;

    .line 63
    .line 64
    new-instance p1, Ljava/util/concurrent/atomic/AtomicReference;

    .line 65
    .line 66
    const/4 p2, 0x0

    .line 67
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    iput-object p1, p0, Lfd3;->f0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 71
    .line 72
    if-eqz p4, :cond_0

    .line 73
    .line 74
    if-eqz p5, :cond_0

    .line 75
    .line 76
    new-instance p1, Lrq;

    .line 77
    .line 78
    const/4 p2, 0x4

    .line 79
    invoke-direct {p1, p0, p2}, Lrq;-><init>(Ljava/lang/Object;B)V

    .line 80
    .line 81
    .line 82
    iget-object p2, p5, Ly33;->d:Lx33;

    .line 83
    .line 84
    invoke-virtual {p4, p1, p2}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 85
    .line 86
    .line 87
    :cond_0
    new-instance p1, Lbb2;

    .line 88
    .line 89
    const/16 p2, 0x11

    .line 90
    .line 91
    invoke-direct {p1, p2}, Lbb2;-><init>(B)V

    .line 92
    .line 93
    .line 94
    iput-object p1, p0, Lfd3;->g0:Lbb2;

    .line 95
    .line 96
    return-void
.end method


# virtual methods
.method public final a(Lgd3;ZZ)Lom1;
    .locals 3

    .line 1
    const-string v0, "Job.asListenableFuture"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    new-instance v1, Lp30;

    .line 7
    .line 8
    invoke-direct {v1}, Lp30;-><init>()V

    .line 9
    .line 10
    .line 11
    iget-object v2, p0, Lfd3;->i0:Lp30;

    .line 12
    .line 13
    if-eqz v2, :cond_1

    .line 14
    .line 15
    if-eqz p2, :cond_0

    .line 16
    .line 17
    const-string p2, "Cancelled due to another zoom value being set."

    .line 18
    .line 19
    invoke-static {v2, p2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-static {v1, v2}, Lpy3;->e(Lad0;Lp30;)V

    .line 24
    .line 25
    .line 26
    :cond_1
    :goto_0
    iput-object v1, p0, Lfd3;->i0:Lp30;

    .line 27
    .line 28
    new-instance p2, Ldd3;

    .line 29
    .line 30
    invoke-direct {p2, p1}, Ldd3;-><init>(Lgd3;)V

    .line 31
    .line 32
    .line 33
    iget-object v2, p0, Lfd3;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 34
    .line 35
    invoke-virtual {v2, p2}, Ljava/util/concurrent/atomic/AtomicReference;->updateAndGet(Ljava/util/function/UnaryOperator;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    new-instance p2, Lpm2;

    .line 39
    .line 40
    const/16 v2, 0x18

    .line 41
    .line 42
    invoke-direct {p2, p0, v2}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 43
    .line 44
    .line 45
    invoke-static {p2}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 46
    .line 47
    .line 48
    iget-object p2, p0, Lfd3;->h0:Lv23;

    .line 49
    .line 50
    if-eqz p2, :cond_3

    .line 51
    .line 52
    invoke-virtual {p1}, Lgd3;->e()F

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    iget-object p0, p0, Lfd3;->W:Lbd3;

    .line 57
    .line 58
    if-eqz p3, :cond_2

    .line 59
    .line 60
    invoke-interface {p0, p1, p2}, Lbd3;->w(FLv23;)Lad0;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    goto :goto_1

    .line 65
    :cond_2
    invoke-interface {p0, p2}, Lbd3;->t(Lv23;)Lad0;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    :goto_1
    new-instance p1, Ldp;

    .line 70
    .line 71
    const/4 p2, 0x5

    .line 72
    invoke-direct {p1, v1, p2}, Ldp;-><init>(Lp30;B)V

    .line 73
    .line 74
    .line 75
    check-cast p0, Loh1;

    .line 76
    .line 77
    invoke-virtual {p0, p1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 78
    .line 79
    .line 80
    goto :goto_2

    .line 81
    :cond_3
    const-string p0, "Camera is not active."

    .line 82
    .line 83
    invoke-static {v1, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    :goto_2
    new-instance p0, Lcn;

    .line 87
    .line 88
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 89
    .line 90
    .line 91
    new-instance p1, Lhe2;

    .line 92
    .line 93
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 94
    .line 95
    .line 96
    iput-object p1, p0, Lcn;->c:Lhe2;

    .line 97
    .line 98
    new-instance p1, Lfn;

    .line 99
    .line 100
    invoke-direct {p1, p0}, Lfn;-><init>(Lcn;)V

    .line 101
    .line 102
    .line 103
    iput-object p1, p0, Lcn;->b:Lfn;

    .line 104
    .line 105
    const-class p2, Lb70;

    .line 106
    .line 107
    iput-object p2, p0, Lcn;->a:Ljava/lang/Object;

    .line 108
    .line 109
    :try_start_0
    new-instance p2, Lj;

    .line 110
    .line 111
    const/4 p3, 0x7

    .line 112
    invoke-direct {p2, p0, p3}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v1, p2}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 116
    .line 117
    .line 118
    iput-object v0, p0, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 119
    .line 120
    goto :goto_3

    .line 121
    :catch_0
    move-exception p0

    .line 122
    invoke-virtual {p1, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 123
    .line 124
    .line 125
    :goto_3
    invoke-static {p1}, Lxf2;->f(Lom1;)Lom1;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    return-object p0
.end method

.method public final b(Lv23;)V
    .locals 4

    .line 1
    iput-object p1, p0, Lfd3;->h0:Lv23;

    .line 2
    .line 3
    iget-object p1, p0, Lfd3;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    check-cast p1, Lgd3;

    .line 10
    .line 11
    iget-boolean v0, p0, Lfd3;->e0:Z

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    const/4 v2, 0x0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p1}, Lgd3;->e()F

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    const/high16 v3, 0x3f800000    # 1.0f

    .line 22
    .line 23
    cmpg-float v0, v0, v3

    .line 24
    .line 25
    if-nez v0, :cond_0

    .line 26
    .line 27
    move v0, v2

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    move v0, v1

    .line 30
    :goto_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, p1, v2, v0}, Lfd3;->a(Lgd3;ZZ)Lom1;

    .line 34
    .line 35
    .line 36
    iput-boolean v1, p0, Lfd3;->e0:Z

    .line 37
    .line 38
    return-void
.end method

.method public final reset()V
    .locals 3

    .line 1
    iget-object v0, p0, Lfd3;->f0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lfd3;->b0:Lxt2;

    .line 8
    .line 9
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    check-cast v1, Lgd3;

    .line 14
    .line 15
    iget-object v2, p0, Lfd3;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 16
    .line 17
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    check-cast v0, Lgd3;

    .line 25
    .line 26
    const/4 v1, 0x1

    .line 27
    invoke-virtual {p0, v0, v1, v1}, Lfd3;->a(Lgd3;ZZ)Lom1;

    .line 28
    .line 29
    .line 30
    return-void
.end method
