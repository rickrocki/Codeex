.class public final Lyi0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lyf0;


# instance fields
.field public final a:Z

.field public final b:Ljr2;

.field public final c:Ljava/lang/String;

.field public final d:Lew1;

.field public volatile e:Lmj3;


# direct methods
.method public constructor <init>(ILjr2;Ljava/lang/String;Lew1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lyi0;->a:Z

    .line 5
    .line 6
    iput-object p4, p0, Lyi0;->d:Lew1;

    .line 7
    .line 8
    iput-object p2, p0, Lyi0;->b:Ljr2;

    .line 9
    .line 10
    iput-object p3, p0, Lyi0;->c:Ljava/lang/String;

    .line 11
    .line 12
    new-instance p1, Lmj3;

    .line 13
    .line 14
    const/16 p2, 0x1b

    .line 15
    .line 16
    const/4 p3, 0x0

    .line 17
    const/4 p4, 0x0

    .line 18
    invoke-direct {p1, p4, p4, p2, p3}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lyi0;->e:Lmj3;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lyi0;->c()Lyf0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lmm;

    .line 6
    .line 7
    iget-object p0, p0, Lmm;->b:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Ljava/io/File;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/io/File;->listFiles()[Ljava/io/File;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    array-length v0, p0

    .line 18
    const/4 v1, 0x0

    .line 19
    :goto_0
    if-ge v1, v0, :cond_0

    .line 20
    .line 21
    aget-object v2, p0, v1

    .line 22
    .line 23
    invoke-static {v2}, Lt04;->a(Ljava/io/File;)Z

    .line 24
    .line 25
    .line 26
    add-int/lit8 v1, v1, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    return-void
.end method

.method public final b()V
    .locals 5

    .line 1
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    iget-object v1, p0, Lyi0;->b:Ljr2;

    .line 4
    .line 5
    invoke-interface {v1}, Ljr2;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    check-cast v1, Ljava/io/File;

    .line 10
    .line 11
    iget-object v2, p0, Lyi0;->c:Ljava/lang/String;

    .line 12
    .line 13
    invoke-direct {v0, v1, v2}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :try_start_0
    invoke-static {v0}, Lw04;->a(Ljava/io/File;)V
    :try_end_0
    .catch Las0; {:try_start_0 .. :try_end_0} :catch_0

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    sget-object v2, Lgq0;->a:Lgw1;

    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    const/4 v2, 0x3

    .line 29
    invoke-static {v2}, Lgw1;->g(I)Z

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-eqz v3, :cond_0

    .line 34
    .line 35
    const-class v3, Lyi0;

    .line 36
    .line 37
    invoke-virtual {v3}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    filled-new-array {v1}, [Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    const-string v4, "Created cache directory %s"

    .line 46
    .line 47
    invoke-static {v4, v1}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-static {v3, v2, v1}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 52
    .line 53
    .line 54
    :cond_0
    new-instance v1, Lmm;

    .line 55
    .line 56
    iget-boolean v2, p0, Lyi0;->a:Z

    .line 57
    .line 58
    iget-object v3, p0, Lyi0;->d:Lew1;

    .line 59
    .line 60
    invoke-direct {v1, v0, v2, v3}, Lmm;-><init>(Ljava/io/File;ILew1;)V

    .line 61
    .line 62
    .line 63
    new-instance v2, Lmj3;

    .line 64
    .line 65
    const/16 v3, 0x1b

    .line 66
    .line 67
    const/4 v4, 0x0

    .line 68
    invoke-direct {v2, v0, v1, v3, v4}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 69
    .line 70
    .line 71
    iput-object v2, p0, Lyi0;->e:Lmj3;

    .line 72
    .line 73
    return-void

    .line 74
    :catch_0
    move-exception v0

    .line 75
    iget-object p0, p0, Lyi0;->d:Lew1;

    .line 76
    .line 77
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    throw v0
.end method

.method public final declared-synchronized c()Lyf0;
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyi0;->e:Lmj3;

    .line 3
    .line 4
    iget-object v1, v0, Lmj3;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v1, Lmm;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    iget-object v0, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Ljava/io/File;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_2

    .line 21
    .line 22
    :cond_0
    iget-object v0, p0, Lyi0;->e:Lmj3;

    .line 23
    .line 24
    iget-object v0, v0, Lmj3;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Lmm;

    .line 27
    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    iget-object v0, p0, Lyi0;->e:Lmj3;

    .line 31
    .line 32
    iget-object v0, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v0, Ljava/io/File;

    .line 35
    .line 36
    if-eqz v0, :cond_1

    .line 37
    .line 38
    iget-object v0, p0, Lyi0;->e:Lmj3;

    .line 39
    .line 40
    iget-object v0, v0, Lmj3;->Y:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast v0, Ljava/io/File;

    .line 43
    .line 44
    invoke-static {v0}, Lt04;->a(Ljava/io/File;)Z

    .line 45
    .line 46
    .line 47
    :cond_1
    invoke-virtual {p0}, Lyi0;->b()V

    .line 48
    .line 49
    .line 50
    :cond_2
    iget-object v0, p0, Lyi0;->e:Lmj3;

    .line 51
    .line 52
    iget-object v0, v0, Lmj3;->X:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast v0, Lmm;

    .line 55
    .line 56
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    monitor-exit p0

    .line 60
    return-object v0

    .line 61
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    throw v0

    .line 63
    :catchall_0
    move-exception v0

    .line 64
    goto :goto_0
.end method

.method public final d()Ljava/util/Collection;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lyi0;->c()Lyf0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lmm;

    .line 6
    .line 7
    new-instance v0, Lmj3;

    .line 8
    .line 9
    invoke-direct {v0, p0}, Lmj3;-><init>(Lmm;)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lmm;->c:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Ljava/io/File;

    .line 15
    .line 16
    invoke-static {p0, v0}, Lt04;->b(Ljava/io/File;Lsr0;)V

    .line 17
    .line 18
    .line 19
    iget-object p0, v0, Lmj3;->X:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Ljava/util/ArrayList;

    .line 22
    .line 23
    invoke-static {p0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    return-object p0
.end method
