.class public final synthetic Ldq1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:J

.field public final synthetic Y:Landroid/view/KeyEvent$Callback;


# direct methods
.method public synthetic constructor <init>(Landroid/view/KeyEvent$Callback;JB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ldq1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ldq1;->Y:Landroid/view/KeyEvent$Callback;

    .line 4
    .line 5
    iput-wide p2, p0, Ldq1;->X:J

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
    .locals 3

    .line 1
    iget-byte v0, p0, Ldq1;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Ldq1;->X:J

    .line 4
    .line 5
    iget-object p0, p0, Ldq1;->Y:Landroid/view/KeyEvent$Callback;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;

    .line 11
    .line 12
    invoke-static {p0, v1, v2}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;->f(Lcom/swmansion/gesturehandler/react/RNGestureHandlerButtonViewManager$ButtonViewGroup;J)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 17
    .line 18
    invoke-static {p0, v1, v2}, Lcom/dsh/mobile/MediaPlayerActivity$ensureMediaSession$1;->d(Lcom/dsh/mobile/MediaPlayerActivity;J)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
