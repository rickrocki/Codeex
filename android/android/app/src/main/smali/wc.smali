.class public final Lwc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luc;


# instance fields
.field public a:Landroid/media/AudioRecord;

.field public final b:Lsd;

.field public final c:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final d:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final e:Ljava/util/concurrent/atomic/AtomicReference;

.field public final f:I

.field public final g:I

.field public h:Leo2;

.field public i:Lzj2;

.field public j:J

.field public k:Lvc;

.field public l:Z


# direct methods
.method public constructor <init>(Lsd;Landroid/content/Context;)V
    .locals 10

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lwc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 11
    .line 12
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 13
    .line 14
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lwc;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 18
    .line 19
    new-instance v0, Ljava/util/concurrent/atomic/AtomicReference;

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    invoke-direct {v0, v2}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    iput-object v0, p0, Lwc;->e:Ljava/util/concurrent/atomic/AtomicReference;

    .line 26
    .line 27
    iput-boolean v1, p0, Lwc;->l:Z

    .line 28
    .line 29
    iget v0, p1, Lsd;->b:I

    .line 30
    .line 31
    iget v3, p1, Lsd;->d:I

    .line 32
    .line 33
    iget v4, p1, Lsd;->e:I

    .line 34
    .line 35
    if-lez v0, :cond_5

    .line 36
    .line 37
    if-lez v3, :cond_5

    .line 38
    .line 39
    const/4 v5, 0x1

    .line 40
    const/16 v6, 0xc

    .line 41
    .line 42
    const/16 v7, 0x10

    .line 43
    .line 44
    if-ne v3, v5, :cond_0

    .line 45
    .line 46
    move v8, v7

    .line 47
    goto :goto_0

    .line 48
    :cond_0
    move v8, v6

    .line 49
    :goto_0
    invoke-static {v0, v8, v4}, Landroid/media/AudioRecord;->getMinBufferSize(III)I

    .line 50
    .line 51
    .line 52
    move-result v8

    .line 53
    if-lez v8, :cond_5

    .line 54
    .line 55
    :try_start_0
    new-instance v8, Landroid/media/AudioFormat$Builder;

    .line 56
    .line 57
    invoke-direct {v8}, Landroid/media/AudioFormat$Builder;-><init>()V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v8, v0}, Landroid/media/AudioFormat$Builder;->setSampleRate(I)Landroid/media/AudioFormat$Builder;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    if-ne v3, v5, :cond_1

    .line 65
    .line 66
    move v9, v7

    .line 67
    goto :goto_1

    .line 68
    :cond_1
    move v9, v6

    .line 69
    :goto_1
    invoke-virtual {v8, v9}, Landroid/media/AudioFormat$Builder;->setChannelMask(I)Landroid/media/AudioFormat$Builder;

    .line 70
    .line 71
    .line 72
    move-result-object v8

    .line 73
    invoke-virtual {v8, v4}, Landroid/media/AudioFormat$Builder;->setEncoding(I)Landroid/media/AudioFormat$Builder;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    invoke-virtual {v8}, Landroid/media/AudioFormat$Builder;->build()Landroid/media/AudioFormat;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    .line 79
    .line 80
    iput-object p1, p0, Lwc;->b:Lsd;

    .line 81
    .line 82
    invoke-virtual {p1}, Lsd;->a()I

    .line 83
    .line 84
    .line 85
    move-result v8

    .line 86
    iput v8, p0, Lwc;->g:I

    .line 87
    .line 88
    if-ne v3, v5, :cond_2

    .line 89
    .line 90
    move v6, v7

    .line 91
    :cond_2
    invoke-static {v0, v6, v4}, Landroid/media/AudioRecord;->getMinBufferSize(III)I

    .line 92
    .line 93
    .line 94
    move-result v0

    .line 95
    if-lez v0, :cond_3

    .line 96
    .line 97
    move v1, v5

    .line 98
    :cond_3
    invoke-static {v2, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 99
    .line 100
    .line 101
    shl-int/2addr v0, v5

    .line 102
    iput v0, p0, Lwc;->f:I

    .line 103
    .line 104
    invoke-static {v0, p1, p2}, Lwc;->b(ILsd;Landroid/content/Context;)Landroid/media/AudioRecord;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    iput-object p1, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 109
    .line 110
    invoke-virtual {p1}, Landroid/media/AudioRecord;->getState()I

    .line 111
    .line 112
    .line 113
    move-result p0

    .line 114
    if-ne p0, v5, :cond_4

    .line 115
    .line 116
    return-void

    .line 117
    :cond_4
    invoke-virtual {p1}, Landroid/media/AudioRecord;->release()V

    .line 118
    .line 119
    .line 120
    new-instance p0, Ltc;

    .line 121
    .line 122
    const-string p1, "Unable to initialize AudioRecord"

    .line 123
    .line 124
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    throw p0

    .line 128
    :catch_0
    :cond_5
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 129
    .line 130
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 131
    .line 132
    .line 133
    move-result-object p1

    .line 134
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 135
    .line 136
    .line 137
    move-result-object p2

    .line 138
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    filled-new-array {p1, p2, v0}, [Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    const-string p2, "The combination of sample rate %d, channel count %d and audio format %d is not supported."

    .line 147
    .line 148
    invoke-static {p2, p1}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    throw p0
.end method

.method public static b(ILsd;Landroid/content/Context;)Landroid/media/AudioRecord;
    .locals 4

    .line 1
    iget v0, p1, Lsd;->b:I

    .line 2
    .line 3
    iget v1, p1, Lsd;->d:I

    .line 4
    .line 5
    iget v2, p1, Lsd;->e:I

    .line 6
    .line 7
    new-instance v3, Landroid/media/AudioFormat$Builder;

    .line 8
    .line 9
    invoke-direct {v3}, Landroid/media/AudioFormat$Builder;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v3, v0}, Landroid/media/AudioFormat$Builder;->setSampleRate(I)Landroid/media/AudioFormat$Builder;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    const/4 v3, 0x1

    .line 17
    if-ne v1, v3, :cond_0

    .line 18
    .line 19
    const/16 v1, 0x10

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/16 v1, 0xc

    .line 23
    .line 24
    :goto_0
    invoke-virtual {v0, v1}, Landroid/media/AudioFormat$Builder;->setChannelMask(I)Landroid/media/AudioFormat$Builder;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-virtual {v0, v2}, Landroid/media/AudioFormat$Builder;->setEncoding(I)Landroid/media/AudioFormat$Builder;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0}, Landroid/media/AudioFormat$Builder;->build()Landroid/media/AudioFormat;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    new-instance v1, Landroid/media/AudioRecord$Builder;

    .line 37
    .line 38
    invoke-direct {v1}, Landroid/media/AudioRecord$Builder;-><init>()V

    .line 39
    .line 40
    .line 41
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 42
    .line 43
    const/16 v3, 0x1f

    .line 44
    .line 45
    if-lt v2, v3, :cond_1

    .line 46
    .line 47
    if-eqz p2, :cond_1

    .line 48
    .line 49
    invoke-static {v1, p2}, La7;->d(Landroid/media/AudioRecord$Builder;Landroid/content/Context;)V

    .line 50
    .line 51
    .line 52
    :cond_1
    iget p1, p1, Lsd;->a:I

    .line 53
    .line 54
    invoke-virtual {v1, p1}, Landroid/media/AudioRecord$Builder;->setAudioSource(I)Landroid/media/AudioRecord$Builder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v1, v0}, Landroid/media/AudioRecord$Builder;->setAudioFormat(Landroid/media/AudioFormat;)Landroid/media/AudioRecord$Builder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v1, p0}, Landroid/media/AudioRecord$Builder;->setBufferSizeInBytes(I)Landroid/media/AudioRecord$Builder;

    .line 61
    .line 62
    .line 63
    :try_start_0
    invoke-virtual {v1}, Landroid/media/AudioRecord$Builder;->build()Landroid/media/AudioRecord;

    .line 64
    .line 65
    .line 66
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 67
    return-object p0

    .line 68
    :catch_0
    move-exception p0

    .line 69
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 70
    .line 71
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/Throwable;)V

    .line 72
    .line 73
    .line 74
    throw p1
