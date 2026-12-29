.class public abstract Lzz1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lla;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lla;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, v1}, Lla;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lzz1;->a:Lla;

    .line 8
    .line 9
    return-void
.end method

.method public static final a(Lom1;Lht2;)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-interface {p0}, Ljava/util/concurrent/Future;->isDone()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    :try_start_0
    invoke-interface {p0}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    return-object p0

    .line 12
    :catch_0
    move-exception p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    move-object p0, p1

    .line 20
    :cond_0
    throw p0

    .line 21
    :cond_1
    new-instance v0, Lzw;

    .line 22
    .line 23
    invoke-static {p1}, Lvh3;->b(Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    const/4 v1, 0x1

    .line 28
    invoke-direct {v0, v1, p1}, Lzw;-><init>(ILq60;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0}, Lzw;->t()V

    .line 32
    .line 33
    .line 34
    new-instance p1, Lvz0;

    .line 35
    .line 36
    invoke-direct {p1, v0, p0}, Lvz0;-><init>(Lzw;Lom1;)V

    .line 37
    .line 38
    .line 39
    sget-object v1, Lzz1;->a:Lla;

    .line 40
    .line 41
    invoke-interface {p0, p1, v1}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 42
    .line 43
    .line 44
    new-instance p1, Lwz0;

    .line 45
    .line 46
    const/4 v1, 0x0

    .line 47
    invoke-direct {p1, p0, v1}, Lwz0;-><init>(Ljava/lang/Object;B)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, p1}, Lzw;->v(Lkotlin/jvm/functions/Function1;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0}, Lzw;->r()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method

