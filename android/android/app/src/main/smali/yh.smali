.class public final synthetic Lyh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:Lcom/facebook/react/fabric/mounting/MountingManager;

.field public final synthetic X:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lyh;->W:Lcom/facebook/react/fabric/mounting/MountingManager;

    .line 5
    .line 6
    iput-object p2, p0, Lyh;->X:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    check-cast p1, Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    check-cast p2, Lcom/facebook/react/bridge/ReadableMap;

    .line 8
    .line 9
    iget-object v0, p0, Lyh;->W:Lcom/facebook/react/fabric/mounting/MountingManager;

    .line 10
    .line 11
    iget-object p0, p0, Lyh;->X:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;

    .line 12
    .line 13
    invoke-static {v0, p0, p1, p2}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->b(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;ILcom/facebook/react/bridge/ReadableMap;)Ln13;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
