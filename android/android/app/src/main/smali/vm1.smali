.class public abstract Lvm1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljl1;)Lzm1;
    .locals 2

    .line 1
    new-instance v0, Lzm1;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    check-cast v1, Lg73;

    .line 5
    .line 6
    invoke-interface {v1}, Lg73;->getViewModelStore()Lf73;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, p0, v1}, Lzm1;-><init>(Ljl1;Lf73;)V

    .line 11
    .line 12
    .line 13
    return-object v0
.end method
