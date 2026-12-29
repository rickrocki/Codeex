.class public final Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "onRequestCaretRectResult"


# instance fields
.field private final rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

.field private final requestId:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;->Companion:Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IIILcom/swmansion/enriched/markdown/input/model/CaretRect;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 5
    .line 6
    .line 7
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;->requestId:I

    .line 8
    .line 9
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;->rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "requestId"

    .line 6
    .line 7
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;->requestId:I

    .line 8
    .line 9
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/events/OnRequestCaretRectResultEvent;->rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 13
    .line 14
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->putInto(Lcom/facebook/react/bridge/WritableMap;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "onRequestCaretRectResult"

    .line 2
    .line 3
    return-object p0
.end method
