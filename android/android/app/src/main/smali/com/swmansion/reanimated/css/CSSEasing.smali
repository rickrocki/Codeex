.class public final Lcom/swmansion/reanimated/css/CSSEasing;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;,
        Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;
    }
.end annotation


# static fields
.field private static final CUBIC_BEZIER:I = 0x1

.field public static final INSTANCE:Lcom/swmansion/reanimated/css/CSSEasing;

.field private static final LINEAR_STOPS:I = 0x3

.field private static final STEPS:I = 0x2


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/css/CSSEasing;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/reanimated/css/CSSEasing;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/reanimated/css/CSSEasing;->INSTANCE:Lcom/swmansion/reanimated/css/CSSEasing;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$firstSmallerOrEqual(Lcom/swmansion/reanimated/css/CSSEasing;F[F)I
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/reanimated/css/CSSEasing;->firstSmallerOrEqual(F[F)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final firstSmallerOrEqual(F[F)I
    .locals 4

    .line 1
    array-length p0, p2

    .line 2
    const/4 v0, 0x0

    .line 3
    move v1, v0

    .line 4
    :goto_0
    if-ge v1, p0, :cond_1

    .line 5
    .line 6
    add-int v2, v1, p0

    .line 7
    .line 8
    ushr-int/lit8 v2, v2, 0x1

    .line 9
    .line 10
    aget v3, p2, v2

    .line 11
    .line 12
    cmpg-float v3, v3, p1

    .line 13
    .line 14
    if-gtz v3, :cond_0

    .line 15
    .line 16
    add-int/lit8 v1, v2, 0x1

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move p0, v2

    .line 20
    goto :goto_0

    .line 21
    :cond_1
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v0

    .line 24
    :cond_2
    add-int/lit8 v1, v1, -0x1

    .line 25
    .line 26
    return v1
.end method


# virtual methods
.method public final interpolator(I[F[F)Landroid/animation/TimeInterpolator;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    if-eq p1, p0, :cond_2

    .line 9
    .line 10
    const/4 p0, 0x2

    .line 11
    if-eq p1, p0, :cond_1

    .line 12
    .line 13
    const/4 p0, 0x3

    .line 14
    if-eq p1, p0, :cond_0

    .line 15
    .line 16
    new-instance p0, Landroid/view/animation/LinearInterpolator;

    .line 17
    .line 18
    invoke-direct {p0}, Landroid/view/animation/LinearInterpolator;-><init>()V

    .line 19
    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    new-instance p0, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;

    .line 23
    .line 24
    invoke-direct {p0, p2, p3}, Lcom/swmansion/reanimated/css/CSSEasing$LinearStopsInterpolator;-><init>([F[F)V

    .line 25
    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_1
    new-instance p0, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;

    .line 29
    .line 30
    invoke-direct {p0, p2, p3}, Lcom/swmansion/reanimated/css/CSSEasing$StepsInterpolator;-><init>([F[F)V

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_2
    new-instance p1, Landroid/view/animation/PathInterpolator;

    .line 35
    .line 36
    const/4 v0, 0x0

    .line 37
    aget v1, p2, v0

    .line 38
    .line 39
    aget v0, p3, v0

    .line 40
    .line 41
    aget p2, p2, p0

    .line 42
    .line 43
    aget p0, p3, p0

    .line 44
    .line 45
    invoke-direct {p1, v1, v0, p2, p0}, Landroid/view/animation/PathInterpolator;-><init>(FFFF)V

    .line 46
    .line 47
    .line 48
    return-object p1
.end method
