.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/gesturehandler/core/OnTouchEventListener;


# instance fields
.field private final reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private final reanimatedProxy:Lcom/swmansion/gesturehandler/ReanimatedProxy;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance p1, Lcom/swmansion/gesturehandler/ReanimatedProxy;

    .line 10
    .line 11
    invoke-direct {p1}, Lcom/swmansion/gesturehandler/ReanimatedProxy;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reanimatedProxy:Lcom/swmansion/gesturehandler/ReanimatedProxy;

    .line 15
    .line 16
    return-void
.end method

.method private final dispatchHandlerUpdateEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getTag()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ltz v0, :cond_2

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x4

    .line 12
    if-ne v0, v1, :cond_2

    .line 13
    .line 14
    sget-object v0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->INSTANCE:Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->findFactoryForHandler(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_2

    .line 21
    .line 22
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    const-string v2, "onGestureHandlerEvent"

    .line 27
    .line 28
    packed-switch v1, :pswitch_data_0

    .line 29
    .line 30
    .line 31
    goto :goto_1

    .line 32
    :pswitch_0
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getDispatchesAnimatedEvents()Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    if-eqz p0, :cond_0

    .line 37
    .line 38
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForAnimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getDispatchesReanimatedEvents()Z

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    if-eqz p0, :cond_1

    .line 46
    .line 47
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 51
    .line 52
    :goto_0
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 53
    .line 54
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    invoke-virtual {v1, p1, v2, v0, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getHostDetectorView()Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    if-eqz p1, :cond_2

    .line 71
    .line 72
    invoke-virtual {p1, p0}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :pswitch_1
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 77
    .line 78
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    invoke-virtual {v1, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;)Lcom/facebook/react/bridge/WritableMap;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    invoke-direct {p0, v2, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :pswitch_2
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 91
    .line 92
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    invoke-virtual {v1, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;)Lcom/facebook/react/bridge/WritableMap;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    invoke-direct {p0, v2, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :pswitch_3
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 105
    .line 106
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    sget-object v3, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForAnimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 115
    .line 116
    invoke-virtual {v1, p1, v2, v0, v3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForNativeAnimatedEvent(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;)V

    .line 121
    .line 122
    .line 123
    return-void

    .line 124
    :pswitch_4
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;

    .line 125
    .line 126
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 127
    .line 128
    .line 129
    move-result v2

    .line 130
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    sget-object v3, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 135
    .line 136
    invoke-virtual {v1, p1, v2, v0, v3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;

    .line 137
    .line 138
    .line 139
    move-result-object p1

    .line 140
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForReanimated(Lcom/facebook/react/uimanager/events/Event;)V

    .line 141
    .line 142
    .line 143
    :cond_2
    :goto_1
    return-void

    .line 144
    nop

    .line 145
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method private final dispatchStateChangeEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;II)V
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;II)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getTag()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ltz v0, :cond_1

    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->INSTANCE:Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerFactoryUtil;->findFactoryForHandler(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    const-string v2, "onGestureHandlerStateChange"

    .line 20
    .line 21
    packed-switch v1, :pswitch_data_0

    .line 22
    .line 23
    .line 24
    goto :goto_2

    .line 25
    :pswitch_0
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getDispatchesReanimatedEvents()Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 32
    .line 33
    :goto_0
    move-object v7, p0

    .line 34
    goto :goto_1

    .line 35
    :cond_0
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :goto_1
    sget-object v1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 39
    .line 40
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    move-object v2, p1

    .line 49
    move v3, p2

    .line 50
    move v4, p3

    .line 51
    invoke-virtual/range {v1 .. v7}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;IIILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    move-object v1, v2

    .line 56
    invoke-virtual {v1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getHostDetectorView()Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    if-eqz p1, :cond_1

    .line 61
    .line 62
    invoke-virtual {p1, p0}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 63
    .line 64
    .line 65
    :cond_1
    :goto_2
    return-void

    .line 66
    :pswitch_1
    move-object v1, p1

    .line 67
    move v3, p2

    .line 68
    move v4, p3

    .line 69
    sget-object p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 70
    .line 71
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 72
    .line 73
    .line 74
    move-result-object p2

    .line 75
    invoke-virtual {p1, p2, v3, v4}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;II)Lcom/facebook/react/bridge/WritableMap;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-direct {p0, v2, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :pswitch_2
    move-object v1, p1

    .line 84
    move v3, p2

    .line 85
    move v4, p3

    .line 86
    sget-object p1, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 87
    .line 88
    invoke-virtual {v0, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 89
    .line 90
    .line 91
    move-result-object p2

    .line 92
    invoke-virtual {p1, p2, v3, v4}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;II)Lcom/facebook/react/bridge/WritableMap;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    invoke-direct {p0, v2, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 97
    .line 98
    .line 99
    return-void

    .line 100
    :pswitch_3
    move-object v1, p1

    .line 101
    move v3, p2

    .line 102
    move v4, p3

    .line 103
    move-object p1, v0

    .line 104
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;

    .line 105
    .line 106
    move v2, v3

    .line 107
    move v3, v4

    .line 108
    invoke-virtual {v1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    invoke-virtual {p1, v1}, Lcom/swmansion/gesturehandler/core/GestureHandler$Factory;->createEventBuilder(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;

    .line 113
    .line 114
    .line 115
    move-result-object v5

    .line 116
    sget-object v6, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 117
    .line 118
    invoke-virtual/range {v0 .. v6}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;IIILcom/swmansion/gesturehandler/react/events/eventbuilders/GestureHandlerEventDataBuilder;Lcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerStateChangeEvent;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForReanimated(Lcom/facebook/react/uimanager/events/Event;)V

    .line 123
    .line 124
    .line 125
    return-void

    .line 126
    nop

    .line 127
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method private final dispatchTouchEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getTag()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ltz v0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x2

    .line 12
    const/4 v2, 0x4

    .line 13
    if-eq v0, v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eq v0, v2, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getState()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getView()Landroid/view/View;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    if-eqz v0, :cond_3

    .line 32
    .line 33
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    const/4 v1, 0x1

    .line 38
    if-eq v0, v1, :cond_5

    .line 39
    .line 40
    if-eq v0, v2, :cond_4

    .line 41
    .line 42
    const/4 p0, 0x5

    .line 43
    if-eq v0, p0, :cond_1

    .line 44
    .line 45
    const/4 p0, 0x6

    .line 46
    if-ne v0, p0, :cond_3

    .line 47
    .line 48
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getDispatchesReanimatedEvents()Z

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    if-eqz p0, :cond_2

    .line 53
    .line 54
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForReanimated:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    sget-object p0, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 58
    .line 59
    :goto_0
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

    .line 60
    .line 61
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    invoke-virtual {v0, p1, v1, p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getHostDetectorView()Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    if-eqz p1, :cond_3

    .line 74
    .line 75
    invoke-virtual {p1, p0}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;->dispatchEvent(Lcom/facebook/react/uimanager/events/Event;)V

    .line 76
    .line 77
    .line 78
    :cond_3
    return-void

    .line 79
    :cond_4
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

    .line 80
    .line 81
    invoke-virtual {v0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;->createEventData(Lcom/swmansion/gesturehandler/core/GestureHandler;)Lcom/facebook/react/bridge/WritableMap;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    const-string v0, "onGestureHandlerEvent"

    .line 86
    .line 87
    invoke-direct {p0, v0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :cond_5
    sget-object v0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;->Companion:Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;

    .line 92
    .line 93
    invoke-virtual {p1}, Lcom/swmansion/gesturehandler/core/GestureHandler;->getActionType()I

    .line 94
    .line 95
    .line 96
    move-result v1

    .line 97
    sget-object v2, Lcom/swmansion/gesturehandler/react/events/EventHandlerType;->ForJS:Lcom/swmansion/gesturehandler/react/events/EventHandlerType;

    .line 98
    .line 99
    invoke-virtual {v0, p1, v1, v2}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent$Companion;->obtain(Lcom/swmansion/gesturehandler/core/GestureHandler;ILcom/swmansion/gesturehandler/react/events/EventHandlerType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerTouchEvent;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->sendEventForReanimated(Lcom/facebook/react/uimanager/events/Event;)V

    .line 104
    .line 105
    .line 106
    return-void
.end method

.method private final sendEventForDeviceEvent(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/gesturehandler/react/ExtensionsKt;->getDeviceEventEmitter(Lcom/facebook/react/bridge/ReactContext;)Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private final sendEventForNativeAnimatedEvent(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEvent;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/swmansion/gesturehandler/ReactContextExtensionsKt;->dispatchEvent(Lcom/facebook/react/bridge/ReactContext;Lcom/facebook/react/uimanager/events/Event;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final sendEventForReanimated(Lcom/facebook/react/uimanager/events/Event;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/facebook/react/uimanager/events/Event<",
            "TT;>;>(TT;)V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reanimatedProxy:Lcom/swmansion/gesturehandler/ReanimatedProxy;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->reactApplicationContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    invoke-virtual {v0, p1, p0}, Lcom/swmansion/gesturehandler/ReanimatedProxy;->sendEvent(Lcom/facebook/react/uimanager/events/Event;Lcom/facebook/react/bridge/ReactContext;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onHandlerUpdate(Lcom/swmansion/gesturehandler/core/GestureHandler;Landroid/view/MotionEvent;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;",
            "Landroid/view/MotionEvent;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->dispatchHandlerUpdateEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onStateChange(Lcom/swmansion/gesturehandler/core/GestureHandler;II)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;II)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->dispatchStateChangeEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;II)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onTouchEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Lcom/swmansion/gesturehandler/core/GestureHandler;",
            ">(TT;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerEventDispatcher;->dispatchTouchEvent(Lcom/swmansion/gesturehandler/core/GestureHandler;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
