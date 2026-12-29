.class public final Lt3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpr;


# instance fields
.field public final b:Lpr;

.field public final synthetic c:B

.field public final d:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lpr;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lt3;->c:B

    .line 13
    invoke-direct {p0, p1, v0}, Lt3;-><init>(Lpr;B)V

    .line 14
    iput-object p1, p0, Lt3;->d:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lpr;B)V
    .locals 0

    .line 11
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 12
    iput-object p1, p0, Lt3;->b:Lpr;

    return-void
.end method

.method public constructor <init>(Lpr;Lnu0;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lt3;->c:B

    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-direct {p0, p1, v0}, Lt3;-><init>(Lpr;B)V

    .line 6
    .line 7
    .line 8
    iput-object p2, p0, Lt3;->d:Ljava/lang/Object;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0}, Lpr;->a()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final b(Lhk2;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->b(Lhk2;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0}, Lpr;->c()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Lb50;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->d(Lb50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final e()Lom1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 7
    .line 8
    invoke-interface {p0}, Lpr;->e()Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    iget-object p0, p0, Lt3;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpr;

    .line 16
    .line 17
    invoke-interface {p0}, Lpr;->e()Lom1;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final f(F)Lom1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 7
    .line 8
    invoke-interface {p0, p1}, Lpr;->f(F)Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    iget-object p0, p0, Lt3;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpr;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Lpr;->f(F)Lom1;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final g(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->g(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final h(Lyb1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->h(Lyb1;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final i(Ljava/util/ArrayList;II)Lom1;
    .locals 3

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    iget-object v1, p0, Lt3;->b:Lpr;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-interface {v1, p1, p2, p3}, Lpr;->i(Ljava/util/ArrayList;II)Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result p3

    .line 17
    const/4 v0, 0x1

    .line 18
    if-ne p3, v0, :cond_0

    .line 19
    .line 20
    move p3, v0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p3, 0x0

    .line 23
    :goto_0
    const-string v2, "Only support one capture config."

    .line 24
    .line 25
    invoke-static {v2, p3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 26
    .line 27
    .line 28
    invoke-interface {v1, p2}, Lpr;->r(I)Lom1;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    invoke-static {p2}, Luz0;->b(Lom1;)Luz0;

    .line 33
    .line 34
    .line 35
    move-result-object p3

    .line 36
    new-instance v1, Lxz0;

    .line 37
    .line 38
    invoke-direct {v1, p2, v0}, Lxz0;-><init>(Lom1;B)V

    .line 39
    .line 40
    .line 41
    invoke-static {}, Lif0;->a()Lif0;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-static {p3, v1, v2}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 46
    .line 47
    .line 48
    move-result-object p3

    .line 49
    new-instance v1, Lql;

    .line 50
    .line 51
    const/16 v2, 0x11

    .line 52
    .line 53
    invoke-direct {v1, p0, p1, v2}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 54
    .line 55
    .line 56
    invoke-static {}, Lif0;->a()Lif0;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-static {p3, v1, p0}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    new-instance p1, Lxz0;

    .line 65
    .line 66
    const/4 p3, 0x2

    .line 67
    invoke-direct {p1, p2, p3}, Lxz0;-><init>(Lom1;B)V

    .line 68
    .line 69
    .line 70
    invoke-static {}, Lif0;->a()Lif0;

    .line 71
    .line 72
    .line 73
    move-result-object p2

    .line 74
    invoke-static {p0, p1, p2}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-static {p0}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    new-instance p1, Lbm1;

    .line 83
    .line 84
    new-instance p2, Ljava/util/ArrayList;

    .line 85
    .line 86
    invoke-direct {p2, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 87
    .line 88
    .line 89
    invoke-static {}, Lif0;->a()Lif0;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-direct {p1, p2, v0, p0}, Lbm1;-><init>(Ljava/util/ArrayList;ZLif0;)V

    .line 94
    .line 95
    .line 96
    return-object p1

    .line 97
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final j(Z)Lom1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 7
    .line 8
    invoke-interface {p0, p1}, Lpr;->j(Z)Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    iget-object p0, p0, Lt3;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpr;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Lpr;->j(Z)Lom1;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final k(I)Lom1;
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->k(I)Lom1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final l(Z)Lom1;
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->l(Z)Lom1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final m()Lb50;
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0}, Lpr;->m()Lb50;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final n(I)Lom1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 7
    .line 8
    invoke-interface {p0, p1}, Lpr;->n(I)Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    iget-object p0, p0, Lt3;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpr;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Lpr;->n(I)Lom1;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final o()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0}, Lpr;->o()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final p(Leu0;)Lom1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lt3;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 7
    .line 8
    invoke-interface {p0, p1}, Lpr;->p(Leu0;)Lom1;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    iget-object p0, p0, Lt3;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpr;

    .line 16
    .line 17
    invoke-interface {p0, p1}, Lpr;->p(Leu0;)Lom1;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final q()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0}, Lpr;->q()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final r(I)Lom1;
    .locals 0

    .line 1
    iget-object p0, p0, Lt3;->b:Lpr;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lpr;->r(I)Lom1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
