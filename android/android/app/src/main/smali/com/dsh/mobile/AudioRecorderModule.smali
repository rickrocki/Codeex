.class public final Lcom/dsh/mobile/AudioRecorderModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/AudioRecorderModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/AudioRecorderModule$Companion;

.field public static final EVENT_ERROR:Ljava/lang/String; = "dsh.voice.error"

.field public static final EVENT_LEVEL:Ljava/lang/String; = "dsh.voice.level"

.field public static final EVENT_PACKET:Ljava/lang/String; = "dsh.voice.packet"

.field public static final EVENT_SOCKET_CLOSE:Ljava/lang/String; = "dsh.voice.socketClose"

.field public static final EVENT_SOCKET_MESSAGE:Ljava/lang/String; = "dsh.voice.socketMessage"

.field public static final EVENT_SOCKET_OPEN:Ljava/lang/String; = "dsh.voice.socketOpen"

.field private static final PACKET_BYTES:I = 0xc80

.field private static final SAMPLE_RATE:I = 0x3e80


# instance fields
.field private final main:Landroid/os/Handler;

.field private path:Ljava/lang/String;

.field private recorder:Landroid/media/MediaRecorder;

.field private socketClient:Loy1;

.field private volatile socketGeneration:I

.field private volatile streamGeneration:I

.field private streamRecord:Landroid/media/AudioRecord;

.field private volatile streamRunning:Z

.field private streamThread:Ljava/lang/Thread;

