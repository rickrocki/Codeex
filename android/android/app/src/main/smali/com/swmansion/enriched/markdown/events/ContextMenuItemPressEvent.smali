.class public final Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;
.super Lcom/facebook/react/uimanager/events/Event;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/events/Event<",
        "Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent$Companion;

.field public static final EVENT_NAME:Ljava/lang/String; = "onContextMenuItemPress"


# instance fields
.field private final itemText:Ljava/lang/String;

.field private final selectedText:Ljava/lang/String;

.field private final selectionEnd:I

.field private final selectionStart:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->Companion:Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IILjava/lang/String;Ljava/lang/String;II)V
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
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/events/Event;-><init>(II)V

    .line 8
    .line 9
    .line 10
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->itemText:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectedText:Ljava/lang/String;

    .line 13
    .line 14
    iput p5, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectionStart:I

    .line 15
    .line 16
    iput p6, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectionEnd:I

    .line 17
    .line 18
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
    const-string v1, "itemText"

    .line 6
    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->itemText:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    const-string v1, "selectedText"

    .line 13
    .line 14
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectedText:Ljava/lang/String;

    .line 15
    .line 16
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v1, "selectionStart"

    .line 20
    .line 21
    iget v2, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectionStart:I

    .line 22
    .line 23
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 24
    .line 25
    .line 26
    const-string v1, "selectionEnd"

    .line 27
    .line 28
    iget p0, p0, Lcom/swmansion/enriched/markdown/events/ContextMenuItemPressEvent;->selectionEnd:I

    .line 29
    .line 30
    invoke-interface {v0, v1, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 31
    .line 32
    .line 33
    return-object v0
.end method

.method public getEventName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "onContextMenuItemPress"

    .line 2
    .line 3
    return-object p0
.end method
