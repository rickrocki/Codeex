.class public final synthetic Lpu2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/animation/ValueAnimator$AnimatorUpdateListener;


# instance fields
.field public final synthetic a:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

.field public final synthetic b:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

.field public final synthetic c:I

.field public final synthetic d:I


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/spans/FadeInSpan;Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lpu2;->a:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

    .line 5
    .line 6
    iput-object p2, p0, Lpu2;->b:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 7
    .line 8
    iput p3, p0, Lpu2;->c:I

    .line 9
    .line 10
    iput p4, p0, Lpu2;->d:I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final onAnimationUpdate(Landroid/animation/ValueAnimator;)V
    .locals 3

    .line 1
    iget v0, p0, Lpu2;->c:I

    .line 2
    .line 3
    iget v1, p0, Lpu2;->d:I

    .line 4
    .line 5
    iget-object v2, p0, Lpu2;->a:Lcom/swmansion/enriched/markdown/spans/FadeInSpan;

    .line 6
    .line 7
    iget-object p0, p0, Lpu2;->b:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 8
    .line 9
    invoke-static {v2, p0, v0, v1, p1}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->a(Lcom/swmansion/enriched/markdown/spans/FadeInSpan;Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;IILandroid/animation/ValueAnimator;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
