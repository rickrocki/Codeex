.class public final Lcom/k2fsa/sherpa/onnx/VadModelConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lrm2;

.field public final b:Lkw2;

.field public final c:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lrm2;)V
    .locals 2

    .line 1
    new-instance v0, Lkw2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, ""

    .line 7
    .line 8
    iput-object v1, v0, Lkw2;->a:Ljava/lang/String;

    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->a:Lrm2;

    .line 14
    .line 15
    iput-object v0, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->b:Lkw2;

    .line 16
    .line 17
    const-string p1, "cpu"

    .line 18
    .line 19
    iput-object p1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->c:Ljava/lang/String;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/k2fsa/sherpa/onnx/VadModelConfig;

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    check-cast p1, Lcom/k2fsa/sherpa/onnx/VadModelConfig;

    .line 10
    .line 11
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->a:Lrm2;

    .line 12
    .line 13
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->a:Lrm2;

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Lrm2;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->b:Lkw2;

    .line 22
    .line 23
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->b:Lkw2;

    .line 24
    .line 25
    invoke-virtual {v1, v2}, Lkw2;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->c:Ljava/lang/String;

    .line 32
    .line 33
    iget-object p1, p1, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->c:Ljava/lang/String;

    .line 34
    .line 35
    invoke-virtual {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_2

    .line 40
    .line 41
    :cond_1
    const/4 p0, 0x0

    .line 42
    return p0

    .line 43
    :cond_2
    return v0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->a:Lrm2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lrm2;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->b:Lkw2;

    .line 11
    .line 12
    invoke-virtual {v2}, Lkw2;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    add-int/lit16 v2, v2, 0x3e80

    .line 19
    .line 20
    mul-int/2addr v2, v1

    .line 21
    add-int/lit8 v2, v2, 0x1

    .line 22
    .line 23
    mul-int/2addr v2, v1

    .line 24
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->c:Ljava/lang/String;

    .line 25
    .line 26
    invoke-static {v2, v1, p0}, Lo50;->f(IILjava/lang/String;)I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "VadModelConfig(sileroVadModelConfig="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->a:Lrm2;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", tenVadModelConfig="

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->b:Lkw2;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", sampleRate=16000, numThreads=1, provider="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/VadModelConfig;->c:Ljava/lang/String;

    .line 29
    .line 30
    const-string v1, ", debug=false)"

    .line 31
    .line 32
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0
.end method
