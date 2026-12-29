.class final Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;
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
    name = "LinearStopsInterpolator"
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
    iput-object p1, p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;->pointsX:[F

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;->pointsY:[F

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public getInterpolation(F)F
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/reanimated/css/CSSEasing;->INSTANCE:Lcom/swmansion/reanimated/css/CSSEasing;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;->pointsX:[F

    .line 4
    .line 5
    invoke-static {v0, p1, v1}, Lcom/swmansion/reanimated/css/CSSEasing;->access$firstSmallerOrEqual(Lcom/swmansion/reanimated/css/CSSEasing;F[F)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget-object v1, p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;->pointsX:[F

    .line 10
    .line 11
    array-length v2, v1

    .line 12
    add-int/lit8 v2, v2, -0x1

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;->pointsY:[F

    .line 15
    .line 16
    if-ne v0, v2, :cond_0

    .line 17
    .line 18
    aget p0, p0, v0

    .line 19
    .line 20
    return p0

    .line 21
    :cond_0
    add-int/lit8 v2, v0, 0x1

    .line 22
    .line 23
    aget v3, p0, v2

    .line 24
    .line 25
    aget p0, p0, v0

    .line 26
    .line 27
    sub-float/2addr v3, p0

    .line 28
    aget v2, v1, v2

    .line 29
    .line 30
    aget v0, v1, v0

    .line 31
    .line 32
    sub-float/2addr v2, v0

    .line 33
    div-float/2addr v3, v2

    .line 34
    sub-float/2addr p1, v0

    .line 35
    mul-float/2addr p1, v3

    .line 36
    add-float/2addr p1, p0

    .line 37
    return p1
.end method
