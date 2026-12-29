.class final Lcom/dsh/mobile/KeyboardDockModule$Dock;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/KeyboardDockModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "Dock"
.end annotation


# instance fields
.field private animator:Landroid/animation/ValueAnimator;

.field private applied:D

.field private cached:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private closedInset:D

.field private covered:D

.field private follow:Z

.field private gap:D

.field private height:D

.field private final id:I

.field private keyboardOpen:Z

.field private latched:Z

.field private layoutListener:Landroid/view/View$OnLayoutChangeListener;

.field private mode:Ljava/lang/String;

.field private paused:Z

.field private published:D

.field final synthetic this$0:Lcom/dsh/mobile/KeyboardDockModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/KeyboardDockModule;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iput p2, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->id:I

    .line 7
    .line 8
    const-string p1, "anchor"

    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->mode:Ljava/lang/String;

    .line 11
    .line 12
    const-wide/high16 p1, 0x4020000000000000L    # 8.0

    .line 13
    .line 14
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->gap:D

    .line 15
    .line 16
    const/4 p1, 0x1

    .line 17
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->follow:Z

    .line 18
    .line 19
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->latched:Z

    .line 20
    .line 21
    const-wide/high16 p1, -0x4010000000000000L    # -1.0

    .line 22
    .line 23
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->published:D

    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final getAnimator()Landroid/animation/ValueAnimator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->animator:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getApplied()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->applied:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getClosedInset()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->closedInset:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getCovered()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->covered:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getFollow()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->follow:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getGap()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->gap:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->id:I

    .line 2
    .line 3
    return p0
.end method

.method public final getKeyboardOpen()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->keyboardOpen:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLatched()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->latched:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLayoutListener()Landroid/view/View$OnLayoutChangeListener;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->layoutListener:Landroid/view/View$OnLayoutChangeListener;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->mode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPaused()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->paused:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPublished()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->published:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final readConfig(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "mode"

    .line 5
    .line 6
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    const-string v0, "anchor"

    .line 13
    .line 14
    :cond_0
    iput-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->mode:Ljava/lang/String;

    .line 15
    .line 16
    const-string v0, "closedInset"

    .line 17
    .line 18
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    const-wide/16 v2, 0x0

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 27
    .line 28
    .line 29
    move-result-wide v0

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    move-wide v0, v2

    .line 32
    :goto_0
    iput-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->closedInset:D

    .line 33
    .line 34
    const-string v0, "gap"

    .line 35
    .line 36
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 43
    .line 44
    .line 45
    move-result-wide v0

    .line 46
    goto :goto_1

    .line 47
    :cond_2
    const-wide/high16 v0, 0x4020000000000000L    # 8.0

    .line 48
    .line 49
    :goto_1
    iput-wide v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->gap:D

    .line 50
    .line 51
    const-string v0, "covered"

    .line 52
    .line 53
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-eqz v1, :cond_3

    .line 58
    .line 59
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 60
    .line 61
    .line 62
    move-result-wide v2

    .line 63
    :cond_3
    iput-wide v2, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->covered:D

    .line 64
    .line 65
    const-string v0, "follow"

    .line 66
    .line 67
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    const/4 v2, 0x1

    .line 72
    const/4 v3, 0x0

    .line 73
    if-eqz v1, :cond_4

    .line 74
    .line 75
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    if-nez v0, :cond_4

    .line 80
    .line 81
    move v0, v3

    .line 82
    goto :goto_2

    .line 83
    :cond_4
    move v0, v2

    .line 84
    :goto_2
    iput-boolean v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->follow:Z

    .line 85
    .line 86
    const-string v0, "paused"

    .line 87
    .line 88
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    if-eqz v1, :cond_5

    .line 93
    .line 94
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 95
    .line 96
    .line 97
    move-result p1

    .line 98
    if-nez p1, :cond_6

    .line 99
    .line 100
    :cond_5
    move v2, v3

    .line 101
    :cond_6
    iput-boolean v2, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->paused:Z

    .line 102
    .line 103
    return-void
.end method

.method public final setAnimator(Landroid/animation/ValueAnimator;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->animator:Landroid/animation/ValueAnimator;

    .line 2
    .line 3
    return-void
.end method

.method public final setApplied(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->applied:D

    .line 2
    .line 3
    return-void
.end method

.method public final setClosedInset(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->closedInset:D

    .line 2
    .line 3
    return-void
.end method

.method public final setCovered(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->covered:D

    .line 2
    .line 3
    return-void
.end method

.method public final setFollow(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->follow:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setGap(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->gap:D

    .line 2
    .line 3
    return-void
.end method

.method public final setHeight(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->height:D

    .line 2
    .line 3
    return-void
.end method

.method public final setKeyboardOpen(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->keyboardOpen:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setLatched(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->latched:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setLayoutListener(Landroid/view/View$OnLayoutChangeListener;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->layoutListener:Landroid/view/View$OnLayoutChangeListener;

    .line 2
    .line 3
    return-void
.end method

.method public final setMode(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->mode:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method public final setPaused(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->paused:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setPublished(D)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->published:D

    .line 2
    .line 3
    return-void
.end method

.method public final view()Landroid/view/View;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->cached:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Landroid/view/View;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->this$0:Lcom/dsh/mobile/KeyboardDockModule;

    .line 15
    .line 16
    iget v1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->id:I

    .line 17
    .line 18
    invoke-static {v0, v1}, Lcom/dsh/mobile/KeyboardDockModule;->access$viewOf(Lcom/dsh/mobile/KeyboardDockModule;I)Landroid/view/View;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    const/4 p0, 0x0

    .line 25
    return-object p0

    .line 26
    :cond_1
    new-instance v1, Ljava/lang/ref/WeakReference;

    .line 27
    .line 28
    invoke-direct {v1, v0}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    iput-object v1, p0, Lcom/dsh/mobile/KeyboardDockModule$Dock;->cached:Ljava/lang/ref/WeakReference;

    .line 32
    .line 33
    return-object v0
.end method
