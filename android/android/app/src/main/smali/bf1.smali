.class public final synthetic Lbf1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/content/DialogInterface$OnClickListener;


# instance fields
.field public final synthetic W:Landroid/widget/EditText;

.field public final synthetic X:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

.field public final synthetic Y:I

.field public final synthetic Z:I


# direct methods
.method public synthetic constructor <init>(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lbf1;->W:Landroid/widget/EditText;

    .line 5
    .line 6
    iput-object p2, p0, Lbf1;->X:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 7
    .line 8
    iput p3, p0, Lbf1;->Y:I

    .line 9
    .line 10
    iput p4, p0, Lbf1;->Z:I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final onClick(Landroid/content/DialogInterface;I)V
    .locals 6

    .line 1
    iget v2, p0, Lbf1;->Y:I

    .line 2
    .line 3
    iget v3, p0, Lbf1;->Z:I

    .line 4
    .line 5
    iget-object v0, p0, Lbf1;->W:Landroid/widget/EditText;

    .line 6
    .line 7
    iget-object v1, p0, Lbf1;->X:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 8
    .line 9
    move-object v4, p1

    .line 10
    move v5, p2

    .line 11
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->g(Landroid/widget/EditText;Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;IILandroid/content/DialogInterface;I)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
