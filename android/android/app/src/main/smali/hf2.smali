.class public final Lhf2;
.super Lch1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Lgh1;


# direct methods
.method public constructor <init>(Lgh1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lon1;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lhf2;->a0:Lgh1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final l()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final m(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lch1;->k()Loh1;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p1}, Loh1;->L()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    instance-of v0, p1, Ls30;

    .line 10
    .line 11
    iget-object p0, p0, Lhf2;->a0:Lgh1;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    check-cast p1, Ls30;

    .line 16
    .line 17
    iget-object p1, p1, Ls30;->a:Ljava/lang/Throwable;

    .line 18
    .line 19
    invoke-static {p1}, Lpw3;->b(Ljava/lang/Throwable;)Lye2;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    invoke-static {p1}, Lmh3;->c(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    return-void
.end method
