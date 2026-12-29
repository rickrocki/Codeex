.class public final Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/reanimated/NodesManager$OnAnimationFrame;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/NativeProxy;->requestRender(Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $callback:Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;

.field final synthetic this$0:Lcom/swmansion/reanimated/NativeProxy;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/NativeProxy;Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;->this$0:Lcom/swmansion/reanimated/NativeProxy;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;->$callback:Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onAnimationFrame(D)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;->this$0:Lcom/swmansion/reanimated/NativeProxy;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/reanimated/NativeProxy$requestRender$guardedCallback$1;->$callback:Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;

    .line 4
    .line 5
    invoke-static {v0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMNativeStateLock$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/locks/ReentrantReadWriteLock;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock;->readLock()Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->tryLock()Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-nez v2, :cond_0

    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    :try_start_0
    invoke-static {v0}, Lcom/swmansion/reanimated/NativeProxy;->access$getMInvalidated$p(Lcom/swmansion/reanimated/NativeProxy;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/reanimated/nativeProxy/AnimationFrameCallback;->onAnimationFrame(D)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    .line 32
    .line 33
    :cond_1
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantReadWriteLock$ReadLock;->unlock()V

    .line 39
    .line 40
    .line 41
    throw p0
.end method
