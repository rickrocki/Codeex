.class public final Lhs2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:B

.field public final c:Z

.field public final d:Le63;

.field public final e:Z

.field public final f:Z

.field public final g:Z

.field public final h:Z

.field public final i:Landroid/util/Range;

.field public final j:Z


# direct methods
.method public constructor <init>(IIZLe63;ZZZZLandroid/util/Range;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lhs2;->a:I

    .line 5
    .line 6
    iput-byte p2, p0, Lhs2;->b:B

    .line 7
    .line 8
    iput-boolean p3, p0, Lhs2;->c:Z

    .line 9
    .line 10
    iput-object p4, p0, Lhs2;->d:Le63;

    .line 11
    .line 12
    iput-boolean p5, p0, Lhs2;->e:Z

    .line 13
    .line 14
    iput-boolean p6, p0, Lhs2;->f:Z

    .line 15
    .line 16
    iput-boolean p7, p0, Lhs2;->g:Z

    .line 17
    .line 18
    iput-boolean p8, p0, Lhs2;->h:Z

    .line 19
    .line 20
    iput-object p9, p0, Lhs2;->i:Landroid/util/Range;

    .line 21
    .line 22
    iput-boolean p10, p0, Lhs2;->j:Z

    .line 23
    .line 24
    return-void
.end method

.method public static a(Lhs2;ZLandroid/util/Range;I)Lhs2;
    .locals 11

    .line 1
    iget v1, p0, Lhs2;->a:I

    .line 2
    .line 3
    iget-byte v2, p0, Lhs2;->b:B

    .line 4
    .line 5
    iget-boolean v3, p0, Lhs2;->c:Z

    .line 6
    .line 7
    iget-object v4, p0, Lhs2;->d:Le63;

    .line 8
    .line 9
    iget-boolean v5, p0, Lhs2;->e:Z

    .line 10
    .line 11
    iget-boolean v6, p0, Lhs2;->f:Z

    .line 12
    .line 13
    iget-boolean v7, p0, Lhs2;->g:Z

    .line 14
    .line 15
    and-int/lit16 p3, p3, 0x100

    .line 16
    .line 17
    if-eqz p3, :cond_0

    .line 18
    .line 19
    iget-object p2, p0, Lhs2;->i:Landroid/util/Range;

    .line 20
    .line 21
    :cond_0
    move-object v9, p2

    .line 22
    iget-boolean v10, p0, Lhs2;->j:Z

    .line 23
    .line 24
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    new-instance v0, Lhs2;

    .line 28
    .line 29
    move v8, p1

    .line 30
    invoke-direct/range {v0 .. v10}, Lhs2;-><init>(IIZLe63;ZZZZLandroid/util/Range;Z)V

    .line 31
    .line 32
    .line 33
    return-object v0
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p0, p1, :cond_1

    .line 2
    .line 3
    instance-of v0, p1, Lhs2;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p1, Lhs2;

    .line 8
    .line 9
    iget v0, p0, Lhs2;->a:I

    .line 10
    .line 11
    iget v1, p1, Lhs2;->a:I

    .line 12
    .line 13
    if-ne v0, v1, :cond_0

    .line 14
    .line 15
    iget-byte v0, p0, Lhs2;->b:B

    .line 16
    .line 17
    iget-byte v1, p1, Lhs2;->b:B

    .line 18
    .line 19
    if-ne v0, v1, :cond_0

    .line 20
    .line 21
    iget-boolean v0, p0, Lhs2;->c:Z

    .line 22
    .line 23
    iget-boolean v1, p1, Lhs2;->c:Z

    .line 24
    .line 25
    if-ne v0, v1, :cond_0

    .line 26
    .line 27
    iget-object v0, p0, Lhs2;->d:Le63;

    .line 28
    .line 29
    iget-object v1, p1, Lhs2;->d:Le63;

    .line 30
    .line 31
    if-ne v0, v1, :cond_0

    .line 32
    .line 33
    iget-boolean v0, p0, Lhs2;->e:Z

    .line 34
    .line 35
    iget-boolean v1, p1, Lhs2;->e:Z

    .line 36
    .line 37
    if-ne v0, v1, :cond_0

    .line 38
    .line 39
    iget-boolean v0, p0, Lhs2;->f:Z

    .line 40
    .line 41
    iget-boolean v1, p1, Lhs2;->f:Z

    .line 42
    .line 43
    if-ne v0, v1, :cond_0

    .line 44
    .line 45
    iget-boolean v0, p0, Lhs2;->g:Z

    .line 46
    .line 47
    iget-boolean v1, p1, Lhs2;->g:Z

    .line 48
    .line 49
    if-ne v0, v1, :cond_0

    .line 50
    .line 51
    iget-boolean v0, p0, Lhs2;->h:Z

    .line 52
    .line 53
    iget-boolean v1, p1, Lhs2;->h:Z

    .line 54
    .line 55
    if-ne v0, v1, :cond_0

    .line 56
    .line 57
    iget-object v0, p0, Lhs2;->i:Landroid/util/Range;

    .line 58
    .line 59
    iget-object v1, p1, Lhs2;->i:Landroid/util/Range;

    .line 60
    .line 61
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    if-eqz v0, :cond_0

    .line 66
    .line 67
    iget-boolean p0, p0, Lhs2;->j:Z

    .line 68
    .line 69
    iget-boolean p1, p1, Lhs2;->j:Z

    .line 70
    .line 71
    if-eq p0, p1, :cond_1

    .line 72
    .line 73
    :cond_0
    const/4 p0, 0x0

    .line 74
    return p0

    .line 75
    :cond_1
    const/4 p0, 0x1

    .line 76
    return p0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lhs2;->a:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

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
    iget-byte v2, p0, Lhs2;->b:B

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lhs2;->c:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lhs2;->d:Le63;

    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    add-int/2addr v2, v0

    .line 29
    mul-int/2addr v2, v1

    .line 30
    iget-boolean v0, p0, Lhs2;->e:Z

    .line 31
    .line 32
    invoke-static {v2, v1, v0}, Les2;->c(IIZ)I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    iget-boolean v2, p0, Lhs2;->f:Z

    .line 37
    .line 38
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    iget-boolean v2, p0, Lhs2;->g:Z

    .line 43
    .line 44
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    iget-boolean v2, p0, Lhs2;->h:Z

    .line 49
    .line 50
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    iget-object v2, p0, Lhs2;->i:Landroid/util/Range;

    .line 55
    .line 56
    invoke-virtual {v2}, Landroid/util/Range;->hashCode()I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    add-int/2addr v2, v0

    .line 61
    mul-int/2addr v2, v1

    .line 62
    iget-boolean p0, p0, Lhs2;->j:Z

    .line 63
    .line 64
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    add-int/2addr p0, v2

    .line 69
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 5

    .line 1
    const-string v0, ", requiredMaxBitDepth="

    .line 2
    .line 3
    const-string v1, ", hasVideoCapture="

    .line 4
    .line 5
    const-string v2, "FeatureSettings(cameraMode="

    .line 6
    .line 7
    iget v3, p0, Lhs2;->a:I

    .line 8
    .line 9
    iget-byte v4, p0, Lhs2;->b:B

    .line 10
    .line 11
    invoke-static {v2, v0, v3, v4, v1}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iget-boolean v1, p0, Lhs2;->c:Z

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v1, ", videoStabilization="

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    iget-object v1, p0, Lhs2;->d:Le63;

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v1, ", isUltraHdrOn="

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    iget-boolean v1, p0, Lhs2;->e:Z

    .line 36
    .line 37
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v1, ", isHighSpeedOn="

    .line 41
    .line 42
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    iget-boolean v1, p0, Lhs2;->f:Z

    .line 46
    .line 47
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string v1, ", isFeatureComboInvocation="

    .line 51
    .line 52
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    iget-boolean v1, p0, Lhs2;->g:Z

    .line 56
    .line 57
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string v1, ", requiresFeatureComboQuery="

    .line 61
    .line 62
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    iget-boolean v1, p0, Lhs2;->h:Z

    .line 66
    .line 67
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v1, ", targetFpsRange="

    .line 71
    .line 72
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    iget-object v1, p0, Lhs2;->i:Landroid/util/Range;

    .line 76
    .line 77
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    const-string v1, ", isStrictFpsRequired="

    .line 81
    .line 82
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    iget-boolean p0, p0, Lhs2;->j:Z

    .line 86
    .line 87
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    const-string p0, ")"

    .line 91
    .line 92
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    return-object p0
.end method
