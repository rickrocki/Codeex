.class public final Lu2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lb5;

.field public final b:Ljava/util/Set;

.field public c:Lj83;

.field public final d:Ly83;


# direct methods
.method public constructor <init>(Lb5;Ljava/util/Set;Ln60;Lj;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lu2;->a:Lb5;

    .line 11
    .line 12
    iput-object p2, p0, Lu2;->b:Ljava/util/Set;

    .line 13
    .line 14
    sget-object p1, Lti0;->X:La24;

    .line 15
    .line 16
    const/4 p1, 0x1

    .line 17
    sget-object p2, Lwi0;->Z:Lwi0;

    .line 18
    .line 19
    invoke-static {p1, p2}, Lrz3;->f(ILwi0;)J

    .line 20
    .line 21
    .line 22
    move-result-wide p1

    .line 23
    new-instance v0, Ly83;

    .line 24
    .line 25
    new-instance v1, Lr2;

    .line 26
    .line 27
    const/4 v2, 0x0

    .line 28
    invoke-direct {v1, p4, p0, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 29
    .line 30
    .line 31
    invoke-direct {v0, p3, p1, p2, v1}, Ly83;-><init>(Ln60;JLr2;)V

    .line 32
    .line 33
    .line 34
    iput-object v0, p0, Lu2;->d:Ly83;

    .line 35
    .line 36
    new-instance p1, Lt2;

    .line 37
    .line 38
    const/4 p2, 0x0

    .line 39
    invoke-direct {p1, p0, p2, v2}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 40
    .line 41
    .line 42
    const/4 p0, 0x3

    .line 43
    invoke-static {p3, p2, p2, p1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 44
    .line 45
    .line 46
    return-void
.end method


# virtual methods
.method public final a()Lku1;
    .locals 4

    .line 1
    iget-object p0, p0, Lu2;->d:Ly83;

    .line 2
    .line 3
    iget-object v0, p0, Ly83;->d:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-boolean v1, p0, Ly83;->g:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    monitor-exit v0

    .line 12
    return-object v2

    .line 13
    :cond_0
    :try_start_1
    iget v1, p0, Ly83;->e:I

    .line 14
    .line 15
    const/4 v3, 0x1

    .line 16
    add-int/2addr v1, v3

    .line 17
    iput v1, p0, Ly83;->e:I

    .line 18
    .line 19
    if-ne v1, v3, :cond_2

    .line 20
    .line 21
    iget-object v1, p0, Ly83;->f:Lzg1;

    .line 22
    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    invoke-interface {v1, v2}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 26
    .line 27
    .line 28
    :cond_1
    iput-object v2, p0, Ly83;->f:Lzg1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 29
    .line 30
    :cond_2
    monitor-exit v0

    .line 31
    new-instance v0, Lku1;

    .line 32
    .line 33
    invoke-direct {v0, p0}, Lku1;-><init>(Ly83;)V

    .line 34
    .line 35
    .line 36
    return-object v0

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0
.end method

.method public final b(Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lu2;->a:Lb5;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lb5;->a(Lq60;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    sget-object p1, Lq70;->W:Lq70;

    .line 8
    .line 9
    if-ne p0, p1, :cond_0

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method public final c()V
    .locals 1

    .line 1
    iget-object v0, p0, Lu2;->d:Ly83;

    .line 2
    .line 3
    invoke-virtual {v0}, Ly83;->a()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lu2;->a:Lb5;

    .line 7
    .line 8
    invoke-virtual {p0}, Lb5;->b()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final d(Lj83;Lku1;)Ln13;
    .locals 6

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    iget-object v1, p0, Lu2;->c:Lj83;

    .line 4
    .line 5
    iput-object p1, p0, Lu2;->c:Lj83;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {v1, v2}, Lj83;->a(Lbs;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    iget-object p0, p0, Lu2;->a:Lb5;

    .line 14
    .line 15
    iget-object p0, p0, Lb5;->v:Lso2;

    .line 16
    .line 17
    iget-object v1, p1, Lj83;->e:Ljava/lang/Object;

    .line 18
    .line 19
    monitor-enter v1

    .line 20
    :try_start_0
    iget-boolean v3, p1, Lj83;->f:Z

    .line 21
    .line 22
    if-eqz v3, :cond_1

    .line 23
    .line 24
    invoke-virtual {p2}, Lku1;->b()Z

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    iget-object v3, p1, Lj83;->c:Ln60;

    .line 29
    .line 30
    new-instance v4, Lmn;

    .line 31
    .line 32
    const/16 v5, 0x16

    .line 33
    .line 34
    invoke-direct {v4, p0, p1, v2, v5}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 35
    .line 36
    .line 37
    const/4 p0, 0x3

    .line 38
    invoke-static {v3, v2, v2, v4, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    iput-object p0, p1, Lj83;->k:Lzg1;

    .line 43
    .line 44
    iput-object p2, p1, Lj83;->l:Lku1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    .line 46
    :goto_0
    monitor-exit v1

    .line 47
    return-object v0

    .line 48
    :catchall_0
    move-exception p0

    .line 49
    monitor-exit v1

    .line 50
    throw p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lu2;->a:Lb5;

    .line 2
    .line 3
    iget-object v0, v0, Lb5;->a:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {v0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const/16 v1, 0x10

    .line 14
    .line 15
    invoke-static {v1}, Lcy3;->a(I)V

    .line 16
    .line 17
    .line 18
    invoke-static {p0, v1}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    const-string v1, "ActiveCamera(cameraId="

    .line 26
    .line 27
    const-string v2, ")@"

    .line 28
    .line 29
    invoke-static {v1, v0, v2, p0}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method
