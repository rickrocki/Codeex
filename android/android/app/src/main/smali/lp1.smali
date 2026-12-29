.class public final synthetic Llp1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroid/content/ClipboardManager;

.field public final synthetic Y:Lcom/swmansion/enriched/markdown/segments/MathContainerView;


# direct methods
.method public synthetic constructor <init>(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Llp1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Llp1;->X:Landroid/content/ClipboardManager;

    .line 4
    .line 5
    iput-object p2, p0, Llp1;->Y:Lcom/swmansion/enriched/markdown/segments/MathContainerView;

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
    iget-byte v0, p0, Llp1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Llp1;->Y:Lcom/swmansion/enriched/markdown/segments/MathContainerView;

    .line 4
    .line 5
    iget-object p0, p0, Llp1;->X:Landroid/content/ClipboardManager;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->b(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    invoke-static {p0, v1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->f(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
