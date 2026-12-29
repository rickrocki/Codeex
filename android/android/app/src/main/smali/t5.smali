.class public final Lt5;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcd1;


# instance fields
.field public final W:Lq5;

.field public final X:[Ls5;

.field public final Y:Lte;


# direct methods
.method public constructor <init>(Landroid/media/Image;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lq5;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lq5;-><init>(Landroid/media/Image;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lt5;->W:Lq5;

    .line 10
    .line 11
    invoke-virtual {v0}, Lq5;->H0()Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    new-array v0, v0, [Ls5;

    .line 20
    .line 21
    iput-object v0, p0, Lt5;->X:[Ls5;

    .line 22
    .line 23
    const/4 v0, 0x0

    .line 24
    :goto_0
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-ge v0, v1, :cond_0

    .line 29
    .line 30
    iget-object v1, p0, Lt5;->X:[Ls5;

    .line 31
    .line 32
    new-instance v2, Ls5;

    .line 33
    .line 34
    invoke-interface {p1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Lxc1;

    .line 39
    .line 40
    invoke-direct {v2, v3}, Ls5;-><init>(Lxc1;)V

    .line 41
    .line 42
    .line 43
    aput-object v2, v1, v0

    .line 44
    .line 45
    add-int/lit8 v0, v0, 0x1

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    sget-object v2, Lmu2;->b:Lmu2;

    .line 49
    .line 50
    iget-object p1, p0, Lt5;->W:Lq5;

    .line 51
    .line 52
    invoke-virtual {p1}, Lq5;->d()J

    .line 53
    .line 54
    .line 55
    move-result-wide v3

    .line 56
    new-instance v6, Landroid/graphics/Matrix;

    .line 57
    .line 58
    invoke-direct {v6}, Landroid/graphics/Matrix;-><init>()V

    .line 59
    .line 60
    .line 61
    new-instance v1, Lte;

    .line 62
    .line 63
    const/4 v5, 0x0

    .line 64
    const/4 v7, 0x0

    .line 65
    invoke-direct/range {v1 .. v7}, Lte;-><init>(Lmu2;JILandroid/graphics/Matrix;I)V

    .line 66
    .line 67
    .line 68
    iput-object v1, p0, Lt5;->Y:Lte;

    .line 69
    .line 70
    return-void
.end method


# virtual methods
.method public final H0()Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    invoke-virtual {p0}, Lq5;->H0()Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final J0()Landroid/hardware/HardwareBuffer;
    .locals 2

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 4
    .line 5
    const/16 v1, 0x1c

    .line 6
    .line 7
    if-lt v0, v1, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lq5;->X:Ljava/lang/Object;

    .line 10
    .line 11
    monitor-enter v0

    .line 12
    :try_start_0
    iget-object p0, p0, Lq5;->W:Landroid/media/Image;

    .line 13
    .line 14
    invoke-static {p0}, Lv0;->b(Landroid/media/Image;)Landroid/hardware/HardwareBuffer;

    .line 15
    .line 16
    .line 17
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    monitor-exit v0

    .line 19
    return-object p0

    .line 20
    :catchall_0
    move-exception p0

    .line 21
    monitor-exit v0

    .line 22
    throw p0

    .line 23
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method

.method public final a()I
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    iget p0, p0, Lq5;->c0:I

    .line 4
    .line 5
    return p0
.end method

.method public final a0()Lnc1;
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->Y:Lte;

    .line 2
    .line 3
    return-object p0
.end method

.method public final b()I
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    iget p0, p0, Lq5;->b0:I

    .line 4
    .line 5
    return p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lq5;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    invoke-virtual {p0}, Lq5;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final getFormat()I
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    iget p0, p0, Lq5;->a0:I

    .line 4
    .line 5
    return p0
.end method

.method public final k()Landroid/media/Image;
    .locals 1

    .line 1
    iget-object p0, p0, Lt5;->W:Lq5;

    .line 2
    .line 3
    const-class v0, Landroid/media/Image;

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Lq5;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Landroid/media/Image;

    .line 10
    .line 11
    return-object p0
.end method

.method public final m()[Lbd1;
    .locals 0

    .line 1
    iget-object p0, p0, Lt5;->X:[Ls5;

    .line 2
    .line 3
    return-object p0
.end method
