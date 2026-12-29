.class public final synthetic Lr82;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

.field public final synthetic X:I

.field public final synthetic Y:I


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lr82;->W:Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

    .line 5
    .line 6
    iput p2, p0, Lr82;->X:I

    .line 7
    .line 8
    iput p3, p0, Lr82;->Y:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget v0, p0, Lr82;->Y:I

    .line 2
    .line 3
    check-cast p1, Lcom/swmansion/gesturehandler/core/GestureHandler;

    .line 4
    .line 5
    iget-object v1, p0, Lr82;->W:Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;

    .line 6
    .line 7
    iget p0, p0, Lr82;->X:I

    .line 8
    .line 9
    invoke-static {v1, p0, v0, p1}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;->b(Lcom/swmansion/gesturehandler/react/RNGestureHandlerDetectorView;IILcom/swmansion/gesturehandler/core/GestureHandler;)Ln13;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method
