.class public final Ljd0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:Lnd0;

.field public final synthetic Y:B


# direct methods
.method public constructor <init>(Lnd0;Lq60;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Ljd0;->X:Lnd0;

    .line 2
    .line 3
    iput-byte p3, p0, Ljd0;->Y:B

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    new-instance p1, Ljd0;

    .line 2
    .line 3
    iget-object v0, p0, Ljd0;->X:Lnd0;

    .line 4
    .line 5
    iget-byte p0, p0, Ljd0;->Y:B

    .line 6
    .line 7
    invoke-direct {p1, v0, p2, p0}, Ljd0;-><init>(Lnd0;Lq60;I)V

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
    invoke-virtual {p0, p1, p2}, Ljd0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Ljd0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Ljd0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-boolean v0, p0, Ljd0;->W:Z

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    if-ne v0, v1, :cond_0

    .line 7
    .line 8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    return-object p1

    .line 12
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Ljd0;->X:Lnd0;

    .line 23
    .line 24
    invoke-virtual {p1}, Lnd0;->m()Le33;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    iget-byte v0, p0, Ljd0;->Y:B

    .line 29
    .line 30
    invoke-virtual {p1, v0}, Le33;->g(I)Lad0;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    iput-boolean v1, p0, Ljd0;->W:Z

    .line 35
    .line 36
    check-cast p1, Lp30;

    .line 37
    .line 38
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    sget-object p1, Lq70;->W:Lq70;

    .line 43
    .line 44
    if-ne p0, p1, :cond_2

    .line 45
    .line 46
    return-object p1

    .line 47
    :cond_2
    return-object p0
.end method
