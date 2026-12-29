.class public final Lew1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhk;
.implements Lps1;
.implements La43;
.implements Lsb3;
.implements Ldd0;
.implements Ldm;
.implements Ljc2;
.implements Lf70;
.implements Lku0;
.implements Ldu0;
.implements Lmj0;


# static fields
.field public static W:Lew1;

.field public static final X:Lew1;

.field public static final Y:Lew1;

.field public static final Z:Lew1;

.field public static final a0:Lew1;

.field public static final b0:Lew1;

.field public static final c0:Lew1;

.field public static final d0:Lew1;

.field public static e0:Lew1;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lew1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lew1;->X:Lew1;

    .line 7
    .line 8
    new-instance v0, Lew1;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lew1;->Y:Lew1;

    .line 14
    .line 15
    new-instance v0, Lew1;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lew1;->Z:Lew1;

    .line 21
    .line 22
    new-instance v0, Lew1;

    .line 23
    .line 24
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lew1;->a0:Lew1;

    .line 28
    .line 29
    new-instance v0, Lew1;

    .line 30
    .line 31
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    sput-object v0, Lew1;->b0:Lew1;

    .line 35
    .line 36
    new-instance v0, Lew1;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    sput-object v0, Lew1;->c0:Lew1;

    .line 42
    .line 43
    new-instance v0, Lew1;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lew1;->d0:Lew1;

    .line 49
    .line 50
    return-void
.end method

