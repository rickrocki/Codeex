.class public final Lwj0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luj0;


# instance fields
.field public W:Ljava/io/InputStream;

.field public final X:Ljava/util/zip/ZipEntry;

.field public final Y:Ljava/util/zip/ZipFile;

.field public final Z:J

.field public a0:Z

.field public b0:J


# direct methods
.method public constructor <init>(Ljava/util/zip/ZipFile;Ljava/util/zip/ZipEntry;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lwj0;->Y:Ljava/util/zip/ZipFile;

    .line 5
    .line 6
    iput-object p2, p0, Lwj0;->X:Ljava/util/zip/ZipEntry;

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    iput-boolean v0, p0, Lwj0;->a0:Z

    .line 10
    .line 11
    const-wide/16 v0, 0x0

    .line 12
    .line 13
    iput-wide v0, p0, Lwj0;->b0:J

    .line 14
    .line 15
    invoke-virtual {p2}, Ljava/util/zip/ZipEntry;->getSize()J

    .line 16
    .line 17
    .line 18
    move-result-wide v0

    .line 19
    iput-wide v0, p0, Lwj0;->Z:J

    .line 20
    .line 21
    invoke-virtual {p1, p2}, Ljava/util/zip/ZipFile;->getInputStream(Ljava/util/zip/ZipEntry;)Ljava/io/InputStream;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    iput-object p1, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 26
    .line 27
    if-eqz p1, :cond_0

    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    new-instance p0, Ljava/io/IOException;

    .line 31
    .line 32
    invoke-virtual {p2}, Ljava/util/zip/ZipEntry;->getName()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    new-instance p2, Ljava/lang/StringBuilder;

    .line 37
    .line 38
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    const-string p1, "\'s InputStream is null"

    .line 45
    .line 46
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    throw p0
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/io/InputStream;->close()V

    .line 6
    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-boolean v0, p0, Lwj0;->a0:Z

    .line 10
    .line 11
    :cond_0
    return-void
.end method

.method public final g(JLjava/nio/ByteBuffer;)I
    .locals 10

    .line 1
    iget-object v0, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_8

    .line 5
    .line 6
    invoke-virtual {p3}, Ljava/nio/Buffer;->remaining()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iget-wide v2, p0, Lwj0;->Z:J

    .line 11
    .line 12
    sub-long v4, v2, p1

    .line 13
    .line 14
    const-wide/16 v6, 0x0

    .line 15
    .line 16
    cmp-long v6, v4, v6

    .line 17
    .line 18
    if-gtz v6, :cond_0

    .line 19
    .line 20
    const/4 p0, -0x1

    .line 21
    return p0

    .line 22
    :cond_0
    long-to-int v4, v4

    .line 23
    if-le v0, v4, :cond_1

    .line 24
    .line 25
    move v0, v4

    .line 26
    :cond_1
    iget-object v4, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 27
    .line 28
    const-string v5, "\'s InputStream is null"

    .line 29
    .line 30
    iget-object v6, p0, Lwj0;->X:Ljava/util/zip/ZipEntry;

    .line 31
    .line 32
    if-eqz v4, :cond_7

    .line 33
    .line 34
    iget-wide v7, p0, Lwj0;->b0:J

    .line 35
    .line 36
    cmp-long v9, p1, v7

    .line 37
    .line 38
    if-eqz v9, :cond_4

    .line 39
    .line 40
    cmp-long v9, p1, v2

    .line 41
    .line 42
    if-lez v9, :cond_2

    .line 43
    .line 44
    move-wide p1, v2

    .line 45
    :cond_2
    cmp-long v2, p1, v7

    .line 46
    .line 47
    if-ltz v2, :cond_3

    .line 48
    .line 49
    sub-long v2, p1, v7

    .line 50
    .line 51
    invoke-virtual {v4, v2, v3}, Ljava/io/InputStream;->skip(J)J

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_3
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V

    .line 56
    .line 57
    .line 58
    iget-object v2, p0, Lwj0;->Y:Ljava/util/zip/ZipFile;

    .line 59
    .line 60
    invoke-virtual {v2, v6}, Ljava/util/zip/ZipFile;->getInputStream(Ljava/util/zip/ZipEntry;)Ljava/io/InputStream;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    iput-object v2, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 65
    .line 66
    if-eqz v2, :cond_6

    .line 67
    .line 68
    invoke-virtual {v2, p1, p2}, Ljava/io/InputStream;->skip(J)J

    .line 69
    .line 70
    .line 71
    :goto_0
    iput-wide p1, p0, Lwj0;->b0:J

    .line 72
    .line 73
    :cond_4
    invoke-virtual {p3}, Ljava/nio/ByteBuffer;->hasArray()Z

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    if-eqz p1, :cond_5

    .line 78
    .line 79
    iget-object p1, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 80
    .line 81
    invoke-virtual {p3}, Ljava/nio/ByteBuffer;->array()[B

    .line 82
    .line 83
    .line 84
    move-result-object p2

    .line 85
    invoke-virtual {p1, p2, v1, v0}, Ljava/io/InputStream;->read([BII)I

    .line 86
    .line 87
    .line 88
    invoke-virtual {p3}, Ljava/nio/Buffer;->position()I

    .line 89
    .line 90
    .line 91
    move-result p1

    .line 92
    add-int/2addr p1, v0

    .line 93
    invoke-virtual {p3, p1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 94
    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_5
    new-array p1, v0, [B

    .line 98
    .line 99
    iget-object p2, p0, Lwj0;->W:Ljava/io/InputStream;

    .line 100
    .line 101
    invoke-virtual {p2, p1, v1, v0}, Ljava/io/InputStream;->read([BII)I

    .line 102
    .line 103
    .line 104
    invoke-virtual {p3, p1, v1, v0}, Ljava/nio/ByteBuffer;->put([BII)Ljava/nio/ByteBuffer;

    .line 105
    .line 106
    .line 107
    :goto_1
    iget-wide p1, p0, Lwj0;->b0:J

    .line 108
    .line 109
    int-to-long v1, v0

    .line 110
    add-long/2addr p1, v1

    .line 111
    iput-wide p1, p0, Lwj0;->b0:J

    .line 112
    .line 113
    return v0

    .line 114
    :cond_6
    new-instance p0, Ljava/io/IOException;

    .line 115
    .line 116
    invoke-virtual {v6}, Ljava/util/zip/ZipEntry;->getName()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    new-instance p2, Ljava/lang/StringBuilder;

    .line 121
    .line 122
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 123
    .line 124
    .line 125
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {p2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    throw p0

    .line 139
    :cond_7
    new-instance p0, Ljava/io/IOException;

    .line 140
    .line 141
    invoke-virtual {v6}, Ljava/util/zip/ZipEntry;->getName()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    new-instance p2, Ljava/lang/StringBuilder;

    .line 146
    .line 147
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 148
    .line 149
    .line 150
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {p2, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object p1

    .line 160
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    throw p0

    .line 164
    :cond_8
    const-string p0, "InputStream is null"

    .line 165
    .line 166
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    return v1
.end method

.method public final isOpen()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lwj0;->a0:Z

    .line 2
    .line 3
    return p0
.end method

.method public final read(Ljava/nio/ByteBuffer;)I
    .locals 2

    .line 1
    iget-wide v0, p0, Lwj0;->b0:J

    .line 2
    .line 3
    invoke-virtual {p0, v0, v1, p1}, Lwj0;->g(JLjava/nio/ByteBuffer;)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final write(Ljava/nio/ByteBuffer;)I
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "ElfZipFileChannel doesn\'t support write"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method
