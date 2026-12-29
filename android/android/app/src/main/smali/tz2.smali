.class public final Ltz2;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Lq32;

.field public X:Ljava/lang/String;

.field public Y:[Ljava/lang/String;

.field public Z:I

.field public a0:I

.field public b0:B

.field public synthetic c0:Ljava/lang/Object;

.field public final synthetic d0:Lxz2;

.field public e0:I


# direct methods
.method public constructor <init>(Lxz2;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ltz2;->d0:Lxz2;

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
    .locals 2

    .line 1
    iput-object p1, p0, Ltz2;->c0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Ltz2;->e0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Ltz2;->e0:I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    const/4 v0, 0x0

    .line 12
    iget-object v1, p0, Ltz2;->d0:Lxz2;

    .line 13
    .line 14
    invoke-virtual {v1, p1, v0, p0}, Lxz2;->d(Lq32;ILs60;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
