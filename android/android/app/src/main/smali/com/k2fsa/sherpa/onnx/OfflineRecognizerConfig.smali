.class public final Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Luq0;

.field public final b:Lay1;

.field public final c:Lq31;

.field public final d:Ljava/lang/String;

.field public final e:Ljava/lang/String;

.field public final f:Ljava/lang/String;

.field public final g:Ljava/lang/String;

.field public final h:Lux1;


# direct methods
.method public constructor <init>(Luq0;Lay1;)V
    .locals 3

    .line 1
    new-instance v0, Lq31;

    .line 2
    .line 3
    invoke-direct {v0}, Lq31;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lux1;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    const-string v2, ""

    .line 12
    .line 13
    iput-object v2, v1, Lux1;->a:Ljava/lang/String;

    .line 14
    .line 15
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->a:Luq0;

    .line 19
    .line 20
    iput-object p2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->b:Lay1;

    .line 21
    .line 22
    iput-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->c:Lq31;

    .line 23
    .line 24
    const-string p1, "greedy_search"

    .line 25
    .line 26
    iput-object p1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->d:Ljava/lang/String;

    .line 27
    .line 28
    iput-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->e:Ljava/lang/String;

    .line 29
    .line 30
    iput-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->f:Ljava/lang/String;

    .line 31
    .line 32
    iput-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->g:Ljava/lang/String;

    .line 33
    .line 34
    iput-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->h:Lux1;

    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p0, p1, :cond_1

    .line 2
    .line 3
    instance-of v0, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;

    .line 8
    .line 9
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->a:Luq0;

    .line 10
    .line 11
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->a:Luq0;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Luq0;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->b:Lay1;

    .line 20
    .line 21
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->b:Lay1;

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Lay1;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->c:Lq31;

    .line 30
    .line 31
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->c:Lq31;

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Lq31;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_0

    .line 38
    .line 39
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->d:Ljava/lang/String;

    .line 40
    .line 41
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->d:Ljava/lang/String;

    .line 42
    .line 43
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->e:Ljava/lang/String;

    .line 50
    .line 51
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->e:Ljava/lang/String;

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->f:Ljava/lang/String;

    .line 60
    .line 61
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->f:Ljava/lang/String;

    .line 62
    .line 63
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    if-eqz v0, :cond_0

    .line 68
    .line 69
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->g:Ljava/lang/String;

    .line 70
    .line 71
    iget-object v1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->g:Ljava/lang/String;

    .line 72
    .line 73
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    if-eqz v0, :cond_0

    .line 78
    .line 79
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->h:Lux1;

    .line 80
    .line 81
    iget-object p1, p1, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->h:Lux1;

    .line 82
    .line 83
    invoke-virtual {p0, p1}, Lux1;->equals(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    if-nez p0, :cond_1

    .line 88
    .line 89
    :cond_0
    const/4 p0, 0x0

    .line 90
    return p0

    .line 91
    :cond_1
    const/4 p0, 0x1

    .line 92
    return p0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->a:Luq0;

    .line 2
    .line 3
    invoke-virtual {v0}, Luq0;->hashCode()I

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
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->b:Lay1;

    .line 11
    .line 12
    invoke-virtual {v2}, Lay1;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->c:Lq31;

    .line 19
    .line 20
    invoke-virtual {v0}, Lq31;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/2addr v0, v2

    .line 25
    mul-int/2addr v0, v1

    .line 26
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->d:Ljava/lang/String;

    .line 27
    .line 28
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    add-int/2addr v2, v0

    .line 33
    mul-int/2addr v2, v1

    .line 34
    add-int/lit8 v2, v2, 0x4

    .line 35
    .line 36
    mul-int/2addr v2, v1

    .line 37
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->e:Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    add-int/2addr v0, v2

    .line 44
    mul-int/2addr v0, v1

    .line 45
    const/high16 v2, 0x3fc00000    # 1.5f

    .line 46
    .line 47
    add-int/2addr v0, v2

    .line 48
    mul-int/2addr v0, v1

    .line 49
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->f:Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->g:Ljava/lang/String;

    .line 56
    .line 57
    const/16 v2, 0x3c1

    .line 58
    .line 59
    invoke-static {v0, v2, v1}, Lo50;->f(IILjava/lang/String;)I

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->h:Lux1;

    .line 64
    .line 65
    invoke-virtual {p0}, Lux1;->hashCode()I

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    add-int/2addr p0, v0

    .line 70
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "OfflineRecognizerConfig(featConfig="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->a:Luq0;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", modelConfig="

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->b:Lay1;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", hr="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->c:Lq31;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, ", decodingMethod="

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->d:Ljava/lang/String;

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, ", maxActivePaths=4, hotwordsFile="

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->e:Ljava/lang/String;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, ", hotwordsScore=1.5, ruleFsts="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->f:Ljava/lang/String;

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v1, ", ruleFars="

    .line 64
    .line 65
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->g:Ljava/lang/String;

    .line 69
    .line 70
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string v1, ", blankPenalty=0.0, ctcFstDecoderConfig="

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OfflineRecognizerConfig;->h:Lux1;

    .line 79
    .line 80
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const/16 p0, 0x29

    .line 84
    .line 85
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0
.end method
