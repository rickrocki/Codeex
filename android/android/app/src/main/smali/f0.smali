.class public final Lf0;
.super Ldh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic b:B

.field public final synthetic c:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lf0;->b:B

    .line 2
    .line 3
    iput-object p1, p0, Lf0;->c:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lf0;->b:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lf0;->c:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v0, Lyt1;

    .line 12
    .line 13
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 14
    :try_start_1
    iget-object v1, v0, Lyt1;->g:Lf0;

    .line 15
    .line 16
    if-eq v1, p0, :cond_0

    .line 17
    .line 18
    monitor-exit v0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    iput-object p0, v0, Lyt1;->g:Lf0;

    .line 22
    .line 23
    iput-object p0, v0, Lyt1;->f:Lth;

    .line 24
    .line 25
    iget-object v1, v0, Lyt1;->c:Ljava/io/Closeable;

    .line 26
    .line 27
    invoke-static {v1}, Lyt1;->b(Ljava/io/Closeable;)V

    .line 28
    .line 29
    .line 30
    iput-object p0, v0, Lyt1;->c:Ljava/io/Closeable;

    .line 31
    .line 32
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 33
    const/4 p0, 0x3

    .line 34
    :try_start_2
    invoke-virtual {v0, p0}, Lyt1;->i(I)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 35
    .line 36
    .line 37
    :goto_0
    invoke-static {}, Lqy0;->c()V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :goto_1
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 42
    :try_start_4
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 43
    :catchall_0
    move-exception p0

    .line 44
    goto :goto_1

    .line 45
    :catchall_1
    move-exception p0

    .line 46
    invoke-static {}, Lqy0;->c()V

    .line 47
    .line 48
    .line 49
    throw p0

    .line 50
    :pswitch_0
    iget-object p0, p0, Lf0;->c:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Lv10;

    .line 53
    .line 54
    monitor-enter p0

    .line 55
    :try_start_5
    invoke-virtual {p0}, Lo;->e()Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-static {v0}, Llv3;->f(Z)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 60
    .line 61
    .line 62
    monitor-exit p0

    .line 63
    return-void

    .line 64
    :goto_2
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 65
    throw v0

    .line 66
    :catchall_2
    move-exception v0

    .line 67
    goto :goto_2

    .line 68
    nop

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final d(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lf0;->b:B

    .line 2
    .line 3
    iget-object v1, p0, Lf0;->c:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 9
    .line 10
    .line 11
    check-cast v1, Lyt1;

    .line 12
    .line 13
    invoke-virtual {v1, p0, p1}, Lyt1;->f(Lf0;Ljava/lang/Throwable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    .line 16
    invoke-static {}, Lqy0;->c()V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :catchall_0
    move-exception p0

    .line 21
    invoke-static {}, Lqy0;->c()V

    .line 22
    .line 23
    .line 24
    throw p0

    .line 25
    :pswitch_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    check-cast v1, Lv10;

    .line 29
    .line 30
    iget-object p0, v1, Lv10;->h:Lxk2;

    .line 31
    .line 32
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Lth;->f:Ljava/util/HashMap;

    .line 36
    .line 37
    invoke-virtual {v1, p1, v0}, Lo;->h(Ljava/lang/Throwable;Ljava/util/HashMap;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_0

    .line 42
    .line 43
    iget-object v0, v1, Lv10;->i:Lxf1;

    .line 44
    .line 45
    invoke-virtual {v0, p0, p1}, Lxf1;->f(Li62;Ljava/lang/Throwable;)V

    .line 46
    .line 47
    .line 48
    :cond_0
    return-void

    .line 49
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lf0;->b:B

    .line 2
    .line 3
    iget-object v1, p0, Lf0;->c:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p2, Ljava/io/Closeable;

    .line 9
    .line 10
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 11
    .line 12
    .line 13
    check-cast v1, Lyt1;

    .line 14
    .line 15
    invoke-virtual {v1, p0, p2, p1}, Lyt1;->g(Lf0;Ljava/io/Closeable;I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    .line 17
    .line 18
    invoke-static {}, Lqy0;->c()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    invoke-static {}, Lqy0;->c()V

    .line 24
    .line 25
    .line 26
    throw p0

    .line 27
    :pswitch_0
    check-cast v1, Lv10;

    .line 28
    .line 29
    iget-object p0, v1, Lv10;->h:Lxk2;

    .line 30
    .line 31
    iget-byte v0, v1, Lv10;->j:B

    .line 32
    .line 33
    packed-switch v0, :pswitch_data_1

    .line 34
    .line 35
    .line 36
    invoke-virtual {v1, p2, p1, p0}, Lv10;->m(Ljava/lang/Object;ILi62;)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :pswitch_1
    check-cast p2, Lx10;

    .line 41
    .line 42
    invoke-static {p2}, Lx10;->h(Lx10;)Lx10;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    invoke-virtual {v1, p2, p1, p0}, Lv10;->m(Ljava/lang/Object;ILi62;)V

    .line 47
    .line 48
    .line 49
    :goto_0
    return-void

    .line 50
    nop

    .line 51
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch

    .line 52
    .line 53
    .line 54
    .line 55
    .line 56
    .line 57
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_1
    .end packed-switch
.end method

.method public final h(F)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lf0;->b:B

    .line 2
    .line 3
    iget-object v1, p0, Lf0;->c:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 9
    .line 10
    .line 11
    check-cast v1, Lyt1;

    .line 12
    .line 13
    invoke-virtual {v1, p0, p1}, Lyt1;->h(Lf0;F)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    .line 16
    invoke-static {}, Lqy0;->c()V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :catchall_0
    move-exception p0

    .line 21
    invoke-static {}, Lqy0;->c()V

    .line 22
    .line 23
    .line 24
    throw p0

    .line 25
    :pswitch_0
    check-cast v1, Lv10;

    .line 26
    .line 27
    invoke-virtual {v1, p1}, Lo;->i(F)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
