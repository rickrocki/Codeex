.class public final Lv31;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcn2;


# instance fields
.field public final W:Lvv0;

.field public X:Z

.field public final synthetic Y:Lz31;


# direct methods
.method public constructor <init>(Lz31;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv31;->Y:Lz31;

    .line 5
    .line 6
    new-instance v0, Lvv0;

    .line 7
    .line 8
    iget-object p1, p1, Lz31;->g:Leb2;

    .line 9
    .line 10
    iget-object p1, p1, Leb2;->W:Lcn2;

    .line 11
    .line 12
    invoke-interface {p1}, Lcn2;->timeout()Llx2;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-direct {v0, p1}, Lvv0;-><init>(Llx2;)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lv31;->W:Lvv0;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final declared-synchronized close()V
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lv31;->X:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v0, 0x1

    .line 9
    :try_start_1
    iput-boolean v0, p0, Lv31;->X:Z

    .line 10
    .line 11
    iget-object v0, p0, Lv31;->Y:Lz31;

    .line 12
    .line 13
    iget-object v0, v0, Lz31;->g:Leb2;

    .line 14
    .line 15
    const-string v1, "0\r\n\r\n"

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Lv31;->W:Lvv0;

    .line 21
    .line 22
    iget-object v1, v0, Lvv0;->e:Llx2;

    .line 23
    .line 24
    sget-object v2, Llx2;->d:Lkx2;

    .line 25
    .line 26
    iput-object v2, v0, Lvv0;->e:Llx2;

    .line 27
    .line 28
    invoke-virtual {v1}, Llx2;->a()Llx2;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1}, Llx2;->b()Llx2;

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lv31;->Y:Lz31;

    .line 35
    .line 36
    const/4 v1, 0x3

    .line 37
    iput-byte v1, v0, Lz31;->a:B
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    .line 39
    monitor-exit p0

    .line 40
    return-void

    .line 41
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 42
    throw v0

    .line 43
    :catchall_0
    move-exception v0

    .line 44
    goto :goto_0
.end method

.method public final declared-synchronized flush()V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lv31;->X:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    :try_start_1
    iget-object v0, p0, Lv31;->Y:Lz31;

    .line 9
    .line 10
    iget-object v0, v0, Lz31;->g:Leb2;

    .line 11
    .line 12
    invoke-virtual {v0}, Leb2;->flush()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 13
    .line 14
    .line 15
    monitor-exit p0

    .line 16
    return-void

    .line 17
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 18
    throw v0

    .line 19
    :catchall_0
    move-exception v0

    .line 20
    goto :goto_0
.end method

.method public final timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Lv31;->W:Lvv0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final write(Luk;J)V
    .locals 4

    .line 1
    iget-object v0, p0, Lv31;->Y:Lz31;

    .line 2
    .line 3
    iget-object v0, v0, Lz31;->g:Leb2;

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-boolean p0, p0, Lv31;->X:Z

    .line 9
    .line 10
    const-string v1, "closed"

    .line 11
    .line 12
    if-nez p0, :cond_2

    .line 13
    .line 14
    const-wide/16 v2, 0x0

    .line 15
    .line 16
    cmp-long p0, p2, v2

    .line 17
    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-boolean p0, v0, Leb2;->Y:Z

    .line 22
    .line 23
    if-nez p0, :cond_1

    .line 24
    .line 25
    iget-object p0, v0, Leb2;->X:Luk;

    .line 26
    .line 27
    invoke-virtual {p0, p2, p3}, Luk;->j0(J)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Leb2;->d()Lsl;

    .line 31
    .line 32
    .line 33
    const-string p0, "\r\n"

    .line 34
    .line 35
    invoke-virtual {v0, p0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p1, p2, p3}, Leb2;->write(Luk;J)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0, p0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_1
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :cond_2
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method
