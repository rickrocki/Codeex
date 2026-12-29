.class final Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "ViewState"
.end annotation


# instance fields
.field private currentProps:Lcom/facebook/react/uimanager/ReactStylesDiffMap;

.field private volatile eventEmitter:Lcom/facebook/react/fabric/events/EventEmitterWrapper;

.field private final isRoot:Z

.field private volatile pendingEventQueue:Ljava/util/Queue;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Queue<",
            "Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;",
            ">;"
        }
    .end annotation
.end field

.field private final reactTag:I

.field private stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

.field private view:Landroid/view/View;

.field private viewManager:Lcom/facebook/react/uimanager/ViewManager;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/uimanager/ViewManager<",
            "Landroid/view/View;",
            "*>;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I",
            "Landroid/view/View;",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "Landroid/view/View;",
            "*>;Z)V"
        }
    .end annotation

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    iput p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->reactTag:I

    .line 23
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->view:Landroid/view/View;

    .line 24
    iput-object p3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->viewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 25
    iput-boolean p4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot:Z

    return-void
.end method

.method public synthetic constructor <init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p6, p5, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p6, :cond_0

    .line 5
    .line 6
    move-object p2, v0

    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x4

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    move-object p3, v0

    .line 12
    :cond_1
    and-int/lit8 p5, p5, 0x8

    .line 13
    .line 14
    if-eqz p5, :cond_2

    .line 15
    .line 16
    const/4 p4, 0x0

    .line 17
    :cond_2
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;-><init>(ILandroid/view/View;Lcom/facebook/react/uimanager/ViewManager;Z)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final getCurrentProps()Lcom/facebook/react/uimanager/ReactStylesDiffMap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->currentProps:Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEventEmitter()Lcom/facebook/react/fabric/events/EventEmitterWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->eventEmitter:Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingEventQueue()Ljava/util/Queue;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Queue<",
            "Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->pendingEventQueue:Ljava/util/Queue;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReactTag()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->reactTag:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getView()Landroid/view/View;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->view:Landroid/view/View;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getViewManager()Lcom/facebook/react/uimanager/ViewManager;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "Landroid/view/View;",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->viewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isRoot()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot:Z

    .line 2
    .line 3
    return p0
.end method

.method public final setCurrentProps(Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->currentProps:Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 2
    .line 3
    return-void
.end method

.method public final setEventEmitter(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->eventEmitter:Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public final setPendingEventQueue(Ljava/util/Queue;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Queue<",
            "Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->pendingEventQueue:Ljava/util/Queue;

    .line 2
    .line 3
    return-void
.end method

.method public final setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public final setView(Landroid/view/View;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->view:Landroid/view/View;

    .line 2
    .line 3
    return-void
.end method

.method public final setViewManager(Lcom/facebook/react/uimanager/ViewManager;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "Landroid/view/View;",
            "*>;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->viewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 2
    .line 3
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->viewManager:Lcom/facebook/react/uimanager/ViewManager;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 v1, 0x0

    .line 8
    :goto_0
    iget v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->reactTag:I

    .line 9
    .line 10
    iget-boolean v3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->isRoot:Z

    .line 11
    .line 12
    iget-object p0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$ViewState;->currentProps:Lcom/facebook/react/uimanager/ReactStylesDiffMap;

    .line 13
    .line 14
    new-instance v4, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    const-string v5, "ViewState ["

    .line 17
    .line 18
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v2, "] - isRoot: "

    .line 25
    .line 26
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v2, " - props: "

    .line 33
    .line 34
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string p0, " - viewManager: "

    .line 41
    .line 42
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string p0, " - isLayoutOnly: "

    .line 49
    .line 50
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0
.end method
