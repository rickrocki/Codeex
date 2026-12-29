.class public final Lcom/swmansion/worklets/runloop/AnimationFrameQueue$mChoreographerCallback$1;
.super Lcom/facebook/react/uimanager/GuardedFrameCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/worklets/runloop/AnimationFrameQueue;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/worklets/runloop/AnimationFrameQueue;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/swmansion/worklets/runloop/AnimationFrameQueue;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lcom/swmansion/worklets/runloop/AnimationFrameQueue$mChoreographerCallback$1;->this$0:Lcom/swmansion/worklets/runloop/AnimationFrameQueue;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/GuardedFrameCallback;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public doFrameGuarded(J)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/runloop/AnimationFrameQueue$mChoreographerCallback$1;->this$0:Lcom/swmansion/worklets/runloop/AnimationFrameQueue;

    .line 2
    .line 3
    invoke-static {p0, p1, p2}, Lcom/swmansion/worklets/runloop/AnimationFrameQueue;->access$executeQueue(Lcom/swmansion/worklets/runloop/AnimationFrameQueue;J)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