.method public static b(Landroid/util/Rational;Landroid/util/Size;)Landroid/graphics/Rect;
    .locals 7

    .line 1
    if-eqz p0, :cond_1

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/util/Rational;->floatValue()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    cmpl-float v0, v0, v1

    .line 9
    .line 10
    if-lez v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/util/Rational;->isNaN()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    int-to-float v1, v0

    .line 27
    int-to-float v2, p1

    .line 28
    div-float v3, v1, v2

    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/util/Rational;->getNumerator()I

    .line 31
    .line 32
    .line 33
    move-result v4

    .line 34
    invoke-virtual {p0}, Landroid/util/Rational;->getDenominator()I

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    invoke-virtual {p0}, Landroid/util/Rational;->floatValue()F

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    cmpl-float p0, p0, v3

    .line 43
    .line 44
    const/4 v3, 0x0

    .line 45
    if-lez p0, :cond_0

    .line 46
    .line 47
    int-to-float p0, v4

    .line 48
    div-float/2addr v1, p0

    .line 49
    int-to-float p0, v5

    .line 50
    mul-float/2addr v1, p0

    .line 51
    invoke-static {v1}, Ljava/lang/Math;->round(F)I

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    sub-int/2addr p1, p0

    .line 56
    div-int/lit8 p1, p1, 0x2

    .line 57
    .line 58
    move v6, p1

    .line 59
    move p1, p0

    .line 60
    move p0, v6

    .line 61
    goto :goto_0

    .line 62
    :cond_0
    int-to-float p0, v5

    .line 63
    div-float/2addr v2, p0

    .line 64
    int-to-float p0, v4

    .line 65
    mul-float/2addr v2, p0

    .line 66
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    sub-int/2addr v0, p0

    .line 71
    div-int/lit8 v0, v0, 0x2

    .line 72
    .line 73
    move v6, v0

    .line 74
    move v0, p0

    .line 75
    move p0, v3

    .line 76
    move v3, v6

    .line 77
    :goto_0
    new-instance v1, Landroid/graphics/Rect;

    .line 78
    .line 79
    add-int/2addr v0, v3

    .line 80
    add-int/2addr p1, p0

    .line 81
    invoke-direct {v1, v3, p0, v0, p1}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 82
    .line 83
    .line 84
    return-object v1

    .line 85
    :cond_1
    const-string p0, "ImageUtil"

    .line 86
    .line 87
    const-string p1, "Invalid view ratio."

    .line 88
    .line 89
    invoke-static {p0, p1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    const/4 p0, 0x0

    .line 93
    return-object p0
.end method

.method public static c(Lcd1;)Landroid/graphics/Bitmap;
    .locals 4

    .line 1
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    const/4 v2, 0x0

    .line 7
    if-eq v0, v1, :cond_4

    .line 8
    .line 9
    const/16 v1, 0x23

    .line 10
    .line 11
    if-eq v0, v1, :cond_3

    .line 12
    .line 13
    const/16 v1, 0x100

    .line 14
    .line 15
    const-string v3, "Incorrect image format of the input image proxy: "

    .line 16
    .line 17
    if-eq v0, v1, :cond_0

    .line 18
    .line 19
    const/16 v1, 0x1005

    .line 20
    .line 21
    if-eq v0, v1, :cond_0

    .line 22
    .line 23
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 24
    .line 25
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    new-instance v1, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string p0, ", only ImageFormat.YUV_420_888 and PixelFormat.RGBA_8888 are supported"

    .line 38
    .line 39
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-direct {v0, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    throw v0

    .line 50
    :cond_0
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    invoke-static {v0}, Lzz1;->d(I)Z

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    const/4 v1, 0x0

    .line 59
    if-eqz v0, :cond_2

    .line 60
    .line 61
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    check-cast p0, Lxc1;

    .line 70
    .line 71
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 79
    .line 80
    .line 81
    invoke-virtual {p0}, Ljava/nio/Buffer;->remaining()I

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    new-array v3, v0, [B

    .line 86
    .line 87
    invoke-virtual {p0, v3}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 88
    .line 89
    .line 90
    invoke-static {v3, v2, v0, v1}, Landroid/graphics/BitmapFactory;->decodeByteArray([BIILandroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    if-eqz p0, :cond_1

    .line 95
    .line 96
    return-object p0

    .line 97
    :cond_1
    const-string p0, "Decode jpeg byte array failed"

    .line 98
    .line 99
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    return-object v1

    .line 103
    :cond_2
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    invoke-static {p0, v3}, Lkk;->k(ILjava/lang/String;)V

    .line 108
    .line 109
    .line 110
    return-object v1

    .line 111
    :cond_3
    invoke-static {p0}, Landroidx/camera/core/ImageProcessingUtil;->c(Lcd1;)Landroid/graphics/Bitmap;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    return-object p0

    .line 116
    :cond_4
    invoke-interface {p0}, Lcd1;->b()I

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    invoke-interface {p0}, Lcd1;->a()I

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    sget-object v3, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 125
    .line 126
    invoke-static {v0, v1, v3}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 131
    .line 132
    .line 133
    move-result-object v1

    .line 134
    invoke-interface {v1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object v1

    .line 138
    check-cast v1, Lxc1;

    .line 139
    .line 140
    invoke-interface {v1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 141
    .line 142
    .line 143
    move-result-object v1

    .line 144
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v1}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 148
    .line 149
    .line 150
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 151
    .line 152
    .line 153
    move-result-object p0

    .line 154
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    check-cast p0, Lxc1;

    .line 159
    .line 160
    invoke-interface {p0}, Lxc1;->v()I

    .line 161
    .line 162
    .line 163
    move-result p0

    .line 164
    invoke-static {v0, v1, p0}, Landroidx/camera/core/ImageProcessingUtil;->e(Landroid/graphics/Bitmap;Ljava/nio/ByteBuffer;I)V

    .line 165
    .line 166
    .line 167
    return-object v0
.end method

.method public static d(I)Z
    .locals 1

    .line 1
    const/16 v0, 0x100

    .line 2
    .line 3
    if-eq p0, v0, :cond_0

    .line 4
    .line 5
    const/16 v0, 0x1005

    .line 6
    .line 7
    if-eq p0, v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x1

    .line 12
    return p0
.end method

.method public static e(Lcd1;Landroid/graphics/Rect;II)[B
    .locals 21

    .line 1
    invoke-interface/range {p0 .. p0}, Lcd1;->getFormat()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/16 v1, 0x23

    .line 6
    .line 7
    if-ne v0, v1, :cond_8

    .line 8
    .line 9
    invoke-interface/range {p0 .. p0}, Lcd1;->H0()Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    invoke-interface {v0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast v2, Lxc1;

    .line 19
    .line 20
    const/4 v3, 0x1

    .line 21
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    check-cast v4, Lxc1;

    .line 26
    .line 27
    const/4 v5, 0x2

    .line 28
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    check-cast v0, Lxc1;

    .line 33
    .line 34
    invoke-interface {v2}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 35
    .line 36
    .line 37
    move-result-object v6

    .line 38
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    invoke-interface {v4}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 42
    .line 43
    .line 44
    move-result-object v7

    .line 45
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 49
    .line 50
    .line 51
    move-result-object v8

    .line 52
    invoke-static {v8}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v6}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v7}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v8}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v6}, Ljava/nio/Buffer;->remaining()I

    .line 65
    .line 66
    .line 67
    move-result v9

    .line 68
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 69
    .line 70
    .line 71
    move-result v10

    .line 72
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 73
    .line 74
    .line 75
    move-result v11

    .line 76
    mul-int/2addr v11, v10

    .line 77
    div-int/2addr v11, v5

    .line 78
    add-int/2addr v11, v9

    .line 79
    new-array v13, v11, [B

    .line 80
    .line 81
    move v10, v1

    .line 82
    move v11, v10

    .line 83
    :goto_0
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 84
    .line 85
    .line 86
    move-result v12

    .line 87
    if-ge v10, v12, :cond_0

    .line 88
    .line 89
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 90
    .line 91
    .line 92
    move-result v12

    .line 93
    invoke-virtual {v6, v13, v11, v12}, Ljava/nio/ByteBuffer;->get([BII)Ljava/nio/ByteBuffer;

    .line 94
    .line 95
    .line 96
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 97
    .line 98
    .line 99
    move-result v12

    .line 100
    add-int/2addr v11, v12

    .line 101
    invoke-virtual {v6}, Ljava/nio/Buffer;->position()I

    .line 102
    .line 103
    .line 104
    move-result v12

    .line 105
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 106
    .line 107
    .line 108
    move-result v14

    .line 109
    sub-int/2addr v12, v14

    .line 110
    invoke-interface {v2}, Lxc1;->v()I

    .line 111
    .line 112
    .line 113
    move-result v14

    .line 114
    add-int/2addr v14, v12

    .line 115
    invoke-static {v9, v14}, Ljava/lang/Math;->min(II)I

    .line 116
    .line 117
    .line 118
    move-result v12

    .line 119
    invoke-virtual {v6, v12}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 120
    .line 121
    .line 122
    add-int/lit8 v10, v10, 0x1

    .line 123
    .line 124
    goto :goto_0

    .line 125
    :cond_0
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 126
    .line 127
    .line 128
    move-result v2

    .line 129
    div-int/2addr v2, v5

    .line 130
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 131
    .line 132
    .line 133
    move-result v6

    .line 134
    div-int/2addr v6, v5

    .line 135
    invoke-interface {v0}, Lxc1;->v()I

    .line 136
    .line 137
    .line 138
    move-result v9

    .line 139
    invoke-interface {v4}, Lxc1;->v()I

    .line 140
    .line 141
    .line 142
    move-result v10

    .line 143
    invoke-interface {v0}, Lxc1;->f0()I

    .line 144
    .line 145
    .line 146
    move-result v0

    .line 147
    invoke-interface {v4}, Lxc1;->f0()I

    .line 148
    .line 149
    .line 150
    move-result v4

    .line 151
    new-array v12, v9, [B

    .line 152
    .line 153
    new-array v14, v10, [B

    .line 154
    .line 155
    move v15, v1

    .line 156
    :goto_1
    move/from16 v18, v5

    .line 157
    .line 158
    if-ge v15, v2, :cond_2

    .line 159
    .line 160
    invoke-virtual {v8}, Ljava/nio/Buffer;->remaining()I

    .line 161
    .line 162
    .line 163
    move-result v5

    .line 164
    invoke-static {v9, v5}, Ljava/lang/Math;->min(II)I

    .line 165
    .line 166
    .line 167
    move-result v5

    .line 168
    invoke-virtual {v8, v12, v1, v5}, Ljava/nio/ByteBuffer;->get([BII)Ljava/nio/ByteBuffer;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v7}, Ljava/nio/Buffer;->remaining()I

    .line 172
    .line 173
    .line 174
    move-result v5

    .line 175
    invoke-static {v10, v5}, Ljava/lang/Math;->min(II)I

    .line 176
    .line 177
    .line 178
    move-result v5

    .line 179
    invoke-virtual {v7, v14, v1, v5}, Ljava/nio/ByteBuffer;->get([BII)Ljava/nio/ByteBuffer;

    .line 180
    .line 181
    .line 182
    move v5, v1

    .line 183
    move/from16 v16, v5

    .line 184
    .line 185
    move/from16 v17, v16

    .line 186
    .line 187
    :goto_2
    if-ge v5, v6, :cond_1

    .line 188
    .line 189
    add-int/lit8 v19, v11, 0x1

    .line 190
    .line 191
    aget-byte v20, v12, v16

    .line 192
    .line 193
    aput-byte v20, v13, v11

    .line 194
    .line 195
    add-int/lit8 v11, v11, 0x2

    .line 196
    .line 197
    aget-byte v20, v14, v17

    .line 198
    .line 199
    aput-byte v20, v13, v19

    .line 200
    .line 201
    add-int v16, v16, v0

    .line 202
    .line 203
    add-int v17, v17, v4

    .line 204
    .line 205
    add-int/lit8 v5, v5, 0x1

    .line 206
    .line 207
    goto :goto_2

    .line 208
    :cond_1
    add-int/lit8 v15, v15, 0x1

    .line 209
    .line 210
    move/from16 v5, v18

    .line 211
    .line 212
    goto :goto_1

    .line 213
    :cond_2
    new-instance v12, Landroid/graphics/YuvImage;

    .line 214
    .line 215
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 216
    .line 217
    .line 218
    move-result v15

    .line 219
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 220
    .line 221
    .line 222
    move-result v16

    .line 223
    const/16 v17, 0x0

    .line 224
    .line 225
    const/16 v14, 0x11

    .line 226
    .line 227
    invoke-direct/range {v12 .. v17}, Landroid/graphics/YuvImage;-><init>([BIII[I)V

    .line 228
    .line 229
    .line 230
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 231
    .line 232
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 233
    .line 234
    .line 235
    new-instance v2, Lyo0;

    .line 236
    .line 237
    sget-object v4, Lqo0;->b:[Lzo0;

    .line 238
    .line 239
    new-instance v4, Lpo0;

    .line 240
    .line 241
    sget-object v5, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 242
    .line 243
    invoke-direct {v4}, Lpo0;-><init>()V

    .line 244
    .line 245
    .line 246
    invoke-static {v3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object v5

    .line 250
    const-string v6, "Orientation"

    .line 251
    .line 252
    iget-object v7, v4, Lpo0;->a:Ljava/util/ArrayList;

    .line 253
    .line 254
    invoke-virtual {v4, v6, v5, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 255
    .line 256
    .line 257
    const-string v5, "XResolution"

    .line 258
    .line 259
    const-string v6, "72/1"

    .line 260
    .line 261
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 262
    .line 263
    .line 264
    const-string v5, "YResolution"

    .line 265
    .line 266
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 267
    .line 268
    .line 269
    const-string v5, "ResolutionUnit"

    .line 270
    .line 271
    invoke-static/range {v18 .. v18}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 272
    .line 273
    .line 274
    move-result-object v6

    .line 275
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 276
    .line 277
    .line 278
    const-string v5, "YCbCrPositioning"

    .line 279
    .line 280
    invoke-static {v3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 281
    .line 282
    .line 283
    move-result-object v6

    .line 284
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 285
    .line 286
    .line 287
    const-string v5, "Make"

    .line 288
    .line 289
    sget-object v6, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 290
    .line 291
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 292
    .line 293
    .line 294
    const-string v5, "Model"

    .line 295
    .line 296
    sget-object v6, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 297
    .line 298
    invoke-virtual {v4, v5, v6, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 299
    .line 300
    .line 301
    invoke-interface/range {p0 .. p0}, Lcd1;->a0()Lnc1;

    .line 302
    .line 303
    .line 304
    move-result-object v5

    .line 305
    if-eqz v5, :cond_3

    .line 306
    .line 307
    invoke-interface/range {p0 .. p0}, Lcd1;->a0()Lnc1;

    .line 308
    .line 309
    .line 310
    move-result-object v5

    .line 311
    invoke-interface {v5, v4}, Lnc1;->d(Lpo0;)V

    .line 312
    .line 313
    .line 314
    :cond_3
    move/from16 v5, p3

    .line 315
    .line 316
    invoke-virtual {v4, v5}, Lpo0;->d(I)V

    .line 317
    .line 318
    .line 319
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 320
    .line 321
    .line 322
    move-result v5

    .line 323
    const-string v6, "ImageWidth"

    .line 324
    .line 325
    invoke-static {v5}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 326
    .line 327
    .line 328
    move-result-object v5

    .line 329
    invoke-virtual {v4, v6, v5, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 330
    .line 331
    .line 332
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 333
    .line 334
    .line 335
    move-result v5

    .line 336
    const-string v6, "ImageLength"

    .line 337
    .line 338
    invoke-static {v5}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v5

    .line 342
    invoke-virtual {v4, v6, v5, v7}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 343
    .line 344
    .line 345
    new-instance v5, Loo0;

    .line 346
    .line 347
    invoke-direct {v5, v4}, Loo0;-><init>(Lpo0;)V

    .line 348
    .line 349
    .line 350
    invoke-static {v5}, Ljava/util/Collections;->list(Ljava/util/Enumeration;)Ljava/util/ArrayList;

    .line 351
    .line 352
    .line 353
    move-result-object v5

    .line 354
    invoke-interface {v5, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object v6

    .line 358
    check-cast v6, Ljava/util/Map;

    .line 359
    .line 360
    invoke-interface {v6}, Ljava/util/Map;->isEmpty()Z

    .line 361
    .line 362
    .line 363
    move-result v6

    .line 364
    if-nez v6, :cond_4

    .line 365
    .line 366
    const-string v6, "ExposureProgram"

    .line 367
    .line 368
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 369
    .line 370
    .line 371
    move-result-object v7

    .line 372
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 373
    .line 374
    .line 375
    const-string v6, "ExifVersion"

    .line 376
    .line 377
    const-string v7, "0230"

    .line 378
    .line 379
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 380
    .line 381
    .line 382
    const-string v6, "ComponentsConfiguration"

    .line 383
    .line 384
    sget-object v7, Lqo0;->e:Ljava/lang/String;

    .line 385
    .line 386
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 387
    .line 388
    .line 389
    const-string v6, "MeteringMode"

    .line 390
    .line 391
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 392
    .line 393
    .line 394
    move-result-object v7

    .line 395
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 396
    .line 397
    .line 398
    const-string v6, "LightSource"

    .line 399
    .line 400
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 401
    .line 402
    .line 403
    move-result-object v7

    .line 404
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 405
    .line 406
    .line 407
    const-string v6, "FlashpixVersion"

    .line 408
    .line 409
    const-string v7, "0100"

    .line 410
    .line 411
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 412
    .line 413
    .line 414
    const-string v6, "FocalPlaneResolutionUnit"

    .line 415
    .line 416
    invoke-static/range {v18 .. v18}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 417
    .line 418
    .line 419
    move-result-object v7

    .line 420
    invoke-virtual {v4, v6, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 421
    .line 422
    .line 423
    const/4 v6, 0x3

    .line 424
    invoke-static {v6}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 425
    .line 426
    .line 427
    move-result-object v6

    .line 428
    const-string v7, "FileSource"

    .line 429
    .line 430
    invoke-virtual {v4, v7, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 431
    .line 432
    .line 433
    const-string v6, "SceneType"

    .line 434
    .line 435
    invoke-static {v3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 436
    .line 437
    .line 438
    move-result-object v3

    .line 439
    invoke-virtual {v4, v6, v3, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 440
    .line 441
    .line 442
    const-string v3, "CustomRendered"

    .line 443
    .line 444
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 445
    .line 446
    .line 447
    move-result-object v6

    .line 448
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 449
    .line 450
    .line 451
    const-string v3, "SceneCaptureType"

    .line 452
    .line 453
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 454
    .line 455
    .line 456
    move-result-object v6

    .line 457
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 458
    .line 459
    .line 460
    const-string v3, "Contrast"

    .line 461
    .line 462
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 463
    .line 464
    .line 465
    move-result-object v6

    .line 466
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 467
    .line 468
    .line 469
    const-string v3, "Saturation"

    .line 470
    .line 471
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 472
    .line 473
    .line 474
    move-result-object v6

    .line 475
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 476
    .line 477
    .line 478
    const-string v3, "Sharpness"

    .line 479
    .line 480
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 481
    .line 482
    .line 483
    move-result-object v6

    .line 484
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 485
    .line 486
    .line 487
    :cond_4
    move/from16 v3, v18

    .line 488
    .line 489
    invoke-interface {v5, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 490
    .line 491
    .line 492
    move-result-object v3

    .line 493
    check-cast v3, Ljava/util/Map;

    .line 494
    .line 495
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 496
    .line 497
    .line 498
    move-result v3

    .line 499
    if-nez v3, :cond_5

    .line 500
    .line 501
    const-string v3, "GPSVersionID"

    .line 502
    .line 503
    const-string v6, "2300"

    .line 504
    .line 505
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 506
    .line 507
    .line 508
    const-string v3, "GPSSpeedRef"

    .line 509
    .line 510
    const-string v6, "K"

    .line 511
    .line 512
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 513
    .line 514
    .line 515
    const-string v3, "GPSTrackRef"

    .line 516
    .line 517
    const-string v7, "T"

    .line 518
    .line 519
    invoke-virtual {v4, v3, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 520
    .line 521
    .line 522
    const-string v3, "GPSImgDirectionRef"

    .line 523
    .line 524
    invoke-virtual {v4, v3, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 525
    .line 526
    .line 527
    const-string v3, "GPSDestBearingRef"

    .line 528
    .line 529
    invoke-virtual {v4, v3, v7, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 530
    .line 531
    .line 532
    const-string v3, "GPSDestDistanceRef"

    .line 533
    .line 534
    invoke-virtual {v4, v3, v6, v5}, Lpo0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 535
    .line 536
    .line 537
    :cond_5
    new-instance v3, Lqo0;

    .line 538
    .line 539
    invoke-direct {v3, v5}, Lqo0;-><init>(Ljava/util/ArrayList;)V

    .line 540
    .line 541
    .line 542
    invoke-direct {v2, v0, v3}, Lyo0;-><init>(Ljava/io/ByteArrayOutputStream;Lqo0;)V

    .line 543
    .line 544
    .line 545
    if-nez p1, :cond_6

    .line 546
    .line 547
    new-instance v3, Landroid/graphics/Rect;

    .line 548
    .line 549
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 550
    .line 551
    .line 552
    move-result v4

    .line 553
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 554
    .line 555
    .line 556
    move-result v5

    .line 557
    invoke-direct {v3, v1, v1, v4, v5}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 558
    .line 559
    .line 560
    :goto_3
    move/from16 v1, p2

    .line 561
    .line 562
    goto :goto_4

    .line 563
    :cond_6
    move-object/from16 v3, p1

    .line 564
    .line 565
    goto :goto_3

    .line 566
    :goto_4
    invoke-virtual {v12, v3, v1, v2}, Landroid/graphics/YuvImage;->compressToJpeg(Landroid/graphics/Rect;ILjava/io/OutputStream;)Z

    .line 567
    .line 568
    .line 569
    move-result v1

    .line 570
    if-eqz v1, :cond_7

    .line 571
    .line 572
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 573
    .line 574
    .line 575
    move-result-object v0

    .line 576
    return-object v0

    .line 577
    :cond_7
    new-instance v0, Lpd1;

    .line 578
    .line 579
    const-string v1, "YuvImage failed to encode jpeg."

    .line 580
    .line 581
    invoke-direct {v0, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 582
    .line 583
    .line 584
    throw v0

    .line 585
    :cond_8
    const-string v0, "Incorrect image format of the input image proxy: "

    .line 586
    .line 587
    invoke-interface/range {p0 .. p0}, Lcd1;->getFormat()I

    .line 588
    .line 589
    .line 590
    move-result v1

    .line 591
    invoke-static {v1, v0}, Lkk;->k(ILjava/lang/String;)V

    .line 592
    .line 593
    .line 594
    const/4 v0, 0x0

    .line 595
    return-object v0
.end method
