.class public final Lrz1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Lvz1;

.field public final b:Ltz1;

.field public final c:Lwz1;

.field public final d:Lsz1;

.field public final e:Luz1;

.field public f:Ljava/lang/String;

.field public g:I

.field public h:Ljava/lang/String;

.field public i:Ljava/lang/String;

.field public final j:Ljava/lang/String;

.field public final k:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 6

    .line 1
    new-instance v0, Lvz1;

    .line 2
    .line 3
    invoke-direct {v0}, Lvz1;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ltz1;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    const-string v2, ""

    .line 12
    .line 13
    iput-object v2, v1, Ltz1;->a:Ljava/lang/String;

    .line 14
    .line 15
    iput-object v2, v1, Ltz1;->b:Ljava/lang/String;

    .line 16
    .line 17
    new-instance v3, Lwz1;

    .line 18
    .line 19
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object v2, v3, Lwz1;->a:Ljava/lang/String;

    .line 23
    .line 24
    new-instance v4, Lsz1;

    .line 25
    .line 26
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object v2, v4, Lsz1;->a:Ljava/lang/String;

    .line 30
    .line 31
    new-instance v5, Luz1;

    .line 32
    .line 33
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v2, v5, Luz1;->a:Ljava/lang/String;

    .line 37
    .line 38
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    iput-object v0, p0, Lrz1;->a:Lvz1;

    .line 42
    .line 43
    iput-object v1, p0, Lrz1;->b:Ltz1;

    .line 44
    .line 45
    iput-object v3, p0, Lrz1;->c:Lwz1;

    .line 46
    .line 47
    iput-object v4, p0, Lrz1;->d:Lsz1;

    .line 48
    .line 49
    iput-object v5, p0, Lrz1;->e:Luz1;

    .line 50
    .line 51
    iput-object v2, p0, Lrz1;->f:Ljava/lang/String;

    .line 52
    .line 53
    const/4 v0, 0x1

    .line 54
    iput v0, p0, Lrz1;->g:I

    .line 55
    .line 56
    const-string v0, "cpu"

    .line 57
    .line 58
    iput-object v0, p0, Lrz1;->h:Ljava/lang/String;

    .line 59
    .line 60
    iput-object v2, p0, Lrz1;->i:Ljava/lang/String;

    .line 61
    .line 62
    iput-object v2, p0, Lrz1;->j:Ljava/lang/String;

    .line 63
    .line 64
    iput-object v2, p0, Lrz1;->k:Ljava/lang/String;

    .line 65
    .line 66
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p0, p1, :cond_1

    .line 2
    .line 3
    instance-of v0, p1, Lrz1;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p1, Lrz1;

    .line 8
    .line 9
    iget-object v0, p0, Lrz1;->a:Lvz1;

    .line 10
    .line 11
    iget-object v1, p1, Lrz1;->a:Lvz1;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lvz1;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lrz1;->b:Ltz1;

    .line 20
    .line 21
    iget-object v1, p1, Lrz1;->b:Ltz1;

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Ltz1;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    iget-object v0, p0, Lrz1;->c:Lwz1;

    .line 30
    .line 31
    iget-object v1, p1, Lrz1;->c:Lwz1;

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Lwz1;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_0

    .line 38
    .line 39
    iget-object v0, p0, Lrz1;->d:Lsz1;

    .line 40
    .line 41
    iget-object v1, p1, Lrz1;->d:Lsz1;

    .line 42
    .line 43
    invoke-virtual {v0, v1}, Lsz1;->equals(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    iget-object v0, p0, Lrz1;->e:Luz1;

    .line 50
    .line 51
    iget-object v1, p1, Lrz1;->e:Luz1;

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Luz1;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_0

    .line 58
    .line 59
    iget-object v0, p0, Lrz1;->f:Ljava/lang/String;

    .line 60
    .line 61
    iget-object v1, p1, Lrz1;->f:Ljava/lang/String;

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
    iget v0, p0, Lrz1;->g:I

    .line 70
    .line 71
    iget v1, p1, Lrz1;->g:I

    .line 72
    .line 73
    if-ne v0, v1, :cond_0

    .line 74
    .line 75
    iget-object v0, p0, Lrz1;->h:Ljava/lang/String;

    .line 76
    .line 77
    iget-object v1, p1, Lrz1;->h:Ljava/lang/String;

    .line 78
    .line 79
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    if-eqz v0, :cond_0

    .line 84
    .line 85
    iget-object v0, p0, Lrz1;->i:Ljava/lang/String;

    .line 86
    .line 87
    iget-object v1, p1, Lrz1;->i:Ljava/lang/String;

    .line 88
    .line 89
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    if-eqz v0, :cond_0

    .line 94
    .line 95
    iget-object v0, p0, Lrz1;->j:Ljava/lang/String;

    .line 96
    .line 97
    iget-object v1, p1, Lrz1;->j:Ljava/lang/String;

    .line 98
    .line 99
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    if-eqz v0, :cond_0

    .line 104
    .line 105
    iget-object p0, p0, Lrz1;->k:Ljava/lang/String;

    .line 106
    .line 107
    iget-object p1, p1, Lrz1;->k:Ljava/lang/String;

    .line 108
    .line 109
    invoke-virtual {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 110
    .line 111
    .line 112
    move-result p0

    .line 113
    if-nez p0, :cond_1

    .line 114
    .line 115
    :cond_0
    const/4 p0, 0x0

    .line 116
    return p0

    .line 117
    :cond_1
    const/4 p0, 0x1

    .line 118
    return p0
.end method

.method public final hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lrz1;->a:Lvz1;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvz1;->hashCode()I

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
    iget-object v2, p0, Lrz1;->b:Ltz1;

    .line 11
    .line 12
    invoke-virtual {v2}, Ltz1;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    iget-object v0, p0, Lrz1;->c:Lwz1;

    .line 19
    .line 20
    iget-object v0, v0, Lwz1;->a:Ljava/lang/String;

    .line 21
    .line 22
    invoke-static {v2, v1, v0}, Lo50;->f(IILjava/lang/String;)I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    iget-object v2, p0, Lrz1;->d:Lsz1;

    .line 27
    .line 28
    iget-object v2, v2, Lsz1;->a:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lrz1;->e:Luz1;

    .line 35
    .line 36
    iget-object v2, v2, Luz1;->a:Ljava/lang/String;

    .line 37
    .line 38
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    iget-object v2, p0, Lrz1;->f:Ljava/lang/String;

    .line 43
    .line 44
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    iget v2, p0, Lrz1;->g:I

    .line 49
    .line 50
    const/16 v3, 0x3c1

    .line 51
    .line 52
    invoke-static {v2, v0, v3}, Lo50;->d(III)I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    iget-object v2, p0, Lrz1;->h:Ljava/lang/String;

    .line 57
    .line 58
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    iget-object v2, p0, Lrz1;->i:Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    iget-object v2, p0, Lrz1;->j:Ljava/lang/String;

    .line 69
    .line 70
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    iget-object p0, p0, Lrz1;->k:Ljava/lang/String;

    .line 75
    .line 76
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 77
    .line 78
    .line 79
    move-result p0

    .line 80
    add-int/2addr p0, v0

    .line 81
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "OnlineModelConfig(transducer="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lrz1;->a:Lvz1;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", paraformer="

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lrz1;->b:Ltz1;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", zipformer2Ctc="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lrz1;->c:Lwz1;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, ", neMoCtc="

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object v1, p0, Lrz1;->d:Lsz1;

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, ", toneCtc="

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    iget-object v1, p0, Lrz1;->e:Luz1;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, ", tokens="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    iget-object v1, p0, Lrz1;->f:Ljava/lang/String;

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v1, ", numThreads="

    .line 64
    .line 65
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    iget v1, p0, Lrz1;->g:I

    .line 69
    .line 70
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string v1, ", debug=false, provider="

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    iget-object v1, p0, Lrz1;->h:Ljava/lang/String;

    .line 79
    .line 80
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string v1, ", modelType="

    .line 84
    .line 85
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    iget-object v1, p0, Lrz1;->i:Ljava/lang/String;

    .line 89
    .line 90
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    const-string v1, ", modelingUnit="

    .line 94
    .line 95
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    iget-object v1, p0, Lrz1;->j:Ljava/lang/String;

    .line 99
    .line 100
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string v1, ", bpeVocab="

    .line 104
    .line 105
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    iget-object p0, p0, Lrz1;->k:Ljava/lang/String;

    .line 109
    .line 110
    const/16 v1, 0x29

    .line 111
    .line 112
    invoke-static {v0, p0, v1}, Lo50;->q(Ljava/lang/StringBuilder;Ljava/lang/String;C)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    return-object p0
.end method
