.class public final Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;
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

.method public constructor <init>(Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->newFromFile(Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    iput-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a:J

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
    const-string p0, "Invalid OfflineRecognizerConfig: failed to create native OfflineRecognizer"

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

.method private final native createStream(J)J
.end method

.method private final native createStreamWithHotwords(JLjava/lang/String;)J
.end method

.method private final native decode(JJ)V
.end method

.method private final native delete(J)V
.end method

.method private final native getResult(J)Lcom/k2fsa/sherpa/onnx/OfflineRecognizerResult;
.end method

.method private final native newFromAsset(Landroid/content/res/AssetManager;Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)J
.end method

.method private final native newFromFile(Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)J
.end method

.method public static final native prependAdspLibraryPath(Ljava/lang/String;)V
.end method

.method private final native setConfig(JLcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;)V
.end method


# virtual methods
.method public final a()Lcom/k2fsa/sherpa/onnx/OfflineStream;
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a:J

    .line 2
    .line 3
    invoke-direct {p0, v0, v1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->createStream(J)J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    new-instance p0, Lcom/k2fsa/sherpa/onnx/OfflineStream;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineStream;->a:J

    .line 13
    .line 14
    const-wide/16 v2, 0x0

    .line 15
    .line 16
    cmp-long v0, v0, v2

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    const-string p0, "Failed to create native OfflineStream"

    .line 22
    .line 23
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method

.method public final b(Lcom/k2fsa/sherpa/onnx/OfflineStream;)V
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a:J

    .line 2
    .line 3
    iget-wide v2, p1, Lcom/k2fsa/sherpa/onnx/OfflineStream;->a:J

    .line 4
    .line 5
    invoke-direct {p0, v0, v1, v2, v3}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->decode(JJ)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final c(Lcom/k2fsa/sherpa/onnx/OfflineStream;)Lcom/k2fsa/sherpa/onnx/OfflineRecognizerResult;
    .locals 2

    .line 1
    iget-wide v0, p1, Lcom/k2fsa/sherpa/onnx/OfflineStream;->a:J

    .line 2
    .line 3
    invoke-direct {p0, v0, v1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->getResult(J)Lcom/k2fsa/sherpa/onnx/OfflineRecognizerResult;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final finalize()V
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a:J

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
    invoke-direct {p0, v0, v1}, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->delete(J)V

    .line 10
    .line 11
    .line 12
    iput-wide v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizer;->a:J

    .line 13
    .line 14
    :cond_0
    return-void
.end method
