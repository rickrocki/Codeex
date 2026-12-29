.class public abstract Ld04;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lje;Landroid/util/Size;Landroid/util/Range;)Lje;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget v0, p0, Lje;->c:I

    .line 11
    .line 12
    iget v1, p0, Lje;->h:I

    .line 13
    .line 14
    iget v3, p0, Lje;->d:I

    .line 15
    .line 16
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 17
    .line 18
    .line 19
    move-result v5

    .line 20
    iget v6, p0, Lje;->e:I

    .line 21
    .line 22
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 23
    .line 24
    .line 25
    move-result v7

    .line 26
    iget v8, p0, Lje;->f:I

    .line 27
    .line 28
    move v2, v1

    .line 29
    move v4, v3

    .line 30
    invoke-static/range {v0 .. v8}, Lm53;->c(IIIIIIIII)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {p2, v0}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    check-cast p2, Ljava/lang/Number;

    .line 46
    .line 47
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    iget v1, p0, Lje;->a:I

    .line 52
    .line 53
    iget-object v2, p0, Lje;->b:Ljava/lang/String;

    .line 54
    .line 55
    iget v4, p0, Lje;->d:I

    .line 56
    .line 57
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 58
    .line 59
    .line 60
    move-result v5

    .line 61
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 62
    .line 63
    .line 64
    move-result v6

    .line 65
    iget v7, p0, Lje;->g:I

    .line 66
    .line 67
    iget v8, p0, Lje;->h:I

    .line 68
    .line 69
    iget v9, p0, Lje;->i:I

    .line 70
    .line 71
    iget v10, p0, Lje;->j:I

    .line 72
    .line 73
    new-instance v0, Lje;

    .line 74
    .line 75
    invoke-direct/range {v0 .. v10}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 76
    .line 77
    .line 78
    return-object v0
.end method

.method public static b(II)I
    .locals 1

    .line 1
    if-ltz p1, :cond_2

    .line 2
    .line 3
    shr-int/lit8 v0, p0, 0x1

    .line 4
    .line 5
    add-int/2addr p0, v0

    .line 6
    add-int/lit8 p0, p0, 0x1

    .line 7
    .line 8
    if-ge p0, p1, :cond_0

    .line 9
    .line 10
    add-int/lit8 p1, p1, -0x1

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->highestOneBit(I)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    shl-int/lit8 p0, p0, 0x1

    .line 17
    .line 18
    :cond_0
    if-gez p0, :cond_1

    .line 19
    .line 20
    const p0, 0x7fffffff

    .line 21
    .line 22
    .line 23
    :cond_1
    return p0

    .line 24
    :cond_2
    const-string p0, "cannot store more than MAX_VALUE elements"

    .line 25
    .line 26
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    return p0
.end method
