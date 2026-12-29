.class public final Ldt0;
.super Ll01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final k(I)Lpk;
    .locals 2

    .line 1
    new-instance v0, Lax1;

    .line 2
    .line 3
    iget-object p0, p0, Lrh;->Y:Ll32;

    .line 4
    .line 5
    iget p0, p0, Ll32;->d:I

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-direct {v0, p1, p0, v1}, Lpk;-><init>(III)V

    .line 9
    .line 10
    .line 11
    new-instance p0, Ljava/util/LinkedList;

    .line 12
    .line 13
    invoke-direct {p0}, Ljava/util/LinkedList;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p0, v0, Lax1;->d:Ljava/util/LinkedList;

    .line 17
    .line 18
    return-object v0
.end method
