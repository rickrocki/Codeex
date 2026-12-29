.class public final Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Luq0;

.field public b:Lrz1;

.field public final c:Lqz1;

.field public final d:Lpz1;

.field public final e:Lq31;

.field public f:Lmm0;

.field public g:Ljava/lang/String;

.field public final h:Ljava/lang/String;

.field public final i:Ljava/lang/String;

.field public final j:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 7

    .line 1
    new-instance v0, Luq0;

    .line 2
    .line 3
    const/4 v1, 0x7

    .line 4
    invoke-direct {v0, v1}, Luq0;-><init>(I)V

    .line 5
    .line 6
    .line 7
    new-instance v1, Lrz1;

    .line 8
    .line 9
    invoke-direct {v1}, Lrz1;-><init>()V

    .line 10
    .line 11
    .line 12
    new-instance v2, Lqz1;

    .line 13
    .line 14
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 15
    .line 16
    .line 17
    const-string v3, ""

    .line 18
    .line 19
    iput-object v3, v2, Lqz1;->a:Ljava/lang/String;

    .line 20
    .line 21
    new-instance v4, Lpz1;

    .line 22
    .line 23
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object v3, v4, Lpz1;->a:Ljava/lang/String;

    .line 27
    .line 28
    new-instance v5, Lq31;

    .line 29
    .line 30
    invoke-direct {v5}, Lq31;-><init>()V

    .line 31
    .line 32
    .line 33
    new-instance v6, Lmm0;

    .line 34
    .line 35
    invoke-direct {v6}, Lmm0;-><init>()V

    .line 36
    .line 37
    .line 38
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    iput-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

    .line 42
    .line 43
    iput-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 44
    .line 45
    iput-object v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->c:Lqz1;

    .line 46
    .line 47
    iput-object v4, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->d:Lpz1;

    .line 48
    .line 49
    iput-object v5, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->e:Lq31;

    .line 50
    .line 51
    iput-object v6, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 52
    .line 53
    const-string v0, "greedy_search"

    .line 54
    .line 55
    iput-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 56
    .line 57
    iput-object v3, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->h:Ljava/lang/String;

    .line 58
    .line 59
    iput-object v3, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->i:Ljava/lang/String;

    .line 60
    .line 61
    iput-object v3, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->j:Ljava/lang/String;

    .line 62
    .line 63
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
    instance-of v1, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    check-cast p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;

    .line 10
    .line 11
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

    .line 12
    .line 13
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Luq0;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 22
    .line 23
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 24
    .line 25
    invoke-virtual {v1, v2}, Lrz1;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->c:Lqz1;

    .line 32
    .line 33
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->c:Lqz1;

    .line 34
    .line 35
    invoke-virtual {v1, v2}, Lqz1;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_1

    .line 40
    .line 41
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->d:Lpz1;

    .line 42
    .line 43
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->d:Lpz1;

    .line 44
    .line 45
    invoke-virtual {v1, v2}, Lpz1;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-eqz v1, :cond_1

    .line 50
    .line 51
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->e:Lq31;

    .line 52
    .line 53
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->e:Lq31;

    .line 54
    .line 55
    invoke-virtual {v1, v2}, Lq31;->equals(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_1

    .line 60
    .line 61
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 62
    .line 63
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 64
    .line 65
    invoke-virtual {v1, v2}, Lmm0;->equals(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    if-eqz v1, :cond_1

    .line 70
    .line 71
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 72
    .line 73
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 74
    .line 75
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result v1

    .line 79
    if-eqz v1, :cond_1

    .line 80
    .line 81
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->h:Ljava/lang/String;

    .line 82
    .line 83
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->h:Ljava/lang/String;

    .line 84
    .line 85
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v1

    .line 89
    if-eqz v1, :cond_1

    .line 90
    .line 91
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->i:Ljava/lang/String;

    .line 92
    .line 93
    iget-object v2, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->i:Ljava/lang/String;

    .line 94
    .line 95
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v1

    .line 99
    if-eqz v1, :cond_1

    .line 100
    .line 101
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->j:Ljava/lang/String;

    .line 102
    .line 103
    iget-object p1, p1, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->j:Ljava/lang/String;

    .line 104
    .line 105
    invoke-virtual {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    if-nez p0, :cond_2

    .line 110
    .line 111
    :cond_1
    const/4 p0, 0x0

    .line 112
    return p0

    .line 113
    :cond_2
    return v0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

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
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 11
    .line 12
    invoke-virtual {v2}, Lrz1;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->c:Lqz1;

    .line 19
    .line 20
    invoke-virtual {v0}, Lqz1;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/2addr v0, v2

    .line 25
    mul-int/2addr v0, v1

    .line 26
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->d:Lpz1;

    .line 27
    .line 28
    invoke-virtual {v2}, Lpz1;->hashCode()I

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    add-int/2addr v2, v0

    .line 33
    mul-int/2addr v2, v1

    .line 34
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->e:Lq31;

    .line 35
    .line 36
    invoke-virtual {v0}, Lq31;->hashCode()I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    add-int/2addr v0, v2

    .line 41
    mul-int/2addr v0, v1

    .line 42
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 43
    .line 44
    invoke-virtual {v2}, Lmm0;->hashCode()I

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    add-int/2addr v2, v0

    .line 49
    mul-int/2addr v2, v1

    .line 50
    add-int/lit8 v2, v2, 0x1

    .line 51
    .line 52
    mul-int/2addr v2, v1

    .line 53
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    add-int/2addr v0, v2

    .line 60
    mul-int/2addr v0, v1

    .line 61
    add-int/lit8 v0, v0, 0x4

    .line 62
    .line 63
    mul-int/2addr v0, v1

    .line 64
    iget-object v2, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->h:Ljava/lang/String;

    .line 65
    .line 66
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    add-int/2addr v2, v0

    .line 71
    mul-int/2addr v2, v1

    .line 72
    const/high16 v0, 0x3fc00000    # 1.5f

    .line 73
    .line 74
    add-int/2addr v2, v0

    .line 75
    mul-int/2addr v2, v1

    .line 76
    iget-object v0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->i:Ljava/lang/String;

    .line 77
    .line 78
    invoke-static {v2, v1, v0}, Lo50;->f(IILjava/lang/String;)I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->j:Ljava/lang/String;

    .line 83
    .line 84
    invoke-static {v0, v1, p0}, Lo50;->f(IILjava/lang/String;)I

    .line 85
    .line 86
    .line 87
    move-result p0

    .line 88
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "OnlineRecognizerConfig(featConfig="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->a:Luq0;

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
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->b:Lrz1;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", lmConfig="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->c:Lqz1;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, ", ctcFstDecoderConfig="

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->d:Lpz1;

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, ", hr="

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->e:Lq31;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, ", endpointConfig="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->f:Lmm0;

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v1, ", enableEndpoint=true, decodingMethod="

    .line 64
    .line 65
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->g:Ljava/lang/String;

    .line 69
    .line 70
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string v1, ", maxActivePaths=4, hotwordsFile="

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->h:Ljava/lang/String;

    .line 79
    .line 80
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string v1, ", hotwordsScore=1.5, ruleFsts="

    .line 84
    .line 85
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    iget-object v1, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->i:Ljava/lang/String;

    .line 89
    .line 90
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    const-string v1, ", ruleFars="

    .line 94
    .line 95
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    iget-object p0, p0, Lcom/k2fsa/sherpa/onnx/OnlineRecognizerConfig;->j:Ljava/lang/String;

    .line 99
    .line 100
    const-string v1, ", blankPenalty=0.0)"

    .line 101
    .line 102
    invoke-static {v0, p0, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0
.end method
