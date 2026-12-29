.class public final Lcom/dsh/mobile/VoiceAudio;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final sampleRate:I

.field private final samples:[F


# direct methods
.method public constructor <init>([FI)V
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
    iput-object p1, p0, Lcom/dsh/mobile/VoiceAudio;->samples:[F

    .line 8
    .line 9
    iput p2, p0, Lcom/dsh/mobile/VoiceAudio;->sampleRate:I

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final getDurationMs()J
    .locals 5

    .line 1
    iget v0, p0, Lcom/dsh/mobile/VoiceAudio;->sampleRate:I

    .line 2
    .line 3
    if-gtz v0, :cond_0

    .line 4
    .line 5
    const-wide/16 v0, 0x0

    .line 6
    .line 7
    return-wide v0

    .line 8
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/VoiceAudio;->samples:[F

    .line 9
    .line 10
    array-length p0, p0

    .line 11
    int-to-long v1, p0

    .line 12
    const-wide/16 v3, 0x3e8

    .line 13
    .line 14
    mul-long/2addr v1, v3

    .line 15
    int-to-long v3, v0

    .line 16
    div-long/2addr v1, v3

    .line 17
    return-wide v1
.end method

.method public final getSampleRate()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/VoiceAudio;->sampleRate:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSamples()[F
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceAudio;->samples:[F

    .line 2
    .line 3
    return-object p0
.end method
