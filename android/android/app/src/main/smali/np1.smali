.class public final synthetic Lnp1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:Lcc;

.field public final synthetic X:I

.field public final synthetic Y:Ljava/nio/ByteBuffer;

.field public final synthetic Z:Landroid/media/MediaCodec$BufferInfo;


# direct methods
.method public synthetic constructor <init>(Lcc;ILjava/nio/ByteBuffer;Landroid/media/MediaCodec$BufferInfo;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lnp1;->W:Lcc;

    .line 5
    .line 6
    iput p2, p0, Lnp1;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Lnp1;->Y:Ljava/nio/ByteBuffer;

    .line 9
    .line 10
    iput-object p4, p0, Lnp1;->Z:Landroid/media/MediaCodec$BufferInfo;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 9

    .line 1
    iget v0, p0, Lnp1;->X:I

    .line 2
    .line 3
    iget-object v1, p0, Lnp1;->Y:Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    iget-object v2, p0, Lnp1;->Z:Landroid/media/MediaCodec$BufferInfo;

    .line 6
    .line 7
    iget-object p0, p0, Lnp1;->W:Lcc;

    .line 8
    .line 9
    iget-object p0, p0, Lcc;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lk50;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-boolean v3, p0, Lk50;->a:Z

    .line 17
    .line 18
    invoke-static {v3}, Lpv3;->i(Z)V

    .line 19
    .line 20
    .line 21
    :try_start_0
    iget-object p0, p0, Lk50;->d:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast p0, Lkt1;

    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    new-instance v3, Lwk;

    .line 29
    .line 30
    iget-wide v4, v2, Landroid/media/MediaCodec$BufferInfo;->presentationTimeUs:J

    .line 31
    .line 32
    iget v6, v2, Landroid/media/MediaCodec$BufferInfo;->size:I

    .line 33
    .line 34
    iget v2, v2, Landroid/media/MediaCodec$BufferInfo;->flags:I

    .line 35
    .line 36
    sget-object v7, Li43;->a:Ljava/util/HashMap;

    .line 37
    .line 38
    and-int/lit8 v7, v2, 0x1

    .line 39
    .line 40
    const/4 v8, 0x1

    .line 41
    if-eq v7, v8, :cond_0

    .line 42
    .line 43
    const/4 v8, 0x0

    .line 44
    :cond_0
    const/4 v7, 0x4

    .line 45
    and-int/2addr v2, v7

    .line 46
    if-ne v2, v7, :cond_1

    .line 47
    .line 48
    or-int/lit8 v8, v8, 0x4

    .line 49
    .line 50
    :cond_1
    invoke-direct {v3, v6, v8, v4, v5}, Lwk;-><init>(IIJ)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {p0, v0, v1, v3}, Lkt1;->e(ILjava/nio/ByteBuffer;Lwk;)V
    :try_end_0
    .catch Lou1; {:try_start_0 .. :try_end_0} :catch_0

    .line 54
    .line 55
    .line 56
    sget-object p0, Ln13;->a:Ln13;

    .line 57
    .line 58
    return-object p0

    .line 59
    :catch_0
    move-exception p0

    .line 60
    invoke-static {p0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    const/4 p0, 0x0

    .line 64
    return-object p0
.end method
