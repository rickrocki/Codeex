.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

.field private static final EVENTS_POOL:Ls32;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ls32;"
        }
    .end annotation
.end field

.field public static final EVENT_NAME:Ljava/lang/String; = "onGestureHandlerStateChange"

.field public static final REANIMATED_EVENT_NAME:Ljava/lang/String; = "onGestureHandlerReanimatedStateChange"

.field private static final TOUCH_EVENTS_POOL_SIZE:I = 0x7


# instance fields
.field private actionType:I

.field private dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder<",
            "*>;"
        }
    .end annotation
.end field

.field private eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

.field private newState:I

.field private oldState:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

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
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->EVENTS_POOL:Ls32;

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
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->actionType:I

    .line 6
    .line 7
    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 8
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;-><init>()V

    return-void
.end method

.method public static final synthetic access$getEVENTS_POOL$cp()Ls32;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->EVENTS_POOL:Ls32;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;Lcom/swmansion/gesturehandler/core/GestureHandler;IIILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p6}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->init(Lcom/swmansion/gesturehandler/core/GestureHandler;IIILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final init(Lcom/swmansion/gesturehandler/core/GestureHandler;IIILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;III",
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
    move-result-object p1

    .line 5
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    invoke-virtual {p0, v0, p1}, Lcom/facebook/react/uimanager/events/Event;->init(II)V

    .line 14
    .line 15
    .line 16
    iput-object p5, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 17
    .line 18
    iput p2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->newState:I

    .line 19
    .line 20
    iput p3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->oldState:I

    .line 21
    .line 22
    iput p4, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->actionType:I

    .line 23
    .line 24
    iput-object p6, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public canCoalesce()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public getCoalescingKey()S
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->newState:I

    .line 19
    .line 20
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->oldState:I

    .line 21
    .line 22
    invoke-virtual {v1, v0, v2, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->createNativeEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;II)Lcom/facebook/react/bridge/WritableMap;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :cond_0
    iget-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    iget v2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->newState:I

    .line 33
    .line 34
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->oldState:I

    .line 35
    .line 36
    invoke-virtual {v1, v0, v2, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;II)Lcom/facebook/react/bridge/WritableMap;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const-string v1, "onGestureHandlerStateChange"

    .line 10
    .line 11
    if-eqz v0, :cond_2

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 14
    .line 15
    if-eqz p0, :cond_1

    .line 16
    .line 17
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 18
    .line 19
    if-ne p0, v0, :cond_0

    .line 20
    .line 21
    const-string p0, "onGestureHandlerReanimatedStateChange"

    .line 22
    .line 23
    return-object p0

    .line 24
    :cond_0
    return-object v1

    .line 25
    :cond_1
    const-string p0, "eventHandlerType"

    .line 26
    .line 27
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    const/4 p0, 0x0

    .line 31
    throw p0

    .line 32
    :cond_2
    return-object v1
.end method

.method public onDispose()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->dataBuilder:Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->newState:I

    .line 6
    .line 7
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->oldState:I

    .line 8
    .line 9
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->EVENTS_POOL:Ls32;

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ls32;->c(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    return-void
.end method
