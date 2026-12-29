.class public final Lkd0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:Lnd0;

.field public final synthetic Y:Ljava/util/List;

.field public final synthetic Z:Ljava/util/List;

.field public final synthetic a0:Ljava/util/List;

.field public final synthetic b0:Lmn1;

.field public final synthetic c0:Lmn1;

.field public final synthetic d0:Lmn1;

.field public final synthetic e0:Lb4;

.field public final synthetic f0:J

.field public final synthetic g0:Lpj;


# direct methods
.method public constructor <init>(Lnd0;Lq60;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;JLpj;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkd0;->X:Lnd0;

    .line 2
    .line 3
    iput-object p3, p0, Lkd0;->Y:Ljava/util/List;

    .line 4
    .line 5
    iput-object p4, p0, Lkd0;->Z:Ljava/util/List;

    .line 6
    .line 7
    iput-object p5, p0, Lkd0;->a0:Ljava/util/List;

    .line 8
    .line 9
    iput-object p6, p0, Lkd0;->b0:Lmn1;

    .line 10
    .line 11
    iput-object p7, p0, Lkd0;->c0:Lmn1;

    .line 12
    .line 13
    iput-object p8, p0, Lkd0;->d0:Lmn1;

    .line 14
    .line 15
    iput-object p9, p0, Lkd0;->e0:Lb4;

    .line 16
    .line 17
    iput-wide p10, p0, Lkd0;->f0:J

    .line 18
    .line 19
    iput-object p12, p0, Lkd0;->g0:Lpj;

    .line 20
    .line 21
    const/4 p1, 0x2

    .line 22
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 13

    .line 1
    new-instance v0, Lkd0;

    .line 2
    .line 3
    iget-wide v10, p0, Lkd0;->f0:J

    .line 4
    .line 5
    iget-object v12, p0, Lkd0;->g0:Lpj;

    .line 6
    .line 7
    iget-object v1, p0, Lkd0;->X:Lnd0;

    .line 8
    .line 9
    iget-object v3, p0, Lkd0;->Y:Ljava/util/List;

    .line 10
    .line 11
    iget-object v4, p0, Lkd0;->Z:Ljava/util/List;

    .line 12
    .line 13
    iget-object v5, p0, Lkd0;->a0:Ljava/util/List;

    .line 14
    .line 15
    iget-object v6, p0, Lkd0;->b0:Lmn1;

    .line 16
    .line 17
    iget-object v7, p0, Lkd0;->c0:Lmn1;

    .line 18
    .line 19
    iget-object v8, p0, Lkd0;->d0:Lmn1;

    .line 20
    .line 21
    iget-object v9, p0, Lkd0;->e0:Lb4;

    .line 22
    .line 23
    move-object v2, p2

    .line 24
    invoke-direct/range {v0 .. v12}, Lkd0;-><init>(Lnd0;Lq60;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;JLpj;)V

    .line 25
    .line 26
    .line 27
    return-object v0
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
    invoke-virtual {p0, p1, p2}, Lkd0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lkd0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lkd0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 13

    .line 1
    iget-boolean v0, p0, Lkd0;->W:Z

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
    iget-object p1, p0, Lkd0;->X:Lnd0;

    .line 23
    .line 24
    invoke-virtual {p1}, Lnd0;->m()Le33;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    iget-wide v10, p0, Lkd0;->f0:J

    .line 29
    .line 30
    iget-object v12, p0, Lkd0;->g0:Lpj;

    .line 31
    .line 32
    iget-object v3, p0, Lkd0;->Y:Ljava/util/List;

    .line 33
    .line 34
    iget-object v4, p0, Lkd0;->Z:Ljava/util/List;

    .line 35
    .line 36
    iget-object v5, p0, Lkd0;->a0:Ljava/util/List;

    .line 37
    .line 38
    iget-object v6, p0, Lkd0;->b0:Lmn1;

    .line 39
    .line 40
    iget-object v7, p0, Lkd0;->c0:Lmn1;

    .line 41
    .line 42
    iget-object v8, p0, Lkd0;->d0:Lmn1;

    .line 43
    .line 44
    iget-object v9, p0, Lkd0;->e0:Lb4;

    .line 45
    .line 46
    invoke-virtual/range {v2 .. v12}, Le33;->d(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;JLpj;)Lad0;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    iput-boolean v1, p0, Lkd0;->W:Z

    .line 51
    .line 52
    check-cast p1, Lp30;

    .line 53
    .line 54
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    sget-object p1, Lq70;->W:Lq70;

    .line 59
    .line 60
    if-ne p0, p1, :cond_2

    .line 61
    .line 62
    return-object p1

    .line 63
    :cond_2
    return-object p0
.end method
