.class public final Lod0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcn2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Luk;Ljava/util/zip/Deflater;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lod0;->W:B

    .line 25
    new-instance v0, Leb2;

    invoke-direct {v0, p1}, Leb2;-><init>(Lcn2;)V

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 27
    iput-object v0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 28
    iput-object p2, p0, Lod0;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lz31;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lod0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lod0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    new-instance v0, Lvv0;

    .line 10
    .line 11
    iget-object p1, p1, Lz31;->g:Leb2;

    .line 12
    .line 13
    iget-object p1, p1, Leb2;->W:Lcn2;

    .line 14
    .line 15
    invoke-interface {p1}, Lcn2;->timeout()Llx2;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-direct {v0, p1}, Lvv0;-><init>(Llx2;)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 4

    .line 1
    iget-byte v0, p0, Lod0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lod0;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    iget-object v3, p0, Lod0;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast v3, Lz31;

    .line 12
    .line 13
    iget-boolean v0, p0, Lod0;->X:Z

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    iput-boolean v2, p0, Lod0;->X:Z

    .line 18
    .line 19
    check-cast v1, Lvv0;

    .line 20
    .line 21
    iget-object p0, v1, Lvv0;->e:Llx2;

    .line 22
    .line 23
    sget-object v0, Llx2;->d:Lkx2;

    .line 24
    .line 25
    iput-object v0, v1, Lvv0;->e:Llx2;

    .line 26
    .line 27
    invoke-virtual {p0}, Llx2;->a()Llx2;

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Llx2;->b()Llx2;

    .line 31
    .line 32
    .line 33
    const/4 p0, 0x3

    .line 34
    iput-byte p0, v3, Lz31;->a:B

    .line 35
    .line 36
    :cond_0
    return-void

    .line 37
    :pswitch_0
    check-cast v3, Ljava/util/zip/Deflater;

    .line 38
    .line 39
    iget-boolean v0, p0, Lod0;->X:Z

    .line 40
    .line 41
    if-nez v0, :cond_3

    .line 42
    .line 43
    :try_start_0
    invoke-virtual {v3}, Ljava/util/zip/Deflater;->finish()V

    .line 44
    .line 45
    .line 46
    const/4 v0, 0x0

    .line 47
    invoke-virtual {p0, v0}, Lod0;->d(Z)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    .line 49
    .line 50
    const/4 v0, 0x0

    .line 51
    goto :goto_0

    .line 52
    :catchall_0
    move-exception v0

    .line 53
    :goto_0
    :try_start_1
    invoke-virtual {v3}, Ljava/util/zip/Deflater;->end()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 54
    .line 55
    .line 56
    goto :goto_1

    .line 57
    :catchall_1
    move-exception v3

    .line 58
    if-nez v0, :cond_1

    .line 59
    .line 60
    move-object v0, v3

    .line 61
    :cond_1
    :goto_1
    :try_start_2
    check-cast v1, Leb2;

    .line 62
    .line 63
    invoke-virtual {v1}, Leb2;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 64
    .line 65
    .line 66
    goto :goto_2

    .line 67
    :catchall_2
    move-exception v1

    .line 68
    if-nez v0, :cond_2

    .line 69
    .line 70
    move-object v0, v1

    .line 71
    :cond_2
    :goto_2
    iput-boolean v2, p0, Lod0;->X:Z

    .line 72
    .line 73
    if-nez v0, :cond_4

    .line 74
    .line 75
    :cond_3
    return-void

    .line 76
    :cond_4
    throw v0

    .line 77
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final d(Z)V
    .locals 7

    .line 1
    iget-object v0, p0, Lod0;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/zip/Deflater;

    .line 4
    .line 5
    iget-object p0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Leb2;

    .line 8
    .line 9
    iget-object v1, p0, Leb2;->X:Luk;

    .line 10
    .line 11
    :cond_0
    :goto_0
    const/4 v2, 0x1

    .line 12
    invoke-virtual {v1, v2}, Luk;->R(I)Lej2;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    iget-object v3, v2, Lej2;->a:[B

    .line 17
    .line 18
    :try_start_0
    iget v4, v2, Lej2;->c:I

    .line 19
    .line 20
    rsub-int v5, v4, 0x2000

    .line 21
    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    const/4 v6, 0x2

    .line 25
    invoke-virtual {v0, v3, v4, v5, v6}, Ljava/util/zip/Deflater;->deflate([BIII)I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    goto :goto_1

    .line 30
    :cond_1
    invoke-virtual {v0, v3, v4, v5}, Ljava/util/zip/Deflater;->deflate([BII)I

    .line 31
    .line 32
    .line 33
    move-result v3
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 34
    :goto_1
    if-lez v3, :cond_2

    .line 35
    .line 36
    iget v4, v2, Lej2;->c:I

    .line 37
    .line 38
    add-int/2addr v4, v3

    .line 39
    iput v4, v2, Lej2;->c:I

    .line 40
    .line 41
    iget-wide v4, v1, Luk;->X:J

    .line 42
    .line 43
    int-to-long v2, v3

    .line 44
    add-long/2addr v4, v2

    .line 45
    iput-wide v4, v1, Luk;->X:J

    .line 46
    .line 47
    invoke-virtual {p0}, Leb2;->d()Lsl;

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_2
    invoke-virtual {v0}, Ljava/util/zip/Deflater;->needsInput()Z

    .line 52
    .line 53
    .line 54
    move-result v3

    .line 55
    if-eqz v3, :cond_0

    .line 56
    .line 57
    iget p0, v2, Lej2;->b:I

    .line 58
    .line 59
    iget p1, v2, Lej2;->c:I

    .line 60
    .line 61
    if-ne p0, p1, :cond_3

    .line 62
    .line 63
    invoke-virtual {v2}, Lej2;->a()Lej2;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    iput-object p0, v1, Luk;->W:Lej2;

    .line 68
    .line 69
    invoke-static {v2}, Lgj2;->a(Lej2;)V

    .line 70
    .line 71
    .line 72
    :cond_3
    return-void

    .line 73
    :catch_0
    move-exception p0

    .line 74
    new-instance p1, Ljava/io/IOException;

    .line 75
    .line 76
    const-string v0, "Deflater already closed"

    .line 77
    .line 78
    invoke-direct {p1, v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 79
    .line 80
    .line 81
    throw p1
.end method

.method public final flush()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lod0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-boolean v0, p0, Lod0;->X:Z

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    iget-object p0, p0, Lod0;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lz31;

    .line 13
    .line 14
    iget-object p0, p0, Lz31;->g:Leb2;

    .line 15
    .line 16
    invoke-virtual {p0}, Leb2;->flush()V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void

    .line 20
    :pswitch_0
    const/4 v0, 0x1

    .line 21
    invoke-virtual {p0, v0}, Lod0;->d(Z)V

    .line 22
    .line 23
    .line 24
    iget-object p0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Leb2;

    .line 27
    .line 28
    invoke-virtual {p0}, Leb2;->flush()V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final timeout()Llx2;
    .locals 1

    .line 1
    iget-byte v0, p0, Lod0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lvv0;

    .line 9
    .line 10
    return-object p0

    .line 11
    :pswitch_0
    check-cast p0, Leb2;

    .line 12
    .line 13
    iget-object p0, p0, Leb2;->W:Lcn2;

    .line 14
    .line 15
    invoke-interface {p0}, Lcn2;->timeout()Llx2;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Lod0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v1, "DeflaterSink("

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lod0;->Y:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Leb2;

    .line 21
    .line 22
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const/16 p0, 0x29

    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final write(Luk;J)V
    .locals 10

    .line 1
    iget-byte v0, p0, Lod0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lod0;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    const-wide/16 v2, 0x0

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    packed-switch v0, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    iget-boolean p0, p0, Lod0;->X:Z

    .line 14
    .line 15
    if-nez p0, :cond_1

    .line 16
    .line 17
    iget-wide v4, p1, Luk;->X:J

    .line 18
    .line 19
    sget-object p0, Lh43;->a:[B

    .line 20
    .line 21
    cmp-long p0, p2, v2

    .line 22
    .line 23
    if-ltz p0, :cond_0

    .line 24
    .line 25
    cmp-long p0, v2, v4

    .line 26
    .line 27
    if-gtz p0, :cond_0

    .line 28
    .line 29
    cmp-long p0, v4, p2

    .line 30
    .line 31
    if-ltz p0, :cond_0

    .line 32
    .line 33
    check-cast v1, Lz31;

    .line 34
    .line 35
    iget-object p0, v1, Lz31;->g:Leb2;

    .line 36
    .line 37
    invoke-virtual {p0, p1, p2, p3}, Leb2;->write(Luk;J)V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 42
    .line 43
    invoke-direct {p0}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>()V

    .line 44
    .line 45
    .line 46
    throw p0

    .line 47
    :cond_1
    const-string p0, "closed"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    :goto_0
    return-void

    .line 53
    :pswitch_0
    iget-wide v4, p1, Luk;->X:J

    .line 54
    .line 55
    const-wide/16 v6, 0x0

    .line 56
    .line 57
    move-wide v8, p2

    .line 58
    invoke-static/range {v4 .. v9}, Lzj;->a(JJJ)V

    .line 59
    .line 60
    .line 61
    :goto_1
    cmp-long v0, p2, v2

    .line 62
    .line 63
    if-lez v0, :cond_3

    .line 64
    .line 65
    iget-object v0, p1, Luk;->W:Lej2;

    .line 66
    .line 67
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    iget v4, v0, Lej2;->c:I

    .line 71
    .line 72
    iget v5, v0, Lej2;->b:I

    .line 73
    .line 74
    sub-int/2addr v4, v5

    .line 75
    int-to-long v4, v4

    .line 76
    invoke-static {p2, p3, v4, v5}, Ljava/lang/Math;->min(JJ)J

    .line 77
    .line 78
    .line 79
    move-result-wide v4

    .line 80
    long-to-int v4, v4

    .line 81
    move-object v5, v1

    .line 82
    check-cast v5, Ljava/util/zip/Deflater;

    .line 83
    .line 84
    iget-object v6, v0, Lej2;->a:[B

    .line 85
    .line 86
    iget v7, v0, Lej2;->b:I

    .line 87
    .line 88
    invoke-virtual {v5, v6, v7, v4}, Ljava/util/zip/Deflater;->setInput([BII)V

    .line 89
    .line 90
    .line 91
    const/4 v5, 0x0

    .line 92
    invoke-virtual {p0, v5}, Lod0;->d(Z)V

    .line 93
    .line 94
    .line 95
    iget-wide v5, p1, Luk;->X:J

    .line 96
    .line 97
    int-to-long v7, v4

    .line 98
    sub-long/2addr v5, v7

    .line 99
    iput-wide v5, p1, Luk;->X:J

    .line 100
    .line 101
    iget v5, v0, Lej2;->b:I

    .line 102
    .line 103
    add-int/2addr v5, v4

    .line 104
    iput v5, v0, Lej2;->b:I

    .line 105
    .line 106
    iget v4, v0, Lej2;->c:I

    .line 107
    .line 108
    if-ne v5, v4, :cond_2

    .line 109
    .line 110
    invoke-virtual {v0}, Lej2;->a()Lej2;

    .line 111
    .line 112
    .line 113
    move-result-object v4

    .line 114
    iput-object v4, p1, Luk;->W:Lej2;

    .line 115
    .line 116
    invoke-static {v0}, Lgj2;->a(Lej2;)V

    .line 117
    .line 118
    .line 119
    :cond_2
    sub-long/2addr p2, v7

    .line 120
    goto :goto_1

    .line 121
    :cond_3
    return-void

    .line 122
    nop

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
