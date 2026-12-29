.class public final Ln51;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:B

.field public final synthetic X:Lr51;

.field public final synthetic Y:D


# direct methods
.method public constructor <init>(Lr51;DLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ln51;->X:Lr51;

    .line 2
    .line 3
    iput-wide p2, p0, Ln51;->Y:D

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 4

    .line 1
    new-instance v0, Ln51;

    .line 2
    .line 3
    iget-object v1, p0, Ln51;->X:Lr51;

    .line 4
    .line 5
    iget-wide v2, p0, Ln51;->Y:D

    .line 6
    .line 7
    invoke-direct {v0, v1, v2, v3, p1}, Ln51;-><init>(Lr51;DLq60;)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ln51;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ln51;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ln51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Ln51;->X:Lr51;

    .line 2
    .line 3
    iget-object v0, v0, Lr51;->W:Lfq;

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    iget-byte p1, p0, Ln51;->W:B

    .line 9
    .line 10
    const/4 v1, 0x2

    .line 11
    const/4 v2, 0x1

    .line 12
    sget-object v3, Lq70;->W:Lq70;

    .line 13
    .line 14
    if-eqz p1, :cond_0

    .line 15
    .line 16
    if-eq p1, v2, :cond_1

    .line 17
    .line 18
    if-eq p1, v1, :cond_3

    .line 19
    .line 20
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 21
    .line 22
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0

    .line 27
    :cond_0
    invoke-interface {v0}, Lfq;->b()Lpr;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    iget-wide v4, p0, Ln51;->Y:D

    .line 32
    .line 33
    double-to-int v4, v4

    .line 34
    invoke-interface {p1, v4}, Lpr;->k(I)Lom1;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    iput-byte v2, p0, Ln51;->W:B

    .line 42
    .line 43
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    if-eq p1, v3, :cond_2

    .line 48
    .line 49
    :cond_1
    invoke-interface {v0}, Lfq;->b()Lpr;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-interface {p1, v2}, Lpr;->j(Z)Lom1;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    iput-byte v1, p0, Ln51;->W:B

    .line 61
    .line 62
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    if-ne p0, v3, :cond_3

    .line 67
    .line 68
    :cond_2
    return-object v3

    .line 69
    :cond_3
    sget-object p0, Ln13;->a:Ln13;

    .line 70
    .line 71
    return-object p0
.end method
