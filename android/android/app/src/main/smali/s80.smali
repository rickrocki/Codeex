.class public final Ls80;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lwf2;

.field public X:Lkotlin/jvm/functions/Function1;

.field public Y:Z

.field public Z:Z

.field public synthetic a0:Ljava/lang/Object;

.field public b0:I


# virtual methods
.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iput-object p1, p0, Ls80;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Ls80;->b0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Ls80;->b0:I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-static {p0, p1, p1, v0, v0}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method
