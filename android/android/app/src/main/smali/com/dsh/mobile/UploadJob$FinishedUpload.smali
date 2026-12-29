.class final Lcom/dsh/mobile/UploadJob$FinishedUpload;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FinishedUpload"
.end annotation


# instance fields
.field private final bytes:J

.field private final name:Ljava/lang/String;

.field private final path:Ljava/lang/String;

.field private final uploadId:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;)V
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->uploadId:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->name:Ljava/lang/String;

    .line 16
    .line 17
    iput-wide p3, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->bytes:J

    .line 18
    .line 19
    iput-object p5, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->path:Ljava/lang/String;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final getBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->bytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUploadId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$FinishedUpload;->uploadId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
