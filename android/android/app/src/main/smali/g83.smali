.class public final Lg83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lyq;


# instance fields
.field public final W:Lyq;

.field public final X:Lmu2;

.field public final Y:J


# direct methods
.method public constructor <init>(Lyq;Lmu2;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lg83;->W:Lyq;

    .line 5
    .line 6
    iput-object p2, p0, Lg83;->X:Lmu2;

    .line 7
    .line 8
    iput-wide p3, p0, Lg83;->Y:J

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final e()Lmu2;
    .locals 0

    .line 1
    iget-object p0, p0, Lg83;->X:Lmu2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final g()I
    .locals 0

    .line 1
    iget-object p0, p0, Lg83;->W:Lyq;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lyq;->g()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x1

    .line 11
    return p0
.end method

.method public final h()J
    .locals 4

    .line 1
    iget-object v0, p0, Lg83;->W:Lyq;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0}, Lyq;->h()J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    return-wide v0

    .line 10
    :cond_0
    const-wide/16 v0, -0x1

    .line 11
    .line 12
    iget-wide v2, p0, Lg83;->Y:J

    .line 13
    .line 14
    cmp-long p0, v2, v0

    .line 15
    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    return-wide v2

    .line 19
    :cond_1
    const-string p0, "No timestamp is available."

    .line 20
    .line 21
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-wide/16 v0, 0x0

    .line 25
    .line 26
    return-wide v0
.end method

.method public final i()Lvq;
    .locals 0

    .line 1
    iget-object p0, p0, Lg83;->W:Lyq;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lyq;->i()Lvq;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-object p0, Lvq;->W:Lvq;

    .line 11
    .line 12
    return-object p0
.end method

.method public final j()Ltq;
    .locals 0

    .line 1
    iget-object p0, p0, Lg83;->W:Lyq;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lyq;->j()Ltq;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-object p0, Ltq;->W:Ltq;

    .line 11
    .line 12
    return-object p0
.end method

.method public final n()Luq;
    .locals 0

    .line 1
    iget-object p0, p0, Lg83;->W:Lyq;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Lyq;->n()Luq;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-object p0, Luq;->W:Luq;

    .line 11
    .line 12
    return-object p0
.end method
