.class public final Lgh1;
.super Lzw;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final e0:Loh1;


# direct methods
.method public constructor <init>(Lq60;Loh1;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0, p1}, Lzw;-><init>(ILq60;)V

    .line 3
    .line 4
    .line 5
    iput-object p2, p0, Lgh1;->e0:Loh1;

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final q(Loh1;)Ljava/lang/Throwable;
    .locals 1

    .line 1
    iget-object p0, p0, Lgh1;->e0:Loh1;

    .line 2
    .line 3
    invoke-virtual {p0}, Loh1;->L()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of v0, p0, Lih1;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    move-object v0, p0

    .line 12
    check-cast v0, Lih1;

    .line 13
    .line 14
    invoke-virtual {v0}, Lih1;->b()Ljava/lang/Throwable;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    return-object v0

    .line 21
    :cond_0
    instance-of v0, p0, Ls30;

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    check-cast p0, Ls30;

    .line 26
    .line 27
    iget-object p0, p0, Ls30;->a:Ljava/lang/Throwable;

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_1
    invoke-virtual {p1}, Loh1;->s()Ljava/util/concurrent/CancellationException;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public final z()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "AwaitContinuation"

    .line 2
    .line 3
    return-object p0
.end method
