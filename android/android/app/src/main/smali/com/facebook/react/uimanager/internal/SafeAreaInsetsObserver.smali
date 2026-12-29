.class public final Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewTreeObserver$OnPreDrawListener;
.implements Landroid/view/View$OnAttachStateChangeListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;,
        Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;
    }
.end annotation


# static fields
.field private static final BOTTOM:I = 0x2

.field public static final Companion:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

.field private static final INSET_CHANGE_THRESHOLD_PX:F = 1.0f

.field private static final LEFT:I = 0x3

.field private static final MAX_AXIS_ALIGNMENT_ERROR_PX:F = 0.001f

.field private static final RIGHT:I = 0x1

.field private static final TOP:I


# instance fields
.field private final geometry:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;

.field private hasLastInsets:Z

.field private final insets:[F

.field private isListening:Z

.field private final lastInsets:[F

.field private final view:Landroid/view/View;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->Companion:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

    .line 8
    .line 9
    return-void
.end method

.method private constructor <init>(Landroid/view/View;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 5
    .line 6
    new-instance p1, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;

    .line 7
    .line 8
    invoke-direct {p1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->geometry:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;

    .line 12
    .line 13
    const/4 p1, 0x4

    .line 14
    new-array v0, p1, [F

    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 17
    .line 18
    new-array p1, p1, [F

    .line 19
    .line 20
    iput-object p1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->lastInsets:[F

    .line 21
    .line 22
    return-void
.end method

.method public synthetic constructor <init>(Landroid/view/View;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 23
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;-><init>(Landroid/view/View;)V

    return-void
.end method

.method public static final synthetic access$start(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->start()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$stop(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->stop()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final getSafeAreaInsets(Landroid/view/View;)Lhf1;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->Companion:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;->getSafeAreaInsets(Landroid/view/View;)Lhf1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final maybeEmit()V
    .locals 13

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->Companion:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->geometry:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 8
    .line 9
    invoke-static {v0, v1, v2, v3}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;->access$computeSafeAreaInsets(Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;Landroid/view/View;Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Geometry;[F)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    iput-boolean v1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->hasLastInsets:Z

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->hasLastInsets:Z

    .line 20
    .line 21
    const/4 v2, 0x1

    .line 22
    if-eqz v0, :cond_3

    .line 23
    .line 24
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    new-instance v3, Lof1;

    .line 30
    .line 31
    array-length v0, v0

    .line 32
    sub-int/2addr v0, v2

    .line 33
    invoke-direct {v3, v1, v0, v2}, Lmf1;-><init>(III)V

    .line 34
    .line 35
    .line 36
    instance-of v0, v3, Ljava/util/Collection;

    .line 37
    .line 38
    if-eqz v0, :cond_1

    .line 39
    .line 40
    move-object v0, v3

    .line 41
    check-cast v0, Ljava/util/Collection;

    .line 42
    .line 43
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-nez v0, :cond_4

    .line 48
    .line 49
    :cond_1
    invoke-virtual {v3}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    :cond_2
    move-object v3, v0

    .line 54
    check-cast v3, Lnf1;

    .line 55
    .line 56
    iget-boolean v4, v3, Lnf1;->Y:Z

    .line 57
    .line 58
    if-eqz v4, :cond_4

    .line 59
    .line 60
    invoke-virtual {v3}, Lnf1;->nextInt()I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    iget-object v4, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 65
    .line 66
    aget v4, v4, v3

    .line 67
    .line 68
    iget-object v5, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->lastInsets:[F

    .line 69
    .line 70
    aget v3, v5, v3

    .line 71
    .line 72
    sub-float/2addr v4, v3

    .line 73
    invoke-static {v4}, Ljava/lang/Math;->abs(F)F

    .line 74
    .line 75
    .line 76
    move-result v3

    .line 77
    const/high16 v4, 0x3f800000    # 1.0f

    .line 78
    .line 79
    cmpg-float v3, v3, v4

    .line 80
    .line 81
    if-lez v3, :cond_2

    .line 82
    .line 83
    :cond_3
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 84
    .line 85
    invoke-static {v0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getReactContext(Landroid/view/View;)Lcom/facebook/react/bridge/ReactContext;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    invoke-static {v0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getEventDispatcher(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    if-nez v0, :cond_5

    .line 94
    .line 95
    :cond_4
    return-void

    .line 96
    :cond_5
    iget-object v3, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 97
    .line 98
    iget-object v4, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->lastInsets:[F

    .line 99
    .line 100
    array-length v5, v3

    .line 101
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 102
    .line 103
    .line 104
    invoke-static {v3, v1, v4, v1, v5}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 105
    .line 106
    .line 107
    iput-boolean v2, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->hasLastInsets:Z

    .line 108
    .line 109
    new-instance v6, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;

    .line 110
    .line 111
    iget-object v3, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 112
    .line 113
    invoke-static {v3}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    iget-object v3, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 118
    .line 119
    invoke-virtual {v3}, Landroid/view/View;->getId()I

    .line 120
    .line 121
    .line 122
    move-result v8

    .line 123
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->insets:[F

    .line 124
    .line 125
    aget v9, p0, v1

    .line 126
    .line 127
    aget v10, p0, v2

    .line 128
    .line 129
    const/4 v1, 0x2

    .line 130
    aget v11, p0, v1

    .line 131
    .line 132
    const/4 v1, 0x3

    .line 133
    aget v12, p0, v1

    .line 134
    .line 135
    invoke-direct/range {v6 .. v12}, Lcom/facebook/react/uimanager/events/SafeAreaInsetsChangeEvent;-><init>(IIFFFF)V

    .line 136
    .line 137
    .line 138
    invoke-interface {v0, v6}, Lcom/facebook/react/uimanager/events/EventDispatcher;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 139
    .line 140
    .line 141
    return-void
.end method

.method public static final setEnabled(Landroid/view/View;Z)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->Companion:Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver$Companion;->setEnabled(Landroid/view/View;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final start()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Landroid/view/View;->addOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 15
    .line 16
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->onViewAttachedToWindow(Landroid/view/View;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method private final startListening()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->isListening:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->isListening:Z

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 9
    .line 10
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->addOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private final stop()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->stopListening()V

    .line 7
    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->hasLastInsets:Z

    .line 11
    .line 12
    return-void
.end method

.method private final stopListening()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->isListening:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->isListening:Z

    .line 7
    .line 8
    iget-object v0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 9
    .line 10
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0, p0}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method


# virtual methods
.method public onPreDraw()Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->maybeEmit()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public onViewAttachedToWindow(Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->startListening()V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->view:Landroid/view/View;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onViewDetachedFromWindow(Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->stopListening()V

    .line 5
    .line 6
    .line 7
    const/4 p1, 0x0

    .line 8
    iput-boolean p1, p0, Lcom/facebook/react/uimanager/internal/SafeAreaInsetsObserver;->hasLastInsets:Z

    .line 9
    .line 10
    return-void
.end method
