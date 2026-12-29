.class public final Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnPreDrawListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;->track(Landroid/view/View;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $observer:Landroid/view/ViewTreeObserver;

.field final synthetic this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;Landroid/view/ViewTreeObserver;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;->$observer:Landroid/view/ViewTreeObserver;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onPreDraw()Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;->access$getBeforeDraw$p(Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;)Lsy0;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Ljava/lang/Boolean;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/4 v1, 0x1

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    return v1

    .line 21
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;

    .line 22
    .line 23
    iget-object v2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler$track$listener$1;->$observer:Landroid/view/ViewTreeObserver;

    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-static {v0, v2, p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;->access$retire(Lcom/swmansion/reanimated/css/CSSPlatformTransitionReconciler;Landroid/view/ViewTreeObserver;Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 29
    .line 30
    .line 31
    return v1
.end method
