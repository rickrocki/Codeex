.class public final Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;
.super Lcom/facebook/react/animated/NativeAnimatedModule$UIThreadOperation;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/animated/NativeAnimatedModule;->startAnimatingNode(DDLcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $animatedNodeTag:I

.field final synthetic $animationConfig:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic $animationId:I

.field final synthetic $endCallback:Lcom/facebook/react/bridge/Callback;


# direct methods
.method public constructor <init>(Lcom/facebook/react/animated/NativeAnimatedModule;IILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    iput p2, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animationId:I

    .line 2
    .line 3
    iput p3, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animatedNodeTag:I

    .line 4
    .line 5
    iput-object p4, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animationConfig:Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    iput-object p5, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$endCallback:Lcom/facebook/react/bridge/Callback;

    .line 8
    .line 9
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/NativeAnimatedModule$UIThreadOperation;-><init>(Lcom/facebook/react/animated/NativeAnimatedModule;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public execute(Lcom/facebook/react/animated/NativeAnimatedNodesManager;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animationId:I

    .line 5
    .line 6
    iget v1, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animatedNodeTag:I

    .line 7
    .line 8
    iget-object v2, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$animationConfig:Lcom/facebook/react/bridge/ReadableMap;

    .line 9
    .line 10
    iget-object p0, p0, Lcom/facebook/react/animated/NativeAnimatedModule$startAnimatingNode$1;->$endCallback:Lcom/facebook/react/bridge/Callback;

    .line 11
    .line 12
    invoke-virtual {p1, v0, v1, v2, p0}, Lcom/facebook/react/animated/NativeAnimatedNodesManager;->startAnimatingNode(IILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Callback;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method
