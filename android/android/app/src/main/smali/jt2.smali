.class public final Ljt2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/animation/Animation$AnimationListener;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lqt2;


# direct methods
.method public synthetic constructor <init>(Lqt2;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ljt2;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Ljt2;->b:Lqt2;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final a(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    return-void
.end method

.method private final b(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    return-void
.end method

.method private final c(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    return-void
.end method

.method private final d(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final onAnimationEnd(Landroid/view/animation/Animation;)V
    .locals 1

    .line 1
    iget-byte p1, p0, Ljt2;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Ljt2;->b:Lqt2;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-boolean p1, p0, Lqt2;->mScale:Z

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    invoke-virtual {p0, p1}, Lqt2;->startScaleDownAnimation(Landroid/view/animation/Animation$AnimationListener;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void

    .line 17
    :pswitch_0
    check-cast p0, Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;

    .line 18
    .line 19
    iget-boolean p1, p0, Lqt2;->mRefreshing:Z

    .line 20
    .line 21
    if-eqz p1, :cond_2

    .line 22
    .line 23
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 24
    .line 25
    const/16 v0, 0xff

    .line 26
    .line 27
    invoke-virtual {p1, v0}, Le10;->setAlpha(I)V

    .line 28
    .line 29
    .line 30
    iget-object p1, p0, Lqt2;->mProgress:Le10;

    .line 31
    .line 32
    invoke-virtual {p1}, Le10;->start()V

    .line 33
    .line 34
    .line 35
    iget-boolean p1, p0, Lqt2;->mNotify:Z

    .line 36
    .line 37
    if-eqz p1, :cond_1

    .line 38
    .line 39
    iget-object p1, p0, Lqt2;->mListener:Lot2;

    .line 40
    .line 41
    if-eqz p1, :cond_1

    .line 42
    .line 43
    check-cast p1, Lql;

    .line 44
    .line 45
    iget-object v0, p1, Lql;->X:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v0, Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 48
    .line 49
    iget-object p1, p1, Lql;->Y:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast p1, Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;

    .line 52
    .line 53
    invoke-static {v0, p1}, Lcom/facebook/react/views/swiperefresh/SwipeRefreshLayoutManager;->a(Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;)V

    .line 54
    .line 55
    .line 56
    :cond_1
    iget-object p1, p0, Lqt2;->mCircleView:La10;

    .line 57
    .line 58
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    iput p1, p0, Lqt2;->mCurrentTargetOffsetTop:I

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_2
    invoke-virtual {p0}, Lqt2;->reset()V

    .line 66
    .line 67
    .line 68
    :goto_0
    return-void

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final onAnimationRepeat(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Ljt2;->a:B

    .line 2
    .line 3
    return-void
.end method

.method public final onAnimationStart(Landroid/view/animation/Animation;)V
    .locals 0

    .line 1
    iget-byte p0, p0, Ljt2;->a:B

    .line 2
    .line 3
    return-void
.end method
