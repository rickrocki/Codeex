.class public final Lul1;
.super Lk;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ltl1;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    sget-object v0, Lpq2;->a:Lpq2;

    .line 2
    .line 3
    sget-object v0, Lki1;->a:Lki1;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    new-instance v0, Ltl1;

    .line 9
    .line 10
    sget-object v1, Lpq2;->b:Lo52;

    .line 11
    .line 12
    sget-object v2, Lki1;->b:Lbk2;

    .line 13
    .line 14
    invoke-direct {v0, v1, v2}, Ltl1;-><init>(Lak2;Lak2;)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lul1;->a:Ltl1;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/Object;
    .locals 0

    .line 1
    new-instance p0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final b(Ljava/lang/Object;)I
    .locals 0

    .line 1
    check-cast p1, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/util/AbstractMap;->size()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    shl-int/lit8 p0, p0, 0x1

    .line 11
    .line 12
    return p0
.end method

.method public final d(Lq40;ILjava/lang/Object;)V
    .locals 4

    .line 1
    check-cast p3, Ljava/util/Map;

    .line 2
    .line 3
    sget-object v0, Lki1;->a:Lki1;

    .line 4
    .line 5
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-object v1, Lpq2;->a:Lpq2;

    .line 9
    .line 10
    iget-object p0, p0, Lul1;->a:Ltl1;

    .line 11
    .line 12
    invoke-static {p1, p0, p2, v1}, Ljy3;->b(Lq40;Lak2;ILrj1;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-interface {p1, p0}, Lq40;->e(Lak2;)I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    add-int/lit8 v3, p2, 0x1

    .line 21
    .line 22
    if-ne v2, v3, :cond_1

    .line 23
    .line 24
    invoke-interface {p3, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    if-eqz p2, :cond_0

    .line 29
    .line 30
    sget-object p2, Lki1;->b:Lbk2;

    .line 31
    .line 32
    iget-object p2, p2, Lbk2;->b:Lmx3;

    .line 33
    .line 34
    instance-of p2, p2, Ln52;

    .line 35
    .line 36
    if-nez p2, :cond_0

    .line 37
    .line 38
    invoke-static {p3, v1}, Lfp1;->a(Ljava/util/Map;Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    invoke-interface {p1, p0, v2, v0, p2}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    invoke-static {p1, p0, v2, v0}, Ljy3;->b(Lq40;Lak2;ILrj1;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    :goto_0
    invoke-interface {p3, v1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_1
    const-string p0, "Value must follow key in a map, index for key: "

    .line 56
    .line 57
    const-string p1, ", returned index for value: "

    .line 58
    .line 59
    invoke-static {p2, v2, p0, p1}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    :goto_1
    return-void
.end method

.method public final e(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    const/4 p0, 0x0

    throw p0
.end method

.method public final f(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    return-object p1
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    iget-object p0, p0, Lul1;->a:Ltl1;

    .line 2
    .line 3
    return-object p0
.end method
