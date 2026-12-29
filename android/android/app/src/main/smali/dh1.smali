.class public final Ldh1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lfh1;


# direct methods
.method public synthetic constructor <init>(Lfh1;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ldh1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ldh1;->X:Lfh1;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Ldh1;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Ldh1;->X:Lfh1;

    .line 7
    .line 8
    iget-object v0, p0, Lfh1;->a:Ljava/util/concurrent/ExecutorService;

    .line 9
    .line 10
    iget-object p0, p0, Lfh1;->c:Ldh1;

    .line 11
    .line 12
    invoke-interface {v0, p0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    iget-object p0, p0, Ldh1;->X:Lfh1;

    .line 17
    .line 18
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    monitor-enter p0

    .line 23
    :try_start_0
    iget-object v2, p0, Lfh1;->e:Ldl0;

    .line 24
    .line 25
    iget v3, p0, Lfh1;->f:I

    .line 26
    .line 27
    const/4 v4, 0x0

    .line 28
    iput-object v4, p0, Lfh1;->e:Ldl0;

    .line 29
    .line 30
    const/4 v4, 0x0

    .line 31
    iput v4, p0, Lfh1;->f:I

    .line 32
    .line 33
    const/4 v4, 0x3

    .line 34
    iput v4, p0, Lfh1;->g:I

    .line 35
    .line 36
    iput-wide v0, p0, Lfh1;->i:J

    .line 37
    .line 38
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 39
    :try_start_1
    invoke-static {v2, v3}, Lfh1;->e(Ldl0;I)Z

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    if-eqz v0, :cond_0

    .line 44
    .line 45
    iget-object v0, p0, Lfh1;->b:Leh1;

    .line 46
    .line 47
    invoke-interface {v0, v2, v3}, Leh1;->e(Ldl0;I)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 48
    .line 49
    .line 50
    :cond_0
    invoke-static {v2}, Ldl0;->e(Ldl0;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {p0}, Lfh1;->c()V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :catchall_0
    move-exception v0

    .line 58
    invoke-static {v2}, Ldl0;->e(Ldl0;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0}, Lfh1;->c()V

    .line 62
    .line 63
    .line 64
    throw v0

    .line 65
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 66
    throw v0

    .line 67
    :catchall_1
    move-exception v0

    .line 68
    goto :goto_0

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
