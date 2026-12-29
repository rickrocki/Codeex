.class public abstract Lov0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcd1;


# instance fields
.field public final W:Ljava/lang/Object;

.field public final X:Lcd1;

.field public final Y:Ljava/util/HashSet;


# direct methods
.method public constructor <init>(Lcd1;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lov0;->W:Ljava/lang/Object;

    .line 10
    .line 11
    new-instance v0, Ljava/util/HashSet;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lov0;->Y:Ljava/util/HashSet;

    .line 17
    .line 18
    iput-object p1, p0, Lov0;->X:Lcd1;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public H0()Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->H0()Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final J0()Landroid/hardware/HardwareBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->J0()Landroid/hardware/HardwareBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public a()I
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->a()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public a0()Lnc1;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public b()I
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->b()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lcd1;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public close()V
    .locals 3

    .line 1
    iget-object v0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {v0}, Lqd1;->close()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lov0;->W:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v0

    .line 9
    :try_start_0
    new-instance v1, Ljava/util/HashSet;

    .line 10
    .line 11
    iget-object v2, p0, Lov0;->Y:Ljava/util/HashSet;

    .line 12
    .line 13
    invoke-direct {v1, v2}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 14
    .line 15
    .line 16
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    invoke-virtual {v1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    check-cast v1, Lnv0;

    .line 32
    .line 33
    invoke-interface {v1, p0}, Lnv0;->c(Lov0;)V

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    return-void

    .line 38
    :goto_1
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    throw p0

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    goto :goto_1
.end method

.method public final d(Lnv0;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lov0;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lov0;->Y:Ljava/util/HashSet;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    monitor-exit v0

    .line 10
    return-void

    .line 11
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    throw p0

    .line 13
    :catchall_0
    move-exception p0

    .line 14
    goto :goto_0
.end method

.method public final getFormat()I
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->getFormat()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final k()Landroid/media/Image;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->k()Landroid/media/Image;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public m()[Lbd1;
    .locals 0

    .line 1
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 2
    .line 3
    invoke-interface {p0}, Lcd1;->m()[Lbd1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
