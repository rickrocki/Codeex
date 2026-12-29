.class public final synthetic Lu5;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/media/ImageReader$OnImageAvailableListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/util/concurrent/Executor;

.field public final synthetic Y:Lhd1;

.field public final synthetic Z:Lid1;


# direct methods
.method public synthetic constructor <init>(Ljava/util/concurrent/Executor;Lhd1;Lag3;)V
    .locals 1

    .line 14
    const/4 v0, 0x1

    iput-byte v0, p0, Lu5;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lu5;->X:Ljava/util/concurrent/Executor;

    iput-object p2, p0, Lu5;->Y:Lhd1;

    iput-object p3, p0, Lu5;->Z:Lid1;

    return-void
.end method

.method public synthetic constructor <init>(Lw5;Ljava/util/concurrent/Executor;Lhd1;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lu5;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lu5;->Z:Lid1;

    .line 8
    .line 9
    iput-object p2, p0, Lu5;->X:Ljava/util/concurrent/Executor;

    .line 10
    .line 11
    iput-object p3, p0, Lu5;->Y:Lhd1;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final onImageAvailable(Landroid/media/ImageReader;)V
    .locals 4

    .line 1
    iget-byte p1, p0, Lu5;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p1, p0, Lu5;->X:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    iget-object v0, p0, Lu5;->Y:Lhd1;

    .line 9
    .line 10
    iget-object p0, p0, Lu5;->Z:Lid1;

    .line 11
    .line 12
    check-cast p0, Lag3;

    .line 13
    .line 14
    new-instance v1, Lv5;

    .line 15
    .line 16
    invoke-direct {v1, v0, p0}, Lv5;-><init>(Lhd1;Lag3;)V

    .line 17
    .line 18
    .line 19
    invoke-interface {p1, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :pswitch_0
    iget-object p1, p0, Lu5;->Z:Lid1;

    .line 24
    .line 25
    check-cast p1, Lw5;

    .line 26
    .line 27
    iget-object v0, p0, Lu5;->X:Ljava/util/concurrent/Executor;

    .line 28
    .line 29
    iget-object p0, p0, Lu5;->Y:Lhd1;

    .line 30
    .line 31
    iget-object v1, p1, Lw5;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    monitor-enter v1

    .line 34
    :try_start_0
    iget-boolean v2, p1, Lw5;->W:Z

    .line 35
    .line 36
    if-nez v2, :cond_0

    .line 37
    .line 38
    new-instance v2, Lv5;

    .line 39
    .line 40
    const/4 v3, 0x0

    .line 41
    invoke-direct {v2, p1, p0, v3}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 42
    .line 43
    .line 44
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 45
    .line 46
    .line 47
    :cond_0
    monitor-exit v1

    .line 48
    return-void

    .line 49
    :goto_0
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    throw p0

    .line 51
    :catchall_0
    move-exception p0

    .line 52
    goto :goto_0

    .line 53
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
