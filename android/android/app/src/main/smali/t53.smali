.class public final Lt53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/concurrent/Executor;

.field public final b:Lzj2;

.field public final c:Lp42;

.field public d:Lbm0;

.field public e:Landroid/view/Surface;

.field public f:Lct2;

.field public g:I

.field public h:Lom1;

.field public i:Lcn;

.field public j:Lom1;

.field public k:Lcn;


# direct methods
.method public constructor <init>(Lp42;Lzj2;Ljava/util/concurrent/Executor;)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Lt53;->d:Lbm0;

    .line 6
    .line 7
    iput-object v0, p0, Lt53;->e:Landroid/view/Surface;

    .line 8
    .line 9
    iput-object v0, p0, Lt53;->f:Lct2;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    iput v1, p0, Lt53;->g:I

    .line 13
    .line 14
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 15
    .line 16
    const-string v2, "Cannot close the encoder before configuring."

    .line 17
    .line 18
    invoke-direct {v1, v2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    new-instance v3, Lud1;

    .line 22
    .line 23
    const/4 v4, 0x1

    .line 24
    invoke-direct {v3, v1, v4}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    iput-object v3, p0, Lt53;->h:Lom1;

    .line 28
    .line 29
    iput-object v0, p0, Lt53;->i:Lcn;

    .line 30
    .line 31
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 32
    .line 33
    invoke-direct {v1, v2}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    new-instance v2, Lud1;

    .line 37
    .line 38
    const/4 v3, 0x1

    .line 39
    invoke-direct {v2, v1, v3}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 40
    .line 41
    .line 42
    iput-object v2, p0, Lt53;->j:Lom1;

    .line 43
    .line 44
    iput-object v0, p0, Lt53;->k:Lcn;

    .line 45
    .line 46
    iput-object p3, p0, Lt53;->a:Ljava/util/concurrent/Executor;

    .line 47
    .line 48
    iput-object p2, p0, Lt53;->b:Lzj2;

    .line 49
    .line 50
    iput-object p1, p0, Lt53;->c:Lp42;

    .line 51
    .line 52
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 4

    .line 1
    iget v0, p0, Lt53;->g:I

    .line 2
    .line 3
    invoke-static {v0}, Lc70;->w(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    if-eq v0, v1, :cond_2

    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    const/4 v2, 0x3

    .line 14
    const-string v3, "VideoEncoderSession"

    .line 15
    .line 16
    if-eq v0, v1, :cond_1

    .line 17
    .line 18
    if-eq v0, v2, :cond_1

    .line 19
    .line 20
    const/4 v1, 0x4

    .line 21
    if-ne v0, v1, :cond_0

    .line 22
    .line 23
    const-string p0, "closeInternal in RELEASED state, No-op"

    .line 24
    .line 25
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    iget p0, p0, Lt53;->g:I

    .line 30
    .line 31
    invoke-static {p0}, Les2;->x(I)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    const-string v0, " is not handled"

    .line 36
    .line 37
    const-string v1, "State "

    .line 38
    .line 39
    invoke-static {p0, v0, v1}, Lp42;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :cond_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string v1, "closeInternal in "

    .line 46
    .line 47
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    iget v1, p0, Lt53;->g:I

    .line 51
    .line 52
    invoke-static {v1}, Les2;->x(I)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v1, " state"

    .line 60
    .line 61
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-static {v3, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    iput v2, p0, Lt53;->g:I

    .line 72
    .line 73
    return-void

    .line 74
    :cond_2
    invoke-virtual {p0}, Lt53;->b()V

    .line 75
    .line 76
    .line 77
    return-void
.end method

.method public final b()V
    .locals 5

    .line 1
    iget v0, p0, Lt53;->g:I

    .line 2
    .line 3
    invoke-static {v0}, Lc70;->w(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x5

    .line 8
    if-eqz v0, :cond_3

    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    const/4 v3, 0x4

    .line 12
    const-string v4, "VideoEncoderSession"

    .line 13
    .line 14
    if-eq v0, v2, :cond_1

    .line 15
    .line 16
    const/4 v2, 0x2

    .line 17
    if-eq v0, v2, :cond_1

    .line 18
    .line 19
    const/4 v2, 0x3

    .line 20
    if-eq v0, v2, :cond_1

    .line 21
    .line 22
    iget p0, p0, Lt53;->g:I

    .line 23
    .line 24
    if-ne v0, v3, :cond_0

    .line 25
    .line 26
    new-instance v0, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    const-string v1, "terminateNow in "

    .line 29
    .line 30
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    invoke-static {p0}, Les2;->x(I)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string p0, ", No-op"

    .line 41
    .line 42
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-static {v4, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_0
    invoke-static {p0}, Les2;->x(I)Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    const-string v0, " is not handled"

    .line 58
    .line 59
    const-string v1, "State "

    .line 60
    .line 61
    invoke-static {p0, v0, v1}, Lp42;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_1
    iput v1, p0, Lt53;->g:I

    .line 66
    .line 67
    iget-object v0, p0, Lt53;->k:Lcn;

    .line 68
    .line 69
    iget-object v1, p0, Lt53;->d:Lbm0;

    .line 70
    .line 71
    invoke-virtual {v0, v1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    const/4 v0, 0x0

    .line 75
    iput-object v0, p0, Lt53;->f:Lct2;

    .line 76
    .line 77
    iget-object v1, p0, Lt53;->d:Lbm0;

    .line 78
    .line 79
    if-eqz v1, :cond_2

    .line 80
    .line 81
    new-instance v1, Ljava/lang/StringBuilder;

    .line 82
    .line 83
    const-string v2, "VideoEncoder is releasing: "

    .line 84
    .line 85
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    iget-object v2, p0, Lt53;->d:Lbm0;

    .line 89
    .line 90
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-static {v4, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    iget-object v1, p0, Lt53;->d:Lbm0;

    .line 101
    .line 102
    iget-object v2, v1, Lbm0;->h:Lzj2;

    .line 103
    .line 104
    new-instance v4, Lol0;

    .line 105
    .line 106
    invoke-direct {v4, v1, v3}, Lol0;-><init>(Lbm0;B)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v2, v4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 110
    .line 111
    .line 112
    iget-object v1, p0, Lt53;->d:Lbm0;

    .line 113
    .line 114
    iget-object v1, v1, Lbm0;->i:Lom1;

    .line 115
    .line 116
    new-instance v2, Lpm2;

    .line 117
    .line 118
    const/16 v3, 0x12

    .line 119
    .line 120
    invoke-direct {v2, p0, v3}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 121
    .line 122
    .line 123
    iget-object v3, p0, Lt53;->b:Lzj2;

    .line 124
    .line 125
    invoke-interface {v1, v2, v3}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 126
    .line 127
    .line 128
    iput-object v0, p0, Lt53;->d:Lbm0;

    .line 129
    .line 130
    return-void

    .line 131
    :cond_2
    const-string v1, "There\'s no VideoEncoder to release! Finish release completer."

    .line 132
    .line 133
    invoke-static {v4, v1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    iget-object p0, p0, Lt53;->i:Lcn;

    .line 137
    .line 138
    invoke-virtual {p0, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    return-void

    .line 142
    :cond_3
    iput v1, p0, Lt53;->g:I

    .line 143
    .line 144
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "VideoEncoderSession@"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v1, " for "

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lt53;->f:Lct2;

    .line 21
    .line 22
    const-string v1, "SURFACE_REQUEST_NOT_CONFIGURED"

    .line 23
    .line 24
    invoke-static {p0, v1}, Ljava/util/Objects;->toString(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0
.end method
