.class public final Lgd0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:Lnd0;

.field public final synthetic X:Ljava/util/ArrayList;

.field public final synthetic Y:I

.field public final synthetic Z:I

.field public final synthetic a0:I


# direct methods
.method public constructor <init>(Lnd0;Lq60;Ljava/util/ArrayList;III)V
    .locals 0

    .line 1
    iput-object p1, p0, Lgd0;->W:Lnd0;

    .line 2
    .line 3
    iput-object p3, p0, Lgd0;->X:Ljava/util/ArrayList;

    .line 4
    .line 5
    iput p4, p0, Lgd0;->Y:I

    .line 6
    .line 7
    iput p5, p0, Lgd0;->Z:I

    .line 8
    .line 9
    iput p6, p0, Lgd0;->a0:I

    .line 10
    .line 11
    const/4 p1, 0x2

    .line 12
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Lgd0;

    .line 2
    .line 3
    iget v5, p0, Lgd0;->Z:I

    .line 4
    .line 5
    iget v6, p0, Lgd0;->a0:I

    .line 6
    .line 7
    iget-object v1, p0, Lgd0;->W:Lnd0;

    .line 8
    .line 9
    iget-object v3, p0, Lgd0;->X:Ljava/util/ArrayList;

    .line 10
    .line 11
    iget v4, p0, Lgd0;->Y:I

    .line 12
    .line 13
    move-object v2, p2

    .line 14
    invoke-direct/range {v0 .. v6}, Lgd0;-><init>(Lnd0;Lq60;Ljava/util/ArrayList;III)V

    .line 15
    .line 16
    .line 17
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
    invoke-virtual {p0, p1, p2}, Lgd0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lgd0;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lgd0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lgd0;->W:Lnd0;

    .line 5
    .line 6
    invoke-virtual {p1}, Lnd0;->m()Le33;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget v0, p0, Lgd0;->Z:I

    .line 11
    .line 12
    iget v1, p0, Lgd0;->a0:I

    .line 13
    .line 14
    iget-object v2, p0, Lgd0;->X:Ljava/util/ArrayList;

    .line 15
    .line 16
    iget p0, p0, Lgd0;->Y:I

    .line 17
    .line 18
    invoke-virtual {p1, v2, p0, v0, v1}, Le33;->e(Ljava/util/ArrayList;III)Ljava/util/List;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
