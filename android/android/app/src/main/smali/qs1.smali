.class public final Lqs1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm33;
.implements Lpc1;


# instance fields
.field public final W:Lcu1;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sget-object v1, Lm33;->G:Lce;

    .line 9
    .line 10
    sget-object v2, Ljw;->a:Ljw;

    .line 11
    .line 12
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    sget-object v1, Lxu2;->B:Lce;

    .line 16
    .line 17
    const-string v2, "MeteringRepeating"

    .line 18
    .line 19
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    sget-object v1, Lm33;->P:Lce;

    .line 23
    .line 24
    sget-object v2, Lo33;->b0:Lo33;

    .line 25
    .line 26
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Lqs1;->W:Lcu1;

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final o()Lb50;
    .locals 0

    .line 1
    iget-object p0, p0, Lqs1;->W:Lcu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final q()I
    .locals 0

    .line 1
    const/16 p0, 0x22

    .line 2
    .line 3
    return p0
.end method

.method public final w()Lo33;
    .locals 0

    .line 1
    sget-object p0, Lo33;->b0:Lo33;

    .line 2
    .line 3
    return-object p0
.end method
