.class public final synthetic Lk72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/View$OnTouchListener;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Landroid/view/KeyEvent$Callback;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Landroid/view/KeyEvent$Callback;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lk72;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lk72;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lk72;->Y:Landroid/view/KeyEvent$Callback;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onTouch(Landroid/view/View;Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    iget-byte v0, p0, Lk72;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lk72;->Y:Landroid/view/KeyEvent$Callback;

    .line 4
    .line 5
    iget-object p0, p0, Lk72;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/view/ScaleGestureDetector;

    .line 11
    .line 12
    check-cast v1, Lcom/dsh/mobile/QrScanActivity;

    .line 13
    .line 14
    invoke-static {p0, v1, p1, p2}, Lcom/dsh/mobile/QrScanActivity;->e(Landroid/view/ScaleGestureDetector;Lcom/dsh/mobile/QrScanActivity;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0

    .line 19
    :pswitch_0
    check-cast p0, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;

    .line 20
    .line 21
    check-cast v1, Landroid/view/View;

    .line 22
    .line 23
    invoke-static {p0, v1, p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;->c(Lcom/swmansion/reanimated/pseudoSelectors/PseudoSelectorManager;Landroid/view/View;Landroid/view/View;Landroid/view/MotionEvent;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
