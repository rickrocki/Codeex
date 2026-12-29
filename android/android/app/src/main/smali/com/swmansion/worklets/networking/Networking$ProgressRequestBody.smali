.class final Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;
.super Lld2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/worklets/networking/Networking;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ProgressRequestBody"
.end annotation


# instance fields
.field private final body:[B

.field private final contentType:Lhq1;

.field private final listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;


# direct methods
.method public constructor <init>([BLhq1;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->body:[B

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->contentType:Lhq1;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 15
    .line 16
    return-void
.end method

.method public static final synthetic access$getListener$p(Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;)Lcom/swmansion/worklets/networking/NetworkRequestListener;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 2
    .line 3
    return-object p0
.end method


# virtual methods
.method public contentLength()J
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->body:[B

    .line 2
    .line 3
    array-length p0, p0

    .line 4
    int-to-long v0, p0

    .line 5
    return-wide v0
.end method

.method public contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->contentType:Lhq1;

    .line 2
    .line 3
    return-object p0
.end method

.method public writeTo(Lsl;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v2, Loc2;

    .line 5
    .line 6
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v5, Loc2;

    .line 10
    .line 11
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->body:[B

    .line 15
    .line 16
    array-length v0, v0

    .line 17
    int-to-long v3, v0

    .line 18
    new-instance v0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;

    .line 19
    .line 20
    move-object v6, p0

    .line 21
    move-object v1, p1

    .line 22
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;-><init>(Lsl;Loc2;JLoc2;Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;)V

    .line 23
    .line 24
    .line 25
    new-instance p0, Leb2;

    .line 26
    .line 27
    invoke-direct {p0, v0}, Leb2;-><init>(Lcn2;)V

    .line 28
    .line 29
    .line 30
    iget-object p1, v6, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->body:[B

    .line 31
    .line 32
    invoke-virtual {p0, p1}, Leb2;->write([B)Lsl;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0}, Leb2;->flush()V

    .line 36
    .line 37
    .line 38
    iget-wide p0, v2, Loc2;->W:J

    .line 39
    .line 40
    const-wide/16 v0, 0x0

    .line 41
    .line 42
    cmp-long p0, p0, v0

    .line 43
    .line 44
    if-nez p0, :cond_0

    .line 45
    .line 46
    iget-object p0, v6, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 47
    .line 48
    invoke-virtual {p0, v0, v1, v0, v1}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onUploadProgress(JJ)V

    .line 49
    .line 50
    .line 51
    :cond_0
    return-void
.end method
