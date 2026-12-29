.class public final synthetic Lge0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/content/DialogInterface$OnCancelListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lge0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lge0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onCancel(Landroid/content/DialogInterface;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lge0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lge0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;->a(Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;Landroid/content/DialogInterface;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    check-cast p0, Lcom/facebook/react/devsupport/LogBoxDialogSurfaceDelegate;

    .line 15
    .line 16
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/LogBoxDialogSurfaceDelegate;->a(Lcom/facebook/react/devsupport/LogBoxDialogSurfaceDelegate;Landroid/content/DialogInterface;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_1
    check-cast p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 21
    .line 22
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->r(Lcom/facebook/react/devsupport/DevSupportManagerBase;Landroid/content/DialogInterface;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