.field private webSocket:Ld93;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/AudioRecorderModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/AudioRecorderModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/AudioRecorderModule;->Companion:Lcom/dsh/mobile/AudioRecorderModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Landroid/os/Handler;

    .line 8
    .line 9
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule;->main:Landroid/os/Handler;

    .line 17
    .line 18
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$forgetSocket(Lcom/dsh/mobile/AudioRecorderModule;Ld93;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/AudioRecorderModule;->forgetSocket(Ld93;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 2
    .line 3
    return p0
.end method

.method public static synthetic b(Lcom/dsh/mobile/AudioRecorderModule;Landroid/media/AudioRecord;II)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/AudioRecorderModule;->startStream$lambda$0$1(Lcom/dsh/mobile/AudioRecorderModule;Landroid/media/AudioRecord;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final closeSocketInternal()V
    .locals 5

    .line 1
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iput v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    iput-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 11
    .line 12
    iget-object v2, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketClient:Loy1;

    .line 13
    .line 14
    if-eqz v2, :cond_3

    .line 15
    .line 16
    iget-object v2, v2, Loy1;->W:Lfg0;

    .line 17
    .line 18
    if-eqz v2, :cond_3

    .line 19
    .line 20
    monitor-enter v2

    .line 21
    :try_start_0
    iget-object v3, v2, Lfg0;->d:Ljava/util/ArrayDeque;

    .line 22
    .line 23
    invoke-virtual {v3}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    if-eqz v4, :cond_0

    .line 32
    .line 33
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    check-cast v4, Lgb2;

    .line 38
    .line 39
    iget-object v4, v4, Lgb2;->Y:Ljb2;

    .line 40
    .line 41
    invoke-virtual {v4}, Ljb2;->c()V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    iget-object v3, v2, Lfg0;->e:Ljava/util/ArrayDeque;

    .line 46
    .line 47
    invoke-virtual {v3}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    if-eqz v4, :cond_1

    .line 56
    .line 57
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    check-cast v4, Lgb2;

    .line 62
    .line 63
    iget-object v4, v4, Lgb2;->Y:Ljb2;

    .line 64
    .line 65
    invoke-virtual {v4}, Ljb2;->c()V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_1
    iget-object v3, v2, Lfg0;->f:Ljava/util/ArrayDeque;

    .line 70
    .line 71
    invoke-virtual {v3}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 72
    .line 73
    .line 74
    move-result-object v3

    .line 75
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 76
    .line 77
    .line 78
    move-result v4

    .line 79
    if-eqz v4, :cond_2

    .line 80
    .line 81
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v4

    .line 85
    check-cast v4, Ljb2;

    .line 86
    .line 87
    invoke-virtual {v4}, Ljb2;->c()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 88
    .line 89
    .line 90
    goto :goto_2

    .line 91
    :cond_2
    monitor-exit v2

    .line 92
    goto :goto_4

    .line 93
    :goto_3
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 94
    throw p0

    .line 95
    :catchall_0
    move-exception p0

    .line 96
    goto :goto_3

    .line 97
    :cond_3
    :goto_4
    iput-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketClient:Loy1;

    .line 98
    .line 99
    if-eqz v0, :cond_4

    .line 100
    .line 101
    :try_start_2
    check-cast v0, Ltb2;

    .line 102
    .line 103
    iget-object p0, v0, Ltb2;->b:Ljb2;

    .line 104
    .line 105
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    invoke-virtual {p0}, Ljb2;->c()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 109
    .line 110
    .line 111
    :catchall_1
    :cond_4
    return-void
.end method

.method private final emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule;->main:Landroid/os/Handler;

    .line 16
    .line 17
    new-instance v1, Ljc;

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    invoke-direct {v1, v0, p1, p2, v2}, Ljc;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private static final emitVoice$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 15
    .line 16
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private final forgetSocket(Ld93;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    iput-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 7
    .line 8
    iput-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketClient:Loy1;

    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method private final haltStream()V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 3
    .line 4
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 5
    .line 6
    add-int/lit8 v0, v0, 0x1

    .line 7
    .line 8
    iput v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 9
    .line 10
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamThread:Ljava/lang/Thread;

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    iput-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamThread:Ljava/lang/Thread;

    .line 14
    .line 15
    iget-object v2, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRecord:Landroid/media/AudioRecord;

    .line 16
    .line 17
    iput-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRecord:Landroid/media/AudioRecord;

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    :try_start_0
    invoke-virtual {v2}, Landroid/media/AudioRecord;->stop()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    .line 25
    .line 26
    :catchall_0
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 27
    .line 28
    .line 29
    const-wide/16 v3, 0x3e8

    .line 30
    .line 31
    :try_start_1
    invoke-virtual {v0, v3, v4}, Ljava/lang/Thread;->join(J)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 32
    .line 33
    .line 34
    :catchall_1
    :cond_1
    if-eqz v2, :cond_2

    .line 35
    .line 36
    :try_start_2
    invoke-virtual {v2}, Landroid/media/AudioRecord;->release()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 37
    .line 38
    .line 39
    :catchall_2
    :cond_2
    return-void
.end method

.method private final recordLoop(Landroid/media/AudioRecord;II)V
    .locals 16

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move/from16 v2, p2

    .line 4
    .line 5
    move/from16 v0, p3

    .line 6
    .line 7
    const-string v3, "message"

    .line 8
    .line 9
    const-string v4, "voice_read_failed"

    .line 10
    .line 11
    const-string v5, "code"

    .line 12
    .line 13
    const-string v6, "dsh.voice.error"

    .line 14
    .line 15
    new-array v7, v0, [B

    .line 16
    .line 17
    const/16 v8, 0xc80

    .line 18
    .line 19
    new-array v9, v8, [B

    .line 20
    .line 21
    const/4 v10, 0x0

    .line 22
    move v11, v10

    .line 23
    :goto_0
    :try_start_0
    iget-boolean v12, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 24
    .line 25
    if-eqz v12, :cond_4

    .line 26
    .line 27
    iget v12, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 28
    .line 29
    if-ne v2, v12, :cond_4

    .line 30
    .line 31
    move-object/from16 v12, p1

    .line 32
    .line 33
    invoke-virtual {v12, v7, v10, v0}, Landroid/media/AudioRecord;->read([BII)I

    .line 34
    .line 35
    .line 36
    move-result v13

    .line 37
    if-gez v13, :cond_0

    .line 38
    .line 39
    iget-boolean v0, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 40
    .line 41
    if-eqz v0, :cond_4

    .line 42
    .line 43
    iget v0, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 44
    .line 45
    if-ne v2, v0, :cond_4

    .line 46
    .line 47
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-interface {v0, v5, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    new-instance v7, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 57
    .line 58
    .line 59
    const-string v8, "AudioRecord.read="

    .line 60
    .line 61
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v7, v13}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v7

    .line 71
    invoke-interface {v0, v3, v7}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-direct {v1, v6, v0}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 75
    .line 76
    .line 77
    return-void

    .line 78
    :cond_0
    move v14, v10

    .line 79
    :cond_1
    :goto_1
    if-ge v14, v13, :cond_2

    .line 80
    .line 81
    iget-boolean v15, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 82
    .line 83
    if-eqz v15, :cond_2

    .line 84
    .line 85
    iget v15, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 86
    .line 87
    if-ne v2, v15, :cond_2

    .line 88
    .line 89
    sub-int v15, v13, v14

    .line 90
    .line 91
    rsub-int v10, v11, 0xc80

    .line 92
    .line 93
    invoke-static {v15, v10}, Ljava/lang/Math;->min(II)I

    .line 94
    .line 95
    .line 96
    move-result v10

    .line 97
    invoke-static {v7, v14, v9, v11, v10}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 98
    .line 99
    .line 100
    add-int/2addr v11, v10

    .line 101
    add-int/2addr v14, v10

    .line 102
    if-ne v11, v8, :cond_1

    .line 103
    .line 104
    const-string v10, "dsh.voice.packet"

    .line 105
    .line 106
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 107
    .line 108
    .line 109
    move-result-object v11

    .line 110
    const-string v15, "data"

    .line 111
    .line 112
    const/4 v8, 0x2

    .line 113
    invoke-static {v9, v8}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v8

    .line 117
    invoke-interface {v11, v15, v8}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    invoke-direct {v1, v10, v11}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 121
    .line 122
    .line 123
    const-string v8, "dsh.voice.level"

    .line 124
    .line 125
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 126
    .line 127
    .line 128
    move-result-object v10

    .line 129
    const-string v11, "level"

    .line 130
    .line 131
    move v15, v13

    .line 132
    invoke-direct {v1, v9}, Lcom/dsh/mobile/AudioRecorderModule;->rmsLevel([B)D

    .line 133
    .line 134
    .line 135
    move-result-wide v12

    .line 136
    invoke-interface {v10, v11, v12, v13}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 137
    .line 138
    .line 139
    invoke-direct {v1, v8, v10}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 140
    .line 141
    .line 142
    move v13, v15

    .line 143
    const/16 v8, 0xc80

    .line 144
    .line 145
    const/4 v11, 0x0

    .line 146
    goto :goto_1

    .line 147
    :cond_2
    const/16 v8, 0xc80

    .line 148
    .line 149
    const/4 v10, 0x0

    .line 150
    goto :goto_0

    .line 151
    :catch_0
    move-exception v0

    .line 152
    iget-boolean v7, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 153
    .line 154
    if-eqz v7, :cond_4

    .line 155
    .line 156
    iget v7, v1, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 157
    .line 158
    if-ne v2, v7, :cond_4

    .line 159
    .line 160
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 161
    .line 162
    .line 163
    move-result-object v2

    .line 164
    invoke-interface {v2, v5, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object v4

    .line 171
    if-nez v4, :cond_3

    .line 172
    .line 173
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v4

    .line 177
    :cond_3
    invoke-interface {v2, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    invoke-direct {v1, v6, v2}, Lcom/dsh/mobile/AudioRecorderModule;->emitVoice(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 181
    .line 182
    .line 183
    :cond_4
    return-void
.end method

.method private final rmsLevel([B)D
    .locals 8

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    move-wide v2, v0

    .line 5
    :goto_0
    add-int/lit8 v4, p0, 0x1

    .line 6
    .line 7
    array-length v5, p1

    .line 8
    if-ge v4, v5, :cond_0

    .line 9
    .line 10
    aget-byte v5, p1, p0

    .line 11
    .line 12
    aget-byte v4, p1, v4

    .line 13
    .line 14
    shl-int/lit8 v4, v4, 0x8

    .line 15
    .line 16
    or-int/2addr v5, v4

    .line 17
    int-to-short v4, v5

    .line 18
    int-to-double v4, v4

    .line 19
    const-wide/high16 v6, 0x40e0000000000000L    # 32768.0

    .line 20
    .line 21
    div-double/2addr v4, v6

    .line 22
    mul-double/2addr v4, v4

    .line 23
    add-double/2addr v2, v4

    .line 24
    add-int/lit8 p0, p0, 0x2

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    array-length p0, p1

    .line 28
    div-int/lit8 p0, p0, 0x2

    .line 29
    .line 30
    if-nez p0, :cond_1

    .line 31
    .line 32
    return-wide v0

    .line 33
    :cond_1
    int-to-double p0, p0

    .line 34
    div-double/2addr v2, p0

    .line 35
    invoke-static {v2, v3}, Ljava/lang/Math;->sqrt(D)D

    .line 36
    .line 37
    .line 38
    move-result-wide p0

    .line 39
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 40
    .line 41
    invoke-static {v0, v1, p0, p1}, Ljava/lang/Math;->min(DD)D

    .line 42
    .line 43
    .line 44
    move-result-wide p0

    .line 45
    return-wide p0
.end method

.method private static final startStream$lambda$0$1(Lcom/dsh/mobile/AudioRecorderModule;Landroid/media/AudioRecord;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/AudioRecorderModule;->recordLoop(Landroid/media/AudioRecord;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final cancel(Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->stop()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    :catchall_0
    :cond_0
    :try_start_1
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->release()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 16
    .line 17
    .line 18
    :catchall_1
    :cond_1
    const/4 v0, 0x0

    .line 19
    iput-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 20
    .line 21
    iget-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 22
    .line 23
    if-eqz v1, :cond_2

    .line 24
    .line 25
    :try_start_2
    new-instance v2, Ljava/io/File;

    .line 26
    .line 27
    invoke-direct {v2, v1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2}, Ljava/io/File;->delete()Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 31
    .line 32
    .line 33
    :catchall_2
    :cond_2
    iput-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 34
    .line 35
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public final cancelStream(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/AudioRecorderModule;->haltStream()V

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final closeSocket(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/AudioRecorderModule;->closeSocketInternal()V

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHRecorder"

    .line 2
    .line 3
    return-object p0
.end method

.method public final openSocket(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 5
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    :try_start_0
    invoke-direct {p0}, Lcom/dsh/mobile/AudioRecorderModule;->closeSocketInternal()V

    .line 11
    .line 12
    .line 13
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 14
    .line 15
    add-int/lit8 v0, v0, 0x1

    .line 16
    .line 17
    iput v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 18
    .line 19
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketGeneration:I

    .line 20
    .line 21
    new-instance v1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 22
    .line 23
    const/4 v2, 0x0

    .line 24
    invoke-direct {v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 25
    .line 26
    .line 27
    new-instance v2, Led2;

    .line 28
    .line 29
    invoke-direct {v2}, Led2;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v2, p1}, Led2;->g(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    :cond_0
    :goto_0
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    if-eqz v3, :cond_1

    .line 44
    .line 45
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    if-eqz v4, :cond_0

    .line 54
    .line 55
    invoke-virtual {v2, v3, v4}, Led2;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_1
    new-instance p1, Lny1;

    .line 60
    .line 61
    invoke-direct {p1}, Lny1;-><init>()V

    .line 62
    .line 63
    .line 64
    sget-object p2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 65
    .line 66
    const-wide/16 v3, 0x0

    .line 67
    .line 68
    invoke-virtual {p1, v3, v4, p2}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 69
    .line 70
    .line 71
    new-instance p2, Loy1;

    .line 72
    .line 73
    invoke-direct {p2, p1}, Loy1;-><init>(Lny1;)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v2}, Led2;->b()Lgd2;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    new-instance v2, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;

    .line 81
    .line 82
    invoke-direct {v2, v0, p0, v1, p3}, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;-><init>(ILcom/dsh/mobile/AudioRecorderModule;Ljava/util/concurrent/atomic/AtomicBoolean;Lcom/facebook/react/bridge/Promise;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {p2, p1, v2}, Loy1;->b(Lgd2;Lf93;)Ltb2;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    iput-object p2, p0, Lcom/dsh/mobile/AudioRecorderModule;->socketClient:Loy1;

    .line 90
    .line 91
    iput-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 92
    .line 93
    return-void

    .line 94
    :catch_0
    move-exception p0

    .line 95
    const-string p1, "voice_socket_open_failed"

    .line 96
    .line 97
    invoke-interface {p3, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 98
    .line 99
    .line 100
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final requestPermission(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 5
    .line 6
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final sendBinary(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 8
    .line 9
    const-string v0, "voice_socket_closed"

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    const-string p0, "socket not open"

    .line 14
    .line 15
    invoke-interface {p2, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    const/4 v1, 0x2

    .line 20
    :try_start_0
    invoke-static {p1, v1}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    sget-object v2, Lfm;->Z:Lfm;

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {p1}, Lfw1;->m([B)Lfm;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    check-cast p0, Ltb2;

    .line 34
    .line 35
    invoke-virtual {p0, p1, v1}, Ltb2;->g(Lfm;I)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_1

    .line 40
    .line 41
    const-string p0, "socket closing"

    .line 42
    .line 43
    invoke-interface {p2, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_1
    const/4 p0, 0x0

    .line 48
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 49
    .line 50
    .line 51
    return-void

    .line 52
    :catch_0
    move-exception p0

    .line 53
    const-string p1, "voice_bad_base64"

    .line 54
    .line 55
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 56
    .line 57
    .line 58
    return-void
.end method

.method public final sendText(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule;->webSocket:Ld93;

    .line 8
    .line 9
    const-string v0, "voice_socket_closed"

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    const-string p0, "socket not open"

    .line 14
    .line 15
    invoke-interface {p2, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    check-cast p0, Ltb2;

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Ltb2;->h(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-nez p0, :cond_1

    .line 26
    .line 27
    const-string p0, "socket closing"

    .line 28
    .line 29
    invoke-interface {p2, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :cond_1
    const/4 p0, 0x0

    .line 34
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public final start(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    :try_start_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 8
    .line 9
    const/16 v1, 0x1f

    .line 10
    .line 11
    if-lt v0, v1, :cond_0

    .line 12
    .line 13
    new-instance v0, Landroid/media/MediaRecorder;

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-static {v0}, Lw4;->j(Lcom/facebook/react/bridge/ReactApplicationContext;)Landroid/media/MediaRecorder;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v0, Landroid/media/MediaRecorder;

    .line 25
    .line 26
    invoke-direct {v0}, Landroid/media/MediaRecorder;-><init>()V

    .line 27
    .line 28
    .line 29
    :goto_0
    const/4 v1, 0x1

    .line 30
    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setAudioSource(I)V

    .line 31
    .line 32
    .line 33
    const/4 v2, 0x2

    .line 34
    invoke-virtual {v0, v2}, Landroid/media/MediaRecorder;->setOutputFormat(I)V

    .line 35
    .line 36
    .line 37
    const/4 v2, 0x3

    .line 38
    invoke-virtual {v0, v2}, Landroid/media/MediaRecorder;->setAudioEncoder(I)V

    .line 39
    .line 40
    .line 41
    const/16 v2, 0x3e80

    .line 42
    .line 43
    invoke-virtual {v0, v2}, Landroid/media/MediaRecorder;->setAudioSamplingRate(I)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0, v1}, Landroid/media/MediaRecorder;->setAudioChannels(I)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0, p1}, Landroid/media/MediaRecorder;->setOutputFile(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->prepare()V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->start()V

    .line 56
    .line 57
    .line 58
    iput-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 59
    .line 60
    iput-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 61
    .line 62
    const/4 p0, 0x0

    .line 63
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :catch_0
    move-exception p0

    .line 68
    const-string p1, "recorder_start_failed"

    .line 69
    .line 70
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public final startStream(Lcom/facebook/react/bridge/Promise;)V
    .locals 13
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    const-string v0, "getMinBufferSize="

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    monitor-enter p0

    .line 7
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_4

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    :try_start_1
    const-string v0, "voice_busy"

    .line 12
    .line 13
    const-string v1, "voice stream already running"

    .line 14
    .line 15
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 16
    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    :try_start_2
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    const-string v2, "android.permission.RECORD_AUDIO"

    .line 24
    .line 25
    invoke-virtual {v1, v2}, Landroid/content/Context;->checkSelfPermission(Ljava/lang/String;)I

    .line 26
    .line 27
    .line 28
    move-result v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_4

    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    :try_start_3
    const-string v0, "voice_permission_denied"

    .line 32
    .line 33
    const-string v1, "RECORD_AUDIO not granted"

    .line 34
    .line 35
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    const/16 v1, 0x10

    .line 40
    .line 41
    const/4 v2, 0x2

    .line 42
    const/16 v3, 0x3e80

    .line 43
    .line 44
    :try_start_4
    invoke-static {v3, v1, v2}, Landroid/media/AudioRecord;->getMinBufferSize(III)I

    .line 45
    .line 46
    .line 47
    move-result v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 48
    if-gtz v1, :cond_2

    .line 49
    .line 50
    :try_start_5
    const-string v2, "voice_init_failed"

    .line 51
    .line 52
    new-instance v3, Ljava/lang/StringBuilder;

    .line 53
    .line 54
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-interface {p1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_2
    const/16 v0, 0x640

    .line 69
    .line 70
    :try_start_6
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 71
    .line 72
    .line 73
    move-result v6
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 74
    :try_start_7
    new-instance v4, Landroid/media/AudioRecord;

    .line 75
    .line 76
    shl-int/lit8 v12, v6, 0x1

    .line 77
    .line 78
    const/4 v8, 0x1

    .line 79
    const/16 v9, 0x3e80

    .line 80
    .line 81
    const/16 v10, 0x10

    .line 82
    .line 83
    const/4 v11, 0x2

    .line 84
    move-object v7, v4

    .line 85
    invoke-direct/range {v7 .. v12}, Landroid/media/AudioRecord;-><init>(IIIII)V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_1
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 86
    .line 87
    .line 88
    :try_start_8
    invoke-virtual {v4}, Landroid/media/AudioRecord;->getState()I

    .line 89
    .line 90
    .line 91
    move-result v0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 92
    const/4 v1, 0x1

    .line 93
    if-eq v0, v1, :cond_3

    .line 94
    .line 95
    :try_start_9
    invoke-virtual {v4}, Landroid/media/AudioRecord;->release()V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_0

    .line 96
    .line 97
    .line 98
    :catchall_0
    :try_start_a
    const-string v0, "voice_init_failed"

    .line 99
    .line 100
    const-string v1, "AudioRecord not initialized"

    .line 101
    .line 102
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_1

    .line 103
    .line 104
    .line 105
    :goto_0
    monitor-exit p0

    .line 106
    return-void

    .line 107
    :catchall_1
    move-exception v0

    .line 108
    move-object p1, v0

    .line 109
    move-object v3, p0

    .line 110
    goto :goto_3

    .line 111
    :cond_3
    :try_start_b
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 112
    .line 113
    add-int/2addr v0, v1

    .line 114
    iput v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 115
    .line 116
    iget v5, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 117
    .line 118
    iput-object v4, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRecord:Landroid/media/AudioRecord;

    .line 119
    .line 120
    iput-boolean v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 121
    .line 122
    new-instance v0, Ljava/lang/Thread;

    .line 123
    .line 124
    new-instance v2, Lkc;
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 125
    .line 126
    const/4 v7, 0x0

    .line 127
    move-object v3, p0

    .line 128
    :try_start_c
    invoke-direct/range {v2 .. v7}, Lkc;-><init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;Ljava/lang/Object;IIB)V

    .line 129
    .line 130
    .line 131
    const-string p0, "dsh-voice-record"

    .line 132
    .line 133
    invoke-direct {v0, v2, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    iput-object v0, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamThread:Ljava/lang/Thread;
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 137
    .line 138
    const/4 p0, 0x0

    .line 139
    :try_start_d
    invoke-virtual {v4}, Landroid/media/AudioRecord;->startRecording()V
    :try_end_d
    .catch Ljava/lang/Exception; {:try_start_d .. :try_end_d} :catch_0
    .catchall {:try_start_d .. :try_end_d} :catchall_3

    .line 140
    .line 141
    .line 142
    :try_start_e
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 143
    .line 144
    .line 145
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 146
    .line 147
    .line 148
    goto :goto_1

    .line 149
    :catch_0
    move-exception v0

    .line 150
    const/4 v2, 0x0

    .line 151
    iput-boolean v2, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamRunning:Z

    .line 152
    .line 153
    iget v2, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 154
    .line 155
    add-int/2addr v2, v1

    .line 156
    iput v2, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamGeneration:I

    .line 157
    .line 158
    iput-object p0, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamThread:Ljava/lang/Thread;

    .line 159
    .line 160
    iput-object p0, v3, Lcom/dsh/mobile/AudioRecorderModule;->streamRecord:Landroid/media/AudioRecord;
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_3

    .line 161
    .line 162
    :try_start_f
    invoke-virtual {v4}, Landroid/media/AudioRecord;->release()V
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_2

    .line 163
    .line 164
    .line 165
    :catchall_2
    :try_start_10
    const-string p0, "voice_start_failed"

    .line 166
    .line 167
    invoke-interface {p1, p0, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 168
    .line 169
    .line 170
    goto :goto_1

    .line 171
    :catch_1
    move-exception v0

    .line 172
    move-object v3, p0

    .line 173
    move-object p0, v0

    .line 174
    const-string v0, "voice_init_failed"

    .line 175
    .line 176
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_3

    .line 177
    .line 178
    .line 179
    :goto_1
    monitor-exit v3

    .line 180
    return-void

    .line 181
    :catchall_3
    move-exception v0

    .line 182
    :goto_2
    move-object p1, v0

    .line 183
    goto :goto_3

    .line 184
    :catchall_4
    move-exception v0

    .line 185
    move-object v3, p0

    .line 186
    goto :goto_2

    .line 187
    :goto_3
    monitor-exit v3

    .line 188
    throw p1
.end method

.method public final stop(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->stop()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :catch_0
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    :try_start_1
    new-instance v1, Ljava/io/File;

    .line 17
    .line 18
    invoke-direct {v1, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/io/File;->delete()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    .line 24
    :catchall_0
    :cond_0
    :goto_0
    :try_start_2
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 25
    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    invoke-virtual {v0}, Landroid/media/MediaRecorder;->release()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 29
    .line 30
    .line 31
    :catchall_1
    :cond_1
    const/4 v0, 0x0

    .line 32
    iput-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->recorder:Landroid/media/MediaRecorder;

    .line 33
    .line 34
    iget-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 35
    .line 36
    if-nez v1, :cond_2

    .line 37
    .line 38
    const-string v1, ""

    .line 39
    .line 40
    :cond_2
    iput-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule;->path:Ljava/lang/String;

    .line 41
    .line 42
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final stopStream(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/AudioRecorderModule;->haltStream()V

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
