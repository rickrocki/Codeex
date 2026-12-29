.class public final synthetic Lev2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/runtime/internal/bolts/Continuation;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

.field public final synthetic c:Lcom/facebook/react/runtime/internal/bolts/Continuation;

.field public final synthetic d:Ljava/util/concurrent/Executor;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;Lcom/facebook/react/runtime/internal/bolts/Continuation;Ljava/util/concurrent/Executor;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lev2;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lev2;->b:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 4
    .line 5
    iput-object p2, p0, Lev2;->c:Lcom/facebook/react/runtime/internal/bolts/Continuation;

    .line 6
    .line 7
    iput-object p3, p0, Lev2;->d:Ljava/util/concurrent/Executor;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final then(Lcom/facebook/react/runtime/internal/bolts/Task;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lev2;->a:B

    .line 2
    .line 3
    iget-object v1, p0, Lev2;->d:Ljava/util/concurrent/Executor;

    .line 4
    .line 5
    iget-object v2, p0, Lev2;->c:Lcom/facebook/react/runtime/internal/bolts/Continuation;

    .line 6
    .line 7
    iget-object p0, p0, Lev2;->b:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/internal/bolts/Task;->d(Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;Lcom/facebook/react/runtime/internal/bolts/Continuation;Ljava/util/concurrent/Executor;Lcom/facebook/react/runtime/internal/bolts/Task;)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    invoke-static {p0, v2, v1, p1}, Lcom/facebook/react/runtime/internal/bolts/Task;->b(Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;Lcom/facebook/react/runtime/internal/bolts/Continuation;Ljava/util/concurrent/Executor;Lcom/facebook/react/runtime/internal/bolts/Task;)Ln13;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
