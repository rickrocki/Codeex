.class public final synthetic Ll92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/activityresult/ActivityResultRegistryProvider;
.implements Landroidx/activity/result/ActivityResultCallback;


# instance fields
.field public final synthetic W:Lcom/facebook/react/bridge/ReactContext;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ll92;->W:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ll92;->W:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    check-cast p1, Ljava/lang/RuntimeException;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lcom/facebook/react/bridge/ReactContext;->handleException(Ljava/lang/Exception;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final getActivityResultRegistry()Landroidx/activity/result/ActivityResultRegistry;
    .locals 0

    .line 1
    iget-object p0, p0, Ll92;->W:Lcom/facebook/react/bridge/ReactContext;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/react/bridge/ReactContext;->a(Lcom/facebook/react/bridge/ReactContext;)Landroidx/activity/result/ActivityResultRegistry;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
