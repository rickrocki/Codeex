.class public final Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;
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
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final obtain(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->access$getEVENTS_POOL$cp()Ls32;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Ls32;->d()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    check-cast p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;

    .line 19
    .line 20
    if-nez p0, :cond_0

    .line 21
    .line 22
    new-instance p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-direct {p0, v0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/core/NativeViewGestureHandler;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V

    .line 29
    .line 30
    .line 31
    return-object p0
.end method

.method public final obtain(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;
    .locals 1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    invoke-static {}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->access$getEVENTS_POOL$cp()Ls32;

    move-result-object p0

    invoke-virtual {p0}, Ls32;->d()Ljava/lang/Object;

    move-result-object p0

    check-cast p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;

    if-nez p0, :cond_0

    new-instance p0, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;

    const/4 v0, 0x0

    invoke-direct {p0, v0}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 33
    :cond_0
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;->access$init(Lcom/swmansion/gesturehandler/react/events/RNGestureHandlerButtonEvent;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$HoverSample;Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup$EventType;)V

    return-object p0
.end method
