.class final Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/animation/TimeInterpolator;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "HoldThenEase"
.end annotation


# instance fields
.field private final delayFraction:F

.field private final inner:Landroid/animation/TimeInterpolator;


# direct methods
.method public constructor <init>(FLandroid/animation/TimeInterpolator;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;->delayFraction:F

    .line 8
    .line 9
    iput-object p2, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;->inner:Landroid/animation/TimeInterpolator;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public getInterpolation(F)F
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;->delayFraction:F

    .line 2
    .line 3
    cmpg-float v1, p1, v0

    .line 4
    .line 5
    if-gez v1, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    const/high16 v1, 0x3f800000    # 1.0f

    .line 10
    .line 11
    cmpl-float v2, v0, v1

    .line 12
    .line 13
    if-ltz v2, :cond_1

    .line 14
    .line 15
    return v1

    .line 16
    :cond_1
    iget-object p0, p0, Lcom/swmansion/reanimated/css/CSSPlatformTransitionsManager$HoldThenEase;->inner:Landroid/animation/TimeInterpolator;

    .line 17
    .line 18
    sub-float/2addr p1, v0

    .line 19
    sub-float/2addr v1, v0

    .line 20
    div-float/2addr p1, v1

    .line 21
    invoke-interface {p0, p1}, Landroid/animation/TimeInterpolator;->getInterpolation(F)F

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0
.end method
