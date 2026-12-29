.class public final Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;",
        ">;"
    }
.end annotation


# instance fields
.field private final mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

.field private final synchronous:Z

.field private final targetRectAsMap:Lcom/facebook/react/bridge/ReadableMap;

.field private final thresholdRectAsMap:Lcom/facebook/react/bridge/ReadableMap;


# direct methods
.method public constructor <init>(IILcom/facebook/react/views/virtual/VirtualViewMode;Landroid/graphics/Rect;Landroid/graphics/Rect;Z)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 11
    .line 12
    .line 13
    iput-object p3, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 14
    .line 15
    iput-boolean p6, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->synchronous:Z

    .line 16
    .line 17
    invoke-static {p4}, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEventKt;->access$toReadableMap(Landroid/graphics/Rect;)Lcom/facebook/react/bridge/ReadableMap;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    iput-object p1, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->targetRectAsMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 22
    .line 23
    invoke-static {p5}, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEventKt;->access$toReadableMap(Landroid/graphics/Rect;)Lcom/facebook/react/bridge/ReadableMap;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    iput-object p1, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->thresholdRectAsMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 28
    .line 29
    return-void
.end method


# virtual methods
.method public experimental_isSynchronous()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->synchronous:Z

    .line 2
    .line 3
    return p0
.end method

.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->mode:Lcom/facebook/react/views/virtual/VirtualViewMode;

    .line 6
    .line 7
    invoke-virtual {v1}, Lcom/facebook/react/views/virtual/VirtualViewMode;->getValue()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const-string v2, "mode"

    .line 12
    .line 13
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 14
    .line 15
    .line 16
    const-string v1, "targetRect"

    .line 17
    .line 18
    iget-object v2, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->targetRectAsMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 19
    .line 20
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 21
    .line 22
    .line 23
    const-string v1, "thresholdRect"

    .line 24
    .line 25
    iget-object p0, p0, Lcom/facebook/react/views/virtual/VirtualViewModeChangeEvent;->thresholdRectAsMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 26
    .line 27
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 28
    .line 29
    .line 30
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "modeChange"

    .line 2
    .line 3
    return-object p0
.end method
