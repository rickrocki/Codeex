.class public final Ltg0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lit0;


# instance fields
.field public final W:Lit0;


# direct methods
.method public constructor <init>(Lit0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ltg0;->W:Lit0;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 2

    .line 1
    new-instance v0, Lpc2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Lbi3;->a:Lou0;

    .line 7
    .line 8
    iput-object v1, v0, Lpc2;->W:Ljava/lang/Object;

    .line 9
    .line 10
    new-instance v1, Lsg0;

    .line 11
    .line 12
    invoke-direct {v1, p0, v0, p1}, Lsg0;-><init>(Ltg0;Lpc2;Ljt0;)V

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Ltg0;->W:Lit0;

    .line 16
    .line 17
    invoke-interface {p0, v1, p2}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    sget-object p1, Lq70;->W:Lq70;

    .line 22
    .line 23
    if-ne p0, p1, :cond_0

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 27
    .line 28
    return-object p0
.end method
