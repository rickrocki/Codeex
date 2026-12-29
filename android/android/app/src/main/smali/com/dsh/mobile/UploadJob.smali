.class public final Lcom/dsh/mobile/UploadJob;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/UploadJob$BeginResult;,
        Lcom/dsh/mobile/UploadJob$BinWindow;,
        Lcom/dsh/mobile/UploadJob$ChunkResult;,
        Lcom/dsh/mobile/UploadJob$Companion;,
        Lcom/dsh/mobile/UploadJob$FinishResult;,
        Lcom/dsh/mobile/UploadJob$FinishedUpload;,
        Lcom/dsh/mobile/UploadJob$Piece;,
        Lcom/dsh/mobile/UploadJob$SealedPost;
    }
.end annotation


# static fields
.field public static final BIN_CHUNK_FLOOR:I = 0x40000
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHUNK_ATTEMPTS:I = 0x3
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHUNK_FAST_CYCLE_MS:J = 0x258L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHUNK_RETRY_DELAY_MS:J = 0x1f4L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHUNK_SLOW_CYCLE_MS:J = 0x960L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOCK_SKEW:Ljava/lang/String; = "clock-skew"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final Companion:Lcom/dsh/mobile/UploadJob$Companion;

.field public static final MAX_BACKOFF_MS:J = 0x7530L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_STALLED_RETRIES:I = 0xf
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_WINDOW_PIECES:I = 0x8
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MIN_BACKOFF_MS:J = 0x3e8L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final PATH_BEGIN:Ljava/lang/String; = "/upload/begin"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final PATH_CHUNK:Ljava/lang/String; = "/upload/chunk"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final PATH_FINISH:Ljava/lang/String; = "/upload/finish"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final PIPELINE_WANT:I = 0x4
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final PROGRESS_MIN_INTERVAL_MS:J = 0x78L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final REPAIR_ROUNDS:I = 0x3
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final REPLAY:Ljava/lang/String; = "replay"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final WIRE_BIN:Ljava/lang/String; = "bin"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private volatile cancelled:Z

.field private final completion:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final config:Lcom/dsh/mobile/UploadConfig;

.field private final context:Landroid/content/Context;

.field private final finished:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private volatile forced:Lcom/dsh/mobile/UploadFailure;

.field private handle:Ljava/io/RandomAccessFile;

.field private final inFlight:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lvm;",
            ">;"
        }
    .end annotation
.end field

.field private keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

.field private lastReportAt:J

.field private volatile lastStatus:Ljava/lang/Integer;

