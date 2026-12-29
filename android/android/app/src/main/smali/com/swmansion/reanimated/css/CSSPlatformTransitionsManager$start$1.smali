.class public final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;
.super Landroid/animation/AnimatorListenerAdapter;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->start(Landroid/view/View;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $animator:Landroid/animation/ObjectAnimator;

.field final synthetic $command:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

.field final synthetic $key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

.field final synthetic this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;


# direct methods
.method public constructor <init>(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;Landroid/animation/ObjectAnimator;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$command:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$animator:Landroid/animation/ObjectAnimator;

    .line 8
    .line 9
    invoke-direct {p0}, Landroid/animation/AnimatorListenerAdapter;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public onAnimationEnd(Landroid/animation/Animator;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->access$getAnimators$p(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)Ljava/util/HashMap;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iget-object v1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    check-cast v0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->getAnimator()Landroid/animation/ObjectAnimator;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    if-eq v1, p1, :cond_1

    .line 25
    .line 26
    :cond_0
    return-void

    .line 27
    :cond_1
    iget-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$command:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;

    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Command$Start;->getPersistent()Z

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    if-eqz p1, :cond_2

    .line 34
    .line 35
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$animator:Landroid/animation/ObjectAnimator;

    .line 36
    .line 37
    invoke-virtual {p0}, Landroid/animation/ValueAnimator;->getAnimatedValue()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    check-cast p0, Ljava/lang/Float;

    .line 45
    .line 46
    invoke-virtual {v0, p0}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->setHeldValue(Ljava/lang/Float;)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_2
    iget-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->this$0:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;

    .line 51
    .line 52
    invoke-static {p1}, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;->access$getAnimators$p(Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;)Ljava/util/HashMap;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$start$1;->$key:Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$Key;

    .line 57
    .line 58
    invoke-virtual {p1, p0}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    return-void
.end method
