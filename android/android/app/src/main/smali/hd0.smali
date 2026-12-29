.class public final Lhd0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:B

.field public final synthetic X:Lbd0;

.field public final synthetic Y:I


# direct methods
.method public constructor <init>(Lbd0;ILq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lhd0;->X:Lbd0;

    .line 2
    .line 3
    iput p2, p0, Lhd0;->Y:I

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    new-instance p1, Lhd0;

    .line 2
    .line 3
    iget-object v0, p0, Lhd0;->X:Lbd0;

    .line 4
    .line 5
    iget p0, p0, Lhd0;->Y:I

    .line 6
    .line 7
    invoke-direct {p1, v0, p0, p2}, Lhd0;-><init>(Lbd0;ILq60;)V

    .line 8
    .line 9
    .line 10
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lhd0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lhd0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lhd0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lhd0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x1

    .line 6
    sget-object v4, Lq70;->W:Lq70;

    .line 7
    .line 8
    if-eqz v0, :cond_2

    .line 9
    .line 10
    if-eq v0, v3, :cond_1

    .line 11
    .line 12
    if-ne v0, v2, :cond_0

    .line 13
    .line 14
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    return-object p1

    .line 18
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 19
    .line 20
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-object v1

    .line 24
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    iput-byte v3, p0, Lhd0;->W:B

    .line 32
    .line 33
    iget-object p1, p0, Lhd0;->X:Lbd0;

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    if-eq p1, v4, :cond_3

    .line 40
    .line 41
    :goto_0
    check-cast p1, Ljava/util/List;

    .line 42
    .line 43
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    iget v3, p0, Lhd0;->Y:I

    .line 48
    .line 49
    if-ge v3, v0, :cond_5

    .line 50
    .line 51
    invoke-interface {p1, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    check-cast p1, Lad0;

    .line 56
    .line 57
    iput-byte v2, p0, Lhd0;->W:B

    .line 58
    .line 59
    invoke-interface {p1, p0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    if-ne p0, v4, :cond_4

    .line 64
    .line 65
    :cond_3
    return-object v4

    .line 66
    :cond_4
    return-object p0

    .line 67
    :cond_5
    return-object v1
.end method
