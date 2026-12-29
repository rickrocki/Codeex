.class final Lcom/dsh/mobile/UploadJob$BinWindow;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "BinWindow"
.end annotation


# instance fields
.field private acked:J

.field private backoff:J

.field private concurrency:I

.field private nextOffset:J

.field private pieceBytes:I

.field final synthetic this$0:Lcom/dsh/mobile/UploadJob;

.field private final uploadId:Ljava/lang/String;

.field private final windowBytes:J


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;JIIJ)V
    .locals 6

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 5
    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->uploadId:Ljava/lang/String;

    .line 10
    .line 11
    iput p5, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 12
    .line 13
    iput-wide p7, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->windowBytes:J

    .line 14
    .line 15
    const-wide/16 v2, 0x0

    .line 16
    .line 17
    invoke-static {p1}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 18
    .line 19
    .line 20
    move-result-wide v4

    .line 21
    move-wide v0, p3

    .line 22
    invoke-static/range {v0 .. v5}, Lhw3;->d(JJJ)J

    .line 23
    .line 24
    .line 25
    move-result-wide p1

    .line 26
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 27
    .line 28
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 29
    .line 30
    const/4 p1, 0x1

    .line 31
    const/16 p2, 0x8

    .line 32
    .line 33
    invoke-static {p6, p1, p2}, Lhw3;->c(III)I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    iput p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 38
    .line 39
    const-wide/16 p1, 0x3e8

    .line 40
    .line 41
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->backoff:J

    .line 42
    .line 43
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/UploadJob$BinWindow;J)Lcom/dsh/mobile/UploadJob$Piece;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/UploadJob$BinWindow;->pump$lambda$1(Lcom/dsh/mobile/UploadJob$BinWindow;J)Lcom/dsh/mobile/UploadJob$Piece;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/dsh/mobile/UploadJob;Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/UploadJob$BinWindow;->pump$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final nextPiece()Ljava/lang/Long;
    .locals 6

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 2
    .line 3
    iget-object v2, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 4
    .line 5
    invoke-static {v2}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 6
    .line 7
    .line 8
    move-result-wide v2

    .line 9
    cmp-long v0, v0, v2

    .line 10
    .line 11
    if-ltz v0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return-object p0

    .line 15
    :cond_0
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->windowBytes:J

    .line 16
    .line 17
    const-wide/16 v2, 0x0

    .line 18
    .line 19
    cmp-long v2, v0, v2

    .line 20
    .line 21
    iget v3, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 22
    .line 23
    if-lez v2, :cond_1

    .line 24
    .line 25
    int-to-long v2, v3

    .line 26
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->min(JJ)J

    .line 27
    .line 28
    .line 29
    move-result-wide v0

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    int-to-long v0, v3

    .line 32
    :goto_0
    iget-wide v2, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 33
    .line 34
    iget-object v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 35
    .line 36
    invoke-static {v4}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 37
    .line 38
    .line 39
    move-result-wide v4

    .line 40
    sub-long/2addr v4, v2

    .line 41
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->min(JJ)J

    .line 42
    .line 43
    .line 44
    move-result-wide v0

    .line 45
    add-long/2addr v0, v2

    .line 46
    iput-wide v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 47
    .line 48
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method

