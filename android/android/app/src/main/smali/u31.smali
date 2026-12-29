.class public abstract Lu31;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# instance fields
.field public final W:Lvv0;

.field public X:Z

.field public final synthetic Y:Lz31;


# direct methods
.method public constructor <init>(Lz31;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lu31;->Y:Lz31;

    .line 5
    .line 6
    new-instance v0, Lvv0;

    .line 7
    .line 8
    iget-object p1, p1, Lz31;->f:Lfb2;

    .line 9
    .line 10
    iget-object p1, p1, Lfb2;->W:Lsn2;

    .line 11
    .line 12
    invoke-interface {p1}, Lsn2;->timeout()Llx2;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-direct {v0, p1}, Lvv0;-><init>(Llx2;)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lu31;->W:Lvv0;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final d()V
    .locals 4

    .line 1
    iget-object v0, p0, Lu31;->Y:Lz31;

    .line 2
    .line 3
    iget-byte v1, v0, Lz31;->a:B

    .line 4
    .line 5
    const/4 v2, 0x6

    .line 6
    if-ne v1, v2, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    const/4 v3, 0x5

    .line 10
    if-ne v1, v3, :cond_1

    .line 11
    .line 12
    iget-object p0, p0, Lu31;->W:Lvv0;

    .line 13
    .line 14
    iget-object v1, p0, Lvv0;->e:Llx2;

    .line 15
    .line 16
    sget-object v3, Llx2;->d:Lkx2;

    .line 17
    .line 18
    iput-object v3, p0, Lvv0;->e:Llx2;

    .line 19
    .line 20
    invoke-virtual {v1}, Llx2;->a()Llx2;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v1}, Llx2;->b()Llx2;

    .line 24
    .line 25
    .line 26
    iput-byte v2, v0, Lz31;->a:B

    .line 27
    .line 28
    return-void

    .line 29
    :cond_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 30
    .line 31
    iget-byte v0, v0, Lz31;->a:B

    .line 32
    .line 33
    new-instance v1, Ljava/lang/StringBuilder;

    .line 34
    .line 35
    const-string v2, "state: "

    .line 36
    .line 37
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw p0
.end method

.method public read(Luk;J)J
    .locals 2

    .line 1
    iget-object v0, p0, Lu31;->Y:Lz31;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    :try_start_0
    iget-object v1, v0, Lz31;->f:Lfb2;

    .line 7
    .line 8
    invoke-virtual {v1, p1, p2, p3}, Lfb2;->read(Luk;J)J

    .line 9
    .line 10
    .line 11
    move-result-wide p0
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    return-wide p0

    .line 13
    :catch_0
    move-exception p1

    .line 14
    iget-object p2, v0, Lz31;->e:Lnb2;

    .line 15
    .line 16
    invoke-virtual {p2}, Lnb2;->k()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lu31;->d()V

    .line 20
    .line 21
    .line 22
    throw p1
.end method

.method public final timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Lu31;->W:Lvv0;

    .line 2
    .line 3
    return-object p0
.end method
