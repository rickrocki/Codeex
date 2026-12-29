.class final Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/animation/TimeInterpolator;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/css/CSSEasing;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "StepsInterpolator"
.end annotation


# instance fields
.field private final pointsX:[F

.field private final pointsY:[F


# direct methods
.method public constructor <init>([F[F)V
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
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;->pointsX:[F

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;->pointsY:[F

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public getInterpolation(F)F
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;->pointsY:[F

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/reanimated/css/CSSEasing;->INSTANCE:Lcom/swmansion/reanimated/css/CSSEasing;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;->pointsX:[F

    .line 6
    .line 7
    invoke-static {v1, p1, p0}, Lcom/swmansion/reanimated/css/CSSEasing;->access$firstSmallerOrEqual(Lcom/swmansion/reanimated/css/CSSEasing;F[F)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    aget p0, v0, p0

    .line 12
    .line 13
    return p0
.end method
