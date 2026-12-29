.class public final Lah3;
.super Lvg3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final transient a0:Lug3;

.field public final transient b0:[Ljava/lang/Object;

.field public final transient c0:I


# direct methods
.method public constructor <init>(Lug3;[Ljava/lang/Object;I)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lwd1;-><init>(B)V

    .line 3
    .line 4
    .line 5
    iput-object p1, p0, Lah3;->a0:Lug3;

    .line 6
    .line 7
    iput-object p2, p0, Lah3;->b0:[Ljava/lang/Object;

    .line 8
    .line 9
    iput p3, p0, Lah3;->c0:I

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final contains(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    instance-of v0, p1, Ljava/util/Map$Entry;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    check-cast p1, Ljava/util/Map$Entry;

    .line 7
    .line 8
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-interface {p1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    iget-object p0, p0, Lah3;->a0:Lug3;

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Lug3;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-eqz p0, :cond_0

    .line 29
    .line 30
    const/4 p0, 0x1

    .line 31
    return p0

    .line 32
    :cond_0
    return v1
.end method

.method public final e([Ljava/lang/Object;)I
    .locals 1

    .line 1
    iget-object v0, p0, Lvg3;->Z:Lqg3;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lzg3;

    .line 6
    .line 7
    invoke-direct {v0, p0}, Lzg3;-><init>(Lah3;)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lvg3;->Z:Lqg3;

    .line 11
    .line 12
    :cond_0
    invoke-virtual {v0, p1}, Lqg3;->e([Ljava/lang/Object;)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final iterator()Ljava/util/Iterator;
    .locals 1

    .line 1
    iget-object v0, p0, Lvg3;->Z:Lqg3;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lzg3;

    .line 6
    .line 7
    invoke-direct {v0, p0}, Lzg3;-><init>(Lah3;)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lvg3;->Z:Lqg3;

    .line 11
    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    invoke-virtual {v0, p0}, Lqg3;->k(I)Lkg3;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final size()I
    .locals 0

    .line 1
    iget p0, p0, Lah3;->c0:I

    .line 2
    .line 3
    return p0
.end method
