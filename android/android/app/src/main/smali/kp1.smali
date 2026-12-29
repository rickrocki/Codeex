.class public final synthetic Lkp1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnLongClickListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/segments/MathContainerView;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lkp1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lkp1;->X:Lcom/swmansion/enriched/markdown/segments/MathContainerView;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onLongClick(Landroid/view/View;)Z
    .locals 1

    .line 1
    iget-byte v0, p0, Lkp1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lkp1;->X:Lcom/swmansion/enriched/markdown/segments/MathContainerView;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->c(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0

    .line 13
    :pswitch_0
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->a(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
