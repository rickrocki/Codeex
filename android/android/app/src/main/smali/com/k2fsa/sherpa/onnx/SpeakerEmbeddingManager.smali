.class public final Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:J


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const-string v0, "sherpa-onnx-jni"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public constructor <init>(I)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->create(I)J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    iput-wide v0, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 9
    .line 10
    const-wide/16 p0, 0x0

    .line 11
    .line 12
    cmp-long p0, v0, p0

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    const-string p0, "Failed to create native SpeakerEmbeddingManager"

    .line 18
    .line 19
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    throw p0
.end method

.method private final native add(JLjava/lang/String;[F)Z
.end method

.method private final native addList(JLjava/lang/String;[[F)Z
.end method

.method private final native allSpeakerNames(J)[Ljava/lang/String;
.end method

.method private final native contains(JLjava/lang/String;)Z
.end method

.method private final native create(I)J
.end method

.method private final native delete(J)V
.end method

.method private final native numSpeakers(J)I
.end method

.method private final native remove(JLjava/lang/String;)Z
.end method

.method private final native search(J[FF)Ljava/lang/String;
.end method

.method private final native verify(JLjava/lang/String;[FF)Z
.end method


# virtual methods
.method public final a(Ljava/lang/String;[F)Z
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 5
    .line 6
    invoke-direct {p0, v0, v1, p1, p2}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->add(JLjava/lang/String;[F)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public final b(Ljava/lang/String;)Z
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 2
    .line 3
    invoke-direct {p0, v0, v1, p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->contains(JLjava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final c(F[F)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 5
    .line 6
    invoke-direct {p0, v0, v1, p2, p1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->search(J[FF)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public final d(Ljava/lang/String;[FF)Z
    .locals 6

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-wide v1, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 5
    .line 6
    move-object v0, p0

    .line 7
    move-object v3, p1

    .line 8
    move-object v4, p2

    .line 9
    move v5, p3

    .line 10
    invoke-direct/range {v0 .. v5}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->verify(JLjava/lang/String;[FF)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final finalize()V
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v4, v0, v2

    .line 6
    .line 7
    if-eqz v4, :cond_0

    .line 8
    .line 9
    invoke-direct {p0, v0, v1}, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->delete(J)V

    .line 10
    .line 11
    .line 12
    iput-wide v2, p0, Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;->a:J

    .line 13
    .line 14
    :cond_0
    return-void
.end method
