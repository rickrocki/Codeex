.class public final Lcom/dsh/mobile/VadFeedResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final ms:I

.field private final segmentEnded:Z

.field private final speech:Z


# direct methods
.method public constructor <init>(ZZI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lcom/dsh/mobile/VadFeedResult;->speech:Z

    .line 5
    .line 6
    iput-boolean p2, p0, Lcom/dsh/mobile/VadFeedResult;->segmentEnded:Z

    .line 7
    .line 8
    iput p3, p0, Lcom/dsh/mobile/VadFeedResult;->ms:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final getMs()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/VadFeedResult;->ms:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSegmentEnded()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/VadFeedResult;->segmentEnded:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSpeech()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/VadFeedResult;->speech:Z

    .line 2
    .line 3
    return p0
.end method
