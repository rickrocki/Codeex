.class public final Ltc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final j:Ljava/util/concurrent/CancellationException;


# instance fields
.field public final a:Ln62;

.field public final b:Lrf0;

.field public final c:Lsv0;

.field public final d:Lrv0;

.field public final e:Ljq1;

.field public final f:Ltl0;

.field public final g:Ljb0;

.field public final h:Ljava/util/concurrent/atomic/AtomicLong;

.field public final i:Lvc1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ljava/util/concurrent/CancellationException;

    .line 2
    .line 3
    const-string v1, "Prefetching is not enabled"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Ltc1;->j:Ljava/util/concurrent/CancellationException;

    .line 9
    .line 10
    new-instance v0, Ljava/util/concurrent/CancellationException;

    .line 11
    .line 12
    const-string v1, "ImageRequest is null"

    .line 13
    .line 14
    invoke-direct {v0, v1}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    new-instance v0, Ljava/util/concurrent/CancellationException;

    .line 18
    .line 19
    const-string v1, "Modified URL is null"

    .line 20
    .line 21
    invoke-direct {v0, v1}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public constructor <init>(Ln62;Ljava/util/Set;Ljava/util/Set;Lq90;Ljq1;Ltl0;Lrf0;Ljb0;Ltk2;Lhb0;Lvc1;)V
    .locals 0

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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Ltc1;->a:Ln62;

    .line 32
    .line 33
    iput-object p7, p0, Ltc1;->b:Lrf0;

    .line 34
    .line 35
    new-instance p1, Lsv0;

    .line 36
    .line 37
    invoke-direct {p1, p2}, Lsv0;-><init>(Ljava/util/Set;)V

    .line 38
    .line 39
    .line 40
    iput-object p1, p0, Ltc1;->c:Lsv0;

    .line 41
    .line 42
    new-instance p1, Lrv0;

    .line 43
    .line 44
    invoke-direct {p1, p3}, Lrv0;-><init>(Ljava/util/Set;)V

    .line 45
    .line 46
    .line 47
    iput-object p1, p0, Ltc1;->d:Lrv0;

    .line 48
    .line 49
    new-instance p1, Ljava/util/concurrent/atomic/AtomicLong;

    .line 50
    .line 51
    invoke-direct {p1}, Ljava/util/concurrent/atomic/AtomicLong;-><init>()V

    .line 52
    .line 53
    .line 54
    iput-object p1, p0, Ltc1;->h:Ljava/util/concurrent/atomic/AtomicLong;

    .line 55
    .line 56
    iput-object p5, p0, Ltc1;->e:Ljq1;

    .line 57
    .line 58
    iput-object p6, p0, Ltc1;->f:Ltl0;

    .line 59
    .line 60
    iput-object p8, p0, Ltc1;->g:Ljb0;

    .line 61
    .line 62
    iput-object p11, p0, Ltc1;->i:Lvc1;

    .line 63
    .line 64
    return-void
.end method


# virtual methods
.method public final a(Lld1;Ljava/lang/Object;Lkd1;Lsd2;Ljava/lang/String;)Lo;
    .locals 7

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    new-instance p0, Ljava/lang/NullPointerException;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/NullPointerException;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :cond_0
    :try_start_0
    iget-object v0, p0, Ltc1;->a:Ln62;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {}, Lqy0;->c()V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p1}, Ln62;->a(Lld1;)Lh62;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {p1}, Lld1;->getPostprocessor()Lt32;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    if-eqz v2, :cond_1

    .line 30
    .line 31
    invoke-virtual {v0, v1}, Ln62;->d(Lh62;)Lh62;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    :cond_1
    if-nez p3, :cond_2

    .line 36
    .line 37
    sget-object p3, Lkd1;->X:Lkd1;

    .line 38
    .line 39
    :cond_2
    move-object v0, p0

    .line 40
    move-object v2, p1

    .line 41
    move-object v4, p2

    .line 42
    move-object v3, p3

    .line 43
    move-object v5, p4

    .line 44
    move-object v6, p5

    .line 45
    invoke-virtual/range {v0 .. v6}, Ltc1;->f(Lh62;Lld1;Lkd1;Ljava/lang/Object;Lsd2;Ljava/lang/String;)Lo;

    .line 46
    .line 47
    .line 48
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 49
    return-object p0

    .line 50
    :catch_0
    move-exception v0

    .line 51
    move-object p0, v0

    .line 52
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0
.end method

