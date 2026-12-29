.class public final Lf72;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public synthetic W:Ljava/lang/Object;

.field public final synthetic X:Ll8;

.field public final synthetic Y:Lpc2;

.field public final synthetic Z:Lpc2;


# direct methods
.method public constructor <init>(Ll8;Lpc2;Lpc2;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lf72;->X:Ll8;

    .line 2
    .line 3
    iput-object p2, p0, Lf72;->Y:Lpc2;

    .line 4
    .line 5
    iput-object p3, p0, Lf72;->Z:Lpc2;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 3

    .line 1
    new-instance v0, Lf72;

    .line 2
    .line 3
    iget-object v1, p0, Lf72;->Y:Lpc2;

    .line 4
    .line 5
    iget-object v2, p0, Lf72;->Z:Lpc2;

    .line 6
    .line 7
    iget-object p0, p0, Lf72;->X:Ll8;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2, p2}, Lf72;-><init>(Ll8;Lpc2;Lpc2;Lq60;)V

    .line 10
    .line 11
    .line 12
    iput-object p1, v0, Lf72;->W:Ljava/lang/Object;

    .line 13
    .line 14
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p2, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lf72;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lf72;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lf72;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-object p1
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object v0, p0, Lf72;->W:Ljava/lang/Object;

    .line 2
    .line 3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget-object p1, p0, Lf72;->X:Ll8;

    .line 7
    .line 8
    iget-object v1, p1, Ll8;->b0:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Lpa;

    .line 11
    .line 12
    invoke-virtual {v1, v0}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p1, Ll8;->a0:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Lkl;

    .line 18
    .line 19
    invoke-virtual {v0}, Lkl;->D()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    :goto_0
    instance-of v3, v2, Lj00;

    .line 24
    .line 25
    if-nez v3, :cond_0

    .line 26
    .line 27
    invoke-static {v2}, Lk00;->a(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v2}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0}, Lkl;->D()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    goto :goto_0

    .line 38
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    const-string v2, "PruningProcessingQueue: Pruning "

    .line 41
    .line 42
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    const-string v2, "CXCP"

    .line 53
    .line 54
    invoke-static {v2, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 55
    .line 56
    .line 57
    iget-object p1, p1, Ll8;->W:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast p1, Lkotlin/jvm/functions/Function2;

    .line 60
    .line 61
    iget-object v0, p0, Lf72;->Y:Lpc2;

    .line 62
    .line 63
    iget-object v0, v0, Lpc2;->W:Ljava/lang/Object;

    .line 64
    .line 65
    invoke-interface {p1, v1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    check-cast p1, Ljava/lang/Boolean;

    .line 70
    .line 71
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    sget-object v0, Ln13;->a:Ln13;

    .line 76
    .line 77
    if-eqz p1, :cond_1

    .line 78
    .line 79
    iget-object p0, p0, Lf72;->Z:Lpc2;

    .line 80
    .line 81
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast p0, Lp30;

    .line 84
    .line 85
    if-eqz p0, :cond_1

    .line 86
    .line 87
    invoke-virtual {p0, v0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    :cond_1
    return-object v0
.end method
