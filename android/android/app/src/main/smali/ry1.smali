.class public Lry1;
.super Lnh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final Companion:Lpy1;

.field private static final FETCH_TIME:Ljava/lang/String; = "fetch_time"

.field private static final IMAGE_SIZE:Ljava/lang/String; = "image_size"

.field private static final QUEUE_TIME:Ljava/lang/String; = "queue_time"

.field private static final TOTAL_TIME:Ljava/lang/String; = "total_time"


# instance fields
.field private final cacheControl:Lom;

.field private final callFactory:Lum;

.field private final cancellationExecutor:Ljava/util/concurrent/Executor;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lpy1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lry1;->Companion:Lpy1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Loy1;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v1, Loy1;->W:Lfg0;

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v2}, Lfg0;->a()Ljava/util/concurrent/ExecutorService;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 15
    .line 16
    .line 17
    iput-object v1, v0, Lry1;->callFactory:Lum;

    .line 18
    .line 19
    iput-object v2, v0, Lry1;->cancellationExecutor:Ljava/util/concurrent/Executor;

    .line 20
    .line 21
    new-instance v3, Lom;

    .line 22
    .line 23
    const/4 v15, 0x0

    .line 24
    const/16 v16, 0x0

    .line 25
    .line 26
    const/4 v4, 0x0

    .line 27
    const/4 v5, 0x1

    .line 28
    const/4 v6, -0x1

    .line 29
    const/4 v7, -0x1

    .line 30
    const/4 v8, 0x0

    .line 31
    const/4 v9, 0x0

    .line 32
    const/4 v10, 0x0

    .line 33
    const/4 v11, -0x1

    .line 34
    const/4 v12, -0x1

    .line 35
    const/4 v13, 0x0

    .line 36
    const/4 v14, 0x0

    .line 37
    invoke-direct/range {v3 .. v16}, Lom;-><init>(ZZIIZZZIIZZZLjava/lang/String;)V

    .line 38
    .line 39
    .line 40
    iput-object v3, v0, Lry1;->cacheControl:Lom;

    .line 41
    .line 42
    return-void
.end method