.method public final b(Lld1;Ljava/lang/Object;)Lo;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    :try_start_0
    iget-object v0, p0, Ltc1;->a:Ln62;

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Ln62;->c(Lld1;)Lh62;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-virtual {p1}, Lld1;->getResizeOptions()Lce2;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    invoke-static {p1}, Lmd1;->b(Lld1;)Lmd1;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    iput-object v1, p1, Lmd1;->d:Lce2;

    .line 28
    .line 29
    invoke-virtual {p1}, Lmd1;->a()Lld1;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    :cond_0
    move-object v4, p1

    .line 34
    iget-object p1, p0, Ltc1;->i:Lvc1;

    .line 35
    .line 36
    iget-object p1, p1, Lvc1;->t:Lmm;

    .line 37
    .line 38
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    sget-object v5, Lkd1;->X:Lkd1;

    .line 42
    .line 43
    const/4 v8, 0x0

    .line 44
    const/4 v7, 0x0

    .line 45
    move-object v2, p0

    .line 46
    move-object v6, p2

    .line 47
    invoke-virtual/range {v2 .. v8}, Ltc1;->f(Lh62;Lld1;Lkd1;Ljava/lang/Object;Lsd2;Ljava/lang/String;)Lo;

    .line 48
    .line 49
    .line 50
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 51
    return-object p0

    .line 52
    :catch_0
    move-exception v0

    .line 53
    move-object p0, v0

    .line 54
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    return-object p0

    .line 59
    :cond_1
    const-string p0, "Required value was null."

    .line 60
    .line 61
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-object v1
.end method

