.class public final Lch3;
.super Lvg3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final transient a0:Leh3;

.field public final transient b0:Ldh3;


# direct methods
.method public constructor <init>(Leh3;Ldh3;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lwd1;-><init>(B)V

    .line 3
    .line 4
    .line 5
    iput-object p1, p0, Lch3;->a0:Leh3;

    .line 6
    .line 7
    iput-object p2, p0, Lch3;->b0:Ldh3;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final contains(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lch3;->a0:Leh3;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Leh3;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x1

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x0

    .line 12
    return p0
.end method

.method public final e([Ljava/lang/Object;)I
    .locals 0

    .line 1
    iget-object p0, p0, Lch3;->b0:Ldh3;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lqg3;->e([Ljava/lang/Object;)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final synthetic iterator()Ljava/util/Iterator;
    .locals 1

    .line 1
    iget-object p0, p0, Lch3;->b0:Ldh3;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p0, v0}, Lqg3;->k(I)Lkg3;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public final size()I
    .locals 0

    .line 1
    iget-object p0, p0, Lch3;->a0:Leh3;

    .line 2
    .line 3
    iget p0, p0, Leh3;->b0:I

    .line 4
    .line 5
    return p0
.end method
