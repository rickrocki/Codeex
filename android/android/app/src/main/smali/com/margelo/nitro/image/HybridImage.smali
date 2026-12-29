.class public final Lcom/margelo/nitro/image/HybridImage;
.super Lcom/margelo/nitro/image/HybridImageSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final bitmap:Landroid/graphics/Bitmap;


# direct methods
.method public constructor <init>(Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageSpec;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public crop(DDDD)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 18

    .line 1
    move-wide/from16 v0, p1

    .line 2
    .line 3
    move-wide/from16 v2, p3

    .line 4
    .line 5
    move-wide/from16 v4, p5

    .line 6
    .line 7
    move-wide/from16 v6, p7

    .line 8
    .line 9
    sub-double v8, v4, v0

    .line 10
    .line 11
    sub-double v10, v6, v2

    .line 12
    .line 13
    const-wide/16 v12, 0x0

    .line 14
    .line 15
    cmpg-double v14, v8, v12

    .line 16
    .line 17
    const-string v15, ")"

    .line 18
    .line 19
    move-wide/from16 v16, v12

    .line 20
    .line 21
    const-string v12, " = "

    .line 22
    .line 23
    if-ltz v14, :cond_1

    .line 24
    .line 25
    cmpg-double v4, v10, v16

    .line 26
    .line 27
    if-ltz v4, :cond_0

    .line 28
    .line 29
    move-object/from16 v4, p0

    .line 30
    .line 31
    iget-object v4, v4, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 32
    .line 33
    double-to-int v0, v0

    .line 34
    double-to-int v1, v2

    .line 35
    double-to-int v2, v8

    .line 36
    double-to-int v3, v10

    .line 37
    invoke-static {v4, v0, v1, v2, v3}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIII)Landroid/graphics/Bitmap;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    new-instance v1, Lcom/margelo/nitro/image/HybridImage;

    .line 45
    .line 46
    invoke-direct {v1, v0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 47
    .line 48
    .line 49
    return-object v1

    .line 50
    :cond_0
    new-instance v0, Ljava/lang/Error;

    .line 51
    .line 52
    const-string v1, "Height cannot be less than 0! (startY: "

    .line 53
    .line 54
    const-string v4, " - endY: "

    .line 55
    .line 56
    invoke-static {v2, v3, v1, v4}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-virtual {v1, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v1, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v1, v10, v11}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    invoke-direct {v0, v1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    throw v0

    .line 80
    :cond_1
    new-instance v2, Ljava/lang/Error;

    .line 81
    .line 82
    const-string v3, "Width cannot be less than 0! (startX: "

    .line 83
    .line 84
    const-string v6, " - endX: "

    .line 85
    .line 86
    invoke-static {v0, v1, v3, v6}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v0, v8, v9}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    invoke-direct {v2, v0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    throw v2
.end method

.method public cropAsync(DDDD)Lcom/margelo/nitro/core/Promise;
    .locals 12
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDDD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lk71;

    .line 4
    .line 5
    const/4 v11, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-wide v3, p1

    .line 8
    move-wide v5, p3

    .line 9
    move-wide/from16 v7, p5

    .line 10
    .line 11
    move-wide/from16 v9, p7

    .line 12
    .line 13
    invoke-direct/range {v1 .. v11}, Lk71;-><init>(Lcom/margelo/nitro/image/HybridImage;DDDDLq60;)V

    .line 14
    .line 15
    .line 16
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public dispose()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->recycle()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getBitmap()Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    return-object p0
.end method

.method public getHeight()D
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-double v0, p0

    .line 8
    return-wide v0
.end method

.method public getMemorySize()J
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getAllocationByteCount()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-long v0, p0

    .line 8
    return-wide v0
.end method

.method public getWidth()D
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-double v0, p0

    .line 8
    return-wide v0
.end method

.method public mirrorHorizontally()Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 7

    .line 1
    new-instance v5, Landroid/graphics/Matrix;

    .line 2
    .line 3
    invoke-direct {v5}, Landroid/graphics/Matrix;-><init>()V

    .line 4
    .line 5
    .line 6
    const/high16 v0, -0x40800000    # -1.0f

    .line 7
    .line 8
    const/high16 v1, 0x3f800000    # 1.0f

    .line 9
    .line 10
    invoke-virtual {v5, v0, v1}, Landroid/graphics/Matrix;->preScale(FF)Z

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    const/4 v6, 0x0

    .line 26
    const/4 v1, 0x0

    .line 27
    const/4 v2, 0x0

    .line 28
    invoke-static/range {v0 .. v6}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    new-instance v0, Lcom/margelo/nitro/image/HybridImage;

    .line 36
    .line 37
    invoke-direct {v0, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 38
    .line 39
    .line 40
    return-object v0
.end method

.method public mirrorHorizontallyAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Ll71;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Ll71;-><init>(Lcom/margelo/nitro/image/HybridImage;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public renderInto(Lcom/margelo/nitro/image/HybridImageSpec;DDDD)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    instance-of v0, p1, Lcom/margelo/nitro/image/HybridImage;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    move-object v0, p1

    .line 10
    check-cast v0, Lcom/margelo/nitro/image/HybridImage;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v0, v1

    .line 14
    :goto_0
    if-eqz v0, :cond_3

    .line 15
    .line 16
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->isMutable()Z

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    if-eqz p1, :cond_2

    .line 29
    .line 30
    invoke-static {}, Lk90;->e()Landroid/graphics/Bitmap$Config;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    if-ne p1, v2, :cond_1

    .line 35
    .line 36
    sget-object p1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 37
    .line 38
    :cond_1
    const/4 v2, 0x1

    .line 39
    invoke-virtual {p0, p1, v2}, Landroid/graphics/Bitmap;->copy(Landroid/graphics/Bitmap$Config;Z)Landroid/graphics/Bitmap;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    new-instance p1, Landroid/graphics/Canvas;

    .line 47
    .line 48
    invoke-direct {p1, p0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 49
    .line 50
    .line 51
    new-instance v2, Landroid/graphics/Rect;

    .line 52
    .line 53
    double-to-int p2, p2

    .line 54
    double-to-int p3, p4

    .line 55
    double-to-int p4, p6

    .line 56
    double-to-int p5, p8

    .line 57
    invoke-direct {v2, p2, p3, p4, p5}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 58
    .line 59
    .line 60
    iget-object p2, v0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 61
    .line 62
    invoke-static {p2}, Ltv3;->b(Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;

    .line 63
    .line 64
    .line 65
    move-result-object p2

    .line 66
    invoke-virtual {p1, p2, v1, v2, v1}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Rect;Landroid/graphics/Rect;Landroid/graphics/Paint;)V

    .line 67
    .line 68
    .line 69
    new-instance p1, Lcom/margelo/nitro/image/HybridImage;

    .line 70
    .line 71
    invoke-direct {p1, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 72
    .line 73
    .line 74
    return-object p1

    .line 75
    :cond_2
    new-instance p1, Ljava/lang/Error;

    .line 76
    .line 77
    new-instance p2, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    const-string p3, "Failed to get Bitmap\'s format! "

    .line 80
    .line 81
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    invoke-direct {p1, p0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    throw p1

    .line 95
    :cond_3
    const-string p0, "The image ("

    .line 96
    .line 97
    const-string p2, ") is not a `HybridImage`!"

    .line 98
    .line 99
    invoke-static {p1, p2, p0}, Lw41;->j(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    return-object v1
.end method

.method public renderIntoAsync(Lcom/margelo/nitro/image/HybridImageSpec;DDDD)Lcom/margelo/nitro/core/Promise;
    .locals 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            "DDDD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Lm71;

    .line 7
    .line 8
    const/4 v12, 0x0

    .line 9
    move-object v2, p0

    .line 10
    move-object v3, p1

    .line 11
    move-wide v4, p2

    .line 12
    move-wide/from16 v6, p4

    .line 13
    .line 14
    move-wide/from16 v8, p6

    .line 15
    .line 16
    move-wide/from16 v10, p8

    .line 17
    .line 18
    invoke-direct/range {v1 .. v12}, Lm71;-><init>(Lcom/margelo/nitro/image/HybridImage;Lcom/margelo/nitro/image/HybridImageSpec;DDDDLq60;)V

    .line 19
    .line 20
    .line 21
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.method public resize(DD)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 4

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmpg-double v2, p1, v0

    .line 4
    .line 5
    const-string v3, ")"

    .line 6
    .line 7
    if-ltz v2, :cond_1

    .line 8
    .line 9
    cmpg-double v0, p3, v0

    .line 10
    .line 11
    if-ltz v0, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 14
    .line 15
    double-to-int p1, p1

    .line 16
    double-to-int p2, p3

    .line 17
    const/4 p3, 0x1

    .line 18
    invoke-static {p0, p1, p2, p3}, Landroid/graphics/Bitmap;->createScaledBitmap(Landroid/graphics/Bitmap;IIZ)Landroid/graphics/Bitmap;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    new-instance p1, Lcom/margelo/nitro/image/HybridImage;

    .line 23
    .line 24
    invoke-direct {p1, p0}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 25
    .line 26
    .line 27
    return-object p1

    .line 28
    :cond_0
    new-instance p0, Ljava/lang/Error;

    .line 29
    .line 30
    new-instance p1, Ljava/lang/StringBuilder;

    .line 31
    .line 32
    const-string p2, "Height cannot be less than 0! (height: "

    .line 33
    .line 34
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1, p3, p4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw p0

    .line 51
    :cond_1
    new-instance p0, Ljava/lang/Error;

    .line 52
    .line 53
    new-instance p3, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    const-string p4, "Width cannot be less than 0! (width: "

    .line 56
    .line 57
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p3, p1, p2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {p3, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    throw p0
.end method

.method public resizeAsync(DD)Lcom/margelo/nitro/core/Promise;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Ln71;

    .line 4
    .line 5
    const/4 v7, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-wide v3, p1

    .line 8
    move-wide v5, p3

    .line 9
    invoke-direct/range {v1 .. v7}, Ln71;-><init>(Lcom/margelo/nitro/image/HybridImage;DDLq60;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public rotate(DLjava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-static {p0}, Ltv3;->b(Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    new-instance p3, Landroid/graphics/Matrix;

    .line 8
    .line 9
    invoke-direct {p3}, Landroid/graphics/Matrix;-><init>()V

    .line 10
    .line 11
    .line 12
    double-to-float p1, p1

    .line 13
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    int-to-float p2, p2

    .line 18
    const/high16 v0, 0x40000000    # 2.0f

    .line 19
    .line 20
    div-float/2addr p2, v0

    .line 21
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    int-to-float v1, v1

    .line 26
    div-float/2addr v1, v0

    .line 27
    invoke-virtual {p3, p1, p2, v1}, Landroid/graphics/Matrix;->setRotate(FFF)V

    .line 28
    .line 29
    .line 30
    new-instance p1, Landroid/graphics/RectF;

    .line 31
    .line 32
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 33
    .line 34
    .line 35
    move-result p2

    .line 36
    int-to-float p2, p2

    .line 37
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    int-to-float v0, v0

    .line 42
    const/4 v1, 0x0

    .line 43
    invoke-direct {p1, v1, v1, p2, v0}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p3, p1}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 47
    .line 48
    .line 49
    iget p2, p1, Landroid/graphics/RectF;->left:F

    .line 50
    .line 51
    neg-float p2, p2

    .line 52
    iget v0, p1, Landroid/graphics/RectF;->top:F

    .line 53
    .line 54
    neg-float v0, v0

    .line 55
    invoke-virtual {p3, p2, v0}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 56
    .line 57
    .line 58
    invoke-virtual {p1}, Landroid/graphics/RectF;->width()F

    .line 59
    .line 60
    .line 61
    move-result p2

    .line 62
    float-to-double v0, p2

    .line 63
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 64
    .line 65
    .line 66
    move-result-wide v0

    .line 67
    double-to-float p2, v0

    .line 68
    float-to-int p2, p2

    .line 69
    const/4 v0, 0x1

    .line 70
    if-ge p2, v0, :cond_0

    .line 71
    .line 72
    move p2, v0

    .line 73
    :cond_0
    invoke-virtual {p1}, Landroid/graphics/RectF;->height()F

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    float-to-double v1, p1

    .line 78
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 79
    .line 80
    .line 81
    move-result-wide v1

    .line 82
    double-to-float p1, v1

    .line 83
    float-to-int p1, p1

    .line 84
    if-lt p1, v0, :cond_1

    .line 85
    .line 86
    move v0, p1

    .line 87
    :cond_1
    sget-object p1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 88
    .line 89
    invoke-static {p2, v0, p1}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    new-instance p2, Landroid/graphics/Canvas;

    .line 94
    .line 95
    invoke-direct {p2, p1}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 96
    .line 97
    .line 98
    const/4 v0, 0x0

    .line 99
    invoke-virtual {p2, p0, p3, v0}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Matrix;Landroid/graphics/Paint;)V

    .line 100
    .line 101
    .line 102
    new-instance p0, Lcom/margelo/nitro/image/HybridImage;

    .line 103
    .line 104
    invoke-direct {p0, p1}, Lcom/margelo/nitro/image/HybridImage;-><init>(Landroid/graphics/Bitmap;)V

    .line 105
    .line 106
    .line 107
    return-object p0
.end method

.method public rotateAsync(DLjava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(D",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/HybridImageSpec;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lo71;

    .line 4
    .line 5
    const/4 v6, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-wide v3, p1

    .line 8
    move-object v5, p3

    .line 9
    invoke-direct/range {v1 .. v6}, Lo71;-><init>(Lcom/margelo/nitro/image/HybridImage;DLjava/lang/Boolean;Lq60;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public saveToFileAsync(Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ln13;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-eqz p3, :cond_0

    .line 8
    .line 9
    invoke-virtual {p3}, Ljava/lang/Double;->doubleValue()D

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    :goto_0
    move-wide v6, v0

    .line 14
    goto :goto_1

    .line 15
    :cond_0
    const-wide/high16 v0, 0x4059000000000000L    # 100.0

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :goto_1
    sget-object p3, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 19
    .line 20
    new-instance v2, Lp71;

    .line 21
    .line 22
    const/4 v8, 0x0

    .line 23
    move-object v3, p0

    .line 24
    move-object v4, p1

    .line 25
    move-object v5, p2

    .line 26
    invoke-direct/range {v2 .. v8}, Lp71;-><init>(Lcom/margelo/nitro/image/HybridImage;Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;DLq60;)V

    .line 27
    .line 28
    .line 29
    invoke-static {p3, v2}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public saveToTemporaryFileAsync(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Double;->doubleValue()D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    :goto_0
    move-wide v5, v0

    .line 11
    goto :goto_1

    .line 12
    :cond_0
    const-wide/high16 v0, 0x4059000000000000L    # 100.0

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :goto_1
    sget-object p2, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 16
    .line 17
    new-instance v2, Lo71;

    .line 18
    .line 19
    const/4 v7, 0x0

    .line 20
    move-object v4, p0

    .line 21
    move-object v3, p1

    .line 22
    invoke-direct/range {v2 .. v7}, Lo71;-><init>(Lcom/margelo/nitro/image/ImageFormat;Lcom/margelo/nitro/image/HybridImage;DLq60;)V

    .line 23
    .line 24
    .line 25
    invoke-static {p2, v2}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method public toEncodedImageData(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/image/EncodedImageData;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Double;->doubleValue()D

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const-wide/high16 v0, 0x4059000000000000L    # 100.0

    .line 12
    .line 13
    :goto_0
    iget-object p2, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 14
    .line 15
    double-to-int v0, v0

    .line 16
    const-string v1, "Failed to compress the Bitmap into EncodedImageData! (Format: "

    .line 17
    .line 18
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    const-string v3, ")"

    .line 23
    .line 24
    if-ltz v0, :cond_5

    .line 25
    .line 26
    const/16 v4, 0x64

    .line 27
    .line 28
    if-gt v0, v4, :cond_5

    .line 29
    .line 30
    sget-object v4, Lhj;->a:[I

    .line 31
    .line 32
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 33
    .line 34
    .line 35
    move-result v5

    .line 36
    aget v4, v4, v5

    .line 37
    .line 38
    const/4 v5, 0x1

    .line 39
    const/4 v6, 0x2

    .line 40
    if-eq v4, v5, :cond_3

    .line 41
    .line 42
    if-eq v4, v6, :cond_2

    .line 43
    .line 44
    const/4 v5, 0x3

    .line 45
    if-ne v4, v5, :cond_1

    .line 46
    .line 47
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    :goto_1
    mul-int/2addr v4, v2

    .line 56
    goto :goto_2

    .line 57
    :cond_1
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    throw v2

    .line 61
    :cond_2
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 66
    .line 67
    .line 68
    move-result v4

    .line 69
    goto :goto_1

    .line 70
    :cond_3
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    mul-int/2addr v4, v2

    .line 79
    div-int/2addr v4, v6

    .line 80
    :goto_2
    new-instance v2, Lnq0;

    .line 81
    .line 82
    invoke-direct {v2}, Ljava/io/OutputStream;-><init>()V

    .line 83
    .line 84
    .line 85
    new-array v4, v4, [B

    .line 86
    .line 87
    iput-object v4, v2, Lnq0;->W:[B

    .line 88
    .line 89
    :try_start_0
    invoke-static {p1}, Lrv3;->c(Lcom/margelo/nitro/image/ImageFormat;)Landroid/graphics/Bitmap$CompressFormat;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    invoke-virtual {p2, v4, v0, v2}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 94
    .line 95
    .line 96
    move-result p2

    .line 97
    if-eqz p2, :cond_4

    .line 98
    .line 99
    iget-object p2, v2, Lnq0;->W:[B

    .line 100
    .line 101
    iget v0, v2, Lnq0;->X:I

    .line 102
    .line 103
    const/4 v1, 0x0

    .line 104
    invoke-static {p2, v1, v0}, Ljava/nio/ByteBuffer;->wrap([BII)Ljava/nio/ByteBuffer;

    .line 105
    .line 106
    .line 107
    move-result-object p2

    .line 108
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 109
    .line 110
    .line 111
    invoke-virtual {v2}, Ljava/io/OutputStream;->close()V

    .line 112
    .line 113
    .line 114
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 115
    .line 116
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    invoke-static {p2}, Loa;->a(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 120
    .line 121
    .line 122
    move-result-object v2

    .line 123
    new-instance v1, Lcom/margelo/nitro/image/EncodedImageData;

    .line 124
    .line 125
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImage;->getWidth()D

    .line 126
    .line 127
    .line 128
    move-result-wide v3

    .line 129
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImage;->getHeight()D

    .line 130
    .line 131
    .line 132
    move-result-wide v5

    .line 133
    move-object v7, p1

    .line 134
    invoke-direct/range {v1 .. v7}, Lcom/margelo/nitro/image/EncodedImageData;-><init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/ImageFormat;)V

    .line 135
    .line 136
    .line 137
    return-object v1

    .line 138
    :cond_4
    move-object v7, p1

    .line 139
    :try_start_1
    new-instance p0, Ljava/lang/Error;

    .line 140
    .line 141
    invoke-virtual {v7}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    iget p2, v2, Lnq0;->X:I

    .line 146
    .line 147
    new-instance v4, Ljava/lang/StringBuilder;

    .line 148
    .line 149
    invoke-direct {v4, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    const-string p1, ", Quality: "

    .line 156
    .line 157
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    const-string p1, ", Written Bytes: "

    .line 164
    .line 165
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {v4, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object p1

    .line 178
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 182
    :catchall_0
    move-exception v0

    .line 183
    move-object p0, v0

    .line 184
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 185
    :catchall_1
    move-exception v0

    .line 186
    move-object p1, v0

    .line 187
    invoke-static {v2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 188
    .line 189
    .line 190
    throw p1

    .line 191
    :cond_5
    const-string p0, "Image quality has to be between 0 and 100! (Received: "

    .line 192
    .line 193
    invoke-static {p0, v0, v3}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 198
    .line 199
    .line 200
    return-object v2
.end method

.method public toEncodedImageDataAsync(Lcom/margelo/nitro/image/ImageFormat;Ljava/lang/Double;)Lcom/margelo/nitro/core/Promise;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/margelo/nitro/image/ImageFormat;",
            "Ljava/lang/Double;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/EncodedImageData;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    new-instance v1, Llv;

    .line 7
    .line 8
    const/4 v6, 0x1

    .line 9
    const/4 v5, 0x0

    .line 10
    move-object v2, p0

    .line 11
    move-object v3, p1

    .line 12
    move-object v4, p2

    .line 13
    invoke-direct/range {v1 .. v6}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method public toRawPixelData(Ljava/lang/Boolean;)Lcom/margelo/nitro/image/RawPixelData;
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move p1, v0

    .line 10
    :goto_0
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-object p1, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 13
    .line 14
    invoke-static {p1}, Lpv3;->j(Landroid/graphics/Bitmap;)Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-eqz p1, :cond_1

    .line 19
    .line 20
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 21
    .line 22
    const/16 v1, 0x1f

    .line 23
    .line 24
    if-lt p1, v1, :cond_1

    .line 25
    .line 26
    sget-object p1, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 27
    .line 28
    iget-object v0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 29
    .line 30
    invoke-static {v0}, Lpe0;->m(Landroid/graphics/Bitmap;)Landroid/hardware/HardwareBuffer;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    new-instance v2, Lcom/margelo/nitro/core/ArrayBuffer;

    .line 41
    .line 42
    invoke-direct {v2, v0}, Lcom/margelo/nitro/core/ArrayBuffer;-><init>(Landroid/hardware/HardwareBuffer;)V

    .line 43
    .line 44
    .line 45
    new-instance v1, Lcom/margelo/nitro/image/RawPixelData;

    .line 46
    .line 47
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImage;->getWidth()D

    .line 48
    .line 49
    .line 50
    move-result-wide v3

    .line 51
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImage;->getHeight()D

    .line 52
    .line 53
    .line 54
    move-result-wide v5

    .line 55
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 56
    .line 57
    invoke-static {p0}, Lqv3;->b(Landroid/graphics/Bitmap;)Lcom/margelo/nitro/image/PixelFormat;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    invoke-direct/range {v1 .. v7}, Lcom/margelo/nitro/image/RawPixelData;-><init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/PixelFormat;)V

    .line 62
    .line 63
    .line 64
    return-object v1

    .line 65
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 66
    .line 67
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-static {p0}, Lpv3;->j(Landroid/graphics/Bitmap;)Z

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    if-nez p1, :cond_2

    .line 75
    .line 76
    invoke-static {p0}, Lqv3;->b(Landroid/graphics/Bitmap;)Lcom/margelo/nitro/image/PixelFormat;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    sget-object v1, Lcom/margelo/nitro/image/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/image/PixelFormat;

    .line 81
    .line 82
    if-ne p1, v1, :cond_3

    .line 83
    .line 84
    :cond_2
    sget-object p1, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 85
    .line 86
    invoke-virtual {p0, p1, v0}, Landroid/graphics/Bitmap;->copy(Landroid/graphics/Bitmap$Config;Z)Landroid/graphics/Bitmap;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    :cond_3
    invoke-static {p0}, Lsv3;->f(Landroid/graphics/Bitmap;)Ljava/nio/ByteBuffer;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 100
    .line 101
    .line 102
    invoke-static {p1}, Loa;->b(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 103
    .line 104
    .line 105
    move-result-object v2

    .line 106
    new-instance v1, Lcom/margelo/nitro/image/RawPixelData;

    .line 107
    .line 108
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 109
    .line 110
    .line 111
    move-result p1

    .line 112
    int-to-double v3, p1

    .line 113
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 114
    .line 115
    .line 116
    move-result p1

    .line 117
    int-to-double v5, p1

    .line 118
    invoke-static {p0}, Lqv3;->b(Landroid/graphics/Bitmap;)Lcom/margelo/nitro/image/PixelFormat;

    .line 119
    .line 120
    .line 121
    move-result-object v7

    .line 122
    invoke-direct/range {v1 .. v7}, Lcom/margelo/nitro/image/RawPixelData;-><init>(Lcom/margelo/nitro/core/ArrayBuffer;DDLcom/margelo/nitro/image/PixelFormat;)V

    .line 123
    .line 124
    .line 125
    return-object v1
.end method

.method public toRawPixelDataAsync(Ljava/lang/Boolean;)Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Boolean;",
            ")",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/image/RawPixelData;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lap;

    .line 4
    .line 5
    const/4 v2, 0x7

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, p1, v3, v2}, Lap;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public toThumbHash()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 30

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/margelo/nitro/image/HybridImage;->getWidth()D

    .line 4
    .line 5
    .line 6
    move-result-wide v1

    .line 7
    const-wide/high16 v3, 0x4059000000000000L    # 100.0

    .line 8
    .line 9
    cmpl-double v1, v1, v3

    .line 10
    .line 11
    if-gtz v1, :cond_f

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/margelo/nitro/image/HybridImage;->getHeight()D

    .line 14
    .line 15
    .line 16
    move-result-wide v5

    .line 17
    cmpl-double v1, v5, v3

    .line 18
    .line 19
    if-gtz v1, :cond_f

    .line 20
    .line 21
    iget-object v1, v0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 22
    .line 23
    invoke-static {v1}, Lsv3;->f(Landroid/graphics/Bitmap;)Ljava/nio/ByteBuffer;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    iget-object v3, v0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 28
    .line 29
    invoke-virtual {v3}, Landroid/graphics/Bitmap;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iget-object v0, v0, Lcom/margelo/nitro/image/HybridImage;->bitmap:Landroid/graphics/Bitmap;

    .line 34
    .line 35
    invoke-virtual {v0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    invoke-virtual {v1}, Ljava/nio/ByteBuffer;->array()[B

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    const/16 v4, 0x64

    .line 44
    .line 45
    if-gt v3, v4, :cond_e

    .line 46
    .line 47
    if-gt v0, v4, :cond_e

    .line 48
    .line 49
    const/4 v4, 0x0

    .line 50
    move v7, v4

    .line 51
    move v9, v7

    .line 52
    move v10, v9

    .line 53
    move v11, v10

    .line 54
    const/4 v6, 0x0

    .line 55
    const/4 v8, 0x0

    .line 56
    :goto_0
    mul-int v12, v3, v0

    .line 57
    .line 58
    const/4 v13, 0x4

    .line 59
    const/high16 v14, 0x437f0000    # 255.0f

    .line 60
    .line 61
    if-ge v6, v12, :cond_0

    .line 62
    .line 63
    add-int/lit8 v12, v8, 0x3

    .line 64
    .line 65
    aget-byte v12, v1, v12

    .line 66
    .line 67
    and-int/lit16 v12, v12, 0xff

    .line 68
    .line 69
    int-to-float v12, v12

    .line 70
    div-float/2addr v12, v14

    .line 71
    div-float v14, v12, v14

    .line 72
    .line 73
    aget-byte v15, v1, v8

    .line 74
    .line 75
    and-int/lit16 v15, v15, 0xff

    .line 76
    .line 77
    int-to-float v15, v15

    .line 78
    mul-float/2addr v15, v14

    .line 79
    add-float/2addr v9, v15

    .line 80
    add-int/lit8 v15, v8, 0x1

    .line 81
    .line 82
    aget-byte v15, v1, v15

    .line 83
    .line 84
    and-int/lit16 v15, v15, 0xff

    .line 85
    .line 86
    int-to-float v15, v15

    .line 87
    mul-float/2addr v15, v14

    .line 88
    add-float/2addr v10, v15

    .line 89
    add-int/lit8 v15, v8, 0x2

    .line 90
    .line 91
    aget-byte v15, v1, v15

    .line 92
    .line 93
    and-int/lit16 v15, v15, 0xff

    .line 94
    .line 95
    int-to-float v15, v15

    .line 96
    mul-float/2addr v14, v15

    .line 97
    add-float/2addr v11, v14

    .line 98
    add-float/2addr v7, v12

    .line 99
    add-int/lit8 v6, v6, 0x1

    .line 100
    .line 101
    add-int/2addr v8, v13

    .line 102
    goto :goto_0

    .line 103
    :cond_0
    cmpl-float v4, v7, v4

    .line 104
    .line 105
    if-lez v4, :cond_1

    .line 106
    .line 107
    div-float/2addr v9, v7

    .line 108
    div-float/2addr v10, v7

    .line 109
    div-float/2addr v11, v7

    .line 110
    :cond_1
    int-to-float v4, v12

    .line 111
    cmpg-float v4, v7, v4

    .line 112
    .line 113
    const/4 v6, 0x1

    .line 114
    if-gez v4, :cond_2

    .line 115
    .line 116
    move v4, v6

    .line 117
    goto :goto_1

    .line 118
    :cond_2
    const/4 v4, 0x0

    .line 119
    :goto_1
    if-eqz v4, :cond_3

    .line 120
    .line 121
    const/4 v8, 0x5

    .line 122
    goto :goto_2

    .line 123
    :cond_3
    const/4 v8, 0x7

    .line 124
    :goto_2
    mul-int v15, v8, v3

    .line 125
    .line 126
    int-to-float v15, v15

    .line 127
    const/16 v16, 0x0

    .line 128
    .line 129
    invoke-static {v3, v0}, Ljava/lang/Math;->max(II)I

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    int-to-float v2, v2

    .line 134
    div-float/2addr v15, v2

    .line 135
    invoke-static {v15}, Ljava/lang/Math;->round(F)I

    .line 136
    .line 137
    .line 138
    move-result v2

    .line 139
    invoke-static {v6, v2}, Ljava/lang/Math;->max(II)I

    .line 140
    .line 141
    .line 142
    move-result v15

    .line 143
    mul-int/2addr v8, v0

    .line 144
    int-to-float v8, v8

    .line 145
    move/from16 p0, v13

    .line 146
    .line 147
    invoke-static {v3, v0}, Ljava/lang/Math;->max(II)I

    .line 148
    .line 149
    .line 150
    move-result v13

    .line 151
    int-to-float v13, v13

    .line 152
    div-float/2addr v8, v13

    .line 153
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 154
    .line 155
    .line 156
    move-result v8

    .line 157
    invoke-static {v6, v8}, Ljava/lang/Math;->max(II)I

    .line 158
    .line 159
    .line 160
    move-result v13

    .line 161
    move/from16 v17, v6

    .line 162
    .line 163
    new-array v6, v12, [F

    .line 164
    .line 165
    move/from16 v18, v14

    .line 166
    .line 167
    new-array v14, v12, [F

    .line 168
    .line 169
    const/16 v19, 0x0

    .line 170
    .line 171
    new-array v5, v12, [F

    .line 172
    .line 173
    new-array v7, v12, [F

    .line 174
    .line 175
    move-object/from16 v21, v1

    .line 176
    .line 177
    move/from16 v1, v19

    .line 178
    .line 179
    move/from16 v22, v1

    .line 180
    .line 181
    :goto_3
    if-ge v1, v12, :cond_4

    .line 182
    .line 183
    add-int/lit8 v23, v22, 0x3

    .line 184
    .line 185
    move/from16 v24, v1

    .line 186
    .line 187
    aget-byte v1, v21, v23

    .line 188
    .line 189
    and-int/lit16 v1, v1, 0xff

    .line 190
    .line 191
    int-to-float v1, v1

    .line 192
    div-float v1, v1, v18

    .line 193
    .line 194
    const/high16 v23, 0x3f800000    # 1.0f

    .line 195
    .line 196
    sub-float v23, v23, v1

    .line 197
    .line 198
    mul-float v25, v9, v23

    .line 199
    .line 200
    div-float v26, v1, v18

    .line 201
    .line 202
    move/from16 v27, v1

    .line 203
    .line 204
    aget-byte v1, v21, v22

    .line 205
    .line 206
    and-int/lit16 v1, v1, 0xff

    .line 207
    .line 208
    int-to-float v1, v1

    .line 209
    mul-float v1, v1, v26

    .line 210
    .line 211
    add-float v1, v1, v25

    .line 212
    .line 213
    mul-float v25, v10, v23

    .line 214
    .line 215
    add-int/lit8 v28, v22, 0x1

    .line 216
    .line 217
    move/from16 v29, v1

    .line 218
    .line 219
    aget-byte v1, v21, v28

    .line 220
    .line 221
    and-int/lit16 v1, v1, 0xff

    .line 222
    .line 223
    int-to-float v1, v1

    .line 224
    mul-float v1, v1, v26

    .line 225
    .line 226
    add-float v1, v1, v25

    .line 227
    .line 228
    mul-float v23, v23, v11

    .line 229
    .line 230
    add-int/lit8 v25, v22, 0x2

    .line 231
    .line 232
    move/from16 v28, v1

    .line 233
    .line 234
    aget-byte v1, v21, v25

    .line 235
    .line 236
    and-int/lit16 v1, v1, 0xff

    .line 237
    .line 238
    int-to-float v1, v1

    .line 239
    mul-float v26, v26, v1

    .line 240
    .line 241
    add-float v26, v26, v23

    .line 242
    .line 243
    add-float v1, v29, v28

    .line 244
    .line 245
    add-float v23, v1, v26

    .line 246
    .line 247
    const/high16 v25, 0x40400000    # 3.0f

    .line 248
    .line 249
    div-float v23, v23, v25

    .line 250
    .line 251
    aput v23, v6, v24

    .line 252
    .line 253
    const/high16 v23, 0x40000000    # 2.0f

    .line 254
    .line 255
    div-float v1, v1, v23

    .line 256
    .line 257
    sub-float v1, v1, v26

    .line 258
    .line 259
    aput v1, v14, v24

    .line 260
    .line 261
    sub-float v1, v29, v28

    .line 262
    .line 263
    aput v1, v5, v24

    .line 264
    .line 265
    aput v27, v7, v24

    .line 266
    .line 267
    add-int/lit8 v1, v24, 0x1

    .line 268
    .line 269
    add-int/lit8 v22, v22, 0x4

    .line 270
    .line 271
    goto :goto_3

    .line 272
    :cond_4
    new-instance v1, Lgx2;

    .line 273
    .line 274
    const/4 v9, 0x3

    .line 275
    invoke-static {v9, v2}, Ljava/lang/Math;->max(II)I

    .line 276
    .line 277
    .line 278
    move-result v2

    .line 279
    invoke-static {v9, v8}, Ljava/lang/Math;->max(II)I

    .line 280
    .line 281
    .line 282
    move-result v8

    .line 283
    invoke-direct {v1, v2, v8}, Lgx2;-><init>(II)V

    .line 284
    .line 285
    .line 286
    invoke-virtual {v1, v3, v0, v6}, Lgx2;->a(II[F)V

    .line 287
    .line 288
    .line 289
    new-instance v2, Lgx2;

    .line 290
    .line 291
    invoke-direct {v2, v9, v9}, Lgx2;-><init>(II)V

    .line 292
    .line 293
    .line 294
    invoke-virtual {v2, v3, v0, v14}, Lgx2;->a(II[F)V

    .line 295
    .line 296
    .line 297
    new-instance v6, Lgx2;

    .line 298
    .line 299
    invoke-direct {v6, v9, v9}, Lgx2;-><init>(II)V

    .line 300
    .line 301
    .line 302
    invoke-virtual {v6, v3, v0, v5}, Lgx2;->a(II[F)V

    .line 303
    .line 304
    .line 305
    if-eqz v4, :cond_5

    .line 306
    .line 307
    new-instance v5, Lgx2;

    .line 308
    .line 309
    const/4 v8, 0x5

    .line 310
    invoke-direct {v5, v8, v8}, Lgx2;-><init>(II)V

    .line 311
    .line 312
    .line 313
    invoke-virtual {v5, v3, v0, v7}, Lgx2;->a(II[F)V

    .line 314
    .line 315
    .line 316
    goto :goto_4

    .line 317
    :cond_5
    move-object/from16 v5, v16

    .line 318
    .line 319
    :goto_4
    if-le v3, v0, :cond_6

    .line 320
    .line 321
    move/from16 v0, v17

    .line 322
    .line 323
    goto :goto_5

    .line 324
    :cond_6
    move/from16 v0, v19

    .line 325
    .line 326
    :goto_5
    iget v3, v1, Lgx2;->c:F

    .line 327
    .line 328
    const/high16 v7, 0x427c0000    # 63.0f

    .line 329
    .line 330
    mul-float/2addr v3, v7

    .line 331
    invoke-static {v3}, Ljava/lang/Math;->round(F)I

    .line 332
    .line 333
    .line 334
    move-result v3

    .line 335
    iget v8, v2, Lgx2;->c:F

    .line 336
    .line 337
    const/high16 v10, 0x41fc0000    # 31.5f

    .line 338
    .line 339
    mul-float/2addr v8, v10

    .line 340
    add-float/2addr v8, v10

    .line 341
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 342
    .line 343
    .line 344
    move-result v8

    .line 345
    const/4 v11, 0x6

    .line 346
    shl-int/2addr v8, v11

    .line 347
    or-int/2addr v3, v8

    .line 348
    iget v8, v6, Lgx2;->c:F

    .line 349
    .line 350
    mul-float/2addr v8, v10

    .line 351
    add-float/2addr v8, v10

    .line 352
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 353
    .line 354
    .line 355
    move-result v8

    .line 356
    shl-int/lit8 v8, v8, 0xc

    .line 357
    .line 358
    or-int/2addr v3, v8

    .line 359
    const/high16 v8, 0x41f80000    # 31.0f

    .line 360
    .line 361
    iget v10, v1, Lgx2;->e:F

    .line 362
    .line 363
    mul-float/2addr v10, v8

    .line 364
    invoke-static {v10}, Ljava/lang/Math;->round(F)I

    .line 365
    .line 366
    .line 367
    move-result v8

    .line 368
    shl-int/lit8 v8, v8, 0x12

    .line 369
    .line 370
    or-int/2addr v3, v8

    .line 371
    if-eqz v4, :cond_7

    .line 372
    .line 373
    const/high16 v8, 0x800000

    .line 374
    .line 375
    goto :goto_6

    .line 376
    :cond_7
    move/from16 v8, v19

    .line 377
    .line 378
    :goto_6
    or-int/2addr v3, v8

    .line 379
    if-eqz v0, :cond_8

    .line 380
    .line 381
    move v15, v13

    .line 382
    :cond_8
    iget v8, v2, Lgx2;->e:F

    .line 383
    .line 384
    mul-float/2addr v8, v7

    .line 385
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 386
    .line 387
    .line 388
    move-result v8

    .line 389
    shl-int/2addr v8, v9

    .line 390
    or-int/2addr v15, v8

    .line 391
    iget v8, v6, Lgx2;->e:F

    .line 392
    .line 393
    mul-float/2addr v8, v7

    .line 394
    invoke-static {v8}, Ljava/lang/Math;->round(F)I

    .line 395
    .line 396
    .line 397
    move-result v7

    .line 398
    shl-int/lit8 v7, v7, 0x9

    .line 399
    .line 400
    or-int/2addr v15, v7

    .line 401
    if-eqz v0, :cond_9

    .line 402
    .line 403
    const v0, 0x8000

    .line 404
    .line 405
    .line 406
    goto :goto_7

    .line 407
    :cond_9
    move/from16 v0, v19

    .line 408
    .line 409
    :goto_7
    or-int/2addr v15, v0

    .line 410
    if-eqz v4, :cond_a

    .line 411
    .line 412
    move v8, v11

    .line 413
    goto :goto_8

    .line 414
    :cond_a
    const/4 v8, 0x5

    .line 415
    :goto_8
    iget-object v0, v1, Lgx2;->d:[F

    .line 416
    .line 417
    array-length v0, v0

    .line 418
    iget-object v7, v2, Lgx2;->d:[F

    .line 419
    .line 420
    array-length v7, v7

    .line 421
    add-int/2addr v0, v7

    .line 422
    iget-object v7, v6, Lgx2;->d:[F

    .line 423
    .line 424
    array-length v7, v7

    .line 425
    add-int/2addr v0, v7

    .line 426
    if-eqz v4, :cond_b

    .line 427
    .line 428
    iget-object v7, v5, Lgx2;->d:[F

    .line 429
    .line 430
    array-length v7, v7

    .line 431
    goto :goto_9

    .line 432
    :cond_b
    move/from16 v7, v19

    .line 433
    .line 434
    :goto_9
    add-int/2addr v0, v7

    .line 435
    add-int/lit8 v0, v0, 0x1

    .line 436
    .line 437
    const/4 v7, 0x2

    .line 438
    div-int/2addr v0, v7

    .line 439
    add-int/2addr v0, v8

    .line 440
    new-array v0, v0, [B

    .line 441
    .line 442
    int-to-byte v10, v3

    .line 443
    aput-byte v10, v0, v19

    .line 444
    .line 445
    shr-int/lit8 v10, v3, 0x8

    .line 446
    .line 447
    int-to-byte v10, v10

    .line 448
    aput-byte v10, v0, v17

    .line 449
    .line 450
    shr-int/lit8 v3, v3, 0x10

    .line 451
    .line 452
    int-to-byte v3, v3

    .line 453
    aput-byte v3, v0, v7

    .line 454
    .line 455
    int-to-byte v3, v15

    .line 456
    aput-byte v3, v0, v9

    .line 457
    .line 458
    shr-int/lit8 v15, v15, 0x8

    .line 459
    .line 460
    int-to-byte v3, v15

    .line 461
    aput-byte v3, v0, p0

    .line 462
    .line 463
    if-eqz v4, :cond_c

    .line 464
    .line 465
    iget v3, v5, Lgx2;->c:F

    .line 466
    .line 467
    const/high16 v7, 0x41700000    # 15.0f

    .line 468
    .line 469
    mul-float/2addr v3, v7

    .line 470
    invoke-static {v3}, Ljava/lang/Math;->round(F)I

    .line 471
    .line 472
    .line 473
    move-result v3

    .line 474
    iget v9, v5, Lgx2;->e:F

    .line 475
    .line 476
    mul-float/2addr v9, v7

    .line 477
    invoke-static {v9}, Ljava/lang/Math;->round(F)I

    .line 478
    .line 479
    .line 480
    move-result v7

    .line 481
    shl-int/lit8 v7, v7, 0x4

    .line 482
    .line 483
    or-int/2addr v3, v7

    .line 484
    int-to-byte v3, v3

    .line 485
    const/16 v20, 0x5

    .line 486
    .line 487
    aput-byte v3, v0, v20

    .line 488
    .line 489
    :cond_c
    move/from16 v3, v19

    .line 490
    .line 491
    invoke-virtual {v1, v0, v8, v3}, Lgx2;->b([BII)I

    .line 492
    .line 493
    .line 494
    move-result v1

    .line 495
    invoke-virtual {v2, v0, v8, v1}, Lgx2;->b([BII)I

    .line 496
    .line 497
    .line 498
    move-result v1

    .line 499
    invoke-virtual {v6, v0, v8, v1}, Lgx2;->b([BII)I

    .line 500
    .line 501
    .line 502
    move-result v1

    .line 503
    if-eqz v4, :cond_d

    .line 504
    .line 505
    invoke-virtual {v5, v0, v8, v1}, Lgx2;->b([BII)I

    .line 506
    .line 507
    .line 508
    :cond_d
    invoke-static {v0}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 509
    .line 510
    .line 511
    move-result-object v0

    .line 512
    sget-object v1, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 513
    .line 514
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 515
    .line 516
    .line 517
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 518
    .line 519
    .line 520
    invoke-static {v0}, Loa;->a(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 521
    .line 522
    .line 523
    move-result-object v0

    .line 524
    return-object v0

    .line 525
    :cond_e
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 526
    .line 527
    new-instance v2, Ljava/lang/StringBuilder;

    .line 528
    .line 529
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 530
    .line 531
    .line 532
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 533
    .line 534
    .line 535
    const-string v3, "x"

    .line 536
    .line 537
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 538
    .line 539
    .line 540
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 541
    .line 542
    .line 543
    const-string v0, " doesn\'t fit in 100x100"

    .line 544
    .line 545
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 546
    .line 547
    .line 548
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 549
    .line 550
    .line 551
    move-result-object v0

    .line 552
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 553
    .line 554
    .line 555
    throw v1

    .line 556
    :cond_f
    const/16 v16, 0x0

    .line 557
    .line 558
    const-string v0, "Cannot encode an Image larger than 100x100 to a ThumbHash. Resize the image to <100 pixels in width and height first, then try again!"

    .line 559
    .line 560
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 561
    .line 562
    .line 563
    return-object v16
.end method

.method public toThumbHashAsync()Lcom/margelo/nitro/core/Promise;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/margelo/nitro/core/Promise<",
            "Lcom/margelo/nitro/core/ArrayBuffer;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Ll71;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-direct {v1, p0, v3, v2}, Ll71;-><init>(Lcom/margelo/nitro/image/HybridImage;Lq60;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method
