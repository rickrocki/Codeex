.class public final synthetic Laa2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:Lcom/facebook/react/runtime/ReactHostImpl;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Ljava/lang/String;

.field public final synthetic Z:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Laa2;->W:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 5
    .line 6
    iput-object p2, p0, Laa2;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Laa2;->Y:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Laa2;->Z:Ljava/lang/String;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    move-object v4, p1

    .line 2
    check-cast v4, Lcom/facebook/react/runtime/internal/bolts/Task;

    .line 3
    .line 4
    move-object v5, p2

    .line 5
    check-cast v5, Ljava/lang/String;

    .line 6
    .line 7
    iget-object v0, p0, Laa2;->W:Lcom/facebook/react/runtime/ReactHostImpl;

    .line 8
    .line 9
    iget-object v1, p0, Laa2;->X:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v2, p0, Laa2;->Y:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v3, p0, Laa2;->Z:Ljava/lang/String;

    .line 14
    .line 15
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/runtime/ReactHostImpl;->p(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/runtime/internal/bolts/Task;Ljava/lang/String;)Lcom/facebook/react/runtime/ReactInstance;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method
