.class public final Lx3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lh62;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lx3;->a:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lx3;->b:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Lh62;B)V
    .locals 0

    .line 56
    iput-byte p2, p0, Lx3;->a:B

    iput-object p1, p0, Lx3;->b:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>([Lix2;)V
    .locals 2

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lx3;->a:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    check-cast p1, [Lix2;

    .line 8
    .line 9
    iput-object p1, p0, Lx3;->b:Ljava/lang/Object;

    .line 10
    .line 11
    array-length p0, p1

    .line 12
    if-gtz p0, :cond_1

    .line 13
    .line 14
    new-instance p1, Ljava/lang/IndexOutOfBoundsException;

    .line 15
    .line 16
    if-ltz p0, :cond_0

    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    const-string v1, "index"

    .line 28
    .line 29
    filled-new-array {v1, v0, p0}, [Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    const-string v0, "%s (%s) must be less than size (%s)"

    .line 34
    .line 35
    invoke-static {v0, p0}, Llv3;->g(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-direct {p1, p0}, Ljava/lang/IndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw p1

    .line 43
    :cond_0
    const-string p1, "negative size: "

    .line 44
    .line 45
    invoke-static {p0, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const/4 p0, 0x0

    .line 53
    throw p0

    .line 54
    :cond_1
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 4

    .line 1
    iget-byte v0, p0, Lx3;->a:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object v2, p0, Lx3;->b:Ljava/lang/Object;

    .line 5
    .line 6
    packed-switch v0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    move-object v0, p2

    .line 10
    check-cast v0, Lth;

    .line 11
    .line 12
    iget-object v0, v0, Lth;->a:Lld1;

    .line 13
    .line 14
    invoke-virtual {v0}, Lld1;->getResizeOptions()Lce2;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    const/4 v2, 0x1

    .line 19
    const/4 v3, 0x0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    check-cast p1, Ldh;

    .line 23
    .line 24
    invoke-virtual {p1, v2, v3}, Ldh;->e(ILjava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-virtual {p0, v1, p1, p2}, Lx3;->c(ILy50;Li62;)Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-nez p0, :cond_1

    .line 33
    .line 34
    check-cast p1, Ldh;

    .line 35
    .line 36
    invoke-virtual {p1, v2, v3}, Ldh;->e(ILjava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    :cond_1
    :goto_0
    return-void

    .line 40
    :pswitch_0
    new-instance p0, Lw3;

    .line 41
    .line 42
    const/4 v0, 0x3

    .line 43
    invoke-direct {p0, p1, v0}, Lw3;-><init>(Ly50;B)V

    .line 44
    .line 45
    .line 46
    check-cast v2, Lh62;

    .line 47
    .line 48
    invoke-interface {v2, p0, p2}, Lh62;->a(Ly50;Li62;)V

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :pswitch_1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    check-cast v2, Lh62;

    .line 59
    .line 60
    new-instance p0, Lw3;

    .line 61
    .line 62
    const/4 v0, 0x2

    .line 63
    invoke-direct {p0, p1, v0}, Lw3;-><init>(Ly50;B)V

    .line 64
    .line 65
    .line 66
    invoke-interface {v2, p0, p2}, Lh62;->a(Ly50;Li62;)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :pswitch_2
    check-cast v2, Lh62;

    .line 71
    .line 72
    new-instance p0, Lw3;

    .line 73
    .line 74
    invoke-direct {p0, p1, v1}, Lw3;-><init>(Ly50;B)V

    .line 75
    .line 76
    .line 77
    invoke-interface {v2, p0, p2}, Lh62;->a(Ly50;Li62;)V

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final c(ILy50;Li62;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lx3;->b:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, [Lix2;

    .line 4
    .line 5
    move-object v1, p3

    .line 6
    check-cast v1, Lth;

    .line 7
    .line 8
    iget-object v1, v1, Lth;->a:Lld1;

    .line 9
    .line 10
    invoke-virtual {v1}, Lld1;->getResizeOptions()Lce2;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    :goto_0
    array-length v2, v0

    .line 15
    const/4 v3, -0x1

    .line 16
    if-ge p1, v2, :cond_0

    .line 17
    .line 18
    aget-object v2, v0, p1

    .line 19
    .line 20
    invoke-interface {v2, v1}, Lix2;->b(Lce2;)Z

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    if-nez v2, :cond_1

    .line 25
    .line 26
    add-int/lit8 p1, p1, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    move p1, v3

    .line 30
    :cond_1
    if-ne p1, v3, :cond_2

    .line 31
    .line 32
    const/4 p0, 0x0

    .line 33
    return p0

    .line 34
    :cond_2
    aget-object v0, v0, p1

    .line 35
    .line 36
    new-instance v1, Lhx2;

    .line 37
    .line 38
    invoke-direct {v1, p0, p2, p3, p1}, Lhx2;-><init>(Lx3;Ly50;Li62;I)V

    .line 39
    .line 40
    .line 41
    invoke-interface {v0, v1, p3}, Lh62;->a(Ly50;Li62;)V

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x1

    .line 45
    return p0
.end method
