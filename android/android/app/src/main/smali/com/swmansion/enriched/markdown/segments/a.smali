.class public final synthetic Lcom/swmansion/enriched/markdown/segments/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lcom/swmansion/enriched/markdown/segments/a;->W:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-byte p0, p0, Lcom/swmansion/enriched/markdown/segments/a;->W:B

    .line 2
    .line 3
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 4
    .line 5
    packed-switch p0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->m(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0

    .line 13
    :pswitch_0
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->c(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :pswitch_1
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->g(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_2
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->f(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    return-object p0

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
