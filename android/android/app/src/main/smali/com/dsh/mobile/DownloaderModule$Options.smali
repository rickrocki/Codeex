.class final Lcom/dsh/mobile/DownloaderModule$Options;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DownloaderModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Options"
.end annotation


# instance fields
.field private final body:Ljava/lang/String;

.field private final bytesPerSecond:D

.field private final destPath:Ljava/lang/String;

.field private final downloadId:Ljava/lang/String;

.field private final headers:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private final idleTimeoutMs:J

.field private final keepPartialOnError:Z

.field private final maxAttempts:I

.field private final maxBytes:J

.field private final method:Ljava/lang/String;

.field private final rangeResume:Z

.field private final totalTimeoutMs:J

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/lang/String;JJIZZJD)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Li12;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "JJIZZJD)V"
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Options;->downloadId:Ljava/lang/String;

    .line 23
    .line 24
    iput-object p2, p0, Lcom/dsh/mobile/DownloaderModule$Options;->url:Ljava/lang/String;

    .line 25
    .line 26
    iput-object p3, p0, Lcom/dsh/mobile/DownloaderModule$Options;->destPath:Ljava/lang/String;

    .line 27
    .line 28
    iput-object p4, p0, Lcom/dsh/mobile/DownloaderModule$Options;->headers:Ljava/util/List;

    .line 29
    .line 30
    iput-object p5, p0, Lcom/dsh/mobile/DownloaderModule$Options;->body:Ljava/lang/String;

    .line 31
    .line 32
    iput-object p6, p0, Lcom/dsh/mobile/DownloaderModule$Options;->method:Ljava/lang/String;

    .line 33
    .line 34
    iput-wide p7, p0, Lcom/dsh/mobile/DownloaderModule$Options;->idleTimeoutMs:J

    .line 35
    .line 36
    iput-wide p9, p0, Lcom/dsh/mobile/DownloaderModule$Options;->totalTimeoutMs:J

    .line 37
    .line 38
    iput p11, p0, Lcom/dsh/mobile/DownloaderModule$Options;->maxAttempts:I

    .line 39
    .line 40
    iput-boolean p12, p0, Lcom/dsh/mobile/DownloaderModule$Options;->rangeResume:Z

    .line 41
    .line 42
    iput-boolean p13, p0, Lcom/dsh/mobile/DownloaderModule$Options;->keepPartialOnError:Z

    .line 43
    .line 44
    iput-wide p14, p0, Lcom/dsh/mobile/DownloaderModule$Options;->maxBytes:J

    .line 45
    .line 46
    move-wide/from16 p1, p16

    .line 47
    .line 48
    iput-wide p1, p0, Lcom/dsh/mobile/DownloaderModule$Options;->bytesPerSecond:D

    .line 49
    .line 50
    return-void
.end method


# virtual methods
.method public final getBody()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->body:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBytesPerSecond()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->bytesPerSecond:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getDestPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->destPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDownloadId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->downloadId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeaders()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->headers:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIdleTimeoutMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->idleTimeoutMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getKeepPartialOnError()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->keepPartialOnError:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxAttempts()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->maxAttempts:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->maxBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMethod()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->method:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRangeResume()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->rangeResume:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTotalTimeoutMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->totalTimeoutMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Options;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
