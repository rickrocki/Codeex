.class public final synthetic Lo10;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lo10;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lo10;->X:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lo10;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lo10;->X:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 4
    .line 5
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->b(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->a(Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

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
