.class public abstract Lxu3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Double;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p1, Lsg1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object p4

    .line 6
    :cond_0
    instance-of p4, p1, Ljava/lang/Double;

    .line 7
    .line 8
    const/4 v0, 0x5

    .line 9
    const-string v1, " value is invalid."

    .line 10
    .line 11
    if-eqz p4, :cond_2

    .line 12
    .line 13
    move-object p4, p1

    .line 14
    check-cast p4, Ljava/lang/Double;

    .line 15
    .line 16
    invoke-virtual {p4}, Ljava/lang/Double;->doubleValue()D

    .line 17
    .line 18
    .line 19
    move-result-wide v2

    .line 20
    invoke-static {v2, v3}, Ljava/lang/Double;->isNaN(D)Z

    .line 21
    .line 22
    .line 23
    move-result p4

    .line 24
    if-nez p4, :cond_1

    .line 25
    .line 26
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 27
    .line 28
    .line 29
    move-result-wide p3

    .line 30
    cmpl-double p3, v2, p3

    .line 31
    .line 32
    if-gtz p3, :cond_1

    .line 33
    .line 34
    check-cast p2, Ljava/lang/Double;

    .line 35
    .line 36
    invoke-virtual {p2}, Ljava/lang/Double;->doubleValue()D

    .line 37
    .line 38
    .line 39
    move-result-wide p2

    .line 40
    cmpg-double p2, v2, p2

    .line 41
    .line 42
    if-ltz p2, :cond_1

    .line 43
    .line 44
    return-object p1

    .line 45
    :cond_1
    new-instance p1, Ljr;

    .line 46
    .line 47
    invoke-virtual {p0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-direct {p1, p0, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 52
    .line 53
    .line 54
    throw p1

    .line 55
    :cond_2
    new-instance p1, Ljr;

    .line 56
    .line 57
    invoke-virtual {p0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-direct {p1, p0, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 62
    .line 63
    .line 64
    throw p1
.end method

.method public static b(Ljava/util/Map;Ljava/lang/String;ILjava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    check-cast p0, Ljava/util/Map;

    .line 2
    .line 3
    invoke-static {p1, p0}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    instance-of p1, p0, Lsg1;

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    return-object p4

    .line 12
    :cond_0
    instance-of p1, p0, Lrg1;

    .line 13
    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    const-string p0, ""

    .line 17
    .line 18
    :cond_1
    const/4 p1, 0x1

    .line 19
    const/4 p4, 0x5

    .line 20
    if-ne p2, p1, :cond_2

    .line 21
    .line 22
    instance-of p1, p0, Ljava/lang/Boolean;

    .line 23
    .line 24
    if-nez p1, :cond_2

    .line 25
    .line 26
    new-instance p0, Ljr;

    .line 27
    .line 28
    const-string p1, "Boolean option expected but not found"

    .line 29
    .line 30
    invoke-direct {p0, p1, p4}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 31
    .line 32
    .line 33
    throw p0

    .line 34
    :cond_2
    const/4 p1, 0x2

    .line 35
    const-string v0, "String option expected but not found"

    .line 36
    .line 37
    if-ne p2, p1, :cond_3

    .line 38
    .line 39
    instance-of p1, p0, Ljava/lang/String;

    .line 40
    .line 41
    if-nez p1, :cond_3

    .line 42
    .line 43
    new-instance p0, Ljr;

    .line 44
    .line 45
    invoke-direct {p0, v0, p4}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 46
    .line 47
    .line 48
    throw p0

    .line 49
    :cond_3
    instance-of p1, p3, Lsg1;

    .line 50
    .line 51
    if-nez p1, :cond_5

    .line 52
    .line 53
    check-cast p3, [Ljava/lang/Object;

    .line 54
    .line 55
    invoke-static {p3}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    invoke-interface {p1, p0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    if-eqz p1, :cond_4

    .line 64
    .line 65
    return-object p0

    .line 66
    :cond_4
    new-instance p0, Ljr;

    .line 67
    .line 68
    invoke-direct {p0, v0, p4}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 69
    .line 70
    .line 71
    throw p0

    .line 72
    :cond_5
    return-object p0
.end method

.method public static c(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    invoke-static {}, Lje2;->c()Lje2;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0, p0, p1}, Lje2;->d(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public static d(Ljava/lang/Class;Ljava/lang/Object;)Ljava/lang/Enum;
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    instance-of v1, p1, Lsg1;

    .line 3
    .line 4
    if-eqz v1, :cond_0

    .line 5
    .line 6
    const-string p1, "UNDEFINED"

    .line 7
    .line 8
    invoke-static {p0, p1}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :cond_0
    instance-of v1, p1, Lrg1;

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    return-object v0

    .line 18
    :cond_1
    check-cast p1, Ljava/lang/String;

    .line 19
    .line 20
    const-string v1, "2-digit"

    .line 21
    .line 22
    invoke-virtual {p1, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    const-string p1, "DIGIT2"

    .line 29
    .line 30
    invoke-static {p0, p1}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :cond_2
    invoke-virtual {p0}, Ljava/lang/Class;->getEnumConstants()[Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    check-cast p0, [Ljava/lang/Enum;

    .line 40
    .line 41
    array-length v1, p0

    .line 42
    const/4 v2, 0x0

    .line 43
    :goto_0
    if-ge v2, v1, :cond_4

    .line 44
    .line 45
    aget-object v3, p0, v2

    .line 46
    .line 47
    invoke-virtual {v3}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v4

    .line 51
    invoke-virtual {v4, p1}, Ljava/lang/String;->compareToIgnoreCase(Ljava/lang/String;)I

    .line 52
    .line 53
    .line 54
    move-result v4
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 55
    if-nez v4, :cond_3

    .line 56
    .line 57
    return-object v3

    .line 58
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :catch_0
    :cond_4
    return-object v0
.end method
