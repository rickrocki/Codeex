.class public final Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/fabric/mounting/mountitems/MountItem;


# instance fields
.field private final reactTag:I

.field private final surfaceId:I


# direct methods
.method public constructor <init>(II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;->surfaceId:I

    .line 5
    .line 6
    iput p2, p0, Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;->reactTag:I

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public execute(Lcom/facebook/react/fabric/mounting/MountingManager;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;->surfaceId:I

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Lcom/facebook/react/fabric/mounting/MountingManager;->getSurfaceManager(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;->reactTag:I

    .line 14
    .line 15
    invoke-virtual {p1, p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->deleteView(I)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public getSurfaceId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/DestroyUnmountedViewMountItem;->surfaceId:I

    .line 2
    .line 3
    return p0
.end method
