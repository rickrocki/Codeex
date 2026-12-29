.class public abstract Lsh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lt32;


# static fields
.field public static final FALLBACK_BITMAP_CONFIGURATION:Landroid/graphics/Bitmap$Config;

.field private static sCopyBitmap:Ljava/lang/reflect/Method;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 2
    .line 3
    sput-object v0, Lsh;->FALLBACK_BITMAP_CONFIGURATION:Landroid/graphics/Bitmap$Config;

    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "Unknown postprocessor"

    .line 2
    .line 3
    return-object p0
.end method

.method public getPostprocessorCacheKey()Lqm;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public process(Landroid/graphics/Bitmap;Ly22;)Lx10;
    .locals 3

    .line 77
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    move-result-object v0

    .line 78
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    move-result v1

    .line 79
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    move-result v2

    if-nez v0, :cond_0

    .line 80
    sget-object v0, Lsh;->FALLBACK_BITMAP_CONFIGURATION:Landroid/graphics/Bitmap$Config;

    .line 81
    :cond_0
    invoke-virtual {p2, v1, v2, v0}, Ly22;->a(IILandroid/graphics/Bitmap$Config;)Lkb0;

    move-result-object p2

    .line 82
    :try_start_0
    invoke-virtual {p2}, Lx10;->o()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/graphics/Bitmap;

    invoke-virtual {p0, v0, p1}, Lsh;->process(Landroid/graphics/Bitmap;Landroid/graphics/Bitmap;)V

    .line 83
    invoke-virtual {p2}, Lkb0;->d()Lx10;

    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 84
    invoke-virtual {p2}, Lx10;->close()V

    return-object p0

    :catchall_0
    move-exception p0

    invoke-virtual {p2}, Lx10;->close()V

    .line 85
    throw p0
.end method

.method public process(Landroid/graphics/Bitmap;)V
    .locals 0

    .line 86
    return-void
.end method

.method public process(Landroid/graphics/Bitmap;Landroid/graphics/Bitmap;)V
    .locals 5

    .line 1
    const-string v0, "Wrong Native code setup, reflection failed."

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    const/4 v3, 0x0

    .line 12
    if-ne v1, v2, :cond_1

    .line 13
    .line 14
    :try_start_0
    sget-object v1, Lsh;->sCopyBitmap:Ljava/lang/reflect/Method;

    .line 15
    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    const-class v1, Lcom/facebook/imagepipeline/nativecode/Bitmaps;

    .line 19
    .line 20
    sget v2, Lcom/facebook/imagepipeline/nativecode/Bitmaps;->a:I

    .line 21
    .line 22
    const-string v2, "copyBitmap"

    .line 23
    .line 24
    const-class v4, Landroid/graphics/Bitmap;

    .line 25
    .line 26
    filled-new-array {v4, v4}, [Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    invoke-virtual {v1, v2, v4}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    sput-object v1, Lsh;->sCopyBitmap:Ljava/lang/reflect/Method;

    .line 35
    .line 36
    :cond_0
    filled-new-array {p1, p2}, [Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-virtual {v1, v3, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_3
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_0

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :catch_0
    move-exception p0

    .line 45
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :catch_1
    move-exception p0

    .line 50
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :catch_2
    move-exception p0

    .line 55
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :catch_3
    move-exception p0

    .line 60
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    new-instance v0, Landroid/graphics/Canvas;

    .line 65
    .line 66
    invoke-direct {v0, p1}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 67
    .line 68
    .line 69
    const/4 v1, 0x0

    .line 70
    invoke-virtual {v0, p2, v1, v1, v3}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 71
    .line 72
    .line 73
    :goto_0
    invoke-virtual {p0, p1}, Lsh;->process(Landroid/graphics/Bitmap;)V

    .line 74
    .line 75
    .line 76
    return-void
.end method
