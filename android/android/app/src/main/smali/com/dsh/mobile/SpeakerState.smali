.class final Lcom/dsh/mobile/SpeakerState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final dim:I

.field private final extractor:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

.field private final manager:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;


# direct methods
.method public constructor <init>(Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;I)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/SpeakerState;->extractor:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/SpeakerState;->manager:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 13
    .line 14
    iput p3, p0, Lcom/dsh/mobile/SpeakerState;->dim:I

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getDim()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/SpeakerState;->dim:I

    .line 2
    .line 3
    return p0
.end method

.method public final getExtractor()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SpeakerState;->extractor:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingExtractor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getManager()Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SpeakerState;->manager:Lcom/k2fsa/sherpa/onnx/SpeakerEmbeddingManager;

    .line 2
    .line 3
    return-object p0
.end method
