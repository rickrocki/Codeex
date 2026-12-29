.class public final Ls91;
.super Lcom/margelo/nitro/camera/HybridRecorderSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lw12;

.field public final X:Ljava/io/File;

.field public final Y:Lcb1;

.field public Z:Lgc2;

.field public a0:Z

.field public b0:Z

.field public c0:D

.field public d0:D


# direct methods
.method public constructor <init>(Lw12;Ljava/io/File;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridRecorderSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ls91;->W:Lw12;

    .line 5
    .line 6
    iput-object p2, p0, Ls91;->X:Ljava/io/File;

    .line 7
    .line 8
    new-instance p1, Lcb1;

    .line 9
    .line 10
    const-string p2, "com.margelo.nitro.recorder"

    .line 11
    .line 12
    invoke-direct {p1, p2}, Lcb1;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Ls91;->Y:Lcb1;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final cancelRecording()Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp91;

    .line 4
    .line 5
    const/4 v2, 0x2

    .line 6
    invoke-direct {v1, p0, v2}, Lp91;-><init>(Ls91;B)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Ls91;->Y:Lcb1;

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Ldw3;->b(Lv62;Ljava/util/concurrent/Executor;Lsy0;)Lcom/margelo/nitro/core/Promise;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final dispose()V
    .locals 1

    .line 1
    invoke-super {p0}, Lcom/margelo/nitro/core/HybridObject;->dispose()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ls91;->Z:Lgc2;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Lgc2;->close()V

    .line 9
    .line 10
    .line 11
    :cond_0
    const/4 v0, 0x0

    .line 12
    iput-object v0, p0, Ls91;->Z:Lgc2;

    .line 13
    .line 14
    return-void
.end method

.method public final getFilePath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Ls91;->X:Ljava/io/File;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final getRecordedDuration()D
    .locals 2

    .line 1
    iget-wide v0, p0, Ls91;->c0:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRecordedFileSize()D
    .locals 2

    .line 1
    iget-wide v0, p0, Ls91;->d0:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final isPaused()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Ls91;->b0:Z

    .line 2
    .line 3
    return p0
.end method

.method public final isRecording()Z
    .locals 0

    .line 1
    iget-object p0, p0, Ls91;->Z:Lgc2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public final pauseRecording()Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp91;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lp91;-><init>(Ls91;B)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Ls91;->Y:Lcb1;

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Ldw3;->b(Lv62;Ljava/util/concurrent/Executor;Lsy0;)Lcom/margelo/nitro/core/Promise;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final resumeRecording()Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp91;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lp91;-><init>(Ls91;B)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Ls91;->Y:Lcb1;

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Ldw3;->b(Lv62;Ljava/util/concurrent/Executor;Lsy0;)Lcom/margelo/nitro/core/Promise;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final startRecording(Lkotlin/jvm/functions/Function2;Lkotlin/jvm/functions/Function1;Lsy0;Lsy0;)Lcom/margelo/nitro/core/Promise;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v3, Lmc2;

    .line 8
    .line 9
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    new-instance v2, Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    invoke-direct {v2}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 15
    .line 16
    .line 17
    new-instance v0, Lq91;

    .line 18
    .line 19
    const/4 v8, 0x0

    .line 20
    move-object v1, p0

    .line 21
    move-object v6, p1

    .line 22
    move-object v7, p2

    .line 23
    move-object v4, p3

    .line 24
    move-object v5, p4

    .line 25
    invoke-direct/range {v0 .. v8}, Lq91;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 26
    .line 27
    .line 28
    iget-object p0, v1, Ls91;->Y:Lcb1;

    .line 29
    .line 30
    invoke-virtual {p0, v0}, Lcb1;->execute(Ljava/lang/Runnable;)V

    .line 31
    .line 32
    .line 33
    return-object v2
.end method

.method public final stopRecording()Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 2
    .line 3
    new-instance v1, Lp91;

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    invoke-direct {v1, p0, v2}, Lp91;-><init>(Ls91;B)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Ls91;->Y:Lcb1;

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Ldw3;->b(Lv62;Ljava/util/concurrent/Executor;Lsy0;)Lcom/margelo/nitro/core/Promise;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
