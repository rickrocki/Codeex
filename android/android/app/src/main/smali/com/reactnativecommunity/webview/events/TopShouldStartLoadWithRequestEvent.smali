.class public final Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "topShouldStartLoadWithRequest"


# instance fields
.field private final mData:Lcom/facebook/react/bridge/WritableMap;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent;->Companion:Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(ILcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/uimanager/events/Event;-><init>(I)V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent;->mData:Lcom/facebook/react/bridge/WritableMap;

    .line 8
    .line 9
    const-string p0, "navigationType"

    .line 10
    .line 11
    const-string p1, "other"

    .line 12
    .line 13
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const-string p0, "isTopFrame"

    .line 17
    .line 18
    const/4 p1, 0x1

    .line 19
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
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

.method public dispatch(Lcom/facebook/react/uimanager/events/RCTEventEmitter;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/events/Event;->getViewTag()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const-string v1, "topShouldStartLoadWithRequest"

    .line 9
    .line 10
    iget-object p0, p0, Lcom/reactnativecommunity/webview/events/TopShouldStartLoadWithRequestEvent;->mData:Lcom/facebook/react/bridge/WritableMap;

    .line 11
    .line 12
    invoke-interface {p1, v0, v1, p0}, Lcom/facebook/react/uimanager/events/RCTEventEmitter;->receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public getCoalescingKey()S
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "topShouldStartLoadWithRequest"

    .line 2
    .line 3
    return-object p0
.end method
