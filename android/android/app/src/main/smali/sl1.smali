.class public final synthetic Lsl1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lsl1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lsl1;->X:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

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
    iget-byte v0, p0, Lsl1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lsl1;->X:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Landroid/text/Spanned;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->a(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/text/Spanned;)Ln13;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    check-cast p1, Ljava/util/List;

    .line 16
    .line 17
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->d(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :pswitch_1
    check-cast p1, Ljava/util/List;

    .line 23
    .line 24
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->c(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0

    .line 29
    :pswitch_2
    check-cast p1, Landroid/graphics/Bitmap;

    .line 30
    .line 31
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->b(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/graphics/Bitmap;)Ln13;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    nop

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
