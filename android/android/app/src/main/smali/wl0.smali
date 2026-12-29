.class public final Lwl0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgl0;
.implements Lix1;


# instance fields
.field public final W:Ljava/util/LinkedHashMap;

.field public X:Lzk;

.field public final Y:Ljava/util/ArrayList;

.field public final synthetic Z:Lbm0;


# direct methods
.method public constructor <init>(Lbm0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lwl0;->Z:Lbm0;

    .line 5
    .line 6
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lwl0;->W:Ljava/util/LinkedHashMap;

    .line 12
    .line 13
    sget-object p1, Lzk;->X:Lzk;

    .line 14
    .line 15
    iput-object p1, p0, Lwl0;->X:Lzk;

    .line 16
    .line 17
    new-instance p1, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lwl0;->Y:Ljava/util/ArrayList;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final a(Z)V
    .locals 5

    .line 1
    sget-object v0, Lzk;->X:Lzk;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    sget-object p1, Lzk;->W:Lzk;

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move-object p1, v0

    .line 9
    :goto_0
    iget-object v1, p0, Lwl0;->X:Lzk;

    .line 10
    .line 11
    if-eq v1, p1, :cond_3

    .line 12
    .line 13
    iput-object p1, p0, Lwl0;->X:Lzk;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    if-ne p1, v0, :cond_2

    .line 17
    .line 18
    iget-object v0, p0, Lwl0;->Y:Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    const/4 v3, 0x0

    .line 25
    :goto_1
    if-ge v3, v2, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    add-int/lit8 v3, v3, 0x1

    .line 32
    .line 33
    check-cast v4, Lom1;

    .line 34
    .line 35
    invoke-interface {v4, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 36
    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->clear()V

    .line 40
    .line 41
    .line 42
    :cond_2
    iget-object v0, p0, Lwl0;->W:Ljava/util/LinkedHashMap;

    .line 43
    .line 44
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    if-eqz v2, :cond_3

    .line 57
    .line 58
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v2

    .line 62
    check-cast v2, Ljava/util/Map$Entry;

    .line 63
    .line 64
    :try_start_0
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    check-cast v3, Ljava/util/concurrent/Executor;

    .line 69
    .line 70
    new-instance v4, Lpl0;

    .line 71
    .line 72
    invoke-direct {v4, v2, p1, v1}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 73
    .line 74
    .line 75
    invoke-interface {v3, v4}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 76
    .line 77
    .line 78
    goto :goto_2

    .line 79
    :catch_0
    move-exception v2

    .line 80
    iget-object v3, p0, Lwl0;->Z:Lbm0;

    .line 81
    .line 82
    iget-object v3, v3, Lbm0;->a:Ljava/lang/String;

    .line 83
    .line 84
    const-string v4, "Unable to post to the supplied executor."

    .line 85
    .line 86
    invoke-static {v3, v4, v2}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 87
    .line 88
    .line 89
    goto :goto_2

    .line 90
    :cond_3
    return-void
.end method

.method public final f(Ljava/util/concurrent/Executor;Lhx1;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lwl0;->Z:Lbm0;

    .line 2
    .line 3
    iget-object v0, v0, Lbm0;->h:Lzj2;

    .line 4
    .line 5
    new-instance v1, Lh;

    .line 6
    .line 7
    const/16 v2, 0x14

    .line 8
    .line 9
    invoke-direct {v1, p0, p2, p1, v2}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final p()Lom1;
    .locals 6

    .line 1
    const-string v0, "fetchData"

    .line 2
    .line 3
    new-instance v1, Lcn;

    .line 4
    .line 5
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    new-instance v2, Lhe2;

    .line 9
    .line 10
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v2, v1, Lcn;->c:Lhe2;

    .line 14
    .line 15
    new-instance v2, Lfn;

    .line 16
    .line 17
    invoke-direct {v2, v1}, Lfn;-><init>(Lcn;)V

    .line 18
    .line 19
    .line 20
    iput-object v2, v1, Lcn;->b:Lfn;

    .line 21
    .line 22
    const-class v3, Lc70;

    .line 23
    .line 24
    iput-object v3, v1, Lcn;->a:Ljava/lang/Object;

    .line 25
    .line 26
    :try_start_0
    iget-object v3, p0, Lwl0;->Z:Lbm0;

    .line 27
    .line 28
    iget-object v3, v3, Lbm0;->h:Lzj2;

    .line 29
    .line 30
    new-instance v4, Lul0;

    .line 31
    .line 32
    const/4 v5, 0x0

    .line 33
    invoke-direct {v4, p0, v1, v5}, Lul0;-><init>(Lwl0;Lcn;B)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3, v4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 37
    .line 38
    .line 39
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 40
    .line 41
    return-object v2

    .line 42
    :catch_0
    move-exception p0

    .line 43
    invoke-virtual {v2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 44
    .line 45
    .line 46
    return-object v2
.end method

.method public final y(Lhx1;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lwl0;->Z:Lbm0;

    .line 2
    .line 3
    iget-object v0, v0, Lbm0;->h:Lzj2;

    .line 4
    .line 5
    new-instance v1, Lpl0;

    .line 6
    .line 7
    const/4 v2, 0x2

    .line 8
    invoke-direct {v1, p0, p1, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
