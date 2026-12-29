.class final Lcom/dsh/mobile/UploadJob$ChunkResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ChunkResult"
.end annotation


# instance fields
.field private final received:Ljava/lang/Integer;

.field private final receivedBytes:Ljava/lang/Long;


# direct methods
.method public constructor <init>(Ljava/lang/Integer;Ljava/lang/Long;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob$ChunkResult;->received:Ljava/lang/Integer;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/UploadJob$ChunkResult;->receivedBytes:Ljava/lang/Long;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getReceived()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$ChunkResult;->received:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReceivedBytes()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$ChunkResult;->receivedBytes:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method
