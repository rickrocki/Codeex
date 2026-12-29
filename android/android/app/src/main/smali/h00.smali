.class public final Lh00;
.super Lc00;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Lkotlin/jvm/functions/Function3;


# direct methods
.method public constructor <init>(Lkotlin/jvm/functions/Function3;Lit0;Lg70;ILyk;)V
    .locals 0

    .line 1
    invoke-direct {p0, p4, p5, p3, p2}, Lc00;-><init>(ILyk;Lg70;Lit0;)V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh00;->a0:Lkotlin/jvm/functions/Function3;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final b(Lg70;ILyk;)Lb00;
    .locals 6

    .line 1
    new-instance v0, Lh00;

    .line 2
    .line 3
    iget-object v1, p0, Lh00;->a0:Lkotlin/jvm/functions/Function3;

    .line 4
    .line 5
    iget-object v2, p0, Lc00;->Z:Lit0;

    .line 6
    .line 7
    move-object v3, p1

    .line 8
    move v4, p2

    .line 9
    move-object v5, p3

    .line 10
    invoke-direct/range {v0 .. v5}, Lh00;-><init>(Lkotlin/jvm/functions/Function3;Lit0;Lg70;ILyk;)V

    .line 11
    .line 12
    .line 13
    return-object v0
.end method

.method public final d(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 2

    .line 1
    new-instance v0, Le00;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, p1, v1}, Le00;-><init>(Lh00;Ljt0;Lq60;)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0, p2}, Lyy3;->c(Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object p1, Lq70;->W:Lq70;

    .line 12
    .line 13
    if-ne p0, p1, :cond_0

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 17
    .line 18
    return-object p0
.end method
