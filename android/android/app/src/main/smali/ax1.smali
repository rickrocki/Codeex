.class public final Lax1;
.super Lpk;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public d:Ljava/util/LinkedList;


# virtual methods
.method public final a(Ljava/lang/Object;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lax1;->d:Ljava/util/LinkedList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedList;->poll()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lzw1;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    new-instance v0, Lzw1;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    iput-object v1, v0, Lzw1;->a:Ljava/lang/ref/SoftReference;

    .line 18
    .line 19
    iput-object v1, v0, Lzw1;->b:Ljava/lang/ref/SoftReference;

    .line 20
    .line 21
    iput-object v1, v0, Lzw1;->c:Ljava/lang/ref/SoftReference;

    .line 22
    .line 23
    :cond_0
    new-instance v1, Ljava/lang/ref/SoftReference;

    .line 24
    .line 25
    invoke-direct {v1, p1}, Ljava/lang/ref/SoftReference;-><init>(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    iput-object v1, v0, Lzw1;->a:Ljava/lang/ref/SoftReference;

    .line 29
    .line 30
    new-instance v1, Ljava/lang/ref/SoftReference;

    .line 31
    .line 32
    invoke-direct {v1, p1}, Ljava/lang/ref/SoftReference;-><init>(Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    iput-object v1, v0, Lzw1;->b:Ljava/lang/ref/SoftReference;

    .line 36
    .line 37
    new-instance v1, Ljava/lang/ref/SoftReference;

    .line 38
    .line 39
    invoke-direct {v1, p1}, Ljava/lang/ref/SoftReference;-><init>(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    iput-object v1, v0, Lzw1;->c:Ljava/lang/ref/SoftReference;

    .line 43
    .line 44
    iget-object p0, p0, Lpk;->b:Ljava/util/LinkedList;

    .line 45
    .line 46
    invoke-virtual {p0, v0}, Ljava/util/LinkedList;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public final b()Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object v0, p0, Lpk;->b:Ljava/util/LinkedList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedList;->poll()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lzw1;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-object v1, v0, Lzw1;->a:Ljava/lang/ref/SoftReference;

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    if-nez v1, :cond_0

    .line 16
    .line 17
    move-object v1, v2

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    invoke-virtual {v1}, Ljava/lang/ref/SoftReference;->get()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    :goto_0
    iget-object v3, v0, Lzw1;->a:Ljava/lang/ref/SoftReference;

    .line 24
    .line 25
    if-eqz v3, :cond_1

    .line 26
    .line 27
    invoke-virtual {v3}, Ljava/lang/ref/Reference;->clear()V

    .line 28
    .line 29
    .line 30
    iput-object v2, v0, Lzw1;->a:Ljava/lang/ref/SoftReference;

    .line 31
    .line 32
    :cond_1
    iget-object v3, v0, Lzw1;->b:Ljava/lang/ref/SoftReference;

    .line 33
    .line 34
    if-eqz v3, :cond_2

    .line 35
    .line 36
    invoke-virtual {v3}, Ljava/lang/ref/Reference;->clear()V

    .line 37
    .line 38
    .line 39
    iput-object v2, v0, Lzw1;->b:Ljava/lang/ref/SoftReference;

    .line 40
    .line 41
    :cond_2
    iget-object v3, v0, Lzw1;->c:Ljava/lang/ref/SoftReference;

    .line 42
    .line 43
    if-eqz v3, :cond_3

    .line 44
    .line 45
    invoke-virtual {v3}, Ljava/lang/ref/Reference;->clear()V

    .line 46
    .line 47
    .line 48
    iput-object v2, v0, Lzw1;->c:Ljava/lang/ref/SoftReference;

    .line 49
    .line 50
    :cond_3
    iget-object p0, p0, Lax1;->d:Ljava/util/LinkedList;

    .line 51
    .line 52
    invoke-virtual {p0, v0}, Ljava/util/LinkedList;->add(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    return-object v1
.end method
