.class public abstract Lzu3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Landroid/util/Size;ILjava/lang/String;Lhw1;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)Lw02;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lhw1;->e0:Lhw1;

    .line 5
    .line 6
    if-eq p3, v0, :cond_3

    .line 7
    .line 8
    sget-object v0, Lhw1;->d0:Lhw1;

    .line 9
    .line 10
    if-eq p3, v0, :cond_3

    .line 11
    .line 12
    sget-object v0, Lhw1;->g0:Lhw1;

    .line 13
    .line 14
    if-eq p3, v0, :cond_0

    .line 15
    .line 16
    sget-object v0, Lhw1;->h0:Lhw1;

    .line 17
    .line 18
    if-ne p3, v0, :cond_1

    .line 19
    .line 20
    :cond_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 21
    .line 22
    const/16 v1, 0x23

    .line 23
    .line 24
    if-ge v0, v1, :cond_3

    .line 25
    .line 26
    :cond_1
    sget-object v0, Lhw1;->c0:Lhw1;

    .line 27
    .line 28
    if-ne p3, v0, :cond_2

    .line 29
    .line 30
    new-instance v1, Lv02;

    .line 31
    .line 32
    move-object v2, p0

    .line 33
    move v3, p1

    .line 34
    move-object v4, p2

    .line 35
    move-object v5, p4

    .line 36
    move-object/from16 v6, p5

    .line 37
    .line 38
    move-object/from16 v7, p6

    .line 39
    .line 40
    move-object/from16 v8, p7

    .line 41
    .line 42
    move-object/from16 v9, p8

    .line 43
    .line 44
    move-object/from16 v10, p9

    .line 45
    .line 46
    invoke-direct/range {v1 .. v10}, Lw02;-><init>(Landroid/util/Size;ILjava/lang/String;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)V

    .line 47
    .line 48
    .line 49
    return-object v1

    .line 50
    :cond_2
    const-string p0, "Check failed."

    .line 51
    .line 52
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    const/4 p0, 0x0

    .line 56
    return-object p0

    .line 57
    :cond_3
    new-instance v0, Lu02;

    .line 58
    .line 59
    move-object v1, p0

    .line 60
    move v2, p1

    .line 61
    move-object v3, p2

    .line 62
    move-object v4, p3

    .line 63
    move-object v5, p4

    .line 64
    move-object/from16 v6, p5

    .line 65
    .line 66
    move-object/from16 v7, p6

    .line 67
    .line 68
    move-object/from16 v8, p7

    .line 69
    .line 70
    move-object/from16 v9, p8

    .line 71
    .line 72
    move-object/from16 v10, p9

    .line 73
    .line 74
    invoke-direct/range {v0 .. v10}, Lu02;-><init>(Landroid/util/Size;ILjava/lang/String;Lhw1;Ly02;Lc12;Lx02;La12;Lb12;Ljava/util/List;)V

    .line 75
    .line 76
    .line 77
    return-object v0
.end method

.method public static final b(Lab;Ljava/lang/Object;I)I
    .locals 4

    .line 1
    iget v0, p0, Lab;->Y:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 p0, -0x1

    .line 6
    return p0

    .line 7
    :cond_0
    :try_start_0
    iget-object v1, p0, Lab;->W:[I

    .line 8
    .line 9
    invoke-static {v0, p2, v1}, Lag1;->c(II[I)I

    .line 10
    .line 11
    .line 12
    move-result v1
    :try_end_0
    .catch Ljava/lang/IndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    if-ltz v1, :cond_1

    .line 14
    .line 15
    iget-object v2, p0, Lab;->X:[Ljava/lang/Object;

    .line 16
    .line 17
    aget-object v2, v2, v1

    .line 18
    .line 19
    invoke-static {p1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_2

    .line 24
    .line 25
    :cond_1
    return v1

    .line 26
    :cond_2
    add-int/lit8 v2, v1, 0x1

    .line 27
    .line 28
    :goto_0
    if-ge v2, v0, :cond_4

    .line 29
    .line 30
    iget-object v3, p0, Lab;->W:[I

    .line 31
    .line 32
    aget v3, v3, v2

    .line 33
    .line 34
    if-ne v3, p2, :cond_4

    .line 35
    .line 36
    iget-object v3, p0, Lab;->X:[Ljava/lang/Object;

    .line 37
    .line 38
    aget-object v3, v3, v2

    .line 39
    .line 40
    invoke-static {p1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    if-eqz v3, :cond_3

    .line 45
    .line 46
    return v2

    .line 47
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_4
    add-int/lit8 v1, v1, -0x1

    .line 51
    .line 52
    :goto_1
    if-ltz v1, :cond_6

    .line 53
    .line 54
    iget-object v0, p0, Lab;->W:[I

    .line 55
    .line 56
    aget v0, v0, v1

    .line 57
    .line 58
    if-ne v0, p2, :cond_6

    .line 59
    .line 60
    iget-object v0, p0, Lab;->X:[Ljava/lang/Object;

    .line 61
    .line 62
    aget-object v0, v0, v1

    .line 63
    .line 64
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    if-eqz v0, :cond_5

    .line 69
    .line 70
    return v1

    .line 71
    :cond_5
    add-int/lit8 v1, v1, -0x1

    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_6
    not-int p0, v2

    .line 75
    return p0

    .line 76
    :catch_0
    new-instance p0, Ljava/util/ConcurrentModificationException;

    .line 77
    .line 78
    invoke-direct {p0}, Ljava/util/ConcurrentModificationException;-><init>()V

    .line 79
    .line 80
    .line 81
    throw p0
.end method
