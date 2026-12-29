.class public final Lqp;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lvd2;

.field public X:Lad0;

.field public Y:Ljava/lang/String;

.field public Z:Ljava/util/ArrayList;

.field public a0:Ljava/util/Iterator;

.field public synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Ltp;

.field public d0:I


# direct methods
.method public constructor <init>(Ltp;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lqp;->c0:Ltp;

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
    iput-object p1, p0, Lqp;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lqp;->d0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lqp;->d0:I

    .line 9
    .line 10
    iget-object p1, p0, Lqp;->c0:Ltp;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-virtual {p1, v0, v0, p0}, Ltp;->h(Lvd2;Lad0;Lq60;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