.method private static final pump$lambda$0(Lcom/dsh/mobile/UploadJob;Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob;->getRequestId()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/16 v1, 0x8

    .line 8
    .line 9
    invoke-static {v1, p0}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    const-string v1, "dsh-upload-"

    .line 14
    .line 15
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-direct {v0, p1, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x1

    .line 23
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 24
    .line 25
    .line 26
    return-object v0
.end method

.method private static final pump$lambda$1(Lcom/dsh/mobile/UploadJob$BinWindow;J)Lcom/dsh/mobile/UploadJob$Piece;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/UploadJob$BinWindow;->sendPiece(J)Lcom/dsh/mobile/UploadJob$Piece;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final remember()V
    .locals 3

    .line 1
    sget-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 4
    .line 5
    invoke-static {v1}, Lcom/dsh/mobile/UploadJob;->access$getContext$p(Lcom/dsh/mobile/UploadJob;)Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    iget-object v2, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 10
    .line 11
    invoke-static {v2}, Lcom/dsh/mobile/UploadJob;->access$getConfig$p(Lcom/dsh/mobile/UploadJob;)Lcom/dsh/mobile/UploadConfig;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {v2}, Lcom/dsh/mobile/UploadConfig;->getResumeKey()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    invoke-virtual {p0}, Lcom/dsh/mobile/UploadJob$BinWindow;->record()Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {v0, v1, v2, p0}, Lcom/dsh/mobile/DSHUploadResume;->save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private final sendPiece(J)Lcom/dsh/mobile/UploadJob$Piece;
    .locals 13

    .line 1
    const-string v0, "received"

    .line 2
    .line 3
    :try_start_0
    iget-object v3, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 4
    .line 5
    invoke-static {v3}, Lcom/dsh/mobile/UploadJob;->access$checkCancelled(Lcom/dsh/mobile/UploadJob;)V

    .line 6
    .line 7
    .line 8
    iget v3, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 9
    .line 10
    int-to-long v3, v3

    .line 11
    iget-object v5, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 12
    .line 13
    invoke-static {v5}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 14
    .line 15
    .line 16
    move-result-wide v5

    .line 17
    sub-long/2addr v5, p1

    .line 18
    iget-wide v7, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->windowBytes:J

    .line 19
    .line 20
    const-wide/16 v9, 0x0

    .line 21
    .line 22
    cmp-long v9, v7, v9

    .line 23
    .line 24
    if-gtz v9, :cond_0

    .line 25
    .line 26
    const-wide v7, 0x7fffffffffffffffL

    .line 27
    .line 28
    .line 29
    .line 30
    .line 31
    :cond_0
    invoke-static {v5, v6, v7, v8}, Ljava/lang/Math;->min(JJ)J

    .line 32
    .line 33
    .line 34
    move-result-wide v5

    .line 35
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->min(JJ)J

    .line 36
    .line 37
    .line 38
    move-result-wide v3

    .line 39
    long-to-int v3, v3

    .line 40
    iget-object v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 41
    .line 42
    invoke-static {v4, p1, p2, v3}, Lcom/dsh/mobile/UploadJob;->access$readChunk(Lcom/dsh/mobile/UploadJob;JI)[B

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    iget-object v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 47
    .line 48
    iget-object v5, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->uploadId:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v4, v5, p1, p2, v3}, Lcom/dsh/mobile/UploadJob;->access$postBinChunk(Lcom/dsh/mobile/UploadJob;Ljava/lang/String;J[B)Lorg/json/JSONObject;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    invoke-virtual {v3, v0}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    if-eqz v4, :cond_1

    .line 59
    .line 60
    new-instance v4, Lcom/dsh/mobile/UploadJob$Piece;

    .line 61
    .line 62
    iget-wide v5, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 63
    .line 64
    invoke-virtual {v3, v0, v5, v6}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 65
    .line 66
    .line 67
    move-result-wide v7

    .line 68
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 69
    .line 70
    invoke-static {p0}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 71
    .line 72
    .line 73
    move-result-wide v11

    .line 74
    const-wide/16 v9, 0x0

    .line 75
    .line 76
    invoke-static/range {v7 .. v12}, Lhw3;->d(JJJ)J

    .line 77
    .line 78
    .line 79
    move-result-wide v5

    .line 80
    move-object v0, v4

    .line 81
    move-wide v3, v5

    .line 82
    const/4 v6, 0x4

    .line 83
    const/4 v7, 0x0

    .line 84
    const/4 v5, 0x0

    .line 85
    move-wide v1, p1

    .line 86
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadJob$Piece;-><init>(JJLcom/dsh/mobile/UploadFailure;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 87
    .line 88
    .line 89
    return-object v0

    .line 90
    :cond_1
    new-instance v0, Lcom/dsh/mobile/UploadFailure;

    .line 91
    .line 92
    const-string v1, "network"

    .line 93
    .line 94
    const-string v2, "\u5bbf\u4e3b\u6ca1\u56de received"

    .line 95
    .line 96
    const/16 v6, 0x18

    .line 97
    .line 98
    const/4 v7, 0x0

    .line 99
    const/4 v3, 0x1

    .line 100
    const/4 v4, 0x0

    .line 101
    const/4 v5, 0x0

    .line 102
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 103
    .line 104
    .line 105
    throw v0
    :try_end_0
    .catch Lcom/dsh/mobile/UploadFailure; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 106
    :catchall_0
    move-exception v0

    .line 107
    move-object p0, v0

    .line 108
    new-instance v0, Lcom/dsh/mobile/UploadJob$Piece;

    .line 109
    .line 110
    new-instance v1, Lcom/dsh/mobile/UploadFailure;

    .line 111
    .line 112
    invoke-static {}, Lcom/dsh/mobile/UploadJob;->access$getCompanion$p()Lcom/dsh/mobile/UploadJob$Companion;

    .line 113
    .line 114
    .line 115
    move-result-object v2

    .line 116
    invoke-virtual {v2, p0}, Lcom/dsh/mobile/UploadJob$Companion;->reason(Ljava/lang/Throwable;)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v3

    .line 120
    const/16 v7, 0x18

    .line 121
    .line 122
    const/4 v8, 0x0

    .line 123
    const-string v2, "network"

    .line 124
    .line 125
    const/4 v4, 0x1

    .line 126
    const/4 v5, 0x0

    .line 127
    const/4 v6, 0x0

    .line 128
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 129
    .line 130
    .line 131
    const-wide/16 v3, -0x1

    .line 132
    .line 133
    move-object v5, v1

    .line 134
    move-wide v1, p1

    .line 135
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/UploadJob$Piece;-><init>(JJLcom/dsh/mobile/UploadFailure;)V

    .line 136
    .line 137
    .line 138
    goto :goto_0

    .line 139
    :catch_0
    move-exception v0

    .line 140
    move-object p0, v0

    .line 141
    move-object v5, p0

    .line 142
    new-instance v0, Lcom/dsh/mobile/UploadJob$Piece;

    .line 143
    .line 144
    const-wide/16 v3, -0x1

    .line 145
    .line 146
    move-wide v1, p1

    .line 147
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/UploadJob$Piece;-><init>(JJLcom/dsh/mobile/UploadFailure;)V

    .line 148
    .line 149
    .line 150
    :goto_0
    return-object v0
.end method


# virtual methods
.method public final pump()V
    .locals 15

    .line 1
    sget-object v2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 4
    .line 5
    iget-wide v3, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 6
    .line 7
    invoke-static {v0, v3, v4}, Lcom/dsh/mobile/UploadJob;->access$setSentBytes$p(Lcom/dsh/mobile/UploadJob;J)V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 11
    .line 12
    const/4 v3, 0x1

    .line 13
    invoke-static {v0, v3}, Lcom/dsh/mobile/UploadJob;->access$reportProgress(Lcom/dsh/mobile/UploadJob;Z)V

    .line 14
    .line 15
    .line 16
    :goto_0
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 17
    .line 18
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 19
    .line 20
    invoke-static {v0}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 21
    .line 22
    .line 23
    move-result-wide v6

    .line 24
    cmp-long v0, v4, v6

    .line 25
    .line 26
    if-gez v0, :cond_c

    .line 27
    .line 28
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 29
    .line 30
    invoke-static {v0}, Lcom/dsh/mobile/UploadJob;->access$checkCancelled(Lcom/dsh/mobile/UploadJob;)V

    .line 31
    .line 32
    .line 33
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 34
    .line 35
    iput-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 36
    .line 37
    iget v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 38
    .line 39
    iget-object v6, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 40
    .line 41
    new-instance v7, Lcom/dsh/mobile/p;

    .line 42
    .line 43
    invoke-direct {v7, v6}, Lcom/dsh/mobile/p;-><init>(Lcom/dsh/mobile/UploadJob;)V

    .line 44
    .line 45
    .line 46
    invoke-static {v0, v7}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 47
    .line 48
    .line 49
    move-result-object v6

    .line 50
    new-instance v0, Ljava/util/concurrent/ExecutorCompletionService;

    .line 51
    .line 52
    invoke-direct {v0, v6}, Ljava/util/concurrent/ExecutorCompletionService;-><init>(Ljava/util/concurrent/Executor;)V

    .line 53
    .line 54
    .line 55
    new-instance v7, Ljava/util/HashSet;

    .line 56
    .line 57
    invoke-direct {v7}, Ljava/util/HashSet;-><init>()V

    .line 58
    .line 59
    .line 60
    :cond_0
    :goto_1
    const/4 v10, 0x0

    .line 61
    :try_start_0
    iget-wide v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 62
    .line 63
    iget-object v13, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 64
    .line 65
    invoke-static {v13}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 66
    .line 67
    .line 68
    move-result-wide v13

    .line 69
    cmp-long v11, v11, v13

    .line 70
    .line 71
    const/4 v12, 0x0

    .line 72
    if-gez v11, :cond_6

    .line 73
    .line 74
    iget-object v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 75
    .line 76
    invoke-static {v11}, Lcom/dsh/mobile/UploadJob;->access$checkCancelled(Lcom/dsh/mobile/UploadJob;)V

    .line 77
    .line 78
    .line 79
    :goto_2
    invoke-virtual {v7}, Ljava/util/HashSet;->size()I

    .line 80
    .line 81
    .line 82
    move-result v11

    .line 83
    iget v13, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 84
    .line 85
    if-ge v11, v13, :cond_1

    .line 86
    .line 87
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob$BinWindow;->nextPiece()Ljava/lang/Long;

    .line 88
    .line 89
    .line 90
    move-result-object v11

    .line 91
    if-eqz v11, :cond_1

    .line 92
    .line 93
    invoke-virtual {v11}, Ljava/lang/Long;->longValue()J

    .line 94
    .line 95
    .line 96
    move-result-wide v13

    .line 97
    invoke-virtual {v7, v11}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    new-instance v11, Lcom/dsh/mobile/q;

    .line 101
    .line 102
    invoke-direct {v11, p0, v13, v14}, Lcom/dsh/mobile/q;-><init>(Lcom/dsh/mobile/UploadJob$BinWindow;J)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v0, v11}, Ljava/util/concurrent/ExecutorCompletionService;->submit(Ljava/util/concurrent/Callable;)Ljava/util/concurrent/Future;

    .line 106
    .line 107
    .line 108
    goto :goto_2

    .line 109
    :cond_1
    invoke-virtual {v7}, Ljava/util/HashSet;->isEmpty()Z

    .line 110
    .line 111
    .line 112
    move-result v11

    .line 113
    if-eqz v11, :cond_2

    .line 114
    .line 115
    iget-wide v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 116
    .line 117
    iput-wide v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_2
    invoke-virtual {v0}, Ljava/util/concurrent/ExecutorCompletionService;->take()Ljava/util/concurrent/Future;

    .line 121
    .line 122
    .line 123
    move-result-object v11

    .line 124
    invoke-interface {v11}, Ljava/util/concurrent/Future;->get()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v11

    .line 128
    check-cast v11, Lcom/dsh/mobile/UploadJob$Piece;

    .line 129
    .line 130
    invoke-virtual {v11}, Lcom/dsh/mobile/UploadJob$Piece;->getOffset()J

    .line 131
    .line 132
    .line 133
    move-result-wide v13

    .line 134
    invoke-static {v13, v14}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 135
    .line 136
    .line 137
    move-result-object v13

    .line 138
    invoke-virtual {v7, v13}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    invoke-virtual {v11}, Lcom/dsh/mobile/UploadJob$Piece;->getFailure()Lcom/dsh/mobile/UploadFailure;

    .line 142
    .line 143
    .line 144
    move-result-object v13

    .line 145
    if-eqz v13, :cond_4

    .line 146
    .line 147
    invoke-virtual {v13}, Lcom/dsh/mobile/UploadFailure;->getRetryable()Z

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    if-nez v0, :cond_3

    .line 152
    .line 153
    invoke-virtual {v13}, Lcom/dsh/mobile/UploadFailure;->getCode()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    const-string v7, "too-large"

    .line 158
    .line 159
    invoke-static {v0, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    if-nez v0, :cond_3

    .line 164
    .line 165
    throw v13

    .line 166
    :cond_3
    move-object v12, v13

    .line 167
    goto :goto_3

    .line 168
    :cond_4
    const-wide/16 v13, 0x3e8

    .line 169
    .line 170
    iput-wide v13, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->backoff:J

    .line 171
    .line 172
    invoke-virtual {v11}, Lcom/dsh/mobile/UploadJob$Piece;->getReceived()J

    .line 173
    .line 174
    .line 175
    move-result-wide v13

    .line 176
    iget-wide v8, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 177
    .line 178
    cmp-long v8, v13, v8

    .line 179
    .line 180
    if-lez v8, :cond_0

    .line 181
    .line 182
    invoke-virtual {v11}, Lcom/dsh/mobile/UploadJob$Piece;->getReceived()J

    .line 183
    .line 184
    .line 185
    move-result-wide v8

    .line 186
    iget-object v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 187
    .line 188
    invoke-static {v11}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 189
    .line 190
    .line 191
    move-result-wide v13

    .line 192
    cmp-long v11, v8, v13

    .line 193
    .line 194
    if-lez v11, :cond_5

    .line 195
    .line 196
    move-wide v8, v13

    .line 197
    :cond_5
    iput-wide v8, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 198
    .line 199
    iget-object v11, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 200
    .line 201
    invoke-static {v11, v8, v9}, Lcom/dsh/mobile/UploadJob;->access$setSentBytes$p(Lcom/dsh/mobile/UploadJob;J)V

    .line 202
    .line 203
    .line 204
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob$BinWindow;->remember()V

    .line 205
    .line 206
    .line 207
    iget-object v8, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 208
    .line 209
    invoke-static {v8, v10, v3, v12}, Lcom/dsh/mobile/UploadJob;->reportProgress$default(Lcom/dsh/mobile/UploadJob;ZILjava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 210
    .line 211
    .line 212
    goto/16 :goto_1

    .line 213
    .line 214
    :cond_6
    :goto_3
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 215
    .line 216
    invoke-static {v0}, Lcom/dsh/mobile/UploadJob;->access$cancelInFlight(Lcom/dsh/mobile/UploadJob;)V

    .line 217
    .line 218
    .line 219
    invoke-interface {v6}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 220
    .line 221
    .line 222
    move v0, v10

    .line 223
    :goto_4
    invoke-interface {v6}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 224
    .line 225
    .line 226
    move-result v7

    .line 227
    if-nez v7, :cond_7

    .line 228
    .line 229
    const-wide/16 v7, 0xc8

    .line 230
    .line 231
    :try_start_1
    invoke-interface {v6, v7, v8, v2}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0

    .line 232
    .line 233
    .line 234
    goto :goto_4

    .line 235
    :catch_0
    move v0, v3

    .line 236
    goto :goto_4

    .line 237
    :cond_7
    if-eqz v0, :cond_8

    .line 238
    .line 239
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 240
    .line 241
    .line 242
    move-result-object v0

    .line 243
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 244
    .line 245
    .line 246
    :cond_8
    if-eqz v12, :cond_c

    .line 247
    .line 248
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 249
    .line 250
    invoke-static {v0}, Lcom/dsh/mobile/UploadJob;->access$checkCancelled(Lcom/dsh/mobile/UploadJob;)V

    .line 251
    .line 252
    .line 253
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 254
    .line 255
    invoke-static {v0, v4, v5}, Lcom/dsh/mobile/UploadJob;->access$noteRetryProgress(Lcom/dsh/mobile/UploadJob;J)V

    .line 256
    .line 257
    .line 258
    iget v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 259
    .line 260
    const/high16 v4, 0x40000

    .line 261
    .line 262
    invoke-static {v0, v4}, Ljava/lang/Math;->min(II)I

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    iget v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 267
    .line 268
    div-int/lit8 v4, v4, 0x2

    .line 269
    .line 270
    invoke-static {v0, v4}, Ljava/lang/Math;->max(II)I

    .line 271
    .line 272
    .line 273
    move-result v0

    .line 274
    iput v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 275
    .line 276
    iget v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 277
    .line 278
    div-int/lit8 v0, v0, 0x2

    .line 279
    .line 280
    invoke-static {v3, v0}, Ljava/lang/Math;->max(II)I

    .line 281
    .line 282
    .line 283
    move-result v0

    .line 284
    iput v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 285
    .line 286
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 287
    .line 288
    iput-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 289
    .line 290
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob$BinWindow;->remember()V

    .line 291
    .line 292
    .line 293
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 294
    .line 295
    invoke-static {v0, v3}, Lcom/dsh/mobile/UploadJob;->access$setWaiting$p(Lcom/dsh/mobile/UploadJob;Z)V

    .line 296
    .line 297
    .line 298
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 299
    .line 300
    invoke-static {v0, v3}, Lcom/dsh/mobile/UploadJob;->access$reportProgress(Lcom/dsh/mobile/UploadJob;Z)V

    .line 301
    .line 302
    .line 303
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 304
    .line 305
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->backoff:J

    .line 306
    .line 307
    invoke-static {v0, v4, v5}, Lcom/dsh/mobile/UploadJob;->access$sleepCancellable(Lcom/dsh/mobile/UploadJob;J)V

    .line 308
    .line 309
    .line 310
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 311
    .line 312
    invoke-static {v0, v10}, Lcom/dsh/mobile/UploadJob;->access$setWaiting$p(Lcom/dsh/mobile/UploadJob;Z)V

    .line 313
    .line 314
    .line 315
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 316
    .line 317
    invoke-static {v0, v3}, Lcom/dsh/mobile/UploadJob;->access$reportProgress(Lcom/dsh/mobile/UploadJob;Z)V

    .line 318
    .line 319
    .line 320
    iget-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->backoff:J

    .line 321
    .line 322
    shl-long/2addr v4, v3

    .line 323
    const-wide/16 v6, 0x7530

    .line 324
    .line 325
    cmp-long v0, v4, v6

    .line 326
    .line 327
    if-lez v0, :cond_9

    .line 328
    .line 329
    move-wide v4, v6

    .line 330
    :cond_9
    iput-wide v4, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->backoff:J

    .line 331
    .line 332
    goto/16 :goto_0

    .line 333
    .line 334
    :catchall_0
    move-exception v0

    .line 335
    iget-object v1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 336
    .line 337
    invoke-static {v1}, Lcom/dsh/mobile/UploadJob;->access$cancelInFlight(Lcom/dsh/mobile/UploadJob;)V

    .line 338
    .line 339
    .line 340
    invoke-interface {v6}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 341
    .line 342
    .line 343
    :goto_5
    invoke-interface {v6}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 344
    .line 345
    .line 346
    move-result v1

    .line 347
    if-nez v1, :cond_a

    .line 348
    .line 349
    const-wide/16 v7, 0xc8

    .line 350
    .line 351
    :try_start_2
    invoke-interface {v6, v7, v8, v2}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_1

    .line 352
    .line 353
    .line 354
    goto :goto_5

    .line 355
    :catch_1
    move v10, v3

    .line 356
    goto :goto_5

    .line 357
    :cond_a
    if-eqz v10, :cond_b

    .line 358
    .line 359
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 360
    .line 361
    .line 362
    move-result-object v1

    .line 363
    invoke-virtual {v1}, Ljava/lang/Thread;->interrupt()V

    .line 364
    .line 365
    .line 366
    :cond_b
    throw v0

    .line 367
    :cond_c
    return-void
.end method

.method public final record()Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v1, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 4
    .line 5
    move-object v2, v1

    .line 6
    iget-object v1, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->uploadId:Ljava/lang/String;

    .line 7
    .line 8
    iget-wide v3, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 9
    .line 10
    iget-object v5, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 11
    .line 12
    invoke-static {v5}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 13
    .line 14
    .line 15
    move-result-wide v5

    .line 16
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 17
    .line 18
    .line 19
    move-result-wide v7

    .line 20
    iget v10, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->pieceBytes:I

    .line 21
    .line 22
    iget v11, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->concurrency:I

    .line 23
    .line 24
    iget-wide v12, v0, Lcom/dsh/mobile/UploadJob$BinWindow;->windowBytes:J

    .line 25
    .line 26
    const/16 v20, 0x3e00

    .line 27
    .line 28
    const/16 v21, 0x0

    .line 29
    .line 30
    move-object v0, v2

    .line 31
    const/4 v2, 0x0

    .line 32
    const-string v9, "bin"

    .line 33
    .line 34
    const/4 v14, 0x0

    .line 35
    const/4 v15, 0x0

    .line 36
    const-wide/16 v16, 0x0

    .line 37
    .line 38
    const/16 v18, 0x0

    .line 39
    .line 40
    const/16 v19, 0x0

    .line 41
    .line 42
    invoke-direct/range {v0 .. v21}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 43
    .line 44
    .line 45
    return-object v0
.end method

.method public final rewindTo(J)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/UploadJob;->access$getTotalBytes$p(Lcom/dsh/mobile/UploadJob;)J

    .line 4
    .line 5
    .line 6
    move-result-wide v5

    .line 7
    const-wide/16 v3, 0x0

    .line 8
    .line 9
    move-wide v1, p1

    .line 10
    invoke-static/range {v1 .. v6}, Lhw3;->d(JJJ)J

    .line 11
    .line 12
    .line 13
    move-result-wide p1

    .line 14
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->acked:J

    .line 15
    .line 16
    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->nextOffset:J

    .line 17
    .line 18
    iget-object v0, p0, Lcom/dsh/mobile/UploadJob$BinWindow;->this$0:Lcom/dsh/mobile/UploadJob;

    .line 19
    .line 20
    invoke-static {v0, p1, p2}, Lcom/dsh/mobile/UploadJob;->access$setSentBytes$p(Lcom/dsh/mobile/UploadJob;J)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/UploadJob$BinWindow;->remember()V

    .line 24
    .line 25
    .line 26
    return-void
.end method
