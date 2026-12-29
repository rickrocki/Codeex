.class public final Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;
.super Landroid/view/GestureDetector$SimpleOnGestureListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/view/GestureDetector$SimpleOnGestureListener;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onDown(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public onSingleTapUp(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 5
    .line 6
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-static {v0, v1, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$isPointInsideHeaderButton(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;FF)Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    const/4 v0, 0x0

    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    return v0

    .line 22
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 23
    .line 24
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$handleCodeBlockPress(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V

    .line 25
    .line 26
    .line 27
    return v0
.end method
