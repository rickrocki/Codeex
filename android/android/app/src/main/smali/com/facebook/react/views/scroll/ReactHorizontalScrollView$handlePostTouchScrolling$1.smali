.class public final Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->handlePostTouchScrolling(II)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field private snappingToPage:Z

.field private stableFrames:I

.field final synthetic this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;


# direct methods
.method public constructor <init>(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public run()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$getActivelyScrolling$p(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 8
    .line 9
    const-wide/16 v2, 0x14

    .line 10
    .line 11
    const/4 v4, 0x0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-static {v1, v4}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$setActivelyScrolling$p(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;Z)V

    .line 15
    .line 16
    .line 17
    iput v4, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->stableFrames:I

    .line 18
    .line 19
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 20
    .line 21
    invoke-virtual {v0, p0, v2, v3}, Landroid/view/View;->postOnAnimationDelayed(Ljava/lang/Runnable;J)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    invoke-static {v1}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->updateFabricScrollState(Landroid/view/ViewGroup;)V

    .line 26
    .line 27
    .line 28
    iget v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->stableFrames:I

    .line 29
    .line 30
    const/4 v1, 0x1

    .line 31
    add-int/2addr v0, v1

    .line 32
    iput v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->stableFrames:I

    .line 33
    .line 34
    iget-object v5, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 35
    .line 36
    const/4 v6, 0x3

    .line 37
    if-lt v0, v6, :cond_2

    .line 38
    .line 39
    const/4 v0, 0x0

    .line 40
    invoke-static {v5, v0}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$setPostTouchRunnable$p(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;Ljava/lang/Runnable;)V

    .line 41
    .line 42
    .line 43
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 44
    .line 45
    invoke-static {v0}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$getSendMomentumEvents$p(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-eqz v0, :cond_1

    .line 50
    .line 51
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 52
    .line 53
    invoke-static {v0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->emitScrollMomentumEndEvent(Landroid/view/ViewGroup;)V

    .line 54
    .line 55
    .line 56
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 57
    .line 58
    invoke-static {v0}, Lcom/facebook/react/views/scroll/ReactScrollViewHelper;->notifyUserDrivenScrollEnded_internal(Landroid/view/ViewGroup;)V

    .line 59
    .line 60
    .line 61
    iget-object p0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 62
    .line 63
    invoke-static {p0}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$disableFpsListener(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;)V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :cond_2
    invoke-static {v5}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$getPagingEnabled$p(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;)Z

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    if-eqz v0, :cond_3

    .line 72
    .line 73
    iget-boolean v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->snappingToPage:Z

    .line 74
    .line 75
    if-nez v0, :cond_3

    .line 76
    .line 77
    iput-boolean v1, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->snappingToPage:Z

    .line 78
    .line 79
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 80
    .line 81
    invoke-static {v0, v4}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->access$flingAndSnap(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;I)V

    .line 82
    .line 83
    .line 84
    :cond_3
    iget-object v0, p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView$handlePostTouchScrolling$1;->this$0:Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 85
    .line 86
    invoke-virtual {v0, p0, v2, v3}, Landroid/view/View;->postOnAnimationDelayed(Ljava/lang/Runnable;J)V

    .line 87
    .line 88
    .line 89
    return-void
.end method
