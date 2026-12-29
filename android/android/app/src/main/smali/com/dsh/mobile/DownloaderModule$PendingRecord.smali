.class final Lcom/dsh/mobile/DownloaderModule$PendingRecord;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DownloaderModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "PendingRecord"
.end annotation


# instance fields
.field private final destPath:Ljava/lang/String;

.field private volatile expectedBytes:J

.field private final id:Ljava/lang/String;

.field private final tempPath:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V
    .locals 0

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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->id:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->destPath:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->tempPath:Ljava/lang/String;

    .line 18
    .line 19
    iput-wide p4, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->expectedBytes:J

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final getDestPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->destPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getExpectedBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->expectedBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTempPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->tempPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setExpectedBytes(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/DownloaderModule$PendingRecord;->expectedBytes:J

    .line 2
    .line 3
    return-void
.end method
