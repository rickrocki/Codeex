.class Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;
.super Landroid/view/GestureDetector$SimpleOnGestureListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->setQuickScaleEnabled(Z)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;


# direct methods
.method public constructor <init>(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;->this$0:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/view/GestureDetector$SimpleOnGestureListener;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onDoubleTap(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;->this$0:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-static {v0, v1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->b(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;F)V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;->this$0:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    invoke-static {v0, p1}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->c(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;F)V

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector$1;->this$0:Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;

    .line 20
    .line 21
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;->a(Lcom/swmansion/gesturehandler/core/ScaleGestureDetector;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0
.end method
