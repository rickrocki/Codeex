.class public abstract Landroidx/camera/core/ImageProcessingUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:I


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const-string v0, "image_processing_util_jni"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static a(Lcd1;)V
    .locals 15

    .line 1
    invoke-static {p0}, Landroidx/camera/core/ImageProcessingUtil;->g(Lcd1;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const-string v1, "ImageProcessingUtil"

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const-string p0, "Unsupported format for YUV to RGB"

    .line 10
    .line 11
    invoke-static {v1, p0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-interface {p0}, Lcd1;->b()I

    .line 16
    .line 17
    .line 18
    move-result v10

    .line 19
    invoke-interface {p0}, Lcd1;->a()I

    .line 20
    .line 21
    .line 22
    move-result v11

    .line 23
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    const/4 v0, 0x0

    .line 28
    invoke-interface {p0, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    check-cast v2, Lxc1;

    .line 33
    .line 34
    invoke-interface {v2}, Lxc1;->v()I

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    const/4 v2, 0x1

    .line 39
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    check-cast v4, Lxc1;

    .line 44
    .line 45
    invoke-interface {v4}, Lxc1;->v()I

    .line 46
    .line 47
    .line 48
    move-result v5

    .line 49
    const/4 v4, 0x2

    .line 50
    invoke-interface {p0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v6

    .line 54
    check-cast v6, Lxc1;

    .line 55
    .line 56
    invoke-interface {v6}, Lxc1;->v()I

    .line 57
    .line 58
    .line 59
    move-result v7

    .line 60
    invoke-interface {p0, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    check-cast v6, Lxc1;

    .line 65
    .line 66
    invoke-interface {v6}, Lxc1;->f0()I

    .line 67
    .line 68
    .line 69
    move-result v8

    .line 70
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v6

    .line 74
    check-cast v6, Lxc1;

    .line 75
    .line 76
    invoke-interface {v6}, Lxc1;->f0()I

    .line 77
    .line 78
    .line 79
    move-result v9

    .line 80
    invoke-interface {p0, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    check-cast v0, Lxc1;

    .line 85
    .line 86
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v2

    .line 97
    check-cast v2, Lxc1;

    .line 98
    .line 99
    invoke-interface {v2}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    invoke-interface {p0, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    check-cast p0, Lxc1;

    .line 111
    .line 112
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 113
    .line 114
    .line 115
    move-result-object v6

    .line 116
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move v12, v8

    .line 120
    move v13, v9

    .line 121
    move v14, v9

    .line 122
    move-object v4, v2

    .line 123
    move-object v2, v0

    .line 124
    invoke-static/range {v2 .. v14}, Landroidx/camera/core/ImageProcessingUtil;->nativeShiftPixel(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIIIIIII)I

    .line 125
    .line 126
    .line 127
    move-result p0

    .line 128
    if-eqz p0, :cond_1

    .line 129
    .line 130
    const-string p0, "One pixel shift for YUV failure"

    .line 131
    .line 132
    invoke-static {v1, p0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    :cond_1
    return-void
.end method

.method public static b(Lbh2;[B)Lcd1;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lbh2;->g()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/16 v1, 0x100

    .line 6
    .line 7
    if-ne v0, v1, :cond_0

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 v0, 0x0

    .line 12
    :goto_0
    invoke-static {v0}, Lsv3;->b(Z)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Lbh2;->getSurface()Landroid/view/Surface;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-static {p1, v0}, Landroidx/camera/core/ImageProcessingUtil;->nativeWriteJpegToSurface([BLandroid/view/Surface;)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    const-string v0, "ImageProcessingUtil"

    .line 30
    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    const-string p0, "Failed to enqueue JPEG image."

    .line 34
    .line 35
    invoke-static {v0, p0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x0

    .line 39
    return-object p0

    .line 40
    :cond_1
    invoke-virtual {p0}, Lbh2;->e()Lcd1;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    if-nez p0, :cond_2

    .line 45
    .line 46
    const-string p1, "Failed to get acquire JPEG image."

    .line 47
    .line 48
    invoke-static {v0, p1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    :cond_2
    return-object p0
.end method

.method public static c(Lcd1;)Landroid/graphics/Bitmap;
    .locals 15

    .line 1
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/16 v1, 0x23

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-ne v0, v1, :cond_1

    .line 9
    .line 10
    invoke-interface {p0}, Lcd1;->b()I

    .line 11
    .line 12
    .line 13
    move-result v13

    .line 14
    invoke-interface {p0}, Lcd1;->a()I

    .line 15
    .line 16
    .line 17
    move-result v14

    .line 18
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const/4 v1, 0x0

    .line 23
    invoke-interface {v0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    check-cast v3, Lxc1;

    .line 28
    .line 29
    invoke-interface {v3}, Lxc1;->v()I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    const/4 v3, 0x1

    .line 34
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    check-cast v5, Lxc1;

    .line 39
    .line 40
    invoke-interface {v5}, Lxc1;->v()I

    .line 41
    .line 42
    .line 43
    move-result v6

    .line 44
    const/4 v5, 0x2

    .line 45
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v7

    .line 49
    check-cast v7, Lxc1;

    .line 50
    .line 51
    invoke-interface {v7}, Lxc1;->v()I

    .line 52
    .line 53
    .line 54
    move-result v8

    .line 55
    invoke-interface {v0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v7

    .line 59
    check-cast v7, Lxc1;

    .line 60
    .line 61
    invoke-interface {v7}, Lxc1;->f0()I

    .line 62
    .line 63
    .line 64
    move-result v9

    .line 65
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v7

    .line 69
    check-cast v7, Lxc1;

    .line 70
    .line 71
    invoke-interface {v7}, Lxc1;->f0()I

    .line 72
    .line 73
    .line 74
    move-result v10

    .line 75
    invoke-interface {p0}, Lcd1;->b()I

    .line 76
    .line 77
    .line 78
    move-result v7

    .line 79
    invoke-interface {p0}, Lcd1;->a()I

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    sget-object v11, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 84
    .line 85
    invoke-static {v7, p0, v11}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 86
    .line 87
    .line 88
    move-result-object v11

    .line 89
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->getRowBytes()I

    .line 90
    .line 91
    .line 92
    move-result v12

    .line 93
    invoke-interface {v0, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    check-cast p0, Lxc1;

    .line 98
    .line 99
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    check-cast v1, Lxc1;

    .line 111
    .line 112
    invoke-interface {v1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    check-cast v0, Lxc1;

    .line 124
    .line 125
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 126
    .line 127
    .line 128
    move-result-object v7

    .line 129
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-object v3, p0

    .line 133
    move-object v5, v1

    .line 134
    invoke-static/range {v3 .. v14}, Landroidx/camera/core/ImageProcessingUtil;->nativeConvertAndroid420ToBitmap(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIILandroid/graphics/Bitmap;III)I

    .line 135
    .line 136
    .line 137
    move-result p0

    .line 138
    if-nez p0, :cond_0

    .line 139
    .line 140
    return-object v11

    .line 141
    :cond_0
    const-string p0, "YUV to RGB conversion failed"

    .line 142
    .line 143
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 144
    .line 145
    .line 146
    return-object v2

    .line 147
    :cond_1
    const-string p0, "Input image format must be YUV_420_888"

    .line 148
    .line 149
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-object v2
.end method

.method public static d(Lcd1;Lid1;Ljava/nio/ByteBuffer;IZ)Lpb1;
    .locals 22

    .line 1
    invoke-static/range {p0 .. p0}, Landroidx/camera/core/ImageProcessingUtil;->g(Lcd1;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const-string v2, "ImageProcessingUtil"

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const-string v0, "Unsupported format for YUV to RGB"

    .line 11
    .line 12
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-object v1

    .line 16
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 17
    .line 18
    .line 19
    move-result-wide v3

    .line 20
    invoke-static/range {p3 .. p3}, Landroidx/camera/core/ImageProcessingUtil;->f(I)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-nez v0, :cond_1

    .line 25
    .line 26
    const-string v0, "Unsupported rotation degrees for rotate RGB"

    .line 27
    .line 28
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-object v1

    .line 32
    :cond_1
    invoke-interface/range {p1 .. p1}, Lid1;->getSurface()Landroid/view/Surface;

    .line 33
    .line 34
    .line 35
    move-result-object v13

    .line 36
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 37
    .line 38
    .line 39
    move-result v15

    .line 40
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 41
    .line 42
    .line 43
    move-result v16

    .line 44
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    const/4 v5, 0x0

    .line 49
    aget-object v0, v0, v5

    .line 50
    .line 51
    invoke-interface {v0}, Lxc1;->v()I

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    const/16 v21, 0x1

    .line 60
    .line 61
    aget-object v0, v0, v21

    .line 62
    .line 63
    invoke-interface {v0}, Lxc1;->v()I

    .line 64
    .line 65
    .line 66
    move-result v8

    .line 67
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    const/4 v7, 0x2

    .line 72
    aget-object v0, v0, v7

    .line 73
    .line 74
    invoke-interface {v0}, Lxc1;->v()I

    .line 75
    .line 76
    .line 77
    move-result v10

    .line 78
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    aget-object v0, v0, v5

    .line 83
    .line 84
    invoke-interface {v0}, Lxc1;->f0()I

    .line 85
    .line 86
    .line 87
    move-result v11

    .line 88
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    aget-object v0, v0, v21

    .line 93
    .line 94
    invoke-interface {v0}, Lxc1;->f0()I

    .line 95
    .line 96
    .line 97
    move-result v12

    .line 98
    if-eqz p4, :cond_2

    .line 99
    .line 100
    move/from16 v17, v11

    .line 101
    .line 102
    move/from16 v18, v12

    .line 103
    .line 104
    :goto_0
    move/from16 v19, v18

    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_2
    move/from16 v17, v5

    .line 108
    .line 109
    move/from16 v18, v17

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :goto_1
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    aget-object v0, v0, v5

    .line 117
    .line 118
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 123
    .line 124
    .line 125
    move-result-object v9

    .line 126
    aget-object v9, v9, v21

    .line 127
    .line 128
    invoke-interface {v9}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 129
    .line 130
    .line 131
    move-result-object v9

    .line 132
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 133
    .line 134
    .line 135
    move-result-object v14

    .line 136
    aget-object v7, v14, v7

    .line 137
    .line 138
    invoke-interface {v7}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 139
    .line 140
    .line 141
    move-result-object v7

    .line 142
    move v14, v5

    .line 143
    move-object v5, v0

    .line 144
    move v0, v14

    .line 145
    move-object v14, v9

    .line 146
    move-object v9, v7

    .line 147
    move-object v7, v14

    .line 148
    move-object/from16 v14, p2

    .line 149
    .line 150
    move/from16 v20, p3

    .line 151
    .line 152
    invoke-static/range {v5 .. v20}, Landroidx/camera/core/ImageProcessingUtil;->nativeConvertAndroid420ToABGR(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIILandroid/view/Surface;Ljava/nio/ByteBuffer;IIIIII)I

    .line 153
    .line 154
    .line 155
    move-result v5

    .line 156
    if-eqz v5, :cond_3

    .line 157
    .line 158
    const-string v0, "YUV to RGB conversion failure"

    .line 159
    .line 160
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    return-object v1

    .line 164
    :cond_3
    const-string v5, "MH"

    .line 165
    .line 166
    const/4 v6, 0x3

    .line 167
    invoke-static {v5, v6}, Landroid/util/Log;->isLoggable(Ljava/lang/String;I)Z

    .line 168
    .line 169
    .line 170
    move-result v5

    .line 171
    if-eqz v5, :cond_4

    .line 172
    .line 173
    sget-object v5, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 174
    .line 175
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 176
    .line 177
    .line 178
    move-result-wide v5

    .line 179
    sub-long/2addr v5, v3

    .line 180
    sget v3, Landroidx/camera/core/ImageProcessingUtil;->a:I

    .line 181
    .line 182
    new-instance v4, Ljava/lang/StringBuilder;

    .line 183
    .line 184
    const-string v7, "Image processing performance profiling, duration: ["

    .line 185
    .line 186
    invoke-direct {v4, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {v4, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    const-string v5, "], image count: "

    .line 193
    .line 194
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 198
    .line 199
    .line 200
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object v3

    .line 204
    invoke-static {v2, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    sget v3, Landroidx/camera/core/ImageProcessingUtil;->a:I

    .line 208
    .line 209
    add-int/lit8 v3, v3, 0x1

    .line 210
    .line 211
    sput v3, Landroidx/camera/core/ImageProcessingUtil;->a:I

    .line 212
    .line 213
    :cond_4
    invoke-interface/range {p1 .. p1}, Lid1;->e()Lcd1;

    .line 214
    .line 215
    .line 216
    move-result-object v3

    .line 217
    if-nez v3, :cond_5

    .line 218
    .line 219
    const-string v0, "YUV to RGB acquireLatestImage failure"

    .line 220
    .line 221
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    return-object v1

    .line 225
    :cond_5
    new-instance v1, Lpb1;

    .line 226
    .line 227
    invoke-direct {v1, v3}, Lpb1;-><init>(Lcd1;)V

    .line 228
    .line 229
    .line 230
    new-instance v2, Lyc1;

    .line 231
    .line 232
    move-object/from16 v4, p0

    .line 233
    .line 234
    invoke-direct {v2, v3, v4, v0}, Lyc1;-><init>(Lcd1;Lcd1;B)V

    .line 235
    .line 236
    .line 237
    invoke-virtual {v1, v2}, Lov0;->d(Lnv0;)V

    .line 238
    .line 239
    .line 240
    return-object v1
.end method

.method public static e(Landroid/graphics/Bitmap;Ljava/nio/ByteBuffer;I)V
    .locals 7

    .line 1
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getRowBytes()I

    .line 2
    .line 3
    .line 4
    move-result v3

    .line 5
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v4

    .line 9
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 10
    .line 11
    .line 12
    move-result v5

    .line 13
    const/4 v6, 0x1

    .line 14
    move-object v0, p0

    .line 15
    move-object v1, p1

    .line 16
    move v2, p2

    .line 17
    invoke-static/range {v0 .. v6}, Landroidx/camera/core/ImageProcessingUtil;->nativeCopyBetweenByteBufferAndBitmap(Landroid/graphics/Bitmap;Ljava/nio/ByteBuffer;IIIIZ)I

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public static f(I)Z
    .locals 1

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    const/16 v0, 0x5a

    .line 4
    .line 5
    if-eq p0, v0, :cond_0

    .line 6
    .line 7
    const/16 v0, 0xb4

    .line 8
    .line 9
    if-eq p0, v0, :cond_0

    .line 10
    .line 11
    const/16 v0, 0x10e

    .line 12
    .line 13
    if-eq p0, v0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x1

    .line 18
    return p0
.end method

.method public static g(Lcd1;)Z
    .locals 2

    .line 1
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/16 v1, 0x23

    .line 6
    .line 7
    if-ne v0, v1, :cond_0

    .line 8
    .line 9
    invoke-interface {p0}, Lcd1;->m()[Lbd1;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    array-length p0, p0

    .line 14
    const/4 v0, 0x3

    .line 15
    if-ne p0, v0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public static h(Lcd1;Lid1;Landroid/media/ImageWriter;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;I)Lpb1;
    .locals 26

    .line 1
    invoke-static/range {p0 .. p0}, Landroidx/camera/core/ImageProcessingUtil;->g(Lcd1;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const-string v1, "ImageProcessingUtil"

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const-string v0, "Unsupported format for rotate YUV"

    .line 11
    .line 12
    invoke-static {v1, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-object v2

    .line 16
    :cond_0
    invoke-static/range {p6 .. p6}, Landroidx/camera/core/ImageProcessingUtil;->f(I)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    const-string v0, "Unsupported rotation degrees for rotate YUV"

    .line 23
    .line 24
    invoke-static {v1, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-object v2

    .line 28
    :cond_1
    if-nez p6, :cond_2

    .line 29
    .line 30
    return-object v2

    .line 31
    :cond_2
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 32
    .line 33
    .line 34
    move-result v22

    .line 35
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 36
    .line 37
    .line 38
    move-result v23

    .line 39
    invoke-interface/range {p0 .. p0}, Lcd1;->H0()Ljava/util/List;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const/4 v3, 0x0

    .line 44
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    check-cast v4, Lxc1;

    .line 49
    .line 50
    invoke-interface {v4}, Lxc1;->v()I

    .line 51
    .line 52
    .line 53
    move-result v4

    .line 54
    const/4 v5, 0x1

    .line 55
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v6

    .line 59
    check-cast v6, Lxc1;

    .line 60
    .line 61
    invoke-interface {v6}, Lxc1;->v()I

    .line 62
    .line 63
    .line 64
    move-result v6

    .line 65
    const/4 v7, 0x2

    .line 66
    invoke-interface {v0, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v8

    .line 70
    check-cast v8, Lxc1;

    .line 71
    .line 72
    invoke-interface {v8}, Lxc1;->v()I

    .line 73
    .line 74
    .line 75
    move-result v8

    .line 76
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v9

    .line 80
    check-cast v9, Lxc1;

    .line 81
    .line 82
    invoke-interface {v9}, Lxc1;->f0()I

    .line 83
    .line 84
    .line 85
    move-result v9

    .line 86
    invoke-virtual/range {p2 .. p2}, Landroid/media/ImageWriter;->dequeueInputImage()Landroid/media/Image;

    .line 87
    .line 88
    .line 89
    move-result-object v10

    .line 90
    if-nez v10, :cond_3

    .line 91
    .line 92
    move-object/from16 v25, v2

    .line 93
    .line 94
    goto/16 :goto_0

    .line 95
    .line 96
    :cond_3
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v11

    .line 100
    check-cast v11, Lxc1;

    .line 101
    .line 102
    invoke-interface {v11}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 103
    .line 104
    .line 105
    move-result-object v11

    .line 106
    invoke-static {v11}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    invoke-interface {v0, v5}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v12

    .line 113
    check-cast v12, Lxc1;

    .line 114
    .line 115
    invoke-interface {v12}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 116
    .line 117
    .line 118
    move-result-object v12

    .line 119
    invoke-static {v12}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    invoke-interface {v0, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    check-cast v0, Lxc1;

    .line 127
    .line 128
    invoke-interface {v0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 136
    .line 137
    .line 138
    move-result-object v13

    .line 139
    aget-object v13, v13, v3

    .line 140
    .line 141
    invoke-virtual {v13}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    .line 142
    .line 143
    .line 144
    move-result-object v13

    .line 145
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 146
    .line 147
    .line 148
    move-result-object v14

    .line 149
    aget-object v14, v14, v3

    .line 150
    .line 151
    invoke-virtual {v14}, Landroid/media/Image$Plane;->getRowStride()I

    .line 152
    .line 153
    .line 154
    move-result v14

    .line 155
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 156
    .line 157
    .line 158
    move-result-object v15

    .line 159
    aget-object v3, v15, v3

    .line 160
    .line 161
    invoke-virtual {v3}, Landroid/media/Image$Plane;->getPixelStride()I

    .line 162
    .line 163
    .line 164
    move-result v3

    .line 165
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 166
    .line 167
    .line 168
    move-result-object v15

    .line 169
    aget-object v15, v15, v5

    .line 170
    .line 171
    invoke-virtual {v15}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    .line 172
    .line 173
    .line 174
    move-result-object v15

    .line 175
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 176
    .line 177
    .line 178
    move-result-object v16

    .line 179
    aget-object v16, v16, v5

    .line 180
    .line 181
    invoke-virtual/range {v16 .. v16}, Landroid/media/Image$Plane;->getRowStride()I

    .line 182
    .line 183
    .line 184
    move-result v16

    .line 185
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 186
    .line 187
    .line 188
    move-result-object v17

    .line 189
    aget-object v17, v17, v5

    .line 190
    .line 191
    invoke-virtual/range {v17 .. v17}, Landroid/media/Image$Plane;->getPixelStride()I

    .line 192
    .line 193
    .line 194
    move-result v17

    .line 195
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 196
    .line 197
    .line 198
    move-result-object v18

    .line 199
    aget-object v18, v18, v7

    .line 200
    .line 201
    invoke-virtual/range {v18 .. v18}, Landroid/media/Image$Plane;->getBuffer()Ljava/nio/ByteBuffer;

    .line 202
    .line 203
    .line 204
    move-result-object v18

    .line 205
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 206
    .line 207
    .line 208
    move-result-object v19

    .line 209
    aget-object v19, v19, v7

    .line 210
    .line 211
    invoke-virtual/range {v19 .. v19}, Landroid/media/Image$Plane;->getRowStride()I

    .line 212
    .line 213
    .line 214
    move-result v19

    .line 215
    invoke-virtual {v10}, Landroid/media/Image;->getPlanes()[Landroid/media/Image$Plane;

    .line 216
    .line 217
    .line 218
    move-result-object v20

    .line 219
    aget-object v7, v20, v7

    .line 220
    .line 221
    invoke-virtual {v7}, Landroid/media/Image$Plane;->getPixelStride()I

    .line 222
    .line 223
    .line 224
    move-result v7

    .line 225
    move-object/from16 v20, p4

    .line 226
    .line 227
    move-object/from16 v21, p5

    .line 228
    .line 229
    move/from16 v24, p6

    .line 230
    .line 231
    move-object/from16 v25, v2

    .line 232
    .line 233
    move v2, v5

    .line 234
    move-object v5, v12

    .line 235
    move v12, v3

    .line 236
    move-object v3, v11

    .line 237
    move v11, v14

    .line 238
    move/from16 v14, v16

    .line 239
    .line 240
    move-object/from16 v16, v18

    .line 241
    .line 242
    move/from16 v18, v7

    .line 243
    .line 244
    move-object v7, v0

    .line 245
    move-object v0, v10

    .line 246
    move-object v10, v13

    .line 247
    move-object v13, v15

    .line 248
    move/from16 v15, v17

    .line 249
    .line 250
    move/from16 v17, v19

    .line 251
    .line 252
    move-object/from16 v19, p3

    .line 253
    .line 254
    invoke-static/range {v3 .. v24}, Landroidx/camera/core/ImageProcessingUtil;->nativeRotateYUV(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;III)I

    .line 255
    .line 256
    .line 257
    move-result v3

    .line 258
    if-eqz v3, :cond_4

    .line 259
    .line 260
    :goto_0
    const-string v0, "rotate YUV failure"

    .line 261
    .line 262
    invoke-static {v1, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    return-object v25

    .line 266
    :cond_4
    move-object/from16 v3, p2

    .line 267
    .line 268
    invoke-virtual {v3, v0}, Landroid/media/ImageWriter;->queueInputImage(Landroid/media/Image;)V

    .line 269
    .line 270
    .line 271
    invoke-interface/range {p1 .. p1}, Lid1;->e()Lcd1;

    .line 272
    .line 273
    .line 274
    move-result-object v0

    .line 275
    if-nez v0, :cond_5

    .line 276
    .line 277
    const-string v0, "YUV rotation acquireLatestImage failure"

    .line 278
    .line 279
    invoke-static {v1, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 280
    .line 281
    .line 282
    return-object v25

    .line 283
    :cond_5
    new-instance v1, Lpb1;

    .line 284
    .line 285
    invoke-direct {v1, v0}, Lpb1;-><init>(Lcd1;)V

    .line 286
    .line 287
    .line 288
    new-instance v3, Lyc1;

    .line 289
    .line 290
    move-object/from16 v4, p0

    .line 291
    .line 292
    invoke-direct {v3, v0, v4, v2}, Lyc1;-><init>(Lcd1;Lcd1;B)V

    .line 293
    .line 294
    .line 295
    invoke-virtual {v1, v3}, Lov0;->d(Lnv0;)V

    .line 296
    .line 297
    .line 298
    return-object v1
.end method

.method public static i(Lcd1;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;I)Lpb1;
    .locals 25

    .line 1
    move/from16 v0, p6

    .line 2
    .line 3
    invoke-static/range {p0 .. p0}, Landroidx/camera/core/ImageProcessingUtil;->g(Lcd1;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const-string v2, "ImageProcessingUtil"

    .line 8
    .line 9
    const/16 v23, 0x0

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    const-string v0, "Unsupported format for rotate YUV"

    .line 14
    .line 15
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-object v23

    .line 19
    :cond_0
    invoke-static {v0}, Landroidx/camera/core/ImageProcessingUtil;->f(I)Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_1

    .line 24
    .line 25
    const-string v0, "Unsupported rotation degrees for rotate YUV"

    .line 26
    .line 27
    invoke-static {v2, v0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-object v23

    .line 31
    :cond_1
    const/4 v1, 0x2

    .line 32
    const/4 v3, 0x1

    .line 33
    if-nez v0, :cond_2

    .line 34
    .line 35
    invoke-interface/range {p0 .. p0}, Lcd1;->H0()Ljava/util/List;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    invoke-interface {v4}, Ljava/util/List;->size()I

    .line 40
    .line 41
    .line 42
    move-result v5

    .line 43
    const/4 v6, 0x3

    .line 44
    if-ne v5, v6, :cond_2

    .line 45
    .line 46
    invoke-interface {v4, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    check-cast v5, Lxc1;

    .line 51
    .line 52
    invoke-interface {v5}, Lxc1;->f0()I

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    if-ne v5, v1, :cond_2

    .line 57
    .line 58
    invoke-interface {v4, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    check-cast v5, Lxc1;

    .line 63
    .line 64
    invoke-interface {v5}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    invoke-interface {v4, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v4

    .line 75
    check-cast v4, Lxc1;

    .line 76
    .line 77
    invoke-interface {v4}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 78
    .line 79
    .line 80
    move-result-object v4

    .line 81
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    invoke-static {v5, v4}, Landroidx/camera/core/ImageProcessingUtil;->nativeGetYUVImageVUOff(Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;)I

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    const/4 v5, -0x1

    .line 89
    if-ne v4, v5, :cond_2

    .line 90
    .line 91
    return-object v23

    .line 92
    :cond_2
    rem-int/lit16 v4, v0, 0xb4

    .line 93
    .line 94
    if-nez v4, :cond_3

    .line 95
    .line 96
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 97
    .line 98
    .line 99
    move-result v4

    .line 100
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 101
    .line 102
    .line 103
    move-result v5

    .line 104
    :goto_0
    move v9, v4

    .line 105
    move/from16 v24, v5

    .line 106
    .line 107
    goto :goto_1

    .line 108
    :cond_3
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 113
    .line 114
    .line 115
    move-result v5

    .line 116
    goto :goto_0

    .line 117
    :goto_1
    invoke-virtual/range {p5 .. p5}, Ljava/nio/Buffer;->limit()I

    .line 118
    .line 119
    .line 120
    move-result v4

    .line 121
    sub-int/2addr v4, v3

    .line 122
    move-object/from16 v10, p5

    .line 123
    .line 124
    invoke-static {v10, v3, v4}, Landroidx/camera/core/ImageProcessingUtil;->nativeNewDirectByteBuffer(Ljava/nio/ByteBuffer;II)Ljava/nio/ByteBuffer;

    .line 125
    .line 126
    .line 127
    move-result-object v11

    .line 128
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 129
    .line 130
    .line 131
    move-result-object v4

    .line 132
    const/4 v5, 0x0

    .line 133
    aget-object v4, v4, v5

    .line 134
    .line 135
    invoke-interface {v4}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 140
    .line 141
    .line 142
    move-result-object v6

    .line 143
    aget-object v5, v6, v5

    .line 144
    .line 145
    invoke-interface {v5}, Lxc1;->v()I

    .line 146
    .line 147
    .line 148
    move-result v5

    .line 149
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 150
    .line 151
    .line 152
    move-result-object v6

    .line 153
    aget-object v6, v6, v3

    .line 154
    .line 155
    invoke-interface {v6}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 156
    .line 157
    .line 158
    move-result-object v6

    .line 159
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 160
    .line 161
    .line 162
    move-result-object v7

    .line 163
    aget-object v3, v7, v3

    .line 164
    .line 165
    invoke-interface {v3}, Lxc1;->v()I

    .line 166
    .line 167
    .line 168
    move-result v3

    .line 169
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 170
    .line 171
    .line 172
    move-result-object v7

    .line 173
    aget-object v7, v7, v1

    .line 174
    .line 175
    invoke-interface {v7}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 176
    .line 177
    .line 178
    move-result-object v7

    .line 179
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 180
    .line 181
    .line 182
    move-result-object v8

    .line 183
    aget-object v8, v8, v1

    .line 184
    .line 185
    invoke-interface {v8}, Lxc1;->v()I

    .line 186
    .line 187
    .line 188
    move-result v8

    .line 189
    invoke-interface/range {p0 .. p0}, Lcd1;->m()[Lbd1;

    .line 190
    .line 191
    .line 192
    move-result-object v12

    .line 193
    aget-object v1, v12, v1

    .line 194
    .line 195
    invoke-interface {v1}, Lxc1;->f0()I

    .line 196
    .line 197
    .line 198
    move-result v1

    .line 199
    invoke-interface/range {p0 .. p0}, Lcd1;->b()I

    .line 200
    .line 201
    .line 202
    move-result v20

    .line 203
    invoke-interface/range {p0 .. p0}, Lcd1;->a()I

    .line 204
    .line 205
    .line 206
    move-result v21

    .line 207
    const/4 v10, 0x1

    .line 208
    const/4 v13, 0x2

    .line 209
    const/16 v16, 0x2

    .line 210
    .line 211
    move v12, v9

    .line 212
    move v15, v9

    .line 213
    move-object/from16 v17, p1

    .line 214
    .line 215
    move-object/from16 v18, p2

    .line 216
    .line 217
    move-object/from16 v19, p3

    .line 218
    .line 219
    move-object/from16 v14, p5

    .line 220
    .line 221
    move/from16 v22, v0

    .line 222
    .line 223
    move-object v0, v2

    .line 224
    move v2, v5

    .line 225
    move-object v5, v7

    .line 226
    move v7, v1

    .line 227
    move-object v1, v4

    .line 228
    move v4, v3

    .line 229
    move-object v3, v6

    .line 230
    move v6, v8

    .line 231
    move-object/from16 v8, p4

    .line 232
    .line 233
    invoke-static/range {v1 .. v22}, Landroidx/camera/core/ImageProcessingUtil;->nativeRotateYUV(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;III)I

    .line 234
    .line 235
    .line 236
    move-result v1

    .line 237
    if-eqz v1, :cond_4

    .line 238
    .line 239
    const-string v1, "rotate YUV failure"

    .line 240
    .line 241
    invoke-static {v0, v1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    return-object v23

    .line 245
    :cond_4
    new-instance v0, Lpb1;

    .line 246
    .line 247
    new-instance v6, Lad1;

    .line 248
    .line 249
    move-object v7, v11

    .line 250
    move v11, v9

    .line 251
    move-object v9, v7

    .line 252
    move-object/from16 v7, p0

    .line 253
    .line 254
    move-object/from16 v8, p4

    .line 255
    .line 256
    move-object/from16 v10, p5

    .line 257
    .line 258
    move/from16 v12, v24

    .line 259
    .line 260
    invoke-direct/range {v6 .. v12}, Lad1;-><init>(Lcd1;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;II)V

    .line 261
    .line 262
    .line 263
    invoke-direct {v0, v6}, Lpb1;-><init>(Lcd1;)V

    .line 264
    .line 265
    .line 266
    return-object v0
.end method

.method public static j([BLandroid/view/Surface;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Landroidx/camera/core/ImageProcessingUtil;->nativeWriteJpegToSurface([BLandroid/view/Surface;)I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    const-string p0, "ImageProcessingUtil"

    .line 11
    .line 12
    const-string p1, "Failed to enqueue JPEG image."

    .line 13
    .line 14
    invoke-static {p0, p1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private static native nativeConvertAndroid420ToABGR(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIILandroid/view/Surface;Ljava/nio/ByteBuffer;IIIIII)I
.end method

.method private static native nativeConvertAndroid420ToBitmap(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIILandroid/graphics/Bitmap;III)I
.end method

.method private static native nativeCopyBetweenByteBufferAndBitmap(Landroid/graphics/Bitmap;Ljava/nio/ByteBuffer;IIIIZ)I
.end method

.method public static native nativeGetYUVImageVUOff(Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;)I
.end method

.method public static native nativeNewDirectByteBuffer(Ljava/nio/ByteBuffer;II)Ljava/nio/ByteBuffer;
.end method

.method private static native nativeRotateYUV(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;IILjava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;III)I
.end method

.method private static native nativeShiftPixel(Ljava/nio/ByteBuffer;ILjava/nio/ByteBuffer;ILjava/nio/ByteBuffer;IIIIIIII)I
.end method

.method private static native nativeWriteJpegToSurface([BLandroid/view/Surface;)I
.end method
