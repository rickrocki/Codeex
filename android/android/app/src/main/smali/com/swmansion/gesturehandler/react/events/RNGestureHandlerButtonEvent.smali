.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;,
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;,
        Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$WhenMappings;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;

.field private static final EVENTS_POOL:Ls32;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ls32;"
        }
    .end annotation
.end field

.field private static final ON_HOVER_IN_EVENT_NAME:Ljava/lang/String; = "onButtonHoverIn"

.field private static final ON_HOVER_OUT_EVENT_NAME:Ljava/lang/String; = "onButtonHoverOut"

.field private static final ON_INTERACTION_FINISHED_EVENT_NAME:Ljava/lang/String; = "onButtonInteractionFinished"

.field private static final ON_LONG_PRESS_EVENT_NAME:Ljava/lang/String; = "onButtonLongPress"

.field private static final ON_PRESS_EVENT_NAME:Ljava/lang/String; = "onButtonPress"

.field private static final ON_PRESS_IN_EVENT_NAME:Ljava/lang/String; = "onButtonPressIn"

.field private static final ON_PRESS_OUT_EVENT_NAME:Ljava/lang/String; = "onButtonPressOut"

.field private static final TOUCH_EVENTS_POOL_SIZE:I = 0x7


# instance fields
.field private eventData:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

.field private type:Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;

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
    sput-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->EVENTS_POOL:Ls32;

    .line 16
    .line 17
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Lcom/facebook/react/uimanager/events/Event;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getEVENTS_POOL$cp()Ls32;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->EVENTS_POOL:Ls32;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->init(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V
    .locals 0

    .line 5
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->init(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V

    return-void
.end method

.method private final init(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V
    .locals 12

    .line 1
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {p0, v0, v1}, Lcom/facebook/react/uimanager/events/Event;->init(II)V

    .line 10
    .line 11
    .line 12
    move-object v0, p3

    .line 13
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->type:Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;

    .line 14
    .line 15
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 16
    .line 17
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionX()F

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    float-to-double v1, v1

    .line 26
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastRelativePositionY()F

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    invoke-static {v3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    float-to-double v3, v3

    .line 35
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowX()F

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    invoke-static {v5}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 40
    .line 41
    .line 42
    move-result v5

    .line 43
    float-to-double v5, v5

    .line 44
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getLastPositionInWindowY()F

    .line 45
    .line 46
    .line 47
    move-result v7

    .line 48
    invoke-static {v7}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 49
    .line 50
    .line 51
    move-result v7

    .line 52
    float-to-double v7, v7

    .line 53
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getNumberOfPointers()I

    .line 54
    .line 55
    .line 56
    move-result v9

    .line 57
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getPointerType()I

    .line 58
    .line 59
    .line 60
    move-result v10

    .line 61
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/core/GestureHandler;->isWithinBounds()Z

    .line 62
    .line 63
    .line 64
    move-result v11

    .line 65
    invoke-direct/range {v0 .. v11}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;-><init>(DDDDIIZ)V

    .line 66
    .line 67
    .line 68
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->eventData:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 69
    .line 70
    return-void
.end method

.method private final init(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V
    .locals 12

    .line 71
    invoke-static {p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getSurfaceId(Landroid/view/View;)I

    move-result v0

    invoke-virtual {p1}, Landroid/view/View;->getId()I

    move-result v1

    invoke-virtual {p0, v0, v1}, Lcom/facebook/react/uimanager/events/Event;->init(II)V

    move-object v0, p3

    .line 72
    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->type:Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;

    .line 73
    new-instance v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 74
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getX()F

    move-result v1

    invoke-static {v1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    move-result v1

    float-to-double v1, v1

    .line 75
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getY()F

    move-result v3

    invoke-static {v3}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    move-result v3

    float-to-double v3, v3

    .line 76
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getAbsoluteX()F

    move-result v5

    invoke-static {v5}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    move-result v5

    float-to-double v5, v5

    .line 77
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getAbsoluteY()F

    move-result v7

    invoke-static {v7}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    move-result v7

    float-to-double v7, v7

    .line 78
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getPointerType()I

    move-result v10

    .line 79
    invoke-virtual {p2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;->getPointerInside()Z

    move-result v11

    const/4 v9, 0x1

    .line 80
    invoke-direct/range {v0 .. v11}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;-><init>(DDDDIIZ)V

    iput-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->eventData:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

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
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->eventData:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$ButtonEventData;->toWritableMap()Lcom/facebook/react/bridge/WritableMap;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    const-string p0, "eventData"

    .line 11
    .line 12
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    throw p0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->type:Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    aget v1, v1, v2

    .line 13
    .line 14
    packed-switch v1, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    throw v0

    .line 21
    :pswitch_0
    const-string p0, "onButtonInteractionFinished"

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_1
    const-string p0, "onButtonHoverOut"

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_2
    const-string p0, "onButtonHoverIn"

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_3
    const-string p0, "onButtonLongPress"

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_4
    const-string p0, "onButtonPressOut"

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_5
    const-string p0, "onButtonPressIn"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_6
    const-string p0, "onButtonPress"

    .line 40
    .line 41
    return-object p0

    .line 42
    :cond_0
    const-string p0, "type"

    .line 43
    .line 44
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    throw v0

    .line 48
    nop

    .line 49
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public onDispose()V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->EVENTS_POOL:Ls32;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Ls32;->c(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    return-void
.end method
