.class public final synthetic Lca3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lca3;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lca3;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lca3;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lca3;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lca3;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lca3;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lk4;

    .line 11
    .line 12
    check-cast v1, Ldu;

    .line 13
    .line 14
    iget-object p0, p0, Lk4;->X:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Lwt;

    .line 17
    .line 18
    iget-object p0, p0, Lwt;->a:Ljava/util/concurrent/Executor;

    .line 19
    .line 20
    if-nez p0, :cond_0

    .line 21
    .line 22
    sget-object p0, Ll6;->b:Ljava/util/concurrent/ThreadFactory;

    .line 23
    .line 24
    const-string v0, "CXCP-Camera-E"

    .line 25
    .line 26
    invoke-static {p0, v0}, Ll6;->b(Ljava/util/concurrent/ThreadFactory;Ljava/lang/String;)Lj6;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    new-instance v0, Li6;

    .line 31
    .line 32
    const/4 v2, -0x3

    .line 33
    invoke-direct {v0, v2, p0}, Li6;-><init>(ILj6;)V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x1

    .line 37
    invoke-static {p0, v0}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    new-instance v0, Lpm2;

    .line 45
    .line 46
    const/16 v2, 0xf

    .line 47
    .line 48
    invoke-direct {v0, p0, v2}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 49
    .line 50
    .line 51
    sget-object v2, Lbu;->Y:Lbu;

    .line 52
    .line 53
    invoke-virtual {v1, v2, v0}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 54
    .line 55
    .line 56
    :cond_0
    return-object p0

    .line 57
    :pswitch_0
    check-cast p0, Lby2;

    .line 58
    .line 59
    check-cast v1, Lwb2;

    .line 60
    .line 61
    iget-object p0, p0, Lby2;->W:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast p0, Lt93;

    .line 64
    .line 65
    invoke-interface {p0, v1}, Lt93;->a(Lwb2;)V

    .line 66
    .line 67
    .line 68
    sget-object p0, Ln13;->a:Ln13;

    .line 69
    .line 70
    return-object p0

    .line 71
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
