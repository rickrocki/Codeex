.class public final synthetic Lzy1;
.super Lrz0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V
    .locals 0

    .line 1
    iput-byte p7, p0, Lzy1;->W:B

    .line 2
    .line 3
    invoke-direct/range {p0 .. p6}, Lqz0;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lzy1;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lwf2;

    .line 11
    .line 12
    iget-object v0, p0, Lwf2;->a:Ln60;

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    if-eqz v0, :cond_2

    .line 16
    .line 17
    invoke-static {v0, v2}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Lwf2;->d()Lhg1;

    .line 21
    .line 22
    .line 23
    iget-object p0, p0, Lwf2;->e:Ltf2;

    .line 24
    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    iget-object v0, p0, Ltf2;->f:Lrx0;

    .line 28
    .line 29
    invoke-interface {v0}, Ljava/lang/AutoCloseable;->close()V

    .line 30
    .line 31
    .line 32
    iget-object p0, p0, Ltf2;->g:Lur2;

    .line 33
    .line 34
    if-eqz p0, :cond_0

    .line 35
    .line 36
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 37
    .line 38
    .line 39
    :cond_0
    return-object v1

    .line 40
    :cond_1
    const-string p0, "connectionManager"

    .line 41
    .line 42
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    throw v2

    .line 46
    :cond_2
    const-string p0, "coroutineScope"

    .line 47
    .line 48
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    throw v2

    .line 52
    :pswitch_0
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast p0, Landroidx/activity/a;

    .line 55
    .line 56
    invoke-virtual {p0}, Landroidx/activity/a;->f()V

    .line 57
    .line 58
    .line 59
    return-object v1

    .line 60
    :pswitch_1
    iget-object p0, p0, Lym;->receiver:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast p0, Landroidx/activity/a;

    .line 63
    .line 64
    invoke-virtual {p0}, Landroidx/activity/a;->f()V

    .line 65
    .line 66
    .line 67
    return-object v1

    .line 68
    nop

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
