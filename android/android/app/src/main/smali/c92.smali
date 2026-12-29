.class public final Lc92;
.super Ld92;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Serializable;


# virtual methods
.method public final a()F
    .locals 0

    .line 1
    sget-object p0, Lc32;->a:Le0;

    .line 2
    .line 3
    invoke-virtual {p0}, Le0;->a()Ljava/util/Random;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/util/Random;->nextFloat()F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method
