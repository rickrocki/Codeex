.class public final Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$handleHitSlopProperty(Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handleHitSlopProperty(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 7

    .line 1
    const-string p0, "hitSlop"

    .line 2
    .line 3
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    invoke-virtual {p1, p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->setHitSlop(Ljava/lang/Float;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    .line 19
    .line 20
    if-ne v0, v1, :cond_1

    .line 21
    .line 22
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 23
    .line 24
    .line 25
    move-result-wide v0

    .line 26
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-virtual {p1, p0}, Lcom/swmansion/gesturehandler/core/GestureHandler;->setHitSlop(Ljava/lang/Float;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    const/4 p2, 0x0

    .line 46
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    const/4 p2, 0x1

    .line 51
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    const/4 p2, 0x2

    .line 56
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    const/4 p2, 0x3

    .line 61
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 62
    .line 63
    .line 64
    move-result v4

    .line 65
    const/4 p2, 0x4

    .line 66
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 67
    .line 68
    .line 69
    move-result v5

    .line 70
    const/4 p2, 0x5

    .line 71
    invoke-static {p0, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory$Companion;->handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F

    .line 72
    .line 73
    .line 74
    move-result v6

    .line 75
    move-object v0, p1

    .line 76
    invoke-virtual/range {v0 .. v6}, Lcom/swmansion/gesturehandler/core/GestureHandler;->setHitSlop(FFFFFF)V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method private static final handleHitSlopProperty$edge(Lcom/facebook/react/bridge/ReadableArray;I)F
    .locals 1

    .line 1
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/ReadableArray;->isNull(I)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/high16 p0, 0x7fc00000    # Float.NaN

    .line 8
    .line 9
    return p0

    .line 10
    :cond_0
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 11
    .line 12
    .line 13
    move-result-wide p0

    .line 14
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method
