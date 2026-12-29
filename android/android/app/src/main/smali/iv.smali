.class public final Liv;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Ljava/lang/String;

.field public X:Lcp;

.field public Y:Lmc;

.field public Z:I

.field public a0:J

.field public synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Lpv;

.field public d0:I


# direct methods
.method public constructor <init>(Lpv;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Liv;->c0:Lpv;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Ls60;-><init>(Lq60;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 8

    .line 1
    iput-object p1, p0, Liv;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Liv;->d0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Liv;->d0:I

    .line 9
    .line 10
    const/4 v5, 0x0

    .line 11
    const/4 v6, 0x0

    .line 12
    iget-object v0, p0, Liv;->c0:Lpv;

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    const/4 v2, 0x0

    .line 16
    const-wide/16 v3, 0x0

    .line 17
    .line 18
    move-object v7, p0

    .line 19
    invoke-virtual/range {v0 .. v7}, Lpv;->a(Ljava/lang/String;IJLcp;Lmc;Ls60;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method
