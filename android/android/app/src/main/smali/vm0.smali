.class public final synthetic Lvm0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lvm0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lvm0;->X:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-byte v0, p0, Lvm0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lvm0;->X:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 4
    .line 5
    check-cast p1, Ljava/lang/String;

    .line 6
    .line 7
    check-cast p2, Ljava/lang/String;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->f(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->e(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
