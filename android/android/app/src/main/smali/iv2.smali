.class public final synthetic Liv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/runtime/internal/bolts/Continuation;

.field public final synthetic Y:Lcom/facebook/react/runtime/internal/bolts/Task;

.field public final synthetic Z:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/internal/bolts/Continuation;Lcom/facebook/react/runtime/internal/bolts/Task;Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Liv2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Liv2;->X:Lcom/facebook/react/runtime/internal/bolts/Continuation;

    .line 4
    .line 5
    iput-object p2, p0, Liv2;->Y:Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 6
    .line 7
    iput-object p3, p0, Liv2;->Z:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-byte v0, p0, Liv2;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Liv2;->Y:Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 7
    .line 8
    iget-object v1, p0, Liv2;->Z:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 9
    .line 10
    iget-object p0, p0, Liv2;->X:Lcom/facebook/react/runtime/internal/bolts/Continuation;

    .line 11
    .line 12
    invoke-static {p0, v0, v1}, Lcom/facebook/react/runtime/internal/bolts/Task$Companion;->a(Lcom/facebook/react/runtime/internal/bolts/Continuation;Lcom/facebook/react/runtime/internal/bolts/Task;Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    iget-object v0, p0, Liv2;->Y:Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 17
    .line 18
    iget-object v1, p0, Liv2;->Z:Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 19
    .line 20
    iget-object p0, p0, Liv2;->X:Lcom/facebook/react/runtime/internal/bolts/Continuation;

    .line 21
    .line 22
    invoke-static {p0, v0, v1}, Lcom/facebook/react/runtime/internal/bolts/Task$Companion;->e(Lcom/facebook/react/runtime/internal/bolts/Continuation;Lcom/facebook/react/runtime/internal/bolts/Task;Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
