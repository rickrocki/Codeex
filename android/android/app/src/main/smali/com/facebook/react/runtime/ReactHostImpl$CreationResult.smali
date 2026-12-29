.class final Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/runtime/ReactHostImpl;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "CreationResult"
.end annotation


# instance fields
.field private final context:Lcom/facebook/react/bridge/ReactContext;

.field private final instance:Lcom/facebook/react/runtime/ReactInstance;

.field private final isReloading:Z


# direct methods
.method public constructor <init>(Lcom/facebook/react/runtime/ReactInstance;Lcom/facebook/react/bridge/ReactContext;Z)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->instance:Lcom/facebook/react/runtime/ReactInstance;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->context:Lcom/facebook/react/bridge/ReactContext;

    .line 13
    .line 14
    iput-boolean p3, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->isReloading:Z

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final getContext()Lcom/facebook/react/bridge/ReactContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->context:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInstance()Lcom/facebook/react/runtime/ReactInstance;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->instance:Lcom/facebook/react/runtime/ReactInstance;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isReloading()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/runtime/ReactHostImpl$CreationResult;->isReloading:Z

    .line 2
    .line 3
    return p0
.end method
