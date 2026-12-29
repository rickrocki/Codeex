.class public final Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;
.super Landroid/animation/AnimatorListenerAdapter;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->animate(II)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $fadeSpan:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

.field final synthetic this$0:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;Lcom/swmansion/enriched/markdown/spans/FadeInSpan;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->this$0:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->$fadeSpan:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

    .line 4
    .line 5
    invoke-direct {p0}, Landroid/animation/AnimatorListenerAdapter;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onAnimationCancel(Landroid/animation/Animator;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->this$0:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->$fadeSpan:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

    .line 7
    .line 8
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->access$cleanup(Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;Lcom/swmansion/enriched/markdown/spans/FadeInSpan;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public onAnimationEnd(Landroid/animation/Animator;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->this$0:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator$animate$animator$1$2;->$fadeSpan:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

    .line 7
    .line 8
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->access$cleanup(Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;Lcom/swmansion/enriched/markdown/spans/FadeInSpan;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
