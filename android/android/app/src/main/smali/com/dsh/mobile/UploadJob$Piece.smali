.class final Lcom/dsh/mobile/UploadJob$Piece;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/UploadJob;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Piece"
.end annotation


# instance fields
.field private final failure:Lcom/dsh/mobile/UploadFailure;

.field private final offset:J

.field private final received:J


# direct methods
.method public constructor <init>(JJLcom/dsh/mobile/UploadFailure;)V
    .locals 0

    .line 14
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-wide p1, p0, Lcom/dsh/mobile/UploadJob$Piece;->offset:J

    iput-wide p3, p0, Lcom/dsh/mobile/UploadJob$Piece;->received:J

    iput-object p5, p0, Lcom/dsh/mobile/UploadJob$Piece;->failure:Lcom/dsh/mobile/UploadFailure;

    return-void
.end method

.method public synthetic constructor <init>(JJLcom/dsh/mobile/UploadFailure;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x4

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p5, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-wide v1, p1

    .line 8
    move-wide v3, p3

    .line 9
    move-object v5, p5

    .line 10
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/UploadJob$Piece;-><init>(JJLcom/dsh/mobile/UploadFailure;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getFailure()Lcom/dsh/mobile/UploadFailure;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadJob$Piece;->failure:Lcom/dsh/mobile/UploadFailure;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOffset()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$Piece;->offset:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getReceived()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadJob$Piece;->received:J

    .line 2
    .line 3
    return-wide v0
.end method
