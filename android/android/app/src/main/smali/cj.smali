.class public final Lcj;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Ljava/util/HashMap;

.field public final b:Lh62;

.field public final c:Ljava/lang/String;

.field public final d:Ljava/lang/String;

.field public final e:Lvc1;

.field public final synthetic f:B

.field public final g:Ljb0;


# direct methods
.method public constructor <init>(Lh62;Ljava/lang/String;Ljava/lang/String;Lvc1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcj;->b:Lh62;

    .line 5
    .line 6
    new-instance p1, Ljava/util/HashMap;

    .line 7
    .line 8
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lcj;->a:Ljava/util/HashMap;

    .line 12
    .line 13
    iput-object p2, p0, Lcj;->c:Ljava/lang/String;

    .line 14
    .line 15
    iput-object p3, p0, Lcj;->d:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p4, p0, Lcj;->e:Lvc1;

    .line 18
    .line 19
    return-void
.end method

.method public constructor <init>(Ljb0;Lej;Lvc1;)V
    .locals 2

    const/4 v0, 0x0

    iput-byte v0, p0, Lcj;->f:B

    .line 20
    const-string v0, "BitmapMemoryCacheKeyMultiplexProducer"

    const-string v1, "multiplex_bmp_cnt"

    .line 21
    invoke-direct {p0, p2, v0, v1, p3}, Lcj;-><init>(Lh62;Ljava/lang/String;Ljava/lang/String;Lvc1;)V

    .line 22
    iput-object p1, p0, Lcj;->g:Ljb0;

    return-void
.end method

.method public constructor <init>(Ljb0;Lh62;Lvc1;)V
    .locals 2

    const/4 v0, 0x1

    iput-byte v0, p0, Lcj;->f:B

    .line 23
    const-string v0, "EncodedCacheKeyMultiplexProducer"

    const-string v1, "multiplex_enc_cnt"

    invoke-direct {p0, p2, v0, v1, p3}, Lcj;-><init>(Lh62;Ljava/lang/String;Ljava/lang/String;Lvc1;)V

    .line 24
    iput-object p1, p0, Lcj;->g:Ljb0;

    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 5

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    move-object v0, p2

    .line 5
    check-cast v0, Lth;

    .line 6
    .line 7
    iget-object v0, v0, Lth;->c:Lxf1;

    .line 8
    .line 9
    iget-object v1, p0, Lcj;->c:Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {v0, p2, v1}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, p2}, Lcj;->d(Li62;)Landroid/util/Pair;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :cond_0
    monitor-enter p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 19
    :try_start_1
    monitor-enter p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 20
    :try_start_2
    iget-object v1, p0, Lcj;->a:Ljava/util/HashMap;

    .line 21
    .line 22
    invoke-virtual {v1, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Lyt1;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 27
    .line 28
    :try_start_3
    monitor-exit p0

    .line 29
    const/4 v2, 0x1

    .line 30
    if-nez v1, :cond_1

    .line 31
    .line 32
    monitor-enter p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 33
    :try_start_4
    new-instance v1, Lyt1;

    .line 34
    .line 35
    invoke-direct {v1, p0, v0}, Lyt1;-><init>(Lcj;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    iget-object v3, p0, Lcj;->a:Ljava/util/HashMap;

    .line 39
    .line 40
    invoke-virtual {v3, v0, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 41
    .line 42
    .line 43
    :try_start_5
    monitor-exit p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 44
    move v3, v2

    .line 45
    goto :goto_1

    .line 46
    :goto_0
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 47
    :try_start_7
    throw p1

    .line 48
    :catchall_0
    move-exception p1

    .line 49
    goto :goto_0

    .line 50
    :cond_1
    const/4 v3, 0x0

    .line 51
    :goto_1
    monitor-exit p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 52
    :try_start_8
    invoke-virtual {v1, p1, p2}, Lyt1;->a(Ly50;Li62;)Z

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    if-eqz v4, :cond_0

    .line 57
    .line 58
    if-eqz v3, :cond_3

    .line 59
    .line 60
    check-cast p2, Lth;

    .line 61
    .line 62
    invoke-virtual {p2}, Lth;->g()Z

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    if-nez p0, :cond_2

    .line 67
    .line 68
    const/4 v2, 0x2

    .line 69
    :cond_2
    invoke-virtual {v1, v2}, Lyt1;->i(I)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 70
    .line 71
    .line 72
    :cond_3
    invoke-static {}, Lqy0;->c()V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :goto_2
    :try_start_9
    monitor-exit p0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 77
    :try_start_a
    throw p1

    .line 78
    :catchall_1
    move-exception p1

    .line 79
    goto :goto_2

    .line 80
    :goto_3
    monitor-exit p0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 81
    :try_start_b
    throw p1
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 82
    :catchall_2
    move-exception p1

    .line 83
    goto :goto_3

    .line 84
    :catchall_3
    move-exception p0

    .line 85
    invoke-static {}, Lqy0;->c()V

    .line 86
    .line 87
    .line 88
    throw p0
.end method

.method public final c(Ljava/io/Closeable;)Ljava/io/Closeable;
    .locals 0

    .line 1
    iget-byte p0, p0, Lcj;->f:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Ldl0;

    .line 7
    .line 8
    invoke-static {p1}, Ldl0;->d(Ldl0;)Ldl0;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    check-cast p1, Lx10;

    .line 14
    .line 15
    invoke-static {p1}, Lx10;->h(Lx10;)Lx10;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final d(Li62;)Landroid/util/Pair;
    .locals 1

    .line 1
    iget-byte v0, p0, Lcj;->f:B

    .line 2
    .line 3
    iget-object p0, p0, Lcj;->g:Ljb0;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    move-object v0, p1

    .line 9
    check-cast v0, Lth;

    .line 10
    .line 11
    iget-object v0, v0, Lth;->a:Lld1;

    .line 12
    .line 13
    check-cast p1, Lth;

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {v0}, Ljb0;->i(Lld1;)Ltm2;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    iget-object p1, p1, Lth;->e:Lkd1;

    .line 23
    .line 24
    invoke-static {p0, p1}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_0
    move-object v0, p1

    .line 30
    check-cast v0, Lth;

    .line 31
    .line 32
    iget-object v0, v0, Lth;->l:Lvc1;

    .line 33
    .line 34
    iget-object v0, v0, Lvc1;->t:Lmm;

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    check-cast p1, Lth;

    .line 40
    .line 41
    iget-object v0, p1, Lth;->a:Lld1;

    .line 42
    .line 43
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-static {v0}, Ljb0;->h(Lld1;)Lbj;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    iget-object p1, p1, Lth;->e:Lkd1;

    .line 51
    .line 52
    invoke-static {p0, p1}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0

    .line 57
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final declared-synchronized e(Ljava/lang/Object;Lyt1;)V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lcj;->a:Ljava/util/HashMap;

    .line 3
    .line 4
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-ne v0, p2, :cond_0

    .line 9
    .line 10
    iget-object p2, p0, Lcj;->a:Ljava/util/HashMap;

    .line 11
    .line 12
    invoke-virtual {p2, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    .line 15
    :cond_0
    monitor-exit p0

    .line 16
    return-void

    .line 17
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 18
    throw p1

    .line 19
    :catchall_0
    move-exception p1

    .line 20
    goto :goto_0
.end method
