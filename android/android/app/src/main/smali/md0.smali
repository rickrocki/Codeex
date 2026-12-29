.class public final Lmd0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:Lnd0;

.field public final synthetic Y:Z

.field public final synthetic Z:Ljava/util/LinkedHashSet;


# direct methods
.method public constructor <init>(Lnd0;Lq60;ZLjava/util/LinkedHashSet;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lmd0;->X:Lnd0;

    .line 2
    .line 3
    iput-boolean p3, p0, Lmd0;->Y:Z

    .line 4
    .line 5
    iput-object p4, p0, Lmd0;->Z:Ljava/util/LinkedHashSet;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lmd0;

    .line 2
    .line 3
    iget-boolean v0, p0, Lmd0;->Y:Z

    .line 4
    .line 5
    iget-object v1, p0, Lmd0;->Z:Ljava/util/LinkedHashSet;

    .line 6
    .line 7
    iget-object p0, p0, Lmd0;->X:Lnd0;

    .line 8
    .line 9
    invoke-direct {p1, p0, p2, v0, v1}, Lmd0;-><init>(Lnd0;Lq60;ZLjava/util/LinkedHashSet;)V

    .line 10
    .line 11
    .line 12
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
    invoke-virtual {p0, p1, p2}, Lmd0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lmd0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lmd0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-boolean v0, p0, Lmd0;->W:Z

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
    iget-object p1, p0, Lmd0;->X:Lnd0;

    .line 23
    .line 24
    invoke-virtual {p1}, Lnd0;->m()Le33;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    iget-boolean v0, p0, Lmd0;->Y:Z

    .line 29
    .line 30
    iget-object v2, p0, Lmd0;->Z:Ljava/util/LinkedHashSet;

    .line 31
    .line 32
    invoke-virtual {p1, v2, v0}, Le33;->i(Ljava/util/LinkedHashSet;Z)Lad0;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    iput-boolean v1, p0, Lmd0;->W:Z

    .line 37
    .line 38
    check-cast p1, Lp30;

    .line 39
    .line 40
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    sget-object p1, Lq70;->W:Lq70;

    .line 45
    .line 46
    if-ne p0, p1, :cond_2

    .line 47
    .line 48
    return-object p1

    .line 49
    :cond_2
    return-object p0
.end method
