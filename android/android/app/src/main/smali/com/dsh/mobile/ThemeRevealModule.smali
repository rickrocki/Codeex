.class public final Lcom/dsh/mobile/ThemeRevealModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/ThemeRevealModule$Companion;,
        Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/dsh/mobile/ThemeRevealModule$Companion;

.field public static final MAX_DURATION_MS:J = 0x7d0L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private animator:Landroid/animation/ValueAnimator;

.field private overlay:Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

.field private pendingReveal:Lcom/facebook/react/bridge/Promise;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/ThemeRevealModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ThemeRevealModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/ThemeRevealModule;->Companion:Lcom/dsh/mobile/ThemeRevealModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;I)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p6}, Lcom/dsh/mobile/ThemeRevealModule;->capture$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$detach(Lcom/dsh/mobile/ThemeRevealModule;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/ThemeRevealModule;->detach(Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setPendingReveal$p(Lcom/dsh/mobile/ThemeRevealModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule;->pendingReveal:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    return-void
.end method

.method private final attach(Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;)V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/ThemeRevealModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    invoke-direct {v0, v1, p2, p3, p4}, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;-><init>(Landroid/content/Context;Landroid/graphics/Bitmap;FF)V

    .line 6
    .line 7
    .line 8
    iput-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->overlay:Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

    .line 9
    .line 10
    new-instance p0, Landroid/widget/FrameLayout$LayoutParams;

    .line 11
    .line 12
    const/4 p2, -0x1

    .line 13
    invoke-direct {p0, p2, p2}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1, v0, p0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 17
    .line 18
    .line 19
    new-instance p0, Lja2;

    .line 20
    .line 21
    const/4 p1, 0x2

    .line 22
    invoke-direct {p0, p5, p1}, Lja2;-><init>(Lcom/facebook/react/bridge/Promise;B)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, p0}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private static final attach$lambda$0(Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 2
    .line 3
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/ThemeRevealModule;DLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/ThemeRevealModule;->reveal$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;DLcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/ThemeRevealModule;->prepare$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final cancel$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/ThemeRevealModule;->detach(Z)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final capture(Landroid/view/Window;FFLcom/facebook/react/bridge/Promise;)V
    .locals 8

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/dsh/mobile/ThemeRevealModule;->detach(Z)V

    .line 3
    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v1, v0

    .line 14
    :goto_0
    instance-of v2, v1, Landroid/view/ViewGroup;

    .line 15
    .line 16
    if-eqz v2, :cond_1

    .line 17
    .line 18
    move-object v0, v1

    .line 19
    check-cast v0, Landroid/view/ViewGroup;

    .line 20
    .line 21
    :cond_1
    move-object v2, v0

    .line 22
    if-eqz p1, :cond_3

    .line 23
    .line 24
    if-eqz v2, :cond_3

    .line 25
    .line 26
    invoke-virtual {v2}, Landroid/view/View;->getWidth()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    if-lez v0, :cond_3

    .line 31
    .line 32
    invoke-virtual {v2}, Landroid/view/View;->getHeight()I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-lez v0, :cond_3

    .line 37
    .line 38
    :try_start_0
    invoke-virtual {v2}, Landroid/view/View;->getWidth()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    invoke-virtual {v2}, Landroid/view/View;->getHeight()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    sget-object v3, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 47
    .line 48
    invoke-static {v0, v1, v3}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 49
    .line 50
    .line 51
    move-result-object v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 52
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 56
    .line 57
    const/16 v1, 0x1a

    .line 58
    .line 59
    if-lt v0, v1, :cond_2

    .line 60
    .line 61
    :try_start_1
    new-instance v1, Lsw2;
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 62
    .line 63
    move v5, p2

    .line 64
    move v6, p3

    .line 65
    move-object v7, p4

    .line 66
    move-object v4, v3

    .line 67
    move-object v3, v2

    .line 68
    move-object v2, p0

    .line 69
    :try_start_2
    invoke-direct/range {v1 .. v7}, Lsw2;-><init>(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;)V
    :try_end_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_0

    .line 70
    .line 71
    .line 72
    move-object v3, v4

    .line 73
    move-object v6, v7

    .line 74
    :try_start_3
    new-instance p0, Landroid/os/Handler;

    .line 75
    .line 76
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-direct {p0, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 81
    .line 82
    .line 83
    invoke-static {p1, v3, v1, p0}, Lzv2;->j(Landroid/view/Window;Landroid/graphics/Bitmap;Lsw2;Landroid/os/Handler;)V
    :try_end_3
    .catch Ljava/lang/IllegalArgumentException; {:try_start_3 .. :try_end_3} :catch_2

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :catch_0
    move-object v3, v4

    .line 88
    move-object v6, v7

    .line 89
    goto :goto_1

    .line 90
    :catch_1
    move-object v6, p4

    .line 91
    :catch_2
    :goto_1
    invoke-virtual {v3}, Landroid/graphics/Bitmap;->recycle()V

    .line 92
    .line 93
    .line 94
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 95
    .line 96
    invoke-interface {v6, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    return-void

    .line 100
    :cond_2
    move-object v1, p0

    .line 101
    move v4, p2

    .line 102
    move v5, p3

    .line 103
    move-object v6, p4

    .line 104
    new-instance p0, Landroid/graphics/Canvas;

    .line 105
    .line 106
    invoke-direct {p0, v3}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 107
    .line 108
    .line 109
    invoke-virtual {v2, p0}, Landroid/view/View;->draw(Landroid/graphics/Canvas;)V

    .line 110
    .line 111
    .line 112
    invoke-direct/range {v1 .. v6}, Lcom/dsh/mobile/ThemeRevealModule;->attach(Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :catchall_0
    move-object v6, p4

    .line 117
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 118
    .line 119
    invoke-interface {v6, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    return-void

    .line 123
    :cond_3
    move-object v6, p4

    .line 124
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 125
    .line 126
    invoke-interface {v6, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 127
    .line 128
    .line 129
    return-void
.end method

.method private static final capture$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;I)V
    .locals 0

    .line 1
    if-nez p6, :cond_0

    .line 2
    .line 3
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/ThemeRevealModule;->attach(Landroid/view/ViewGroup;Landroid/graphics/Bitmap;FFLcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->recycle()V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 11
    .line 12
    invoke-interface {p5, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;Landroid/animation/ValueAnimator;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ThemeRevealModule;->startReveal$lambda$0(Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;Landroid/animation/ValueAnimator;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final detach(Z)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->animator:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->removeAllUpdateListeners()V

    .line 6
    .line 7
    .line 8
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->animator:Landroid/animation/ValueAnimator;

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/animation/Animator;->removeAllListeners()V

    .line 13
    .line 14
    .line 15
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->animator:Landroid/animation/ValueAnimator;

    .line 16
    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 20
    .line 21
    .line 22
    :cond_2
    const/4 v0, 0x0

    .line 23
    iput-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->animator:Landroid/animation/ValueAnimator;

    .line 24
    .line 25
    iget-object v1, p0, Lcom/dsh/mobile/ThemeRevealModule;->overlay:Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

    .line 26
    .line 27
    if-eqz v1, :cond_4

    .line 28
    .line 29
    invoke-virtual {v1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    instance-of v3, v2, Landroid/view/ViewGroup;

    .line 34
    .line 35
    if-eqz v3, :cond_3

    .line 36
    .line 37
    check-cast v2, Landroid/view/ViewGroup;

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_3
    move-object v2, v0

    .line 41
    :goto_0
    if-eqz v2, :cond_4

    .line 42
    .line 43
    invoke-virtual {v2, v1}, Landroid/view/ViewGroup;->removeView(Landroid/view/View;)V

    .line 44
    .line 45
    .line 46
    :cond_4
    iput-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->overlay:Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

    .line 47
    .line 48
    if-eqz p1, :cond_6

    .line 49
    .line 50
    iget-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule;->pendingReveal:Lcom/facebook/react/bridge/Promise;

    .line 51
    .line 52
    if-eqz p1, :cond_5

    .line 53
    .line 54
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 55
    .line 56
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    :cond_5
    iput-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->pendingReveal:Lcom/facebook/react/bridge/Promise;

    .line 60
    .line 61
    :cond_6
    return-void
.end method

.method public static synthetic e(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ThemeRevealModule;->attach$lambda$0(Lcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/ThemeRevealModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ThemeRevealModule;->cancel$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final prepare$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    :goto_0
    invoke-direct {p0, v0, p1, p2, p3}, Lcom/dsh/mobile/ThemeRevealModule;->capture(Landroid/view/Window;FFLcom/facebook/react/bridge/Promise;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private static final reveal$lambda$0(Lcom/dsh/mobile/ThemeRevealModule;DLcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/ThemeRevealModule;->startReveal(DLcom/facebook/react/bridge/Promise;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final startReveal(DLcom/facebook/react/bridge/Promise;)V
    .locals 11

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule;->overlay:Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 6
    .line 7
    invoke-interface {p3, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    invoke-virtual {v0}, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->getFullRadius()F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x2

    .line 16
    new-array v2, v2, [F

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    const/4 v4, 0x0

    .line 20
    aput v4, v2, v3

    .line 21
    .line 22
    const/4 v3, 0x1

    .line 23
    aput v1, v2, v3

    .line 24
    .line 25
    invoke-static {v2}, Landroid/animation/ValueAnimator;->ofFloat([F)Landroid/animation/ValueAnimator;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    double-to-long v5, p1

    .line 30
    const-wide/16 v7, 0x1

    .line 31
    .line 32
    const-wide/16 v9, 0x7d0

    .line 33
    .line 34
    invoke-static/range {v5 .. v10}, Lhw3;->d(JJJ)J

    .line 35
    .line 36
    .line 37
    move-result-wide p1

    .line 38
    invoke-virtual {v1, p1, p2}, Landroid/animation/ValueAnimator;->setDuration(J)Landroid/animation/ValueAnimator;

    .line 39
    .line 40
    .line 41
    new-instance p1, Landroid/view/animation/PathInterpolator;

    .line 42
    .line 43
    const p2, 0x3e4ccccd    # 0.2f

    .line 44
    .line 45
    .line 46
    const/high16 v2, 0x3f800000    # 1.0f

    .line 47
    .line 48
    const v3, 0x3ecccccd    # 0.4f

    .line 49
    .line 50
    .line 51
    invoke-direct {p1, v3, v4, p2, v2}, Landroid/view/animation/PathInterpolator;-><init>(FFFF)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v1, p1}, Landroid/animation/ValueAnimator;->setInterpolator(Landroid/animation/TimeInterpolator;)V

    .line 55
    .line 56
    .line 57
    new-instance p1, Lcom/dsh/mobile/o;

    .line 58
    .line 59
    invoke-direct {p1, v0}, Lcom/dsh/mobile/o;-><init>(Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v1, p1}, Landroid/animation/ValueAnimator;->addUpdateListener(Landroid/animation/ValueAnimator$AnimatorUpdateListener;)V

    .line 63
    .line 64
    .line 65
    new-instance p1, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;

    .line 66
    .line 67
    invoke-direct {p1, p0, p3}, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;-><init>(Lcom/dsh/mobile/ThemeRevealModule;Lcom/facebook/react/bridge/Promise;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1, p1}, Landroid/animation/Animator;->addListener(Landroid/animation/Animator$AnimatorListener;)V

    .line 71
    .line 72
    .line 73
    iput-object p3, p0, Lcom/dsh/mobile/ThemeRevealModule;->pendingReveal:Lcom/facebook/react/bridge/Promise;

    .line 74
    .line 75
    iput-object v1, p0, Lcom/dsh/mobile/ThemeRevealModule;->animator:Landroid/animation/ValueAnimator;

    .line 76
    .line 77
    invoke-virtual {v1}, Landroid/animation/ValueAnimator;->start()V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method private static final startReveal$lambda$0(Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;Landroid/animation/ValueAnimator;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->getAnimatedValue()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p1, Ljava/lang/Float;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->setRadius(F)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 21
    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final cancel()V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lpm2;

    .line 2
    .line 3
    const/16 v1, 0xd

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHThemeReveal"

    .line 2
    .line 3
    return-object p0
.end method

.method public final prepare(DDLcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1, p2}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    invoke-static {p3, p4}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    new-instance p3, Lrw2;

    .line 13
    .line 14
    invoke-direct {p3, p0, p1, p2, p5}, Lrw2;-><init>(Lcom/dsh/mobile/ThemeRevealModule;FFLcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    invoke-static {p3}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final reveal(DLcom/facebook/react/bridge/Promise;)V
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lfy0;

    .line 5
    .line 6
    const/4 v5, 0x2

    .line 7
    move-object v1, p0

    .line 8
    move-wide v2, p1

    .line 9
    move-object v4, p3

    .line 10
    invoke-direct/range {v0 .. v5}, Lfy0;-><init>(Lcom/facebook/react/bridge/ReactContextBaseJavaModule;DLcom/facebook/react/bridge/Promise;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 14
    .line 15
    .line 16
    return-void
.end method
