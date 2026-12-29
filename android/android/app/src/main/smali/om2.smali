.class public final Lom2;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public final getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 0

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "topPress"

    .line 2
    .line 3
    return-object p0
.end method
