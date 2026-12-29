.class public final Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "onCaretRectChange"


# instance fields
.field private final rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;->Companion:Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILcom/swmansion/enriched/markdown/input/model/CaretRect;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 5
    .line 6
    .line 7
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;->rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public getEventData()Lcom/facebook/react/bridge/WritableMap;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/events/OnCaretRectChangeEvent;->rect:Lcom/swmansion/enriched/markdown/input/model/CaretRect;

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/model/CaretRect;->putInto(Lcom/facebook/react/bridge/WritableMap;)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "onCaretRectChange"

    .line 2
    .line 3
    return-object p0
.end method
