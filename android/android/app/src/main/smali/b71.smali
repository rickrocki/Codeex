.class public final Lb71;
.super Lcom/margelo/nitro/camera/HybridFramePlaneSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lbd1;

.field public X:Ljava/nio/ByteBuffer;


# direct methods
.method public constructor <init>(Lbd1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridFramePlaneSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lb71;->W:Lbd1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final dispose()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lb71;->X:Ljava/nio/ByteBuffer;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    sget-object v0, Lgf0;->e:Lgf0;

    .line 9
    .line 10
    sget-object v0, Lgf0;->e:Lgf0;

    .line 11
    .line 12
    invoke-virtual {v0, p0}, Lgf0;->b(Ljava/nio/ByteBuffer;)V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method public final getBytesPerRow()D
    .locals 2

    .line 1
    iget-object p0, p0, Lb71;->W:Lbd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lxc1;->v()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    int-to-double v0, p0

    .line 8
    return-wide v0
.end method

.method public final getHeight()D
    .locals 4

    .line 1
    iget-object p0, p0, Lb71;->W:Lbd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/nio/Buffer;->capacity()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    int-to-double v0, v0

    .line 12
    invoke-interface {p0}, Lxc1;->v()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    int-to-double v2, p0

    .line 17
    div-double/2addr v0, v2

    .line 18
    return-wide v0
.end method

.method public final getMemorySize()J
    .locals 2

    .line 1
    iget-object p0, p0, Lb71;->W:Lbd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/nio/Buffer;->capacity()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    int-to-long v0, p0

    .line 12
    return-wide v0
.end method

.method public final getPixelBuffer()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 4

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 2
    .line 3
    iget-object v1, p0, Lb71;->W:Lbd1;

    .line 4
    .line 5
    invoke-interface {v1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->isDirect()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    invoke-interface {v1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-static {p0}, Lyv3;->b(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    goto :goto_1

    .line 27
    :cond_0
    iget-object v2, p0, Lb71;->X:Ljava/nio/ByteBuffer;

    .line 28
    .line 29
    if-eqz v2, :cond_1

    .line 30
    .line 31
    :goto_0
    move-object p0, v2

    .line 32
    goto :goto_1

    .line 33
    :cond_1
    invoke-interface {v1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {v1}, Lyv3;->b(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    sget-object v2, Lgf0;->e:Lgf0;

    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/nio/Buffer;->remaining()I

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    invoke-virtual {v2, v3}, Lgf0;->a(I)Ljava/nio/ByteBuffer;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-virtual {v2, v1}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 55
    .line 56
    .line 57
    iput-object v2, p0, Lb71;->X:Ljava/nio/ByteBuffer;

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :goto_1
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    invoke-static {p0}, Loa;->b(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0
.end method

.method public final getWidth()D
    .locals 4

    .line 1
    iget-object p0, p0, Lb71;->W:Lbd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lxc1;->v()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    int-to-double v0, v0

    .line 8
    invoke-interface {p0}, Lxc1;->f0()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    int-to-double v2, p0

    .line 13
    div-double/2addr v0, v2

    .line 14
    return-wide v0
.end method

.method public final isValid()Z
    .locals 0

    .line 1
    :try_start_0
    iget-object p0, p0, Lb71;->W:Lbd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lxc1;->f()Ljava/nio/ByteBuffer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 4
    .line 5
    .line 6
    const/4 p0, 0x1

    .line 7
    return p0

    .line 8
    :catchall_0
    const/4 p0, 0x0

    .line 9
    return p0
.end method
