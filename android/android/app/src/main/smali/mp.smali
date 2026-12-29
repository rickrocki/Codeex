.class public final Lmp;
.super Ls60;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Ljava/lang/String;

.field public X:Ljava/util/List;

.field public Y:Ln60;

.field public synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ltp;

.field public b0:I


# direct methods
.method public constructor <init>(Ltp;Ls60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lmp;->a0:Ltp;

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
    .locals 7

    .line 1
    iput-object p1, p0, Lmp;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    iget p1, p0, Lmp;->b0:I

    .line 4
    .line 5
    const/high16 v0, -0x80000000

    .line 6
    .line 7
    or-int/2addr p1, v0

    .line 8
    iput p1, p0, Lmp;->b0:I

    .line 9
    .line 10
    const/4 v4, 0x0

    .line 11
    const/4 v5, 0x0

    .line 12
    iget-object v0, p0, Lmp;->a0:Ltp;

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    move-object v6, p0

    .line 18
    invoke-virtual/range {v0 .. v6}, Ltp;->d(Ljava/lang/String;Ljava/util/List;Lvn;Lad0;Ln60;Ls60;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
