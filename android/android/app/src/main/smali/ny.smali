.class public final Lny;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final synthetic W:Lp30;


# direct methods
.method public constructor <init>(Lp30;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lny;->W:Lp30;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final E(Lhd2;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p1, Lcc1;

    .line 5
    .line 6
    const-string v0, "Capture request is cancelled because camera is closed"

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const/4 v2, 0x3

    .line 10
    invoke-direct {p1, v0, v2, v1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lny;->W:Lp30;

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final v(Ltd2;JLm5;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lny;->W:Lp30;

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    invoke-virtual {p0, p1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final z(Ltd2;JLqd2;)V
    .locals 0

    .line 1
    new-instance p1, Lcc1;

    .line 2
    .line 3
    invoke-interface {p4}, Lqd2;->M()I

    .line 4
    .line 5
    .line 6
    move-result p2

    .line 7
    const-string p3, "Capture request failed with reason "

    .line 8
    .line 9
    invoke-static {p2, p3}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    const/4 p3, 0x0

    .line 14
    const/4 p4, 0x2

    .line 15
    invoke-direct {p1, p2, p4, p3}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lny;->W:Lp30;

    .line 19
    .line 20
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method