.field private memory:[B

.field private volatile preferred:I

.field private final readLock:Ljava/lang/Object;

.field private reported:Z

.field private restarted:Z

.field private volatile sentBytes:J

.field private volatile skewMs:J

.field private stalledRetries:I

.field private volatile totalBytes:J

.field private volatile waiting:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/UploadJob$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/UploadJob$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/dsh/mobile/UploadConfig;Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lcom/dsh/mobile/UploadConfig;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/dsh/mobile/UploadJob;->completion:Lkotlin/jvm/functions/Function1;

    .line 15
    .line 16
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 17
    .line 18
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 19
    .line 20
    .line 21
    invoke-static {p1}, Ljava/util/Collections;->synchronizedSet(Ljava/util/Set;)Ljava/util/Set;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 29
    .line 30
    new-instance p1, Ljava/lang/Object;

    .line 31
    .line 32
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob;->readLock:Ljava/lang/Object;

    .line 36
    .line 37
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadConfig;->getClockSkewMs()J

    .line 38
    .line 39
    .line 40
    move-result-wide p1

    .line 41
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob;->skewMs:J

    .line 42
    .line 43
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 44
    .line 45
    const/4 p2, 0x0

    .line 46
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob;->finished:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 50
    .line 51
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Lcom/dsh/mobile/UploadConfig;Lkotlin/jvm/functions/Function1;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_0

    const/4 p3, 0x0

    .line 52
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/UploadJob;-><init>(Landroid/content/Context;Lcom/dsh/mobile/UploadConfig;Lkotlin/jvm/functions/Function1;)V

    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/UploadJob;->postBinChunk$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$cancelInFlight(Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->cancelInFlight()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$checkCancelled(Lcom/dsh/mobile/UploadJob;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getCompanion$p()Lcom/dsh/mobile/UploadJob$Companion;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getConfig$p(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getContext$p(Lcom/dsh/mobile/UploadJob;)Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$noteRetryProgress(Lcom/dsh/mobile/UploadJob;J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/UploadJob;->noteRetryProgress(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$postBinChunk(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;J[B)Lorg/json/JSONObject;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/UploadJob;->postBinChunk(Ljava/lang/String;J[B)Lorg/json/JSONObject;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$readChunk(Lcom/dsh/mobile/UploadJob;JI)[B
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/UploadJob;->readChunk(JI)[B

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$reportProgress(Lcom/dsh/mobile/UploadJob;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setSentBytes$p(Lcom/dsh/mobile/UploadJob;J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setWaiting$p(Lcom/dsh/mobile/UploadJob;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/UploadJob;->waiting:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$sleepCancellable(Lcom/dsh/mobile/UploadJob;J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/UploadJob;->sleepCancellable(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/UploadJob;->post$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final begin()Lcom/dsh/mobile/UploadJob$BeginResult;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v1, Lorg/json/JSONObject;

    .line 4
    .line 5
    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 6
    .line 7
    .line 8
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 9
    .line 10
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getName()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    const-string v3, "name"

    .line 15
    .line 16
    invoke-virtual {v1, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 17
    .line 18
    .line 19
    const-string v2, "size"

    .line 20
    .line 21
    iget-wide v3, v0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 22
    .line 23
    invoke-virtual {v1, v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 24
    .line 25
    .line 26
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 27
    .line 28
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getDestPath()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    if-eqz v2, :cond_0

    .line 33
    .line 34
    const-string v3, "destPath"

    .line 35
    .line 36
    invoke-virtual {v1, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 37
    .line 38
    .line 39
    :cond_0
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 40
    .line 41
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getSessionId()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    if-eqz v2, :cond_1

    .line 46
    .line 47
    const-string v3, "sessionId"

    .line 48
    .line 49
    invoke-virtual {v1, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 50
    .line 51
    .line 52
    :cond_1
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 53
    .line 54
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getEncrypted()Z

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    const-string v3, "pipeline"

    .line 59
    .line 60
    const/4 v4, 0x1

    .line 61
    const-string v5, "bin"

    .line 62
    .line 63
    const-string v6, "wire"

    .line 64
    .line 65
    if-eqz v2, :cond_2

    .line 66
    .line 67
    new-instance v2, Lorg/json/JSONObject;

    .line 68
    .line 69
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v2, v6, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 73
    .line 74
    .line 75
    const-string v7, "offset"

    .line 76
    .line 77
    invoke-virtual {v2, v7, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 78
    .line 79
    .line 80
    const/4 v7, 0x4

    .line 81
    invoke-virtual {v2, v3, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    const-string v7, "caps"

    .line 85
    .line 86
    invoke-virtual {v1, v7, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 87
    .line 88
    .line 89
    :cond_2
    invoke-virtual {v1}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    const-string v2, "/upload/begin"

    .line 97
    .line 98
    invoke-direct {v0, v2, v1}, Lcom/dsh/mobile/UploadJob;->post(Ljava/lang/String;Ljava/lang/String;)Lorg/json/JSONObject;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    const-string v2, "uploadId"

    .line 103
    .line 104
    invoke-virtual {v1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v8

    .line 108
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 112
    .line 113
    .line 114
    move-result v2

    .line 115
    if-eqz v2, :cond_4

    .line 116
    .line 117
    new-instance v7, Lcom/dsh/mobile/UploadJob$BeginResult;

    .line 118
    .line 119
    const-string v2, "chunkSize"

    .line 120
    .line 121
    const/4 v9, 0x0

    .line 122
    invoke-virtual {v1, v2, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 123
    .line 124
    .line 125
    move-result v2

    .line 126
    const-string v10, "maxChunkSize"

    .line 127
    .line 128
    invoke-virtual {v1, v10, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 129
    .line 130
    .line 131
    move-result v10

    .line 132
    invoke-virtual {v1, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v11

    .line 136
    invoke-static {v11, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v11

    .line 140
    invoke-virtual {v1, v3, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 141
    .line 142
    .line 143
    move-result v12

    .line 144
    const-string v3, "windowBytes"

    .line 145
    .line 146
    const-wide/16 v13, 0x0

    .line 147
    .line 148
    invoke-virtual {v1, v3, v13, v14}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 149
    .line 150
    .line 151
    move-result-wide v15

    .line 152
    invoke-virtual {v1, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v3

    .line 156
    invoke-static {v3, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    move-result v3

    .line 160
    if-nez v3, :cond_3

    .line 161
    .line 162
    const-string v3, "receivedBytes"

    .line 163
    .line 164
    invoke-direct {v0, v1, v3}, Lcom/dsh/mobile/UploadJob;->wholeNumber(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Long;

    .line 165
    .line 166
    .line 167
    move-result-object v0

    .line 168
    if-eqz v0, :cond_3

    .line 169
    .line 170
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 171
    .line 172
    .line 173
    move-result-wide v0

    .line 174
    cmp-long v0, v0, v13

    .line 175
    .line 176
    if-nez v0, :cond_3

    .line 177
    .line 178
    move-wide v13, v15

    .line 179
    move v15, v4

    .line 180
    :goto_0
    move v9, v2

    .line 181
    goto :goto_1

    .line 182
    :cond_3
    move-wide v13, v15

    .line 183
    move v15, v9

    .line 184
    goto :goto_0

    .line 185
    :goto_1
    invoke-direct/range {v7 .. v15}, Lcom/dsh/mobile/UploadJob$BeginResult;-><init>(Ljava/lang/String;IIZIJZ)V

    .line 186
    .line 187
    .line 188
    return-object v7

    .line 189
    :cond_4
    new-instance v8, Lcom/dsh/mobile/UploadFailure;

    .line 190
    .line 191
    const/16 v14, 0x18

    .line 192
    .line 193
    const/4 v15, 0x0

    .line 194
    const-string v9, "network"

    .line 195
    .line 196
    const-string v10, "\u5bbf\u4e3b\u6ca1\u6709\u56de uploadId"

    .line 197
    .line 198
    const/4 v11, 0x1

    .line 199
    const/4 v12, 0x0

    .line 200
    const/4 v13, 0x0

    .line 201
    invoke-direct/range {v8 .. v15}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 202
    .line 203
    .line 204
    throw v8
.end method

.method private final businessError(Lorg/json/JSONObject;Ljava/lang/String;)Lcom/dsh/mobile/UploadFailure;
    .locals 12

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    const-string v0, "error"

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object v0, p0

    .line 12
    :goto_0
    if-eqz v0, :cond_1

    .line 13
    .line 14
    const-string v1, "code"

    .line 15
    .line 16
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move-object v1, p0

    .line 22
    :goto_1
    if-nez v1, :cond_2

    .line 23
    .line 24
    const-string v1, ""

    .line 25
    .line 26
    :cond_2
    move-object v3, v1

    .line 27
    sget-object v1, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 28
    .line 29
    invoke-virtual {v1, p1}, Lcom/dsh/mobile/UploadJob$Companion;->messageOf(Lorg/json/JSONObject;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    if-nez p1, :cond_3

    .line 34
    .line 35
    move-object v6, p2

    .line 36
    goto :goto_2

    .line 37
    :cond_3
    move-object v6, p1

    .line 38
    :goto_2
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    sparse-switch p1, :sswitch_data_0

    .line 43
    .line 44
    .line 45
    goto/16 :goto_4

    .line 46
    .line 47
    :sswitch_0
    const-string p0, "wire-mismatch"

    .line 48
    .line 49
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    if-eqz p0, :cond_6

    .line 54
    .line 55
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 56
    .line 57
    const/16 v10, 0x18

    .line 58
    .line 59
    const/4 v11, 0x0

    .line 60
    const-string v5, "wire-mismatch"

    .line 61
    .line 62
    const/4 v7, 0x0

    .line 63
    const/4 v8, 0x0

    .line 64
    const/4 v9, 0x0

    .line 65
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 66
    .line 67
    .line 68
    return-object v4

    .line 69
    :sswitch_1
    const-string p0, "unknown-upload"

    .line 70
    .line 71
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    if-eqz p0, :cond_6

    .line 76
    .line 77
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 78
    .line 79
    const/16 v10, 0x10

    .line 80
    .line 81
    const/4 v11, 0x0

    .line 82
    const-string v5, "unknown-upload"

    .line 83
    .line 84
    const/4 v7, 0x0

    .line 85
    const/4 v8, 0x1

    .line 86
    const/4 v9, 0x0

    .line 87
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 88
    .line 89
    .line 90
    return-object v4

    .line 91
    :sswitch_2
    const-string p0, "too-large"

    .line 92
    .line 93
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    move-result p0

    .line 97
    if-eqz p0, :cond_6

    .line 98
    .line 99
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 100
    .line 101
    const/16 v10, 0x18

    .line 102
    .line 103
    const/4 v11, 0x0

    .line 104
    const-string v5, "too-large"

    .line 105
    .line 106
    const/4 v7, 0x0

    .line 107
    const/4 v8, 0x0

    .line 108
    const/4 v9, 0x0

    .line 109
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 110
    .line 111
    .line 112
    return-object v4

    .line 113
    :sswitch_3
    const-string p0, "bad-offset"

    .line 114
    .line 115
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result p0

    .line 119
    if-eqz p0, :cond_6

    .line 120
    .line 121
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 122
    .line 123
    const/16 v10, 0x18

    .line 124
    .line 125
    const/4 v11, 0x0

    .line 126
    const-string v5, "bad-offset"

    .line 127
    .line 128
    const/4 v7, 0x0

    .line 129
    const/4 v8, 0x0

    .line 130
    const/4 v9, 0x0

    .line 131
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 132
    .line 133
    .line 134
    return-object v4

    .line 135
    :sswitch_4
    const-string p0, "e2ee-decrypt-failed"

    .line 136
    .line 137
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result p0

    .line 141
    if-nez p0, :cond_5

    .line 142
    .line 143
    goto/16 :goto_4

    .line 144
    .line 145
    :sswitch_5
    const-string p0, "not-a-directory"

    .line 146
    .line 147
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p0

    .line 151
    if-nez p0, :cond_5

    .line 152
    .line 153
    goto/16 :goto_4

    .line 154
    .line 155
    :sswitch_6
    const-string p0, "e2ee-bad-signature"

    .line 156
    .line 157
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    move-result p0

    .line 161
    if-nez p0, :cond_5

    .line 162
    .line 163
    goto/16 :goto_4

    .line 164
    .line 165
    :sswitch_7
    const-string p0, "e2ee-replay"

    .line 166
    .line 167
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    move-result p0

    .line 171
    if-eqz p0, :cond_6

    .line 172
    .line 173
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 174
    .line 175
    const/16 v10, 0x18

    .line 176
    .line 177
    const/4 v11, 0x0

    .line 178
    const-string v5, "replay"

    .line 179
    .line 180
    const/4 v7, 0x0

    .line 181
    const/4 v8, 0x0

    .line 182
    const/4 v9, 0x0

    .line 183
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 184
    .line 185
    .line 186
    return-object v4

    .line 187
    :sswitch_8
    const-string p0, "bad-request"

    .line 188
    .line 189
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 190
    .line 191
    .line 192
    move-result p0

    .line 193
    if-nez p0, :cond_5

    .line 194
    .line 195
    goto/16 :goto_4

    .line 196
    .line 197
    :sswitch_9
    const-string p1, "incomplete"

    .line 198
    .line 199
    invoke-virtual {v3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 200
    .line 201
    .line 202
    move-result p1

    .line 203
    if-eqz p1, :cond_6

    .line 204
    .line 205
    if-eqz v0, :cond_4

    .line 206
    .line 207
    const-string p1, "received"

    .line 208
    .line 209
    const-wide/16 v1, -0x1

    .line 210
    .line 211
    invoke-virtual {v0, p1, v1, v2}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 212
    .line 213
    .line 214
    move-result-wide p1

    .line 215
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 216
    .line 217
    .line 218
    move-result-object p1

    .line 219
    invoke-virtual {p1}, Ljava/lang/Number;->longValue()J

    .line 220
    .line 221
    .line 222
    move-result-wide v0

    .line 223
    const-wide/16 v2, 0x0

    .line 224
    .line 225
    cmp-long p2, v0, v2

    .line 226
    .line 227
    if-ltz p2, :cond_4

    .line 228
    .line 229
    move-object v9, p1

    .line 230
    goto :goto_3

    .line 231
    :cond_4
    move-object v9, p0

    .line 232
    :goto_3
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 233
    .line 234
    const-string v5, "incomplete"

    .line 235
    .line 236
    const/4 v7, 0x0

    .line 237
    const/4 v8, 0x0

    .line 238
    const/16 v10, 0x8

    .line 239
    .line 240
    const/4 v11, 0x0

    .line 241
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 242
    .line 243
    .line 244
    return-object v4

    .line 245
    :sswitch_a
    const-string p0, "outside-allowed"

    .line 246
    .line 247
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 248
    .line 249
    .line 250
    move-result p0

    .line 251
    if-nez p0, :cond_5

    .line 252
    .line 253
    goto :goto_4

    .line 254
    :sswitch_b
    const-string p0, "e2ee-required"

    .line 255
    .line 256
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    move-result p0

    .line 260
    if-eqz p0, :cond_6

    .line 261
    .line 262
    :cond_5
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 263
    .line 264
    const/16 v8, 0x18

    .line 265
    .line 266
    const/4 v9, 0x0

    .line 267
    const/4 v5, 0x0

    .line 268
    move-object v4, v6

    .line 269
    const/4 v6, 0x0

    .line 270
    const/4 v7, 0x0

    .line 271
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 272
    .line 273
    .line 274
    return-object v2

    .line 275
    :sswitch_c
    const-string p0, "out-of-order"

    .line 276
    .line 277
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 278
    .line 279
    .line 280
    move-result p0

    .line 281
    if-eqz p0, :cond_6

    .line 282
    .line 283
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 284
    .line 285
    const/16 v10, 0x10

    .line 286
    .line 287
    const/4 v11, 0x0

    .line 288
    const-string v5, "out-of-order"

    .line 289
    .line 290
    const/4 v7, 0x0

    .line 291
    const/4 v8, 0x1

    .line 292
    const/4 v9, 0x0

    .line 293
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 294
    .line 295
    .line 296
    return-object v4

    .line 297
    :sswitch_d
    const-string p0, "window-exceeded"

    .line 298
    .line 299
    invoke-virtual {v3, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 300
    .line 301
    .line 302
    move-result p0

    .line 303
    if-nez p0, :cond_8

    .line 304
    .line 305
    :cond_6
    :goto_4
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 306
    .line 307
    .line 308
    move-result p0

    .line 309
    if-nez p0, :cond_7

    .line 310
    .line 311
    const-string v3, "rejected"

    .line 312
    .line 313
    :cond_7
    move-object v5, v3

    .line 314
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 315
    .line 316
    const/4 v7, 0x0

    .line 317
    const/4 v8, 0x0

    .line 318
    const/4 v9, 0x0

    .line 319
    const/16 v10, 0x18

    .line 320
    .line 321
    const/4 v11, 0x0

    .line 322
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 323
    .line 324
    .line 325
    return-object v4

    .line 326
    :cond_8
    new-instance v4, Lcom/dsh/mobile/UploadFailure;

    .line 327
    .line 328
    const/16 v10, 0x18

    .line 329
    .line 330
    const/4 v11, 0x0

    .line 331
    const-string v5, "window-exceeded"

    .line 332
    .line 333
    const/4 v7, 0x1

    .line 334
    const/4 v8, 0x0

    .line 335
    const/4 v9, 0x0

    .line 336
    invoke-direct/range {v4 .. v11}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 337
    .line 338
    .line 339
    return-object v4

    .line 340
    nop

    .line 341
    :sswitch_data_0
    .sparse-switch
        -0x7592f770 -> :sswitch_d
        -0x6aab2889 -> :sswitch_c
        -0x4dcf4c61 -> :sswitch_b
        -0x3d935a80 -> :sswitch_a
        -0x3c33b6a2 -> :sswitch_9
        -0x2008339 -> :sswitch_8
        0x42dcfe7 -> :sswitch_7
        0x789ecf0 -> :sswitch_6
        0x1b3bd407 -> :sswitch_5
        0x2876c47d -> :sswitch_4
        0x55b0b35b -> :sswitch_3
        0x7c624182 -> :sswitch_2
        0x7d1444e4 -> :sswitch_1
        0x7d572a16 -> :sswitch_0
    .end sparse-switch
.end method

.method public static synthetic c(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadJob$FinishedUpload;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/UploadJob;->run$lambda$0(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final cancelInFlight()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 5
    .line 6
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    monitor-exit v0

    .line 11
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, Lvm;

    .line 26
    .line 27
    check-cast v0, Ljb2;

    .line 28
    .line 29
    invoke-virtual {v0}, Ljb2;->c()V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    return-void

    .line 34
    :catchall_0
    move-exception p0

    .line 35
    monitor-exit v0

    .line 36
    throw p0
.end method

.method private final candidateOrder()Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getCandidates()Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v1, Lof1;

    .line 11
    .line 12
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v2, 0x1

    .line 17
    sub-int/2addr v0, v2

    .line 18
    const/4 v3, 0x0

    .line 19
    invoke-direct {v1, v3, v0, v2}, Lmf1;-><init>(III)V

    .line 20
    .line 21
    .line 22
    invoke-static {v1}, Lp20;->Y(Ljava/lang/Iterable;)Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    iget v1, p0, Lcom/dsh/mobile/UploadJob;->preferred:I

    .line 27
    .line 28
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    move-object v2, v0

    .line 33
    check-cast v2, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_0

    .line 40
    .line 41
    iget v1, p0, Lcom/dsh/mobile/UploadJob;->preferred:I

    .line 42
    .line 43
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    iget p0, p0, Lcom/dsh/mobile/UploadJob;->preferred:I

    .line 51
    .line 52
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-virtual {v2, v3, p0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    :cond_0
    return-object v0
.end method

.method private final checkCancelled()V
    .locals 8

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadJob;->cancelled:Z

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Thread;->isInterrupted()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 17
    .line 18
    const/16 v6, 0x18

    .line 19
    .line 20
    const/4 v7, 0x0

    .line 21
    const-string v1, "cancelled"

    .line 22
    .line 23
    const-string v2, "\u5df2\u53d6\u6d88"

    .line 24
    .line 25
    const/4 v3, 0x0

    .line 26
    const/4 v4, 0x0

    .line 27
    const/4 v5, 0x0

    .line 28
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 29
    .line 30
    .line 31
    throw v0
.end method

.method private final close()V
    .locals 1

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->handle:Ljava/io/RandomAccessFile;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/io/RandomAccessFile;->close()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 6
    .line 7
    .line 8
    :catchall_0
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/dsh/mobile/UploadJob;->handle:Ljava/io/RandomAccessFile;

    .line 10
    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/UploadJob;->memory:[B

    .line 12
    .line 13
    return-void
.end method

.method private final decode(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)Lorg/json/JSONObject;
    .locals 9

    .line 1
    const/4 v8, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object v8

    .line 5
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 6
    .line 7
    if-eqz v1, :cond_3

    .line 8
    .line 9
    const-string v0, "v"

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    invoke-virtual {p1, v0, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v3, 0x2

    .line 17
    if-ne v0, v3, :cond_2

    .line 18
    .line 19
    const-string v0, "c"

    .line 20
    .line 21
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-lez v0, :cond_2

    .line 33
    .line 34
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 35
    .line 36
    const-string v3, "POST"

    .line 37
    .line 38
    move-object v2, p1

    .line 39
    move-object v4, p3

    .line 40
    move-wide v5, p4

    .line 41
    move-object v7, p6

    .line 42
    invoke-virtual/range {v0 .. v7}, Lcom/dsh/mobile/DeviceEnvelope;->open(Lcom/dsh/mobile/DeviceEnvelope$Keys;Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)[B

    .line 43
    .line 44
    .line 45
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 46
    :try_start_1
    new-instance v1, Lorg/json/JSONObject;

    .line 47
    .line 48
    new-instance v2, Ljava/lang/String;

    .line 49
    .line 50
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 51
    .line 52
    invoke-direct {v2, v0, v3}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 53
    .line 54
    .line 55
    invoke-direct {v1, v2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 56
    .line 57
    .line 58
    goto :goto_0

    .line 59
    :catchall_0
    move-exception v0

    .line 60
    new-instance v1, Lye2;

    .line 61
    .line 62
    invoke-direct {v1, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 63
    .line 64
    .line 65
    :goto_0
    instance-of v0, v1, Lye2;

    .line 66
    .line 67
    if-nez v0, :cond_1

    .line 68
    .line 69
    move-object v8, v1

    .line 70
    :cond_1
    check-cast v8, Lorg/json/JSONObject;

    .line 71
    .line 72
    return-object v8

    .line 73
    :catchall_1
    move-exception v0

    .line 74
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 75
    .line 76
    sget-object v2, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 77
    .line 78
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    const-string v2, "\u54cd\u5e94\u89e3\u4e0d\u5f00\uff1a"

    .line 83
    .line 84
    invoke-static {v2, v0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    const/16 v7, 0x18

    .line 89
    .line 90
    const/4 v8, 0x0

    .line 91
    const-string v2, "e2ee-decrypt-failed"

    .line 92
    .line 93
    const/4 v4, 0x0

    .line 94
    const/4 v5, 0x0

    .line 95
    const/4 v6, 0x0

    .line 96
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 97
    .line 98
    .line 99
    throw v1

    .line 100
    :cond_2
    const-string v0, "2"

    .line 101
    .line 102
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-nez v0, :cond_4

    .line 107
    .line 108
    :cond_3
    return-object p1

    .line 109
    :cond_4
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 110
    .line 111
    const/16 v7, 0x18

    .line 112
    .line 113
    const/4 v8, 0x0

    .line 114
    const-string v2, "e2ee-bad-envelope"

    .line 115
    .line 116
    const-string v3, "\u54cd\u5e94\u4e0d\u662f\u534f\u8bae v2 \u7684\u4fe1\u5c01"

    .line 117
    .line 118
    const/4 v4, 0x0

    .line 119
    const/4 v5, 0x0

    .line 120
    const/4 v6, 0x0

    .line 121
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 122
    .line 123
    .line 124
    throw v1
.end method

.method private final exchange(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/UploadJob$SealedPost;)Lorg/json/JSONObject;
    .locals 27

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v8, "\n"

    .line 4
    .line 5
    const-string v9, "POST "

    .line 6
    .line 7
    invoke-direct {v1}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 8
    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    iput-object v2, v1, Lcom/dsh/mobile/UploadJob;->lastStatus:Ljava/lang/Integer;

    .line 12
    .line 13
    const/4 v10, 0x1

    .line 14
    new-array v0, v10, [C

    .line 15
    .line 16
    const/16 v3, 0x2f

    .line 17
    .line 18
    const/4 v4, 0x0

    .line 19
    aput-char v3, v0, v4

    .line 20
    .line 21
    move-object/from16 v3, p2

    .line 22
    .line 23
    invoke-static {v3, v0}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    move-object/from16 v3, p1

    .line 28
    .line 29
    invoke-static {v0, v3}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v11

    .line 33
    new-instance v0, Led2;

    .line 34
    .line 35
    invoke-direct {v0}, Led2;-><init>()V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, v11}, Led2;->g(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    sget-object v5, Lld2;->Companion:Lkd2;

    .line 42
    .line 43
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/UploadJob$SealedPost;->getPayload()[B

    .line 44
    .line 45
    .line 46
    move-result-object v6

    .line 47
    sget-object v7, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 48
    .line 49
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/UploadJob$SealedPost;->getContentType()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v7

    .line 53
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    :try_start_0
    invoke-static {v7}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 57
    .line 58
    .line 59
    move-result-object v7
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 60
    goto :goto_0

    .line 61
    :catch_0
    move-object v7, v2

    .line 62
    :goto_0
    const/4 v12, 0x6

    .line 63
    invoke-static {v5, v6, v7, v4, v12}, Lkd2;->d(Lkd2;[BLhq1;II)Ljd2;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    const-string v6, "POST"

    .line 68
    .line 69
    invoke-virtual {v0, v6, v5}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/UploadJob$SealedPost;->getHeaders()Ljava/util/Map;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    invoke-interface {v5}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 77
    .line 78
    .line 79
    move-result-object v5

    .line 80
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 81
    .line 82
    .line 83
    move-result-object v5

    .line 84
    :cond_0
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    if-eqz v6, :cond_4

    .line 89
    .line 90
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v6

    .line 94
    check-cast v6, Ljava/util/Map$Entry;

    .line 95
    .line 96
    invoke-interface {v6}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v7

    .line 100
    check-cast v7, Ljava/lang/String;

    .line 101
    .line 102
    invoke-interface {v6}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v6

    .line 106
    check-cast v6, Ljava/lang/String;

    .line 107
    .line 108
    sget-object v12, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 109
    .line 110
    invoke-virtual {v7, v12}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v12

    .line 114
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v12}, Ljava/lang/String;->hashCode()I

    .line 118
    .line 119
    .line 120
    move-result v13

    .line 121
    const v14, -0x4384d946

    .line 122
    .line 123
    .line 124
    if-eq v13, v14, :cond_2

    .line 125
    .line 126
    const v14, -0x2e3b8122

    .line 127
    .line 128
    .line 129
    if-eq v13, v14, :cond_1

    .line 130
    .line 131
    const v14, 0x30f5a8

    .line 132
    .line 133
    .line 134
    if-ne v13, v14, :cond_3

    .line 135
    .line 136
    const-string v13, "host"

    .line 137
    .line 138
    invoke-virtual {v12, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v12

    .line 142
    if-nez v12, :cond_0

    .line 143
    .line 144
    goto :goto_2

    .line 145
    :cond_1
    const-string v13, "connection"

    .line 146
    .line 147
    invoke-virtual {v12, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v12

    .line 151
    if-eqz v12, :cond_3

    .line 152
    .line 153
    goto :goto_1

    .line 154
    :cond_2
    const-string v13, "content-length"

    .line 155
    .line 156
    invoke-virtual {v12, v13}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    move-result v12

    .line 160
    if-nez v12, :cond_0

    .line 161
    .line 162
    :cond_3
    :goto_2
    invoke-virtual {v0, v7, v6}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    goto :goto_1

    .line 166
    :cond_4
    sget-object v5, Lcom/dsh/mobile/DSHUploadService;->Companion:Lcom/dsh/mobile/DSHUploadService$Companion;

    .line 167
    .line 168
    invoke-virtual {v5}, Lcom/dsh/mobile/DSHUploadService$Companion;->httpClient$com_dsh_mobile_app_directRelease()Loy1;

    .line 169
    .line 170
    .line 171
    move-result-object v5

    .line 172
    invoke-virtual {v0}, Led2;->b()Lgd2;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 177
    .line 178
    .line 179
    new-instance v12, Ljb2;

    .line 180
    .line 181
    invoke-direct {v12, v5, v0, v4}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 182
    .line 183
    .line 184
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 185
    .line 186
    invoke-interface {v0, v12}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    :try_start_1
    invoke-direct {v1}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 190
    .line 191
    .line 192
    invoke-virtual {v12}, Ljb2;->e()Lqe2;

    .line 193
    .line 194
    .line 195
    move-result-object v13
    :try_end_1
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_1 .. :try_end_1} :catch_2
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 196
    :try_start_2
    iget-object v0, v13, Lqe2;->d0:Lte2;

    .line 197
    .line 198
    if-eqz v0, :cond_5

    .line 199
    .line 200
    invoke-virtual {v0}, Lte2;->string()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 204
    goto :goto_3

    .line 205
    :cond_5
    move-object v0, v2

    .line 206
    :goto_3
    const-string v4, ""

    .line 207
    .line 208
    if-nez v0, :cond_6

    .line 209
    .line 210
    move-object v0, v4

    .line 211
    :cond_6
    :try_start_3
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 212
    .line 213
    .line 214
    move-result v5
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 215
    if-lez v5, :cond_8

    .line 216
    .line 217
    :try_start_4
    new-instance v5, Lorg/json/JSONObject;

    .line 218
    .line 219
    invoke-direct {v5, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 220
    .line 221
    .line 222
    goto :goto_4

    .line 223
    :catchall_0
    move-exception v0

    .line 224
    :try_start_5
    new-instance v5, Lye2;

    .line 225
    .line 226
    invoke-direct {v5, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 227
    .line 228
    .line 229
    :goto_4
    instance-of v0, v5, Lye2;

    .line 230
    .line 231
    if-eqz v0, :cond_7

    .line 232
    .line 233
    move-object v5, v2

    .line 234
    :cond_7
    check-cast v5, Lorg/json/JSONObject;

    .line 235
    .line 236
    goto :goto_5

    .line 237
    :cond_8
    move-object v5, v2

    .line 238
    :goto_5
    iget v0, v13, Lqe2;->a0:I

    .line 239
    .line 240
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 241
    .line 242
    .line 243
    move-result-object v6

    .line 244
    iput-object v6, v1, Lcom/dsh/mobile/UploadJob;->lastStatus:Ljava/lang/Integer;

    .line 245
    .line 246
    sget-object v6, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 247
    .line 248
    invoke-virtual {v6, v5}, Lcom/dsh/mobile/UploadJob$Companion;->messageOf(Lorg/json/JSONObject;)Ljava/lang/String;

    .line 249
    .line 250
    .line 251
    move-result-object v14
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 252
    const/16 v6, 0x190

    .line 253
    .line 254
    const-string v7, "code"

    .line 255
    .line 256
    const-string v15, "error"

    .line 257
    .line 258
    if-ne v0, v6, :cond_d

    .line 259
    .line 260
    if-eqz v5, :cond_9

    .line 261
    .line 262
    :try_start_6
    invoke-virtual {v5, v15}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 263
    .line 264
    .line 265
    move-result-object v6

    .line 266
    if-eqz v6, :cond_9

    .line 267
    .line 268
    invoke-virtual {v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 269
    .line 270
    .line 271
    move-result-object v6

    .line 272
    goto :goto_6

    .line 273
    :cond_9
    move-object v6, v2

    .line 274
    :goto_6
    const-string v2, "e2ee-clock-skew"

    .line 275
    .line 276
    invoke-static {v6, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 277
    .line 278
    .line 279
    move-result v2

    .line 280
    if-eqz v2, :cond_d

    .line 281
    .line 282
    invoke-virtual {v5, v15}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    const-wide/16 v2, 0x0

    .line 287
    .line 288
    if-eqz v0, :cond_a

    .line 289
    .line 290
    const-string v4, "serverTime"

    .line 291
    .line 292
    invoke-virtual {v0, v4, v2, v3}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 293
    .line 294
    .line 295
    move-result-wide v4

    .line 296
    goto :goto_7

    .line 297
    :cond_a
    move-wide v4, v2

    .line 298
    :goto_7
    cmp-long v0, v4, v2

    .line 299
    .line 300
    if-lez v0, :cond_b

    .line 301
    .line 302
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 303
    .line 304
    .line 305
    move-result-wide v2

    .line 306
    sub-long/2addr v2, v4

    .line 307
    iput-wide v2, v1, Lcom/dsh/mobile/UploadJob;->skewMs:J

    .line 308
    .line 309
    :cond_b
    move-object/from16 v17, v14

    .line 310
    .line 311
    new-instance v14, Lcom/dsh/mobile/UploadFailure;

    .line 312
    .line 313
    const-string v15, "clock-skew"

    .line 314
    .line 315
    if-nez v17, :cond_c

    .line 316
    .line 317
    const-string v0, "\u65f6\u949f\u504f\u79fb\u8fc7\u5927"

    .line 318
    .line 319
    move-object/from16 v16, v0

    .line 320
    .line 321
    goto :goto_8

    .line 322
    :cond_c
    move-object/from16 v16, v17

    .line 323
    .line 324
    :goto_8
    const/16 v20, 0x18

    .line 325
    .line 326
    const/16 v21, 0x0

    .line 327
    .line 328
    const/16 v17, 0x0

    .line 329
    .line 330
    const/16 v18, 0x0

    .line 331
    .line 332
    const/16 v19, 0x0

    .line 333
    .line 334
    invoke-direct/range {v14 .. v21}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 335
    .line 336
    .line 337
    throw v14

    .line 338
    :cond_d
    move-object/from16 v17, v14

    .line 339
    .line 340
    if-eqz v5, :cond_e

    .line 341
    .line 342
    invoke-virtual {v5, v15}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 343
    .line 344
    .line 345
    move-result-object v2

    .line 346
    if-eqz v2, :cond_e

    .line 347
    .line 348
    invoke-virtual {v2, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 349
    .line 350
    .line 351
    move-result-object v2

    .line 352
    goto :goto_9

    .line 353
    :cond_e
    const/4 v2, 0x0

    .line 354
    :goto_9
    if-eqz v2, :cond_f

    .line 355
    .line 356
    move-object v4, v2

    .line 357
    :cond_f
    invoke-direct {v1, v0, v4}, Lcom/dsh/mobile/UploadJob;->uploadAuthRejected(ILjava/lang/String;)Z

    .line 358
    .line 359
    .line 360
    move-result v2
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 361
    const-string v14, "HTTP "

    .line 362
    .line 363
    if-eqz v2, :cond_11

    .line 364
    .line 365
    :try_start_7
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 366
    .line 367
    const-string v19, "denied"

    .line 368
    .line 369
    if-nez v17, :cond_10

    .line 370
    .line 371
    new-instance v2, Ljava/lang/StringBuilder;

    .line 372
    .line 373
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 374
    .line 375
    .line 376
    invoke-virtual {v2, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 377
    .line 378
    .line 379
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 380
    .line 381
    .line 382
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 383
    .line 384
    .line 385
    move-result-object v14

    .line 386
    move-object/from16 v20, v14

    .line 387
    .line 388
    goto :goto_a

    .line 389
    :cond_10
    move-object/from16 v20, v17

    .line 390
    .line 391
    :goto_a
    const/16 v24, 0x18

    .line 392
    .line 393
    const/16 v25, 0x0

    .line 394
    .line 395
    const/16 v21, 0x0

    .line 396
    .line 397
    const/16 v22, 0x0

    .line 398
    .line 399
    const/16 v23, 0x0

    .line 400
    .line 401
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 402
    .line 403
    .line 404
    throw v18

    .line 405
    :cond_11
    const/16 v2, 0x19d

    .line 406
    .line 407
    if-ne v0, v2, :cond_13

    .line 408
    .line 409
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 410
    .line 411
    const-string v19, "too-large"

    .line 412
    .line 413
    if-nez v17, :cond_12

    .line 414
    .line 415
    const-string v14, "\u5206\u7247\u8fc7\u5927"

    .line 416
    .line 417
    move-object/from16 v20, v14

    .line 418
    .line 419
    goto :goto_b

    .line 420
    :cond_12
    move-object/from16 v20, v17

    .line 421
    .line 422
    :goto_b
    const/16 v24, 0x18

    .line 423
    .line 424
    const/16 v25, 0x0

    .line 425
    .line 426
    const/16 v21, 0x0

    .line 427
    .line 428
    const/16 v22, 0x0

    .line 429
    .line 430
    const/16 v23, 0x0

    .line 431
    .line 432
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 433
    .line 434
    .line 435
    throw v18

    .line 436
    :cond_13
    const/16 v2, 0x198

    .line 437
    .line 438
    if-ne v0, v2, :cond_15

    .line 439
    .line 440
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 441
    .line 442
    const-string v19, "timeout"

    .line 443
    .line 444
    if-nez v17, :cond_14

    .line 445
    .line 446
    const-string v14, "HTTP 408"

    .line 447
    .line 448
    move-object/from16 v20, v14

    .line 449
    .line 450
    goto :goto_c

    .line 451
    :cond_14
    move-object/from16 v20, v17

    .line 452
    .line 453
    :goto_c
    const/16 v24, 0x18

    .line 454
    .line 455
    const/16 v25, 0x0

    .line 456
    .line 457
    const/16 v21, 0x1

    .line 458
    .line 459
    const/16 v22, 0x0

    .line 460
    .line 461
    const/16 v23, 0x0

    .line 462
    .line 463
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 464
    .line 465
    .line 466
    throw v18

    .line 467
    :cond_15
    const/16 v2, 0x1ad

    .line 468
    .line 469
    if-ne v0, v2, :cond_17

    .line 470
    .line 471
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 472
    .line 473
    const-string v19, "network"

    .line 474
    .line 475
    if-nez v17, :cond_16

    .line 476
    .line 477
    const-string v14, "HTTP 429"

    .line 478
    .line 479
    move-object/from16 v20, v14

    .line 480
    .line 481
    goto :goto_d

    .line 482
    :cond_16
    move-object/from16 v20, v17

    .line 483
    .line 484
    :goto_d
    const/16 v24, 0x18

    .line 485
    .line 486
    const/16 v25, 0x0

    .line 487
    .line 488
    const/16 v21, 0x1

    .line 489
    .line 490
    const/16 v22, 0x0

    .line 491
    .line 492
    const/16 v23, 0x0

    .line 493
    .line 494
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 495
    .line 496
    .line 497
    throw v18

    .line 498
    :cond_17
    const/16 v2, 0x1f7

    .line 499
    .line 500
    if-ne v0, v2, :cond_19

    .line 501
    .line 502
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 503
    .line 504
    const-string v19, "network"

    .line 505
    .line 506
    if-nez v17, :cond_18

    .line 507
    .line 508
    const-string v14, "HTTP 503"

    .line 509
    .line 510
    move-object/from16 v20, v14

    .line 511
    .line 512
    goto :goto_e

    .line 513
    :cond_18
    move-object/from16 v20, v17

    .line 514
    .line 515
    :goto_e
    const/16 v24, 0x18

    .line 516
    .line 517
    const/16 v25, 0x0

    .line 518
    .line 519
    const/16 v21, 0x1

    .line 520
    .line 521
    const/16 v22, 0x0

    .line 522
    .line 523
    const/16 v23, 0x0

    .line 524
    .line 525
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 526
    .line 527
    .line 528
    throw v18

    .line 529
    :cond_19
    const/16 v2, 0x1f4

    .line 530
    .line 531
    if-lt v0, v2, :cond_1b

    .line 532
    .line 533
    new-instance v18, Lcom/dsh/mobile/UploadFailure;

    .line 534
    .line 535
    const-string v19, "network"

    .line 536
    .line 537
    if-nez v17, :cond_1a

    .line 538
    .line 539
    new-instance v2, Ljava/lang/StringBuilder;

    .line 540
    .line 541
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 542
    .line 543
    .line 544
    invoke-virtual {v2, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 545
    .line 546
    .line 547
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 548
    .line 549
    .line 550
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 551
    .line 552
    .line 553
    move-result-object v14

    .line 554
    move-object/from16 v20, v14

    .line 555
    .line 556
    goto :goto_f

    .line 557
    :cond_1a
    move-object/from16 v20, v17

    .line 558
    .line 559
    :goto_f
    const/16 v24, 0x18

    .line 560
    .line 561
    const/16 v25, 0x0

    .line 562
    .line 563
    const/16 v21, 0x1

    .line 564
    .line 565
    const/16 v22, 0x0

    .line 566
    .line 567
    const/16 v23, 0x0

    .line 568
    .line 569
    invoke-direct/range {v18 .. v25}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 570
    .line 571
    .line 572
    throw v18

    .line 573
    :cond_1b
    const-string v2, "X-Dsh-Proto"

    .line 574
    .line 575
    iget-object v4, v13, Lqe2;->c0:Lh31;

    .line 576
    .line 577
    invoke-virtual {v4, v2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 578
    .line 579
    .line 580
    move-result-object v2

    .line 581
    if-eqz v2, :cond_1c

    .line 582
    .line 583
    :goto_10
    move-object v4, v5

    .line 584
    goto :goto_11

    .line 585
    :cond_1c
    const/4 v2, 0x0

    .line 586
    goto :goto_10

    .line 587
    :goto_11
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/UploadJob$SealedPost;->getTs()J

    .line 588
    .line 589
    .line 590
    move-result-wide v5

    .line 591
    invoke-virtual/range {p3 .. p3}, Lcom/dsh/mobile/UploadJob$SealedPost;->getNonce()Ljava/lang/String;

    .line 592
    .line 593
    .line 594
    move-result-object v7

    .line 595
    move-object/from16 v26, v3

    .line 596
    .line 597
    move-object v3, v2

    .line 598
    move-object v2, v4

    .line 599
    move-object/from16 v4, v26

    .line 600
    .line 601
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/UploadJob;->decode(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)Lorg/json/JSONObject;

    .line 602
    .line 603
    .line 604
    move-result-object v2

    .line 605
    invoke-virtual {v13}, Lqe2;->e()Z

    .line 606
    .line 607
    .line 608
    move-result v3

    .line 609
    if-nez v3, :cond_1e

    .line 610
    .line 611
    if-nez v17, :cond_1d

    .line 612
    .line 613
    new-instance v3, Ljava/lang/StringBuilder;

    .line 614
    .line 615
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 616
    .line 617
    .line 618
    invoke-virtual {v3, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 619
    .line 620
    .line 621
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 622
    .line 623
    .line 624
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 625
    .line 626
    .line 627
    move-result-object v14

    .line 628
    goto :goto_12

    .line 629
    :cond_1d
    move-object/from16 v14, v17

    .line 630
    .line 631
    :goto_12
    invoke-direct {v1, v2, v14}, Lcom/dsh/mobile/UploadJob;->businessError(Lorg/json/JSONObject;Ljava/lang/String;)Lcom/dsh/mobile/UploadFailure;

    .line 632
    .line 633
    .line 634
    move-result-object v0

    .line 635
    throw v0

    .line 636
    :cond_1e
    if-eqz v2, :cond_21

    .line 637
    .line 638
    const-string v0, "ok"

    .line 639
    .line 640
    invoke-virtual {v2, v0, v10}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 641
    .line 642
    .line 643
    move-result v0

    .line 644
    if-nez v0, :cond_20

    .line 645
    .line 646
    if-nez v17, :cond_1f

    .line 647
    .line 648
    const-string v14, "\u5bbf\u4e3b\u62d2\u7edd\u4e86\u8fd9\u6b21\u8bf7\u6c42"

    .line 649
    .line 650
    goto :goto_13

    .line 651
    :cond_1f
    move-object/from16 v14, v17

    .line 652
    .line 653
    :goto_13
    invoke-direct {v1, v2, v14}, Lcom/dsh/mobile/UploadJob;->businessError(Lorg/json/JSONObject;Ljava/lang/String;)Lcom/dsh/mobile/UploadFailure;

    .line 654
    .line 655
    .line 656
    move-result-object v0

    .line 657
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 658
    :cond_20
    :try_start_8
    invoke-virtual {v13}, Lqe2;->close()V
    :try_end_8
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_8 .. :try_end_8} :catch_2
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_1
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 659
    .line 660
    .line 661
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 662
    .line 663
    invoke-interface {v0, v12}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 664
    .line 665
    .line 666
    return-object v2

    .line 667
    :cond_21
    :try_start_9
    new-instance v14, Lcom/dsh/mobile/UploadFailure;

    .line 668
    .line 669
    const-string v15, "denied"

    .line 670
    .line 671
    const-string v16, "\u5bbf\u4e3b\u56de\u4e86\u7a7a\u54cd\u5e94"

    .line 672
    .line 673
    const/16 v20, 0x18

    .line 674
    .line 675
    const/16 v21, 0x0

    .line 676
    .line 677
    const/16 v17, 0x0

    .line 678
    .line 679
    const/16 v18, 0x0

    .line 680
    .line 681
    const/16 v19, 0x0

    .line 682
    .line 683
    invoke-direct/range {v14 .. v21}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 684
    .line 685
    .line 686
    throw v14
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 687
    :goto_14
    move-object v2, v0

    .line 688
    goto :goto_15

    .line 689
    :catchall_1
    move-exception v0

    .line 690
    goto :goto_14

    .line 691
    :goto_15
    :try_start_a
    throw v2
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 692
    :catchall_2
    move-exception v0

    .line 693
    :try_start_b
    invoke-static {v13, v2}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 694
    .line 695
    .line 696
    throw v0
    :try_end_b
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_b .. :try_end_b} :catch_2
    .catch Ljava/io/IOException; {:try_start_b .. :try_end_b} :catch_1
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 697
    :catch_1
    move-exception v0

    .line 698
    :try_start_c
    invoke-direct {v1}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 699
    .line 700
    .line 701
    instance-of v2, v0, Ljava/io/InterruptedIOException;

    .line 702
    .line 703
    if-eqz v2, :cond_22

    .line 704
    .line 705
    const-string v2, "timeout"

    .line 706
    .line 707
    goto :goto_16

    .line 708
    :cond_22
    const-string v2, "network"

    .line 709
    .line 710
    :goto_16
    move-object v14, v2

    .line 711
    new-instance v13, Lcom/dsh/mobile/UploadFailure;

    .line 712
    .line 713
    sget-object v2, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 714
    .line 715
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 716
    .line 717
    .line 718
    move-result-object v0

    .line 719
    new-instance v2, Ljava/lang/StringBuilder;

    .line 720
    .line 721
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 722
    .line 723
    .line 724
    invoke-virtual {v2, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 725
    .line 726
    .line 727
    invoke-virtual {v2, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 728
    .line 729
    .line 730
    invoke-virtual {v2, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 731
    .line 732
    .line 733
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 734
    .line 735
    .line 736
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 737
    .line 738
    .line 739
    move-result-object v15

    .line 740
    const/16 v19, 0x18

    .line 741
    .line 742
    const/16 v20, 0x0

    .line 743
    .line 744
    const/16 v16, 0x1

    .line 745
    .line 746
    const/16 v17, 0x0

    .line 747
    .line 748
    const/16 v18, 0x0

    .line 749
    .line 750
    invoke-direct/range {v13 .. v20}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 751
    .line 752
    .line 753
    throw v13

    .line 754
    :catch_2
    move-exception v0

    .line 755
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 756
    .line 757
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 758
    .line 759
    .line 760
    move-result-object v3

    .line 761
    sget-object v4, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 762
    .line 763
    invoke-virtual {v4, v0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 764
    .line 765
    .line 766
    move-result-object v4

    .line 767
    new-instance v5, Ljava/lang/StringBuilder;

    .line 768
    .line 769
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 770
    .line 771
    .line 772
    invoke-virtual {v5, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 773
    .line 774
    .line 775
    invoke-virtual {v5, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 776
    .line 777
    .line 778
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 779
    .line 780
    .line 781
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 782
    .line 783
    .line 784
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 785
    .line 786
    .line 787
    move-result-object v4

    .line 788
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 789
    .line 790
    .line 791
    move-result v5

    .line 792
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRestartable()Z

    .line 793
    .line 794
    .line 795
    move-result v6

    .line 796
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getReceived()Ljava/lang/Long;

    .line 797
    .line 798
    .line 799
    move-result-object v7

    .line 800
    invoke-direct/range {v2 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;)V

    .line 801
    .line 802
    .line 803
    throw v2
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 804
    :catchall_3
    move-exception v0

    .line 805
    iget-object v1, v1, Lcom/dsh/mobile/UploadJob;->inFlight:Ljava/util/Set;

    .line 806
    .line 807
    invoke-interface {v1, v12}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 808
    .line 809
    .line 810
    throw v0
.end method

.method private final finishEvent(Lcom/dsh/mobile/UploadOutcome;)V
    .locals 12

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->finished:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->completion:Lkotlin/jvm/functions/Function1;

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    invoke-interface {v0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_1
    sget-object v1, Lcom/dsh/mobile/DSHUploadModule;->Companion:Lcom/dsh/mobile/DSHUploadModule$Companion;

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getOk()Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getCode()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getMessage()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v5

    .line 38
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getStatus()Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getPath()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getName()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getBytes()J

    .line 51
    .line 52
    .line 53
    move-result-wide v9

    .line 54
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadOutcome;->getUploadId()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v11

    .line 58
    invoke-virtual/range {v1 .. v11}, Lcom/dsh/mobile/DSHUploadModule$Companion;->emitFinished$com_dsh_mobile_app_directRelease(Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method private final finishUpload(Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$FinishResult;
    .locals 4

    .line 1
    new-instance v0, Lorg/json/JSONObject;

    .line 2
    .line 3
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "uploadId"

    .line 7
    .line 8
    invoke-virtual {v0, v1, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    const-string v0, "/upload/finish"

    .line 19
    .line 20
    invoke-direct {p0, v0, p1}, Lcom/dsh/mobile/UploadJob;->post(Ljava/lang/String;Ljava/lang/String;)Lorg/json/JSONObject;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    const-string v0, "path"

    .line 25
    .line 26
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    const-string v1, "name"

    .line 34
    .line 35
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 40
    .line 41
    .line 42
    move-result v2

    .line 43
    if-nez v2, :cond_0

    .line 44
    .line 45
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 46
    .line 47
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getName()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    :cond_0
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    const-string v2, "bytes"

    .line 55
    .line 56
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_1

    .line 61
    .line 62
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;)J

    .line 63
    .line 64
    .line 65
    move-result-wide p0

    .line 66
    goto :goto_0

    .line 67
    :cond_1
    iget-wide p0, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 68
    .line 69
    :goto_0
    new-instance v2, Lcom/dsh/mobile/UploadJob$FinishResult;

    .line 70
    .line 71
    invoke-direct {v2, v0, v1, p0, p1}, Lcom/dsh/mobile/UploadJob$FinishResult;-><init>(Ljava/lang/String;Ljava/lang/String;J)V

    .line 72
    .line 73
    .line 74
    return-object v2
.end method

.method private final mayTryNextUploadRoute(Lcom/dsh/mobile/UploadFailure;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string p1, "denied"

    .line 12
    .line 13
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-nez p0, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x1

    .line 22
    return p0
.end method

.method private final noteRetryProgress(J)V
    .locals 8

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 2
    .line 3
    cmp-long p1, v0, p1

    .line 4
    .line 5
    if-lez p1, :cond_0

    .line 6
    .line 7
    const/4 p1, 0x0

    .line 8
    iput p1, p0, Lcom/dsh/mobile/UploadJob;->stalledRetries:I

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget p1, p0, Lcom/dsh/mobile/UploadJob;->stalledRetries:I

    .line 12
    .line 13
    add-int/lit8 p1, p1, 0x1

    .line 14
    .line 15
    iput p1, p0, Lcom/dsh/mobile/UploadJob;->stalledRetries:I

    .line 16
    .line 17
    const/16 p0, 0xf

    .line 18
    .line 19
    if-ge p1, p0, :cond_1

    .line 20
    .line 21
    return-void

    .line 22
    :cond_1
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 23
    .line 24
    const/16 v6, 0x18

    .line 25
    .line 26
    const/4 v7, 0x0

    .line 27
    const-string v1, "timeout"

    .line 28
    .line 29
    const-string v2, "\u4e0a\u4f20\u957f\u65f6\u95f4\u6ca1\u6709\u8fdb\u5c55"

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    const/4 v5, 0x0

    .line 34
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 35
    .line 36
    .line 37
    throw v0
.end method

.method private final post(Ljava/lang/String;Ljava/lang/String;)Lorg/json/JSONObject;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getBasePath()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0, p1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    new-instance v0, Ls61;

    .line 12
    .line 13
    const/4 v1, 0x5

    .line 14
    invoke-direct {v0, p0, p1, p2, v1}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/UploadJob;->send(Ljava/lang/String;Lsy0;)Lorg/json/JSONObject;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method private static final post$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/UploadJob;->seal(Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final postBinChunk(Ljava/lang/String;J[B)Lorg/json/JSONObject;
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getBasePath()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "/upload/chunk"

    .line 8
    .line 9
    invoke-static {v0, v1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    invoke-static {p2, p3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v8

    .line 17
    sget-object p2, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 18
    .line 19
    const-string p3, "POST"

    .line 20
    .line 21
    invoke-virtual {p2, p3, v4, p1, v8}, Lcom/dsh/mobile/DeviceEnvelope;->binChunkAad(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v5

    .line 25
    new-instance v2, Lds2;

    .line 26
    .line 27
    move-object v3, p0

    .line 28
    move-object v7, p1

    .line 29
    move-object v6, p4

    .line 30
    invoke-direct/range {v2 .. v8}, Lds2;-><init>(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    invoke-direct {v3, v4, v2}, Lcom/dsh/mobile/UploadJob;->send(Ljava/lang/String;Lsy0;)Lorg/json/JSONObject;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0
.end method

.method private static final postBinChunk$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/UploadJob;->sealBin(Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final prepare()V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getPath()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    new-instance v1, Ljava/io/File;

    .line 10
    .line 11
    invoke-direct {v1, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/io/File;->isFile()Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-eqz v2, :cond_0

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/io/File;->length()J

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    iput-wide v0, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 28
    .line 29
    const-string p0, "\u8bfb\u4e0d\u5230\u6587\u4ef6\uff1a"

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    const/16 v8, 0x18

    .line 36
    .line 37
    const/4 v9, 0x0

    .line 38
    const-string v3, "io"

    .line 39
    .line 40
    const/4 v5, 0x0

    .line 41
    const/4 v6, 0x0

    .line 42
    const/4 v7, 0x0

    .line 43
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 44
    .line 45
    .line 46
    throw v2

    .line 47
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 48
    .line 49
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getBase64()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    if-eqz v0, :cond_3

    .line 54
    .line 55
    const/4 v1, 0x2

    .line 56
    :try_start_0
    invoke-static {v0, v1}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 57
    .line 58
    .line 59
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 60
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    array-length v1, v0

    .line 64
    if-eqz v1, :cond_2

    .line 65
    .line 66
    iput-object v0, p0, Lcom/dsh/mobile/UploadJob;->memory:[B

    .line 67
    .line 68
    array-length v0, v0

    .line 69
    int-to-long v0, v0

    .line 70
    iput-wide v0, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 71
    .line 72
    return-void

    .line 73
    :cond_2
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 74
    .line 75
    const/16 v8, 0x18

    .line 76
    .line 77
    const/4 v9, 0x0

    .line 78
    const-string v3, "io"

    .line 79
    .line 80
    const-string v4, "\u6ca1\u6709\u53ef\u4f20\u7684\u5b57\u8282"

    .line 81
    .line 82
    const/4 v5, 0x0

    .line 83
    const/4 v6, 0x0

    .line 84
    const/4 v7, 0x0

    .line 85
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 86
    .line 87
    .line 88
    throw v2

    .line 89
    :catchall_0
    move-exception v0

    .line 90
    move-object p0, v0

    .line 91
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 92
    .line 93
    sget-object v1, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 94
    .line 95
    invoke-virtual {v1, p0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    const-string v1, "base64 \u89e3\u4e0d\u5f00\uff1a"

    .line 100
    .line 101
    invoke-static {v1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    const/16 v6, 0x18

    .line 106
    .line 107
    const/4 v7, 0x0

    .line 108
    const-string v1, "io"

    .line 109
    .line 110
    const/4 v3, 0x0

    .line 111
    const/4 v4, 0x0

    .line 112
    const/4 v5, 0x0

    .line 113
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 114
    .line 115
    .line 116
    throw v0

    .line 117
    :cond_3
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 118
    .line 119
    const/16 v7, 0x18

    .line 120
    .line 121
    const/4 v8, 0x0

    .line 122
    const-string v2, "io"

    .line 123
    .line 124
    const-string v3, "\u65e2\u6ca1\u6709 path \u4e5f\u6ca1\u6709 base64"

    .line 125
    .line 126
    const/4 v4, 0x0

    .line 127
    const/4 v5, 0x0

    .line 128
    const/4 v6, 0x0

    .line 129
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 130
    .line 131
    .line 132
    throw v1
.end method

.method private final readChunk(JI)[B
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->memory:[B

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    long-to-int p0, p1

    .line 6
    int-to-long v1, p3

    .line 7
    add-long/2addr p1, v1

    .line 8
    long-to-int p1, p1

    .line 9
    array-length p2, v0

    .line 10
    if-le p1, p2, :cond_0

    .line 11
    .line 12
    move p1, p2

    .line 13
    :cond_0
    invoke-static {v0, p0, p1}, Lbb;->m([BII)[B

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getPath()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-eqz v0, :cond_3

    .line 25
    .line 26
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->readLock:Ljava/lang/Object;

    .line 27
    .line 28
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 29
    :try_start_1
    iget-object v2, p0, Lcom/dsh/mobile/UploadJob;->handle:Ljava/io/RandomAccessFile;

    .line 30
    .line 31
    if-nez v2, :cond_2

    .line 32
    .line 33
    new-instance v2, Ljava/io/RandomAccessFile;

    .line 34
    .line 35
    new-instance v3, Ljava/io/File;

    .line 36
    .line 37
    invoke-direct {v3, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    const-string v0, "r"

    .line 41
    .line 42
    invoke-direct {v2, v3, v0}, Ljava/io/RandomAccessFile;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    iput-object v2, p0, Lcom/dsh/mobile/UploadJob;->handle:Ljava/io/RandomAccessFile;

    .line 46
    .line 47
    :cond_2
    new-array p0, p3, [B

    .line 48
    .line 49
    invoke-virtual {v2, p1, p2}, Ljava/io/RandomAccessFile;->seek(J)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v2, p0}, Ljava/io/RandomAccessFile;->readFully([B)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 53
    .line 54
    .line 55
    :try_start_2
    monitor-exit v1

    .line 56
    return-object p0

    .line 57
    :catchall_0
    move-exception v0

    .line 58
    move-object p0, v0

    .line 59
    monitor-exit v1

    .line 60
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 61
    :catchall_1
    move-exception v0

    .line 62
    move-object p0, v0

    .line 63
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 64
    .line 65
    const-string v1, "io"

    .line 66
    .line 67
    sget-object p1, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 68
    .line 69
    invoke-virtual {p1, p0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    const-string p1, "\u8bfb\u6587\u4ef6\u5931\u8d25\uff1a"

    .line 74
    .line 75
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    const/16 v6, 0x18

    .line 80
    .line 81
    const/4 v7, 0x0

    .line 82
    const/4 v3, 0x0

    .line 83
    const/4 v4, 0x0

    .line 84
    const/4 v5, 0x0

    .line 85
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 86
    .line 87
    .line 88
    throw v0

    .line 89
    :cond_3
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 90
    .line 91
    const-string v2, "io"

    .line 92
    .line 93
    const-string v3, "\u6ca1\u6709\u53ef\u8bfb\u7684\u6765\u6e90"

    .line 94
    .line 95
    const/16 v7, 0x18

    .line 96
    .line 97
    const/4 v8, 0x0

    .line 98
    const/4 v4, 0x0

    .line 99
    const/4 v5, 0x0

    .line 100
    const/4 v6, 0x0

    .line 101
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 102
    .line 103
    .line 104
    throw v1
.end method

.method private final reportProgress(Z)V
    .locals 7

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    iget-boolean p1, p0, Lcom/dsh/mobile/UploadJob;->reported:Z

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-wide v2, p0, Lcom/dsh/mobile/UploadJob;->lastReportAt:J

    .line 12
    .line 13
    sub-long v2, v0, v2

    .line 14
    .line 15
    const-wide/16 v4, 0x78

    .line 16
    .line 17
    cmp-long p1, v2, v4

    .line 18
    .line 19
    if-ltz p1, :cond_1

    .line 20
    .line 21
    :cond_0
    iput-wide v0, p0, Lcom/dsh/mobile/UploadJob;->lastReportAt:J

    .line 22
    .line 23
    const/4 p1, 0x1

    .line 24
    iput-boolean p1, p0, Lcom/dsh/mobile/UploadJob;->reported:Z

    .line 25
    .line 26
    iget-object p1, p0, Lcom/dsh/mobile/UploadJob;->completion:Lkotlin/jvm/functions/Function1;

    .line 27
    .line 28
    if-nez p1, :cond_1

    .line 29
    .line 30
    sget-object v0, Lcom/dsh/mobile/DSHUploadModule;->Companion:Lcom/dsh/mobile/DSHUploadModule$Companion;

    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    iget-wide v2, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 37
    .line 38
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 39
    .line 40
    iget-boolean v6, p0, Lcom/dsh/mobile/UploadJob;->waiting:Z

    .line 41
    .line 42
    invoke-virtual/range {v0 .. v6}, Lcom/dsh/mobile/DSHUploadModule$Companion;->emitProgress$com_dsh_mobile_app_directRelease(Ljava/lang/String;JJZ)V

    .line 43
    .line 44
    .line 45
    :cond_1
    return-void
.end method

.method public static synthetic reportProgress$default(Lcom/dsh/mobile/UploadJob;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final run$lambda$0(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadJob$FinishedUpload;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->uploadOnce()Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final seal(Ljava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v3, Ljava/util/HashMap;

    .line 4
    .line 5
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 6
    .line 7
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getHeaders()Ljava/util/Map;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-direct {v3, v1}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 12
    .line 13
    .line 14
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 15
    .line 16
    const-string v2, "content-type"

    .line 17
    .line 18
    const-string v4, "application/json"

    .line 19
    .line 20
    invoke-interface {v3, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 24
    .line 25
    move-object/from16 v4, p2

    .line 26
    .line 27
    invoke-virtual {v4, v2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    if-nez v1, :cond_0

    .line 35
    .line 36
    new-instance v0, Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 37
    .line 38
    move-object v1, v4

    .line 39
    const-wide/16 v4, 0x0

    .line 40
    .line 41
    const-string v6, ""

    .line 42
    .line 43
    const-string v2, "application/json"

    .line 44
    .line 45
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/UploadJob$SealedPost;-><init>([BLjava/lang/String;Ljava/util/Map;JLjava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v0

    .line 49
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 50
    .line 51
    .line 52
    move-result-wide v5

    .line 53
    iget-wide v7, v0, Lcom/dsh/mobile/UploadJob;->skewMs:J

    .line 54
    .line 55
    sub-long v13, v5, v7

    .line 56
    .line 57
    sget-object v9, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 58
    .line 59
    invoke-virtual {v9}, Lcom/dsh/mobile/DeviceEnvelope;->newNonceBytes()[B

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    invoke-virtual {v9, v5}, Lcom/dsh/mobile/DeviceEnvelope;->b64urlText([B)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v15

    .line 67
    const-string v6, "POST"

    .line 68
    .line 69
    move-object/from16 v11, p1

    .line 70
    .line 71
    invoke-virtual {v9, v6, v11}, Lcom/dsh/mobile/DeviceEnvelope;->upAad(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v6

    .line 75
    invoke-virtual {v9, v1, v5, v6, v4}, Lcom/dsh/mobile/DeviceEnvelope;->sealUp(Lcom/dsh/mobile/DeviceEnvelope$Keys;[BLjava/lang/String;[B)[B

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    invoke-virtual {v9, v5, v4}, Lcom/dsh/mobile/DeviceEnvelope;->wireBody([B[B)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v4

    .line 83
    invoke-virtual {v4, v2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 84
    .line 85
    .line 86
    move-result-object v16

    .line 87
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    const-string v2, "X-Dsh-Proto"

    .line 91
    .line 92
    const-string v4, "2"

    .line 93
    .line 94
    invoke-interface {v3, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    iget-object v0, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 98
    .line 99
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getKeyId()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    const-string v2, "X-Dsh-Key-Id"

    .line 104
    .line 105
    invoke-interface {v3, v2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    const-string v0, "X-Dsh-Ts"

    .line 109
    .line 110
    invoke-static {v13, v14}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    invoke-interface {v3, v0, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    const-string v0, "X-Dsh-Nonce"

    .line 118
    .line 119
    invoke-interface {v3, v0, v15}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    const-string v10, "POST"

    .line 123
    .line 124
    const-string v12, ""

    .line 125
    .line 126
    invoke-virtual/range {v9 .. v16}, Lcom/dsh/mobile/DeviceEnvelope;->canonical(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;[B)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    invoke-virtual {v9, v1, v0}, Lcom/dsh/mobile/DeviceEnvelope;->sign(Lcom/dsh/mobile/DeviceEnvelope$Keys;Ljava/lang/String;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    const-string v1, "X-Dsh-Sig"

    .line 135
    .line 136
    invoke-interface {v3, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    new-instance v0, Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 140
    .line 141
    const-string v2, "application/json"

    .line 142
    .line 143
    move-wide v4, v13

    .line 144
    move-object v6, v15

    .line 145
    move-object/from16 v1, v16

    .line 146
    .line 147
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/UploadJob$SealedPost;-><init>([BLjava/lang/String;Ljava/util/Map;JLjava/lang/String;)V

    .line 148
    .line 149
    .line 150
    return-object v0
.end method

.method private final sealBin(Ljava/lang/String;Ljava/lang/String;[BLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$SealedPost;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v3, Ljava/util/HashMap;

    .line 4
    .line 5
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 6
    .line 7
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getHeaders()Ljava/util/Map;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-direct {v3, v1}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 12
    .line 13
    .line 14
    const-string v1, "X-Dsh-Wire"

    .line 15
    .line 16
    const-string v2, "bin"

    .line 17
    .line 18
    invoke-interface {v3, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    const-string v1, "X-Dsh-Upload-Id"

    .line 22
    .line 23
    move-object/from16 v2, p4

    .line 24
    .line 25
    invoke-interface {v3, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    const-string v1, "X-Dsh-Upload-Offset"

    .line 29
    .line 30
    move-object/from16 v2, p5

    .line 31
    .line 32
    invoke-interface {v3, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    const-string v1, "content-type"

    .line 36
    .line 37
    const-string v2, "application/octet-stream"

    .line 38
    .line 39
    invoke-interface {v3, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 43
    .line 44
    if-eqz v1, :cond_0

    .line 45
    .line 46
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 47
    .line 48
    .line 49
    move-result-wide v4

    .line 50
    iget-wide v6, v0, Lcom/dsh/mobile/UploadJob;->skewMs:J

    .line 51
    .line 52
    sub-long v12, v4, v6

    .line 53
    .line 54
    sget-object v8, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 55
    .line 56
    invoke-virtual {v8}, Lcom/dsh/mobile/DeviceEnvelope;->newNonceBytes()[B

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    invoke-virtual {v8, v2}, Lcom/dsh/mobile/DeviceEnvelope;->b64urlText([B)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v14

    .line 64
    move-object/from16 v4, p2

    .line 65
    .line 66
    move-object/from16 v5, p3

    .line 67
    .line 68
    invoke-virtual {v8, v1, v2, v4, v5}, Lcom/dsh/mobile/DeviceEnvelope;->sealUp(Lcom/dsh/mobile/DeviceEnvelope$Keys;[BLjava/lang/String;[B)[B

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-virtual {v8, v2, v4}, Lcom/dsh/mobile/DeviceEnvelope;->binBody([B[B)[B

    .line 73
    .line 74
    .line 75
    move-result-object v15

    .line 76
    const-string v2, "X-Dsh-Proto"

    .line 77
    .line 78
    const-string v4, "2"

    .line 79
    .line 80
    invoke-interface {v3, v2, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    iget-object v0, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 84
    .line 85
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getKeyId()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    const-string v2, "X-Dsh-Key-Id"

    .line 90
    .line 91
    invoke-interface {v3, v2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    const-string v0, "X-Dsh-Ts"

    .line 95
    .line 96
    invoke-static {v12, v13}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v2

    .line 100
    invoke-interface {v3, v0, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    const-string v0, "X-Dsh-Nonce"

    .line 104
    .line 105
    invoke-interface {v3, v0, v14}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    const-string v9, "POST"

    .line 109
    .line 110
    const-string v11, ""

    .line 111
    .line 112
    move-object/from16 v10, p1

    .line 113
    .line 114
    invoke-virtual/range {v8 .. v15}, Lcom/dsh/mobile/DeviceEnvelope;->canonical(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;[B)Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v0

    .line 118
    invoke-virtual {v8, v1, v0}, Lcom/dsh/mobile/DeviceEnvelope;->sign(Lcom/dsh/mobile/DeviceEnvelope$Keys;Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    const-string v1, "X-Dsh-Sig"

    .line 123
    .line 124
    invoke-interface {v3, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    new-instance v0, Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 128
    .line 129
    const-string v2, "application/octet-stream"

    .line 130
    .line 131
    move-wide v4, v12

    .line 132
    move-object v6, v14

    .line 133
    move-object v1, v15

    .line 134
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/UploadJob$SealedPost;-><init>([BLjava/lang/String;Ljava/util/Map;JLjava/lang/String;)V

    .line 135
    .line 136
    .line 137
    return-object v0

    .line 138
    :cond_0
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 139
    .line 140
    const/16 v7, 0x18

    .line 141
    .line 142
    const/4 v8, 0x0

    .line 143
    const-string v2, "e2ee-no-session-key"

    .line 144
    .line 145
    const-string v3, "\u6ca1\u6709\u4f1a\u8bdd\u5bc6\u94a5\uff0c\u53d1\u4e0d\u4e86\u4e8c\u8fdb\u5236\u5206\u7247"

    .line 146
    .line 147
    const/4 v4, 0x0

    .line 148
    const/4 v5, 0x0

    .line 149
    const/4 v6, 0x0

    .line 150
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 151
    .line 152
    .line 153
    throw v1
.end method

.method private final send(Ljava/lang/String;Lsy0;)Lorg/json/JSONObject;
    .locals 11
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lsy0;",
            ")",
            "Lorg/json/JSONObject;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    move v2, v1

    .line 4
    :goto_0
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    move-object v3, v0

    .line 9
    check-cast v3, Lcom/dsh/mobile/UploadJob$SealedPost;

    .line 10
    .line 11
    :try_start_0
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->candidateOrder()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    const/4 v0, 0x0

    .line 20
    :cond_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v5

    .line 24
    if-eqz v5, :cond_1

    .line 25
    .line 26
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    check-cast v0, Ljava/lang/Number;

    .line 31
    .line 32
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 33
    .line 34
    .line 35
    move-result v0
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_1

    .line 36
    :try_start_1
    iget-object v5, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 37
    .line 38
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadConfig;->getCandidates()Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object v5

    .line 42
    invoke-interface {v5, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    check-cast v5, Ljava/lang/String;

    .line 47
    .line 48
    invoke-direct {p0, p1, v5, v3}, Lcom/dsh/mobile/UploadJob;->exchange(Ljava/lang/String;Ljava/lang/String;Lcom/dsh/mobile/UploadJob$SealedPost;)Lorg/json/JSONObject;

    .line 49
    .line 50
    .line 51
    move-result-object v5

    .line 52
    iput v0, p0, Lcom/dsh/mobile/UploadJob;->preferred:I
    :try_end_1
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_1 .. :try_end_1} :catch_0

    .line 53
    .line 54
    return-object v5

    .line 55
    :catch_0
    move-exception v0

    .line 56
    :try_start_2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/UploadJob;->mayTryNextUploadRoute(Lcom/dsh/mobile/UploadFailure;)Z

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    if-nez v5, :cond_0

    .line 61
    .line 62
    throw v0
    :try_end_2
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_2 .. :try_end_2} :catch_1

    .line 63
    :cond_1
    if-nez v0, :cond_2

    .line 64
    .line 65
    new-instance v3, Lcom/dsh/mobile/UploadFailure;

    .line 66
    .line 67
    const/16 v9, 0x18

    .line 68
    .line 69
    const/4 v10, 0x0

    .line 70
    const-string v4, "network"

    .line 71
    .line 72
    const-string v5, "\u6ca1\u6709\u53ef\u7528\u7684\u901a\u9053"

    .line 73
    .line 74
    const/4 v6, 0x1

    .line 75
    const/4 v7, 0x0

    .line 76
    const/4 v8, 0x0

    .line 77
    invoke-direct/range {v3 .. v10}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 78
    .line 79
    .line 80
    move-object v0, v3

    .line 81
    :cond_2
    throw v0

    .line 82
    :catch_1
    move-exception v0

    .line 83
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    const-string v4, "clock-skew"

    .line 88
    .line 89
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result v3

    .line 93
    const/4 v4, 0x1

    .line 94
    if-eqz v3, :cond_3

    .line 95
    .line 96
    if-nez v1, :cond_3

    .line 97
    .line 98
    move v1, v4

    .line 99
    goto :goto_0

    .line 100
    :cond_3
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v3

    .line 104
    const-string v5, "replay"

    .line 105
    .line 106
    invoke-static {v3, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    move-result v3

    .line 110
    if-eqz v3, :cond_4

    .line 111
    .line 112
    if-nez v2, :cond_4

    .line 113
    .line 114
    move v2, v4

    .line 115
    goto :goto_0

    .line 116
    :cond_4
    throw v0
.end method

.method private final sendBin(Ljava/lang/String;JIIJ)Lcom/dsh/mobile/UploadJob$FinishedUpload;
    .locals 11

    .line 1
    new-instance v1, Lcom/dsh/mobile/UploadJob$BinWindow;

    .line 2
    .line 3
    move-object v2, p0

    .line 4
    move-object v3, p1

    .line 5
    move-wide v4, p2

    .line 6
    move v6, p4

    .line 7
    move/from16 v7, p5

    .line 8
    .line 9
    move-wide/from16 v8, p6

    .line 10
    .line 11
    invoke-direct/range {v1 .. v9}, Lcom/dsh/mobile/UploadJob$BinWindow;-><init>(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;JIIJ)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob$BinWindow;->pump()V

    .line 15
    .line 16
    .line 17
    const/4 p2, 0x0

    .line 18
    move v9, p2

    .line 19
    :goto_0
    const/4 v10, 0x1

    .line 20
    :try_start_0
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/UploadJob;->finishUpload(Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$FinishResult;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getName()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getBytes()J

    .line 29
    .line 30
    .line 31
    move-result-wide v5

    .line 32
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getPath()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v7

    .line 36
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob$BinWindow;->record()Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 37
    .line 38
    .line 39
    move-result-object v8

    .line 40
    move-object v2, p0

    .line 41
    move-object v3, p1

    .line 42
    invoke-direct/range {v2 .. v8}, Lcom/dsh/mobile/UploadJob;->settleAfterFinish(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 43
    .line 44
    .line 45
    iget-wide p3, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 46
    .line 47
    iput-wide p3, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 48
    .line 49
    invoke-direct {p0, v10}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 50
    .line 51
    .line 52
    new-instance p3, Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 53
    .line 54
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getName()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p4

    .line 58
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getBytes()J

    .line 59
    .line 60
    .line 61
    move-result-wide v3

    .line 62
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadJob$FinishResult;->getPath()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p2

    .line 66
    move-object/from16 p7, p2

    .line 67
    .line 68
    move-object p2, p3

    .line 69
    move-wide/from16 p5, v3

    .line 70
    .line 71
    move-object p3, p1

    .line 72
    invoke-direct/range {p2 .. p7}, Lcom/dsh/mobile/UploadJob$FinishedUpload;-><init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)V
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0

    .line 73
    .line 74
    .line 75
    return-object p2

    .line 76
    :catch_0
    move-exception v0

    .line 77
    move-object p2, v0

    .line 78
    invoke-virtual {p2}, Lcom/dsh/mobile/UploadFailure;->getReceived()Ljava/lang/Long;

    .line 79
    .line 80
    .line 81
    move-result-object p3

    .line 82
    if-eqz p3, :cond_2

    .line 83
    .line 84
    invoke-virtual {p3}, Ljava/lang/Long;->longValue()J

    .line 85
    .line 86
    .line 87
    move-result-wide p3

    .line 88
    iget-wide v3, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 89
    .line 90
    cmp-long v0, p3, v3

    .line 91
    .line 92
    if-gez v0, :cond_1

    .line 93
    .line 94
    add-int/2addr v9, v10

    .line 95
    const/4 v0, 0x3

    .line 96
    if-gt v9, v0, :cond_0

    .line 97
    .line 98
    invoke-virtual {v1, p3, p4}, Lcom/dsh/mobile/UploadJob$BinWindow;->rewindTo(J)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadJob$BinWindow;->pump()V

    .line 102
    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_0
    throw p2

    .line 106
    :cond_1
    throw p2

    .line 107
    :cond_2
    throw p2
.end method

.method private final sendChunk(Ljava/lang/String;ILjava/lang/String;)Lcom/dsh/mobile/UploadJob$ChunkResult;
    .locals 11

    .line 1
    const/4 v1, 0x0

    .line 2
    const/4 v0, 0x1

    .line 3
    move v2, v0

    .line 4
    move-object v0, v1

    .line 5
    :goto_0
    const/4 v3, 0x4

    .line 6
    if-ge v2, v3, :cond_3

    .line 7
    .line 8
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 9
    .line 10
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 11
    .line 12
    .line 13
    const-string v3, "uploadId"

    .line 14
    .line 15
    invoke-virtual {v0, v3, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 16
    .line 17
    .line 18
    const-string v3, "index"

    .line 19
    .line 20
    invoke-virtual {v0, v3, p2}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 21
    .line 22
    .line 23
    const-string v3, "data"

    .line 24
    .line 25
    invoke-virtual {v0, v3, p3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    const-string v3, "/upload/chunk"

    .line 36
    .line 37
    invoke-direct {p0, v3, v0}, Lcom/dsh/mobile/UploadJob;->post(Ljava/lang/String;Ljava/lang/String;)Lorg/json/JSONObject;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    const-string v3, "received"

    .line 42
    .line 43
    invoke-direct {p0, v0, v3}, Lcom/dsh/mobile/UploadJob;->wholeNumber(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Long;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    if-eqz v3, :cond_1

    .line 48
    .line 49
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 50
    .line 51
    .line 52
    move-result-wide v4

    .line 53
    const-wide/32 v6, 0x7fffffff

    .line 54
    .line 55
    .line 56
    cmp-long v4, v4, v6

    .line 57
    .line 58
    if-lez v4, :cond_0

    .line 59
    .line 60
    move-object v3, v1

    .line 61
    :cond_0
    if-eqz v3, :cond_1

    .line 62
    .line 63
    invoke-virtual {v3}, Ljava/lang/Long;->longValue()J

    .line 64
    .line 65
    .line 66
    move-result-wide v3

    .line 67
    long-to-int v3, v3

    .line 68
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    goto :goto_1

    .line 73
    :cond_1
    move-object v3, v1

    .line 74
    :goto_1
    const-string v4, "receivedBytes"

    .line 75
    .line 76
    invoke-direct {p0, v0, v4}, Lcom/dsh/mobile/UploadJob;->wholeNumber(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Long;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    new-instance v4, Lcom/dsh/mobile/UploadJob$ChunkResult;

    .line 81
    .line 82
    invoke-direct {v4, v3, v0}, Lcom/dsh/mobile/UploadJob$ChunkResult;-><init>(Ljava/lang/Integer;Ljava/lang/Long;)V
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0

    .line 83
    .line 84
    .line 85
    return-object v4

    .line 86
    :catch_0
    move-exception v0

    .line 87
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 88
    .line 89
    .line 90
    move-result v3

    .line 91
    if-eqz v3, :cond_2

    .line 92
    .line 93
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 94
    .line 95
    .line 96
    const-wide/16 v3, 0x1f4

    .line 97
    .line 98
    int-to-long v5, v2

    .line 99
    mul-long/2addr v5, v3

    .line 100
    invoke-direct {p0, v5, v6}, Lcom/dsh/mobile/UploadJob;->sleepCancellable(J)V

    .line 101
    .line 102
    .line 103
    add-int/lit8 v2, v2, 0x1

    .line 104
    .line 105
    goto :goto_0

    .line 106
    :cond_2
    throw v0

    .line 107
    :cond_3
    if-nez v0, :cond_4

    .line 108
    .line 109
    new-instance v3, Lcom/dsh/mobile/UploadFailure;

    .line 110
    .line 111
    const/16 v9, 0x18

    .line 112
    .line 113
    const/4 v10, 0x0

    .line 114
    const-string v4, "network"

    .line 115
    .line 116
    const-string v5, "\u5206\u7247\u91cd\u8bd5\u5931\u8d25"

    .line 117
    .line 118
    const/4 v6, 0x1

    .line 119
    const/4 v7, 0x0

    .line 120
    const/4 v8, 0x0

    .line 121
    invoke-direct/range {v3 .. v10}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 122
    .line 123
    .line 124
    move-object v0, v3

    .line 125
    :cond_4
    throw v0
.end method

.method private final sendFrom(Lcom/dsh/mobile/DSHUploadResume$Record;)Lcom/dsh/mobile/UploadJob$FinishedUpload;
    .locals 79

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getByteAck()Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const/4 v2, 0x0

    .line 11
    :goto_0
    sget-object v3, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 12
    .line 13
    iget-object v4, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 14
    .line 15
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadConfig;->getChunkFloor()I

    .line 16
    .line 17
    .line 18
    move-result v4

    .line 19
    invoke-virtual {v3, v4}, Lcom/dsh/mobile/UploadJob$Companion;->align3(I)I

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    iget-object v5, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 24
    .line 25
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadConfig;->getChunkCeiling()I

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    invoke-virtual {v3, v5}, Lcom/dsh/mobile/UploadJob$Companion;->align3(I)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    const/4 v6, 0x4

    .line 34
    const/4 v8, 0x1

    .line 35
    const-wide/16 v9, 0x0

    .line 36
    .line 37
    if-eqz p1, :cond_6

    .line 38
    .line 39
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getUploadId()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v12

    .line 43
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedPath()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v16

    .line 47
    if-eqz v16, :cond_2

    .line 48
    .line 49
    new-instance v11, Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 50
    .line 51
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedName()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    if-nez v0, :cond_1

    .line 56
    .line 57
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 58
    .line 59
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getName()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    :cond_1
    move-object v13, v0

    .line 64
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedBytes()J

    .line 65
    .line 66
    .line 67
    move-result-wide v14

    .line 68
    invoke-direct/range {v11 .. v16}, Lcom/dsh/mobile/UploadJob$FinishedUpload;-><init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-object v11

    .line 72
    :cond_2
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWire()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v3

    .line 76
    const-string v7, "bin"

    .line 77
    .line 78
    invoke-static {v3, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 79
    .line 80
    .line 81
    move-result v3

    .line 82
    if-eqz v3, :cond_5

    .line 83
    .line 84
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-lez v0, :cond_3

    .line 89
    .line 90
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    :goto_1
    move v5, v0

    .line 95
    goto :goto_2

    .line 96
    :cond_3
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 97
    .line 98
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getChunkCeiling()I

    .line 99
    .line 100
    .line 101
    move-result v0

    .line 102
    goto :goto_1

    .line 103
    :goto_2
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPipeline()I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    if-lez v0, :cond_4

    .line 108
    .line 109
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPipeline()I

    .line 110
    .line 111
    .line 112
    move-result v6

    .line 113
    :cond_4
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 114
    .line 115
    .line 116
    move-result-wide v3

    .line 117
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWindowBytes()J

    .line 118
    .line 119
    .line 120
    move-result-wide v7

    .line 121
    move-object v2, v12

    .line 122
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadJob;->sendBin(Ljava/lang/String;JIIJ)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    return-object v0

    .line 127
    :cond_5
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getReceived()I

    .line 128
    .line 129
    .line 130
    move-result v3

    .line 131
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 132
    .line 133
    .line 134
    move-result-wide v6

    .line 135
    move/from16 v32, v2

    .line 136
    .line 137
    move v15, v3

    .line 138
    move-wide/from16 v16, v6

    .line 139
    .line 140
    move v6, v4

    .line 141
    :goto_3
    move-object v14, v12

    .line 142
    goto/16 :goto_a

    .line 143
    .line 144
    :cond_6
    invoke-direct {v1}, Lcom/dsh/mobile/UploadJob;->begin()Lcom/dsh/mobile/UploadJob$BeginResult;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getUploadId()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v12

    .line 152
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getBin()Z

    .line 153
    .line 154
    .line 155
    move-result v4

    .line 156
    if-eqz v4, :cond_c

    .line 157
    .line 158
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getMaxChunkSize()I

    .line 159
    .line 160
    .line 161
    move-result v0

    .line 162
    if-lez v0, :cond_7

    .line 163
    .line 164
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getMaxChunkSize()I

    .line 165
    .line 166
    .line 167
    move-result v0

    .line 168
    goto :goto_4

    .line 169
    :cond_7
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 170
    .line 171
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getChunkCeiling()I

    .line 172
    .line 173
    .line 174
    move-result v0

    .line 175
    :goto_4
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getChunkSize()I

    .line 176
    .line 177
    .line 178
    move-result v3

    .line 179
    if-lez v3, :cond_8

    .line 180
    .line 181
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getChunkSize()I

    .line 182
    .line 183
    .line 184
    move-result v3

    .line 185
    goto :goto_5

    .line 186
    :cond_8
    move v3, v0

    .line 187
    :goto_5
    invoke-static {v3, v0}, Ljava/lang/Math;->min(II)I

    .line 188
    .line 189
    .line 190
    move-result v0

    .line 191
    if-ge v0, v8, :cond_9

    .line 192
    .line 193
    move v5, v8

    .line 194
    goto :goto_6

    .line 195
    :cond_9
    move v5, v0

    .line 196
    :goto_6
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getPipeline()I

    .line 197
    .line 198
    .line 199
    move-result v0

    .line 200
    if-lez v0, :cond_a

    .line 201
    .line 202
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getPipeline()I

    .line 203
    .line 204
    .line 205
    move-result v6

    .line 206
    :cond_a
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getWindowBytes()J

    .line 207
    .line 208
    .line 209
    move-result-wide v3

    .line 210
    cmp-long v0, v3, v9

    .line 211
    .line 212
    const/16 v3, 0x8

    .line 213
    .line 214
    if-lez v0, :cond_b

    .line 215
    .line 216
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getWindowBytes()J

    .line 217
    .line 218
    .line 219
    move-result-wide v9

    .line 220
    int-to-long v13, v5

    .line 221
    div-long/2addr v9, v13

    .line 222
    const-wide/16 v13, 0x8

    .line 223
    .line 224
    invoke-static {v9, v10, v13, v14}, Ljava/lang/Math;->min(JJ)J

    .line 225
    .line 226
    .line 227
    move-result-wide v9

    .line 228
    const-wide/16 v13, 0x1

    .line 229
    .line 230
    invoke-static {v13, v14, v9, v10}, Ljava/lang/Math;->max(JJ)J

    .line 231
    .line 232
    .line 233
    move-result-wide v9

    .line 234
    long-to-int v0, v9

    .line 235
    goto :goto_7

    .line 236
    :cond_b
    move v0, v3

    .line 237
    :goto_7
    invoke-static {v6, v8, v3}, Lhw3;->c(III)I

    .line 238
    .line 239
    .line 240
    move-result v3

    .line 241
    invoke-static {v3, v0}, Ljava/lang/Math;->min(II)I

    .line 242
    .line 243
    .line 244
    move-result v22

    .line 245
    sget-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 246
    .line 247
    iget-object v3, v1, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 248
    .line 249
    iget-object v4, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 250
    .line 251
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v4

    .line 255
    new-instance v11, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 256
    .line 257
    iget-wide v6, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 258
    .line 259
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 260
    .line 261
    .line 262
    move-result-wide v18

    .line 263
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getWindowBytes()J

    .line 264
    .line 265
    .line 266
    move-result-wide v23

    .line 267
    const/16 v31, 0x3e00

    .line 268
    .line 269
    const/16 v32, 0x0

    .line 270
    .line 271
    const/4 v13, 0x0

    .line 272
    const-wide/16 v14, 0x0

    .line 273
    .line 274
    const-string v20, "bin"

    .line 275
    .line 276
    const/16 v25, 0x0

    .line 277
    .line 278
    const/16 v26, 0x0

    .line 279
    .line 280
    const-wide/16 v27, 0x0

    .line 281
    .line 282
    const/16 v29, 0x0

    .line 283
    .line 284
    const/16 v30, 0x0

    .line 285
    .line 286
    move/from16 v21, v5

    .line 287
    .line 288
    move-wide/from16 v16, v6

    .line 289
    .line 290
    invoke-direct/range {v11 .. v32}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 291
    .line 292
    .line 293
    invoke-virtual {v0, v3, v4, v11}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 294
    .line 295
    .line 296
    const-wide/16 v3, 0x0

    .line 297
    .line 298
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getWindowBytes()J

    .line 299
    .line 300
    .line 301
    move-result-wide v7

    .line 302
    move-object v2, v12

    .line 303
    move/from16 v6, v22

    .line 304
    .line 305
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadJob;->sendBin(Ljava/lang/String;JIIJ)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 306
    .line 307
    .line 308
    move-result-object v0

    .line 309
    return-object v0

    .line 310
    :cond_c
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getByteAck()Z

    .line 311
    .line 312
    .line 313
    move-result v4

    .line 314
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getChunkSize()I

    .line 315
    .line 316
    .line 317
    move-result v5

    .line 318
    if-lez v5, :cond_d

    .line 319
    .line 320
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getChunkSize()I

    .line 321
    .line 322
    .line 323
    move-result v5

    .line 324
    goto :goto_8

    .line 325
    :cond_d
    iget-object v5, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 326
    .line 327
    invoke-virtual {v5}, Lcom/dsh/mobile/UploadConfig;->getChunkFloor()I

    .line 328
    .line 329
    .line 330
    move-result v5

    .line 331
    :goto_8
    invoke-virtual {v3, v5}, Lcom/dsh/mobile/UploadJob$Companion;->align3(I)I

    .line 332
    .line 333
    .line 334
    move-result v5

    .line 335
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getMaxChunkSize()I

    .line 336
    .line 337
    .line 338
    move-result v6

    .line 339
    if-lez v6, :cond_e

    .line 340
    .line 341
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadJob$BeginResult;->getMaxChunkSize()I

    .line 342
    .line 343
    .line 344
    move-result v2

    .line 345
    goto :goto_9

    .line 346
    :cond_e
    iget-object v2, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 347
    .line 348
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getChunkCeiling()I

    .line 349
    .line 350
    .line 351
    move-result v2

    .line 352
    :goto_9
    iget-object v6, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 353
    .line 354
    invoke-virtual {v6}, Lcom/dsh/mobile/UploadConfig;->getChunkCeiling()I

    .line 355
    .line 356
    .line 357
    move-result v6

    .line 358
    invoke-static {v2, v6}, Ljava/lang/Math;->min(II)I

    .line 359
    .line 360
    .line 361
    move-result v2

    .line 362
    if-ge v2, v5, :cond_f

    .line 363
    .line 364
    move v2, v5

    .line 365
    :cond_f
    invoke-virtual {v3, v2}, Lcom/dsh/mobile/UploadJob$Companion;->align3(I)I

    .line 366
    .line 367
    .line 368
    move-result v2

    .line 369
    move/from16 v32, v4

    .line 370
    .line 371
    move v6, v5

    .line 372
    move-wide/from16 v16, v9

    .line 373
    .line 374
    const/4 v15, 0x0

    .line 375
    move v5, v2

    .line 376
    goto/16 :goto_3

    .line 377
    .line 378
    :goto_a
    if-ge v5, v6, :cond_10

    .line 379
    .line 380
    move v7, v6

    .line 381
    goto :goto_b

    .line 382
    :cond_10
    move v7, v5

    .line 383
    :goto_b
    if-eqz p1, :cond_11

    .line 384
    .line 385
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 386
    .line 387
    .line 388
    move-result v2

    .line 389
    if-lez v2, :cond_11

    .line 390
    .line 391
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 392
    .line 393
    .line 394
    move-result v2

    .line 395
    invoke-static {v2, v6, v7}, Lhw3;->c(III)I

    .line 396
    .line 397
    .line 398
    move-result v2

    .line 399
    move/from16 v23, v2

    .line 400
    .line 401
    goto :goto_c

    .line 402
    :cond_11
    move/from16 v23, v6

    .line 403
    .line 404
    :goto_c
    if-eqz p1, :cond_12

    .line 405
    .line 406
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPendingBytes()I

    .line 407
    .line 408
    .line 409
    move-result v2

    .line 410
    move/from16 v31, v2

    .line 411
    .line 412
    goto :goto_d

    .line 413
    :cond_12
    const/16 v31, 0x0

    .line 414
    .line 415
    :goto_d
    new-instance v13, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 416
    .line 417
    iget-wide v2, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 418
    .line 419
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 420
    .line 421
    .line 422
    move-result-wide v20

    .line 423
    const/16 v33, 0xfa0

    .line 424
    .line 425
    const/16 v34, 0x0

    .line 426
    .line 427
    const/16 v22, 0x0

    .line 428
    .line 429
    const/16 v24, 0x0

    .line 430
    .line 431
    const-wide/16 v25, 0x0

    .line 432
    .line 433
    const/16 v27, 0x0

    .line 434
    .line 435
    const/16 v28, 0x0

    .line 436
    .line 437
    const-wide/16 v29, 0x0

    .line 438
    .line 439
    move-wide/from16 v18, v2

    .line 440
    .line 441
    invoke-direct/range {v13 .. v34}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 442
    .line 443
    .line 444
    move-wide/from16 v2, v16

    .line 445
    .line 446
    sget-object v4, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 447
    .line 448
    iget-object v5, v1, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 449
    .line 450
    iget-object v11, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 451
    .line 452
    invoke-virtual {v11}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 453
    .line 454
    .line 455
    move-result-object v11

    .line 456
    invoke-virtual {v4, v5, v11, v13}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 457
    .line 458
    .line 459
    iput-wide v2, v1, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 460
    .line 461
    cmp-long v4, v2, v9

    .line 462
    .line 463
    if-lez v4, :cond_13

    .line 464
    .line 465
    invoke-direct {v1, v8}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 466
    .line 467
    .line 468
    :cond_13
    move/from16 v5, v31

    .line 469
    .line 470
    :goto_e
    move-object/from16 v33, v13

    .line 471
    .line 472
    move/from16 v4, v23

    .line 473
    .line 474
    iget-wide v11, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 475
    .line 476
    cmp-long v11, v2, v11

    .line 477
    .line 478
    if-gez v11, :cond_1d

    .line 479
    .line 480
    invoke-direct {v1}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 481
    .line 482
    .line 483
    if-lez v5, :cond_15

    .line 484
    .line 485
    if-eqz v32, :cond_14

    .line 486
    .line 487
    invoke-static {v4, v5}, Ljava/lang/Math;->min(II)I

    .line 488
    .line 489
    .line 490
    move-result v11

    .line 491
    :goto_f
    move-wide/from16 v55, v9

    .line 492
    .line 493
    goto :goto_10

    .line 494
    :cond_14
    move v11, v5

    .line 495
    goto :goto_f

    .line 496
    :cond_15
    int-to-long v11, v4

    .line 497
    move-wide/from16 v55, v9

    .line 498
    .line 499
    iget-wide v9, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 500
    .line 501
    sub-long/2addr v9, v2

    .line 502
    invoke-static {v11, v12, v9, v10}, Ljava/lang/Math;->min(JJ)J

    .line 503
    .line 504
    .line 505
    move-result-wide v9

    .line 506
    long-to-int v11, v9

    .line 507
    :goto_10
    invoke-static {v5, v11}, Ljava/lang/Math;->max(II)I

    .line 508
    .line 509
    .line 510
    move-result v51

    .line 511
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 512
    .line 513
    .line 514
    move-result-wide v40

    .line 515
    const/16 v53, 0x2fef

    .line 516
    .line 517
    const/16 v54, 0x0

    .line 518
    .line 519
    const/16 v34, 0x0

    .line 520
    .line 521
    const/16 v35, 0x0

    .line 522
    .line 523
    const-wide/16 v36, 0x0

    .line 524
    .line 525
    const-wide/16 v38, 0x0

    .line 526
    .line 527
    const/16 v42, 0x0

    .line 528
    .line 529
    const/16 v43, 0x0

    .line 530
    .line 531
    const/16 v44, 0x0

    .line 532
    .line 533
    const-wide/16 v45, 0x0

    .line 534
    .line 535
    const/16 v47, 0x0

    .line 536
    .line 537
    const/16 v48, 0x0

    .line 538
    .line 539
    const-wide/16 v49, 0x0

    .line 540
    .line 541
    const/16 v52, 0x0

    .line 542
    .line 543
    invoke-static/range {v33 .. v54}, Lcom/dsh/mobile/DSHUploadResume$Record;->copy$default(Lcom/dsh/mobile/DSHUploadResume$Record;Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILjava/lang/Object;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 544
    .line 545
    .line 546
    move-result-object v5

    .line 547
    move/from16 v9, v51

    .line 548
    .line 549
    sget-object v10, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 550
    .line 551
    iget-object v12, v1, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 552
    .line 553
    iget-object v13, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 554
    .line 555
    invoke-virtual {v13}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 556
    .line 557
    .line 558
    move-result-object v13

    .line 559
    invoke-virtual {v10, v12, v13, v5}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 560
    .line 561
    .line 562
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 563
    .line 564
    .line 565
    move-result-wide v12

    .line 566
    invoke-direct {v1, v2, v3, v11}, Lcom/dsh/mobile/UploadJob;->readChunk(JI)[B

    .line 567
    .line 568
    .line 569
    move-result-object v0

    .line 570
    const/4 v8, 0x2

    .line 571
    invoke-static {v0, v8}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 572
    .line 573
    .line 574
    move-result-object v0

    .line 575
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 576
    .line 577
    .line 578
    invoke-direct {v1, v14, v15, v0}, Lcom/dsh/mobile/UploadJob;->sendChunk(Ljava/lang/String;ILjava/lang/String;)Lcom/dsh/mobile/UploadJob$ChunkResult;

    .line 579
    .line 580
    .line 581
    move-result-object v0
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0

    .line 582
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$ChunkResult;->getReceived()Ljava/lang/Integer;

    .line 583
    .line 584
    .line 585
    move-result-object v5

    .line 586
    if-eqz v32, :cond_18

    .line 587
    .line 588
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$ChunkResult;->getReceivedBytes()Ljava/lang/Long;

    .line 589
    .line 590
    .line 591
    move-result-object v0

    .line 592
    add-int/lit8 v8, v15, 0x1

    .line 593
    .line 594
    if-eqz v5, :cond_17

    .line 595
    .line 596
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 597
    .line 598
    .line 599
    move-result v5

    .line 600
    if-ne v5, v8, :cond_17

    .line 601
    .line 602
    if-eqz v0, :cond_17

    .line 603
    .line 604
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 605
    .line 606
    .line 607
    move-result-wide v16

    .line 608
    cmp-long v5, v16, v2

    .line 609
    .line 610
    if-lez v5, :cond_17

    .line 611
    .line 612
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 613
    .line 614
    .line 615
    move-result-wide v16

    .line 616
    int-to-long v8, v9

    .line 617
    add-long/2addr v2, v8

    .line 618
    cmp-long v2, v16, v2

    .line 619
    .line 620
    if-gtz v2, :cond_17

    .line 621
    .line 622
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 623
    .line 624
    .line 625
    move-result-wide v2

    .line 626
    iget-wide v8, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 627
    .line 628
    cmp-long v2, v2, v8

    .line 629
    .line 630
    if-gtz v2, :cond_17

    .line 631
    .line 632
    iget-wide v2, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 633
    .line 634
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 635
    .line 636
    .line 637
    move-result-wide v8

    .line 638
    cmp-long v2, v8, v2

    .line 639
    .line 640
    if-eqz v2, :cond_16

    .line 641
    .line 642
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 643
    .line 644
    .line 645
    move-result-wide v2

    .line 646
    const-wide/16 v8, 0x3

    .line 647
    .line 648
    rem-long/2addr v2, v8

    .line 649
    cmp-long v2, v2, v55

    .line 650
    .line 651
    if-nez v2, :cond_17

    .line 652
    .line 653
    :cond_16
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 654
    .line 655
    .line 656
    move-result-wide v2

    .line 657
    :goto_11
    move-wide/from16 v16, v2

    .line 658
    .line 659
    goto :goto_12

    .line 660
    :cond_17
    new-instance v16, Lcom/dsh/mobile/UploadFailure;

    .line 661
    .line 662
    const/16 v22, 0x10

    .line 663
    .line 664
    const/16 v23, 0x0

    .line 665
    .line 666
    const-string v17, "out-of-order"

    .line 667
    .line 668
    const-string v18, "\u5bbf\u4e3b\u5206\u7247\u5b57\u8282\u786e\u8ba4\u4e0e\u5728\u9014\u8303\u56f4\u4e0d\u7b26"

    .line 669
    .line 670
    const/16 v19, 0x0

    .line 671
    .line 672
    const/16 v20, 0x1

    .line 673
    .line 674
    const/16 v21, 0x0

    .line 675
    .line 676
    invoke-direct/range {v16 .. v23}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 677
    .line 678
    .line 679
    throw v16

    .line 680
    :cond_18
    if-eqz v5, :cond_19

    .line 681
    .line 682
    add-int/lit8 v0, v15, 0x1

    .line 683
    .line 684
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 685
    .line 686
    .line 687
    move-result v8

    .line 688
    if-eq v8, v0, :cond_19

    .line 689
    .line 690
    new-instance v16, Lcom/dsh/mobile/UploadFailure;

    .line 691
    .line 692
    new-instance v0, Ljava/lang/StringBuilder;

    .line 693
    .line 694
    const-string v1, "\u5bbf\u4e3b\u5df2\u6536 "

    .line 695
    .line 696
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 697
    .line 698
    .line 699
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 700
    .line 701
    .line 702
    const-string v1, " \u7247\uff0c\u672c\u5730\u4ee5\u4e3a "

    .line 703
    .line 704
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 705
    .line 706
    .line 707
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 708
    .line 709
    .line 710
    const-string v1, " \u7247"

    .line 711
    .line 712
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 713
    .line 714
    .line 715
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 716
    .line 717
    .line 718
    move-result-object v18

    .line 719
    const/16 v22, 0x10

    .line 720
    .line 721
    const/16 v23, 0x0

    .line 722
    .line 723
    const-string v17, "out-of-order"

    .line 724
    .line 725
    const/16 v19, 0x0

    .line 726
    .line 727
    const/16 v20, 0x1

    .line 728
    .line 729
    const/16 v21, 0x0

    .line 730
    .line 731
    invoke-direct/range {v16 .. v23}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 732
    .line 733
    .line 734
    throw v16

    .line 735
    :cond_19
    int-to-long v8, v11

    .line 736
    add-long/2addr v2, v8

    .line 737
    goto :goto_11

    .line 738
    :goto_12
    add-int/lit8 v15, v15, 0x1

    .line 739
    .line 740
    sget-object v2, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 741
    .line 742
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 743
    .line 744
    .line 745
    move-result-wide v8

    .line 746
    sub-long/2addr v8, v12

    .line 747
    move v3, v4

    .line 748
    move-wide v4, v8

    .line 749
    invoke-virtual/range {v2 .. v7}, Lcom/dsh/mobile/UploadJob$Companion;->nextChunkSize(IJII)I

    .line 750
    .line 751
    .line 752
    move-result v23

    .line 753
    new-instance v13, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 754
    .line 755
    iget-wide v2, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 756
    .line 757
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 758
    .line 759
    .line 760
    move-result-wide v20

    .line 761
    const/16 v33, 0x1fa0

    .line 762
    .line 763
    const/16 v34, 0x0

    .line 764
    .line 765
    const/16 v22, 0x0

    .line 766
    .line 767
    const/16 v24, 0x0

    .line 768
    .line 769
    const-wide/16 v25, 0x0

    .line 770
    .line 771
    const/16 v27, 0x0

    .line 772
    .line 773
    const/16 v28, 0x0

    .line 774
    .line 775
    const-wide/16 v29, 0x0

    .line 776
    .line 777
    const/16 v31, 0x0

    .line 778
    .line 779
    move-wide/from16 v18, v2

    .line 780
    .line 781
    invoke-direct/range {v13 .. v34}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 782
    .line 783
    .line 784
    move-wide/from16 v2, v16

    .line 785
    .line 786
    iget-object v0, v1, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 787
    .line 788
    iget-object v4, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 789
    .line 790
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 791
    .line 792
    .line 793
    move-result-object v4

    .line 794
    invoke-virtual {v10, v0, v4, v13}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 795
    .line 796
    .line 797
    iput-wide v2, v1, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 798
    .line 799
    const/4 v0, 0x0

    .line 800
    const/4 v4, 0x1

    .line 801
    const/4 v5, 0x0

    .line 802
    invoke-static {v1, v5, v4, v0}, Lcom/dsh/mobile/UploadJob;->reportProgress$default(Lcom/dsh/mobile/UploadJob;ZILjava/lang/Object;)V

    .line 803
    .line 804
    .line 805
    move-wide/from16 v9, v55

    .line 806
    .line 807
    goto/16 :goto_e

    .line 808
    .line 809
    :catch_0
    move-exception v0

    .line 810
    move v3, v4

    .line 811
    if-eqz v32, :cond_1c

    .line 812
    .line 813
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 814
    .line 815
    .line 816
    move-result v2

    .line 817
    if-nez v2, :cond_1a

    .line 818
    .line 819
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 820
    .line 821
    .line 822
    move-result-object v2

    .line 823
    const-string v4, "too-large"

    .line 824
    .line 825
    invoke-static {v2, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 826
    .line 827
    .line 828
    move-result v2

    .line 829
    if-eqz v2, :cond_1c

    .line 830
    .line 831
    :cond_1a
    sget-object v2, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 832
    .line 833
    div-int/lit8 v4, v3, 0x2

    .line 834
    .line 835
    invoke-virtual {v2, v4}, Lcom/dsh/mobile/UploadJob$Companion;->align3(I)I

    .line 836
    .line 837
    .line 838
    move-result v2

    .line 839
    invoke-static {v6, v2}, Ljava/lang/Math;->max(II)I

    .line 840
    .line 841
    .line 842
    move-result v2

    .line 843
    if-ge v2, v3, :cond_1c

    .line 844
    .line 845
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 846
    .line 847
    .line 848
    move-result-wide v64

    .line 849
    const/16 v77, 0x3faf

    .line 850
    .line 851
    const/16 v78, 0x0

    .line 852
    .line 853
    const/16 v58, 0x0

    .line 854
    .line 855
    const/16 v59, 0x0

    .line 856
    .line 857
    const-wide/16 v60, 0x0

    .line 858
    .line 859
    const-wide/16 v62, 0x0

    .line 860
    .line 861
    const/16 v66, 0x0

    .line 862
    .line 863
    const/16 v68, 0x0

    .line 864
    .line 865
    const-wide/16 v69, 0x0

    .line 866
    .line 867
    const/16 v71, 0x0

    .line 868
    .line 869
    const/16 v72, 0x0

    .line 870
    .line 871
    const-wide/16 v73, 0x0

    .line 872
    .line 873
    const/16 v75, 0x0

    .line 874
    .line 875
    const/16 v76, 0x0

    .line 876
    .line 877
    move/from16 v67, v2

    .line 878
    .line 879
    move-object/from16 v57, v5

    .line 880
    .line 881
    invoke-static/range {v57 .. v78}, Lcom/dsh/mobile/DSHUploadResume$Record;->copy$default(Lcom/dsh/mobile/DSHUploadResume$Record;Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILjava/lang/Object;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 882
    .line 883
    .line 884
    move-result-object v2

    .line 885
    sget-object v3, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 886
    .line 887
    iget-object v4, v1, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 888
    .line 889
    iget-object v1, v1, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 890
    .line 891
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 892
    .line 893
    .line 894
    move-result-object v1

    .line 895
    invoke-virtual {v3, v4, v1, v2}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 896
    .line 897
    .line 898
    new-instance v5, Lcom/dsh/mobile/UploadFailure;

    .line 899
    .line 900
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 901
    .line 902
    .line 903
    move-result-object v6

    .line 904
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 905
    .line 906
    .line 907
    move-result-object v0

    .line 908
    if-nez v0, :cond_1b

    .line 909
    .line 910
    const-string v0, "\u5206\u7247\u91cd\u8bd5"

    .line 911
    .line 912
    :cond_1b
    move-object v7, v0

    .line 913
    const/16 v11, 0x18

    .line 914
    .line 915
    const/4 v12, 0x0

    .line 916
    const/4 v8, 0x1

    .line 917
    const/4 v9, 0x0

    .line 918
    const/4 v10, 0x0

    .line 919
    invoke-direct/range {v5 .. v12}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 920
    .line 921
    .line 922
    throw v5

    .line 923
    :cond_1c
    throw v0

    .line 924
    :cond_1d
    invoke-direct {v1, v14}, Lcom/dsh/mobile/UploadJob;->finishUpload(Ljava/lang/String;)Lcom/dsh/mobile/UploadJob$FinishResult;

    .line 925
    .line 926
    .line 927
    move-result-object v0

    .line 928
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getName()Ljava/lang/String;

    .line 929
    .line 930
    .line 931
    move-result-object v3

    .line 932
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getBytes()J

    .line 933
    .line 934
    .line 935
    move-result-wide v4

    .line 936
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getPath()Ljava/lang/String;

    .line 937
    .line 938
    .line 939
    move-result-object v6

    .line 940
    move-object v2, v14

    .line 941
    move-object/from16 v7, v33

    .line 942
    .line 943
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/UploadJob;->settleAfterFinish(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 944
    .line 945
    .line 946
    iget-wide v2, v1, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 947
    .line 948
    iput-wide v2, v1, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 949
    .line 950
    const/4 v4, 0x1

    .line 951
    invoke-direct {v1, v4}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 952
    .line 953
    .line 954
    new-instance v18, Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 955
    .line 956
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getName()Ljava/lang/String;

    .line 957
    .line 958
    .line 959
    move-result-object v20

    .line 960
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getBytes()J

    .line 961
    .line 962
    .line 963
    move-result-wide v21

    .line 964
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishResult;->getPath()Ljava/lang/String;

    .line 965
    .line 966
    .line 967
    move-result-object v23

    .line 968
    move-object/from16 v19, v14

    .line 969
    .line 970
    invoke-direct/range {v18 .. v23}, Lcom/dsh/mobile/UploadJob$FinishedUpload;-><init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)V

    .line 971
    .line 972
    .line 973
    return-object v18
.end method

.method private final settleAfterFinish(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V
    .locals 26

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 4
    .line 5
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getRetainCompletion()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    sget-object v1, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 12
    .line 13
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 14
    .line 15
    iget-object v3, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 16
    .line 17
    invoke-virtual {v3}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    iget-wide v7, v0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 22
    .line 23
    const/16 v24, 0x31fb

    .line 24
    .line 25
    const/16 v25, 0x0

    .line 26
    .line 27
    const/4 v5, 0x0

    .line 28
    const/4 v6, 0x0

    .line 29
    const-wide/16 v9, 0x0

    .line 30
    .line 31
    const-wide/16 v11, 0x0

    .line 32
    .line 33
    const/4 v13, 0x0

    .line 34
    const/4 v14, 0x0

    .line 35
    const/4 v15, 0x0

    .line 36
    const-wide/16 v16, 0x0

    .line 37
    .line 38
    const/16 v22, 0x0

    .line 39
    .line 40
    const/16 v23, 0x0

    .line 41
    .line 42
    move-object/from16 v19, p2

    .line 43
    .line 44
    move-wide/from16 v20, p3

    .line 45
    .line 46
    move-object/from16 v18, p5

    .line 47
    .line 48
    move-object/from16 v4, p6

    .line 49
    .line 50
    invoke-static/range {v4 .. v25}, Lcom/dsh/mobile/DSHUploadResume$Record;->copy$default(Lcom/dsh/mobile/DSHUploadResume$Record;Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILjava/lang/Object;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-virtual {v1, v2, v3, v0}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :cond_0
    sget-object v1, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 59
    .line 60
    iget-object v2, v0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 61
    .line 62
    iget-object v0, v0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 63
    .line 64
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-virtual {v1, v2, v0}, Lcom/dsh/mobile/DSHUploadResume;->forget(Landroid/content/Context;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-void
.end method

.method private final sleepCancellable(J)V
    .locals 2

    .line 1
    :goto_0
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 8
    .line 9
    .line 10
    const-wide/16 v0, 0xc8

    .line 11
    .line 12
    invoke-static {p1, p2, v0, v1}, Ljava/lang/Math;->min(JJ)J

    .line 13
    .line 14
    .line 15
    move-result-wide v0

    .line 16
    invoke-static {v0, v1}, Ljava/lang/Thread;->sleep(J)V

    .line 17
    .line 18
    .line 19
    sub-long/2addr p1, v0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    return-void
.end method

.method private final uploadAuthRejected(ILjava/lang/String;)Z
    .locals 0

    .line 1
    const/16 p0, 0x191

    .line 2
    .line 3
    if-eq p1, p0, :cond_1

    .line 4
    .line 5
    const/16 p0, 0x193

    .line 6
    .line 7
    if-ne p1, p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    const-string p0, "unauthorized"

    .line 16
    .line 17
    invoke-virtual {p2, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-nez p0, :cond_1

    .line 22
    .line 23
    const-string p0, "e2ee-unknown-device"

    .line 24
    .line 25
    invoke-virtual {p2, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-nez p0, :cond_1

    .line 30
    .line 31
    const-string p0, "device-revoked"

    .line 32
    .line 33
    invoke-virtual {p2, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-nez p0, :cond_1

    .line 38
    .line 39
    const-string p0, "device-expired"

    .line 40
    .line 41
    invoke-virtual {p2, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    if-nez p0, :cond_1

    .line 46
    .line 47
    :cond_0
    const/4 p0, 0x0

    .line 48
    return p0

    .line 49
    :cond_1
    const/4 p0, 0x1

    .line 50
    return p0
.end method

.method private final uploadOnce()Lcom/dsh/mobile/UploadJob$FinishedUpload;
    .locals 7

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 6
    .line 7
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iget-wide v3, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 12
    .line 13
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 14
    .line 15
    .line 16
    move-result-wide v5

    .line 17
    invoke-virtual/range {v0 .. v6}, Lcom/dsh/mobile/DSHUploadResume;->load(Landroid/content/Context;Ljava/lang/String;JJ)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    const/4 v2, 0x0

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    invoke-virtual {v1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWire()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    const-string v4, "json"

    .line 29
    .line 30
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    if-eqz v3, :cond_0

    .line 35
    .line 36
    invoke-virtual {v1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedPath()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    if-nez v3, :cond_0

    .line 41
    .line 42
    invoke-virtual {v1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 43
    .line 44
    .line 45
    move-result-wide v3

    .line 46
    iget-wide v5, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 47
    .line 48
    cmp-long v3, v3, v5

    .line 49
    .line 50
    if-gez v3, :cond_0

    .line 51
    .line 52
    invoke-virtual {v1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 53
    .line 54
    .line 55
    move-result v3

    .line 56
    if-gtz v3, :cond_0

    .line 57
    .line 58
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 59
    .line 60
    iget-object v3, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 61
    .line 62
    invoke-virtual {v3}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    invoke-virtual {v0, v1, v3}, Lcom/dsh/mobile/DSHUploadResume;->forget(Landroid/content/Context;Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    move-object v1, v2

    .line 70
    :cond_0
    :try_start_0
    invoke-direct {p0, v1}, Lcom/dsh/mobile/UploadJob;->sendFrom(Lcom/dsh/mobile/DSHUploadResume$Record;)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 71
    .line 72
    .line 73
    move-result-object p0
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0

    .line 74
    return-object p0

    .line 75
    :catch_0
    move-exception v0

    .line 76
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getRestartable()Z

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    if-eqz v1, :cond_1

    .line 81
    .line 82
    iget-boolean v1, p0, Lcom/dsh/mobile/UploadJob;->restarted:Z

    .line 83
    .line 84
    if-nez v1, :cond_1

    .line 85
    .line 86
    const/4 v0, 0x1

    .line 87
    iput-boolean v0, p0, Lcom/dsh/mobile/UploadJob;->restarted:Z

    .line 88
    .line 89
    sget-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 90
    .line 91
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 92
    .line 93
    iget-object v3, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 94
    .line 95
    invoke-virtual {v3}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    invoke-virtual {v0, v1, v3}, Lcom/dsh/mobile/DSHUploadResume;->forget(Landroid/content/Context;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-direct {p0, v2}, Lcom/dsh/mobile/UploadJob;->sendFrom(Lcom/dsh/mobile/DSHUploadResume$Record;)Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0

    .line 107
    :cond_1
    throw v0
.end method

.method private final wholeNumber(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Long;
    .locals 4

    .line 1
    invoke-virtual {p1, p2}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    instance-of p1, p0, Ljava/lang/Number;

    .line 6
    .line 7
    const/4 p2, 0x0

    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    check-cast p0, Ljava/lang/Number;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object p0, p2

    .line 14
    :goto_0
    if-eqz p0, :cond_1

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Number;->doubleValue()D

    .line 17
    .line 18
    .line 19
    move-result-wide p0

    .line 20
    invoke-static {p0, p1}, Ljava/lang/Math;->abs(D)D

    .line 21
    .line 22
    .line 23
    move-result-wide v0

    .line 24
    const-wide v2, 0x7fefffffffffffffL    # Double.MAX_VALUE

    .line 25
    .line 26
    .line 27
    .line 28
    .line 29
    cmpg-double v0, v0, v2

    .line 30
    .line 31
    if-gtz v0, :cond_1

    .line 32
    .line 33
    const-wide/16 v0, 0x0

    .line 34
    .line 35
    cmpg-double v0, p0, v0

    .line 36
    .line 37
    if-ltz v0, :cond_1

    .line 38
    .line 39
    const-wide v0, 0x433fffffffffffffL    # 9.007199254740991E15

    .line 40
    .line 41
    .line 42
    .line 43
    .line 44
    cmpl-double v0, p0, v0

    .line 45
    .line 46
    if-gtz v0, :cond_1

    .line 47
    .line 48
    double-to-long v0, p0

    .line 49
    long-to-double v2, v0

    .line 50
    cmpg-double p0, v2, p0

    .line 51
    .line 52
    if-nez p0, :cond_1

    .line 53
    .line 54
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    return-object p0

    .line 59
    :cond_1
    return-object p2
.end method

.method private final withBackoff(Lsy0;)Ljava/lang/Object;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(",
            "Lsy0;",
            ")TT;"
        }
    .end annotation

    .line 1
    const-wide/16 v0, 0x3e8

    .line 2
    .line 3
    :cond_0
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 4
    .line 5
    .line 6
    iget-wide v2, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 7
    .line 8
    :try_start_0
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    return-object p0

    .line 13
    :catch_0
    move-exception v4

    .line 14
    invoke-virtual {v4}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 15
    .line 16
    .line 17
    move-result v5

    .line 18
    if-eqz v5, :cond_1

    .line 19
    .line 20
    invoke-direct {p0, v2, v3}, Lcom/dsh/mobile/UploadJob;->noteRetryProgress(J)V

    .line 21
    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    iput-boolean v2, p0, Lcom/dsh/mobile/UploadJob;->waiting:Z

    .line 25
    .line 26
    invoke-direct {p0, v2}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 27
    .line 28
    .line 29
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/UploadJob;->sleepCancellable(J)V

    .line 30
    .line 31
    .line 32
    const/4 v3, 0x0

    .line 33
    iput-boolean v3, p0, Lcom/dsh/mobile/UploadJob;->waiting:Z

    .line 34
    .line 35
    invoke-direct {p0, v2}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 36
    .line 37
    .line 38
    shl-long/2addr v0, v2

    .line 39
    const-wide/16 v2, 0x7530

    .line 40
    .line 41
    cmp-long v4, v0, v2

    .line 42
    .line 43
    if-lez v4, :cond_0

    .line 44
    .line 45
    move-wide v0, v2

    .line 46
    goto :goto_0

    .line 47
    :cond_1
    throw v4
.end method


# virtual methods
.method public final abort(Lcom/dsh/mobile/UploadFailure;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob;->forced:Lcom/dsh/mobile/UploadFailure;

    .line 5
    .line 6
    const/4 p1, 0x1

    .line 7
    iput-boolean p1, p0, Lcom/dsh/mobile/UploadJob;->cancelled:Z

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->cancelInFlight()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final cancel()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/UploadJob;->cancelled:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->cancelInFlight()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final fail(Ljava/lang/String;Ljava/lang/String;)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/dsh/mobile/UploadOutcome;

    .line 5
    .line 6
    const/16 v10, 0xf8

    .line 7
    .line 8
    const/4 v11, 0x0

    .line 9
    const/4 v1, 0x0

    .line 10
    const/4 v4, 0x0

    .line 11
    const/4 v5, 0x0

    .line 12
    const-wide/16 v6, 0x0

    .line 13
    .line 14
    const/4 v8, 0x0

    .line 15
    const/4 v9, 0x0

    .line 16
    move-object v2, p1

    .line 17
    move-object v3, p2

    .line 18
    invoke-direct/range {v0 .. v11}, Lcom/dsh/mobile/UploadOutcome;-><init>(ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 19
    .line 20
    .line 21
    invoke-direct {p0, v0}, Lcom/dsh/mobile/UploadJob;->finishEvent(Lcom/dsh/mobile/UploadOutcome;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final getRequestId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadConfig;->getRequestId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final label()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadConfig;->getName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final percent()I
    .locals 6

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v2, v0, v2

    .line 6
    .line 7
    if-gtz v2, :cond_0

    .line 8
    .line 9
    const/4 p0, -0x1

    .line 10
    return p0

    .line 11
    :cond_0
    iget-wide v2, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 12
    .line 13
    const-wide/16 v4, 0x64

    .line 14
    .line 15
    mul-long/2addr v2, v4

    .line 16
    div-long/2addr v2, v0

    .line 17
    long-to-int p0, v2

    .line 18
    const/4 v0, 0x0

    .line 19
    const/16 v1, 0x64

    .line 20
    .line 21
    invoke-static {p0, v0, v1}, Lhw3;->c(III)I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0
.end method

.method public final run()V
    .locals 14

    .line 1
    :try_start_0
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->checkCancelled()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->prepare()V

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->context:Landroid/content/Context;

    .line 10
    .line 11
    iget-object v2, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 12
    .line 13
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    iget-wide v3, p0, Lcom/dsh/mobile/UploadJob;->totalBytes:J

    .line 18
    .line 19
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 20
    .line 21
    .line 22
    move-result-wide v5

    .line 23
    invoke-virtual/range {v0 .. v6}, Lcom/dsh/mobile/DSHUploadResume;->load(Landroid/content/Context;Ljava/lang/String;JJ)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    invoke-virtual {v0}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 30
    .line 31
    .line 32
    move-result-wide v0

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    const-wide/16 v0, 0x0

    .line 35
    .line 36
    :goto_0
    iput-wide v0, p0, Lcom/dsh/mobile/UploadJob;->sentBytes:J

    .line 37
    .line 38
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 39
    .line 40
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadConfig;->getEncrypted()Z

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    if-eqz v0, :cond_1

    .line 45
    .line 46
    sget-object v0, Lcom/dsh/mobile/DeviceEnvelope;->INSTANCE:Lcom/dsh/mobile/DeviceEnvelope;

    .line 47
    .line 48
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->config:Lcom/dsh/mobile/UploadConfig;

    .line 49
    .line 50
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadConfig;->getDeviceKey()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/DeviceEnvelope;->derive(Ljava/lang/String;)Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iput-object v0, p0, Lcom/dsh/mobile/UploadJob;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 59
    .line 60
    if-nez v0, :cond_1

    .line 61
    .line 62
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 63
    .line 64
    const-string v2, "e2ee-no-session-key"

    .line 65
    .line 66
    const-string v3, "deviceKey \u89e3\u4e0d\u51fa\u4f1a\u8bdd\u5bc6\u94a5"

    .line 67
    .line 68
    const/16 v7, 0x18

    .line 69
    .line 70
    const/4 v8, 0x0

    .line 71
    const/4 v4, 0x0

    .line 72
    const/4 v5, 0x0

    .line 73
    const/4 v6, 0x0

    .line 74
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 75
    .line 76
    .line 77
    throw v1

    .line 78
    :cond_1
    new-instance v0, Lh32;

    .line 79
    .line 80
    const/16 v1, 0x10

    .line 81
    .line 82
    invoke-direct {v0, p0, v1}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 83
    .line 84
    .line 85
    invoke-direct {p0, v0}, Lcom/dsh/mobile/UploadJob;->withBackoff(Lsy0;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    check-cast v0, Lcom/dsh/mobile/UploadJob$FinishedUpload;

    .line 90
    .line 91
    new-instance v1, Lcom/dsh/mobile/UploadOutcome;

    .line 92
    .line 93
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishedUpload;->getPath()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v5

    .line 97
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishedUpload;->getName()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v6

    .line 101
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishedUpload;->getBytes()J

    .line 102
    .line 103
    .line 104
    move-result-wide v7

    .line 105
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadJob$FinishedUpload;->getUploadId()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v9

    .line 109
    const/16 v11, 0x86

    .line 110
    .line 111
    const/4 v12, 0x0

    .line 112
    const/4 v2, 0x1

    .line 113
    const/4 v3, 0x0

    .line 114
    const/4 v4, 0x0

    .line 115
    const/4 v10, 0x0

    .line 116
    invoke-direct/range {v1 .. v12}, Lcom/dsh/mobile/UploadOutcome;-><init>(ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :catchall_0
    move-exception v0

    .line 121
    :try_start_1
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->forced:Lcom/dsh/mobile/UploadFailure;

    .line 122
    .line 123
    if-nez v1, :cond_2

    .line 124
    .line 125
    new-instance v2, Lcom/dsh/mobile/UploadFailure;

    .line 126
    .line 127
    const-string v3, "network"

    .line 128
    .line 129
    sget-object v1, Lcom/dsh/mobile/UploadJob;->Companion:Lcom/dsh/mobile/UploadJob$Companion;

    .line 130
    .line 131
    invoke-virtual {v1, v0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v4

    .line 135
    const/16 v8, 0x18

    .line 136
    .line 137
    const/4 v9, 0x0

    .line 138
    const/4 v5, 0x1

    .line 139
    const/4 v6, 0x0

    .line 140
    const/4 v7, 0x0

    .line 141
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 142
    .line 143
    .line 144
    move-object v1, v2

    .line 145
    :cond_2
    new-instance v2, Lcom/dsh/mobile/UploadOutcome;

    .line 146
    .line 147
    invoke-virtual {v1}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v4

    .line 151
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v5

    .line 155
    iget-object v11, p0, Lcom/dsh/mobile/UploadJob;->lastStatus:Ljava/lang/Integer;

    .line 156
    .line 157
    const/16 v12, 0x78

    .line 158
    .line 159
    const/4 v13, 0x0

    .line 160
    const/4 v3, 0x0

    .line 161
    const/4 v6, 0x0

    .line 162
    const/4 v7, 0x0

    .line 163
    const-wide/16 v8, 0x0

    .line 164
    .line 165
    const/4 v10, 0x0

    .line 166
    invoke-direct/range {v2 .. v13}, Lcom/dsh/mobile/UploadOutcome;-><init>(ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 167
    .line 168
    .line 169
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->close()V

    .line 170
    .line 171
    .line 172
    move-object v1, v2

    .line 173
    goto :goto_2

    .line 174
    :catch_0
    move-exception v0

    .line 175
    :try_start_2
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob;->forced:Lcom/dsh/mobile/UploadFailure;

    .line 176
    .line 177
    if-eqz v1, :cond_3

    .line 178
    .line 179
    move-object v0, v1

    .line 180
    :cond_3
    new-instance v1, Lcom/dsh/mobile/UploadOutcome;

    .line 181
    .line 182
    invoke-virtual {v0}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v3

    .line 186
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v4

    .line 190
    iget-object v10, p0, Lcom/dsh/mobile/UploadJob;->lastStatus:Ljava/lang/Integer;

    .line 191
    .line 192
    const/16 v11, 0x78

    .line 193
    .line 194
    const/4 v12, 0x0

    .line 195
    const/4 v2, 0x0

    .line 196
    const/4 v5, 0x0

    .line 197
    const/4 v6, 0x0

    .line 198
    const-wide/16 v7, 0x0

    .line 199
    .line 200
    const/4 v9, 0x0

    .line 201
    invoke-direct/range {v1 .. v12}, Lcom/dsh/mobile/UploadOutcome;-><init>(ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 202
    .line 203
    .line 204
    :goto_1
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->close()V

    .line 205
    .line 206
    .line 207
    :goto_2
    const/4 v0, 0x0

    .line 208
    iput-boolean v0, p0, Lcom/dsh/mobile/UploadJob;->waiting:Z

    .line 209
    .line 210
    const/4 v0, 0x1

    .line 211
    invoke-direct {p0, v0}, Lcom/dsh/mobile/UploadJob;->reportProgress(Z)V

    .line 212
    .line 213
    .line 214
    invoke-direct {p0, v1}, Lcom/dsh/mobile/UploadJob;->finishEvent(Lcom/dsh/mobile/UploadOutcome;)V

    .line 215
    .line 216
    .line 217
    return-void

    .line 218
    :catchall_1
    move-exception v0

    .line 219
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob;->close()V

    .line 220
    .line 221
    .line 222
    throw v0
.end method
