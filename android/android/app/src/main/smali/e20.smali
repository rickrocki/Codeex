.class public final synthetic Le20;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnLongClickListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroid/widget/FrameLayout;


# direct methods
.method public synthetic constructor <init>(Landroid/widget/FrameLayout;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Le20;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Le20;->X:Landroid/widget/FrameLayout;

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
    iget-byte v0, p0, Le20;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Le20;->X:Landroid/widget/FrameLayout;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->c(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/view/View;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :pswitch_0
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 16
    .line 17
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->b(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0

    .line 22
    :pswitch_1
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 23
    .line 24
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->d(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    return p0

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
