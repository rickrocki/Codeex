.class public final Lty;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lef2;

.field public synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Luy;

.field public Z:I


# direct methods
.method public constructor <init>(Luy;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lty;->Y:Luy;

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
    .locals 3

    .line 1
    iput-object p1, p0, Lty;->X:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lty;->Z:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lty;->Z:I

    .line 9
    .line 10
    const-wide/16 v0, 0x0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    iget-object v2, p0, Lty;->Y:Luy;

    .line 14
    .line 15
    invoke-virtual {v2, v0, v1, p1, p0}, Luy;->r(JLkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
