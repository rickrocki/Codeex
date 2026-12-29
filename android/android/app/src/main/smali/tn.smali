.class public final Ltn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lun;

.field public final X:Ly33;

.field public final Y:Lm30;

.field public Z:Lv23;


# direct methods
.method public constructor <init>(Lun;Ly33;Lm30;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ltn;->W:Lun;

    .line 5
    .line 6
    iput-object p2, p0, Ltn;->X:Ly33;

    .line 7
    .line 8
    iput-object p3, p0, Ltn;->Y:Lm30;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final b(Lv23;)V
    .locals 2

    .line 1
    iput-object p1, p0, Ltn;->Z:Lv23;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Ltn;->Y:Lm30;

    .line 6
    .line 7
    iget-object v1, p0, Ltn;->W:Lun;

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lm30;->b(Lfd2;)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Ltn;->X:Ly33;

    .line 13
    .line 14
    iget-object p0, p0, Ly33;->d:Lx33;

    .line 15
    .line 16
    invoke-virtual {v0, v1, p0}, Lm30;->a(Lfd2;Ljava/util/concurrent/Executor;)V

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    invoke-virtual {v1, p1, p0}, Lun;->a(Lv23;Z)Lp30;

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final reset()V
    .locals 7

    .line 1
    iget-object v0, p0, Ltn;->W:Lun;

    .line 2
    .line 3
    iget-object v1, v0, Lun;->X:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    iget-object v2, v0, Lun;->a0:Lnm2;

    .line 7
    .line 8
    const/4 v3, 0x0

    .line 9
    const/4 v4, 0x0

    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    iput-object v4, v0, Lun;->a0:Lnm2;

    .line 13
    .line 14
    iget-object v2, v2, Lnm2;->b:Lp30;

    .line 15
    .line 16
    const-string v5, "The camera control has became inactive."

    .line 17
    .line 18
    new-instance v6, Ljr;

    .line 19
    .line 20
    invoke-direct {v6, v5, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v2, v6}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 24
    .line 25
    .line 26
    :cond_0
    iget-object v2, v0, Lun;->b0:Lnm2;

    .line 27
    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    iput-object v4, v0, Lun;->b0:Lnm2;

    .line 31
    .line 32
    iget-object v0, v2, Lnm2;->b:Lp30;

    .line 33
    .line 34
    const-string v2, "The camera control has became inactive."

    .line 35
    .line 36
    new-instance v4, Ljr;

    .line 37
    .line 38
    invoke-direct {v4, v2, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0, v4}, Lp30;->g0(Ljava/lang/Throwable;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    :cond_1
    monitor-exit v1

    .line 45
    iget-object v0, p0, Ltn;->Y:Lm30;

    .line 46
    .line 47
    iget-object p0, p0, Ltn;->W:Lun;

    .line 48
    .line 49
    invoke-virtual {v0, p0}, Lm30;->b(Lfd2;)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :catchall_0
    move-exception p0

    .line 54
    monitor-exit v1

    .line 55
    throw p0
.end method
