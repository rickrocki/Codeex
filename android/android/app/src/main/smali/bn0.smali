.class public final synthetic Lbn0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;IB)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lbn0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lbn0;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput p2, p0, Lbn0;->X:I

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lbn0;->W:B

    .line 2
    .line 3
    iget v1, p0, Lbn0;->X:I

    .line 4
    .line 5
    iget-object p0, p0, Lbn0;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 11
    .line 12
    invoke-static {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->d(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    check-cast p0, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-static {p0, v1}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->b(Ljava/util/ArrayList;I)Ln13;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :pswitch_1
    check-cast p0, Landroid/text/Editable;

    .line 25
    .line 26
    invoke-static {p0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->f(Landroid/text/Editable;I)Ln13;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
