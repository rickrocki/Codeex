.class public final Lu42;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm33;
.implements Lrc1;
.implements Luw2;


# instance fields
.field public final W:Li02;


# direct methods
.method public constructor <init>(Li02;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lu42;->W:Li02;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final o()Lb50;
    .locals 0

    .line 1
    iget-object p0, p0, Lu42;->W:Li02;

    .line 2
    .line 3
    return-object p0
.end method

.method public final q()I
    .locals 1

    .line 1
    sget-object v0, Lpc1;->n:Lce;

    .line 2
    .line 3
    invoke-interface {p0, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Integer;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method
