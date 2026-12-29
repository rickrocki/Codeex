.class public final Lh7;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:Lmj3;

.field public final c:Lv6;

.field public final d:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lmj3;Lv6;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh7;->b:Lmj3;

    .line 5
    .line 6
    iput-object p2, p0, Lh7;->c:Lv6;

    .line 7
    .line 8
    iput-object p3, p0, Lh7;->d:Ljava/lang/String;

    .line 9
    .line 10
    filled-new-array {p1, p2, p3}, [Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-static {p1}, Ljava/util/Arrays;->hashCode([Ljava/lang/Object;)I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    iput p1, p0, Lh7;->a:I

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    if-eq p1, p0, :cond_0

    .line 4
    .line 5
    instance-of v0, p1, Lh7;

    .line 6
    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    check-cast p1, Lh7;

    .line 10
    .line 11
    iget-object v0, p0, Lh7;->b:Lmj3;

    .line 12
    .line 13
    iget-object v1, p1, Lh7;->b:Lmj3;

    .line 14
    .line 15
    invoke-static {v0, v1}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object v0, p0, Lh7;->c:Lv6;

    .line 22
    .line 23
    iget-object v1, p1, Lh7;->c:Lv6;

    .line 24
    .line 25
    invoke-static {v0, v1}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    iget-object p0, p0, Lh7;->d:Ljava/lang/String;

    .line 32
    .line 33
    iget-object p1, p1, Lh7;->d:Ljava/lang/String;

    .line 34
    .line 35
    invoke-static {p0, p1}, Lnd3;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_1

    .line 40
    .line 41
    :cond_0
    const/4 p0, 0x1

    .line 42
    return p0

    .line 43
    :cond_1
    const/4 p0, 0x0

    .line 44
    return p0
.end method

.method public final hashCode()I
    .locals 0

    .line 1
    iget p0, p0, Lh7;->a:I

    .line 2
    .line 3
    return p0
.end method