.end method


# virtual methods
.method public final a()V
    .locals 1

    .line 1
    iget-object p0, p0, Lwc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    xor-int/lit8 p0, p0, 0x1

    .line 8
    .line 9
    const-string v0, "AudioStream has been released."

    .line 10
    .line 11
    invoke-static {v0, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final c(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lwc;->i:Lzj2;

    .line 2
    .line 3
    iget-object v1, p0, Lwc;->h:Leo2;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lwc;->e:Ljava/util/concurrent/atomic/AtomicReference;

    .line 10
    .line 11
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {p0, v2}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-static {p0, v2}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-nez p0, :cond_0

    .line 28
    .line 29
    new-instance p0, Loc;

    .line 30
    .line 31
    const/4 v2, 0x2

    .line 32
    invoke-direct {p0, v1, p1, v2}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, p0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lwc;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lwc;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    const-class v2, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;

    .line 15
    .line 16
    sget-object v3, Lve0;->a:Lf82;

    .line 17
    .line 18
    invoke-virtual {v3, v2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    if-eqz v2, :cond_1

    .line 23
    .line 24
    iget-object v2, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 25
    .line 26
    invoke-virtual {v2}, Landroid/media/AudioRecord;->getState()I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    if-eq v3, v1, :cond_1

    .line 31
    .line 32
    invoke-virtual {v2}, Landroid/media/AudioRecord;->release()V

    .line 33
    .line 34
    .line 35
    new-instance p0, Ltc;

    .line 36
    .line 37
    const-string v0, "Unable to initialize AudioRecord"

    .line 38
    .line 39
    invoke-direct {p0, v0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw p0

    .line 43
    :cond_1
    iget-object v2, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 44
    .line 45
    invoke-virtual {v2}, Landroid/media/AudioRecord;->startRecording()V

    .line 46
    .line 47
    .line 48
    iget-object v2, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 49
    .line 50
    invoke-virtual {v2}, Landroid/media/AudioRecord;->getRecordingState()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    const/4 v3, 0x3

    .line 55
    const/4 v4, 0x0

    .line 56
    if-ne v2, v3, :cond_5

    .line 57
    .line 58
    const-wide/16 v2, 0x0

    .line 59
    .line 60
    iput-wide v2, p0, Lwc;->j:J

    .line 61
    .line 62
    iput-boolean v4, p0, Lwc;->l:Z

    .line 63
    .line 64
    iget-object v0, p0, Lwc;->e:Ljava/util/concurrent/atomic/AtomicReference;

    .line 65
    .line 66
    const/4 v2, 0x0

    .line 67
    invoke-virtual {v0, v2}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 71
    .line 72
    const/16 v2, 0x1d

    .line 73
    .line 74
    if-lt v0, v2, :cond_4

    .line 75
    .line 76
    iget-object v0, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 77
    .line 78
    invoke-static {v0}, Ly6;->c(Landroid/media/AudioRecord;)Landroid/media/AudioRecordingConfiguration;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    if-eqz v0, :cond_2

    .line 83
    .line 84
    invoke-static {v0}, Ly6;->e(Landroid/media/AudioRecordingConfiguration;)Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-nez v0, :cond_3

    .line 89
    .line 90
    :cond_2
    move v1, v4

    .line 91
    :cond_3
    move v4, v1

    .line 92
    :cond_4
    invoke-virtual {p0, v4}, Lwc;->c(Z)V

    .line 93
    .line 94
    .line 95
    return-void

    .line 96
    :cond_5
    invoke-virtual {v0, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 97
    .line 98
    .line 99
    new-instance v0, Ltc;

    .line 100
    .line 101
    iget-object p0, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 102
    .line 103
    invoke-virtual {p0}, Landroid/media/AudioRecord;->getRecordingState()I

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    new-instance v1, Ljava/lang/StringBuilder;

    .line 108
    .line 109
    const-string v2, "Unable to start AudioRecord with state: "

    .line 110
    .line 111
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    invoke-direct {v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    throw v0
.end method

.method public final read(Ljava/nio/ByteBuffer;)Lud;
    .locals 13

    .line 1
    invoke-virtual {p0}, Lwc;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lwc;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const-string v1, "AudioStream has not been started."

    .line 11
    .line 12
    invoke-static {v1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 16
    .line 17
    iget v1, p0, Lwc;->f:I

    .line 18
    .line 19
    invoke-virtual {v0, p1, v1}, Landroid/media/AudioRecord;->read(Ljava/nio/ByteBuffer;I)I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const-wide/16 v1, 0x0

    .line 24
    .line 25
    if-lez v0, :cond_7

    .line 26
    .line 27
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 28
    .line 29
    .line 30
    iget-boolean p1, p0, Lwc;->l:Z

    .line 31
    .line 32
    const-wide/16 v3, -0x1

    .line 33
    .line 34
    if-nez p1, :cond_4

    .line 35
    .line 36
    new-instance p1, Landroid/media/AudioTimestamp;

    .line 37
    .line 38
    invoke-direct {p1}, Landroid/media/AudioTimestamp;-><init>()V

    .line 39
    .line 40
    .line 41
    iget-object v5, p0, Lwc;->a:Landroid/media/AudioRecord;

    .line 42
    .line 43
    const/4 v6, 0x0

    .line 44
    invoke-virtual {v5, p1, v6}, Landroid/media/AudioRecord;->getTimestamp(Landroid/media/AudioTimestamp;I)I

    .line 45
    .line 46
    .line 47
    move-result v5

    .line 48
    if-nez v5, :cond_3

    .line 49
    .line 50
    iget-object v5, p0, Lwc;->b:Lsd;

    .line 51
    .line 52
    iget v5, v5, Lsd;->b:I

    .line 53
    .line 54
    iget-wide v7, p0, Lwc;->j:J

    .line 55
    .line 56
    int-to-long v9, v5

    .line 57
    cmp-long v9, v9, v1

    .line 58
    .line 59
    const/4 v10, 0x1

    .line 60
    if-lez v9, :cond_0

    .line 61
    .line 62
    move v9, v10

    .line 63
    goto :goto_0

    .line 64
    :cond_0
    move v9, v6

    .line 65
    :goto_0
    const-string v11, "sampleRate must be greater than 0."

    .line 66
    .line 67
    invoke-static {v11, v9}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 68
    .line 69
    .line 70
    cmp-long v9, v7, v1

    .line 71
    .line 72
    if-ltz v9, :cond_1

    .line 73
    .line 74
    move v6, v10

    .line 75
    :cond_1
    const-string v9, "framePosition must be no less than 0."

    .line 76
    .line 77
    invoke-static {v9, v6}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 78
    .line 79
    .line 80
    iget-wide v11, p1, Landroid/media/AudioTimestamp;->framePosition:J

    .line 81
    .line 82
    sub-long/2addr v7, v11

    .line 83
    invoke-static {v5, v7, v8}, Lhv3;->a(IJ)J

    .line 84
    .line 85
    .line 86
    move-result-wide v5

    .line 87
    iget-wide v7, p1, Landroid/media/AudioTimestamp;->nanoTime:J

    .line 88
    .line 89
    add-long/2addr v7, v5

    .line 90
    cmp-long p1, v7, v1

    .line 91
    .line 92
    if-ltz p1, :cond_2

    .line 93
    .line 94
    move-wide v1, v7

    .line 95
    :cond_2
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 96
    .line 97
    .line 98
    move-result-wide v5

    .line 99
    sub-long v5, v1, v5

    .line 100
    .line 101
    invoke-static {v5, v6}, Ljava/lang/Math;->abs(J)J

    .line 102
    .line 103
    .line 104
    move-result-wide v5

    .line 105
    const-wide/32 v7, 0x1dcd6500

    .line 106
    .line 107
    .line 108
    cmp-long p1, v5, v7

    .line 109
    .line 110
    if-lez p1, :cond_5

    .line 111
    .line 112
    iput-boolean v10, p0, Lwc;->l:Z

    .line 113
    .line 114
    goto :goto_1

    .line 115
    :cond_3
    const-string p1, "AudioStreamImpl"

    .line 116
    .line 117
    const-string v1, "Unable to get audio timestamp"

    .line 118
    .line 119
    invoke-static {p1, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    :cond_4
    :goto_1
    move-wide v1, v3

    .line 123
    :cond_5
    cmp-long p1, v1, v3

    .line 124
    .line 125
    if-nez p1, :cond_6

    .line 126
    .line 127
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 128
    .line 129
    .line 130
    move-result-wide v1

    .line 131
    :cond_6
    iget-wide v3, p0, Lwc;->j:J

    .line 132
    .line 133
    int-to-long v5, v0

    .line 134
    iget p1, p0, Lwc;->g:I

    .line 135
    .line 136
    invoke-static {p1, v5, v6}, Lhv3;->b(IJ)J

    .line 137
    .line 138
    .line 139
    move-result-wide v5

    .line 140
    add-long/2addr v5, v3

    .line 141
    iput-wide v5, p0, Lwc;->j:J

    .line 142
    .line 143
    :cond_7
    new-instance p0, Lud;

    .line 144
    .line 145
    invoke-direct {p0, v0, v1, v2}, Lud;-><init>(IJ)V

    .line 146
    .line 147
    .line 148
    return-object p0
.end method
