.class public final Ld62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/concurrent/Executor;

.field public final b:Landroid/hardware/camera2/CameraCharacteristics;

.field public c:Lnu0;

.field public d:Ldf;

.field public e:Liw1;

.field public f:Leo2;

.field public g:La24;

.field public h:Lhw1;

.field public i:Lgw1;

.field public j:La24;

.field public k:Liw1;

.field public l:La24;

.field public final m:Lf82;

.field public final n:Z


# direct methods
.method public constructor <init>(Ljava/util/concurrent/Executor;Landroid/hardware/camera2/CameraCharacteristics;)V
    .locals 3

    .line 1
    sget-object v0, Lte0;->a:Lf82;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const-class v1, Landroidx/camera/core/internal/compat/quirk/LowMemoryQuirk;

    .line 7
    .line 8
    sget-object v2, Lte0;->a:Lf82;

    .line 9
    .line 10
    invoke-virtual {v2, v1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    new-instance v1, Lzj2;

    .line 17
    .line 18
    invoke-direct {v1, p1}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 19
    .line 20
    .line 21
    iput-object v1, p0, Ld62;->a:Ljava/util/concurrent/Executor;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iput-object p1, p0, Ld62;->a:Ljava/util/concurrent/Executor;

    .line 25
    .line 26
    :goto_0
    iput-object p2, p0, Ld62;->b:Landroid/hardware/camera2/CameraCharacteristics;

    .line 27
    .line 28
    iput-object v0, p0, Ld62;->m:Lf82;

    .line 29
    .line 30
    const-class p1, Landroidx/camera/core/internal/compat/quirk/IncorrectJpegMetadataQuirk;

    .line 31
    .line 32
    invoke-virtual {v0, p1}, Lf82;->a(Ljava/lang/Class;)Z

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    iput-boolean p1, p0, Ld62;->n:Z

    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final a(Lef;)Lcd1;
    .locals 14

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "processInMemoryCapture: request ID = "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p1, Lef;->a:Lf62;

    .line 9
    .line 10
    iget v2, v1, Lf62;->a:I

    .line 11
    .line 12
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v2, "ProcessingNode"

    .line 20
    .line 21
    invoke-static {v2, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Ld62;->e:Liw1;

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Liw1;->apply(Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    check-cast p1, Lbf;

    .line 31
    .line 32
    iget-object v0, p0, Ld62;->d:Ldf;

    .line 33
    .line 34
    iget-object v0, v0, Ldf;->d:Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    const/4 v3, 0x1

    .line 41
    xor-int/2addr v2, v3

    .line 42
    invoke-static {v2}, Lsv3;->b(Z)V

    .line 43
    .line 44
    .line 45
    const/4 v2, 0x0

    .line 46
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    check-cast v2, Ljava/lang/Integer;

    .line 51
    .line 52
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    iget v4, p1, Lbf;->c:I

    .line 57
    .line 58
    const/16 v5, 0x23

    .line 59
    .line 60
    if-eq v4, v5, :cond_0

    .line 61
    .line 62
    iget-boolean v4, p0, Ld62;->n:Z

    .line 63
    .line 64
    if-eqz v4, :cond_1

    .line 65
    .line 66
    :cond_0
    const/16 v4, 0x100

    .line 67
    .line 68
    if-ne v2, v4, :cond_1

    .line 69
    .line 70
    iget-object v2, p0, Ld62;->f:Leo2;

    .line 71
    .line 72
    iget v4, v1, Lf62;->f:I

    .line 73
    .line 74
    new-instance v5, Lse;

    .line 75
    .line 76
    invoke-direct {v5, p1, v4}, Lse;-><init>(Lbf;I)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v2, v5}, Leo2;->h(Ljava/lang/Object;)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    check-cast p1, Lbf;

    .line 84
    .line 85
    iget-object v2, p1, Lbf;->d:Landroid/util/Size;

    .line 86
    .line 87
    iget-object v4, p0, Ld62;->k:Liw1;

    .line 88
    .line 89
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 90
    .line 91
    .line 92
    new-instance v4, Lbh2;

    .line 93
    .line 94
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 95
    .line 96
    .line 97
    move-result v5

    .line 98
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 99
    .line 100
    .line 101
    move-result v6

    .line 102
    const/4 v8, 0x2

    .line 103
    const-wide/16 v9, 0x0

    .line 104
    .line 105
    const/16 v7, 0x100

    .line 106
    .line 107
    invoke-static/range {v5 .. v10}, Lzu1;->a(IIIIJ)Lw5;

    .line 108
    .line 109
    .line 110
    move-result-object v2

    .line 111
    invoke-direct {v4, v2}, Lbh2;-><init>(Lid1;)V

    .line 112
    .line 113
    .line 114
    iget-object v2, p1, Lbf;->a:Ljava/lang/Object;

    .line 115
    .line 116
    check-cast v2, [B

    .line 117
    .line 118
    invoke-static {v4, v2}, Landroidx/camera/core/ImageProcessingUtil;->b(Lbh2;[B)Lcd1;

    .line 119
    .line 120
    .line 121
    move-result-object v6

    .line 122
    invoke-virtual {v4}, Lbh2;->c()V

    .line 123
    .line 124
    .line 125
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    iget-object v7, p1, Lbf;->b:Llo0;

    .line 129
    .line 130
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    iget-object v10, p1, Lbf;->e:Landroid/graphics/Rect;

    .line 134
    .line 135
    iget v11, p1, Lbf;->f:I

    .line 136
    .line 137
    iget-object v12, p1, Lbf;->g:Landroid/graphics/Matrix;

    .line 138
    .line 139
    iget-object v13, p1, Lbf;->h:Lyq;

    .line 140
    .line 141
    new-instance v9, Landroid/util/Size;

    .line 142
    .line 143
    move-object p1, v6

    .line 144
    check-cast p1, Lov0;

    .line 145
    .line 146
    invoke-virtual {p1}, Lov0;->b()I

    .line 147
    .line 148
    .line 149
    move-result v2

    .line 150
    invoke-virtual {p1}, Lov0;->a()I

    .line 151
    .line 152
    .line 153
    move-result v4

    .line 154
    invoke-direct {v9, v2, v4}, Landroid/util/Size;-><init>(II)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {p1}, Lov0;->getFormat()I

    .line 158
    .line 159
    .line 160
    new-instance v5, Lbf;

    .line 161
    .line 162
    invoke-virtual {p1}, Lov0;->getFormat()I

    .line 163
    .line 164
    .line 165
    move-result v8

    .line 166
    invoke-direct/range {v5 .. v13}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 167
    .line 168
    .line 169
    move-object p1, v5

    .line 170
    :cond_1
    iget-object p0, p0, Ld62;->j:La24;

    .line 171
    .line 172
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 173
    .line 174
    .line 175
    iget-object p0, p1, Lbf;->a:Ljava/lang/Object;

    .line 176
    .line 177
    check-cast p0, Lcd1;

    .line 178
    .line 179
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 180
    .line 181
    .line 182
    move-result-object v2

    .line 183
    invoke-interface {v2}, Lnc1;->e()Lmu2;

    .line 184
    .line 185
    .line 186
    move-result-object v5

    .line 187
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 188
    .line 189
    .line 190
    move-result-object v2

    .line 191
    invoke-interface {v2}, Lnc1;->h()J

    .line 192
    .line 193
    .line 194
    move-result-wide v6

    .line 195
    iget v8, p1, Lbf;->f:I

    .line 196
    .line 197
    iget-object v9, p1, Lbf;->g:Landroid/graphics/Matrix;

    .line 198
    .line 199
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 200
    .line 201
    .line 202
    move-result-object v2

    .line 203
    invoke-interface {v2}, Lnc1;->g()I

    .line 204
    .line 205
    .line 206
    move-result v10

    .line 207
    new-instance v4, Lte;

    .line 208
    .line 209
    invoke-direct/range {v4 .. v10}, Lte;-><init>(Lmu2;JILandroid/graphics/Matrix;I)V

    .line 210
    .line 211
    .line 212
    new-instance v2, Lad1;

    .line 213
    .line 214
    iget-object v5, p1, Lbf;->d:Landroid/util/Size;

    .line 215
    .line 216
    invoke-direct {v2, p0, v5, v4}, Lad1;-><init>(Lcd1;Landroid/util/Size;Lnc1;)V

    .line 217
    .line 218
    .line 219
    iget-object p0, p1, Lbf;->e:Landroid/graphics/Rect;

    .line 220
    .line 221
    invoke-virtual {v2, p0}, Lad1;->e(Landroid/graphics/Rect;)V

    .line 222
    .line 223
    .line 224
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 225
    .line 226
    .line 227
    move-result p0

    .line 228
    if-le p0, v3, :cond_2

    .line 229
    .line 230
    iget-object p0, v1, Lf62;->b:Lyf;

    .line 231
    .line 232
    invoke-interface {v2}, Lcd1;->getFormat()I

    .line 233
    .line 234
    .line 235
    move-result p1

    .line 236
    invoke-virtual {p0, p1}, Lyf;->b(I)V

    .line 237
    .line 238
    .line 239
    :cond_2
    return-object v2
.end method

.method public final b(Lef;)Lxb1;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    new-instance v2, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v3, "processOnDiskCapture: request ID = "

    .line 8
    .line 9
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    iget-object v3, v1, Lef;->a:Lf62;

    .line 13
    .line 14
    iget v4, v3, Lf62;->a:I

    .line 15
    .line 16
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    const-string v4, "ProcessingNode"

    .line 24
    .line 25
    invoke-static {v4, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object v2, v0, Ld62;->d:Ldf;

    .line 29
    .line 30
    iget-object v2, v2, Ldf;->d:Ljava/util/ArrayList;

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    const/4 v5, 0x1

    .line 37
    xor-int/2addr v4, v5

    .line 38
    invoke-static {v4}, Lsv3;->b(Z)V

    .line 39
    .line 40
    .line 41
    const/4 v4, 0x0

    .line 42
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    check-cast v6, Ljava/lang/Integer;

    .line 47
    .line 48
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 49
    .line 50
    .line 51
    move-result v7

    .line 52
    invoke-static {v7}, Lzz1;->d(I)Z

    .line 53
    .line 54
    .line 55
    move-result v8

    .line 56
    const/16 v9, 0x20

    .line 57
    .line 58
    if-nez v8, :cond_0

    .line 59
    .line 60
    if-eq v7, v9, :cond_0

    .line 61
    .line 62
    move v8, v4

    .line 63
    goto :goto_0

    .line 64
    :cond_0
    move v8, v5

    .line 65
    :goto_0
    new-instance v10, Ljava/lang/StringBuilder;

    .line 66
    .line 67
    const-string v11, "On-disk capture only support JPEG and JPEG/R and RAW output formats. Output format: "

    .line 68
    .line 69
    invoke-direct {v10, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v10, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v6

    .line 79
    invoke-static {v6, v8}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 80
    .line 81
    .line 82
    iget-object v6, v3, Lf62;->c:Ltl0;

    .line 83
    .line 84
    iget-object v8, v3, Lf62;->b:Lyf;

    .line 85
    .line 86
    iget v3, v3, Lf62;->f:I

    .line 87
    .line 88
    if-eqz v6, :cond_1

    .line 89
    .line 90
    move v10, v5

    .line 91
    goto :goto_1

    .line 92
    :cond_1
    move v10, v4

    .line 93
    :goto_1
    const-string v11, "OutputFileOptions cannot be empty"

    .line 94
    .line 95
    invoke-static {v11, v10}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 96
    .line 97
    .line 98
    iget-object v10, v0, Ld62;->e:Liw1;

    .line 99
    .line 100
    invoke-virtual {v10, v1}, Liw1;->apply(Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    check-cast v1, Lbf;

    .line 105
    .line 106
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    const/4 v10, 0x0

    .line 111
    if-le v2, v5, :cond_3

    .line 112
    .line 113
    const-string v2, "The number of OutputFileOptions for simultaneous capture should be at least two"

    .line 114
    .line 115
    invoke-static {v2, v4}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 116
    .line 117
    .line 118
    iget v2, v1, Lbf;->c:I

    .line 119
    .line 120
    if-ne v2, v9, :cond_2

    .line 121
    .line 122
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    invoke-virtual {v0, v1, v6}, Ld62;->c(Lbf;Ltl0;)Lxb1;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    invoke-virtual {v8, v9}, Lyf;->b(I)V

    .line 130
    .line 131
    .line 132
    return-object v0

    .line 133
    :cond_2
    throw v10

    .line 134
    :cond_3
    if-eq v7, v9, :cond_b

    .line 135
    .line 136
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    iget-object v2, v0, Ld62;->f:Leo2;

    .line 140
    .line 141
    new-instance v7, Lse;

    .line 142
    .line 143
    invoke-direct {v7, v1, v3}, Lse;-><init>(Lbf;I)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v2, v7}, Leo2;->h(Ljava/lang/Object;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object v1

    .line 150
    check-cast v1, Lbf;

    .line 151
    .line 152
    iget-object v2, v1, Lbf;->e:Landroid/graphics/Rect;

    .line 153
    .line 154
    iget-object v7, v1, Lbf;->d:Landroid/util/Size;

    .line 155
    .line 156
    invoke-static {v2, v7}, Lwy2;->c(Landroid/graphics/Rect;Landroid/util/Size;)Z

    .line 157
    .line 158
    .line 159
    move-result v2

    .line 160
    const/16 v7, 0x100

    .line 161
    .line 162
    if-eqz v2, :cond_6

    .line 163
    .line 164
    iget v2, v1, Lbf;->c:I

    .line 165
    .line 166
    invoke-static {v2}, Lzz1;->d(I)Z

    .line 167
    .line 168
    .line 169
    move-result v2

    .line 170
    invoke-static {v10, v2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 171
    .line 172
    .line 173
    iget-object v2, v0, Ld62;->i:Lgw1;

    .line 174
    .line 175
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 176
    .line 177
    .line 178
    iget-object v2, v1, Lbf;->e:Landroid/graphics/Rect;

    .line 179
    .line 180
    iget-object v8, v1, Lbf;->a:Ljava/lang/Object;

    .line 181
    .line 182
    check-cast v8, [B

    .line 183
    .line 184
    :try_start_0
    array-length v9, v8

    .line 185
    invoke-static {v8, v4, v9, v4}, Landroid/graphics/BitmapRegionDecoder;->newInstance([BIIZ)Landroid/graphics/BitmapRegionDecoder;

    .line 186
    .line 187
    .line 188
    move-result-object v8
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2

    .line 189
    new-instance v9, Landroid/graphics/BitmapFactory$Options;

    .line 190
    .line 191
    invoke-direct {v9}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 192
    .line 193
    .line 194
    invoke-virtual {v8, v2, v9}, Landroid/graphics/BitmapRegionDecoder;->decodeRegion(Landroid/graphics/Rect;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 195
    .line 196
    .line 197
    move-result-object v8

    .line 198
    iget-object v13, v1, Lbf;->b:Llo0;

    .line 199
    .line 200
    invoke-static {v13}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 201
    .line 202
    .line 203
    new-instance v9, Landroid/graphics/Rect;

    .line 204
    .line 205
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getWidth()I

    .line 206
    .line 207
    .line 208
    move-result v11

    .line 209
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getHeight()I

    .line 210
    .line 211
    .line 212
    move-result v12

    .line 213
    invoke-direct {v9, v4, v4, v11, v12}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 214
    .line 215
    .line 216
    iget v11, v1, Lbf;->f:I

    .line 217
    .line 218
    iget-object v12, v1, Lbf;->g:Landroid/graphics/Matrix;

    .line 219
    .line 220
    sget-object v14, Lwy2;->a:Landroid/graphics/RectF;

    .line 221
    .line 222
    new-instance v14, Landroid/graphics/Matrix;

    .line 223
    .line 224
    invoke-direct {v14, v12}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 225
    .line 226
    .line 227
    iget v12, v2, Landroid/graphics/Rect;->left:I

    .line 228
    .line 229
    neg-int v12, v12

    .line 230
    int-to-float v12, v12

    .line 231
    iget v2, v2, Landroid/graphics/Rect;->top:I

    .line 232
    .line 233
    neg-int v2, v2

    .line 234
    int-to-float v2, v2

    .line 235
    invoke-virtual {v14, v12, v2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 236
    .line 237
    .line 238
    iget-object v1, v1, Lbf;->h:Lyq;

    .line 239
    .line 240
    new-instance v15, Landroid/util/Size;

    .line 241
    .line 242
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getWidth()I

    .line 243
    .line 244
    .line 245
    move-result v2

    .line 246
    invoke-virtual {v8}, Landroid/graphics/Bitmap;->getHeight()I

    .line 247
    .line 248
    .line 249
    move-result v12

    .line 250
    invoke-direct {v15, v2, v12}, Landroid/util/Size;-><init>(II)V

    .line 251
    .line 252
    .line 253
    if-eqz v1, :cond_5

    .line 254
    .line 255
    iget-object v2, v0, Ld62;->g:La24;

    .line 256
    .line 257
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 258
    .line 259
    .line 260
    new-instance v2, Ljava/io/ByteArrayOutputStream;

    .line 261
    .line 262
    invoke-direct {v2}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 263
    .line 264
    .line 265
    sget-object v10, Landroid/graphics/Bitmap$CompressFormat;->JPEG:Landroid/graphics/Bitmap$CompressFormat;

    .line 266
    .line 267
    invoke-virtual {v8, v10, v3, v2}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 268
    .line 269
    .line 270
    invoke-virtual {v2}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 271
    .line 272
    .line 273
    move-result-object v12

    .line 274
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 275
    .line 276
    const/16 v3, 0x22

    .line 277
    .line 278
    if-lt v2, v3, :cond_4

    .line 279
    .line 280
    invoke-static {v8}, Ld1;->i(Landroid/graphics/Bitmap;)Z

    .line 281
    .line 282
    .line 283
    move-result v2

    .line 284
    if-eqz v2, :cond_4

    .line 285
    .line 286
    const/16 v2, 0x1005

    .line 287
    .line 288
    :goto_2
    move/from16 v17, v11

    .line 289
    .line 290
    goto :goto_3

    .line 291
    :cond_4
    move v2, v7

    .line 292
    goto :goto_2

    .line 293
    :goto_3
    new-instance v11, Lbf;

    .line 294
    .line 295
    move-object/from16 v19, v1

    .line 296
    .line 297
    move-object/from16 v16, v9

    .line 298
    .line 299
    move-object/from16 v18, v14

    .line 300
    .line 301
    move v14, v2

    .line 302
    invoke-direct/range {v11 .. v19}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 303
    .line 304
    .line 305
    move-object v10, v11

    .line 306
    goto :goto_4

    .line 307
    :cond_5
    const-string v1, "Null cameraCaptureResult"

    .line 308
    .line 309
    invoke-static {v1}, Lkk;->n(Ljava/lang/String;)V

    .line 310
    .line 311
    .line 312
    :goto_4
    move-object v1, v10

    .line 313
    :cond_6
    iget-object v0, v0, Ld62;->h:Lhw1;

    .line 314
    .line 315
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 316
    .line 317
    .line 318
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 319
    .line 320
    .line 321
    invoke-static {v6}, Lu04;->b(Ltl0;)Ljava/io/File;

    .line 322
    .line 323
    .line 324
    move-result-object v0

    .line 325
    iget-object v2, v1, Lbf;->a:Ljava/lang/Object;

    .line 326
    .line 327
    check-cast v2, [B

    .line 328
    .line 329
    :try_start_1
    new-instance v3, Ljava/io/FileOutputStream;

    .line 330
    .line 331
    invoke-direct {v3, v0}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 332
    .line 333
    .line 334
    :try_start_2
    new-instance v8, Lnu0;

    .line 335
    .line 336
    const/16 v9, 0x10

    .line 337
    .line 338
    invoke-direct {v8, v9}, Lnu0;-><init>(B)V

    .line 339
    .line 340
    .line 341
    invoke-virtual {v8, v2}, Lnu0;->h([B)I

    .line 342
    .line 343
    .line 344
    move-result v8

    .line 345
    invoke-virtual {v3, v2, v4, v8}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 346
    .line 347
    .line 348
    :try_start_3
    invoke-virtual {v3}, Ljava/io/FileOutputStream;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_1

    .line 349
    .line 350
    .line 351
    iget-object v2, v1, Lbf;->b:Llo0;

    .line 352
    .line 353
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 354
    .line 355
    .line 356
    iget v1, v1, Lbf;->f:I

    .line 357
    .line 358
    :try_start_4
    invoke-virtual {v0}, Ljava/io/File;->toString()Ljava/lang/String;

    .line 359
    .line 360
    .line 361
    move-result-object v3

    .line 362
    new-instance v8, Llo0;

    .line 363
    .line 364
    new-instance v9, Lxo0;

    .line 365
    .line 366
    invoke-direct {v9, v3}, Lxo0;-><init>(Ljava/lang/String;)V

    .line 367
    .line 368
    .line 369
    invoke-direct {v8, v9}, Llo0;-><init>(Lxo0;)V

    .line 370
    .line 371
    .line 372
    new-instance v3, Ljava/util/ArrayList;

    .line 373
    .line 374
    sget-object v10, Llo0;->e:Ljava/util/List;

    .line 375
    .line 376
    invoke-direct {v3, v10}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 377
    .line 378
    .line 379
    sget-object v10, Llo0;->f:Ljava/util/List;

    .line 380
    .line 381
    invoke-virtual {v3, v10}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 382
    .line 383
    .line 384
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 385
    .line 386
    .line 387
    move-result v10

    .line 388
    :cond_7
    :goto_5
    if-ge v4, v10, :cond_8

    .line 389
    .line 390
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 391
    .line 392
    .line 393
    move-result-object v11

    .line 394
    add-int/lit8 v4, v4, 0x1

    .line 395
    .line 396
    check-cast v11, Ljava/lang/String;

    .line 397
    .line 398
    iget-object v12, v2, Llo0;->a:Lxo0;

    .line 399
    .line 400
    invoke-virtual {v12, v11}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 401
    .line 402
    .line 403
    move-result-object v12

    .line 404
    invoke-virtual {v9, v11}, Lxo0;->c(Ljava/lang/String;)Ljava/lang/String;

    .line 405
    .line 406
    .line 407
    move-result-object v13

    .line 408
    if-eqz v12, :cond_7

    .line 409
    .line 410
    invoke-virtual {v12, v13}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 411
    .line 412
    .line 413
    move-result v13

    .line 414
    if-nez v13, :cond_7

    .line 415
    .line 416
    invoke-virtual {v9, v11, v12}, Lxo0;->G(Ljava/lang/String;Ljava/lang/String;)V

    .line 417
    .line 418
    .line 419
    goto :goto_5

    .line 420
    :cond_8
    invoke-virtual {v8}, Llo0;->b()I

    .line 421
    .line 422
    .line 423
    move-result v2

    .line 424
    if-nez v2, :cond_9

    .line 425
    .line 426
    if-eqz v1, :cond_9

    .line 427
    .line 428
    invoke-virtual {v8, v1}, Llo0;->c(I)V

    .line 429
    .line 430
    .line 431
    :cond_9
    iget-object v1, v6, Ltl0;->Y:Ljava/lang/Object;

    .line 432
    .line 433
    check-cast v1, Lub1;

    .line 434
    .line 435
    iget-boolean v1, v1, Lub1;->X:Z

    .line 436
    .line 437
    if-eqz v1, :cond_a

    .line 438
    .line 439
    invoke-virtual {v8}, Llo0;->a()V

    .line 440
    .line 441
    .line 442
    :cond_a
    invoke-virtual {v8}, Llo0;->d()V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 443
    .line 444
    .line 445
    invoke-static {v0, v6}, Lu04;->c(Ljava/io/File;Ltl0;)Landroid/net/Uri;

    .line 446
    .line 447
    .line 448
    new-instance v0, Lxb1;

    .line 449
    .line 450
    invoke-direct {v0, v7}, Lxb1;-><init>(I)V

    .line 451
    .line 452
    .line 453
    return-object v0

    .line 454
    :catch_0
    move-exception v0

    .line 455
    new-instance v1, Lcc1;

    .line 456
    .line 457
    const-string v2, "Failed to update Exif data"

    .line 458
    .line 459
    invoke-direct {v1, v2, v5, v0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 460
    .line 461
    .line 462
    throw v1

    .line 463
    :catchall_0
    move-exception v0

    .line 464
    move-object v1, v0

    .line 465
    :try_start_5
    invoke-virtual {v3}, Ljava/io/FileOutputStream;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 466
    .line 467
    .line 468
    goto :goto_6

    .line 469
    :catchall_1
    move-exception v0

    .line 470
    :try_start_6
    invoke-virtual {v1, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 471
    .line 472
    .line 473
    :goto_6
    throw v1
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_1

    .line 474
    :catch_1
    move-exception v0

    .line 475
    new-instance v1, Lcc1;

    .line 476
    .line 477
    const-string v2, "Failed to write to temp file"

    .line 478
    .line 479
    invoke-direct {v1, v2, v5, v0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 480
    .line 481
    .line 482
    throw v1

    .line 483
    :catch_2
    move-exception v0

    .line 484
    new-instance v1, Lcc1;

    .line 485
    .line 486
    const-string v2, "Failed to decode JPEG."

    .line 487
    .line 488
    invoke-direct {v1, v2, v5, v0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 489
    .line 490
    .line 491
    throw v1

    .line 492
    :cond_b
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 493
    .line 494
    .line 495
    invoke-virtual {v0, v1, v6}, Ld62;->c(Lbf;Ltl0;)Lxb1;

    .line 496
    .line 497
    .line 498
    move-result-object v0

    .line 499
    return-object v0
.end method

.method public final c(Lbf;Ltl0;)Lxb1;
    .locals 6

    .line 1
    iget-object v0, p0, Ld62;->c:Lnu0;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    if-nez v0, :cond_2

    .line 6
    .line 7
    iget-object v0, p0, Ld62;->b:Landroid/hardware/camera2/CameraCharacteristics;

    .line 8
    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    iget-object v3, p1, Lbf;->h:Lyq;

    .line 12
    .line 13
    invoke-interface {v3}, Lyq;->l()Landroid/hardware/camera2/CaptureResult;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    new-instance v3, Lnu0;

    .line 20
    .line 21
    iget-object v4, p1, Lbf;->h:Lyq;

    .line 22
    .line 23
    invoke-interface {v4}, Lyq;->l()Landroid/hardware/camera2/CaptureResult;

    .line 24
    .line 25
    .line 26
    move-result-object v4

    .line 27
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    new-instance v5, Landroid/hardware/camera2/DngCreator;

    .line 31
    .line 32
    invoke-direct {v5, v0, v4}, Landroid/hardware/camera2/DngCreator;-><init>(Landroid/hardware/camera2/CameraCharacteristics;Landroid/hardware/camera2/CaptureResult;)V

    .line 33
    .line 34
    .line 35
    const/16 v0, 0xb

    .line 36
    .line 37
    invoke-direct {v3, v0, v2}, Lnu0;-><init>(BZ)V

    .line 38
    .line 39
    .line 40
    iput-object v5, v3, Lnu0;->X:Ljava/lang/Object;

    .line 41
    .line 42
    iput-object v3, p0, Ld62;->c:Lnu0;

    .line 43
    .line 44
    move-object v0, v3

    .line 45
    goto :goto_0

    .line 46
    :cond_0
    new-instance p0, Lcc1;

    .line 47
    .line 48
    const-string p1, "CameraCaptureResult is null, DngCreator cannot be created"

    .line 49
    .line 50
    invoke-direct {p0, p1, v2, v1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 51
    .line 52
    .line 53
    throw p0

    .line 54
    :cond_1
    new-instance p0, Lcc1;

    .line 55
    .line 56
    const-string p1, "CameraCharacteristics is null, DngCreator cannot be created"

    .line 57
    .line 58
    invoke-direct {p0, p1, v2, v1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 59
    .line 60
    .line 61
    throw p0

    .line 62
    :cond_2
    :goto_0
    iget-object p0, p1, Lbf;->a:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast p0, Lcd1;

    .line 65
    .line 66
    iget p1, p1, Lbf;->f:I

    .line 67
    .line 68
    invoke-static {p2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    if-eqz p0, :cond_7

    .line 72
    .line 73
    invoke-static {p2}, Lu04;->b(Ltl0;)Ljava/io/File;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v0, Landroid/hardware/camera2/DngCreator;

    .line 80
    .line 81
    const/4 v3, 0x1

    .line 82
    :try_start_0
    new-instance v4, Ljava/io/FileOutputStream;

    .line 83
    .line 84
    invoke-direct {v4, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 85
    .line 86
    .line 87
    if-eqz p1, :cond_5

    .line 88
    .line 89
    const/16 v5, 0x5a

    .line 90
    .line 91
    if-eq p1, v5, :cond_4

    .line 92
    .line 93
    const/16 v5, 0xb4

    .line 94
    .line 95
    if-eq p1, v5, :cond_3

    .line 96
    .line 97
    const/16 v5, 0x10e

    .line 98
    .line 99
    if-ne p1, v5, :cond_6

    .line 100
    .line 101
    const/16 v2, 0x8

    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_3
    const/4 v2, 0x3

    .line 105
    goto :goto_1

    .line 106
    :cond_4
    const/4 v2, 0x6

    .line 107
    goto :goto_1

    .line 108
    :cond_5
    move v2, v3

    .line 109
    :cond_6
    :goto_1
    :try_start_1
    invoke-virtual {v0, v2}, Landroid/hardware/camera2/DngCreator;->setOrientation(I)Landroid/hardware/camera2/DngCreator;

    .line 110
    .line 111
    .line 112
    invoke-interface {p0}, Lcd1;->k()Landroid/media/Image;

    .line 113
    .line 114
    .line 115
    move-result-object p1

    .line 116
    invoke-virtual {v0, v4, p1}, Landroid/hardware/camera2/DngCreator;->writeImage(Ljava/io/OutputStream;Landroid/media/Image;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 117
    .line 118
    .line 119
    :try_start_2
    invoke-virtual {v4}, Ljava/io/FileOutputStream;->close()V
    :try_end_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/IllegalStateException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 120
    .line 121
    .line 122
    invoke-interface {p0}, Lqd1;->close()V

    .line 123
    .line 124
    .line 125
    invoke-static {v1, p2}, Lu04;->c(Ljava/io/File;Ltl0;)Landroid/net/Uri;

    .line 126
    .line 127
    .line 128
    new-instance p0, Lxb1;

    .line 129
    .line 130
    const/16 p1, 0x20

    .line 131
    .line 132
    invoke-direct {p0, p1}, Lxb1;-><init>(I)V

    .line 133
    .line 134
    .line 135
    return-object p0

    .line 136
    :catchall_0
    move-exception p1

    .line 137
    :try_start_3
    invoke-virtual {v4}, Ljava/io/FileOutputStream;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 138
    .line 139
    .line 140
    goto :goto_2

    .line 141
    :catchall_1
    move-exception p2

    .line 142
    :try_start_4
    invoke-virtual {p1, p2}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 143
    .line 144
    .line 145
    :goto_2
    throw p1
    :try_end_4
    .catch Ljava/lang/IllegalArgumentException; {:try_start_4 .. :try_end_4} :catch_2
    .catch Ljava/lang/IllegalStateException; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 146
    :catch_0
    move-exception p1

    .line 147
    :try_start_5
    new-instance p2, Lcc1;

    .line 148
    .line 149
    const-string v0, "Failed to write to temp file"

    .line 150
    .line 151
    invoke-direct {p2, v0, v3, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 152
    .line 153
    .line 154
    throw p2

    .line 155
    :catch_1
    move-exception p1

    .line 156
    new-instance p2, Lcc1;

    .line 157
    .line 158
    const-string v0, "Not enough metadata information has been set to write a well-formatted DNG file"

    .line 159
    .line 160
    invoke-direct {p2, v0, v3, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 161
    .line 162
    .line 163
    throw p2

    .line 164
    :catch_2
    move-exception p1

    .line 165
    new-instance p2, Lcc1;

    .line 166
    .line 167
    const-string v0, "Image with an unsupported format was used"

    .line 168
    .line 169
    invoke-direct {p2, v0, v3, p1}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 170
    .line 171
    .line 172
    throw p2
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 173
    :catchall_2
    move-exception p1

    .line 174
    invoke-interface {p0}, Lqd1;->close()V

    .line 175
    .line 176
    .line 177
    throw p1

    .line 178
    :cond_7
    const-string p0, "Null imageProxy"

    .line 179
    .line 180
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    return-object v1
.end method
