.class public final synthetic Lo92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:F

.field public final synthetic Y:Landroid/widget/FrameLayout;


# direct methods
.method public synthetic constructor <init>(Landroid/widget/FrameLayout;FB)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lo92;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lo92;->Y:Landroid/widget/FrameLayout;

    .line 4
    .line 5
    iput p2, p0, Lo92;->X:F

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lo92;->W:B

    .line 2
    .line 3
    iget v1, p0, Lo92;->X:F

    .line 4
    .line 5
    iget-object p0, p0, Lo92;->Y:Landroid/widget/FrameLayout;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/facebook/react/views/scroll/ReactScrollView;

    .line 11
    .line 12
    invoke-static {p0, v1}, Lcom/facebook/react/views/scroll/ReactScrollView;->a(Lcom/facebook/react/views/scroll/ReactScrollView;F)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Lcom/facebook/react/views/scroll/ReactNestedScrollView;

    .line 17
    .line 18
    invoke-static {p0, v1}, Lcom/facebook/react/views/scroll/ReactNestedScrollView;->i(Lcom/facebook/react/views/scroll/ReactNestedScrollView;F)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_1
    check-cast p0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;

    .line 23
    .line 24
    invoke-static {p0, v1}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;->a(Lcom/facebook/react/views/scroll/ReactHorizontalScrollView;F)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
