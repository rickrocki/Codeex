.class public Lbh1;
.super Loh1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final Z:Z


# direct methods
.method public constructor <init>(Lzg1;)V
    .locals 6

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Loh1;-><init>(Z)V

    .line 3
    .line 4
    .line 5
    invoke-virtual {p0, p1}, Loh1;->P(Lzg1;)V

    .line 6
    .line 7
    .line 8
    sget-object p1, Lfb;->a:Lsun/misc/Unsafe;

    .line 9
    .line 10
    sget-wide v1, Loh1;->W:J

    .line 11
    .line 12
    invoke-virtual {p1, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    check-cast p1, Lu00;

    .line 17
    .line 18
    instance-of v3, p1, Lv00;

    .line 19
    .line 20
    const/4 v4, 0x0

    .line 21
    if-eqz v3, :cond_0

    .line 22
    .line 23
    check-cast p1, Lv00;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    move-object p1, v4

    .line 27
    :goto_0
    const/4 v3, 0x0

    .line 28
    if-eqz p1, :cond_2

    .line 29
    .line 30
    invoke-virtual {p1}, Lch1;->k()Loh1;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    :goto_1
    invoke-virtual {p1}, Loh1;->C()Z

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    if-nez v5, :cond_3

    .line 39
    .line 40
    sget-object v5, Lfb;->a:Lsun/misc/Unsafe;

    .line 41
    .line 42
    invoke-virtual {v5, p1, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, Lu00;

    .line 47
    .line 48
    instance-of v5, p1, Lv00;

    .line 49
    .line 50
    if-eqz v5, :cond_1

    .line 51
    .line 52
    check-cast p1, Lv00;

    .line 53
    .line 54
    goto :goto_2

    .line 55
    :cond_1
    move-object p1, v4

    .line 56
    :goto_2
    if-eqz p1, :cond_2

    .line 57
    .line 58
    invoke-virtual {p1}, Lch1;->k()Loh1;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    goto :goto_1

    .line 63
    :cond_2
    move v0, v3

    .line 64
    :cond_3
    iput-boolean v0, p0, Lbh1;->Z:Z

    .line 65
    .line 66
    return-void
.end method


# virtual methods
.method public final C()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lbh1;->Z:Z

    .line 2
    .line 3
    return p0
.end method

.method public final H()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method
