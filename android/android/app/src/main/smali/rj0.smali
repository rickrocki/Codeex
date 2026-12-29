.class public final synthetic Lrj0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:I

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Landroid/text/Editable;Ljava/lang/Object;IB)V
    .locals 0

    .line 14
    iput-byte p4, p0, Lrj0;->W:B

    iput-object p1, p0, Lrj0;->X:Ljava/lang/Object;

    iput-object p2, p0, Lrj0;->Z:Ljava/lang/Object;

    iput p3, p0, Lrj0;->Y:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lrj0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lrj0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iput p2, p0, Lrj0;->Y:I

    .line 10
    .line 11
    iput-object p3, p0, Lrj0;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lrj0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lrj0;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget v2, p0, Lrj0;->Y:I

    .line 6
    .line 7
    iget-object p0, p0, Lrj0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 13
    .line 14
    check-cast v1, [B

    .line 15
    .line 16
    invoke-static {p0, v2, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->g(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)Ln13;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    check-cast p0, Landroid/text/Editable;

    .line 22
    .line 23
    check-cast v1, Lnc2;

    .line 24
    .line 25
    invoke-static {p0, v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->a(Landroid/text/Editable;Lnc2;I)Ln13;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :pswitch_1
    check-cast p0, Landroid/text/Editable;

    .line 31
    .line 32
    check-cast v1, Lcom/swmansion/enriched/markdown/input/editing/EditContext;

    .line 33
    .line 34
    invoke-static {p0, v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->c(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/editing/EditContext;I)Ln13;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
