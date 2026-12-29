.class public final La92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lrl2;

.field public final b:Ln60;


# direct methods
.method public constructor <init>(Lrl2;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, La92;->a:Lrl2;

    .line 5
    .line 6
    invoke-static {}, Lby3;->a()Lir2;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    new-instance v0, Ll70;

    .line 11
    .line 12
    invoke-direct {v0, p2}, Ll70;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-static {p1, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    new-instance p2, Ln60;

    .line 24
    .line 25
    invoke-interface {p1}, Lp70;->f()Lg70;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    sget-object v0, Ltk0;->W:Ltk0;

    .line 30
    .line 31
    invoke-interface {p1, v0}, Lg70;->E(Lg70;)Lg70;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    invoke-direct {p2, p1}, Ln60;-><init>(Lg70;)V

    .line 36
    .line 37
    .line 38
    iput-object p2, p0, La92;->b:Ln60;

    .line 39
    .line 40
    return-void
.end method
