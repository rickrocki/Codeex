.class public final Lcom/dsh/mobile/KeyboardDockModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/LifecycleEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/KeyboardDockModule$Companion;,
        Lcom/dsh/mobile/KeyboardDockModule$Dock;
    }
.end annotation


# static fields
.field private static final ANIM_MS:J = 0xc8L

.field private static final ATTACH_RETRIES:I = 0x10

.field private static final ATTACH_RETRY_MS:J = 0x20L

.field public static final Companion:Lcom/dsh/mobile/KeyboardDockModule$Companion;

.field private static final DEFAULT_GAP:D = 8.0

.field public static final EVENT_SETTLED:Ljava/lang/String; = "dsh.keyboardDock.settled"

.field private static final FOCUS_RECHECK_MS:J = 0x78L

.field private static final JUMP_DP:D = 24.0

.field public static final NAME:Ljava/lang/String; = "DSHKeyboardDock"

.field private static instance:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/dsh/mobile/KeyboardDockModule;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private final docks:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/dsh/mobile/KeyboardDockModule$Dock;",
            ">;"
        }
    .end annotation
.end field

.field private final handler:Landroid/os/Handler;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/KeyboardDockModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/KeyboardDockModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/KeyboardDockModule;->Companion:Lcom/dsh/mobile/KeyboardDockModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance v0, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->handler:Landroid/os/Handler;

    .line 19
    .line 20
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 26
    .line 27
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 28
    .line 29
    invoke-direct {v0, p0}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    sput-object v0, Lcom/dsh/mobile/KeyboardDockModule;->instance:Ljava/lang/ref/WeakReference;

    .line 33
    .line 34
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/KeyboardDockModule;->onHostPause$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$applyNow(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->applyNow(Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getInstance$cp()Ljava/lang/ref/WeakReference;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeyboardDockModule;->instance:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$keyboardHeightOf(Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;Lhb3;)D
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->keyboardHeightOf(Landroid/view/View;Lhb3;)D

    .line 2
    .line 3
    .line 4
    move-result-wide p0

    .line 5
    return-wide p0
.end method

.method public static final synthetic access$track(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->track(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$viewOf(Lcom/dsh/mobile/KeyboardDockModule;I)Landroid/view/View;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->viewOf(I)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final anchorLayoutDp(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    const-wide/16 v0, 0x0

    .line 6
    .line 7
    if-nez p1, :cond_0

    .line 8
    .line 9
    return-wide v0

    .line 10
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    instance-of v3, v2, Landroid/view/View;

    .line 15
    .line 16
    if-eqz v3, :cond_1

    .line 17
    .line 18
    check-cast v2, Landroid/view/View;

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    const/4 v2, 0x0

    .line 22
    :goto_0
    if-nez v2, :cond_2

    .line 23
    .line 24
    return-wide v0

    .line 25
    :cond_2
    invoke-virtual {v2}, Landroid/view/View;->getHeight()I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    invoke-virtual {p1}, Landroid/view/View;->getBottom()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    sub-int/2addr v2, v3

    .line 34
    int-to-double v2, v2

    .line 35
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->density(Landroid/view/View;)D

    .line 36
    .line 37
    .line 38
    move-result-wide p0

    .line 39
    div-double/2addr v2, p0

    .line 40
    cmpg-double p0, v2, v0

    .line 41
    .line 42
    if-gez p0, :cond_3

    .line 43
    .line 44
    return-wide v0

    .line 45
    :cond_3
    return-wide v2
.end method

.method private final applyNow(Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getAnimator()Landroid/animation/ValueAnimator;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    invoke-virtual {v1}, Landroid/animation/ValueAnimator;->cancel()V

    .line 14
    .line 15
    .line 16
    :cond_0
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 17
    .line 18
    .line 19
    move-result-wide v1

    .line 20
    if-nez p2, :cond_1

    .line 21
    .line 22
    invoke-direct {p0, p1, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getApplied()D

    .line 27
    .line 28
    .line 29
    move-result-wide v3

    .line 30
    double-to-float p2, v3

    .line 31
    double-to-float v3, v1

    .line 32
    const/4 v4, 0x2

    .line 33
    new-array v4, v4, [F

    .line 34
    .line 35
    const/4 v5, 0x0

    .line 36
    aput p2, v4, v5

    .line 37
    .line 38
    const/4 p2, 0x1

    .line 39
    aput v3, v4, p2

    .line 40
    .line 41
    invoke-static {v4}, Landroid/animation/ValueAnimator;->ofFloat([F)Landroid/animation/ValueAnimator;

    .line 42
    .line 43
    .line 44
    move-result-object p2

    .line 45
    const-wide/16 v3, 0xc8

    .line 46
    .line 47
    invoke-virtual {p2, v3, v4}, Landroid/animation/ValueAnimator;->setDuration(J)Landroid/animation/ValueAnimator;

    .line 48
    .line 49
    .line 50
    new-instance v3, Landroid/view/animation/DecelerateInterpolator;

    .line 51
    .line 52
    invoke-direct {v3}, Landroid/view/animation/DecelerateInterpolator;-><init>()V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2, v3}, Landroid/animation/ValueAnimator;->setInterpolator(Landroid/animation/TimeInterpolator;)V

    .line 56
    .line 57
    .line 58
    new-instance v3, Lcom/dsh/mobile/g;

    .line 59
    .line 60
    invoke-direct {v3, p1, p0}, Lcom/dsh/mobile/g;-><init>(Lcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p2, v3}, Landroid/animation/ValueAnimator;->addUpdateListener(Landroid/animation/ValueAnimator$AnimatorUpdateListener;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {p2}, Landroid/animation/ValueAnimator;->start()V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p1, p2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setAnimator(Landroid/animation/ValueAnimator;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    if-nez p2, :cond_2

    .line 77
    .line 78
    invoke-direct {p0, p1, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 79
    .line 80
    .line 81
    :cond_2
    return-void
.end method

.method private static final applyNow$lambda$0$0(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/animation/ValueAnimator;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Landroid/animation/ValueAnimator;->getAnimatedValue()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p2, Ljava/lang/Float;

    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    float-to-double v0, p2

    .line 18
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final attach$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;DLcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    double-to-int p1, p1

    .line 2
    const/4 p2, 0x0

    .line 3
    invoke-direct {p0, p1, p3, p2}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady(ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final attachWhenReady(ILcom/facebook/react/bridge/ReadableMap;I)V
    .locals 4

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->viewOf(I)Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    const/16 v0, 0x10

    .line 8
    .line 9
    if-ge p3, v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->handler:Landroid/os/Handler;

    .line 12
    .line 13
    new-instance v1, Lkc;

    .line 14
    .line 15
    invoke-direct {v1, p0, p1, p2, p3}, Lkc;-><init>(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 16
    .line 17
    .line 18
    const-wide/16 p0, 0x20

    .line 19
    .line 20
    invoke-virtual {v0, v1, p0, p1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    const-string p2, "attach \u653e\u5f03\uff1a\u62ff\u4e0d\u5230\u89c6\u56fe tag="

    .line 25
    .line 26
    invoke-static {p1, p2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->note(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->detach(I)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    move-result-object p3

    .line 41
    invoke-virtual {p3}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p3

    .line 45
    const-string v1, "mode"

    .line 46
    .line 47
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    new-instance v2, Ljava/lang/StringBuilder;

    .line 52
    .line 53
    const-string v3, "attach tag="

    .line 54
    .line 55
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string v3, " view="

    .line 62
    .line 63
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string p3, " mode="

    .line 70
    .line 71
    invoke-virtual {v2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p3

    .line 81
    invoke-direct {p0, p3}, Lcom/dsh/mobile/KeyboardDockModule;->note(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    new-instance p3, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 85
    .line 86
    invoke-direct {p3, p0, p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;-><init>(Lcom/dsh/mobile/KeyboardDockModule;I)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p3, p2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->readConfig(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 90
    .line 91
    .line 92
    iget-object p2, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 93
    .line 94
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    invoke-interface {p2, v1, p3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    invoke-direct {p0, p3}, Lcom/dsh/mobile/KeyboardDockModule;->keyboardAnimationCallback(Lcom/dsh/mobile/KeyboardDockModule$Dock;)Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;

    .line 102
    .line 103
    .line 104
    move-result-object p2

    .line 105
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 106
    .line 107
    invoke-static {v0, p2}, Lla3;->a(Landroid/view/View;Lea3;)V

    .line 108
    .line 109
    .line 110
    new-instance p2, Lcom/dsh/mobile/e;

    .line 111
    .line 112
    invoke-direct {p2, p3, p0}, Lcom/dsh/mobile/e;-><init>(Lcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 113
    .line 114
    .line 115
    invoke-static {v0, p2}, Ln63;->c(Landroid/view/View;Lty1;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {p3}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p2

    .line 122
    const-string v1, "anchor"

    .line 123
    .line 124
    invoke-static {p2, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    move-result p2

    .line 128
    if-eqz p2, :cond_2

    .line 129
    .line 130
    new-instance p2, Lcom/dsh/mobile/f;

    .line 131
    .line 132
    invoke-direct {p2, p1, p3, p0}, Lcom/dsh/mobile/f;-><init>(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, p2}, Landroid/view/View;->addOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {p3, p2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setLayoutListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 139
    .line 140
    .line 141
    :cond_2
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    if-eqz p1, :cond_3

    .line 146
    .line 147
    const/4 p1, 0x0

    .line 148
    invoke-direct {p0, p3, p1}, Lcom/dsh/mobile/KeyboardDockModule;->applyNow(Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V

    .line 149
    .line 150
    .line 151
    :cond_3
    invoke-virtual {v0}, Landroid/view/View;->requestApplyInsets()V

    .line 152
    .line 153
    .line 154
    const-string p1, "insets"

    .line 155
    .line 156
    const/4 p2, 0x1

    .line 157
    invoke-direct {p0, p3, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;Z)V

    .line 158
    .line 159
    .line 160
    return-void
.end method

.method private static final attachWhenReady$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V
    .locals 0

    .line 1
    add-int/lit8 p3, p3, 0x1

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady(ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private static final attachWhenReady$lambda$2(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/view/View;Lhb3;)Lhb3;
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
    invoke-direct {p0, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->keyboardHeightOf(Landroid/view/View;Lhb3;)D

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->track(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 12
    .line 13
    .line 14
    invoke-static {p2, p3}, Lu63;->j(Landroid/view/View;Lhb3;)Lhb3;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method private static final attachWhenReady$lambda$3(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;IIIIIIII)V
    .locals 17

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move/from16 v2, p5

    .line 6
    .line 7
    move/from16 v3, p9

    .line 8
    .line 9
    sget-object v4, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 10
    .line 11
    move/from16 v5, p0

    .line 12
    .line 13
    int-to-double v5, v5

    .line 14
    sub-int v7, p7, v2

    .line 15
    .line 16
    int-to-double v7, v7

    .line 17
    sub-int v9, p6, p4

    .line 18
    .line 19
    sub-int v10, p11, v3

    .line 20
    .line 21
    const-string v11, " top="

    .line 22
    .line 23
    const-string v12, " oldTop="

    .line 24
    .line 25
    const-string v13, "width="

    .line 26
    .line 27
    invoke-static {v13, v11, v9, v2, v12}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v3, " oldHeight="

    .line 35
    .line 36
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2, v10}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v12

    .line 46
    const/16 v15, 0x58

    .line 47
    .line 48
    const/16 v16, 0x0

    .line 49
    .line 50
    const-string v3, "native:composer:layout"

    .line 51
    .line 52
    move-object v2, v4

    .line 53
    move-wide v4, v5

    .line 54
    move-wide v6, v7

    .line 55
    const-wide/16 v8, 0x0

    .line 56
    .line 57
    const-wide/16 v10, 0x0

    .line 58
    .line 59
    const-wide/16 v13, 0x0

    .line 60
    .line 61
    invoke-static/range {v2 .. v16}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getAnimator()Landroid/animation/ValueAnimator;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    if-eqz v2, :cond_0

    .line 69
    .line 70
    invoke-virtual {v2}, Landroid/animation/ValueAnimator;->cancel()V

    .line 71
    .line 72
    .line 73
    :cond_0
    invoke-direct {v1, v0}, Lcom/dsh/mobile/KeyboardDockModule;->liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 74
    .line 75
    .line 76
    move-result-wide v2

    .line 77
    invoke-direct {v1, v0, v2, v3}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method public static synthetic b(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->update$lambda$0(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/animation/ValueAnimator;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->applyNow$lambda$0$0(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/animation/ValueAnimator;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;IIIIIIII)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p11}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady$lambda$3(ILcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;IIIIIIII)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final density(Landroid/view/View;)D
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    iget p0, p0, Landroid/util/DisplayMetrics;->density:F

    .line 10
    .line 11
    float-to-double p0, p0

    .line 12
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 13
    .line 14
    cmpg-double v2, p0, v0

    .line 15
    .line 16
    if-gez v2, :cond_0

    .line 17
    .line 18
    return-wide v0

    .line 19
    :cond_0
    return-wide p0
.end method

.method private final detach(I)V
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getAnimator()Landroid/animation/ValueAnimator;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->cancel()V

    .line 22
    .line 23
    .line 24
    :cond_0
    invoke-virtual {p0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    if-nez p1, :cond_2

    .line 29
    .line 30
    :cond_1
    return-void

    .line 31
    :cond_2
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 32
    .line 33
    const/4 v0, 0x0

    .line 34
    invoke-static {p1, v0}, Lla3;->a(Landroid/view/View;Lea3;)V

    .line 35
    .line 36
    .line 37
    invoke-static {p1, v0}, Ln63;->c(Landroid/view/View;Lty1;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getLayoutListener()Landroid/view/View$OnLayoutChangeListener;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    if-eqz v1, :cond_3

    .line 45
    .line 46
    invoke-virtual {p1, v1}, Landroid/view/View;->removeOnLayoutChangeListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 47
    .line 48
    .line 49
    :cond_3
    invoke-virtual {p0, v0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setLayoutListener(Landroid/view/View$OnLayoutChangeListener;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method private static final detach$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;D)V
    .locals 0

    .line 1
    double-to-int p1, p1

    .line 2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->detach(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public static synthetic e(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-static {p2, p0, p1, p3}, Lcom/dsh/mobile/KeyboardDockModule;->attach$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;DLcom/facebook/react/bridge/ReadableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/view/View;Lhb3;)Lhb3;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady$lambda$2(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Landroid/view/View;Lhb3;)Lhb3;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final forceClosed(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getAnimator()Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 8
    .line 9
    .line 10
    :cond_0
    const-wide/16 v0, 0x0

    .line 11
    .line 12
    invoke-virtual {p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setHeight(D)V

    .line 13
    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    invoke-virtual {p1, v0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setKeyboardOpen(Z)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 24
    .line 25
    .line 26
    const/4 v6, 0x4

    .line 27
    const/4 v7, 0x0

    .line 28
    const/4 v5, 0x0

    .line 29
    move-object v2, p0

    .line 30
    move-object v3, p1

    .line 31
    move-object v4, p2

    .line 32
    invoke-static/range {v2 .. v7}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public static synthetic g(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/KeyboardDockModule;->onHostResume$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->scheduleRecheck$lambda$0$0(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic j(Lcom/dsh/mobile/KeyboardDockModule;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->detach$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->scheduleRecheck$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final keyboardAnimationCallback(Lcom/dsh/mobile/KeyboardDockModule$Dock;)Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;

    .line 2
    .line 3
    invoke-direct {v0, p1, p0}, Lcom/dsh/mobile/KeyboardDockModule$keyboardAnimationCallback$1;-><init>(Lcom/dsh/mobile/KeyboardDockModule$Dock;Lcom/dsh/mobile/KeyboardDockModule;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private final keyboardHeightOf(Landroid/view/View;Lhb3;)D
    .locals 2

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    sget-object p2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 4
    .line 5
    invoke-static {p1}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 6
    .line 7
    .line 8
    move-result-object p2

    .line 9
    if-nez p2, :cond_0

    .line 10
    .line 11
    const-wide/16 p0, 0x0

    .line 12
    .line 13
    return-wide p0

    .line 14
    :cond_0
    const/16 v0, 0x8

    .line 15
    .line 16
    iget-object p2, p2, Lhb3;->a:Ldb3;

    .line 17
    .line 18
    invoke-virtual {p2, v0}, Ldb3;->h(I)Lhf1;

    .line 19
    .line 20
    .line 21
    move-result-object p2

    .line 22
    iget p2, p2, Lhf1;->d:I

    .line 23
    .line 24
    if-gez p2, :cond_1

    .line 25
    .line 26
    const/4 p2, 0x0

    .line 27
    :cond_1
    int-to-double v0, p2

    .line 28
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->density(Landroid/view/View;)D

    .line 29
    .line 30
    .line 31
    move-result-wide p0

    .line 32
    div-double/2addr v0, p0

    .line 33
    return-wide v0
.end method

.method public static synthetic keyboardHeightOf$default(Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;Lhb3;ILjava/lang/Object;)D
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/KeyboardDockModule;->keyboardHeightOf(Landroid/view/View;Lhb3;)D

    .line 7
    .line 8
    .line 9
    move-result-wide p0

    .line 10
    return-wide p0
.end method

.method private final liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getPaused()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string v0, "anchor"

    .line 12
    .line 13
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    const-wide/16 v1, 0x0

    .line 18
    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const-string v3, "counter"

    .line 26
    .line 27
    invoke-static {p0, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-nez p0, :cond_0

    .line 32
    .line 33
    return-wide v1

    .line 34
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-eqz p0, :cond_1

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getClosedInset()D

    .line 45
    .line 46
    .line 47
    move-result-wide p0

    .line 48
    neg-double p0, p0

    .line 49
    return-wide p0

    .line 50
    :cond_1
    return-wide v1

    .line 51
    :cond_2
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->liftOfActive(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 52
    .line 53
    .line 54
    move-result-wide p0

    .line 55
    return-wide p0
.end method

.method private final liftOfActive(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D
    .locals 8

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const-wide/16 v2, 0x0

    .line 10
    .line 11
    sparse-switch v1, :sswitch_data_0

    .line 12
    .line 13
    .line 14
    goto :goto_0

    .line 15
    :sswitch_0
    const-string p0, "counter"

    .line 16
    .line 17
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_2

    .line 22
    .line 23
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getClosedInset()D

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 28
    .line 29
    .line 30
    move-result-wide v4

    .line 31
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getGap()D

    .line 32
    .line 33
    .line 34
    move-result-wide v6

    .line 35
    add-double/2addr v4, v6

    .line 36
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getCovered()D

    .line 37
    .line 38
    .line 39
    move-result-wide v6

    .line 40
    sub-double/2addr v4, v6

    .line 41
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 42
    .line 43
    .line 44
    move-result-wide v0

    .line 45
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getClosedInset()D

    .line 46
    .line 47
    .line 48
    move-result-wide p0

    .line 49
    sub-double/2addr v0, p0

    .line 50
    cmpg-double p0, v0, v2

    .line 51
    .line 52
    if-gez p0, :cond_0

    .line 53
    .line 54
    return-wide v2

    .line 55
    :cond_0
    return-wide v0

    .line 56
    :sswitch_1
    const-string p0, "sink"

    .line 57
    .line 58
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    if-eqz p0, :cond_2

    .line 63
    .line 64
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getGap()D

    .line 65
    .line 66
    .line 67
    move-result-wide v0

    .line 68
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 69
    .line 70
    .line 71
    move-result-wide p0

    .line 72
    invoke-static {v0, v1, p0, p1}, Ljava/lang/Math;->min(DD)D

    .line 73
    .line 74
    .line 75
    move-result-wide p0

    .line 76
    return-wide p0

    .line 77
    :sswitch_2
    const-string p0, "list"

    .line 78
    .line 79
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    if-eqz p0, :cond_2

    .line 84
    .line 85
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getLatched()Z

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    if-nez p0, :cond_1

    .line 90
    .line 91
    return-wide v2

    .line 92
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 93
    .line 94
    .line 95
    move-result-wide v0

    .line 96
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getGap()D

    .line 97
    .line 98
    .line 99
    move-result-wide v4

    .line 100
    add-double/2addr v0, v4

    .line 101
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getCovered()D

    .line 102
    .line 103
    .line 104
    move-result-wide v4

    .line 105
    sub-double/2addr v0, v4

    .line 106
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getClosedInset()D

    .line 107
    .line 108
    .line 109
    move-result-wide p0

    .line 110
    sub-double/2addr v0, p0

    .line 111
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->max(DD)D

    .line 112
    .line 113
    .line 114
    move-result-wide p0

    .line 115
    neg-double p0, p0

    .line 116
    return-wide p0

    .line 117
    :sswitch_3
    const-string v1, "anchor"

    .line 118
    .line 119
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    move-result v0

    .line 123
    if-nez v0, :cond_3

    .line 124
    .line 125
    :cond_2
    :goto_0
    return-wide v2

    .line 126
    :cond_3
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->anchorLayoutDp(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 127
    .line 128
    .line 129
    move-result-wide v0

    .line 130
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getClosedInset()D

    .line 131
    .line 132
    .line 133
    move-result-wide v2

    .line 134
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 135
    .line 136
    .line 137
    move-result-wide v4

    .line 138
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getGap()D

    .line 139
    .line 140
    .line 141
    move-result-wide v6

    .line 142
    add-double/2addr v4, v6

    .line 143
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getCovered()D

    .line 144
    .line 145
    .line 146
    move-result-wide p0

    .line 147
    sub-double/2addr v4, p0

    .line 148
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 149
    .line 150
    .line 151
    move-result-wide p0

    .line 152
    sub-double/2addr v0, p0

    .line 153
    return-wide v0

    .line 154
    nop

    .line 155
    :sswitch_data_0
    .sparse-switch
        -0x543d3d4b -> :sswitch_3
        0x32b09e -> :sswitch_2
        0x35de93 -> :sswitch_1
        0x391755fc -> :sswitch_0
    .end sparse-switch
.end method

.method private final note(Ljava/lang/String;)V
    .locals 0

    .line 1
    return-void
.end method

.method private static final onHostPause$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const-string v2, "insets"

    .line 30
    .line 31
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->forceClosed(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    return-void
.end method

.method private static final onHostResume$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 25
    .line 26
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    if-eqz v2, :cond_0

    .line 31
    .line 32
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 33
    .line 34
    invoke-virtual {v2}, Landroid/view/View;->requestApplyInsets()V

    .line 35
    .line 36
    .line 37
    :cond_0
    const-string v2, "resume"

    .line 38
    .line 39
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->recheck(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    return-void
.end method

.method private final publishSettled(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;Z)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getPaused()Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-eqz v2, :cond_0

    .line 10
    .line 11
    const-wide/16 v2, 0x0

    .line 12
    .line 13
    :goto_0
    move-wide v8, v2

    .line 14
    goto :goto_1

    .line 15
    :cond_0
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 16
    .line 17
    .line 18
    move-result-wide v2

    .line 19
    goto :goto_0

    .line 20
    :goto_1
    if-nez p3, :cond_1

    .line 21
    .line 22
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getPublished()D

    .line 23
    .line 24
    .line 25
    move-result-wide v2

    .line 26
    sub-double v2, v8, v2

    .line 27
    .line 28
    invoke-static {v2, v3}, Ljava/lang/Math;->abs(D)D

    .line 29
    .line 30
    .line 31
    move-result-wide v2

    .line 32
    const-wide/high16 v4, 0x3fe0000000000000L    # 0.5

    .line 33
    .line 34
    cmpg-double v2, v2, v4

    .line 35
    .line 36
    if-ltz v2, :cond_2

    .line 37
    .line 38
    :cond_1
    move-object/from16 v2, p1

    .line 39
    .line 40
    invoke-virtual {v2, v8, v9}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setPublished(D)V

    .line 41
    .line 42
    .line 43
    sget-object v4, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 44
    .line 45
    invoke-virtual {v2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getId()I

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    int-to-double v6, v3

    .line 50
    invoke-virtual {v2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    const-string v3, "mode="

    .line 55
    .line 56
    const-string v5, " reason="

    .line 57
    .line 58
    invoke-static {v3, v2, v5, v1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v14

    .line 62
    const/16 v17, 0x58

    .line 63
    .line 64
    const/16 v18, 0x0

    .line 65
    .line 66
    const-string v5, "native:keyboard:settled"

    .line 67
    .line 68
    const-wide/16 v10, 0x0

    .line 69
    .line 70
    const-wide/16 v12, 0x0

    .line 71
    .line 72
    const-wide/16 v15, 0x0

    .line 73
    .line 74
    invoke-static/range {v4 .. v18}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    iget-object v2, v0, Lcom/dsh/mobile/KeyboardDockModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 78
    .line 79
    invoke-virtual {v2}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    if-nez v2, :cond_3

    .line 84
    .line 85
    :cond_2
    return-void

    .line 86
    :cond_3
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 87
    .line 88
    .line 89
    move-result-object v2

    .line 90
    const-string v3, "height"

    .line 91
    .line 92
    invoke-interface {v2, v3, v8, v9}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 93
    .line 94
    .line 95
    const-string v3, "reason"

    .line 96
    .line 97
    invoke-interface {v2, v3, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    iget-object v0, v0, Lcom/dsh/mobile/KeyboardDockModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 101
    .line 102
    const-class v1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 103
    .line 104
    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    check-cast v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 109
    .line 110
    const-string v1, "dsh.keyboardDock.settled"

    .line 111
    .line 112
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 113
    .line 114
    .line 115
    return-void
.end method

.method public static synthetic publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final recheck(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    const/4 v1, 0x2

    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-static {p0, v0, v2, v1, v2}, Lcom/dsh/mobile/KeyboardDockModule;->keyboardHeightOf$default(Lcom/dsh/mobile/KeyboardDockModule;Landroid/view/View;Lhb3;ILjava/lang/Object;)D

    .line 10
    .line 11
    .line 12
    move-result-wide v0

    .line 13
    const-wide/16 v2, 0x0

    .line 14
    .line 15
    cmpl-double v4, v0, v2

    .line 16
    .line 17
    if-lez v4, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 20
    .line 21
    .line 22
    move-result-wide v2

    .line 23
    sub-double v2, v0, v2

    .line 24
    .line 25
    invoke-static {v2, v3}, Ljava/lang/Math;->abs(D)D

    .line 26
    .line 27
    .line 28
    move-result-wide v2

    .line 29
    const-wide/high16 v4, 0x3fe0000000000000L    # 0.5

    .line 30
    .line 31
    cmpl-double v2, v2, v4

    .line 32
    .line 33
    if-lez v2, :cond_1

    .line 34
    .line 35
    invoke-virtual {p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setHeight(D)V

    .line 36
    .line 37
    .line 38
    const/4 v0, 0x1

    .line 39
    invoke-virtual {p1, v0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setKeyboardOpen(Z)V

    .line 40
    .line 41
    .line 42
    invoke-direct {p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 43
    .line 44
    .line 45
    move-result-wide v0

    .line 46
    invoke-direct {p0, p1, v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 47
    .line 48
    .line 49
    const/4 v6, 0x4

    .line 50
    const/4 v7, 0x0

    .line 51
    const/4 v5, 0x0

    .line 52
    move-object v2, p0

    .line 53
    move-object v3, p1

    .line 54
    move-object v4, p2

    .line 55
    invoke-static/range {v2 .. v7}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :cond_0
    move-object v4, p2

    .line 60
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 61
    .line 62
    .line 63
    move-result-wide v0

    .line 64
    cmpl-double p2, v0, v2

    .line 65
    .line 66
    if-gtz p2, :cond_2

    .line 67
    .line 68
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getKeyboardOpen()Z

    .line 69
    .line 70
    .line 71
    move-result p2

    .line 72
    if-nez p2, :cond_2

    .line 73
    .line 74
    :cond_1
    return-void

    .line 75
    :cond_2
    const-string p2, "recheck("

    .line 76
    .line 77
    const-string v0, ")\uff1a\u7cfb\u7edf\u8bf4\u952e\u76d8\u6ca1\u4e86\uff0c\u6309\u6536\u8d77\u843d\u4f4d"

    .line 78
    .line 79
    invoke-static {p2, v4, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    invoke-direct {p0, p2}, Lcom/dsh/mobile/KeyboardDockModule;->note(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-direct {p0, p1, v4}, Lcom/dsh/mobile/KeyboardDockModule;->forceClosed(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    return-void
.end method

.method private final scheduleRecheck(Ljava/lang/String;)V
    .locals 2

    .line 1
    new-instance v0, Lvj1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lvj1;-><init>(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private static final scheduleRecheck$lambda$0(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lvj1;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, p1, v2}, Lvj1;-><init>(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    const-wide/16 p0, 0x78

    .line 10
    .line 11
    invoke-virtual {v0, v1, p0, p1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private static final scheduleRecheck$lambda$0$0(Lcom/dsh/mobile/KeyboardDockModule;Ljava/lang/String;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 25
    .line 26
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    if-eqz v2, :cond_0

    .line 31
    .line 32
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 33
    .line 34
    invoke-virtual {v2}, Landroid/view/View;->requestApplyInsets()V

    .line 35
    .line 36
    .line 37
    :cond_0
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/KeyboardDockModule;->recheck(Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method

.method private final track(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getHeight()D

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    sub-double v0, p2, v0

    .line 6
    .line 7
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    const-wide/high16 v2, 0x4038000000000000L    # 24.0

    .line 12
    .line 13
    cmpl-double v0, v0, v2

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    const/4 v2, 0x1

    .line 17
    if-lez v0, :cond_0

    .line 18
    .line 19
    move v0, v2

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move v0, v1

    .line 22
    :goto_0
    const-wide/16 v3, 0x0

    .line 23
    .line 24
    cmpl-double v5, p2, v3

    .line 25
    .line 26
    if-lez v5, :cond_1

    .line 27
    .line 28
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getKeyboardOpen()Z

    .line 29
    .line 30
    .line 31
    move-result v5

    .line 32
    if-nez v5, :cond_1

    .line 33
    .line 34
    invoke-virtual {p1, v2}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setKeyboardOpen(Z)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getFollow()Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    invoke-virtual {p1, v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setLatched(Z)V

    .line 42
    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_1
    cmpg-double v2, p2, v3

    .line 46
    .line 47
    if-gtz v2, :cond_2

    .line 48
    .line 49
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getKeyboardOpen()Z

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    if-eqz v2, :cond_2

    .line 54
    .line 55
    invoke-virtual {p1, v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setKeyboardOpen(Z)V

    .line 56
    .line 57
    .line 58
    :cond_2
    :goto_1
    invoke-virtual {p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setHeight(D)V

    .line 59
    .line 60
    .line 61
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/KeyboardDockModule;->applyNow(Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V

    .line 62
    .line 63
    .line 64
    cmpg-double p2, p2, v3

    .line 65
    .line 66
    if-gtz p2, :cond_3

    .line 67
    .line 68
    const/4 v4, 0x4

    .line 69
    const/4 v5, 0x0

    .line 70
    const-string v2, "insets"

    .line 71
    .line 72
    const/4 v3, 0x0

    .line 73
    move-object v0, p0

    .line 74
    move-object v1, p1

    .line 75
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    :cond_3
    return-void
.end method

.method private static final update$lambda$0(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6

    .line 1
    double-to-int p0, p0

    .line 2
    iget-object p1, p2, Lcom/dsh/mobile/KeyboardDockModule;->docks:Ljava/util/LinkedHashMap;

    .line 3
    .line 4
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p1, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    move-object v1, p1

    .line 13
    check-cast v1, Lcom/dsh/mobile/KeyboardDockModule$Dock;

    .line 14
    .line 15
    if-nez v1, :cond_0

    .line 16
    .line 17
    const/4 p1, 0x0

    .line 18
    invoke-direct {p2, p0, p3, p1}, Lcom/dsh/mobile/KeyboardDockModule;->attachWhenReady(ILcom/facebook/react/bridge/ReadableMap;I)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    invoke-virtual {v1, p3}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->readConfig(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getMode()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const-string p1, "list"

    .line 30
    .line 31
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getKeyboardOpen()Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-eqz p0, :cond_1

    .line 42
    .line 43
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getFollow()Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-eqz p0, :cond_1

    .line 48
    .line 49
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getLatched()Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    if-nez p0, :cond_1

    .line 54
    .line 55
    const/4 p0, 0x1

    .line 56
    invoke-virtual {v1, p0}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setLatched(Z)V

    .line 57
    .line 58
    .line 59
    invoke-direct {p2, v1, p0}, Lcom/dsh/mobile/KeyboardDockModule;->applyNow(Lcom/dsh/mobile/KeyboardDockModule$Dock;Z)V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_1
    invoke-virtual {v1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->getAnimator()Landroid/animation/ValueAnimator;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    if-eqz p0, :cond_2

    .line 68
    .line 69
    invoke-virtual {p0}, Landroid/animation/ValueAnimator;->cancel()V

    .line 70
    .line 71
    .line 72
    :cond_2
    invoke-direct {p2, v1}, Lcom/dsh/mobile/KeyboardDockModule;->liftOf(Lcom/dsh/mobile/KeyboardDockModule$Dock;)D

    .line 73
    .line 74
    .line 75
    move-result-wide p0

    .line 76
    invoke-direct {p2, v1, p0, p1}, Lcom/dsh/mobile/KeyboardDockModule;->writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V

    .line 77
    .line 78
    .line 79
    const/4 v4, 0x4

    .line 80
    const/4 v5, 0x0

    .line 81
    const-string v2, "insets"

    .line 82
    .line 83
    const/4 v3, 0x0

    .line 84
    move-object v0, p2

    .line 85
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/KeyboardDockModule;->publishSettled$default(Lcom/dsh/mobile/KeyboardDockModule;Lcom/dsh/mobile/KeyboardDockModule$Dock;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    return-void
.end method

.method private final viewOf(I)Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getUIManagerForReactTag(Lcom/facebook/react/bridge/ReactContext;I)Lcom/facebook/react/bridge/UIManager;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/UIManager;->resolveView(I)Landroid/view/View;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return-object p0
.end method

.method private final writeTranslation(Lcom/dsh/mobile/KeyboardDockModule$Dock;D)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->view()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p1, p2, p3}, Lcom/dsh/mobile/KeyboardDockModule$Dock;->setApplied(D)V

    .line 9
    .line 10
    .line 11
    invoke-direct {p0, v0}, Lcom/dsh/mobile/KeyboardDockModule;->density(Landroid/view/View;)D

    .line 12
    .line 13
    .line 14
    move-result-wide p0

    .line 15
    mul-double/2addr p2, p0

    .line 16
    double-to-float p0, p2

    .line 17
    invoke-virtual {v0, p0}, Landroid/view/View;->setTranslationY(F)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final attach(DLcom/facebook/react/bridge/ReadableMap;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lwj1;

    .line 5
    .line 6
    invoke-direct {v0, p0, p1, p2, p3}, Lwj1;-><init>(Lcom/dsh/mobile/KeyboardDockModule;DLcom/facebook/react/bridge/ReadableMap;)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final detach(D)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 53
    new-instance v0, Lo2;

    const/4 v1, 0x3

    invoke-direct {v0, p0, p1, p2, v1}, Lo2;-><init>(Ljava/lang/Object;DB)V

    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHKeyboardDock"

    .line 2
    .line 3
    return-object p0
.end method

.method public onHostDestroy()V
    .locals 0

    .line 1
    return-void
.end method

.method public onHostPause()V
    .locals 2

    .line 1
    new-instance v0, Lxj1;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, v1}, Lxj1;-><init>(Lcom/dsh/mobile/KeyboardDockModule;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onHostResume()V
    .locals 2

    .line 1
    new-instance v0, Lxj1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, v1}, Lxj1;-><init>(Lcom/dsh/mobile/KeyboardDockModule;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final onWindowFocusGained()V
    .locals 1

    .line 1
    const-string v0, "resume"

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/dsh/mobile/KeyboardDockModule;->scheduleRecheck(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onWindowFocusLost()V
    .locals 1

    .line 1
    const-string v0, "focus"

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/dsh/mobile/KeyboardDockModule;->scheduleRecheck(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final update(DLcom/facebook/react/bridge/ReadableMap;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lwj1;

    .line 5
    .line 6
    invoke-direct {v0, p1, p2, p0, p3}, Lwj1;-><init>(DLcom/dsh/mobile/KeyboardDockModule;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 7
    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method
