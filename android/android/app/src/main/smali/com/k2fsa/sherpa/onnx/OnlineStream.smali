.class public final Lcom/k2fsa/sherpa/onnx/OnlineStream;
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

.method public constructor <init>(J)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a:J

    .line 5
    .line 6
    const-wide/16 v0, 0x0

    .line 7
    .line 8
    cmp-long p0, p1, v0

    .line 9
    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    const-string p0, "Failed to create native OnlineStream"

    .line 14
    .line 15
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    throw p0
.end method

.method private final native acceptWaveform(J[FI)V
.end method

.method private final native delete(J)V
.end method

.method private final native getOption(JLjava/lang/String;)Ljava/lang/String;
.end method

.method private final native inputFinished(J)V
.end method

.method private final native setOption(JLjava/lang/String;Ljava/lang/String;)V
.end method


# virtual methods
.method public final a([F)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a:J

    .line 5
    .line 6
    const/16 v2, 0x3e80

    .line 7
    .line 8
    invoke-direct {p0, v0, v1, p1, v2}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->acceptWaveform(J[FI)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final finalize()V
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a:J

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
    invoke-direct {p0, v0, v1}, Lcom/k2fsa/sherpa/onnx/OnlineStream;->delete(J)V

    .line 10
    .line 11
    .line 12
    iput-wide v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineStream;->a:J

    .line 13
    .line 14
    :cond_0
    return-void
.end method
