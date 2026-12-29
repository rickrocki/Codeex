.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

.field private static final EVENTS_POOL:Ls32;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ls32;"
        }
    .end annotation
.end field

.field public static final EVENT_NAME:Ljava/lang/String; = "onGestureHandlerEvent"

.field public static final NATIVE_ANIMATED_EVENT_NAME:Ljava/lang/String; = "topGestureHandlerEvent"

.field public static final NATIVE_DETECTOR_ANIMATED_EVENT_NAME:Ljava/lang/String; = "topGestureHandlerAnimatedEvent"

.field public static final REANIMATED_EVENT_NAME:Ljava/lang/String; = "onGestureHandlerReanimatedEvent"

.field private static final TOUCH_EVENTS_POOL_SIZE:I = 0x7


# instance fields
.field private actionType:I

.field private coalescingKey:S

.field private dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
            "*>;"
        }
    .end annotation
.end field

.field private eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 8
    .line 9
    new-instance v0, Ls32;

    .line 10
    .line 11
    const/4 v1, 0x7

    .line 12
    invoke-direct {v0, v1}, Ls32;-><init>(I)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->EVENTS_POOL:Ls32;

    .line 16
    .line 17
    return-void
.end method

.method private constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/events/Event;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->actionType:I

    .line 6
    .line 7
    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 8
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;-><init>()V

    return-void
.end method

.method public static final synthetic access$getEVENTS_POOL$cp()Ls32;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->EVENTS_POOL:Ls32;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->init(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final init(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;I",
            "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
            "TT;>;",
            "Lcom/swmansion/gesturehandler/react/events/EventHandlerType;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getViewForEvents()Landroid/view/View;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {v0}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {v0}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-virtual {p0, v1, v0}, Lcom/facebook/react/uimanager/events/Event;->init(II)V

    .line 14
    .line 15
    .line 16
    iput p2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->actionType:I

    .line 17
    .line 18
    iput-object p3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 19
    .line 20
    iput-object p4, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getEventCoalescingKey()S

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    iput-short p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->coalescingKey:S

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public canCoalesce()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    xor-int/lit8 p0, p0, 0x1

    .line 10
    .line 11
    return p0
.end method

.method public getCoalescingKey()S
    .locals 0

    .line 1
    iget-short p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->coalescingKey:S

    .line 2
    .line 3
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->createNativeEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;)Lcom/facebook/react/bridge/WritableMap;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :cond_0
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;)Lcom/facebook/react/bridge/WritableMap;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 10
    .line 11
    const-string v1, "onGestureHandlerEvent"

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    const-string v3, "eventHandlerType"

    .line 15
    .line 16
    if-eqz v0, :cond_4

    .line 17
    .line 18
    if-eqz p0, :cond_3

    .line 19
    .line 20
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForAnimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 21
    .line 22
    if-ne p0, v0, :cond_0

    .line 23
    .line 24
    const-string p0, "topGestureHandlerAnimatedEvent"

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    if-eqz p0, :cond_2

    .line 28
    .line 29
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 30
    .line 31
    if-ne p0, v0, :cond_1

    .line 32
    .line 33
    const-string p0, "onGestureHandlerReanimatedEvent"

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_1
    return-object v1

    .line 37
    :cond_2
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    throw v2

    .line 41
    :cond_3
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    throw v2

    .line 45
    :cond_4
    if-eqz p0, :cond_6

    .line 46
    .line 47
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForAnimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 48
    .line 49
    if-ne p0, v0, :cond_5

    .line 50
    .line 51
    const-string p0, "topGestureHandlerEvent"

    .line 52
    .line 53
    return-object p0

    .line 54
    :cond_5
    return-object v1

    .line 55
    :cond_6
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    throw v2
.end method

.method public onDispose()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->EVENTS_POOL:Ls32;

    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ls32;->c(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method
