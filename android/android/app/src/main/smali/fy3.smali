.class public abstract Lfy3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Ljava/io/Closeable;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    if-eqz p0, :cond_1

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    :try_start_0
    invoke-interface {p0}, Ljava/io/Closeable;->close()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :catchall_0
    move-exception p0

    .line 14
    invoke-static {p1, p0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 15
    .line 16
    .line 17
    :cond_1
    return-void
.end method

.method public static final b(Lcom/margelo/nitro/camera/TargetDynamicRange;)Lzi0;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getBitDepth()Lcom/margelo/nitro/camera/TargetDynamicRangeBitDepth;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sget-object v1, Lzu2;->b:[I

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    aget v1, v1, v2

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    if-eq v1, v2, :cond_3

    .line 18
    .line 19
    const/4 v3, 0x2

    .line 20
    if-ne v1, v3, :cond_2

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorSpace()Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    sget-object v0, Lzu2;->a:[I

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    aget p0, v0, p0

    .line 33
    .line 34
    if-eq p0, v2, :cond_1

    .line 35
    .line 36
    if-eq p0, v3, :cond_0

    .line 37
    .line 38
    sget-object p0, Lzi0;->e:Lzi0;

    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_0
    sget-object p0, Lzi0;->f:Lzi0;

    .line 42
    .line 43
    return-object p0

    .line 44
    :cond_1
    sget-object p0, Lzi0;->i:Lzi0;

    .line 45
    .line 46
    return-object p0

    .line 47
    :cond_2
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    const/4 p0, 0x0

    .line 51
    throw p0

    .line 52
    :cond_3
    invoke-virtual {p0}, Lcom/margelo/nitro/camera/TargetDynamicRange;->getColorSpace()Lcom/margelo/nitro/camera/TargetColorSpace;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    sget-object v0, Lzu2;->a:[I

    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    aget p0, v0, p0

    .line 63
    .line 64
    if-ne p0, v2, :cond_4

    .line 65
    .line 66
    sget-object p0, Lzi0;->j:Lzi0;

    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_4
    sget-object p0, Lzi0;->d:Lzi0;

    .line 70
    .line 71
    return-object p0
.end method
