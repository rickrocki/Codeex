.class public final Lcom/swmansion/reanimated/nativeProxy/EventHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;


# instance fields
.field private final mHybridData:Lcom/facebook/jni/HybridData;

.field private nativeCallGuard:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field


# direct methods
.method private constructor <init>(Lcom/facebook/jni/HybridData;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lp2;

    .line 5
    .line 6
    const/16 v1, 0xe

    .line 7
    .line 8
    invoke-direct {v0, v1}, Lp2;-><init>(B)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->nativeCallGuard:Lkotlin/jvm/functions/Function1;

    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->mHybridData:Lcom/facebook/jni/HybridData;

    .line 14
    .line 15
    return-void
.end method

.method public static synthetic a(Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->nativeCallGuard$lambda$0(Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/reanimated/nativeProxy/EventHandler;Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->handle$lambda$0(Lcom/swmansion/reanimated/nativeProxy/EventHandler;Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final handle$lambda$0(Lcom/swmansion/reanimated/nativeProxy/EventHandler;Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->receiveEvent(Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final nativeCallGuard$lambda$0(Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method


# virtual methods
.method public final getNativeCallGuard$com_dsh_mobile_react_native_reanimated_release()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->nativeCallGuard:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final handle$com_dsh_mobile_react_native_reanimated_release(Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lcom/swmansion/reanimated/EventNamesKt;->resolveCustomEventName(Ljava/lang/String;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    iget-object p1, p0, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->nativeCallGuard:Lkotlin/jvm/functions/Function1;

    .line 9
    .line 10
    new-instance v0, Ltn0;

    .line 11
    .line 12
    move-object v1, p0

    .line 13
    move v3, p2

    .line 14
    move-object v4, p3

    .line 15
    move v5, p4

    .line 16
    invoke-direct/range {v0 .. v5}, Ltn0;-><init>(Lcom/swmansion/reanimated/nativeProxy/EventHandler;Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)V

    .line 17
    .line 18
    .line 19
    invoke-interface {p1, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public bridge receiveEvent(IILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 9
    invoke-super {p0, p1, p2, p3, p4}, Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;->receiveEvent(IILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    return-void
.end method

.method public receiveEvent(IILjava/lang/String;ZILcom/facebook/react/bridge/WritableMap;I)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p1, 0x1

    .line 5
    invoke-virtual {p0, p3, p2, p6, p1}, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->handle$com_dsh_mobile_react_native_reanimated_release(Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public bridge receiveEvent(IILjava/lang/String;ZILcom/facebook/react/bridge/WritableMap;IJ)V
    .locals 0

    .line 10
    invoke-super/range {p0 .. p9}, Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;->receiveEvent(IILjava/lang/String;ZILcom/facebook/react/bridge/WritableMap;IJ)V

    return-void
.end method

.method public bridge receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 11
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/events/RCTModernEventEmitter;->receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    return-void
.end method

.method public final native receiveEvent(Ljava/lang/String;ILcom/facebook/react/bridge/WritableMap;Z)V
.end method

.method public bridge receiveTouches(Ljava/lang/String;Lcom/facebook/react/bridge/WritableArray;Lcom/facebook/react/bridge/WritableArray;)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/events/RCTEventEmitter;->receiveTouches(Ljava/lang/String;Lcom/facebook/react/bridge/WritableArray;Lcom/facebook/react/bridge/WritableArray;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setNativeCallGuard$com_dsh_mobile_react_native_reanimated_release(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/reanimated/nativeProxy/EventHandler;->nativeCallGuard:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    return-void
.end method
