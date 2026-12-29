.class final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "RunningTransition"
.end annotation


# instance fields
.field private final animator:Landroid/animation/ObjectAnimator;

.field private heldValue:Ljava/lang/Float;

.field private final startValue:F

.field private final writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;


# direct methods
.method public constructor <init>(Landroid/animation/ObjectAnimator;Lcom/swmansion/reanimated/css/CSSPropertyWriter;F)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->animator:Landroid/animation/ObjectAnimator;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 13
    .line 14
    iput p3, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->startValue:F

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final currentValue()F
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->heldValue:Ljava/lang/Float;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Float;->floatValue()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->animator:Landroid/animation/ObjectAnimator;

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/animation/Animator;->isRunning()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->animator:Landroid/animation/ObjectAnimator;

    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/animation/ValueAnimator;->getAnimatedValue()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    check-cast p0, Ljava/lang/Float;

    .line 28
    .line 29
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    return p0

    .line 34
    :cond_1
    iget p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->startValue:F

    .line 35
    .line 36
    return p0
.end method

.method public final getAnimator()Landroid/animation/ObjectAnimator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->animator:Landroid/animation/ObjectAnimator;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeldValue()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->heldValue:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStartValue()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->startValue:F

    .line 2
    .line 3
    return p0
.end method

.method public final getWriter()Lcom/swmansion/reanimated/css/CSSPropertyWriter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->writer:Lcom/swmansion/reanimated/css/CSSPropertyWriter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setHeldValue(Ljava/lang/Float;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$RunningTransition;->heldValue:Ljava/lang/Float;

    .line 2
    .line 3
    return-void
.end method
