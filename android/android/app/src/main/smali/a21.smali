.class public final La21;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Ljava/util/List;

.field public X:Lu11;

.field public Y:Lnc2;

.field public Z:Ljava/util/List;

.field public a0:Lu11;

.field public b0:I

.field public c0:I

.field public d0:I

.field public e0:I

.field public synthetic f0:Ljava/lang/Object;

.field public final synthetic g0:Ld21;

.field public h0:I


# direct methods
.method public constructor <init>(Ld21;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, La21;->g0:Ld21;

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
    iput-object p1, p0, La21;->f0:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, La21;->h0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, La21;->h0:I

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    const/4 v0, 0x0

    .line 12
    iget-object v1, p0, La21;->g0:Ld21;

    .line 13
    .line 14
    invoke-virtual {v1, p1, v0, p1, p0}, Ld21;->p(Ljava/util/List;ILu11;Lq60;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
