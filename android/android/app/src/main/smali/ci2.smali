.class public final Lci2;
.super Lai2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final b:Lci2;

.field public static final c:Lci2;

.field public static final d:Lci2;

.field public static final e:Lci2;

.field public static final f:Lci2;

.field public static final g:Lci2;

.field public static final h:Lci2;

.field public static final i:Lci2;

.field public static final j:Lci2;


# instance fields
.field public final synthetic a:B


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lci2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lci2;->b:Lci2;

    .line 8
    .line 9
    new-instance v0, Lci2;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lci2;->c:Lci2;

    .line 16
    .line 17
    new-instance v0, Lci2;

    .line 18
    .line 19
    const/4 v1, 0x2

    .line 20
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lci2;->d:Lci2;

    .line 24
    .line 25
    new-instance v0, Lci2;

    .line 26
    .line 27
    const/4 v1, 0x3

    .line 28
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 29
    .line 30
    .line 31
    sput-object v0, Lci2;->e:Lci2;

    .line 32
    .line 33
    new-instance v0, Lci2;

    .line 34
    .line 35
    const/4 v1, 0x4

    .line 36
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lci2;->f:Lci2;

    .line 40
    .line 41
    new-instance v0, Lci2;

    .line 42
    .line 43
    const/4 v1, 0x5

    .line 44
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 45
    .line 46
    .line 47
    sput-object v0, Lci2;->g:Lci2;

    .line 48
    .line 49
    new-instance v0, Lci2;

    .line 50
    .line 51
    const/4 v1, 0x6

    .line 52
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 53
    .line 54
    .line 55
    sput-object v0, Lci2;->h:Lci2;

    .line 56
    .line 57
    new-instance v0, Lci2;

    .line 58
    .line 59
    const/4 v1, 0x7

    .line 60
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 61
    .line 62
    .line 63
    sput-object v0, Lci2;->i:Lci2;

    .line 64
    .line 65
    new-instance v0, Lci2;

    .line 66
    .line 67
    const/16 v1, 0x8

    .line 68
    .line 69
    invoke-direct {v0, v1}, Lci2;-><init>(B)V

    .line 70
    .line 71
    .line 72
    sput-object v0, Lci2;->j:Lci2;

    .line 73
    .line 74
    return-void
.end method

