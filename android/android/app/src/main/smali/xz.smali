.class public final synthetic Lxz;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnClickListener;


# instance fields
.field public final synthetic W:Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;

.field public final synthetic X:Landroid/widget/EditText;

.field public final synthetic Y:Landroid/app/AlertDialog;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;Landroid/widget/EditText;Landroid/app/AlertDialog;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lxz;->W:Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;

    .line 5
    .line 6
    iput-object p2, p0, Lxz;->X:Landroid/widget/EditText;

    .line 7
    .line 8
    iput-object p3, p0, Lxz;->Y:Landroid/app/AlertDialog;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onClick(Landroid/view/View;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lxz;->X:Landroid/widget/EditText;

    .line 2
    .line 3
    iget-object v1, p0, Lxz;->Y:Landroid/app/AlertDialog;

    .line 4
    .line 5
    iget-object p0, p0, Lxz;->W:Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, p1}, Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;->a(Lcom/facebook/react/devsupport/ChangeBundleLocationDialog$ChangeBundleLocationDialogListener;Landroid/widget/EditText;Landroid/app/AlertDialog;Landroid/view/View;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