.method public static final synthetic access$getCancellationExecutor$p(Lry1;)Ljava/util/concurrent/Executor;
    .locals 0

    .line 1
    iget-object p0, p0, Lry1;->cancellationExecutor:Ljava/util/concurrent/Executor;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final access$handleException(Lry1;Lvm;Ljava/lang/Exception;Lwv1;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Ljb2;

    .line 5
    .line 6
    iget-boolean p0, p1, Ljb2;->i0:Z

    .line 7
    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    check-cast p3, Ltl0;

    .line 11
    .line 12
    iget-object p0, p3, Ltl0;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Lbr0;

    .line 15
    .line 16
    invoke-virtual {p0}, Lbr0;->a()Ll62;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    iget-object p2, p0, Lbr0;->b:Li62;

    .line 21
    .line 22
    const-string p3, "NetworkFetchProducer"

    .line 23
    .line 24
    check-cast p1, Lxf1;

    .line 25
    .line 26
    invoke-virtual {p1, p2, p3}, Lxf1;->k(Li62;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    iget-object p0, p0, Lbr0;->a:Ly50;

    .line 30
    .line 31
    check-cast p0, Ldh;

    .line 32
    .line 33
    invoke-virtual {p0}, Ldh;->a()V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_0
    check-cast p3, Ltl0;

    .line 38
    .line 39
    invoke-virtual {p3, p2}, Ltl0;->M(Ljava/lang/Exception;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public static final access$makeExceptionFromResponse(Lry1;Ljava/lang/String;Lqe2;)Ljava/io/IOException;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/io/IOException;

    .line 5
    .line 6
    sget v0, Ljr;->X:I

    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    new-instance p2, Ljr;

    .line 12
    .line 13
    const/4 v0, 0x6

    .line 14
    invoke-direct {p2, v0}, Ljr;-><init>(B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p1, p2}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 18
    .line 19
    .line 20
    return-object p0
.end method


# virtual methods
.method public bridge synthetic createFetchState(Ly50;Li62;)Lbr0;
    .locals 0

    .line 13
    invoke-virtual {p0, p1, p2}, Lry1;->createFetchState(Ly50;Li62;)Lqy1;

    move-result-object p0

    return-object p0
.end method

.method public createFetchState(Ly50;Li62;)Lqy1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ly50;",
            "Li62;",
            ")",
            "Lqy1;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lqy1;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2}, Lbr0;-><init>(Ly50;Li62;)V

    .line 10
    .line 11
    .line 12
    return-object p0
.end method

.method public bridge synthetic fetch(Lbr0;Lwv1;)V
    .locals 0

    .line 111
    check-cast p1, Lqy1;

    invoke-virtual {p0, p1, p2}, Lry1;->fetch(Lqy1;Lwv1;)V

    return-void
.end method

.method public fetch(Lqy1;Lwv1;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    iput-wide v0, p1, Lqy1;->h:J

    .line 9
    .line 10
    invoke-virtual {p1}, Lbr0;->b()Landroid/net/Uri;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :try_start_0
    new-instance v1, Led2;

    .line 15
    .line 16
    invoke-direct {v1}, Led2;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v1, v0}, Led2;->g(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const-string v0, "GET"

    .line 27
    .line 28
    const/4 v2, 0x0

    .line 29
    invoke-virtual {v1, v0, v2}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Lry1;->cacheControl:Lom;

    .line 33
    .line 34
    if-eqz v0, :cond_0

    .line 35
    .line 36
    invoke-virtual {v1, v0}, Led2;->c(Lom;)V

    .line 37
    .line 38
    .line 39
    :cond_0
    iget-object v0, p1, Lbr0;->b:Li62;

    .line 40
    .line 41
    check-cast v0, Lth;

    .line 42
    .line 43
    iget-object v0, v0, Lth;->a:Lld1;

    .line 44
    .line 45
    invoke-virtual {v0}, Lld1;->getBytesRange()Lgm;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    if-eqz v0, :cond_3

    .line 50
    .line 51
    const-string v3, "Range"

    .line 52
    .line 53
    const-string v4, "bytes=%s-%s"

    .line 54
    .line 55
    sget-object v5, Lgm;->c:Lxt2;

    .line 56
    .line 57
    iget v5, v0, Lgm;->a:I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 58
    .line 59
    const-string v6, ""

    .line 60
    .line 61
    const v7, 0x7fffffff

    .line 62
    .line 63
    .line 64
    if-ne v5, v7, :cond_1

    .line 65
    .line 66
    move-object v5, v6

    .line 67
    goto :goto_0

    .line 68
    :cond_1
    :try_start_1
    invoke-static {v5}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v5

    .line 72
    :goto_0
    iget v0, v0, Lgm;->b:I

    .line 73
    .line 74
    if-eq v0, v7, :cond_2

    .line 75
    .line 76
    invoke-static {v0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v6

    .line 80
    :cond_2
    filled-new-array {v5, v6}, [Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    const/4 v5, 0x2

    .line 85
    invoke-static {v0, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    invoke-static {v2, v4, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    invoke-virtual {v1, v3, v0}, Led2;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    :cond_3
    invoke-virtual {v1}, Led2;->b()Lgd2;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-virtual {p0, p1, p2, v0}, Lry1;->fetchWithRequest(Lqy1;Lwv1;Lgd2;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :catch_0
    move-exception p0

    .line 105
    check-cast p2, Ltl0;

    .line 106
    .line 107
    invoke-virtual {p2, p0}, Ltl0;->M(Ljava/lang/Exception;)V

    .line 108
    .line 109
    .line 110
    return-void
.end method

.method public fetchWithRequest(Lqy1;Lwv1;Lgd2;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lry1;->callFactory:Lum;

    .line 11
    .line 12
    check-cast v0, Loy1;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    new-instance v1, Ljb2;

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    invoke-direct {v1, v0, p3, v2}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 21
    .line 22
    .line 23
    iget-object p3, p1, Lbr0;->b:Li62;

    .line 24
    .line 25
    new-instance v0, Lz41;

    .line 26
    .line 27
    const/4 v2, 0x2

    .line 28
    invoke-direct {v0, v1, p0, v2}, Lz41;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 29
    .line 30
    .line 31
    check-cast p3, Lth;

    .line 32
    .line 33
    invoke-virtual {p3, v0}, Lth;->a(Luh;)V

    .line 34
    .line 35
    .line 36
    new-instance p3, Lag3;

    .line 37
    .line 38
    const/16 v0, 0x18

    .line 39
    .line 40
    invoke-direct {p3, p1, p0, p2, v0}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1, p3}, Ljb2;->d(Lzm;)V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public bridge synthetic getExtraMap(Lbr0;I)Ljava/util/Map;
    .locals 0

    .line 72
    check-cast p1, Lqy1;

    invoke-virtual {p0, p1, p2}, Lry1;->getExtraMap(Lqy1;I)Ljava/util/Map;

    move-result-object p0

    return-object p0
.end method

.method public getExtraMap(Lqy1;I)Ljava/util/Map;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lqy1;",
            "I)",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-wide v0, p1, Lqy1;->i:J

    .line 5
    .line 6
    iget-wide v2, p1, Lqy1;->h:J

    .line 7
    .line 8
    sub-long/2addr v0, v2

    .line 9
    invoke-static {v0, v1}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    new-instance v0, Li12;

    .line 14
    .line 15
    const-string v1, "queue_time"

    .line 16
    .line 17
    invoke-direct {v0, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    iget-wide v1, p1, Lqy1;->j:J

    .line 21
    .line 22
    iget-wide v3, p1, Lqy1;->i:J

    .line 23
    .line 24
    sub-long/2addr v1, v3

    .line 25
    invoke-static {v1, v2}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    new-instance v1, Li12;

    .line 30
    .line 31
    const-string v2, "fetch_time"

    .line 32
    .line 33
    invoke-direct {v1, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    iget-wide v2, p1, Lqy1;->j:J

    .line 37
    .line 38
    iget-wide p0, p1, Lqy1;->h:J

    .line 39
    .line 40
    sub-long/2addr v2, p0

    .line 41
    invoke-static {v2, v3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    new-instance p1, Li12;

    .line 46
    .line 47
    const-string v2, "total_time"

    .line 48
    .line 49
    invoke-direct {p1, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    new-instance p2, Li12;

    .line 57
    .line 58
    const-string v2, "image_size"

    .line 59
    .line 60
    invoke-direct {p2, v2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    filled-new-array {v0, v1, p1, p2}, [Li12;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0
.end method

.method public bridge synthetic onFetchCompletion(Lbr0;I)V
    .locals 0

    .line 11
    check-cast p1, Lqy1;

    invoke-virtual {p0, p1, p2}, Lry1;->onFetchCompletion(Lqy1;I)V

    return-void
.end method

.method public onFetchCompletion(Lqy1;I)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    iput-wide v0, p1, Lqy1;->j:J

    .line 9
    .line 10
    return-void
.end method
