.class public final synthetic Lca2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/facebook/react/runtime/ReactHostImpl;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/String;

.field public final synthetic a0:Lcom/facebook/react/bridge/Callback;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;ILjava/lang/String;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lca2;->W:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 5
    .line 6
    iput-object p2, p0, Lca2;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput p3, p0, Lca2;->Y:I

    .line 9
    .line 10
    iput-object p4, p0, Lca2;->Z:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p5, p0, Lca2;->a0:Lcom/facebook/react/bridge/Callback;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v4, p0, Lca2;->a0:Lcom/facebook/react/bridge/Callback;

    .line 2
    .line 3
    move-object v5, p1

    .line 4
    check-cast v5, Lcom/facebook/react/runtime/ReactInstance;

    .line 5
    .line 6
    iget-object v0, p0, Lca2;->W:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 7
    .line 8
    iget-object v1, p0, Lca2;->X:Ljava/lang/String;

    .line 9
    .line 10
    iget v2, p0, Lca2;->Y:I

    .line 11
    .line 12
    iget-object v3, p0, Lca2;->Z:Ljava/lang/String;

    .line 13
    .line 14
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/runtime/ReactHostImpl;->x(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;ILjava/lang/String;Lcom/facebook/react/bridge/Callback;Lcom/facebook/react/runtime/ReactInstance;)Ln13;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
