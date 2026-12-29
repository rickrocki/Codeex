.class public final Lun;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final W:Ljava/lang/Object;

.field public final X:Ljava/lang/Object;

.field public Y:Lxp;

.field public Z:J

.field public a0:Lnm2;

.field public b0:Lnm2;


# direct methods
.method public constructor <init>()V
    .locals 2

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
    iput-object v0, p0, Lun;->W:Ljava/lang/Object;

    .line 10
    .line 11
    new-instance v0, Ljava/lang/Object;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lun;->X:Ljava/lang/Object;

    .line 17
    .line 18
    new-instance v0, Lxp;

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    invoke-direct {v0, v1}, Lxp;-><init>(B)V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lun;->Y:Lxp;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final D(Ltd2;JLm5;)V
    .locals 3

    .line 1
    iget-object p2, p0, Lun;->X:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p2

    .line 4
    :try_start_0
    iget-object p3, p0, Lun;->a0:Lnm2;

    .line 5
    .line 6
    if-eqz p3, :cond_0

    .line 7
    .line 8
    iget-wide v0, p3, Lnm2;->a:J

    .line 9
    .line 10
    iget-object p3, p3, Lnm2;->b:Lp30;

    .line 11
    .line 12
    const-string p4, "Camera2CameraControl.tag"

    .line 13
    .line 14
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    sget-object v1, Lnu2;->a:Lds1;

    .line 19
    .line 20
    sget-object v2, Lmu2;->b:Lmu2;

    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-interface {p1, v1, v2}, Les1;->d(Lds1;Lmu2;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Lmu2;

    .line 30
    .line 31
    iget-object p1, p1, Lmu2;->a:Landroid/util/ArrayMap;

    .line 32
    .line 33
    invoke-virtual {p1, p4}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    if-eqz p1, :cond_0

    .line 42
    .line 43
    const/4 p1, 0x0

    .line 44
    invoke-virtual {p3, p1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    iput-object p1, p0, Lun;->a0:Lnm2;

    .line 48
    .line 49
    iget-object p3, p0, Lun;->b0:Lnm2;

    .line 50
    .line 51
    if-eqz p3, :cond_0

    .line 52
    .line 53
    iget-object p3, p3, Lnm2;->b:Lp30;

    .line 54
    .line 55
    invoke-virtual {p3, p1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    iput-object p1, p0, Lun;->b0:Lnm2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    :cond_0
    monitor-exit p2

    .line 61
    return-void

    .line 62
    :catchall_0
    move-exception p0

    .line 63
    monitor-exit p2

    .line 64
    throw p0
.end method

.method public final a(Lv23;Z)Lp30;
    .locals 8

    .line 1
    new-instance v0, Lp30;

    .line 2
    .line 3
    invoke-direct {v0}, Lp30;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lun;->W:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v1

    .line 9
    :try_start_0
    iget-object v2, p0, Lun;->Y:Lxp;

    .line 10
    .line 11
    invoke-virtual {v2}, Lxp;->a()Lyp;

    .line 12
    .line 13
    .line 14
    move-result-object v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 15
    monitor-exit v1

    .line 16
    iget-object v1, p0, Lun;->X:Ljava/lang/Object;

    .line 17
    .line 18
    monitor-enter v1

    .line 19
    :try_start_1
    iget-wide v3, p0, Lun;->Z:J

    .line 20
    .line 21
    const-wide/16 v5, 0x1

    .line 22
    .line 23
    add-long/2addr v5, v3

    .line 24
    iput-wide v5, p0, Lun;->Z:J

    .line 25
    .line 26
    const/4 v5, 0x0

    .line 27
    if-eqz p1, :cond_2

    .line 28
    .line 29
    iget-object v6, p0, Lun;->a0:Lnm2;

    .line 30
    .line 31
    if-eqz p2, :cond_0

    .line 32
    .line 33
    if-eqz v6, :cond_1

    .line 34
    .line 35
    iget-object p2, v6, Lnm2;->b:Lp30;

    .line 36
    .line 37
    const-string v6, "Camera2CameraControl was updated with new options."

    .line 38
    .line 39
    new-instance v7, Ljr;

    .line 40
    .line 41
    invoke-direct {v7, v6, v5}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p2, v7}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    if-eqz v6, :cond_1

    .line 49
    .line 50
    iget-object p2, v6, Lnm2;->b:Lp30;

    .line 51
    .line 52
    invoke-static {v0, p2}, Lpy3;->e(Lad0;Lp30;)V

    .line 53
    .line 54
    .line 55
    :cond_1
    :goto_0
    new-instance p2, Lnm2;

    .line 56
    .line 57
    invoke-direct {p2, v3, v4, v0}, Lnm2;-><init>(JLp30;)V

    .line 58
    .line 59
    .line 60
    iput-object p2, p0, Lun;->a0:Lnm2;

    .line 61
    .line 62
    const-string p0, "Camera2CameraControl.tag"

    .line 63
    .line 64
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    invoke-static {p0, p2}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-interface {p1, v2, p0}, Lv23;->f(Lyp;Ljava/util/Map;)Lad0;

    .line 76
    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_2
    iget-object p1, p0, Lun;->b0:Lnm2;

    .line 80
    .line 81
    if-eqz p1, :cond_3

    .line 82
    .line 83
    iget-object p1, p1, Lnm2;->b:Lp30;

    .line 84
    .line 85
    const-string p2, "Camera2CameraControl was updated with new options."

    .line 86
    .line 87
    new-instance v2, Ljr;

    .line 88
    .line 89
    invoke-direct {v2, p2, v5}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1, v2}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 93
    .line 94
    .line 95
    :cond_3
    new-instance p1, Lnm2;

    .line 96
    .line 97
    invoke-direct {p1, v3, v4, v0}, Lnm2;-><init>(JLp30;)V

    .line 98
    .line 99
    .line 100
    iput-object p1, p0, Lun;->b0:Lnm2;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 101
    .line 102
    :goto_1
    monitor-exit v1

    .line 103
    return-object v0

    .line 104
    :catchall_0
    move-exception p0

    .line 105
    monitor-exit v1

    .line 106
    throw p0

    .line 107
    :catchall_1
    move-exception p0

    .line 108
    monitor-exit v1

    .line 109
    throw p0
.end method
