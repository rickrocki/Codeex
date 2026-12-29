.class public abstract Lqv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/lang/Object;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-static {p1}, Lkk;->n(Ljava/lang/String;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public static final b(Landroid/graphics/Bitmap;)Lcom/margelo/nitro/image/PixelFormat;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const/4 v0, -0x1

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object v1, Ljj;->a:[I

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    aget v0, v1, v0

    .line 19
    .line 20
    :goto_0
    const/4 v1, 0x1

    .line 21
    if-eq v0, v1, :cond_5

    .line 22
    .line 23
    const/4 v2, 0x2

    .line 24
    if-eq v0, v2, :cond_1

    .line 25
    .line 26
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/image/PixelFormat;

    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 30
    .line 31
    const/16 v3, 0x1f

    .line 32
    .line 33
    if-lt v0, v3, :cond_4

    .line 34
    .line 35
    invoke-static {p0}, Lpe0;->m(Landroid/graphics/Bitmap;)Landroid/hardware/HardwareBuffer;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-static {p0}, Lw0;->b(Landroid/hardware/HardwareBuffer;)I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-eq p0, v1, :cond_3

    .line 44
    .line 45
    if-eq p0, v2, :cond_2

    .line 46
    .line 47
    const/4 v0, 0x3

    .line 48
    if-ne p0, v0, :cond_4

    .line 49
    .line 50
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->RGB:Lcom/margelo/nitro/image/PixelFormat;

    .line 51
    .line 52
    return-object p0

    .line 53
    :cond_2
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->RGBX:Lcom/margelo/nitro/image/PixelFormat;

    .line 54
    .line 55
    return-object p0

    .line 56
    :cond_3
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->RGBA:Lcom/margelo/nitro/image/PixelFormat;

    .line 57
    .line 58
    return-object p0

    .line 59
    :cond_4
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->UNKNOWN:Lcom/margelo/nitro/image/PixelFormat;

    .line 60
    .line 61
    return-object p0

    .line 62
    :cond_5
    invoke-static {}, Ljava/nio/ByteOrder;->nativeOrder()Ljava/nio/ByteOrder;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    sget-object v0, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 67
    .line 68
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    if-eqz p0, :cond_6

    .line 73
    .line 74
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->RGBA:Lcom/margelo/nitro/image/PixelFormat;

    .line 75
    .line 76
    return-object p0

    .line 77
    :cond_6
    sget-object p0, Lcom/margelo/nitro/image/PixelFormat;->ABGR:Lcom/margelo/nitro/image/PixelFormat;

    .line 78
    .line 79
    return-object p0
.end method