.method public final c(Lld1;Lsd2;)Lsv0;
    .locals 5

    .line 1
    if-eqz p1, :cond_3

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    const/4 v1, 0x0

    .line 5
    const/4 v2, 0x2

    .line 6
    iget-object p0, p0, Ltc1;->c:Lsv0;

    .line 7
    .line 8
    if-nez p2, :cond_1

    .line 9
    .line 10
    invoke-virtual {p1}, Lld1;->getRequestListener()Lsd2;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    new-instance p2, Lsv0;

    .line 18
    .line 19
    invoke-virtual {p1}, Lld1;->getRequestListener()Lsd2;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    new-array v2, v2, [Lsd2;

    .line 24
    .line 25
    aput-object p0, v2, v1

    .line 26
    .line 27
    aput-object p1, v2, v0

    .line 28
    .line 29
    invoke-direct {p2, v2}, Lsv0;-><init>([Lsd2;)V

    .line 30
    .line 31
    .line 32
    return-object p2

    .line 33
    :cond_1
    invoke-virtual {p1}, Lld1;->getRequestListener()Lsd2;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    if-nez v3, :cond_2

    .line 38
    .line 39
    new-instance p1, Lsv0;

    .line 40
    .line 41
    new-array v2, v2, [Lsd2;

    .line 42
    .line 43
    aput-object p0, v2, v1

    .line 44
    .line 45
    aput-object p2, v2, v0

    .line 46
    .line 47
    invoke-direct {p1, v2}, Lsv0;-><init>([Lsd2;)V

    .line 48
    .line 49
    .line 50
    return-object p1

    .line 51
    :cond_2
    new-instance v3, Lsv0;

    .line 52
    .line 53
    invoke-virtual {p1}, Lld1;->getRequestListener()Lsd2;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    const/4 v4, 0x3

    .line 58
    new-array v4, v4, [Lsd2;

    .line 59
    .line 60
    aput-object p0, v4, v1

    .line 61
    .line 62
    aput-object p2, v4, v0

    .line 63
    .line 64
    aput-object p1, v4, v2

    .line 65
    .line 66
    invoke-direct {v3, v4}, Lsv0;-><init>([Lsd2;)V

    .line 67
    .line 68
    .line 69
    return-object v3

    .line 70
    :cond_3
    const-string p0, "Required value was null."

    .line 71
    .line 72
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const/4 p0, 0x0

    .line 76
    return-object p0
.end method

.method public final d(Landroid/net/Uri;Ljd1;)Z
    .locals 4

    .line 1
    invoke-static {p1}, Lmd1;->d(Landroid/net/Uri;)Lmd1;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iput-object p2, p1, Lmd1;->g:Ljd1;

    .line 6
    .line 7
    invoke-virtual {p1}, Lmd1;->a()Lld1;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iget-object p2, p0, Ltc1;->b:Lrf0;

    .line 12
    .line 13
    invoke-virtual {p2}, Lrf0;->get()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    check-cast p2, Lqf0;

    .line 21
    .line 22
    iget-object v0, p0, Ltc1;->g:Ljb0;

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-static {p1, v0}, Ljb0;->j(Lld1;Landroid/net/Uri;)Ltm2;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {p1}, Lld1;->getCacheChoice()Ljd1;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-static {}, Landroid/os/StrictMode;->allowThreadDiskReads()Landroid/os/StrictMode$ThreadPolicy;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    :try_start_0
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-eqz v1, :cond_2

    .line 51
    .line 52
    const/4 v3, 0x1

    .line 53
    if-eq v1, v3, :cond_1

    .line 54
    .line 55
    const/4 p2, 0x2

    .line 56
    if-ne v1, p2, :cond_0

    .line 57
    .line 58
    invoke-virtual {p0, p1}, Ltc1;->e(Lld1;)Z

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    goto :goto_0

    .line 63
    :cond_0
    new-instance p0, Lqh;

    .line 64
    .line 65
    invoke-direct {p0}, Ljava/lang/RuntimeException;-><init>()V

    .line 66
    .line 67
    .line 68
    throw p0

    .line 69
    :cond_1
    invoke-virtual {p2}, Lqf0;->b()Lrl;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-virtual {p0, v0}, Lrl;->b(Ltm2;)Z

    .line 74
    .line 75
    .line 76
    move-result p0

    .line 77
    goto :goto_0

    .line 78
    :cond_2
    invoke-virtual {p2}, Lqf0;->c()Lrl;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-virtual {p0, v0}, Lrl;->b(Ltm2;)Z

    .line 83
    .line 84
    .line 85
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 86
    :goto_0
    invoke-static {v2}, Landroid/os/StrictMode;->setThreadPolicy(Landroid/os/StrictMode$ThreadPolicy;)V

    .line 87
    .line 88
    .line 89
    return p0

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    invoke-static {v2}, Landroid/os/StrictMode;->setThreadPolicy(Landroid/os/StrictMode$ThreadPolicy;)V

    .line 92
    .line 93
    .line 94
    throw p0
.end method

.method public final e(Lld1;)Z
    .locals 1

    .line 1
    iget-object v0, p0, Ltc1;->b:Lrf0;

    .line 2
    .line 3
    invoke-virtual {v0}, Lrf0;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Lqf0;

    .line 11
    .line 12
    iget-object p0, p0, Ltc1;->g:Ljb0;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-static {p1, p0}, Ljb0;->j(Lld1;Landroid/net/Uri;)Ltm2;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {p1}, Lld1;->getDiskCacheId()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    if-eqz p1, :cond_0

    .line 30
    .line 31
    invoke-virtual {v0}, Lqf0;->a()Lbe1;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v0, p1}, Ljava/util/AbstractMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    check-cast p1, Lrl;

    .line 40
    .line 41
    if-eqz p1, :cond_2

    .line 42
    .line 43
    invoke-virtual {p1, p0}, Lrl;->b(Ltm2;)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    return p0

    .line 48
    :cond_0
    invoke-virtual {v0}, Lqf0;->a()Lbe1;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-virtual {p1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    if-eqz v0, :cond_2

    .line 65
    .line 66
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    check-cast v0, Ljava/util/Map$Entry;

    .line 71
    .line 72
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v0

    .line 76
    check-cast v0, Lrl;

    .line 77
    .line 78
    invoke-virtual {v0, p0}, Lrl;->b(Ltm2;)Z

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    if-eqz v0, :cond_1

    .line 83
    .line 84
    const/4 p0, 0x1

    .line 85
    return p0

    .line 86
    :cond_2
    const/4 p0, 0x0

    .line 87
    return p0
.end method

.method public final f(Lh62;Lld1;Lkd1;Ljava/lang/Object;Lsd2;Ljava/lang/String;)Lo;
    .locals 13

    .line 1
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    new-instance v5, Lxf1;

    .line 5
    .line 6
    move-object/from16 v0, p5

    .line 7
    .line 8
    invoke-virtual {p0, p2, v0}, Ltc1;->c(Lld1;Lsd2;)Lsv0;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    iget-object v1, p0, Ltc1;->d:Lrv0;

    .line 13
    .line 14
    invoke-direct {v5, v0, v1}, Lxf1;-><init>(Lsv0;Lrv0;)V

    .line 15
    .line 16
    .line 17
    :try_start_0
    invoke-virtual {p2}, Lld1;->getLowestPermittedRequestLevel()Lkd1;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    iget-byte v1, v0, Lkd1;->W:B

    .line 22
    .line 23
    move-object/from16 v2, p3

    .line 24
    .line 25
    iget-byte v3, v2, Lkd1;->W:B

    .line 26
    .line 27
    if-le v1, v3, :cond_0

    .line 28
    .line 29
    move-object v7, v0

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    move-object v7, v2

    .line 32
    :goto_0
    new-instance v0, Lxk2;

    .line 33
    .line 34
    iget-object v1, p0, Ltc1;->h:Ljava/util/concurrent/atomic/AtomicLong;

    .line 35
    .line 36
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicLong;->getAndIncrement()J

    .line 37
    .line 38
    .line 39
    move-result-wide v1

    .line 40
    invoke-static {v1, v2}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-virtual {p2}, Lld1;->getProgressiveRenderingEnabled()Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    const/4 v12, 0x0

    .line 49
    if-nez v1, :cond_1

    .line 50
    .line 51
    invoke-virtual {p2}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    invoke-static {v1}, Li23;->d(Landroid/net/Uri;)Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_1

    .line 60
    .line 61
    move v9, v12

    .line 62
    goto :goto_1

    .line 63
    :cond_1
    const/4 v1, 0x1

    .line 64
    move v9, v1

    .line 65
    :goto_1
    invoke-virtual {p2}, Lld1;->getPriority()Lr52;

    .line 66
    .line 67
    .line 68
    move-result-object v10

    .line 69
    iget-object v11, p0, Ltc1;->i:Lvc1;

    .line 70
    .line 71
    const/4 v4, 0x0

    .line 72
    const/4 v8, 0x0

    .line 73
    move-object v1, p2

    .line 74
    move-object/from16 v6, p4

    .line 75
    .line 76
    move-object/from16 v3, p6

    .line 77
    .line 78
    invoke-direct/range {v0 .. v11}, Lth;-><init>(Lld1;Ljava/lang/String;Ljava/lang/String;Ljava/util/HashMap;Lxf1;Ljava/lang/Object;Lkd1;ZZLr52;Lvc1;)V

    .line 79
    .line 80
    .line 81
    invoke-static {}, Lqy0;->c()V

    .line 82
    .line 83
    .line 84
    new-instance p0, Lv10;

    .line 85
    .line 86
    invoke-direct {p0, p1, v0, v5, v12}, Lv10;-><init>(Lh62;Lxk2;Lxf1;B)V

    .line 87
    .line 88
    .line 89
    invoke-static {}, Lqy0;->c()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 90
    .line 91
    .line 92
    return-object p0

    .line 93
    :catch_0
    move-exception v0

    .line 94
    move-object p0, v0

    .line 95
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    return-object p0
.end method

.method public final g(Lh62;Lld1;Ljava/lang/Object;)Lo;
    .locals 11

    .line 1
    iget-object v9, p0, Ltc1;->i:Lvc1;

    .line 2
    .line 3
    sget-object v8, Lr52;->Y:Lr52;

    .line 4
    .line 5
    new-instance v3, Lxf1;

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-virtual {p0, p2, v0}, Ltc1;->c(Lld1;Lsd2;)Lsv0;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    iget-object v1, p0, Ltc1;->d:Lrv0;

    .line 13
    .line 14
    invoke-direct {v3, v0, v1}, Lxf1;-><init>(Lsv0;Lrv0;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p2}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-eqz v1, :cond_0

    .line 29
    .line 30
    :goto_0
    move-object v1, p2

    .line 31
    goto :goto_1

    .line 32
    :cond_0
    invoke-static {p2}, Lmd1;->b(Lld1;)Lmd1;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    iput-object v0, p2, Lmd1;->a:Landroid/net/Uri;

    .line 37
    .line 38
    invoke-virtual {p2}, Lmd1;->a()Lld1;

    .line 39
    .line 40
    .line 41
    move-result-object p2

    .line 42
    goto :goto_0

    .line 43
    :goto_1
    :try_start_0
    invoke-virtual {v1}, Lld1;->getLowestPermittedRequestLevel()Lkd1;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    iget-byte v0, p2, Lkd1;->W:B
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    const/4 v10, 0x1

    .line 50
    if-le v0, v10, :cond_1

    .line 51
    .line 52
    :goto_2
    move-object v5, p2

    .line 53
    goto :goto_3

    .line 54
    :cond_1
    sget-object p2, Lkd1;->X:Lkd1;

    .line 55
    .line 56
    goto :goto_2

    .line 57
    :goto_3
    :try_start_1
    new-instance v0, Lxk2;

    .line 58
    .line 59
    iget-object p0, p0, Ltc1;->h:Ljava/util/concurrent/atomic/AtomicLong;

    .line 60
    .line 61
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicLong;->getAndIncrement()J

    .line 62
    .line 63
    .line 64
    move-result-wide v6

    .line 65
    invoke-static {v6, v7}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    iget-object p0, v9, Lvc1;->t:Lmm;

    .line 70
    .line 71
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    const/4 v7, 0x0

    .line 75
    const/4 v6, 0x1

    .line 76
    move-object v4, p3

    .line 77
    invoke-direct/range {v0 .. v9}, Lth;-><init>(Lld1;Ljava/lang/String;Lxf1;Ljava/lang/Object;Lkd1;ZZLr52;Lvc1;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    new-instance p0, Lv10;

    .line 84
    .line 85
    invoke-direct {p0, p1, v0, v3, v10}, Lv10;-><init>(Lh62;Lxk2;Lxf1;B)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 86
    .line 87
    .line 88
    return-object p0

    .line 89
    :catch_0
    move-exception v0

    .line 90
    move-object p0, v0

    .line 91
    invoke-static {p0}, Lcz3;->d(Ljava/lang/Exception;)Lum2;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    return-object p0
.end method
