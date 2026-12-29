.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

.field private static final EVENTS_POOL:Ls32;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ls32;"
        }
    .end annotation
.end field

.field public static final EVENT_NAME:Ljava/lang/String; = "onGestureHandlerEvent"

.field public static final EVENT_TOUCH_CANCEL:I = 0x4

.field public static final EVENT_TOUCH_DOWN:I = 0x1

.field public static final EVENT_TOUCH_MOVE:I = 0x2

.field public static final EVENT_TOUCH_UP:I = 0x3

.field public static final EVENT_UNDETERMINED:I = 0x0

.field public static final NATIVE_EVENT_NAME:Ljava/lang/String; = "onGestureHandlerTouchEvent"

.field public static final REANIMATED_EVENT_NAME:Ljava/lang/String; = "onGestureHandlerReanimatedTouchEvent"

.field private static final TOUCH_EVENTS_POOL_SIZE:I = 0x7


# instance fields
.field private actionType:I

.field private coalescingKey:S

.field private eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

.field private extraData:Lcom/facebook/react/bridge/WritableMap;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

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
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->EVENTS_POOL:Ls32;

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
    const/4 v0, 0x4

    .line 5
    iput v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->actionType:I

    .line 6
    .line 7
    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 8
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;-><init>()V

    return-void
.end method

.method public static final synthetic access$getEVENTS_POOL$cp()Ls32;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->EVENTS_POOL:Ls32;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->init(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/EventHandlerType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final init(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/EventHandlerType;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;I",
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
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/facebook/react/bridge/WritableMap;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->extraData:Lcom/facebook/react/bridge/WritableMap;

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getEventCoalescingKey()S

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    iput-short p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->coalescingKey:S

    .line 29
    .line 30
    iput p2, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->actionType:I

    .line 31
    .line 32
    iput-object p3, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 33
    .line 34
    return-void
.end method


# virtual methods
.method public canCoalesce()Z
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->actionType:I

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
    iget-short p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->coalescingKey:S

    .line 2
    .line 3
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->extraData:Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/core/GestureHandler;->Companion:Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->actionType:I

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Companion;->usesNativeOrVirtualDetector(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->eventHandlerType:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 16
    .line 17
    if-ne p0, v0, :cond_0

    .line 18
    .line 19
    const-string p0, "onGestureHandlerReanimatedTouchEvent"

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    const-string p0, "onGestureHandlerTouchEvent"

    .line 23
    .line 24
    return-object p0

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
    const-string p0, "onGestureHandlerEvent"

    .line 33
    .line 34
    return-object p0
.end method

.method public onDispose()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->extraData:Lcom/facebook/react/bridge/WritableMap;

    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->EVENTS_POOL:Ls32;

    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ls32;->c(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method
