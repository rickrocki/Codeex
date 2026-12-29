.class public final Lcom/facebook/react/devsupport/DevMenuConfiguration;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final devMenuEnabled:Z

.field private final keyboardShortcutsEnabled:Z

.field private final shakeGestureEnabled:Z


# direct methods
.method public constructor <init>()V
    .locals 6

    .line 25
    const/4 v4, 0x7

    const/4 v5, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/devsupport/DevMenuConfiguration;-><init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZZZ)V
    .locals 0

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    iput-boolean p1, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->devMenuEnabled:Z

    .line 23
    iput-boolean p2, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->shakeGestureEnabled:Z

    .line 24
    iput-boolean p3, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->keyboardShortcutsEnabled:Z

    return-void
.end method

.method public synthetic constructor <init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    move p2, v0

    .line 12
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 13
    .line 14
    if-eqz p4, :cond_2

    .line 15
    .line 16
    move p3, v0

    .line 17
    :cond_2
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/devsupport/DevMenuConfiguration;-><init>(ZZZ)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final getDevMenuEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->devMenuEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getKeyboardShortcutsEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->keyboardShortcutsEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getShakeGestureEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/DevMenuConfiguration;->shakeGestureEnabled:Z

    .line 2
    .line 3
    return p0
.end method
