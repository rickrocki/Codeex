.class final Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "PendingViewEvent"
.end annotation


# instance fields
.field private final canCoalesceEvent:Z

.field private final eventCategory:I

.field private final eventName:Ljava/lang/String;

.field private final eventTimestamp:J

.field private final params:Lcom/facebook/react/bridge/WritableMap;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;IZJ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventName:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->params:Lcom/facebook/react/bridge/WritableMap;

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventCategory:I

    .line 12
    .line 13
    iput-boolean p4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->canCoalesceEvent:Z

    .line 14
    .line 15
    iput-wide p5, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventTimestamp:J

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final dispatch(Lcom/facebook/react/fabric/events/EventEmitterWrapper;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->canCoalesceEvent:Z

    .line 5
    .line 6
    iget-object v2, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventName:Ljava/lang/String;

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object v0, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->params:Lcom/facebook/react/bridge/WritableMap;

    .line 11
    .line 12
    iget-wide v3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventTimestamp:J

    .line 13
    .line 14
    invoke-virtual {p1, v2, v0, v3, v4}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->dispatchUnique(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;J)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object v3, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->params:Lcom/facebook/react/bridge/WritableMap;

    .line 19
    .line 20
    iget v4, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventCategory:I

    .line 21
    .line 22
    iget-wide v5, p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager$PendingViewEvent;->eventTimestamp:J

    .line 23
    .line 24
    move-object v1, p1

    .line 25
    invoke-virtual/range {v1 .. v6}, Lcom/facebook/react/fabric/events/EventEmitterWrapper;->dispatch(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;IJ)V

    .line 26
    .line 27
    .line 28
    return-void
.end method
