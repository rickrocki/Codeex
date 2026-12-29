.class public final synthetic Lle0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/common/ShakeDetector$ShakeListener;
.implements Lkr2;
.implements Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;


# instance fields
.field public final synthetic W:Lcom/facebook/react/devsupport/DevSupportManagerBase;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lle0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lle0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->j(Lcom/facebook/react/devsupport/DevSupportManagerBase;)Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final onClick(Ljava/lang/String;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lle0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->p(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onShake()V
    .locals 0

    .line 1
    iget-object p0, p0, Lle0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->g(Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
