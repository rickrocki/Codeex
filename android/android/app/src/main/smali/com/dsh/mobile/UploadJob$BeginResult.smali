.class final Lcom/dsh/mobile/UploadJob$BeginResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "BeginResult"
.end annotation


# instance fields
.field private final bin:Z

.field private final byteAck:Z

.field private final chunkSize:I

.field private final maxChunkSize:I

.field private final pipeline:I

.field private final uploadId:Ljava/lang/String;

.field private final windowBytes:J


# direct methods
.method public constructor <init>(Ljava/lang/String;IIZIJZ)V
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
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->uploadId:Ljava/lang/String;

    .line 8
    .line 9
    iput p2, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->chunkSize:I

    .line 10
    .line 11
    iput p3, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->maxChunkSize:I

    .line 12
    .line 13
    iput-boolean p4, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->bin:Z

    .line 14
    .line 15
    iput p5, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->pipeline:I

    .line 16
    .line 17
    iput-wide p6, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->windowBytes:J

    .line 18
    .line 19
    iput-boolean p8, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->byteAck:Z

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final getBin()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->bin:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getByteAck()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->byteAck:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getChunkSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->chunkSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxChunkSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->maxChunkSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPipeline()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->pipeline:I

    .line 2
    .line 3
    return p0
.end method

.method public final getUploadId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->uploadId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWindowBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$BeginResult;->windowBytes:J

    .line 2
    .line 3
    return-wide v0
.end method
