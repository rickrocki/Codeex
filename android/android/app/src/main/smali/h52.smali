.class public final Lh52;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public W:Le52;

.field public a0:Li52;

.field public final b0:Lqi2;

.field public final c0:Ld52;

.field public d0:Z

.field public final e0:Lbu1;

.field public final f0:Ljava/util/concurrent/atomic/AtomicReference;

.field public final g0:Lj52;

.field public h0:Ldt;

.field public final i0:Ljg0;

.field public final j0:La91;

.field public final k0:Leo2;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 9

    .line 1
    const/4 v3, 0x0

    .line 2
    const/4 v5, 0x0

    .line 3
    const/4 v6, 0x0

    .line 4
    invoke-direct {p0, p1, v3, v5, v6}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;II)V

    .line 5
    .line 6
    .line 7
    sget-object v0, Le52;->X:Le52;

    .line 8
    .line 9
    iput-object v0, p0, Lh52;->W:Le52;

    .line 10
    .line 11
    new-instance v7, Ld52;

    .line 12
    .line 13
    invoke-direct {v7}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    sget-object v0, Lf52;->X:Lf52;

    .line 17
    .line 18
    iput-object v0, v7, Ld52;->h:Lf52;

    .line 19
    .line 20
    iput-object v7, p0, Lh52;->c0:Ld52;

    .line 21
    .line 22
    const/4 v8, 0x1

    .line 23
    iput-boolean v8, p0, Lh52;->d0:Z

    .line 24
    .line 25
    new-instance v0, Lbu1;

    .line 26
    .line 27
    sget-object v1, Lg52;->W:Lg52;

    .line 28
    .line 29
    invoke-direct {v0, v1}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    iput-object v0, p0, Lh52;->e0:Lbu1;

    .line 33
    .line 34
    new-instance v0, Ljava/util/concurrent/atomic/AtomicReference;

    .line 35
    .line 36
    invoke-direct {v0}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 37
    .line 38
    .line 39
    iput-object v0, p0, Lh52;->f0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 40
    .line 41
    new-instance v0, Lj52;

    .line 42
    .line 43
    invoke-direct {v0, v7}, Lj52;-><init>(Ld52;)V

    .line 44
    .line 45
    .line 46
    iput-object v0, p0, Lh52;->g0:Lj52;

    .line 47
    .line 48
    new-instance v0, Ljg0;

    .line 49
    .line 50
    invoke-direct {v0, p0, v8}, Ljg0;-><init>(Ljava/lang/Object;B)V

    .line 51
    .line 52
    .line 53
    iput-object v0, p0, Lh52;->i0:Ljg0;

    .line 54
    .line 55
    new-instance v0, La91;

    .line 56
    .line 57
    const/4 v1, 0x2

    .line 58
    invoke-direct {v0, p0, v1}, La91;-><init>(Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    iput-object v0, p0, Lh52;->j0:La91;

    .line 62
    .line 63
    new-instance v0, Leo2;

    .line 64
    .line 65
    const/16 v1, 0x15

    .line 66
    .line 67
    invoke-direct {v0, p0, v1}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 68
    .line 69
    .line 70
    iput-object v0, p0, Lh52;->k0:Leo2;

    .line 71
    .line 72
    invoke-static {}, Lny3;->a()V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p1}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    sget-object v2, Lg82;->a:[I

    .line 80
    .line 81
    invoke-virtual {v0, v3, v2, v5, v6}, Landroid/content/res/Resources$Theme;->obtainStyledAttributes(Landroid/util/AttributeSet;[III)Landroid/content/res/TypedArray;

    .line 82
    .line 83
    .line 84
    move-result-object v4

    .line 85
    move-object v0, p0

    .line 86
    move-object v1, p1

    .line 87
    invoke-static/range {v0 .. v5}, Lu63;->l(Landroid/view/View;Landroid/content/Context;[ILandroid/util/AttributeSet;Landroid/content/res/TypedArray;I)V

    .line 88
    .line 89
    .line 90
    :try_start_0
    iget-object p0, v7, Ld52;->h:Lf52;

    .line 91
    .line 92
    iget-byte p0, p0, Lf52;->W:B

    .line 93
    .line 94
    invoke-virtual {v4, v8, p0}, Landroid/content/res/TypedArray;->getInteger(II)I

    .line 95
    .line 96
    .line 97
    move-result p0

    .line 98
    invoke-static {}, Lf52;->values()[Lf52;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    array-length v2, p1

    .line 103
    move v3, v6

    .line 104
    :goto_0
    if-ge v3, v2, :cond_4

    .line 105
    .line 106
    aget-object v5, p1, v3

    .line 107
    .line 108
    iget-byte v7, v5, Lf52;->W:B

    .line 109
    .line 110
    if-ne v7, p0, :cond_3

    .line 111
    .line 112
    invoke-virtual {v0, v5}, Lh52;->setScaleType(Lf52;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v4, v6, v6}, Landroid/content/res/TypedArray;->getInteger(II)I

    .line 116
    .line 117
    .line 118
    move-result p0

    .line 119
    invoke-static {}, Le52;->values()[Le52;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    array-length v2, p1

    .line 124
    move v3, v6

    .line 125
    :goto_1
    if-ge v3, v2, :cond_2

    .line 126
    .line 127
    aget-object v5, p1, v3

    .line 128
    .line 129
    iget-boolean v7, v5, Le52;->W:Z

    .line 130
    .line 131
    if-ne v7, p0, :cond_1

    .line 132
    .line 133
    invoke-virtual {v0, v5}, Lh52;->setImplementationMode(Le52;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 134
    .line 135
    .line 136
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 137
    .line 138
    .line 139
    new-instance p0, Lhw1;

    .line 140
    .line 141
    invoke-static {v1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    invoke-virtual {p1}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 146
    .line 147
    .line 148
    const/16 p1, 0x18

    .line 149
    .line 150
    invoke-direct {p0, p1}, Lhw1;-><init>(B)V

    .line 151
    .line 152
    .line 153
    new-instance p1, Landroid/view/GestureDetector;

    .line 154
    .line 155
    new-instance v2, Lk91;

    .line 156
    .line 157
    invoke-direct {v2, p0, v8}, Lk91;-><init>(Ljava/lang/Object;B)V

    .line 158
    .line 159
    .line 160
    invoke-direct {p1, v1, v2}, Landroid/view/GestureDetector;-><init>(Landroid/content/Context;Landroid/view/GestureDetector$OnGestureListener;)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {v0}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    if-nez p0, :cond_0

    .line 168
    .line 169
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    const p1, 0x106000c

    .line 174
    .line 175
    .line 176
    invoke-virtual {p0, p1}, Landroid/content/Context;->getColor(I)I

    .line 177
    .line 178
    .line 179
    move-result p0

    .line 180
    invoke-virtual {v0, p0}, Landroid/view/View;->setBackgroundColor(I)V

    .line 181
    .line 182
    .line 183
    :cond_0
    new-instance p0, Lqi2;

    .line 184
    .line 185
    const/4 p1, 0x0

    .line 186
    invoke-direct {p0, v1, p1, v6, v6}, Landroid/view/View;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;II)V

    .line 187
    .line 188
    .line 189
    const/4 p1, -0x1

    .line 190
    invoke-virtual {p0, p1}, Landroid/view/View;->setBackgroundColor(I)V

    .line 191
    .line 192
    .line 193
    const/4 v1, 0x0

    .line 194
    invoke-virtual {p0, v1}, Landroid/view/View;->setAlpha(F)V

    .line 195
    .line 196
    .line 197
    const v1, 0x7f7fffff    # Float.MAX_VALUE

    .line 198
    .line 199
    .line 200
    invoke-virtual {p0, v1}, Landroid/view/View;->setElevation(F)V

    .line 201
    .line 202
    .line 203
    iput-object p0, v0, Lh52;->b0:Lqi2;

    .line 204
    .line 205
    new-instance v0, Landroid/widget/LinearLayout$LayoutParams;

    .line 206
    .line 207
    invoke-direct {v0, p1, p1}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 208
    .line 209
    .line 210
    invoke-virtual {p0, v0}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 211
    .line 212
    .line 213
    return-void

    .line 214
    :cond_1
    add-int/lit8 v3, v3, 0x1

    .line 215
    .line 216
    goto :goto_1

    .line 217
    :cond_2
    :try_start_1
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 218
    .line 219
    new-instance v0, Ljava/lang/StringBuilder;

    .line 220
    .line 221
    const-string v1, "Unknown implementation mode id "

    .line 222
    .line 223
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 227
    .line 228
    .line 229
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object p0

    .line 233
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 234
    .line 235
    .line 236
    throw p1

    .line 237
    :cond_3
    add-int/lit8 v3, v3, 0x1

    .line 238
    .line 239
    goto/16 :goto_0

    .line 240
    .line 241
    :cond_4
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 242
    .line 243
    new-instance v0, Ljava/lang/StringBuilder;

    .line 244
    .line 245
    const-string v1, "Unknown scale type id "

    .line 246
    .line 247
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 248
    .line 249
    .line 250
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object p0

    .line 257
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 261
    :catchall_0
    move-exception v0

    .line 262
    move-object p0, v0

    .line 263
    invoke-virtual {v4}, Landroid/content/res/TypedArray;->recycle()V

    .line 264
    .line 265
    .line 266
    throw p0
.end method

.method public static b(Lct2;Le52;)Z
    .locals 5

    .line 1
    iget-object p0, p0, Lct2;->e:Lgt;

    .line 2
    .line 3
    invoke-interface {p0}, Lgt;->s()Ldt;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Lzs;->b0()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string v0, "androidx.camera.camera2.legacy"

    .line 12
    .line 13
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    const-class v0, Landroidx/camera/view/internal/compat/quirk/SurfaceViewStretchedQuirk;

    .line 18
    .line 19
    sget-object v1, Lwe0;->a:Lf82;

    .line 20
    .line 21
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    const/4 v1, 0x0

    .line 26
    const/4 v2, 0x1

    .line 27
    if-nez v0, :cond_0

    .line 28
    .line 29
    const-class v0, Landroidx/camera/view/internal/compat/quirk/SurfaceViewNotCroppedByParentQuirk;

    .line 30
    .line 31
    sget-object v3, Lwe0;->a:Lf82;

    .line 32
    .line 33
    invoke-virtual {v3, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    if-nez v0, :cond_0

    .line 38
    .line 39
    move v0, v1

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move v0, v2

    .line 42
    :goto_0
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 43
    .line 44
    const/16 v4, 0x18

    .line 45
    .line 46
    if-le v3, v4, :cond_2

    .line 47
    .line 48
    if-nez p0, :cond_2

    .line 49
    .line 50
    if-nez v0, :cond_2

    .line 51
    .line 52
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    if-eqz p0, :cond_1

    .line 57
    .line 58
    if-eq p0, v2, :cond_2

    .line 59
    .line 60
    const-string p0, "Invalid implementation mode: "

    .line 61
    .line 62
    invoke-static {p1, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    :cond_1
    return v1

    .line 66
    :cond_2
    return v2
.end method

.method private getDisplayManager()Landroid/hardware/display/DisplayManager;
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    const-string v0, "display"

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Landroid/hardware/display/DisplayManager;

    .line 16
    .line 17
    return-object p0
.end method

.method private getScreenFlashInternal()Lyb1;
    .locals 0

    .line 1
    iget-object p0, p0, Lh52;->b0:Lqi2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lqi2;->getScreenFlash()Lyb1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private getViewPortScaleType()I
    .locals 3

    .line 1
    invoke-virtual {p0}, Lh52;->getScaleType()Lf52;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    if-eq v0, v1, :cond_0

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    const/4 v1, 0x3

    .line 18
    if-eq v0, v1, :cond_0

    .line 19
    .line 20
    const/4 v2, 0x4

    .line 21
    if-eq v0, v2, :cond_0

    .line 22
    .line 23
    const/4 v2, 0x5

    .line 24
    if-eq v0, v2, :cond_0

    .line 25
    .line 26
    const-string v0, "Unexpected scale type: "

    .line 27
    .line 28
    invoke-virtual {p0}, Lh52;->getScaleType()Lf52;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-static {p0, v0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    return p0

    .line 37
    :cond_0
    return v1

    .line 38
    :cond_1
    const/4 p0, 0x0

    .line 39
    return p0
.end method

.method private setScreenFlashUiInfo(Lyb1;)V
    .locals 0

    .line 1
    const-string p0, "PreviewView"

    .line 2
    .line 3
    const-string p1, "setScreenFlashUiInfo: mCameraController is null!"

    .line 4
    .line 5
    invoke-static {p0, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 4

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lh52;->a0:Li52;

    .line 5
    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    iget-boolean v0, p0, Lh52;->d0:Z

    .line 9
    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Lh52;->getDefaultDisplay()Landroid/view/Display;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    iget-object v1, p0, Lh52;->h0:Ldt;

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    iget-object v2, p0, Lh52;->c0:Ld52;

    .line 23
    .line 24
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-interface {v1, v3}, Lzs;->d0(I)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    iget-boolean v3, v2, Ld52;->g:Z

    .line 37
    .line 38
    if-eqz v3, :cond_0

    .line 39
    .line 40
    iput v1, v2, Ld52;->c:I

    .line 41
    .line 42
    iput v0, v2, Ld52;->e:I

    .line 43
    .line 44
    :cond_0
    iget-object v0, p0, Lh52;->a0:Li52;

    .line 45
    .line 46
    invoke-virtual {v0}, Li52;->f()V

    .line 47
    .line 48
    .line 49
    :cond_1
    iget-object v0, p0, Lh52;->g0:Lj52;

    .line 50
    .line 51
    new-instance v1, Landroid/util/Size;

    .line 52
    .line 53
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    invoke-direct {v1, v2, v3}, Landroid/util/Size;-><init>(II)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    invoke-static {}, Lny3;->a()V

    .line 72
    .line 73
    .line 74
    monitor-enter v0

    .line 75
    :try_start_0
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 76
    .line 77
    .line 78
    move-result v2

    .line 79
    if-eqz v2, :cond_2

    .line 80
    .line 81
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 82
    .line 83
    .line 84
    move-result v2

    .line 85
    if-eqz v2, :cond_2

    .line 86
    .line 87
    iget-object v2, v0, Lj52;->c:Landroid/graphics/Rect;

    .line 88
    .line 89
    if-eqz v2, :cond_2

    .line 90
    .line 91
    iget-object v3, v0, Lj52;->b:Ld52;

    .line 92
    .line 93
    invoke-virtual {v3, p0, v2, v1}, Ld52;->a(ILandroid/graphics/Rect;Landroid/util/Size;)Landroid/graphics/Matrix;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    iput-object p0, v0, Lj52;->d:Landroid/graphics/Matrix;

    .line 98
    .line 99
    monitor-exit v0

    .line 100
    return-void

    .line 101
    :cond_2
    const/4 p0, 0x0

    .line 102
    iput-object p0, v0, Lj52;->d:Landroid/graphics/Matrix;

    .line 103
    .line 104
    monitor-exit v0

    .line 105
    return-void

    .line 106
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 107
    throw p0

    .line 108
    :catchall_0
    move-exception p0

    .line 109
    goto :goto_0
.end method

.method public getBitmap()Landroid/graphics/Bitmap;
    .locals 7

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lh52;->a0:Li52;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    iget-object v0, p0, Li52;->b:Landroid/widget/FrameLayout;

    .line 9
    .line 10
    invoke-virtual {p0}, Li52;->b()Landroid/graphics/Bitmap;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    if-nez v1, :cond_1

    .line 15
    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return-object p0

    .line 18
    :cond_1
    iget-object p0, p0, Li52;->c:Ld52;

    .line 19
    .line 20
    new-instance v2, Landroid/util/Size;

    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    invoke-direct {v2, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0}, Landroid/view/View;->getLayoutDirection()I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    invoke-virtual {p0}, Ld52;->f()Z

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    if-nez v3, :cond_2

    .line 42
    .line 43
    return-object v1

    .line 44
    :cond_2
    invoke-virtual {p0}, Ld52;->d()Landroid/graphics/Matrix;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    invoke-virtual {p0, v0, v2}, Ld52;->e(ILandroid/util/Size;)Landroid/graphics/RectF;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    invoke-virtual {v1}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 61
    .line 62
    .line 63
    move-result-object v5

    .line 64
    invoke-static {v4, v2, v5}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    new-instance v4, Landroid/graphics/Canvas;

    .line 69
    .line 70
    invoke-direct {v4, v2}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 71
    .line 72
    .line 73
    new-instance v5, Landroid/graphics/Matrix;

    .line 74
    .line 75
    invoke-direct {v5}, Landroid/graphics/Matrix;-><init>()V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v5, v3}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 79
    .line 80
    .line 81
    invoke-virtual {v0}, Landroid/graphics/RectF;->width()F

    .line 82
    .line 83
    .line 84
    move-result v3

    .line 85
    iget-object v6, p0, Ld52;->a:Landroid/util/Size;

    .line 86
    .line 87
    invoke-virtual {v6}, Landroid/util/Size;->getWidth()I

    .line 88
    .line 89
    .line 90
    move-result v6

    .line 91
    int-to-float v6, v6

    .line 92
    div-float/2addr v3, v6

    .line 93
    invoke-virtual {v0}, Landroid/graphics/RectF;->height()F

    .line 94
    .line 95
    .line 96
    move-result v6

    .line 97
    iget-object p0, p0, Ld52;->a:Landroid/util/Size;

    .line 98
    .line 99
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 100
    .line 101
    .line 102
    move-result p0

    .line 103
    int-to-float p0, p0

    .line 104
    div-float/2addr v6, p0

    .line 105
    invoke-virtual {v5, v3, v6}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 106
    .line 107
    .line 108
    iget p0, v0, Landroid/graphics/RectF;->left:F

    .line 109
    .line 110
    iget v0, v0, Landroid/graphics/RectF;->top:F

    .line 111
    .line 112
    invoke-virtual {v5, p0, v0}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 113
    .line 114
    .line 115
    new-instance p0, Landroid/graphics/Paint;

    .line 116
    .line 117
    const/4 v0, 0x7

    .line 118
    invoke-direct {p0, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v4, v1, v5, p0}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Matrix;Landroid/graphics/Paint;)V

    .line 122
    .line 123
    .line 124
    return-object v2
.end method

.method public getController()Lsr;
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return-object p0
.end method

.method public getDefaultDisplay()Landroid/view/Display;
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getDisplay()Landroid/view/Display;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    invoke-direct {p0}, Lh52;->getDisplayManager()Landroid/hardware/display/DisplayManager;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    invoke-virtual {v0, v1}, Landroid/hardware/display/DisplayManager;->getDisplay(I)Landroid/view/Display;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    return-object v0

    .line 21
    :cond_1
    invoke-virtual {p0}, Landroid/view/View;->getDisplay()Landroid/view/Display;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.method public getImplementationMode()Le52;
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lh52;->W:Le52;

    .line 5
    .line 6
    return-object p0
.end method

.method public getMeteringPointFactory()Los1;
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lh52;->g0:Lj52;

    .line 5
    .line 6
    return-object p0
.end method

.method public getOutputTransform()Le12;
    .locals 7

    .line 1
    iget-object v0, p0, Lh52;->c0:Ld52;

    .line 2
    .line 3
    invoke-static {}, Lny3;->a()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    :try_start_0
    new-instance v2, Landroid/util/Size;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 14
    .line 15
    .line 16
    move-result v4

    .line 17
    invoke-direct {v2, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    invoke-virtual {v0, v3, v2}, Ld52;->c(ILandroid/util/Size;)Landroid/graphics/Matrix;

    .line 25
    .line 26
    .line 27
    move-result-object v2
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 28
    goto :goto_0

    .line 29
    :catch_0
    move-object v2, v1

    .line 30
    :goto_0
    iget-object v0, v0, Ld52;->b:Landroid/graphics/Rect;

    .line 31
    .line 32
    const-string v3, "PreviewView"

    .line 33
    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    sget-object v1, Lwy2;->a:Landroid/graphics/RectF;

    .line 39
    .line 40
    new-instance v1, Landroid/graphics/RectF;

    .line 41
    .line 42
    invoke-direct {v1, v0}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 43
    .line 44
    .line 45
    new-instance v4, Landroid/graphics/Matrix;

    .line 46
    .line 47
    invoke-direct {v4}, Landroid/graphics/Matrix;-><init>()V

    .line 48
    .line 49
    .line 50
    sget-object v5, Lwy2;->a:Landroid/graphics/RectF;

    .line 51
    .line 52
    sget-object v6, Landroid/graphics/Matrix$ScaleToFit;->FILL:Landroid/graphics/Matrix$ScaleToFit;

    .line 53
    .line 54
    invoke-virtual {v4, v5, v1, v6}, Landroid/graphics/Matrix;->setRectToRect(Landroid/graphics/RectF;Landroid/graphics/RectF;Landroid/graphics/Matrix$ScaleToFit;)Z

    .line 55
    .line 56
    .line 57
    invoke-virtual {v2, v4}, Landroid/graphics/Matrix;->preConcat(Landroid/graphics/Matrix;)Z

    .line 58
    .line 59
    .line 60
    iget-object v1, p0, Lh52;->a0:Li52;

    .line 61
    .line 62
    instance-of v1, v1, Lqw2;

    .line 63
    .line 64
    if-eqz v1, :cond_0

    .line 65
    .line 66
    invoke-virtual {p0}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-virtual {v2, p0}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 71
    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-virtual {p0}, Landroid/graphics/Matrix;->isIdentity()Z

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    if-nez p0, :cond_1

    .line 83
    .line 84
    const-string p0, "PreviewView needs to be in COMPATIBLE mode for the transform to work correctly."

    .line 85
    .line 86
    invoke-static {v3, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    :cond_1
    :goto_1
    new-instance p0, Le12;

    .line 90
    .line 91
    new-instance v1, Landroid/util/Size;

    .line 92
    .line 93
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    invoke-direct {v1, v2, v0}, Landroid/util/Size;-><init>(II)V

    .line 102
    .line 103
    .line 104
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 105
    .line 106
    .line 107
    return-object p0

    .line 108
    :cond_2
    const-string p0, "Transform info is not ready"

    .line 109
    .line 110
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    return-object v1
.end method

.method public getPreviewStreamState()Landroidx/lifecycle/b;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Landroidx/lifecycle/b;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lh52;->e0:Lbu1;

    .line 2
    .line 3
    return-object p0
.end method

.method public getScaleType()Lf52;
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lh52;->c0:Ld52;

    .line 5
    .line 6
    iget-object p0, p0, Ld52;->h:Lf52;

    .line 7
    .line 8
    return-object p0
.end method

.method public getScreenFlash()Lyb1;
    .locals 0

    .line 1
    invoke-direct {p0}, Lh52;->getScreenFlashInternal()Lyb1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public getSensorToViewTransform()Landroid/graphics/Matrix;
    .locals 4

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    new-instance v0, Landroid/util/Size;

    .line 18
    .line 19
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    invoke-direct {v0, v2, v3}, Landroid/util/Size;-><init>(II)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    iget-object p0, p0, Lh52;->c0:Ld52;

    .line 35
    .line 36
    invoke-virtual {p0}, Ld52;->f()Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-nez v3, :cond_0

    .line 41
    .line 42
    return-object v1

    .line 43
    :cond_0
    new-instance v1, Landroid/graphics/Matrix;

    .line 44
    .line 45
    iget-object v3, p0, Ld52;->d:Landroid/graphics/Matrix;

    .line 46
    .line 47
    invoke-direct {v1, v3}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0, v2, v0}, Ld52;->c(ILandroid/util/Size;)Landroid/graphics/Matrix;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {v1, p0}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 55
    .line 56
    .line 57
    :cond_1
    return-object v1
.end method

.method public getSurfaceProvider()Lr42;
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lh52;->k0:Leo2;

    .line 5
    .line 6
    return-object p0
.end method

.method public getViewPort()Lh73;
    .locals 3

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lh52;->getDefaultDisplay()Landroid/view/Display;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-object v1

    .line 12
    :cond_0
    invoke-virtual {v0}, Landroid/view/Display;->getRotation()I

    .line 13
    .line 14
    .line 15
    invoke-static {}, Lny3;->a()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    new-instance v0, Landroid/util/Rational;

    .line 31
    .line 32
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    invoke-direct {v0, v1, v2}, Landroid/util/Rational;-><init>(II)V

    .line 41
    .line 42
    .line 43
    invoke-direct {p0}, Lh52;->getViewPortScaleType()I

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 47
    .line 48
    .line 49
    new-instance p0, Lh73;

    .line 50
    .line 51
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 52
    .line 53
    .line 54
    return-object p0

    .line 55
    :cond_1
    return-object v1
.end method

.method public final onAttachedToWindow()V
    .locals 3

    .line 1
    invoke-super {p0}, Landroid/view/View;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->isInEditMode()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    invoke-direct {p0}, Lh52;->getDisplayManager()Landroid/hardware/display/DisplayManager;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    new-instance v1, Landroid/os/Handler;

    .line 17
    .line 18
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-direct {v1, v2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 23
    .line 24
    .line 25
    iget-object v2, p0, Lh52;->i0:Ljg0;

    .line 26
    .line 27
    invoke-virtual {v0, v2, v1}, Landroid/hardware/display/DisplayManager;->registerDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;Landroid/os/Handler;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    iget-object v0, p0, Lh52;->j0:La91;

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Lh52;->a0:Li52;

    .line 36
    .line 37
    if-eqz v0, :cond_1

    .line 38
    .line 39
    invoke-virtual {v0}, Li52;->c()V

    .line 40
    .line 41
    .line 42
    :cond_1
    invoke-static {}, Lny3;->a()V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0}, Lh52;->getViewPort()Lh73;

    .line 46
    .line 47
    .line 48
    return-void
.end method

.method public final onDetachedFromWindow()V
    .locals 1

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lh52;->j0:La91;

    .line 5
    .line 6
    invoke-virtual {p0, v0}, Landroid/view/View;->removeOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lh52;->a0:Li52;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Li52;->d()V

    .line 14
    .line 15
    .line 16
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->isInEditMode()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_1

    .line 21
    .line 22
    invoke-direct {p0}, Lh52;->getDisplayManager()Landroid/hardware/display/DisplayManager;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    iget-object p0, p0, Lh52;->i0:Ljg0;

    .line 29
    .line 30
    invoke-virtual {v0, p0}, Landroid/hardware/display/DisplayManager;->unregisterDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;)V

    .line 31
    .line 32
    .line 33
    :cond_1
    return-void
.end method

.method public final onLayout(ZIIII)V
    .locals 0

    .line 1
    invoke-super/range {p0 .. p5}, Landroid/widget/FrameLayout;->onLayout(ZIIII)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public setController(Lsr;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lny3;->a()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lh52;->getViewPort()Lh73;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Lh52;->getScreenFlashInternal()Lyb1;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-direct {p0, p1}, Lh52;->setScreenFlashUiInfo(Lyb1;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setImplementationMode(Le52;)V
    .locals 0

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lh52;->W:Le52;

    .line 5
    .line 6
    return-void
.end method

.method public setScaleType(Lf52;)V
    .locals 1

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lh52;->c0:Ld52;

    .line 5
    .line 6
    iput-object p1, v0, Ld52;->h:Lf52;

    .line 7
    .line 8
    invoke-virtual {p0}, Lh52;->a()V

    .line 9
    .line 10
    .line 11
    invoke-static {}, Lny3;->a()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lh52;->getViewPort()Lh73;

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setScreenFlashOverlayColor(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lh52;->b0:Lqi2;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/view/View;->setBackgroundColor(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setScreenFlashWindow(Landroid/view/Window;)V
    .locals 1

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lh52;->b0:Lqi2;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lqi2;->setScreenFlashWindow(Landroid/view/Window;)V

    .line 7
    .line 8
    .line 9
    invoke-direct {p0}, Lh52;->getScreenFlashInternal()Lyb1;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-direct {p0, p1}, Lh52;->setScreenFlashUiInfo(Lyb1;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
