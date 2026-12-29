.class public final Ltb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ld93;


# static fields
.field public static final w:Ljava/util/List;


# instance fields
.field public final a:Ljava/lang/String;

.field public b:Ljb2;

.field public c:Lsb2;

.field public d:Lg93;

.field public e:Lh93;

.field public final f:Lbw2;

.field public g:Ljava/lang/String;

.field public h:Lmb2;

.field public final i:Ljava/util/ArrayDeque;

.field public final j:Ljava/util/ArrayDeque;

.field public k:J

.field public l:Z

.field public m:I

.field public n:Ljava/lang/String;

.field public o:Z

.field public p:I

.field public q:Z

.field public final r:Lf93;

.field public final s:Ljava/util/Random;

.field public final t:J

.field public u:Le93;

.field public final v:S


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lc72;->Y:Lc72;

    .line 2
    .line 3
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sput-object v0, Ltb2;->w:Ljava/util/List;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcw2;Lgd2;Lf93;Ljava/util/Random;JJ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p3, p0, Ltb2;->r:Lf93;

    .line 8
    .line 9
    iput-object p4, p0, Ltb2;->s:Ljava/util/Random;

    .line 10
    .line 11
    iput-wide p5, p0, Ltb2;->t:J

    .line 12
    .line 13
    const/4 p3, 0x0

    .line 14
    iput-object p3, p0, Ltb2;->u:Le93;

    .line 15
    .line 16
    long-to-int p5, p7

    .line 17
    iput-short p5, p0, Ltb2;->v:S

    .line 18
    .line 19
    invoke-virtual {p1}, Lcw2;->d()Lbw2;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    iput-object p1, p0, Ltb2;->f:Lbw2;

    .line 24
    .line 25
    new-instance p1, Ljava/util/ArrayDeque;

    .line 26
    .line 27
    invoke-direct {p1}, Ljava/util/ArrayDeque;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Ltb2;->i:Ljava/util/ArrayDeque;

    .line 31
    .line 32
    new-instance p1, Ljava/util/ArrayDeque;

    .line 33
    .line 34
    invoke-direct {p1}, Ljava/util/ArrayDeque;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 38
    .line 39
    const/4 p1, -0x1

    .line 40
    iput p1, p0, Ltb2;->m:I

    .line 41
    .line 42
    iget-object p1, p2, Lgd2;->c:Ljava/lang/String;

    .line 43
    .line 44
    const-string p2, "GET"

    .line 45
    .line 46
    invoke-virtual {p2, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p2

    .line 50
    if-eqz p2, :cond_0

    .line 51
    .line 52
    sget-object p1, Lfm;->Z:Lfm;

    .line 53
    .line 54
    const/16 p1, 0x10

    .line 55
    .line 56
    new-array p1, p1, [B

    .line 57
    .line 58
    invoke-virtual {p4, p1}, Ljava/util/Random;->nextBytes([B)V

    .line 59
    .line 60
    .line 61
    invoke-static {p1}, Lfw1;->m([B)Lfm;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    invoke-virtual {p1}, Lfm;->a()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    iput-object p1, p0, Ltb2;->a:Ljava/lang/String;

    .line 70
    .line 71
    return-void

    .line 72
    :cond_0
    const-string p0, "Request must be GET: "

    .line 73
    .line 74
    invoke-static {p0, p1}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    throw p3
.end method


# virtual methods
.method public final a(Lqe2;Lp4;)V
    .locals 5

    .line 1
    iget-object v0, p1, Lqe2;->c0:Lh31;

    .line 2
    .line 3
    iget v1, p1, Lqe2;->a0:I

    .line 4
    .line 5
    const/16 v2, 0x65

    .line 6
    .line 7
    const/16 v3, 0x27

    .line 8
    .line 9
    if-ne v1, v2, :cond_7

    .line 10
    .line 11
    const-string p1, "Connection"

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    const/4 v1, 0x0

    .line 18
    if-nez p1, :cond_0

    .line 19
    .line 20
    move-object p1, v1

    .line 21
    :cond_0
    const-string v2, "Upgrade"

    .line 22
    .line 23
    invoke-virtual {v2, p1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    if-eqz v4, :cond_6

    .line 28
    .line 29
    invoke-virtual {v0, v2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    if-nez p1, :cond_1

    .line 34
    .line 35
    move-object p1, v1

    .line 36
    :cond_1
    const-string v2, "websocket"

    .line 37
    .line 38
    invoke-virtual {v2, p1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    if-eqz v2, :cond_5

    .line 43
    .line 44
    const-string p1, "Sec-WebSocket-Accept"

    .line 45
    .line 46
    invoke-virtual {v0, p1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    if-eqz p1, :cond_2

    .line 51
    .line 52
    move-object v1, p1

    .line 53
    :cond_2
    sget-object p1, Lfm;->Z:Lfm;

    .line 54
    .line 55
    new-instance p1, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 58
    .line 59
    .line 60
    iget-object p0, p0, Ltb2;->a:Ljava/lang/String;

    .line 61
    .line 62
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string p0, "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

    .line 66
    .line 67
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    invoke-static {p0}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    const-string p1, "SHA-1"

    .line 79
    .line 80
    invoke-virtual {p0, p1}, Lfm;->b(Ljava/lang/String;)Lfm;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    invoke-virtual {p0}, Lfm;->a()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-static {p0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result p1

    .line 92
    if-eqz p1, :cond_4

    .line 93
    .line 94
    if-eqz p2, :cond_3

    .line 95
    .line 96
    return-void

    .line 97
    :cond_3
    new-instance p0, Ljava/net/ProtocolException;

    .line 98
    .line 99
    const-string p1, "Web Socket exchange missing: bad interceptor?"

    .line 100
    .line 101
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    throw p0

    .line 105
    :cond_4
    new-instance p1, Ljava/net/ProtocolException;

    .line 106
    .line 107
    new-instance p2, Ljava/lang/StringBuilder;

    .line 108
    .line 109
    const-string v0, "Expected \'Sec-WebSocket-Accept\' header value \'"

    .line 110
    .line 111
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    const-string p0, "\' but was \'"

    .line 118
    .line 119
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    invoke-virtual {p2, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-direct {p1, p0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    throw p1

    .line 136
    :cond_5
    new-instance p0, Ljava/net/ProtocolException;

    .line 137
    .line 138
    const-string p2, "Expected \'Upgrade\' header value \'websocket\' but was \'"

    .line 139
    .line 140
    invoke-static {v3, p2, p1}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object p1

    .line 144
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    throw p0

    .line 148
    :cond_6
    new-instance p0, Ljava/net/ProtocolException;

    .line 149
    .line 150
    const-string p2, "Expected \'Connection\' header value \'Upgrade\' but was \'"

    .line 151
    .line 152
    invoke-static {v3, p2, p1}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p1

    .line 156
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    throw p0

    .line 160
    :cond_7
    new-instance p0, Ljava/net/ProtocolException;

    .line 161
    .line 162
    new-instance p2, Ljava/lang/StringBuilder;

    .line 163
    .line 164
    const-string v0, "Expected HTTP 101 response but was \'"

    .line 165
    .line 166
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 170
    .line 171
    .line 172
    const/16 v0, 0x20

    .line 173
    .line 174
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    iget-object p1, p1, Lqe2;->Z:Ljava/lang/String;

    .line 178
    .line 179
    invoke-static {p2, p1, v3}, Lo50;->q(Ljava/lang/StringBuilder;Ljava/lang/String;C)Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object p1

    .line 183
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    throw p0
.end method

.method public final b(ILjava/lang/String;)Z
    .locals 7

    .line 1
    const-string v0, "reason.size() > 123: "

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    const/16 v1, 0x3e8

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    if-lt p1, v1, :cond_3

    .line 8
    .line 9
    const/16 v1, 0x1388

    .line 10
    .line 11
    if-ge p1, v1, :cond_3

    .line 12
    .line 13
    const/16 v1, 0x3ec

    .line 14
    .line 15
    if-gt v1, p1, :cond_0

    .line 16
    .line 17
    const/16 v1, 0x3ee

    .line 18
    .line 19
    if-ge v1, p1, :cond_1

    .line 20
    .line 21
    :cond_0
    const/16 v1, 0x3f7

    .line 22
    .line 23
    if-gt v1, p1, :cond_2

    .line 24
    .line 25
    const/16 v1, 0xbb7

    .line 26
    .line 27
    if-lt v1, p1, :cond_2

    .line 28
    .line 29
    :cond_1
    :try_start_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string v3, "Code "

    .line 32
    .line 33
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v3, " is reserved and may not be used."

    .line 40
    .line 41
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    goto :goto_0

    .line 49
    :cond_2
    move-object v1, v2

    .line 50
    goto :goto_0

    .line 51
    :cond_3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 52
    .line 53
    const-string v3, "Code must be in range [1000,5000): "

    .line 54
    .line 55
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    :goto_0
    if-nez v1, :cond_6

    .line 66
    .line 67
    if-eqz p2, :cond_4

    .line 68
    .line 69
    sget-object v1, Lfm;->Z:Lfm;

    .line 70
    .line 71
    invoke-static {p2}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    iget-object v1, v2, Lfm;->W:[B

    .line 76
    .line 77
    array-length v1, v1

    .line 78
    int-to-long v3, v1

    .line 79
    const-wide/16 v5, 0x7b

    .line 80
    .line 81
    cmp-long v1, v3, v5

    .line 82
    .line 83
    if-lez v1, :cond_4

    .line 84
    .line 85
    invoke-virtual {v0, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    new-instance p2, Ljava/lang/IllegalArgumentException;

    .line 90
    .line 91
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object p1

    .line 95
    invoke-direct {p2, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    throw p2

    .line 99
    :cond_4
    iget-boolean p2, p0, Ltb2;->o:Z

    .line 100
    .line 101
    if-nez p2, :cond_5

    .line 102
    .line 103
    iget-boolean p2, p0, Ltb2;->l:Z

    .line 104
    .line 105
    if-nez p2, :cond_5

    .line 106
    .line 107
    const/4 p2, 0x1

    .line 108
    iput-boolean p2, p0, Ltb2;->l:Z

    .line 109
    .line 110
    iget-object v0, p0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 111
    .line 112
    new-instance v1, Lqb2;

    .line 113
    .line 114
    invoke-direct {v1, v2, p1}, Lqb2;-><init>(Lfm;I)V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v0, v1}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    invoke-virtual {p0}, Ltb2;->f()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 121
    .line 122
    .line 123
    monitor-exit p0

    .line 124
    return p2

    .line 125
    :cond_5
    monitor-exit p0

    .line 126
    const/4 p0, 0x0

    .line 127
    return p0

    .line 128
    :cond_6
    :try_start_1
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 129
    .line 130
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p2

    .line 134
    invoke-direct {p1, p2}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    throw p1

    .line 138
    :goto_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 139
    throw p1

    .line 140
    :catchall_0
    move-exception p1

    .line 141
    goto :goto_1
.end method

.method public final c(Ljava/lang/Exception;Lqe2;)V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Ltb2;->o:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v0, 0x1

    .line 9
    :try_start_1
    iput-boolean v0, p0, Ltb2;->o:Z

    .line 10
    .line 11
    iget-object v0, p0, Ltb2;->h:Lmb2;

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    iput-object v1, p0, Ltb2;->h:Lmb2;

    .line 15
    .line 16
    iget-object v2, p0, Ltb2;->d:Lg93;

    .line 17
    .line 18
    iput-object v1, p0, Ltb2;->d:Lg93;

    .line 19
    .line 20
    iget-object v3, p0, Ltb2;->e:Lh93;

    .line 21
    .line 22
    iput-object v1, p0, Ltb2;->e:Lh93;

    .line 23
    .line 24
    iget-object v1, p0, Ltb2;->f:Lbw2;

    .line 25
    .line 26
    invoke-virtual {v1}, Lbw2;->f()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 27
    .line 28
    .line 29
    monitor-exit p0

    .line 30
    :try_start_2
    iget-object v1, p0, Ltb2;->r:Lf93;

    .line 31
    .line 32
    invoke-virtual {v1, p0, p1, p2}, Lf93;->onFailure(Ld93;Ljava/lang/Throwable;Lqe2;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 33
    .line 34
    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    invoke-static {v0}, Lh43;->c(Ljava/io/Closeable;)V

    .line 38
    .line 39
    .line 40
    :cond_1
    if-eqz v2, :cond_2

    .line 41
    .line 42
    invoke-static {v2}, Lh43;->c(Ljava/io/Closeable;)V

    .line 43
    .line 44
    .line 45
    :cond_2
    if-eqz v3, :cond_3

    .line 46
    .line 47
    invoke-static {v3}, Lh43;->c(Ljava/io/Closeable;)V

    .line 48
    .line 49
    .line 50
    :cond_3
    return-void

    .line 51
    :catchall_0
    move-exception p0

    .line 52
    if-eqz v0, :cond_4

    .line 53
    .line 54
    invoke-static {v0}, Lh43;->c(Ljava/io/Closeable;)V

    .line 55
    .line 56
    .line 57
    :cond_4
    if-eqz v2, :cond_5

    .line 58
    .line 59
    invoke-static {v2}, Lh43;->c(Ljava/io/Closeable;)V

    .line 60
    .line 61
    .line 62
    :cond_5
    if-eqz v3, :cond_6

    .line 63
    .line 64
    invoke-static {v3}, Lh43;->c(Ljava/io/Closeable;)V

    .line 65
    .line 66
    .line 67
    :cond_6
    throw p0

    .line 68
    :catchall_1
    move-exception p1

    .line 69
    monitor-exit p0

    .line 70
    throw p1
.end method

.method public final d(Ljava/lang/String;Lmb2;)V
    .locals 9

    .line 1
    const-string v0, " ping"

    .line 2
    .line 3
    iget-object v1, p0, Ltb2;->u:Le93;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    monitor-enter p0

    .line 9
    :try_start_0
    iput-object p1, p0, Ltb2;->g:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p2, p0, Ltb2;->h:Lmb2;

    .line 12
    .line 13
    new-instance v2, Lh93;

    .line 14
    .line 15
    iget-object v3, p2, Lmb2;->X:Leb2;

    .line 16
    .line 17
    iget-object v4, p0, Ltb2;->s:Ljava/util/Random;

    .line 18
    .line 19
    iget-boolean v5, v1, Le93;->a:Z

    .line 20
    .line 21
    iget-boolean v6, v1, Le93;->c:Z

    .line 22
    .line 23
    iget-short v7, p0, Ltb2;->v:S

    .line 24
    .line 25
    int-to-long v7, v7

    .line 26
    invoke-direct/range {v2 .. v8}, Lh93;-><init>(Leb2;Ljava/util/Random;ZZJ)V

    .line 27
    .line 28
    .line 29
    iput-object v2, p0, Ltb2;->e:Lh93;

    .line 30
    .line 31
    new-instance v2, Lsb2;

    .line 32
    .line 33
    invoke-direct {v2, p0}, Lsb2;-><init>(Ltb2;)V

    .line 34
    .line 35
    .line 36
    iput-object v2, p0, Ltb2;->c:Lsb2;

    .line 37
    .line 38
    iget-wide v2, p0, Ltb2;->t:J

    .line 39
    .line 40
    const-wide/16 v4, 0x0

    .line 41
    .line 42
    cmp-long v4, v2, v4

    .line 43
    .line 44
    if-eqz v4, :cond_0

    .line 45
    .line 46
    sget-object v4, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 47
    .line 48
    invoke-virtual {v4, v2, v3}, Ljava/util/concurrent/TimeUnit;->toNanos(J)J

    .line 49
    .line 50
    .line 51
    move-result-wide v2

    .line 52
    iget-object v4, p0, Ltb2;->f:Lbw2;

    .line 53
    .line 54
    invoke-virtual {p1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    new-instance v0, Lb41;

    .line 59
    .line 60
    invoke-direct {v0, p1, v2, v3, p0}, Lb41;-><init>(Ljava/lang/String;JLtb2;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v4, v0, v2, v3}, Lbw2;->c(Llv2;J)V

    .line 64
    .line 65
    .line 66
    :cond_0
    iget-object p1, p0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 67
    .line 68
    invoke-virtual {p1}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    if-nez p1, :cond_1

    .line 73
    .line 74
    invoke-virtual {p0}, Ltb2;->f()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 75
    .line 76
    .line 77
    :cond_1
    monitor-exit p0

    .line 78
    new-instance p1, Lg93;

    .line 79
    .line 80
    iget-object p2, p2, Lmb2;->W:Lfb2;

    .line 81
    .line 82
    iget-boolean v0, v1, Le93;->a:Z

    .line 83
    .line 84
    iget-boolean v1, v1, Le93;->e:Z

    .line 85
    .line 86
    invoke-direct {p1, p2, p0, v0, v1}, Lg93;-><init>(Lfb2;Ltb2;ZZ)V

    .line 87
    .line 88
    .line 89
    iput-object p1, p0, Ltb2;->d:Lg93;

    .line 90
    .line 91
    return-void

    .line 92
    :catchall_0
    move-exception v0

    .line 93
    move-object p1, v0

    .line 94
    monitor-exit p0

    .line 95
    throw p1
.end method

.method public final e()V
    .locals 11

    .line 1
    :goto_0
    iget v0, p0, Ltb2;->m:I

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    if-ne v0, v1, :cond_c

    .line 5
    .line 6
    iget-object v0, p0, Ltb2;->d:Lg93;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Lg93;->e()V

    .line 12
    .line 13
    .line 14
    iget-boolean v1, v0, Lg93;->a0:Z

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Lg93;->d()V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    iget-object v1, v0, Lg93;->d0:Luk;

    .line 23
    .line 24
    iget v2, v0, Lg93;->X:I

    .line 25
    .line 26
    const/4 v3, 0x1

    .line 27
    if-eq v2, v3, :cond_1

    .line 28
    .line 29
    const/4 v4, 0x2

    .line 30
    if-eq v2, v4, :cond_1

    .line 31
    .line 32
    new-instance p0, Ljava/net/ProtocolException;

    .line 33
    .line 34
    sget-object v0, Lh43;->a:[B

    .line 35
    .line 36
    invoke-static {v2}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    const-string v1, "Unknown opcode: "

    .line 44
    .line 45
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-direct {p0, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    throw p0

    .line 53
    :cond_1
    iget-boolean v4, v0, Lg93;->W:Z

    .line 54
    .line 55
    if-nez v4, :cond_b

    .line 56
    .line 57
    iget-wide v4, v0, Lg93;->Y:J

    .line 58
    .line 59
    const-wide/16 v6, 0x0

    .line 60
    .line 61
    cmp-long v8, v4, v6

    .line 62
    .line 63
    if-lez v8, :cond_2

    .line 64
    .line 65
    iget-object v8, v0, Lg93;->g0:Lfb2;

    .line 66
    .line 67
    invoke-virtual {v8, v1, v4, v5}, Lfb2;->o(Luk;J)V

    .line 68
    .line 69
    .line 70
    :cond_2
    iget-boolean v4, v0, Lg93;->Z:Z

    .line 71
    .line 72
    if-eqz v4, :cond_9

    .line 73
    .line 74
    iget-boolean v4, v0, Lg93;->b0:Z

    .line 75
    .line 76
    if-eqz v4, :cond_7

    .line 77
    .line 78
    iget-object v4, v0, Lg93;->e0:Lwr1;

    .line 79
    .line 80
    if-nez v4, :cond_3

    .line 81
    .line 82
    new-instance v4, Lwr1;

    .line 83
    .line 84
    iget-boolean v5, v0, Lg93;->j0:Z

    .line 85
    .line 86
    invoke-direct {v4, v3, v5}, Lwr1;-><init>(BZ)V

    .line 87
    .line 88
    .line 89
    iput-object v4, v0, Lg93;->e0:Lwr1;

    .line 90
    .line 91
    :cond_3
    iget-object v5, v4, Lwr1;->Z:Ljava/lang/Object;

    .line 92
    .line 93
    check-cast v5, Ljava/util/zip/Inflater;

    .line 94
    .line 95
    iget-object v8, v4, Lwr1;->X:Luk;

    .line 96
    .line 97
    iget-wide v9, v8, Luk;->X:J

    .line 98
    .line 99
    cmp-long v6, v9, v6

    .line 100
    .line 101
    if-nez v6, :cond_6

    .line 102
    .line 103
    iget-boolean v6, v4, Lwr1;->Y:Z

    .line 104
    .line 105
    if-eqz v6, :cond_4

    .line 106
    .line 107
    invoke-virtual {v5}, Ljava/util/zip/Inflater;->reset()V

    .line 108
    .line 109
    .line 110
    :cond_4
    invoke-virtual {v8, v1}, Luk;->r(Lsn2;)J

    .line 111
    .line 112
    .line 113
    const v6, 0xffff

    .line 114
    .line 115
    .line 116
    invoke-virtual {v8, v6}, Luk;->k0(I)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v5}, Ljava/util/zip/Inflater;->getBytesRead()J

    .line 120
    .line 121
    .line 122
    move-result-wide v6

    .line 123
    iget-wide v8, v8, Luk;->X:J

    .line 124
    .line 125
    add-long/2addr v6, v8

    .line 126
    :cond_5
    iget-object v8, v4, Lwr1;->a0:Ljava/io/Closeable;

    .line 127
    .line 128
    check-cast v8, Lqe1;

    .line 129
    .line 130
    const-wide v9, 0x7fffffffffffffffL

    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    invoke-virtual {v8, v1, v9, v10}, Lqe1;->d(Luk;J)J

    .line 136
    .line 137
    .line 138
    invoke-virtual {v5}, Ljava/util/zip/Inflater;->getBytesRead()J

    .line 139
    .line 140
    .line 141
    move-result-wide v8

    .line 142
    cmp-long v8, v8, v6

    .line 143
    .line 144
    if-ltz v8, :cond_5

    .line 145
    .line 146
    goto :goto_1

    .line 147
    :cond_6
    const-string p0, "Failed requirement."

    .line 148
    .line 149
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-void

    .line 153
    :cond_7
    :goto_1
    iget-object v0, v0, Lg93;->h0:Ltb2;

    .line 154
    .line 155
    if-ne v2, v3, :cond_8

    .line 156
    .line 157
    invoke-virtual {v1}, Luk;->b0()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v1

    .line 161
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 162
    .line 163
    .line 164
    iget-object v2, v0, Ltb2;->r:Lf93;

    .line 165
    .line 166
    invoke-virtual {v2, v0, v1}, Lf93;->onMessage(Ld93;Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    goto/16 :goto_0

    .line 170
    .line 171
    :cond_8
    iget-wide v2, v1, Luk;->X:J

    .line 172
    .line 173
    invoke-virtual {v1, v2, v3}, Luk;->x(J)Lfm;

    .line 174
    .line 175
    .line 176
    move-result-object v1

    .line 177
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 178
    .line 179
    .line 180
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 181
    .line 182
    .line 183
    iget-object v2, v0, Ltb2;->r:Lf93;

    .line 184
    .line 185
    invoke-virtual {v2, v0, v1}, Lf93;->onMessage(Ld93;Lfm;)V

    .line 186
    .line 187
    .line 188
    goto/16 :goto_0

    .line 189
    .line 190
    :cond_9
    :goto_2
    iget-boolean v4, v0, Lg93;->W:Z

    .line 191
    .line 192
    if-nez v4, :cond_a

    .line 193
    .line 194
    invoke-virtual {v0}, Lg93;->e()V

    .line 195
    .line 196
    .line 197
    iget-boolean v4, v0, Lg93;->a0:Z

    .line 198
    .line 199
    if-eqz v4, :cond_a

    .line 200
    .line 201
    invoke-virtual {v0}, Lg93;->d()V

    .line 202
    .line 203
    .line 204
    goto :goto_2

    .line 205
    :cond_a
    iget v4, v0, Lg93;->X:I

    .line 206
    .line 207
    if-eqz v4, :cond_1

    .line 208
    .line 209
    new-instance p0, Ljava/net/ProtocolException;

    .line 210
    .line 211
    iget v0, v0, Lg93;->X:I

    .line 212
    .line 213
    sget-object v1, Lh43;->a:[B

    .line 214
    .line 215
    invoke-static {v0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 220
    .line 221
    .line 222
    const-string v1, "Expected continuation opcode. Got: "

    .line 223
    .line 224
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    invoke-direct {p0, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 229
    .line 230
    .line 231
    throw p0

    .line 232
    :cond_b
    const-string p0, "closed"

    .line 233
    .line 234
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 235
    .line 236
    .line 237
    :cond_c
    return-void
.end method

.method public final f()V
    .locals 3

    .line 1
    sget-object v0, Lh43;->a:[B

    .line 2
    .line 3
    iget-object v0, p0, Ltb2;->c:Lsb2;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Ltb2;->f:Lbw2;

    .line 8
    .line 9
    const-wide/16 v1, 0x0

    .line 10
    .line 11
    invoke-virtual {p0, v0, v1, v2}, Lbw2;->c(Llv2;J)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final declared-synchronized g(Lfm;I)Z
    .locals 6

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Ltb2;->o:Z

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    iget-boolean v0, p0, Ltb2;->l:Z

    .line 8
    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    iget-wide v2, p0, Ltb2;->k:J

    .line 12
    .line 13
    invoke-virtual {p1}, Lfm;->c()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    int-to-long v4, v0

    .line 18
    add-long/2addr v2, v4

    .line 19
    const-wide/32 v4, 0x1000000

    .line 20
    .line 21
    .line 22
    cmp-long v0, v2, v4

    .line 23
    .line 24
    if-lez v0, :cond_0

    .line 25
    .line 26
    const/16 p1, 0x3e9

    .line 27
    .line 28
    const/4 p2, 0x0

    .line 29
    invoke-virtual {p0, p1, p2}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    .line 31
    .line 32
    monitor-exit p0

    .line 33
    return v1

    .line 34
    :cond_0
    :try_start_1
    iget-wide v0, p0, Ltb2;->k:J

    .line 35
    .line 36
    invoke-virtual {p1}, Lfm;->c()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    int-to-long v2, v2

    .line 41
    add-long/2addr v0, v2

    .line 42
    iput-wide v0, p0, Ltb2;->k:J

    .line 43
    .line 44
    iget-object v0, p0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 45
    .line 46
    new-instance v1, Lrb2;

    .line 47
    .line 48
    invoke-direct {v1, p1, p2}, Lrb2;-><init>(Lfm;I)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v1}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0}, Ltb2;->f()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 55
    .line 56
    .line 57
    monitor-exit p0

    .line 58
    const/4 p0, 0x1

    .line 59
    return p0

    .line 60
    :cond_1
    monitor-exit p0

    .line 61
    return v1

    .line 62
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 63
    throw p1

    .line 64
    :catchall_0
    move-exception p1

    .line 65
    goto :goto_0
.end method

.method public final h(Ljava/lang/String;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lfm;->Z:Lfm;

    .line 5
    .line 6
    invoke-static {p1}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    const/4 v0, 0x1

    .line 11
    invoke-virtual {p0, p1, v0}, Ltb2;->g(Lfm;I)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method

.method public final i()Z
    .locals 13

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Ltb2;->o:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    monitor-exit p0

    .line 8
    return v1

    .line 9
    :cond_0
    :try_start_1
    iget-object v0, p0, Ltb2;->e:Lh93;

    .line 10
    .line 11
    iget-object v2, p0, Ltb2;->i:Ljava/util/ArrayDeque;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    check-cast v2, Lfm;

    .line 18
    .line 19
    const/4 v3, 0x0

    .line 20
    const/4 v4, -0x1

    .line 21
    if-nez v2, :cond_5

    .line 22
    .line 23
    iget-object v5, p0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 24
    .line 25
    invoke-virtual {v5}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    instance-of v6, v5, Lqb2;

    .line 30
    .line 31
    if-eqz v6, :cond_3

    .line 32
    .line 33
    iget v1, p0, Ltb2;->m:I

    .line 34
    .line 35
    iget-object v6, p0, Ltb2;->n:Ljava/lang/String;

    .line 36
    .line 37
    if-eq v1, v4, :cond_1

    .line 38
    .line 39
    iget-object v4, p0, Ltb2;->h:Lmb2;

    .line 40
    .line 41
    iput-object v3, p0, Ltb2;->h:Lmb2;

    .line 42
    .line 43
    iget-object v7, p0, Ltb2;->d:Lg93;

    .line 44
    .line 45
    iput-object v3, p0, Ltb2;->d:Lg93;

    .line 46
    .line 47
    iget-object v8, p0, Ltb2;->e:Lh93;

    .line 48
    .line 49
    iput-object v3, p0, Ltb2;->e:Lh93;

    .line 50
    .line 51
    iget-object v9, p0, Ltb2;->f:Lbw2;

    .line 52
    .line 53
    invoke-virtual {v9}, Lbw2;->f()V

    .line 54
    .line 55
    .line 56
    move-object v12, v4

    .line 57
    move v4, v1

    .line 58
    move-object v1, v12

    .line 59
    goto :goto_2

    .line 60
    :cond_1
    if-eqz v5, :cond_2

    .line 61
    .line 62
    move-object v4, v5

    .line 63
    check-cast v4, Lqb2;

    .line 64
    .line 65
    iget-object v4, p0, Ltb2;->f:Lbw2;

    .line 66
    .line 67
    new-instance v7, Ljava/lang/StringBuilder;

    .line 68
    .line 69
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 70
    .line 71
    .line 72
    iget-object v8, p0, Ltb2;->g:Ljava/lang/String;

    .line 73
    .line 74
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v8, " cancel"

    .line 78
    .line 79
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v7

    .line 86
    new-instance v8, Lsb2;

    .line 87
    .line 88
    invoke-direct {v8, v7, p0}, Lsb2;-><init>(Ljava/lang/String;Ltb2;)V

    .line 89
    .line 90
    .line 91
    const-wide v9, 0xdf8475800L

    .line 92
    .line 93
    .line 94
    .line 95
    .line 96
    invoke-virtual {v4, v8, v9, v10}, Lbw2;->c(Llv2;J)V

    .line 97
    .line 98
    .line 99
    move v4, v1

    .line 100
    move-object v1, v3

    .line 101
    move-object v7, v1

    .line 102
    :goto_0
    move-object v8, v7

    .line 103
    goto :goto_2

    .line 104
    :cond_2
    new-instance v0, Ljava/lang/NullPointerException;

    .line 105
    .line 106
    const-string v1, "null cannot be cast to non-null type okhttp3.internal.ws.RealWebSocket.Close"

    .line 107
    .line 108
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 112
    :cond_3
    if-nez v5, :cond_4

    .line 113
    .line 114
    monitor-exit p0

    .line 115
    return v1

    .line 116
    :cond_4
    move-object v1, v3

    .line 117
    move-object v6, v1

    .line 118
    :goto_1
    move-object v7, v6

    .line 119
    goto :goto_0

    .line 120
    :cond_5
    move-object v1, v3

    .line 121
    move-object v5, v1

    .line 122
    move-object v6, v5

    .line 123
    goto :goto_1

    .line 124
    :goto_2
    monitor-exit p0

    .line 125
    const/4 v9, 0x1

    .line 126
    if-eqz v2, :cond_6

    .line 127
    .line 128
    :try_start_2
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    const/16 p0, 0xa

    .line 132
    .line 133
    invoke-virtual {v0, v2, p0}, Lh93;->d(Lfm;I)V

    .line 134
    .line 135
    .line 136
    goto/16 :goto_5

    .line 137
    .line 138
    :cond_6
    instance-of v2, v5, Lrb2;

    .line 139
    .line 140
    if-eqz v2, :cond_7

    .line 141
    .line 142
    check-cast v5, Lrb2;

    .line 143
    .line 144
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 145
    .line 146
    .line 147
    iget-byte v2, v5, Lrb2;->a:B

    .line 148
    .line 149
    iget-object v3, v5, Lrb2;->b:Lfm;

    .line 150
    .line 151
    invoke-virtual {v0, v3, v2}, Lh93;->e(Lfm;I)V

    .line 152
    .line 153
    .line 154
    monitor-enter p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 155
    :try_start_3
    iget-wide v2, p0, Ltb2;->k:J

    .line 156
    .line 157
    iget-object v0, v5, Lrb2;->b:Lfm;

    .line 158
    .line 159
    invoke-virtual {v0}, Lfm;->c()I

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    int-to-long v4, v0

    .line 164
    sub-long/2addr v2, v4

    .line 165
    iput-wide v2, p0, Ltb2;->k:J
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 166
    .line 167
    :try_start_4
    monitor-exit p0

    .line 168
    goto/16 :goto_5

    .line 169
    .line 170
    :catchall_0
    move-exception v0

    .line 171
    monitor-exit p0

    .line 172
    throw v0

    .line 173
    :cond_7
    instance-of v2, v5, Lqb2;

    .line 174
    .line 175
    if-eqz v2, :cond_14

    .line 176
    .line 177
    check-cast v5, Lqb2;

    .line 178
    .line 179
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 180
    .line 181
    .line 182
    iget v2, v5, Lqb2;->a:I

    .line 183
    .line 184
    iget-object v5, v5, Lqb2;->b:Lfm;

    .line 185
    .line 186
    sget-object v10, Lfm;->Z:Lfm;

    .line 187
    .line 188
    if-nez v2, :cond_8

    .line 189
    .line 190
    if-eqz v5, :cond_e

    .line 191
    .line 192
    goto :goto_4

    .line 193
    :cond_8
    const/16 v10, 0x3e8

    .line 194
    .line 195
    if-lt v2, v10, :cond_b

    .line 196
    .line 197
    const/16 v10, 0x1388

    .line 198
    .line 199
    if-ge v2, v10, :cond_b

    .line 200
    .line 201
    const/16 v10, 0x3ec

    .line 202
    .line 203
    if-gt v10, v2, :cond_9

    .line 204
    .line 205
    const/16 v10, 0x3ee

    .line 206
    .line 207
    if-ge v10, v2, :cond_a

    .line 208
    .line 209
    :cond_9
    const/16 v10, 0x3f7

    .line 210
    .line 211
    if-gt v10, v2, :cond_c

    .line 212
    .line 213
    const/16 v10, 0xbb7

    .line 214
    .line 215
    if-lt v10, v2, :cond_c

    .line 216
    .line 217
    :cond_a
    new-instance v3, Ljava/lang/StringBuilder;

    .line 218
    .line 219
    const-string v10, "Code "

    .line 220
    .line 221
    invoke-direct {v3, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    const-string v10, " is reserved and may not be used."

    .line 228
    .line 229
    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 230
    .line 231
    .line 232
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 233
    .line 234
    .line 235
    move-result-object v3

    .line 236
    goto :goto_3

    .line 237
    :cond_b
    new-instance v3, Ljava/lang/StringBuilder;

    .line 238
    .line 239
    const-string v10, "Code must be in range [1000,5000): "

    .line 240
    .line 241
    invoke-direct {v3, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v3

    .line 251
    :cond_c
    :goto_3
    if-nez v3, :cond_13

    .line 252
    .line 253
    :goto_4
    new-instance v3, Luk;

    .line 254
    .line 255
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v3, v2}, Luk;->m0(I)V

    .line 259
    .line 260
    .line 261
    if-eqz v5, :cond_d

    .line 262
    .line 263
    invoke-virtual {v3, v5}, Luk;->T(Lfm;)V

    .line 264
    .line 265
    .line 266
    :cond_d
    iget-wide v10, v3, Luk;->X:J

    .line 267
    .line 268
    invoke-virtual {v3, v10, v11}, Luk;->x(J)Lfm;

    .line 269
    .line 270
    .line 271
    move-result-object v10
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 272
    :cond_e
    const/16 v2, 0x8

    .line 273
    .line 274
    :try_start_5
    invoke-virtual {v0, v10, v2}, Lh93;->d(Lfm;I)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 275
    .line 276
    .line 277
    :try_start_6
    iput-boolean v9, v0, Lh93;->Y:Z

    .line 278
    .line 279
    if-eqz v1, :cond_f

    .line 280
    .line 281
    iget-object v0, p0, Ltb2;->r:Lf93;

    .line 282
    .line 283
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 284
    .line 285
    .line 286
    invoke-virtual {v0, p0, v4, v6}, Lf93;->onClosed(Ld93;ILjava/lang/String;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 287
    .line 288
    .line 289
    :cond_f
    :goto_5
    if-eqz v1, :cond_10

    .line 290
    .line 291
    invoke-static {v1}, Lh43;->c(Ljava/io/Closeable;)V

    .line 292
    .line 293
    .line 294
    :cond_10
    if-eqz v7, :cond_11

    .line 295
    .line 296
    invoke-static {v7}, Lh43;->c(Ljava/io/Closeable;)V

    .line 297
    .line 298
    .line 299
    :cond_11
    if-eqz v8, :cond_12

    .line 300
    .line 301
    invoke-static {v8}, Lh43;->c(Ljava/io/Closeable;)V

    .line 302
    .line 303
    .line 304
    :cond_12
    return v9

    .line 305
    :catchall_1
    move-exception p0

    .line 306
    :try_start_7
    iput-boolean v9, v0, Lh93;->Y:Z

    .line 307
    .line 308
    throw p0

    .line 309
    :cond_13
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 310
    .line 311
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    invoke-direct {p0, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    throw p0

    .line 319
    :cond_14
    new-instance p0, Ljava/lang/AssertionError;

    .line 320
    .line 321
    invoke-direct {p0}, Ljava/lang/AssertionError;-><init>()V

    .line 322
    .line 323
    .line 324
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 325
    :catchall_2
    move-exception p0

    .line 326
    if-eqz v1, :cond_15

    .line 327
    .line 328
    invoke-static {v1}, Lh43;->c(Ljava/io/Closeable;)V

    .line 329
    .line 330
    .line 331
    :cond_15
    if-eqz v7, :cond_16

    .line 332
    .line 333
    invoke-static {v7}, Lh43;->c(Ljava/io/Closeable;)V

    .line 334
    .line 335
    .line 336
    :cond_16
    if-eqz v8, :cond_17

    .line 337
    .line 338
    invoke-static {v8}, Lh43;->c(Ljava/io/Closeable;)V

    .line 339
    .line 340
    .line 341
    :cond_17
    throw p0

    .line 342
    :catchall_3
    move-exception v0

    .line 343
    monitor-exit p0

    .line 344
    throw v0
.end method
