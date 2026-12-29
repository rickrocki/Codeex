.class public final synthetic Lu73;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

.field public final synthetic Y:I

.field public final synthetic Z:I


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;IIB)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lu73;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lu73;->X:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

    .line 4
    .line 5
    iput p2, p0, Lu73;->Y:I

    .line 6
    .line 7
    iput p3, p0, Lu73;->Z:I

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lu73;->W:B

    .line 2
    .line 3
    iget v1, p0, Lu73;->Z:I

    .line 4
    .line 5
    iget v2, p0, Lu73;->Y:I

    .line 6
    .line 7
    iget-object p0, p0, Lu73;->X:Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, v2, v1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->a(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    invoke-static {p0, v2, v1}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->b(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;II)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
