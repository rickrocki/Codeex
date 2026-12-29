.class public interface abstract Lcom/facebook/react/uimanager/StateWrapper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/StateWrapper$UpdateMode;
    }
.end annotation


# virtual methods
.method public abstract destroyState()V
.end method

.method public abstract getStateData()Lcom/facebook/react/bridge/ReadableNativeMap;
.end method

.method public abstract getStateDataMapBuffer()Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;
.end method

.method public abstract updateState(Lcom/facebook/react/bridge/WritableMap;)V
.end method

.method public abstract updateState(Lcom/facebook/react/bridge/WritableMap;Lcom/facebook/react/uimanager/StateWrapper$UpdateMode;)V
    .annotation runtime Lcom/facebook/react/common/annotations/UnstableReactNativeAPI;
    .end annotation
.end method
