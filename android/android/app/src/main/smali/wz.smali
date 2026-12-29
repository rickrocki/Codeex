.class public final synthetic Lwz;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnClickListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroid/widget/EditText;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Landroid/widget/EditText;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lwz;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lwz;->X:Landroid/widget/EditText;

    .line 4
    .line 5
    iput-object p2, p0, Lwz;->Y:Ljava/lang/String;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onClick(Landroid/view/View;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lwz;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lwz;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lwz;->X:Landroid/widget/EditText;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1, p1}, Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;->c(Landroid/widget/EditText;Ljava/lang/String;Landroid/view/View;)V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    invoke-static {p0, v1, p1}, Lcom/facebook/react/devsupport/ChangeBundleLocationDialog;->b(Landroid/widget/EditText;Ljava/lang/String;Landroid/view/View;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
