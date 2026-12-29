.class public final Ltj2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# instance fields
.field public final W:Lj62;


# direct methods
.method public constructor <init>(Lj62;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ltj2;->W:Lj62;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Ltj2;->W:Lj62;

    .line 2
    .line 3
    iget-object p0, p0, Lj62;->a0:Lkl;

    .line 4
    .line 5
    invoke-interface {p0, p2, p1}, Lsj2;->a(Lq60;Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    sget-object p1, Lq70;->W:Lq70;

    .line 10
    .line 11
    if-ne p0, p1, :cond_0

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 15
    .line 16
    return-object p0
.end method
