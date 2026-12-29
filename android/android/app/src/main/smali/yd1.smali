.class public final Lyd1;
.super Lzd1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final transient a0:I

.field public final transient b0:I

.field public final synthetic c0:Lzd1;


# direct methods
.method public constructor <init>(Lzd1;II)V
    .locals 0

    .line 1
    iput-object p1, p0, Lyd1;->c0:Lzd1;

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    invoke-direct {p0, p1}, Lwd1;-><init>(B)V

    .line 5
    .line 6
    .line 7
    iput p2, p0, Lyd1;->a0:I

    .line 8
    .line 9
    iput p3, p0, Lyd1;->b0:I

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final b()[Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lyd1;->c0:Lzd1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lwd1;->b()[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final c()I
    .locals 2

    .line 1
    iget-object v0, p0, Lyd1;->c0:Lzd1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lwd1;->d()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget v1, p0, Lyd1;->a0:I

    .line 8
    .line 9
    add-int/2addr v0, v1

    .line 10
    iget p0, p0, Lyd1;->b0:I

    .line 11
    .line 12
    add-int/2addr v0, p0

    .line 13
    return v0
.end method

.method public final d()I
    .locals 1

    .line 1
    iget-object v0, p0, Lyd1;->c0:Lzd1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lwd1;->d()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget p0, p0, Lyd1;->a0:I

    .line 8
    .line 9
    add-int/2addr v0, p0

    .line 10
    return v0
.end method

.method public final get(I)Ljava/lang/Object;
    .locals 1

    .line 1
    iget v0, p0, Lyd1;->b0:I

    .line 2
    .line 3
    invoke-static {p1, v0}, Lpv3;->d(II)V

    .line 4
    .line 5
    .line 6
    iget v0, p0, Lyd1;->a0:I

    .line 7
    .line 8
    add-int/2addr p1, v0

    .line 9
    iget-object p0, p0, Lyd1;->c0:Lzd1;

    .line 10
    .line 11
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final iterator()Ljava/util/Iterator;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lzd1;->k(I)Lxd1;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method public final l(II)Lzd1;
    .locals 1

    .line 1
    iget v0, p0, Lyd1;->b0:I

    .line 2
    .line 3
    invoke-static {p1, p2, v0}, Lpv3;->g(III)V

    .line 4
    .line 5
    .line 6
    iget v0, p0, Lyd1;->a0:I

    .line 7
    .line 8
    add-int/2addr p1, v0

    .line 9
    add-int/2addr p2, v0

    .line 10
    iget-object p0, p0, Lyd1;->c0:Lzd1;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lzd1;->l(II)Lzd1;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final listIterator()Ljava/util/ListIterator;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lzd1;->k(I)Lxd1;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method public final bridge synthetic listIterator(I)Ljava/util/ListIterator;
    .locals 0

    .line 7
    invoke-virtual {p0, p1}, Lzd1;->k(I)Lxd1;

    move-result-object p0

    return-object p0
.end method

.method public final size()I
    .locals 0

    .line 1
    iget p0, p0, Lyd1;->b0:I

    .line 2
    .line 3
    return p0
.end method

.method public final bridge synthetic subList(II)Ljava/util/List;
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lyd1;->l(II)Lzd1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
