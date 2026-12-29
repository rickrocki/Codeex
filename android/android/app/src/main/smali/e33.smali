.class public final Le33;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lv23;


# static fields
.field public static final l:Lp30;

.field public static final m:Lp30;


# instance fields
.field public final a:Ljavax/inject/Provider;

.field public final b:Ljavax/inject/Provider;

.field public final c:Lo23;

.field public final d:Ljavax/inject/Provider;

.field public final e:Ly33;

.field public final f:Luw;

.field public volatile g:Z

.field public final h:Lxt2;

.field public final i:Lxt2;

.field public final j:Lxt2;

.field public final k:Ljava/util/LinkedHashMap;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Laf2;

    .line 2
    .line 3
    const/4 v1, 0x6

    .line 4
    const/4 v2, 0x4

    .line 5
    const/4 v3, 0x0

    .line 6
    invoke-direct {v0, v2, v3, v1}, Laf2;-><init>(ILad0;I)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    sput-object v0, Le33;->l:Lp30;

    .line 14
    .line 15
    new-instance v0, Lp30;

    .line 16
    .line 17
    invoke-direct {v0}, Lp30;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Le33;->m:Lp30;

    .line 24
    .line 25
    return-void
.end method

.method public constructor <init>(Ljavax/inject/Provider;Ljavax/inject/Provider;Lo23;Ljavax/inject/Provider;Ly33;Luw;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Le33;->a:Ljavax/inject/Provider;

    .line 20
    .line 21
    iput-object p2, p0, Le33;->b:Ljavax/inject/Provider;

    .line 22
    .line 23
    iput-object p3, p0, Le33;->c:Lo23;

    .line 24
    .line 25
    iput-object p4, p0, Le33;->d:Ljavax/inject/Provider;

    .line 26
    .line 27
    iput-object p5, p0, Le33;->e:Ly33;

    .line 28
    .line 29
    iput-object p6, p0, Le33;->f:Luw;

    .line 30
    .line 31
    const-string p1, "CXCP"

    .line 32
    .line 33
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result p2

    .line 37
    if-eqz p2, :cond_0

    .line 38
    .line 39
    new-instance p2, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    const-string p3, "Configured "

    .line 42
    .line 43
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p2

    .line 53
    invoke-static {p1, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 54
    .line 55
    .line 56
    :cond_0
    new-instance p1, Lw23;

    .line 57
    .line 58
    const/4 p2, 0x0

    .line 59
    invoke-direct {p1, p0, p2}, Lw23;-><init>(Le33;B)V

    .line 60
    .line 61
    .line 62
    new-instance p2, Lxt2;

    .line 63
    .line 64
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 65
    .line 66
    .line 67
    iput-object p2, p0, Le33;->h:Lxt2;

    .line 68
    .line 69
    new-instance p1, Lw23;

    .line 70
    .line 71
    const/4 p2, 0x1

    .line 72
    invoke-direct {p1, p0, p2}, Lw23;-><init>(Le33;B)V

    .line 73
    .line 74
    .line 75
    new-instance p2, Lxt2;

    .line 76
    .line 77
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 78
    .line 79
    .line 80
    iput-object p2, p0, Le33;->i:Lxt2;

    .line 81
    .line 82
    new-instance p1, Lw23;

    .line 83
    .line 84
    const/4 p2, 0x2

    .line 85
    invoke-direct {p1, p0, p2}, Lw23;-><init>(Le33;B)V

    .line 86
    .line 87
    .line 88
    new-instance p2, Lxt2;

    .line 89
    .line 90
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 91
    .line 92
    .line 93
    iput-object p2, p0, Le33;->j:Lxt2;

    .line 94
    .line 95
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 96
    .line 97
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 98
    .line 99
    .line 100
    iput-object p1, p0, Le33;->k:Ljava/util/LinkedHashMap;

    .line 101
    .line 102
    return-void
.end method

.method public static m(IILjava/lang/String;)Ljava/util/ArrayList;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Ljava/util/ArrayList;-><init>(I)V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    :goto_0
    if-ge v1, p0, :cond_0

    .line 8
    .line 9
    new-instance v2, Lp30;

    .line 10
    .line 11
    invoke-direct {v2}, Lp30;-><init>()V

    .line 12
    .line 13
    .line 14
    new-instance v3, Lcc1;

    .line 15
    .line 16
    const/4 v4, 0x0

    .line 17
    invoke-direct {v3, p2, p1, v4}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2, v3}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    add-int/lit8 v1, v1, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    return-object v0
.end method

.method public static n(Ljava/util/LinkedHashMap;)Lx23;
    .locals 5

    .line 1
    new-instance v0, Lx23;

    .line 2
    .line 3
    new-instance v1, Lwd2;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, v2}, Lwd2;-><init>(I)V

    .line 7
    .line 8
    .line 9
    const/4 v2, 0x7

    .line 10
    invoke-direct {v0, v1, v2}, Lx23;-><init>(Lwd2;I)V

    .line 11
    .line 12
    .line 13
    sget-object v1, Lu23;->a0:Ljn0;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    new-instance v2, Lx;

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    invoke-direct {v2, v1, v3}, Lx;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    :cond_0
    :goto_0
    invoke-virtual {v2}, Lx;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-eqz v1, :cond_1

    .line 29
    .line 30
    invoke-virtual {v2}, Lx;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    check-cast v1, Lu23;

    .line 35
    .line 36
    invoke-virtual {p0, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    check-cast v1, Lx23;

    .line 41
    .line 42
    if-eqz v1, :cond_0

    .line 43
    .line 44
    iget-object v3, v1, Lx23;->a:Lxp;

    .line 45
    .line 46
    iget-object v3, v3, Lxp;->X:Lcu1;

    .line 47
    .line 48
    iget-object v4, v0, Lx23;->a:Lxp;

    .line 49
    .line 50
    invoke-virtual {v4, v3}, Lxp;->c(Lb50;)V

    .line 51
    .line 52
    .line 53
    iget-object v3, v0, Lx23;->b:Ljava/util/Map;

    .line 54
    .line 55
    iget-object v4, v1, Lx23;->b:Ljava/util/Map;

    .line 56
    .line 57
    invoke-interface {v3, v4}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 58
    .line 59
    .line 60
    iget-object v3, v0, Lx23;->c:Ljava/util/Set;

    .line 61
    .line 62
    iget-object v4, v1, Lx23;->c:Ljava/util/Set;

    .line 63
    .line 64
    invoke-interface {v3, v4}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 65
    .line 66
    .line 67
    iget-object v1, v1, Lx23;->d:Lwd2;

    .line 68
    .line 69
    if-eqz v1, :cond_0

    .line 70
    .line 71
    iput-object v1, v0, Lx23;->d:Lwd2;

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_1
    return-object v0
.end method


# virtual methods
.method public final a()Lad0;
    .locals 3

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Lpo;

    .line 7
    .line 8
    const/4 v2, 0x5

    .line 9
    invoke-direct {v0, p0, v1, v2}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    :cond_0
    if-nez v1, :cond_1

    .line 17
    .line 18
    sget-object p0, Le33;->l:Lp30;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    return-object v1
.end method

.method public final b(Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lad0;
    .locals 7

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v1, Lb33;

    .line 6
    .line 7
    const/4 v6, 0x0

    .line 8
    move-object v2, p0

    .line 9
    move-object v3, p1

    .line 10
    move-object v4, p2

    .line 11
    move-object v5, p3

    .line 12
    invoke-direct/range {v1 .. v6}, Lb33;-><init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lq60;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v2, v1}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    :goto_0
    if-nez p0, :cond_1

    .line 22
    .line 23
    sget-object p0, Le33;->l:Lp30;

    .line 24
    .line 25
    :cond_1
    return-object p0
.end method

.method public final c(Lht2;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Le33;->i:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lw33;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {p0, p1}, Lw33;->a(Lw33;Ls60;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final close()V
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Le33;->g:Z

    .line 3
    .line 4
    const-string v0, "CXCP"

    .line 5
    .line 6
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    const-string v0, "CXCP"

    .line 13
    .line 14
    const-string v1, "UseCaseCameraRequestControl: closed"

    .line 15
    .line 16
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 17
    .line 18
    .line 19
    :cond_0
    iget-object p0, p0, Le33;->j:Lxt2;

    .line 20
    .line 21
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lj33;

    .line 26
    .line 27
    iget-object v0, p0, Lj33;->c:Ljava/lang/Object;

    .line 28
    .line 29
    monitor-enter v0

    .line 30
    :try_start_0
    iget-boolean v1, p0, Lj33;->g:Z

    .line 31
    .line 32
    if-eqz v1, :cond_2

    .line 33
    .line 34
    const/4 v1, 0x0

    .line 35
    iput-boolean v1, p0, Lj33;->g:Z

    .line 36
    .line 37
    iget-object v1, p0, Lj33;->d:Lp30;

    .line 38
    .line 39
    if-eqz v1, :cond_1

    .line 40
    .line 41
    new-instance v2, Ljava/util/concurrent/CancellationException;

    .line 42
    .line 43
    const-string v3, "UseCaseCameraState closed"

    .line 44
    .line 45
    invoke-direct {v2, v3}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v1, v2}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 49
    .line 50
    .line 51
    :cond_1
    const/4 v1, 0x0

    .line 52
    iput-object v1, p0, Lj33;->d:Lp30;

    .line 53
    .line 54
    :cond_2
    :goto_0
    iget-object v1, p0, Lj33;->f:Lpa;

    .line 55
    .line 56
    invoke-virtual {v1}, Lpa;->isEmpty()Z

    .line 57
    .line 58
    .line 59
    move-result v1

    .line 60
    if-nez v1, :cond_3

    .line 61
    .line 62
    iget-object v1, p0, Lj33;->f:Lpa;

    .line 63
    .line 64
    invoke-virtual {v1}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    check-cast v1, Lg33;

    .line 69
    .line 70
    iget-object v1, v1, Lg33;->b:Lp30;

    .line 71
    .line 72
    new-instance v2, Ljava/util/concurrent/CancellationException;

    .line 73
    .line 74
    const-string v3, "UseCaseCameraState closed"

    .line 75
    .line 76
    invoke-direct {v2, v3}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v1, v2}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 80
    .line 81
    .line 82
    iget-object v1, p0, Lj33;->q:Lwb;

    .line 83
    .line 84
    invoke-virtual {v1}, Lwb;->a()I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_3
    monitor-exit v0

    .line 89
    return-void

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    monitor-exit v0

    .line 92
    throw p0
.end method

.method public final d(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;JLpj;)Lad0;
    .locals 13

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, La33;

    .line 6
    .line 7
    const/4 v12, 0x0

    .line 8
    move-object v1, p0

    .line 9
    move-object v2, p1

    .line 10
    move-object v3, p2

    .line 11
    move-object/from16 v4, p3

    .line 12
    .line 13
    move-object/from16 v5, p4

    .line 14
    .line 15
    move-object/from16 v6, p5

    .line 16
    .line 17
    move-object/from16 v7, p6

    .line 18
    .line 19
    move-object/from16 v8, p7

    .line 20
    .line 21
    move-wide/from16 v10, p8

    .line 22
    .line 23
    move-object/from16 v9, p10

    .line 24
    .line 25
    invoke-direct/range {v0 .. v12}, La33;-><init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lpj;JLq60;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    goto :goto_0

    .line 33
    :cond_0
    const/4 v0, 0x0

    .line 34
    :goto_0
    if-nez v0, :cond_1

    .line 35
    .line 36
    sget-object v0, Le33;->l:Lp30;

    .line 37
    .line 38
    :cond_1
    return-object v0
.end method

.method public final e(Ljava/util/ArrayList;III)Ljava/util/List;
    .locals 9

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_2

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    new-instance v2, Ly23;

    .line 11
    .line 12
    const/4 v8, 0x0

    .line 13
    move-object v3, p0

    .line 14
    move-object v4, p1

    .line 15
    move v5, p2

    .line 16
    move v6, p3

    .line 17
    move v7, p4

    .line 18
    invoke-direct/range {v2 .. v8}, Ly23;-><init>(Le33;Ljava/util/ArrayList;IIILq60;)V

    .line 19
    .line 20
    .line 21
    iget-object p0, v3, Le33;->e:Ly33;

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    iget-object p1, p0, Ly33;->c:Ljava/lang/ThreadLocal;

    .line 27
    .line 28
    invoke-virtual {p1}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    sget-object p2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 33
    .line 34
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    if-eqz p1, :cond_0

    .line 39
    .line 40
    sget-object p1, Ls70;->Z:Ls70;

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    sget-object p1, Ls70;->W:Ls70;

    .line 44
    .line 45
    :goto_0
    new-instance p2, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-direct {p2, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 48
    .line 49
    .line 50
    const/4 p3, 0x0

    .line 51
    :goto_1
    if-ge p3, v0, :cond_1

    .line 52
    .line 53
    new-instance p4, Lp30;

    .line 54
    .line 55
    invoke-direct {p4}, Lp30;-><init>()V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    add-int/lit8 p3, p3, 0x1

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_1
    iget-object p0, p0, Ly33;->e:Ln60;

    .line 65
    .line 66
    new-instance p3, Lmn;

    .line 67
    .line 68
    const/16 p4, 0x15

    .line 69
    .line 70
    invoke-direct {p3, v2, p2, v1, p4}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 71
    .line 72
    .line 73
    const/4 p4, 0x1

    .line 74
    invoke-static {p0, v1, p1, p3, p4}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 75
    .line 76
    .line 77
    move-object v1, p2

    .line 78
    goto :goto_2

    .line 79
    :cond_2
    move-object v4, p1

    .line 80
    :goto_2
    if-nez v1, :cond_3

    .line 81
    .line 82
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 83
    .line 84
    .line 85
    move-result p0

    .line 86
    const-string p1, "Capture request is cancelled on closed CameraGraph"

    .line 87
    .line 88
    const/4 p2, 0x3

    .line 89
    invoke-static {p0, p2, p1}, Le33;->m(IILjava/lang/String;)Ljava/util/ArrayList;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    return-object p0

    .line 94
    :cond_3
    return-object v1
.end method

.method public final f(Lyp;Ljava/util/Map;)Lad0;
    .locals 7

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v5, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v1, Lm51;

    .line 7
    .line 8
    const/4 v6, 0x5

    .line 9
    move-object v3, p0

    .line 10
    move-object v2, p1

    .line 11
    move-object v4, p2

    .line 12
    invoke-direct/range {v1 .. v6}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v3, v1}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 16
    .line 17
    .line 18
    move-result-object v5

    .line 19
    :cond_0
    if-nez v5, :cond_1

    .line 20
    .line 21
    sget-object p0, Le33;->m:Lp30;

    .line 22
    .line 23
    return-object p0

    .line 24
    :cond_1
    return-object v5
.end method

.method public final g(I)Lad0;
    .locals 2

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Lz23;

    .line 7
    .line 8
    invoke-direct {v0, p0, p1, v1}, Lz23;-><init>(Le33;ILq60;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    :cond_0
    if-nez v1, :cond_1

    .line 16
    .line 17
    sget-object p0, Le33;->l:Lp30;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_1
    return-object v1
.end method

.method public final h(Ljava/util/List;)Lad0;
    .locals 3

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Lq80;

    .line 7
    .line 8
    const/4 v2, 0x6

    .line 9
    invoke-direct {v0, p0, p1, v1, v2}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    :cond_0
    if-nez v1, :cond_1

    .line 17
    .line 18
    sget-object p0, Le33;->m:Lp30;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    return-object v1
.end method

.method public final i(Ljava/util/LinkedHashSet;Z)Lad0;
    .locals 2

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Ld33;

    .line 7
    .line 8
    invoke-direct {v0, p1, p2, p0, v1}, Ld33;-><init>(Ljava/util/LinkedHashSet;ZLe33;Lq60;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    :cond_0
    if-nez v1, :cond_1

    .line 16
    .line 17
    sget-object p0, Le33;->m:Lp30;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_1
    return-object v1
.end method

.method public final j(Ljava/util/Map;La50;)Lad0;
    .locals 7

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Le33;->g:Z

    .line 5
    .line 6
    const/4 v5, 0x0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    new-instance v1, Lm51;

    .line 10
    .line 11
    const/4 v6, 0x4

    .line 12
    move-object v2, p0

    .line 13
    move-object v3, p1

    .line 14
    move-object v4, p2

    .line 15
    invoke-direct/range {v1 .. v6}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v2, v1}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    :cond_0
    if-nez v5, :cond_1

    .line 23
    .line 24
    sget-object p0, Le33;->m:Lp30;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_1
    return-object v5
.end method

.method public final k(Ljava/util/Map;La50;)Lad0;
    .locals 7

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Le33;->g:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    sget-object p0, Le33;->m:Lp30;

    .line 9
    .line 10
    return-object p0

    .line 11
    :cond_0
    iget-object v0, p0, Le33;->e:Ly33;

    .line 12
    .line 13
    iget-object v0, v0, Ly33;->c:Ljava/lang/ThreadLocal;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 20
    .line 21
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    iget-object v0, p0, Le33;->e:Ly33;

    .line 28
    .line 29
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 30
    .line 31
    new-instance v1, Ljn;

    .line 32
    .line 33
    const/4 v6, 0x4

    .line 34
    const/4 v5, 0x0

    .line 35
    move-object v2, p0

    .line 36
    move-object v3, p1

    .line 37
    move-object v4, p2

    .line 38
    invoke-direct/range {v1 .. v6}, Ljn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 39
    .line 40
    .line 41
    const/4 p0, 0x1

    .line 42
    invoke-static {v0, v5, v1, p0}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0

    .line 47
    :cond_1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Ljava/lang/Thread;->getName()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    const-string p1, "Thread check failed: This method must be called from the UseCaseThreads sequential scope. Current thread: "

    .line 56
    .line 57
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    const/4 p0, 0x0

    .line 65
    return-object p0
.end method

.method public final l()Lad0;
    .locals 3

    .line 1
    iget-boolean v0, p0, Le33;->g:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    new-instance v0, Lga0;

    .line 7
    .line 8
    const/4 v2, 0x3

    .line 9
    invoke-direct {v0, p0, v1, v2}, Lga0;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, v0}, Le33;->o(Lkotlin/jvm/functions/Function1;)Lp30;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    :cond_0
    if-nez v1, :cond_1

    .line 17
    .line 18
    sget-object p0, Le33;->l:Lp30;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    return-object v1
.end method

.method public final o(Lkotlin/jvm/functions/Function1;)Lp30;
    .locals 5

    .line 1
    iget-object p0, p0, Le33;->e:Ly33;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Ly33;->c:Ljava/lang/ThreadLocal;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 13
    .line 14
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    sget-object v0, Ls70;->Z:Ls70;

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    sget-object v0, Ls70;->W:Ls70;

    .line 24
    .line 25
    :goto_0
    new-instance v1, Lp30;

    .line 26
    .line 27
    invoke-direct {v1}, Lp30;-><init>()V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Ly33;->e:Ln60;

    .line 31
    .line 32
    new-instance v2, Lmn;

    .line 33
    .line 34
    const/16 v3, 0x14

    .line 35
    .line 36
    const/4 v4, 0x0

    .line 37
    invoke-direct {v2, p1, v1, v4, v3}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 38
    .line 39
    .line 40
    const/4 p1, 0x1

    .line 41
    invoke-static {p0, v4, v0, v2, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 42
    .line 43
    .line 44
    return-object v1
.end method

.method public final p(Ljava/util/Map;La50;Lht2;)Ljava/lang/Object;
    .locals 8

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    sget-object v2, Lu23;->X:Lu23;

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    new-instance v1, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v3, "UseCaseCameraRequestControlImpl#setParametersAsync: ["

    .line 14
    .line 15
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v3, "] values = "

    .line 22
    .line 23
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v3, ", optionPriority = "

    .line 30
    .line 31
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    :cond_0
    iget-object v0, p0, Le33;->k:Ljava/util/LinkedHashMap;

    .line 45
    .line 46
    invoke-virtual {v0, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    const/4 v3, 0x0

    .line 51
    if-nez v1, :cond_1

    .line 52
    .line 53
    new-instance v1, Lx23;

    .line 54
    .line 55
    const/16 v4, 0xf

    .line 56
    .line 57
    invoke-direct {v1, v3, v4}, Lx23;-><init>(Lwd2;I)V

    .line 58
    .line 59
    .line 60
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    :cond_1
    check-cast v1, Lx23;

    .line 64
    .line 65
    new-instance v4, Lxp;

    .line 66
    .line 67
    const/4 v5, 0x0

    .line 68
    invoke-direct {v4, v5}, Lxp;-><init>(B)V

    .line 69
    .line 70
    .line 71
    iget-object v5, v1, Lx23;->a:Lxp;

    .line 72
    .line 73
    iget-object v5, v5, Lxp;->X:Lcu1;

    .line 74
    .line 75
    invoke-virtual {v4, v5}, Lxp;->c(Lb50;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    if-eqz v5, :cond_2

    .line 94
    .line 95
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v5

    .line 99
    check-cast v5, Ljava/util/Map$Entry;

    .line 100
    .line 101
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v6

    .line 105
    check-cast v6, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 106
    .line 107
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    invoke-static {v6}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 112
    .line 113
    .line 114
    move-result-object v6

    .line 115
    iget-object v7, v4, Lxp;->X:Lcu1;

    .line 116
    .line 117
    invoke-virtual {v7, v6, p2, v5}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_2
    iget-object p1, v1, Lx23;->b:Ljava/util/Map;

    .line 122
    .line 123
    invoke-static {p1}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 124
    .line 125
    .line 126
    move-result-object p1

    .line 127
    iget-object p2, v1, Lx23;->c:Ljava/util/Set;

    .line 128
    .line 129
    invoke-static {p2}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 130
    .line 131
    .line 132
    move-result-object p2

    .line 133
    iget-object v1, v1, Lx23;->d:Lwd2;

    .line 134
    .line 135
    new-instance v5, Lx23;

    .line 136
    .line 137
    invoke-direct {v5, v4, p1, p2, v1}, Lx23;-><init>(Lxp;Ljava/util/Map;Ljava/util/Set;Lwd2;)V

    .line 138
    .line 139
    .line 140
    invoke-interface {v0, v2, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    invoke-static {v0}, Le33;->n(Ljava/util/LinkedHashMap;)Lx23;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    invoke-virtual {p0, p1, v3, p3}, Le33;->q(Lx23;Ljava/util/LinkedHashSet;Ls60;)Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    return-object p0
.end method

.method public final q(Lx23;Ljava/util/LinkedHashSet;Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p3, Lc33;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lc33;

    .line 7
    .line 8
    iget v1, v0, Lc33;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lc33;->Y:I

    .line 18
    .line 19
    :goto_0
    move-object v7, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lc33;

    .line 22
    .line 23
    invoke-direct {v0, p0, p3}, Lc33;-><init>(Le33;Ls60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object p3, v7, Lc33;->W:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v0, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v1, v7, Lc33;->Y:I

    .line 32
    .line 33
    const/4 v2, 0x1

    .line 34
    const/4 v3, 0x0

    .line 35
    if-eqz v1, :cond_2

    .line 36
    .line 37
    if-ne v1, v2, :cond_1

    .line 38
    .line 39
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto/16 :goto_4

    .line 43
    .line 44
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 45
    .line 46
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    return-object v3

    .line 50
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    iget-boolean p3, p0, Le33;->g:Z

    .line 54
    .line 55
    if-nez p3, :cond_7

    .line 56
    .line 57
    iget-object p3, p0, Le33;->f:Luw;

    .line 58
    .line 59
    if-eqz p3, :cond_3

    .line 60
    .line 61
    sget-object v1, Lno;->a:Lce;

    .line 62
    .line 63
    iget-object p3, p3, Luw;->W:Li02;

    .line 64
    .line 65
    sget-object v1, Lno;->a:Lce;

    .line 66
    .line 67
    invoke-virtual {p3, v1, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p3

    .line 71
    if-eqz p3, :cond_3

    .line 72
    .line 73
    invoke-static {}, Lkk;->a()V

    .line 74
    .line 75
    .line 76
    return-object v3

    .line 77
    :cond_3
    iget-object p3, p0, Le33;->h:Lxt2;

    .line 78
    .line 79
    invoke-virtual {p3}, Lxt2;->getValue()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object p3

    .line 83
    check-cast p3, Lqx;

    .line 84
    .line 85
    iget-object v1, p1, Lx23;->d:Lwd2;

    .line 86
    .line 87
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    iget v1, v1, Lwd2;->a:I

    .line 91
    .line 92
    const/4 v3, -0x1

    .line 93
    if-eq v1, v3, :cond_4

    .line 94
    .line 95
    iget-object v1, p1, Lx23;->d:Lwd2;

    .line 96
    .line 97
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    iget v1, v1, Lwd2;->a:I

    .line 101
    .line 102
    goto :goto_2

    .line 103
    :cond_4
    move v1, v2

    .line 104
    :goto_2
    invoke-interface {p3, v1}, Lqx;->b(I)V

    .line 105
    .line 106
    .line 107
    iget-object p0, p0, Le33;->j:Lxt2;

    .line 108
    .line 109
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    move-object v1, p0

    .line 114
    check-cast v1, Lj33;

    .line 115
    .line 116
    iget-object p0, p1, Lx23;->a:Lxp;

    .line 117
    .line 118
    invoke-virtual {p0}, Lxp;->a()Lyp;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-static {p0}, Llw3;->b(Lb50;)Ljava/util/LinkedHashMap;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    sget-object p3, Lnu2;->a:Lds1;

    .line 127
    .line 128
    invoke-static {}, Lgu1;->a()Lgu1;

    .line 129
    .line 130
    .line 131
    move-result-object v3

    .line 132
    iget-object v4, p1, Lx23;->b:Ljava/util/Map;

    .line 133
    .line 134
    invoke-interface {v4}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 135
    .line 136
    .line 137
    move-result-object v4

    .line 138
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 139
    .line 140
    .line 141
    move-result-object v4

    .line 142
    :goto_3
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 143
    .line 144
    .line 145
    move-result v5

    .line 146
    if-eqz v5, :cond_5

    .line 147
    .line 148
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v5

    .line 152
    check-cast v5, Ljava/util/Map$Entry;

    .line 153
    .line 154
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v6

    .line 158
    check-cast v6, Ljava/lang/String;

    .line 159
    .line 160
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v5

    .line 164
    iget-object v8, v3, Lmu2;->a:Landroid/util/ArrayMap;

    .line 165
    .line 166
    invoke-virtual {v8, v6, v5}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    goto :goto_3

    .line 170
    :cond_5
    invoke-static {p3, v3}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 171
    .line 172
    .line 173
    move-result-object v3

    .line 174
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 175
    .line 176
    .line 177
    iget-object v5, p1, Lx23;->d:Lwd2;

    .line 178
    .line 179
    iget-object v6, p1, Lx23;->c:Ljava/util/Set;

    .line 180
    .line 181
    iput v2, v7, Lc33;->Y:I

    .line 182
    .line 183
    move-object v2, p0

    .line 184
    move-object v4, p2

    .line 185
    invoke-virtual/range {v1 .. v7}, Lj33;->c(Ljava/util/LinkedHashMap;Ljava/util/Map;Ljava/util/LinkedHashSet;Lwd2;Ljava/util/Set;Ls60;)Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object p3

    .line 189
    if-ne p3, v0, :cond_6

    .line 190
    .line 191
    return-object v0

    .line 192
    :cond_6
    :goto_4
    move-object v3, p3

    .line 193
    check-cast v3, Lad0;

    .line 194
    .line 195
    :cond_7
    if-nez v3, :cond_8

    .line 196
    .line 197
    sget-object p0, Le33;->m:Lp30;

    .line 198
    .line 199
    return-object p0

    .line 200
    :cond_8
    return-object v3
.end method
