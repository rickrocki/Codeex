.class public final Lq12;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Ljava/lang/String;

.field public X:Lkotlin/jvm/functions/Function1;

.field public synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Lr12;

.field public a0:I


# direct methods
.method public constructor <init>(Lr12;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lq12;->Z:Lr12;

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
    .locals 1

    .line 1
    iput-object p1, p0, Lq12;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lq12;->a0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lq12;->a0:I

    .line 9
    .line 10
    iget-object p1, p0, Lq12;->Z:Lr12;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-virtual {p1, v0, v0, p0}, Lr12;->a(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
