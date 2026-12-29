.class public final Lkt1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Ljr0;

.field public final X:Lag3;

.field public final Y:Lnt1;

.field public final Z:Ljava/util/ArrayList;

.field public final a0:Ljava/util/ArrayList;

.field public b0:I


# direct methods
.method static constructor <clinit>()V
    .locals 8

    .line 1
    const-string v6, "video/apv"

    .line 2
    .line 3
    const-string v7, "video/dolby-vision"

    .line 4
    .line 5
    const-string v0, "video/av01"

    .line 6
    .line 7
    const-string v1, "video/3gpp"

    .line 8
    .line 9
    const-string v2, "video/avc"

    .line 10
    .line 11
    const-string v3, "video/hevc"

    .line 12
    .line 13
    const-string v4, "video/mp4v-es"

    .line 14
    .line 15
    const-string v5, "video/x-vnd.on2.vp9"

    .line 16
    .line 17
    filled-new-array/range {v0 .. v7}, [Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-static {v0}, Lzd1;->j([Ljava/lang/Object;)Lvc2;

    .line 22
    .line 23
    .line 24
    const-string v5, "audio/vorbis"

    .line 25
    .line 26
    const-string v6, "audio/raw"

    .line 27
    .line 28
    const-string v1, "audio/mp4a-latm"

    .line 29
    .line 30
    const-string v2, "audio/3gpp"

    .line 31
    .line 32
    const-string v3, "audio/amr-wb"

    .line 33
    .line 34
    const-string v4, "audio/opus"

    .line 35
    .line 36
    filled-new-array/range {v1 .. v6}, [Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-static {v0}, Lzd1;->j([Ljava/lang/Object;)Lvc2;

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public constructor <init>(Ljr0;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lkt1;->W:Ljr0;

    .line 5
    .line 6
    new-instance v0, Lag3;

    .line 7
    .line 8
    const/16 v1, 0x13

    .line 9
    .line 10
    invoke-direct {v0, v1}, Lag3;-><init>(B)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lkt1;->X:Lag3;

    .line 14
    .line 15
    new-instance v1, Lnt1;

    .line 16
    .line 17
    invoke-direct {v1, p1, v0}, Lnt1;-><init>(Ljr0;Lag3;)V

    .line 18
    .line 19
    .line 20
    iput-object v1, p0, Lkt1;->Y:Lnt1;

    .line 21
    .line 22
    new-instance p1, Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lkt1;->Z:Ljava/util/ArrayList;

    .line 28
    .line 29
    new-instance p1, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object p1, p0, Lkt1;->a0:Ljava/util/ArrayList;

    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 5

    .line 1
    const-string v0, "Failed to close output stream"

    .line 2
    .line 3
    const/16 v1, 0x8

    .line 4
    .line 5
    :try_start_0
    new-array v2, v1, [B

    .line 6
    .line 7
    const/4 v3, 0x7

    .line 8
    :goto_0
    const/4 v4, 0x0

    .line 9
    if-ltz v3, :cond_0

    .line 10
    .line 11
    aput-byte v4, v2, v3

    .line 12
    .line 13
    add-int/lit8 v3, v3, -0x1

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    array-length v2, v2

    .line 17
    if-ne v2, v1, :cond_1

    .line 18
    .line 19
    const/4 v4, 0x1

    .line 20
    :cond_1
    invoke-static {v4}, Lpv3;->c(Z)V

    .line 21
    .line 22
    .line 23
    iget-object v1, p0, Lkt1;->Y:Lnt1;

    .line 24
    .line 25
    invoke-virtual {v1}, Lnt1;->b()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    goto :goto_1

    .line 30
    :catch_0
    move-exception v1

    .line 31
    new-instance v2, Lou1;

    .line 32
    .line 33
    const-string v3, "Failed to finish writing data"

    .line 34
    .line 35
    invoke-direct {v2, v3, v1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    move-object v1, v2

    .line 39
    :goto_1
    :try_start_1
    iget-object p0, p0, Lkt1;->W:Ljr0;

    .line 40
    .line 41
    invoke-virtual {p0}, Ljr0;->close()V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 42
    .line 43
    .line 44
    goto :goto_2

    .line 45
    :catch_1
    move-exception p0

    .line 46
    if-nez v1, :cond_2

    .line 47
    .line 48
    new-instance v1, Lou1;

    .line 49
    .line 50
    invoke-direct {v1, v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 51
    .line 52
    .line 53
    goto :goto_2

    .line 54
    :cond_2
    const-string v0, "Mp4Muxer"

    .line 55
    .line 56
    const-string v2, "Failed to close output stream"

    .line 57
    .line 58
    sget-object v3, Lvh3;->a:Ljava/lang/Object;

    .line 59
    .line 60
    monitor-enter v3

    .line 61
    :try_start_2
    invoke-static {v2, p0}, Lvh3;->a(Ljava/lang/String;Ljava/lang/Exception;)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-static {v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 66
    .line 67
    .line 68
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 69
    :goto_2
    if-nez v1, :cond_3

    .line 70
    .line 71
    return-void

    .line 72
    :cond_3
    throw v1

    .line 73
    :goto_3
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 74
    throw p0

    .line 75
    :catchall_0
    move-exception p0

    .line 76
    goto :goto_3
.end method

.method public final d(Lcs1;)V
    .locals 6

    .line 1
    instance-of v0, p1, Llt1;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-nez v0, :cond_2

    .line 5
    .line 6
    instance-of v0, p1, Ljt1;

    .line 7
    .line 8
    if-nez v0, :cond_2

    .line 9
    .line 10
    instance-of v0, p1, Lmt1;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    move-object v0, p1

    .line 15
    check-cast v0, Lmt1;

    .line 16
    .line 17
    iget-wide v2, v0, Lmt1;->a:J

    .line 18
    .line 19
    const-wide v4, 0xffffffffL

    .line 20
    .line 21
    .line 22
    .line 23
    .line 24
    cmp-long v2, v2, v4

    .line 25
    .line 26
    if-gtz v2, :cond_0

    .line 27
    .line 28
    iget-wide v2, v0, Lmt1;->b:J

    .line 29
    .line 30
    cmp-long v0, v2, v4

    .line 31
    .line 32
    if-lez v0, :cond_2

    .line 33
    .line 34
    :cond_0
    instance-of v0, p1, Lmp1;

    .line 35
    .line 36
    if-eqz v0, :cond_1

    .line 37
    .line 38
    move-object v0, p1

    .line 39
    check-cast v0, Lmp1;

    .line 40
    .line 41
    iget-byte v0, v0, Lmp1;->c:B

    .line 42
    .line 43
    if-eq v0, v1, :cond_2

    .line 44
    .line 45
    const/16 v2, 0x17

    .line 46
    .line 47
    if-eq v0, v2, :cond_2

    .line 48
    .line 49
    :cond_1
    const/4 v1, 0x0

    .line 50
    :cond_2
    const-string v0, "Unsupported metadata"

    .line 51
    .line 52
    invoke-static {v0, v1}, Lpv3;->b(Ljava/lang/String;Z)V

    .line 53
    .line 54
    .line 55
    iget-object p0, p0, Lkt1;->X:Lag3;

    .line 56
    .line 57
    invoke-virtual {p0, p1}, Lag3;->F(Lcs1;)V

    .line 58
    .line 59
    .line 60
    return-void
.end method

.method public final e(ILjava/nio/ByteBuffer;Lwk;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lkt1;->Z:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x0

    .line 8
    const/4 v3, 0x1

    .line 9
    if-ge p1, v1, :cond_0

    .line 10
    .line 11
    move v1, v3

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move v1, v2

    .line 14
    :goto_0
    const-string v4, "Track id is invalid"

    .line 15
    .line 16
    invoke-static {v4, v1}, Lpv3;->b(Ljava/lang/String;Z)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    iget v1, p3, Lwk;->b:I

    .line 23
    .line 24
    invoke-virtual {p2}, Ljava/nio/Buffer;->remaining()I

    .line 25
    .line 26
    .line 27
    move-result v4

    .line 28
    if-ne v4, v1, :cond_1

    .line 29
    .line 30
    move v2, v3

    .line 31
    :cond_1
    invoke-static {v2}, Lpv3;->c(Z)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    check-cast p1, Lqy2;

    .line 39
    .line 40
    :try_start_0
    iget-object v0, p0, Lkt1;->a0:Ljava/util/ArrayList;

    .line 41
    .line 42
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    if-nez v0, :cond_2

    .line 47
    .line 48
    iget-object p0, p0, Lkt1;->Y:Lnt1;

    .line 49
    .line 50
    invoke-virtual {p0, p1, p2, p3}, Lnt1;->h(Lqy2;Ljava/nio/ByteBuffer;Lwk;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_2
    const/4 p0, 0x0

    .line 55
    throw p0

    .line 56
    :catch_0
    move-exception p0

    .line 57
    new-instance p1, Lou1;

    .line 58
    .line 59
    iget-wide p2, p3, Lwk;->a:J

    .line 60
    .line 61
    new-instance v0, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    const-string v2, "Failed to write sample for presentationTimeUs="

    .line 64
    .line 65
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0, p2, p3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string p2, ", size="

    .line 72
    .line 73
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    invoke-direct {p1, p2, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 84
    .line 85
    .line 86
    throw p1
.end method
