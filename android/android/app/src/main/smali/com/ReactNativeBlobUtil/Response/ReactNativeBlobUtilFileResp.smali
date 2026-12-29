.class public final Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;
.super Lte2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;,
        Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

.field public static final DISCARD:J = -0x2L

.field public static final REPLACE:J = -0x1L


# instance fields
.field private bytesDownloaded:J

.field private discard:Z

.field private isEndMarkerReceived:Z

.field private mPath:Ljava/lang/String;

.field private mTaskId:Ljava/lang/String;

.field private ofStream:Ljava/io/FileOutputStream;

.field private originalBody:Lte2;

.field private progressOffset:J

.field private rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Ljava/lang/String;ZJ)V
    .locals 2

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->mTaskId:Ljava/lang/String;

    .line 10
    .line 11
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->originalBody:Lte2;

    .line 12
    .line 13
    iput-object p4, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->mPath:Ljava/lang/String;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->isEndMarkerReceived:Z

    .line 17
    .line 18
    if-eqz p4, :cond_2

    .line 19
    .line 20
    const-string p1, "?append=true"

    .line 21
    .line 22
    const-string p2, ""

    .line 23
    .line 24
    invoke-static {p4, p1, p2}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->mPath:Ljava/lang/String;

    .line 29
    .line 30
    const-wide/16 p2, -0x2

    .line 31
    .line 32
    cmp-long p2, p6, p2

    .line 33
    .line 34
    const/4 p3, 0x1

    .line 35
    if-nez p2, :cond_0

    .line 36
    .line 37
    iput-boolean p3, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->discard:Z

    .line 38
    .line 39
    return-void

    .line 40
    :cond_0
    const-wide/16 v0, 0x0

    .line 41
    .line 42
    cmp-long p2, p6, v0

    .line 43
    .line 44
    sget-object p4, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 45
    .line 46
    if-ltz p2, :cond_1

    .line 47
    .line 48
    invoke-static {p4, p1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->access$prepareOutputFile(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;Ljava/lang/String;)Ljava/io/File;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    new-instance p2, Ljava/io/RandomAccessFile;

    .line 53
    .line 54
    const-string p4, "rw"

    .line 55
    .line 56
    invoke-direct {p2, p1, p4}, Ljava/io/RandomAccessFile;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    :try_start_0
    invoke-virtual {p2, p6, p7}, Ljava/io/RandomAccessFile;->setLength(J)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 60
    .line 61
    .line 62
    invoke-virtual {p2}, Ljava/io/RandomAccessFile;->close()V

    .line 63
    .line 64
    .line 65
    iput-wide p6, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->progressOffset:J

    .line 66
    .line 67
    new-instance p2, Ljava/io/FileOutputStream;

    .line 68
    .line 69
    invoke-direct {p2, p1, p3}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V

    .line 70
    .line 71
    .line 72
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->ofStream:Ljava/io/FileOutputStream;

    .line 73
    .line 74
    return-void

    .line 75
    :catchall_0
    move-exception p0

    .line 76
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 77
    :catchall_1
    move-exception p1

    .line 78
    invoke-static {p2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 79
    .line 80
    .line 81
    throw p1

    .line 82
    :cond_1
    invoke-static {p4, p1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->access$prepareOutputFile(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;Ljava/lang/String;)Ljava/io/File;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    new-instance p2, Ljava/io/FileOutputStream;

    .line 87
    .line 88
    xor-int/2addr p5, p3

    .line 89
    invoke-direct {p2, p1, p5}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V

    .line 90
    .line 91
    .line 92
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->ofStream:Ljava/io/FileOutputStream;

    .line 93
    .line 94
    :cond_2
    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Ljava/lang/String;ZJILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 10

    and-int/lit8 v0, p8, 0x20

    if-eqz v0, :cond_0

    const-wide/16 v0, -0x1

    move-wide v8, v0

    :goto_0
    move-object v2, p0

    move-object v3, p1

    move-object v4, p2

    move-object v5, p3

    move-object v6, p4

    move v7, p5

    goto :goto_1

    :cond_0
    move-wide/from16 v8, p6

    goto :goto_0

    .line 97
    :goto_1
    invoke-direct/range {v2 .. v9}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lte2;Ljava/lang/String;ZJ)V

    return-void
.end method

.method public constructor <init>(Lte2;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 96
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->originalBody:Lte2;

    return-void
.end method

.method public static final synthetic access$getBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->bytesDownloaded:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getDiscard$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->discard:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->mTaskId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getOfStream$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/io/FileOutputStream;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->ofStream:Ljava/io/FileOutputStream;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getOriginalBody$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Lte2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->originalBody:Lte2;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getProgressOffset$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->progressOffset:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getRctContext$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->rctContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$isEndMarkerReceived$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->isEndMarkerReceived:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$setBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->bytesDownloaded:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setEndMarkerReceived$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->isEndMarkerReceived:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final progressValues(JJZ)Li12;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(JJZ)",
            "Li12;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 2
    .line 3
    move-wide v1, p0

    .line 4
    move-wide v3, p2

    .line 5
    move v5, p4

    .line 6
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->progressValues(JJZ)Li12;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static final rangeMode(JILjava/lang/String;)J
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->rangeMode(JILjava/lang/String;)J

    .line 4
    .line 5
    .line 6
    move-result-wide p0

    .line 7
    return-wide p0
.end method


# virtual methods
.method public contentLength()J
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->originalBody:Lte2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lte2;->contentLength()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    return-wide v0
.end method

.method public contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->originalBody:Lte2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lte2;->contentType()Lhq1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final isDownloadComplete()Z
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->bytesDownloaded:J

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 4
    .line 5
    .line 6
    move-result-wide v2

    .line 7
    cmp-long v0, v0, v2

    .line 8
    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    const-wide/16 v2, -0x1

    .line 16
    .line 17
    cmp-long v0, v0, v2

    .line 18
    .line 19
    if-nez v0, :cond_0

    .line 20
    .line 21
    iget-boolean p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->isEndMarkerReceived:Z

    .line 22
    .line 23
    if-nez p0, :cond_1

    .line 24
    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return p0

    .line 27
    :cond_1
    const/4 p0, 0x1

    .line 28
    return p0
.end method

.method public source()Ltl;
    .locals 1

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;-><init>(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)V

    .line 4
    .line 5
    .line 6
    new-instance p0, Lfb2;

    .line 7
    .line 8
    invoke-direct {p0, v0}, Lfb2;-><init>(Lsn2;)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method