.method public static j(Ljava/util/List;)Ljava/util/ArrayList;
    .locals 4

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    move-object v2, v1

    .line 21
    check-cast v2, Lc72;

    .line 22
    .line 23
    sget-object v3, Lc72;->X:Lc72;

    .line 24
    .line 25
    if-eq v2, v3, :cond_0

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    new-instance p0, Ljava/util/ArrayList;

    .line 32
    .line 33
    const/16 v1, 0xa

    .line 34
    .line 35
    invoke-static {v0, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-direct {p0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    const/4 v2, 0x0

    .line 47
    :goto_1
    if-ge v2, v1, :cond_2

    .line 48
    .line 49
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    add-int/lit8 v2, v2, 0x1

    .line 54
    .line 55
    check-cast v3, Lc72;

    .line 56
    .line 57
    iget-object v3, v3, Lc72;->W:Ljava/lang/String;

    .line 58
    .line 59
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    goto :goto_1

    .line 63
    :cond_2
    return-object p0
.end method

.method public static l(Ljava/util/List;)[B
    .locals 5

    .line 1
    new-instance v0, Luk;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-static {p0}, Lew1;->j(Ljava/util/List;)Ljava/util/ArrayList;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    const/4 v2, 0x0

    .line 15
    :goto_0
    if-ge v2, v1, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    add-int/lit8 v2, v2, 0x1

    .line 22
    .line 23
    check-cast v3, Ljava/lang/String;

    .line 24
    .line 25
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    invoke-virtual {v0, v4}, Luk;->U(I)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0, v3}, Luk;->o0(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    iget-wide v1, v0, Luk;->X:J

    .line 37
    .line 38
    invoke-virtual {v0, v1, v2}, Luk;->Y(J)[B

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method

.method public static m()Z
    .locals 2

    .line 1
    const-string v0, "java.vm.name"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/System;->getProperty(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "Dalvik"

    .line 8
    .line 9
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    return v0
.end method


# virtual methods
.method public final a(Ljavax/net/ssl/SSLSocket;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string p1, "com.google.android.gms.org.conscrypt."

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-static {p0, p1, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final b(Landroid/app/Activity;Lwd0;)Lob3;
    .locals 2

    .line 1
    new-instance p0, Lob3;

    .line 2
    .line 3
    new-instance v0, Lfk;

    .line 4
    .line 5
    sget-object v1, Lhk;->b:Lgk;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lgk;->a()Lhk;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v1, p1}, Lhk;->e(Landroid/app/Activity;)Landroid/graphics/Rect;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-direct {v0, v1}, Lfk;-><init>(Landroid/graphics/Rect;)V

    .line 19
    .line 20
    .line 21
    invoke-interface {p2, p1}, Lwd0;->g(Landroid/content/Context;)F

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    invoke-direct {p0, v0, p1}, Lob3;-><init>(Lfk;F)V

    .line 26
    .line 27
    .line 28
    return-object p0
.end method

.method public final c([BII)[B
    .locals 0

    .line 1
    add-int/2addr p3, p2

    .line 2
    invoke-static {p1, p2, p3}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method public final d(Lns1;I)Landroid/graphics/PointF;
    .locals 1

    .line 1
    iget p0, p1, Lns1;->b:F

    .line 2
    .line 3
    iget p1, p1, Lns1;->a:F

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    if-ne p2, v0, :cond_0

    .line 7
    .line 8
    new-instance p2, Landroid/graphics/PointF;

    .line 9
    .line 10
    const/high16 v0, 0x3f800000    # 1.0f

    .line 11
    .line 12
    sub-float/2addr v0, p1

    .line 13
    invoke-direct {p2, v0, p0}, Landroid/graphics/PointF;-><init>(FF)V

    .line 14
    .line 15
    .line 16
    return-object p2

    .line 17
    :cond_0
    new-instance p2, Landroid/graphics/PointF;

    .line 18
    .line 19
    invoke-direct {p2, p1, p0}, Landroid/graphics/PointF;-><init>(FF)V

    .line 20
    .line 21
    .line 22
    return-object p2
.end method

.method public final e(Landroid/app/Activity;)Landroid/graphics/Rect;
    .locals 10

    .line 1
    sget-object p0, Lhk;->b:Lgk;

    .line 2
    .line 3
    new-instance v0, Landroid/graphics/Rect;

    .line 4
    .line 5
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    const/4 v2, 0x1

    .line 17
    const/4 v3, 0x0

    .line 18
    :try_start_0
    const-class v4, Landroid/content/res/Configuration;

    .line 19
    .line 20
    const-string v5, "windowConfiguration"

    .line 21
    .line 22
    invoke-virtual {v4, v5}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    invoke-virtual {v4, v2}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v4, v1}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-virtual {p1}, Landroid/app/Activity;->isInMultiWindowMode()Z

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    if-eqz v4, :cond_0

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    const-string v5, "getBounds"

    .line 44
    .line 45
    invoke-virtual {v4, v5, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-virtual {v4, v1, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    check-cast v1, Landroid/graphics/Rect;

    .line 57
    .line 58
    invoke-virtual {v0, v1}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    const-string v5, "getAppBounds"

    .line 67
    .line 68
    invoke-virtual {v4, v5, v3}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-virtual {v4, v1, v3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    check-cast v1, Landroid/graphics/Rect;

    .line 80
    .line 81
    invoke-virtual {v0, v1}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 82
    .line 83
    .line 84
    goto :goto_0

    .line 85
    :catch_0
    move-exception v1

    .line 86
    instance-of v4, v1, Ljava/lang/NoSuchFieldException;

    .line 87
    .line 88
    if-nez v4, :cond_1

    .line 89
    .line 90
    instance-of v4, v1, Ljava/lang/NoSuchMethodException;

    .line 91
    .line 92
    if-nez v4, :cond_1

    .line 93
    .line 94
    instance-of v4, v1, Ljava/lang/IllegalAccessException;

    .line 95
    .line 96
    if-nez v4, :cond_1

    .line 97
    .line 98
    instance-of v4, v1, Ljava/lang/reflect/InvocationTargetException;

    .line 99
    .line 100
    if-nez v4, :cond_1

    .line 101
    .line 102
    throw v1

    .line 103
    :cond_1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    sget-object v4, Lgk;->b:Ljava/lang/String;

    .line 107
    .line 108
    invoke-static {v4, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 109
    .line 110
    .line 111
    invoke-virtual {p1}, Landroid/app/Activity;->getWindowManager()Landroid/view/WindowManager;

    .line 112
    .line 113
    .line 114
    move-result-object v1

    .line 115
    invoke-interface {v1}, Landroid/view/WindowManager;->getDefaultDisplay()Landroid/view/Display;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    invoke-virtual {v1, v0}, Landroid/view/Display;->getRectSize(Landroid/graphics/Rect;)V

    .line 120
    .line 121
    .line 122
    :goto_0
    invoke-virtual {p1}, Landroid/app/Activity;->getWindowManager()Landroid/view/WindowManager;

    .line 123
    .line 124
    .line 125
    move-result-object v1

    .line 126
    invoke-interface {v1}, Landroid/view/WindowManager;->getDefaultDisplay()Landroid/view/Display;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    new-instance v4, Landroid/graphics/Point;

    .line 131
    .line 132
    invoke-direct {v4}, Landroid/graphics/Point;-><init>()V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v1, v4}, Landroid/view/Display;->getRealSize(Landroid/graphics/Point;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {p1}, Landroid/app/Activity;->isInMultiWindowMode()Z

    .line 139
    .line 140
    .line 141
    move-result v5

    .line 142
    const/4 v6, 0x0

    .line 143
    if-nez v5, :cond_5

    .line 144
    .line 145
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 146
    .line 147
    .line 148
    move-result-object v5

    .line 149
    const-string v7, "dimen"

    .line 150
    .line 151
    const-string v8, "android"

    .line 152
    .line 153
    const-string v9, "navigation_bar_height"

    .line 154
    .line 155
    invoke-virtual {v5, v9, v7, v8}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    .line 156
    .line 157
    .line 158
    move-result v7

    .line 159
    if-lez v7, :cond_2

    .line 160
    .line 161
    invoke-virtual {v5, v7}, Landroid/content/res/Resources;->getDimensionPixelSize(I)I

    .line 162
    .line 163
    .line 164
    move-result v5

    .line 165
    goto :goto_1

    .line 166
    :cond_2
    move v5, v6

    .line 167
    :goto_1
    iget v7, v0, Landroid/graphics/Rect;->bottom:I

    .line 168
    .line 169
    add-int/2addr v7, v5

    .line 170
    iget v8, v4, Landroid/graphics/Point;->y:I

    .line 171
    .line 172
    if-ne v7, v8, :cond_3

    .line 173
    .line 174
    iput v7, v0, Landroid/graphics/Rect;->bottom:I

    .line 175
    .line 176
    goto :goto_2

    .line 177
    :cond_3
    iget v7, v0, Landroid/graphics/Rect;->right:I

    .line 178
    .line 179
    add-int/2addr v7, v5

    .line 180
    iget v8, v4, Landroid/graphics/Point;->x:I

    .line 181
    .line 182
    if-ne v7, v8, :cond_4

    .line 183
    .line 184
    iput v7, v0, Landroid/graphics/Rect;->right:I

    .line 185
    .line 186
    goto :goto_2

    .line 187
    :cond_4
    iget v7, v0, Landroid/graphics/Rect;->left:I

    .line 188
    .line 189
    if-ne v7, v5, :cond_5

    .line 190
    .line 191
    iput v6, v0, Landroid/graphics/Rect;->left:I

    .line 192
    .line 193
    :cond_5
    :goto_2
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 194
    .line 195
    .line 196
    move-result v5

    .line 197
    iget v7, v4, Landroid/graphics/Point;->x:I

    .line 198
    .line 199
    if-lt v5, v7, :cond_6

    .line 200
    .line 201
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 202
    .line 203
    .line 204
    move-result v5

    .line 205
    iget v7, v4, Landroid/graphics/Point;->y:I

    .line 206
    .line 207
    if-ge v5, v7, :cond_c

    .line 208
    .line 209
    :cond_6
    invoke-virtual {p1}, Landroid/app/Activity;->isInMultiWindowMode()Z

    .line 210
    .line 211
    .line 212
    move-result p1

    .line 213
    if-nez p1, :cond_c

    .line 214
    .line 215
    :try_start_1
    const-string p1, "android.view.DisplayInfo"

    .line 216
    .line 217
    invoke-static {p1}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 218
    .line 219
    .line 220
    move-result-object p1

    .line 221
    invoke-virtual {p1, v3}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 222
    .line 223
    .line 224
    move-result-object p1

    .line 225
    invoke-virtual {p1, v2}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {p1, v3}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object p1

    .line 232
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 233
    .line 234
    .line 235
    move-result-object v5

    .line 236
    const-string v7, "getDisplayInfo"

    .line 237
    .line 238
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 239
    .line 240
    .line 241
    move-result-object v8

    .line 242
    filled-new-array {v8}, [Ljava/lang/Class;

    .line 243
    .line 244
    .line 245
    move-result-object v8

    .line 246
    invoke-virtual {v5, v7, v8}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 247
    .line 248
    .line 249
    move-result-object v5

    .line 250
    invoke-virtual {v5, v2}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 251
    .line 252
    .line 253
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    move-result-object v7

    .line 257
    invoke-virtual {v5, v1, v7}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 258
    .line 259
    .line 260
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 261
    .line 262
    .line 263
    move-result-object v1

    .line 264
    const-string v5, "displayCutout"

    .line 265
    .line 266
    invoke-virtual {v1, v5}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 267
    .line 268
    .line 269
    move-result-object v1

    .line 270
    invoke-virtual {v1, v2}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 271
    .line 272
    .line 273
    invoke-virtual {v1, p1}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    move-result-object p1

    .line 277
    invoke-static {p1}, Ljk;->x(Ljava/lang/Object;)Z

    .line 278
    .line 279
    .line 280
    move-result v1

    .line 281
    if-eqz v1, :cond_8

    .line 282
    .line 283
    invoke-static {p1}, Ljk;->p(Ljava/lang/Object;)Landroid/view/DisplayCutout;

    .line 284
    .line 285
    .line 286
    move-result-object v3
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 287
    goto :goto_3

    .line 288
    :catch_1
    move-exception p1

    .line 289
    instance-of v1, p1, Ljava/lang/ClassNotFoundException;

    .line 290
    .line 291
    if-nez v1, :cond_7

    .line 292
    .line 293
    instance-of v1, p1, Ljava/lang/NoSuchMethodException;

    .line 294
    .line 295
    if-nez v1, :cond_7

    .line 296
    .line 297
    instance-of v1, p1, Ljava/lang/NoSuchFieldException;

    .line 298
    .line 299
    if-nez v1, :cond_7

    .line 300
    .line 301
    instance-of v1, p1, Ljava/lang/IllegalAccessException;

    .line 302
    .line 303
    if-nez v1, :cond_7

    .line 304
    .line 305
    instance-of v1, p1, Ljava/lang/reflect/InvocationTargetException;

    .line 306
    .line 307
    if-nez v1, :cond_7

    .line 308
    .line 309
    instance-of v1, p1, Ljava/lang/InstantiationException;

    .line 310
    .line 311
    if-nez v1, :cond_7

    .line 312
    .line 313
    throw p1

    .line 314
    :cond_7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 315
    .line 316
    .line 317
    sget-object p0, Lgk;->b:Ljava/lang/String;

    .line 318
    .line 319
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 320
    .line 321
    .line 322
    :cond_8
    :goto_3
    if-eqz v3, :cond_c

    .line 323
    .line 324
    iget p0, v0, Landroid/graphics/Rect;->left:I

    .line 325
    .line 326
    invoke-static {v3}, Ljk;->z(Landroid/view/DisplayCutout;)I

    .line 327
    .line 328
    .line 329
    move-result p1

    .line 330
    if-ne p0, p1, :cond_9

    .line 331
    .line 332
    iput v6, v0, Landroid/graphics/Rect;->left:I

    .line 333
    .line 334
    :cond_9
    iget p0, v4, Landroid/graphics/Point;->x:I

    .line 335
    .line 336
    iget p1, v0, Landroid/graphics/Rect;->right:I

    .line 337
    .line 338
    sub-int/2addr p0, p1

    .line 339
    invoke-static {v3}, Ljk;->C(Landroid/view/DisplayCutout;)I

    .line 340
    .line 341
    .line 342
    move-result p1

    .line 343
    if-ne p0, p1, :cond_a

    .line 344
    .line 345
    iget p0, v0, Landroid/graphics/Rect;->right:I

    .line 346
    .line 347
    invoke-static {v3}, Ljk;->C(Landroid/view/DisplayCutout;)I

    .line 348
    .line 349
    .line 350
    move-result p1

    .line 351
    add-int/2addr p1, p0

    .line 352
    iput p1, v0, Landroid/graphics/Rect;->right:I

    .line 353
    .line 354
    :cond_a
    iget p0, v0, Landroid/graphics/Rect;->top:I

    .line 355
    .line 356
    invoke-static {v3}, Ljk;->c(Landroid/view/DisplayCutout;)I

    .line 357
    .line 358
    .line 359
    move-result p1

    .line 360
    if-ne p0, p1, :cond_b

    .line 361
    .line 362
    iput v6, v0, Landroid/graphics/Rect;->top:I

    .line 363
    .line 364
    :cond_b
    iget p0, v4, Landroid/graphics/Point;->y:I

    .line 365
    .line 366
    iget p1, v0, Landroid/graphics/Rect;->bottom:I

    .line 367
    .line 368
    sub-int/2addr p0, p1

    .line 369
    invoke-static {v3}, Ljk;->B(Landroid/view/DisplayCutout;)I

    .line 370
    .line 371
    .line 372
    move-result p1

    .line 373
    if-ne p0, p1, :cond_c

    .line 374
    .line 375
    iget p0, v0, Landroid/graphics/Rect;->bottom:I

    .line 376
    .line 377
    invoke-static {v3}, Ljk;->B(Landroid/view/DisplayCutout;)I

    .line 378
    .line 379
    .line 380
    move-result p1

    .line 381
    add-int/2addr p1, p0

    .line 382
    iput p1, v0, Landroid/graphics/Rect;->bottom:I

    .line 383
    .line 384
    :cond_c
    return-object v0
.end method

.method public final f(Landroid/content/Context;Lwd0;)Lob3;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-object v0, p1

    .line 5
    :goto_0
    instance-of v1, v0, Landroid/content/ContextWrapper;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    instance-of v1, v0, Landroid/app/Activity;

    .line 10
    .line 11
    if-nez v1, :cond_1

    .line 12
    .line 13
    instance-of v1, v0, Landroid/inputmethodservice/InputMethodService;

    .line 14
    .line 15
    if-nez v1, :cond_1

    .line 16
    .line 17
    move-object v1, v0

    .line 18
    check-cast v1, Landroid/content/ContextWrapper;

    .line 19
    .line 20
    invoke-virtual {v1}, Landroid/content/ContextWrapper;->getBaseContext()Landroid/content/Context;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    if-eqz v2, :cond_1

    .line 25
    .line 26
    invoke-virtual {v1}, Landroid/content/ContextWrapper;->getBaseContext()Landroid/content/Context;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    move-object v0, p1

    .line 35
    :cond_1
    instance-of v1, v0, Landroid/app/Activity;

    .line 36
    .line 37
    if-eqz v1, :cond_2

    .line 38
    .line 39
    check-cast v0, Landroid/app/Activity;

    .line 40
    .line 41
    invoke-virtual {p0, v0, p2}, Lew1;->b(Landroid/app/Activity;Lwd0;)Lob3;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0

    .line 46
    :cond_2
    instance-of p0, v0, Landroid/inputmethodservice/InputMethodService;

    .line 47
    .line 48
    if-nez p0, :cond_3

    .line 49
    .line 50
    instance-of p0, v0, Landroid/app/Application;

    .line 51
    .line 52
    if-nez p0, :cond_3

    .line 53
    .line 54
    const-string p0, "Must provide a UiContext or Application Context"

    .line 55
    .line 56
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x0

    .line 60
    return-object p0

    .line 61
    :cond_3
    const-string p0, "window"

    .line 62
    .line 63
    invoke-virtual {p1, p0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    check-cast p0, Landroid/view/WindowManager;

    .line 71
    .line 72
    invoke-interface {p0}, Landroid/view/WindowManager;->getDefaultDisplay()Landroid/view/Display;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    new-instance v0, Landroid/graphics/Point;

    .line 80
    .line 81
    invoke-direct {v0}, Landroid/graphics/Point;-><init>()V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p0, v0}, Landroid/view/Display;->getRealSize(Landroid/graphics/Point;)V

    .line 85
    .line 86
    .line 87
    new-instance p0, Landroid/graphics/Rect;

    .line 88
    .line 89
    iget v1, v0, Landroid/graphics/Point;->x:I

    .line 90
    .line 91
    iget v0, v0, Landroid/graphics/Point;->y:I

    .line 92
    .line 93
    const/4 v2, 0x0

    .line 94
    invoke-direct {p0, v2, v2, v1, v0}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 95
    .line 96
    .line 97
    new-instance v0, Lob3;

    .line 98
    .line 99
    invoke-interface {p2, p1}, Lwd0;->g(Landroid/content/Context;)F

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    invoke-direct {v0, p0, p1}, Lob3;-><init>(Landroid/graphics/Rect;F)V

    .line 104
    .line 105
    .line 106
    return-object v0
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 12

    .line 1
    instance-of p0, p1, Lln2;

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    if-nez p0, :cond_0

    .line 5
    .line 6
    return p1

    .line 7
    :cond_0
    const-string p0, "Checking /data/data missing libraries."

    .line 8
    .line 9
    const-string v0, "SoLoader"

    .line 10
    .line 11
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 12
    .line 13
    .line 14
    array-length p0, p2

    .line 15
    move v1, p1

    .line 16
    move v2, v1

    .line 17
    :goto_0
    const/4 v3, 0x1

    .line 18
    if-ge v1, p0, :cond_4

    .line 19
    .line 20
    aget-object v4, p2, v1

    .line 21
    .line 22
    instance-of v5, v4, Lw13;

    .line 23
    .line 24
    if-eqz v5, :cond_3

    .line 25
    .line 26
    instance-of v5, v4, Lqg;

    .line 27
    .line 28
    if-nez v5, :cond_3

    .line 29
    .line 30
    check-cast v4, Lw13;

    .line 31
    .line 32
    :try_start_0
    invoke-virtual {v4}, Lw13;->f()[Lv13;

    .line 33
    .line 34
    .line 35
    move-result-object v5

    .line 36
    array-length v6, v5

    .line 37
    move v7, p1

    .line 38
    :goto_1
    if-ge v7, v6, :cond_3

    .line 39
    .line 40
    aget-object v8, v5, v7

    .line 41
    .line 42
    iget-object v9, v8, Lv13;->W:Ljava/lang/String;

    .line 43
    .line 44
    new-instance v10, Ljava/io/File;

    .line 45
    .line 46
    iget-object v11, v4, Lkf0;->a:Ljava/io/File;

    .line 47
    .line 48
    invoke-direct {v10, v11, v9}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v10}, Ljava/io/File;->exists()Z

    .line 52
    .line 53
    .line 54
    move-result v9

    .line 55
    if-nez v9, :cond_1

    .line 56
    .line 57
    const/4 v10, 0x0

    .line 58
    :cond_1
    if-nez v10, :cond_2

    .line 59
    .line 60
    new-instance v2, Ljava/lang/StringBuilder;

    .line 61
    .line 62
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 63
    .line 64
    .line 65
    const-string v5, "Missing "

    .line 66
    .line 67
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    iget-object v5, v8, Lv13;->W:Ljava/lang/String;

    .line 71
    .line 72
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v5, " from "

    .line 76
    .line 77
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v4}, Lkf0;->b()Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v5

    .line 84
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v5, ", will force prepare."

    .line 88
    .line 89
    invoke-virtual {v2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v2

    .line 96
    invoke-static {v0, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 97
    .line 98
    .line 99
    const/4 v2, 0x2

    .line 100
    invoke-virtual {v4, v2}, Lw13;->d(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 101
    .line 102
    .line 103
    move v2, v3

    .line 104
    goto :goto_2

    .line 105
    :cond_2
    add-int/lit8 v7, v7, 0x1

    .line 106
    .line 107
    goto :goto_1

    .line 108
    :cond_3
    :goto_2
    add-int/lit8 v1, v1, 0x1

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :catch_0
    move-exception p0

    .line 112
    const-string p2, "Encountered an exception while recovering from /data/data failure "

    .line 113
    .line 114
    invoke-static {v0, p2, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 115
    .line 116
    .line 117
    return p1

    .line 118
    :cond_4
    if-eqz v2, :cond_5

    .line 119
    .line 120
    const-string p0, "Successfully recovered from /data/data disk failure."

    .line 121
    .line 122
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 123
    .line 124
    .line 125
    return v3

    .line 126
    :cond_5
    const-string p0, "No libraries missing from unpacking so paths while recovering /data/data failure"

    .line 127
    .line 128
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 129
    .line 130
    .line 131
    return p1
.end method

.method public final h(Ljavax/net/ssl/SSLSocket;)Lnn2;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    move-object p1, p0

    .line 6
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    const-string v1, "OpenSSLSocketImpl"

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/lang/Class;->getSuperclass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    const-string p1, "No OpenSSLSocketImpl superclass of socket of type "

    .line 25
    .line 26
    invoke-static {p0, p1}, Lc70;->h(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    const/4 p0, 0x0

    .line 34
    return-object p0

    .line 35
    :cond_1
    new-instance p0, Lh6;

    .line 36
    .line 37
    invoke-direct {p0, p1}, Lh6;-><init>(Ljava/lang/Class;)V

    .line 38
    .line 39
    .line 40
    return-object p0
.end method

.method public final i(Landroid/content/Context;Ljava/lang/String;Lkj0;)Llj0;
    .locals 2

    .line 1
    new-instance p0, Llj0;

    .line 2
    .line 3
    invoke-direct {p0}, Llj0;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-interface {p3, p1, p2, v0}, Lkj0;->c(Landroid/content/Context;Ljava/lang/String;Z)I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    iput v1, p0, Llj0;->b:I

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    iput v0, p0, Llj0;->c:I

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    invoke-interface {p3, p1, p2}, Lkj0;->f(Landroid/content/Context;Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    iput p1, p0, Llj0;->a:I

    .line 23
    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    const/4 p1, -0x1

    .line 27
    iput p1, p0, Llj0;->c:I

    .line 28
    .line 29
    :cond_1
    return-object p0
.end method

.method public final k()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final n()J
    .locals 4

    .line 1
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    const-wide/16 v2, 0x3e8

    .line 6
    .line 7
    div-long/2addr v0, v2

    .line 8
    return-wide v0
.end method
