.class final Lcom/dsh/mobile/UploadJob$SealedPost;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SealedPost"
.end annotation


# instance fields
.field private final contentType:Ljava/lang/String;

.field private final headers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final nonce:Ljava/lang/String;

.field private final payload:[B

.field private final ts:J


# direct methods
.method public constructor <init>([BLjava/lang/String;Ljava/util/Map;JLjava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([B",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;J",
            "Ljava/lang/String;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->payload:[B

    .line 17
    .line 18
    iput-object p2, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->contentType:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->headers:Ljava/util/Map;

    .line 21
    .line 22
    iput-wide p4, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->ts:J

    .line 23
    .line 24
    iput-object p6, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->nonce:Ljava/lang/String;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final getContentType()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->contentType:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeaders()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->headers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNonce()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->nonce:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPayload()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->payload:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$SealedPost;->ts:J

    .line 2
    .line 3
    return-wide v0
.end method
