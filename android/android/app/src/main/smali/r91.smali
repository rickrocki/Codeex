.class public final synthetic Lr91;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz50;


# instance fields
.field public final synthetic a:Lcom/margelo/nitro/core/Promise;

.field public final synthetic b:Lmc2;

.field public final synthetic c:Lsy0;

.field public final synthetic d:Lsy0;

.field public final synthetic e:Ls91;

.field public final synthetic f:Lkotlin/jvm/functions/Function2;

.field public final synthetic g:Lkotlin/jvm/functions/Function1;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/core/Promise;Lmc2;Lsy0;Lsy0;Ls91;Lkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lr91;->a:Lcom/margelo/nitro/core/Promise;

    .line 5
    .line 6
    iput-object p2, p0, Lr91;->b:Lmc2;

    .line 7
    .line 8
    iput-object p3, p0, Lr91;->c:Lsy0;

    .line 9
    .line 10
    iput-object p4, p0, Lr91;->d:Lsy0;

    .line 11
    .line 12
    iput-object p5, p0, Lr91;->e:Ls91;

    .line 13
    .line 14
    iput-object p6, p0, Lr91;->f:Lkotlin/jvm/functions/Function2;

    .line 15
    .line 16
    iput-object p7, p0, Lr91;->g:Lkotlin/jvm/functions/Function1;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final accept(Ljava/lang/Object;)V
    .locals 7

    .line 1
    check-cast p1, Lb63;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    instance-of v0, p1, Lz53;

    .line 7
    .line 8
    iget-object v1, p0, Lr91;->a:Lcom/margelo/nitro/core/Promise;

    .line 9
    .line 10
    iget-object v2, p0, Lr91;->b:Lmc2;

    .line 11
    .line 12
    const/4 v3, 0x1

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    sget-object p0, Ln13;->a:Ln13;

    .line 16
    .line 17
    invoke-virtual {v1, p0}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    iput-boolean v3, v2, Lmc2;->W:Z

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    instance-of v0, p1, Lx53;

    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    iget-object p0, p0, Lr91;->c:Lsy0;

    .line 28
    .line 29
    if-eqz p0, :cond_b

    .line 30
    .line 31
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_1
    instance-of v0, p1, Ly53;

    .line 36
    .line 37
    if-eqz v0, :cond_2

    .line 38
    .line 39
    iget-object p0, p0, Lr91;->d:Lsy0;

    .line 40
    .line 41
    if-eqz p0, :cond_b

    .line 42
    .line 43
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_2
    instance-of v0, p1, Lw53;

    .line 48
    .line 49
    iget-object v4, p0, Lr91;->e:Ls91;

    .line 50
    .line 51
    if-eqz v0, :cond_a

    .line 52
    .line 53
    const/4 v0, 0x0

    .line 54
    iput-object v0, v4, Ls91;->Z:Lgc2;

    .line 55
    .line 56
    iget-object v5, v4, Ls91;->X:Ljava/io/File;

    .line 57
    .line 58
    iget-boolean v6, v4, Ls91;->a0:Z

    .line 59
    .line 60
    if-eqz v6, :cond_3

    .line 61
    .line 62
    const/4 p0, 0x0

    .line 63
    iput-boolean p0, v4, Ls91;->a0:Z

    .line 64
    .line 65
    invoke-virtual {v5}, Ljava/io/File;->delete()Z

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_3
    check-cast p1, Lw53;

    .line 70
    .line 71
    iget-byte v4, p1, Lw53;->c:B

    .line 72
    .line 73
    if-eqz v4, :cond_6

    .line 74
    .line 75
    const/4 v6, 0x2

    .line 76
    if-eq v4, v6, :cond_5

    .line 77
    .line 78
    const/4 v6, 0x4

    .line 79
    if-eq v4, v6, :cond_4

    .line 80
    .line 81
    const/16 v6, 0x9

    .line 82
    .line 83
    if-ne v4, v6, :cond_7

    .line 84
    .line 85
    sget-object v0, Lcom/margelo/nitro/camera/RecordingFinishedReason;->MAX_DURATION_REACHED:Lcom/margelo/nitro/camera/RecordingFinishedReason;

    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_4
    sget-object v0, Lcom/margelo/nitro/camera/RecordingFinishedReason;->STOPPED:Lcom/margelo/nitro/camera/RecordingFinishedReason;

    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_5
    sget-object v0, Lcom/margelo/nitro/camera/RecordingFinishedReason;->MAX_FILE_SIZE_REACHED:Lcom/margelo/nitro/camera/RecordingFinishedReason;

    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_6
    sget-object v0, Lcom/margelo/nitro/camera/RecordingFinishedReason;->STOPPED:Lcom/margelo/nitro/camera/RecordingFinishedReason;

    .line 95
    .line 96
    :cond_7
    :goto_0
    if-eqz v0, :cond_8

    .line 97
    .line 98
    invoke-virtual {v5}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    iget-object p0, p0, Lr91;->f:Lkotlin/jvm/functions/Function2;

    .line 106
    .line 107
    invoke-interface {p0, p1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    return-void

    .line 111
    :cond_8
    new-instance v0, Lc63;

    .line 112
    .line 113
    iget-object p1, p1, Lw53;->d:Ljava/lang/Throwable;

    .line 114
    .line 115
    invoke-direct {v0, v4, p1}, Lc63;-><init>(ILjava/lang/Throwable;)V

    .line 116
    .line 117
    .line 118
    iget-boolean p1, v2, Lmc2;->W:Z

    .line 119
    .line 120
    if-nez p1, :cond_9

    .line 121
    .line 122
    invoke-virtual {v1, v0}, Lcom/margelo/nitro/core/Promise;->reject(Ljava/lang/Throwable;)V

    .line 123
    .line 124
    .line 125
    iput-boolean v3, v2, Lmc2;->W:Z

    .line 126
    .line 127
    return-void

    .line 128
    :cond_9
    iget-object p0, p0, Lr91;->g:Lkotlin/jvm/functions/Function1;

    .line 129
    .line 130
    invoke-interface {p0, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    return-void

    .line 134
    :cond_a
    instance-of p0, p1, La63;

    .line 135
    .line 136
    if-eqz p0, :cond_b

    .line 137
    .line 138
    check-cast p1, La63;

    .line 139
    .line 140
    iget-object p0, p1, Lb63;->b:Ljf;

    .line 141
    .line 142
    iget-wide v0, p0, Ljf;->a:J

    .line 143
    .line 144
    long-to-double v0, v0

    .line 145
    const-wide v2, 0x41cdcd6500000000L    # 1.0E9

    .line 146
    .line 147
    .line 148
    .line 149
    .line 150
    div-double/2addr v0, v2

    .line 151
    iput-wide v0, v4, Ls91;->c0:D

    .line 152
    .line 153
    iget-wide p0, p0, Ljf;->b:J

    .line 154
    .line 155
    long-to-double p0, p0

    .line 156
    iput-wide p0, v4, Ls91;->d0:D

    .line 157
    .line 158
    :cond_b
    return-void
.end method