.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lci2;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getDescription()Ljava/lang/String;
    .locals 0

    .line 1
    iget-byte p0, p0, Lci2;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    const-string p0, "focus_crop"

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    const-string p0, "fit_xy"

    .line 10
    .line 11
    return-object p0

    .line 12
    :pswitch_1
    const-string p0, "fit_start"

    .line 13
    .line 14
    return-object p0

    .line 15
    :pswitch_2
    const-string p0, "fit_end"

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_3
    const-string p0, "fit_center"

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_4
    const-string p0, "fit_bottom_start"

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_5
    const-string p0, "center_inside"

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_6
    const-string p0, "center_crop"

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_7
    const-string p0, "center"

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final getTransformImpl(Landroid/graphics/Matrix;Landroid/graphics/Rect;IIFFFF)V
    .locals 2

    .line 1
    iget-byte p0, p0, Lci2;->a:B

    .line 2
    .line 3
    const/high16 v0, 0x3f000000    # 0.5f

    .line 4
    .line 5
    packed-switch p0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    cmpl-float p0, p8, p7

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    if-lez p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    int-to-float p0, p0

    .line 18
    mul-float/2addr p0, v0

    .line 19
    int-to-float p3, p3

    .line 20
    mul-float/2addr p3, p8

    .line 21
    mul-float/2addr p5, p3

    .line 22
    sub-float/2addr p0, p5

    .line 23
    iget p4, p2, Landroid/graphics/Rect;->left:I

    .line 24
    .line 25
    int-to-float p4, p4

    .line 26
    invoke-static {p0, v1}, Ljava/lang/Math;->min(FF)F

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 31
    .line 32
    .line 33
    move-result p5

    .line 34
    int-to-float p5, p5

    .line 35
    sub-float/2addr p5, p3

    .line 36
    invoke-static {p0, p5}, Ljava/lang/Math;->max(FF)F

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    add-float/2addr p0, p4

    .line 41
    iget p2, p2, Landroid/graphics/Rect;->top:I

    .line 42
    .line 43
    int-to-float p2, p2

    .line 44
    move p7, p8

    .line 45
    goto :goto_0

    .line 46
    :cond_0
    iget p0, p2, Landroid/graphics/Rect;->left:I

    .line 47
    .line 48
    int-to-float p0, p0

    .line 49
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 50
    .line 51
    .line 52
    move-result p3

    .line 53
    int-to-float p3, p3

    .line 54
    mul-float/2addr p3, v0

    .line 55
    int-to-float p4, p4

    .line 56
    mul-float/2addr p4, p7

    .line 57
    mul-float/2addr p6, p4

    .line 58
    sub-float/2addr p3, p6

    .line 59
    iget p5, p2, Landroid/graphics/Rect;->top:I

    .line 60
    .line 61
    int-to-float p5, p5

    .line 62
    invoke-static {p3, v1}, Ljava/lang/Math;->min(FF)F

    .line 63
    .line 64
    .line 65
    move-result p3

    .line 66
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 67
    .line 68
    .line 69
    move-result p2

    .line 70
    int-to-float p2, p2

    .line 71
    sub-float/2addr p2, p4

    .line 72
    invoke-static {p3, p2}, Ljava/lang/Math;->max(FF)F

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    add-float/2addr p2, p5

    .line 77
    :goto_0
    invoke-virtual {p1, p7, p7}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 78
    .line 79
    .line 80
    add-float/2addr p0, v0

    .line 81
    float-to-int p0, p0

    .line 82
    int-to-float p0, p0

    .line 83
    add-float/2addr p2, v0

    .line 84
    float-to-int p2, p2

    .line 85
    int-to-float p2, p2

    .line 86
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :pswitch_0
    iget p0, p2, Landroid/graphics/Rect;->left:I

    .line 91
    .line 92
    int-to-float p0, p0

    .line 93
    iget p2, p2, Landroid/graphics/Rect;->top:I

    .line 94
    .line 95
    int-to-float p2, p2

    .line 96
    invoke-virtual {p1, p7, p8}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 97
    .line 98
    .line 99
    add-float/2addr p0, v0

    .line 100
    float-to-int p0, p0

    .line 101
    int-to-float p0, p0

    .line 102
    add-float/2addr p2, v0

    .line 103
    float-to-int p2, p2

    .line 104
    int-to-float p2, p2

    .line 105
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 106
    .line 107
    .line 108
    return-void

    .line 109
    :pswitch_1
    invoke-static {p7, p8}, Ljava/lang/Math;->min(FF)F

    .line 110
    .line 111
    .line 112
    move-result p0

    .line 113
    iget p3, p2, Landroid/graphics/Rect;->left:I

    .line 114
    .line 115
    int-to-float p3, p3

    .line 116
    iget p2, p2, Landroid/graphics/Rect;->top:I

    .line 117
    .line 118
    int-to-float p2, p2

    .line 119
    invoke-virtual {p1, p0, p0}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 120
    .line 121
    .line 122
    add-float/2addr p3, v0

    .line 123
    float-to-int p0, p3

    .line 124
    int-to-float p0, p0

    .line 125
    add-float/2addr p2, v0

    .line 126
    float-to-int p2, p2

    .line 127
    int-to-float p2, p2

    .line 128
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 129
    .line 130
    .line 131
    return-void

    .line 132
    :pswitch_2
    invoke-static {p7, p8}, Ljava/lang/Math;->min(FF)F

    .line 133
    .line 134
    .line 135
    move-result p0

    .line 136
    iget p5, p2, Landroid/graphics/Rect;->left:I

    .line 137
    .line 138
    int-to-float p5, p5

    .line 139
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 140
    .line 141
    .line 142
    move-result p6

    .line 143
    int-to-float p6, p6

    .line 144
    int-to-float p3, p3

    .line 145
    mul-float/2addr p3, p0

    .line 146
    sub-float/2addr p6, p3

    .line 147
    add-float/2addr p6, p5

    .line 148
    iget p3, p2, Landroid/graphics/Rect;->top:I

    .line 149
    .line 150
    int-to-float p3, p3

    .line 151
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 152
    .line 153
    .line 154
    move-result p2

    .line 155
    int-to-float p2, p2

    .line 156
    int-to-float p4, p4

    .line 157
    mul-float/2addr p4, p0

    .line 158
    sub-float/2addr p2, p4

    .line 159
    add-float/2addr p2, p3

    .line 160
    invoke-virtual {p1, p0, p0}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 161
    .line 162
    .line 163
    add-float/2addr p6, v0

    .line 164
    float-to-int p0, p6

    .line 165
    int-to-float p0, p0

    .line 166
    add-float/2addr p2, v0

    .line 167
    float-to-int p2, p2

    .line 168
    int-to-float p2, p2

    .line 169
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 170
    .line 171
    .line 172
    return-void

    .line 173
    :pswitch_3
    invoke-static {p7, p8}, Ljava/lang/Math;->min(FF)F

    .line 174
    .line 175
    .line 176
    move-result p0

    .line 177
    iget p5, p2, Landroid/graphics/Rect;->left:I

    .line 178
    .line 179
    int-to-float p5, p5

    .line 180
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 181
    .line 182
    .line 183
    move-result p6

    .line 184
    int-to-float p6, p6

    .line 185
    int-to-float p3, p3

    .line 186
    mul-float/2addr p3, p0

    .line 187
    sub-float/2addr p6, p3

    .line 188
    mul-float/2addr p6, v0

    .line 189
    add-float/2addr p6, p5

    .line 190
    iget p3, p2, Landroid/graphics/Rect;->top:I

    .line 191
    .line 192
    int-to-float p3, p3

    .line 193
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 194
    .line 195
    .line 196
    move-result p2

    .line 197
    int-to-float p2, p2

    .line 198
    int-to-float p4, p4

    .line 199
    mul-float/2addr p4, p0

    .line 200
    sub-float/2addr p2, p4

    .line 201
    mul-float/2addr p2, v0

    .line 202
    add-float/2addr p2, p3

    .line 203
    invoke-virtual {p1, p0, p0}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 204
    .line 205
    .line 206
    add-float/2addr p6, v0

    .line 207
    float-to-int p0, p6

    .line 208
    int-to-float p0, p0

    .line 209
    add-float/2addr p2, v0

    .line 210
    float-to-int p2, p2

    .line 211
    int-to-float p2, p2

    .line 212
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 213
    .line 214
    .line 215
    return-void

    .line 216
    :pswitch_4
    invoke-static {p7, p8}, Ljava/lang/Math;->min(FF)F

    .line 217
    .line 218
    .line 219
    move-result p0

    .line 220
    iget p3, p2, Landroid/graphics/Rect;->left:I

    .line 221
    .line 222
    int-to-float p3, p3

    .line 223
    iget p5, p2, Landroid/graphics/Rect;->top:I

    .line 224
    .line 225
    int-to-float p5, p5

    .line 226
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 227
    .line 228
    .line 229
    move-result p2

    .line 230
    int-to-float p2, p2

    .line 231
    int-to-float p4, p4

    .line 232
    mul-float/2addr p4, p0

    .line 233
    sub-float/2addr p2, p4

    .line 234
    add-float/2addr p2, p5

    .line 235
    invoke-virtual {p1, p0, p0}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 236
    .line 237
    .line 238
    add-float/2addr p3, v0

    .line 239
    float-to-int p0, p3

    .line 240
    int-to-float p0, p0

    .line 241
    add-float/2addr p2, v0

    .line 242
    float-to-int p2, p2

    .line 243
    int-to-float p2, p2

    .line 244
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 245
    .line 246
    .line 247
    return-void

    .line 248
    :pswitch_5
    invoke-static {p7, p8}, Ljava/lang/Math;->min(FF)F

    .line 249
    .line 250
    .line 251
    move-result p0

    .line 252
    const/high16 p5, 0x3f800000    # 1.0f

    .line 253
    .line 254
    invoke-static {p0, p5}, Ljava/lang/Math;->min(FF)F

    .line 255
    .line 256
    .line 257
    move-result p0

    .line 258
    iget p5, p2, Landroid/graphics/Rect;->left:I

    .line 259
    .line 260
    int-to-float p5, p5

    .line 261
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 262
    .line 263
    .line 264
    move-result p6

    .line 265
    int-to-float p6, p6

    .line 266
    int-to-float p3, p3

    .line 267
    mul-float/2addr p3, p0

    .line 268
    sub-float/2addr p6, p3

    .line 269
    mul-float/2addr p6, v0

    .line 270
    add-float/2addr p6, p5

    .line 271
    iget p3, p2, Landroid/graphics/Rect;->top:I

    .line 272
    .line 273
    int-to-float p3, p3

    .line 274
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 275
    .line 276
    .line 277
    move-result p2

    .line 278
    int-to-float p2, p2

    .line 279
    int-to-float p4, p4

    .line 280
    mul-float/2addr p4, p0

    .line 281
    sub-float/2addr p2, p4

    .line 282
    mul-float/2addr p2, v0

    .line 283
    add-float/2addr p2, p3

    .line 284
    invoke-virtual {p1, p0, p0}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 285
    .line 286
    .line 287
    add-float/2addr p6, v0

    .line 288
    float-to-int p0, p6

    .line 289
    int-to-float p0, p0

    .line 290
    add-float/2addr p2, v0

    .line 291
    float-to-int p2, p2

    .line 292
    int-to-float p2, p2

    .line 293
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 294
    .line 295
    .line 296
    return-void

    .line 297
    :pswitch_6
    cmpl-float p0, p8, p7

    .line 298
    .line 299
    if-lez p0, :cond_1

    .line 300
    .line 301
    iget p0, p2, Landroid/graphics/Rect;->left:I

    .line 302
    .line 303
    int-to-float p0, p0

    .line 304
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 305
    .line 306
    .line 307
    move-result p4

    .line 308
    int-to-float p4, p4

    .line 309
    int-to-float p3, p3

    .line 310
    mul-float/2addr p3, p8

    .line 311
    sub-float/2addr p4, p3

    .line 312
    mul-float/2addr p4, v0

    .line 313
    add-float/2addr p4, p0

    .line 314
    iget p0, p2, Landroid/graphics/Rect;->top:I

    .line 315
    .line 316
    int-to-float p0, p0

    .line 317
    move p7, p8

    .line 318
    goto :goto_1

    .line 319
    :cond_1
    iget p0, p2, Landroid/graphics/Rect;->left:I

    .line 320
    .line 321
    int-to-float p0, p0

    .line 322
    iget p3, p2, Landroid/graphics/Rect;->top:I

    .line 323
    .line 324
    int-to-float p3, p3

    .line 325
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 326
    .line 327
    .line 328
    move-result p2

    .line 329
    int-to-float p2, p2

    .line 330
    int-to-float p4, p4

    .line 331
    mul-float/2addr p4, p7

    .line 332
    sub-float/2addr p2, p4

    .line 333
    mul-float/2addr p2, v0

    .line 334
    add-float/2addr p2, p3

    .line 335
    move p4, p0

    .line 336
    move p0, p2

    .line 337
    :goto_1
    invoke-virtual {p1, p7, p7}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 338
    .line 339
    .line 340
    add-float/2addr p4, v0

    .line 341
    float-to-int p2, p4

    .line 342
    int-to-float p2, p2

    .line 343
    add-float/2addr p0, v0

    .line 344
    float-to-int p0, p0

    .line 345
    int-to-float p0, p0

    .line 346
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 347
    .line 348
    .line 349
    return-void

    .line 350
    :pswitch_7
    iget p0, p2, Landroid/graphics/Rect;->left:I

    .line 351
    .line 352
    int-to-float p0, p0

    .line 353
    invoke-virtual {p2}, Landroid/graphics/Rect;->width()I

    .line 354
    .line 355
    .line 356
    move-result p5

    .line 357
    sub-int/2addr p5, p3

    .line 358
    int-to-float p3, p5

    .line 359
    mul-float/2addr p3, v0

    .line 360
    add-float/2addr p3, p0

    .line 361
    iget p0, p2, Landroid/graphics/Rect;->top:I

    .line 362
    .line 363
    int-to-float p0, p0

    .line 364
    invoke-virtual {p2}, Landroid/graphics/Rect;->height()I

    .line 365
    .line 366
    .line 367
    move-result p2

    .line 368
    sub-int/2addr p2, p4

    .line 369
    int-to-float p2, p2

    .line 370
    mul-float/2addr p2, v0

    .line 371
    add-float/2addr p2, p0

    .line 372
    add-float/2addr p3, v0

    .line 373
    float-to-int p0, p3

    .line 374
    int-to-float p0, p0

    .line 375
    add-float/2addr p2, v0

    .line 376
    float-to-int p2, p2

    .line 377
    int-to-float p2, p2

    .line 378
    invoke-virtual {p1, p0, p2}, Landroid/graphics/Matrix;->setTranslate(FF)V

    .line 379
    .line 380
    .line 381
    return-void

    .line 382
    nop

    .line 383
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
