.class public final Lcom/facebook/react/modules/network/ProgressRequestBody;
.super Lld2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private contentLength:J

.field private final progressListener:Lcom/facebook/react/modules/network/ProgressListener;

.field private final requestBody:Lld2;


# direct methods
.method public constructor <init>(Lld2;Lcom/facebook/react/modules/network/ProgressListener;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->requestBody:Lld2;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->progressListener:Lcom/facebook/react/modules/network/ProgressListener;

    .line 13
    .line 14
    return-void
.end method

.method public static final synthetic access$getProgressListener$p(Lcom/facebook/react/modules/network/ProgressRequestBody;)Lcom/facebook/react/modules/network/ProgressListener;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->progressListener:Lcom/facebook/react/modules/network/ProgressListener;

    .line 2
    .line 3
    return-object p0
.end method

.method private final outputStreamSink(Lsl;)Lcn2;
    .locals 2

    .line 1
    invoke-interface {p1}, Lsl;->g0()Ljava/io/OutputStream;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    new-instance v0, Lcom/facebook/react/modules/network/ProgressRequestBody$outputStreamSink$1;

    .line 6
    .line 7
    invoke-direct {v0, p0, p1}, Lcom/facebook/react/modules/network/ProgressRequestBody$outputStreamSink$1;-><init>(Lcom/facebook/react/modules/network/ProgressRequestBody;Ljava/io/OutputStream;)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Lsy1;->a:Ljava/util/logging/Logger;

    .line 11
    .line 12
    new-instance p0, Lsb;

    .line 13
    .line 14
    new-instance p1, Llx2;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    invoke-direct {p0, v0, p1, v1}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    return-object p0
.end method


# virtual methods
.method public contentLength()J
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->contentLength:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v2, v0, v2

    .line 6
    .line 7
    if-nez v2, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->requestBody:Lld2;

    .line 10
    .line 11
    invoke-virtual {v0}, Lld2;->contentLength()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    iput-wide v0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->contentLength:J

    .line 16
    .line 17
    :cond_0
    return-wide v0
.end method

.method public contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->requestBody:Lld2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lld2;->contentType()Lhq1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final innerBody()Lld2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->requestBody:Lld2;

    .line 2
    .line 3
    return-object p0
.end method

.method public writeTo(Lsl;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/modules/network/ProgressRequestBody;->outputStreamSink(Lsl;)Lcn2;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    new-instance v0, Leb2;

    .line 12
    .line 13
    invoke-direct {v0, p1}, Leb2;-><init>(Lcn2;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/facebook/react/modules/network/ProgressRequestBody;->contentLength()J

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lcom/facebook/react/modules/network/ProgressRequestBody;->requestBody:Lld2;

    .line 20
    .line 21
    invoke-virtual {p0, v0}, Lld2;->writeTo(Lsl;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0}, Leb2;->flush()V

    .line 25
    .line 26
    .line 27
    return-void
.end method
