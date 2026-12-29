.class public final synthetic Lcom/facebook/react/modules/dialog/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/modules/dialog/DialogModule$FragmentManagerHelper;

.field public final synthetic X:Landroid/os/Bundle;

.field public final synthetic Y:Lcom/facebook/react/bridge/Callback;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/modules/dialog/DialogModule$FragmentManagerHelper;Landroid/os/Bundle;Lcom/facebook/react/bridge/Callback;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/modules/dialog/a;->W:Lcom/facebook/react/modules/dialog/DialogModule$FragmentManagerHelper;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/facebook/react/modules/dialog/a;->X:Landroid/os/Bundle;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/facebook/react/modules/dialog/a;->Y:Lcom/facebook/react/bridge/Callback;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/modules/dialog/a;->X:Landroid/os/Bundle;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/modules/dialog/a;->Y:Lcom/facebook/react/bridge/Callback;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/modules/dialog/a;->W:Lcom/facebook/react/modules/dialog/DialogModule$FragmentManagerHelper;

    .line 6
    .line 7
    invoke-static {p0, v0, v1}, Lcom/facebook/react/modules/dialog/DialogModule;->a(Lcom/facebook/react/modules/dialog/DialogModule$FragmentManagerHelper;Landroid/os/Bundle;Lcom/facebook/react/bridge/Callback;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
