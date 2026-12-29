.class public final Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;
.super Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Factory"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/swmansion/gesturehandler/core/GestureHandler$Factory<",
        "Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory$Companion;

.field private static final KEY_MAX_DIST:Ljava/lang/String; = "maxDist"

.field private static final KEY_MIN_DURATION_MS:Ljava/lang/String; = "minDurationMs"

.field private static final KEY_NUMBER_OF_POINTERS:Ljava/lang/String; = "numberOfPointers"


# instance fields
.field private final name:Ljava/lang/String;

.field private final type:Ljava/lang/Class;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/Class<",
            "Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->Companion:Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;-><init>()V

    .line 2
    .line 3
    .line 4
    const-class v0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 7
    .line 8
    const-string v0, "LongPressGestureHandler"

    .line 9
    .line 10
    iput-object v0, p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->name:Ljava/lang/String;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public bridge synthetic create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/GestureHandler;
    .locals 0

    .line 10
    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    move-result-object p0

    return-object p0
.end method

.method public create(Landroid/content/Context;)Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public bridge synthetic createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
    .locals 0

    .line 10
    check-cast p1, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    invoke-virtual {p0, p1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;

    move-result-object p0

    return-object p0
.end method

.method public createEventBuilder(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/eventbuilders/LongPressGestureHandlerEventDataBuilder;-><init>(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getType()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->type:Ljava/lang/Class;

    .line 2
    .line 3
    return-object p0
.end method

.method public bridge synthetic updateConfig(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0

    .line 61
    check-cast p1, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler$Factory;->updateConfig(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public updateConfig(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-super {p0, p1, p2}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->updateConfig(Lcom/swmansion/gesturehandler/core/GestureHandler;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 8
    .line 9
    .line 10
    const-string p0, "minDurationMs"

    .line 11
    .line 12
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    int-to-long v0, p0

    .line 23
    invoke-virtual {p1, v0, v1}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;->setMinDurationMs(J)V

    .line 24
    .line 25
    .line 26
    :cond_0
    const-string p0, "maxDist"

    .line 27
    .line 28
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_1

    .line 33
    .line 34
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 35
    .line 36
    .line 37
    move-result-wide v0

    .line 38
    invoke-static {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;->access$setMaxDist$p(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;F)V

    .line 43
    .line 44
    .line 45
    :cond_1
    const-string p0, "numberOfPointers"

    .line 46
    .line 47
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-eqz v0, :cond_2

    .line 52
    .line 53
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    invoke-static {p1, p0}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;->access$setNumberOfPointersRequired$p(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;I)V

    .line 58
    .line 59
    .line 60
    :cond_2
    return-void
.end method
